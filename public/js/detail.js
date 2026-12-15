import { getProduct, getCatalog, GROUPS, INFO, formatRupiah, tone, esc, imgTag } from './api.js';

const root = $d('detail');
function $d(id) { return document.getElementById(id); }
const id = new URLSearchParams(location.search).get('id');
const stars = r => `<span class="stars" style="--r:${r}" aria-hidden="true">★</span>`;
const list = a => `<ul class="list">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;

function render(p) {
  document.title = `${p.title} | GlowBeauty`;
  const info = { ...INFO[p.group], skin: p.skin || INFO[p.group].skin };
  const stock = p.stock == null ? '' : p.stock > 20 ? '<span class="badge ok">Stok tersedia</span>' : `<span class="badge low">Sisa ${p.stock}</span>`;
  const reviews = p.reviews.map(r => `<div class="review"><b>${esc(r.reviewerName)}</b>${stars(r.rating)} <small>${new Date(r.date).toLocaleDateString('id-ID')}</small><p>${esc(r.comment)}</p></div>`).join('');
  const swatches = p.colors.length ? `<h2>Pilihan warna (${p.colors.length})</h2><div class="swatches">${p.colors.map(c => `<span class="sw" title="${esc(c.colour_name || c.hex_value)}" style="background:${esc(c.hex_value)}"></span>`).join('')}</div>` : '';

  root.innerHTML = `
  <div class="stage" style="--tone:${tone(p.id)}">
    ${imgTag(p.images[0], p.title, 'main').replace('loading="lazy"', 'id="mainImg"')}
    ${p.images.length > 1 ? `<div class="thumbs">${p.images.map((s, i) => `<button data-src="${esc(s)}" aria-label="Foto ${i + 1}" aria-current="${i === 0}"><img src="${esc(s)}" alt=""></button>`).join('')}</div>` : ''}
  </div>
  <div class="info">
    <span class="badge">${GROUPS[p.group]}</span>${stock}
    <h1>${esc(p.title)}</h1>
    <span class="brand">${esc(p.brand)}</span>
    <div class="rating" style="margin-top:8px">${stars(p.rating)} ${p.rating.toFixed(1)} / 5 ${p.reviews.length ? `<small>(${p.reviews.length} ulasan)</small>` : ''}</div>
    <span class="price">${formatRupiah(p.price)}</span>
    ${p.local ? '<small>Perkiraan harga di pasaran</small>' : `<small>Harga asli $${p.price.toFixed(2)}${p.discount ? ` · diskon ${p.discount.toFixed(0)}%` : ''}</small>`}
    <h2>Deskripsi</h2>
    <p class="desc">${esc(p.description) || 'Deskripsi belum tersedia untuk produk ini.'}</p>
    ${p.tags.length ? `<div class="tags">${p.tags.map(t => `<span class="tag">#${esc(t)}</span>`).join('')}</div>` : ''}
    ${swatches}
    <h2>Cocok untuk</h2><p class="desc">${esc(info.skin)}</p>
    <h2>Manfaat</h2>${list(info.benefit)}
    <h2>Cara pemakaian</h2><ol class="list">${info.use.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    <h2>Informasi produk</h2>
    <dl class="facts">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    ${p.reviews.length ? `<div class="reviews"><h2>Ulasan pembeli</h2>${reviews}</div>` : ''}
  </div>`;

  root.querySelectorAll('.thumbs button').forEach(b => b.addEventListener('click', () => {
    $d('mainImg').src = b.dataset.src;
    root.querySelectorAll('.thumbs button').forEach(x => x.setAttribute('aria-current', x === b));
  }));
}

async function related(p) {
  try {
    const items = (await getCatalog()).filter(x => x.group === p.group && x.id !== p.id).sort((a, b) => b.rating - a.rating).slice(0, 4);
    $d('relatedGrid').innerHTML = items.map(x => `<a class="card" href="detail.html?id=${x.id}"><div class="pic" style="--tone:${tone(x.id)}">${imgTag(x.image, x.title)}</div>
      <div class="body"><h3>${esc(x.title)}</h3><div class="meta"><span class="price">${formatRupiah(x.price)}</span><span class="rating">${stars(x.rating)}${x.rating.toFixed(1)}</span></div></div></a>`).join('');
  } catch { $d('relatedGrid').closest('section').hidden = true; }
}

(async () => {
  if (!id) { root.innerHTML = '<div class="state"><h3>Produk tidak dipilih</h3><a class="btn" href="index.html">Lihat katalog</a></div>'; return; }
  try { const p = await getProduct(id); render(p); related(p); }
  catch (e) { root.innerHTML = `<div class="state"><h3>Produk gagal dimuat</h3><p>${esc(e.message)}</p><a class="btn" href="index.html">Kembali ke katalog</a></div>`; }
})();
