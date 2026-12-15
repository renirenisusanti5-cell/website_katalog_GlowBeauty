import { getCatalog, GROUPS, formatRupiah, tone, esc, imgTag } from './api.js';

const $ = id => document.getElementById(id);
const grid = $('grid'), countEl = $('count'), input = $('q'), sortEl = $('sort'), chipsEl = $('chips'), moreEl = $('more');
const PAGE = 24;
let all = [], group = 'all', query = '', shown = PAGE;

const card = p => `<a class="card" href="detail.html?id=${p.id}" aria-label="Lihat detail ${esc(p.title)}">
  <div class="pic" style="--tone:${tone(p.id)}">${imgTag(p.image, p.title)}</div>
  <div class="body">
    <span class="brand">${esc(p.brand)} · ${GROUPS[p.group]}</span>
    <h3>${esc(p.title)}</h3>
    <div class="meta"><span class="price">${formatRupiah(p.price)}</span>
    <span class="rating"><span class="stars" style="--r:${p.rating}" aria-hidden="true">★</span>${p.rating.toFixed(1)}</span></div>
  </div></a>`;

function filtered() {
  const q = query.toLowerCase();
  let list = all.filter(p => (group === 'all' || p.group === group) &&
    (!q || `${p.title} ${p.brand} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(q)));
  const s = sortEl.value;
  if (s === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (s === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (s === 'rating') list.sort((a, b) => b.rating - a.rating);
  if (s === 'name') list.sort((a, b) => a.title.localeCompare(b.title));
  return list;
}

function render() {
  const list = filtered();
  countEl.textContent = `${list.length} produk${query ? ` untuk “${query}”` : ''}${group !== 'all' ? ` di kategori ${GROUPS[group]}` : ''}`;
  grid.innerHTML = list.length
    ? list.slice(0, shown).map(card).join('')
    : `<div class="state"><h3>Produk tidak ditemukan</h3><p>Coba kata kunci lain, misalnya “niacinamide”, “sunscreen”, atau “cosrx”.</p></div>`;
  moreEl.hidden = list.length <= shown;
}

function setup() {
  // jumlah di setiap chip
  chipsEl.innerHTML = ['all', ...Object.keys(GROUPS)].map(g => {
    const n = g === 'all' ? all.length : all.filter(p => p.group === g).length;
    return n ? `<button class="chip" data-cat="${g}" aria-pressed="${g === 'all'}">${g === 'all' ? 'Semua' : GROUPS[g]} <small>${n}</small></button>` : '';
  }).join('');
  // statistik hero
  $('stats').textContent = `${all.length} produk dari ${new Set(all.map(p => p.brand)).size} brand`;
  // pilihan terbaik
  const top = [...all].sort((a, b) => b.rating - a.rating || a.price - b.price).slice(0, 4);
  $('topGrid').innerHTML = top.map(card).join('');
  render();
}

async function load() {
  grid.innerHTML = '<div class="skeleton"></div>'.repeat(8);
  try { all = await getCatalog(); setup(); }
  catch (e) {
    grid.innerHTML = `<div class="state"><h3>Data gagal dimuat</h3><p>${esc(e.message)}. Periksa koneksi internet kamu.</p><button class="btn" id="retry">Coba lagi</button></div>`;
    $('retry').onclick = () => location.reload();
  }
}

$('searchForm').addEventListener('submit', e => { e.preventDefault(); query = input.value.trim(); shown = PAGE; render(); $('katalog').scrollIntoView(); });
input.addEventListener('input', () => { query = input.value.trim(); shown = PAGE; render(); });
sortEl.addEventListener('change', () => { shown = PAGE; render(); });
moreEl.addEventListener('click', () => { shown += PAGE; render(); });
chipsEl.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  group = b.dataset.cat; shown = PAGE;
  chipsEl.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
  render();
});
load();
