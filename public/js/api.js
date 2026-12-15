// Modul akses Web API: DummyJSON (skincare & beauty) + Makeup API (ratusan produk makeup)
const DJ = 'https://dummyjson.com/products';
const MK = 'https://makeup-api.herokuapp.com/api/v1/products';
const KURS = 16000; // USD -> Rupiah (perkiraan)

export const GROUPS = {
  serum: 'Serum',
  pelembap: 'Pelembap',
  sunscreen: 'Sunscreen',
  pembersih: 'Pembersih',
  toner: 'Toner',
  masker: 'Masker',
  perawatan: 'Perawatan lain',
  wajah: 'Makeup Wajah',
  mata: 'Makeup Mata',
  bibir: 'Makeup Bibir',
  kuku: 'Kuku',
  lainnya: 'Lainnya'
};

// Teks panduan per kategori (ditampilkan di halaman detail)
export const INFO = {
  serum: {
    skin: 'Pilih serum sesuai masalah kulit. Lakukan uji tempel dulu.',
    benefit: ['Kandungan aktif terkonsentrasi untuk masalah kulit tertentu', 'Teksturnya ringan dan cepat meresap', 'Mudah dipadukan dengan pelembap'],
    use: ['Bersihkan wajah dan pakai toner', 'Teteskan 2–3 tetes, tepuk lembut ke wajah', 'Lanjutkan pelembap, dan sunscreen di pagi hari']
  },
  pelembap: {
    skin: 'Pilih tekstur gel untuk kulit berminyak, krim untuk kulit kering.',
    benefit: ['Menjaga kelembapan dan skin barrier', 'Membuat kulit terasa lembut', 'Menutup rangkaian skincare'],
    use: ['Ambil sebesar kacang polong', 'Ratakan ke wajah dan leher', 'Pakai pagi dan malam']
  },
  sunscreen: {
    skin: 'Wajib dipakai setiap pagi, termasuk saat di dalam ruangan.',
    benefit: ['Melindungi dari sinar UVA dan UVB', 'Membantu mencegah noda hitam dan penuaan dini', 'Menjaga hasil skincare lain'],
    use: ['Pakai sebagai langkah terakhir skincare pagi', 'Gunakan sekitar dua jari penuh untuk wajah dan leher', 'Ulangi setiap 2–3 jam jika beraktivitas di luar']
  },
  pembersih: {
    skin: 'Pilih pembersih berpH lembut agar kulit tidak terasa ketarik.',
    benefit: ['Mengangkat kotoran, minyak, dan sisa makeup', 'Menyiapkan kulit untuk skincare berikutnya', 'Tidak membuat kulit kering'],
    use: ['Basahi wajah dengan air', 'Pijat lembut 30–60 detik', 'Bilas bersih dan keringkan dengan handuk bersih']
  },
  toner: {
    skin: 'Pilih toner hidrasi untuk kulit kering, toner eksfoliasi untuk kulit kusam.',
    benefit: ['Menyeimbangkan kulit setelah mencuci muka', 'Menambah hidrasi', 'Membantu serum meresap lebih baik'],
    use: ['Tuang ke tangan atau kapas', 'Tepuk lembut ke seluruh wajah', 'Lanjutkan serum dan pelembap']
  },
  masker: {
    skin: 'Pakai 1–3 kali seminggu sesuai kebutuhan kulit.',
    benefit: ['Perawatan intensif dalam waktu singkat', 'Melembapkan atau membersihkan pori', 'Memberi waktu istirahat bagi kulit'],
    use: ['Pakai setelah membersihkan wajah', 'Diamkan sesuai petunjuk, biasanya 10–15 menit', 'Bilas atau tepuk sisa essence hingga meresap']
  },
  perawatan: {
    skin: 'Ikuti petunjuk pada kemasan dan hentikan bila terasa perih.',
    benefit: ['Menangani masalah kulit spesifik', 'Melengkapi rutinitas skincare', 'Praktis dan mudah dipakai'],
    use: ['Pakai pada kulit bersih dan kering', 'Gunakan secukupnya pada area yang dituju', 'Jangan berlebihan, cukup sesuai anjuran']
  },
  wajah: {
    skin: 'Pilih shade yang sesuai undertone kulit (warm, cool, atau netral).',
    benefit: ['Meratakan tampilan warna kulit', 'Memberi dimensi dan rona segar di wajah', 'Mudah dipadukan dengan makeup lain'],
    use: ['Mulai dari kulit yang sudah dilembapkan', 'Aplikasikan tipis-tipis dengan brush atau sponge', 'Blend hingga menyatu, tambah lapisan bila perlu']
  },
  mata: {
    skin: 'Aman untuk mata sensitif jika dipakai sesuai petunjuk. Hentikan pemakaian bila iritasi.',
    benefit: ['Mempertegas bentuk dan bingkai mata', 'Tampilan mata lebih hidup', 'Cocok untuk look harian maupun pesta'],
    use: ['Pastikan kelopak mata bersih dan kering', 'Aplikasikan dari sudut dalam ke luar mata', 'Bersihkan dengan makeup remover sebelum tidur']
  },
  bibir: {
    skin: 'Cocok untuk semua warna kulit, pilih warna sesuai acara.',
    benefit: ['Memberi warna dan rona pada bibir', 'Mempertegas tampilan wajah', 'Tersedia dalam banyak pilihan warna'],
    use: ['Exfoliate dan lembapkan bibir dahulu', 'Oleskan dari tengah bibir ke sudut', 'Blot dengan tisu untuk hasil lebih tahan lama']
  },
  kuku: {
    skin: 'Untuk kuku bersih dan kering. Gunakan base coat agar kuku tidak menguning.',
    benefit: ['Warna kuku tampak rapi dan glossy', 'Cepat kering', 'Mudah dipadukan dengan outfit'],
    use: ['Bersihkan dan bentuk kuku', 'Oleskan 2 lapis tipis, tunggu kering di antara lapisan', 'Tutup dengan top coat']
  },
  lainnya: {
    skin: 'Ikuti petunjuk pemakaian pada kemasan.',
    benefit: ['Melengkapi rutinitas kecantikan', 'Praktis dibawa bepergian', 'Pilihan tepat untuk hadiah'],
    use: ['Baca petunjuk pada kemasan', 'Pakai secukupnya', 'Simpan di tempat sejuk dan kering']
  }
};

const MK_GROUP = {
  foundation: 'wajah',
  blush: 'wajah',
  bronzer: 'wajah',
  eyeshadow: 'mata',
  eyeliner: 'mata',
  eyebrow: 'mata',
  mascara: 'mata',
  lipstick: 'bibir',
  lip_liner: 'bibir',
  nail_polish: 'kuku'
};
const MK_TYPES = Object.keys(MK_GROUP);

function djGroup(p) {
  const t = p.title.toLowerCase();
  if (p.category === 'skin-care') {
    if (/serum|essence|ampoule/.test(t)) return 'serum';
    if (/cream|lotion|moistur|gel/.test(t)) return 'pelembap';
    if (/sun|spf/.test(t)) return 'sunscreen';
    if (/wash|clean|foam/.test(t)) return 'pembersih';
    if (/toner/.test(t)) return 'toner';
    if (/mask/.test(t)) return 'masker';
    return 'perawatan';
  }
  if (/lip/.test(t)) return 'bibir';
  if (/mascara|eye|brow/.test(t)) return 'mata';
  if (/nail/.test(t)) return 'kuku';
  if (/powder|blush|foundation|bronz|contour/.test(t)) return 'wajah';
  return 'lainnya';
}

const LOCAL = 'data/skincare.json';

export function bottleSvg(group, color, brand) {
  const shapes = {
    serum: `<rect x="42" y="28" width="16" height="14" rx="3" fill="#33172f"/><rect x="46" y="14" width="8" height="16" rx="3" fill="#6e4a69"/><rect x="32" y="42" width="36" height="46" rx="8" fill="#fff"/>`,
    pelembap: `<rect x="28" y="36" width="44" height="12" rx="5" fill="#33172f"/><rect x="26" y="48" width="48" height="36" rx="10" fill="#fff"/>`,
    sunscreen: `<path d="M34 24h32l-4 58a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6z" fill="#fff"/><rect x="36" y="14" width="28" height="12" rx="3" fill="#33172f"/>`,
    pembersih: `<path d="M34 28h32l-4 56a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6z" fill="#fff"/><rect x="42" y="12" width="16" height="16" rx="3" fill="#33172f"/><rect x="46" y="6" width="22" height="6" rx="2" fill="#33172f"/>`,
    toner: `<rect x="44" y="12" width="12" height="12" rx="2" fill="#33172f"/><rect x="34" y="24" width="32" height="64" rx="10" fill="#fff"/>`,
    masker: `<rect x="22" y="30" width="56" height="52" rx="8" fill="#fff"/><rect x="22" y="22" width="56" height="12" rx="4" fill="#33172f"/>`,
    perawatan: `<rect x="34" y="20" width="32" height="68" rx="9" fill="#fff"/><rect x="38" y="12" width="24" height="12" rx="3" fill="#33172f"/>`
  };
  const label = `<rect x="38" y="52" width="24" height="18" rx="3" fill="${color}"/><circle cx="50" cy="61" r="4" fill="#d93f6b"/>`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='52' r='44' fill='${color}' opacity='.6'/>${shapes[group] || shapes.perawatan}${label}</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
const fixUrl = u => !u ? '' : u.startsWith('//') ? 'https:' + u : u.replace(/^http:/, 'https:');

function fromLocal(p, i) {
  const svgFallback = bottleSvg(p.group, p.color, p.brand);
  const img = fixUrl(p.image) || svgFallback;
  return {
    id: 's-' + i,
    title: p.name,
    brand: p.brand,
    price: p.price / KURS,
    rating: p.rating,
    description: p.desc,
    image: img,
    images: [img],
    group: p.group,
    tags: p.ingredients.split(', '),
    colors: [],
    stock: null,
    reviews: [],
    local: true,
    skin: 'Cocok untuk: ' + p.skin + '. ' + INFO[p.group].skin,
    facts: [['Kandungan utama', p.ingredients], ['Jenis kulit', p.skin], ['Ukuran', p.size], ['Kategori', GROUPS[p.group]]]
  };
}

function fromDJ(p) {
  const thumb = fixUrl(p.thumbnail) || fixUrl(p.images?.[0]);
  const imgs = (p.images?.length ? p.images : [p.thumbnail]).map(fixUrl).filter(Boolean);
  return {
    id: 'd-' + p.id,
    title: p.title,
    brand: p.brand || 'GlowBeauty',
    price: p.price,
    rating: p.rating,
    description: p.description,
    image: thumb,
    images: imgs.length ? imgs : [thumb],
    group: djGroup(p),
    tags: p.tags || [],
    colors: [],
    stock: p.stock,
    reviews: p.reviews || [],
    facts: [['Berat', p.weight ? p.weight + ' g' : '-'], ['Garansi', p.warrantyInformation || '-'], ['Pengiriman', p.shippingInformation || '-'], ['Retur', p.returnPolicy || '-']],
    discount: p.discountPercentage
  };
}

function fromMK(p) {
  const img = fixUrl(p.image_link) || fixUrl(p.api_featured_image);
  return {
    id: 'm-' + p.id,
    title: (p.name || '').trim(),
    brand: cap(p.brand) || 'GlowBeauty',
    price: parseFloat(p.price) || 0,
    rating: p.rating,
    description: (p.description || '').replace(/\s+/g, ' ').trim(),
    image: img,
    images: [img],
    group: MK_GROUP[p.product_type] || 'lainnya',
    tags: p.tag_list || [],
    colors: (p.product_colors || []).slice(0, 24),
    stock: null,
    reviews: [],
    facts: [['Tipe produk', cap((p.product_type || '').replace('_', ' '))], ['Jumlah warna', String(p.product_colors?.length || 0)], ['Mata uang asli', p.currency || 'USD'], ['Merek', cap(p.brand)]]
  };
}

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Gagal memuat data (${res.status})`);
  return res.json();
}

let catalogPromise;
export function getCatalog() {
  catalogPromise ||= (async () => {
    const [dj, mk] = await Promise.allSettled([
      Promise.all(['skin-care', 'beauty'].map(c => getJSON(`${DJ}/category/${c}?limit=100`))),
      Promise.all(MK_TYPES.map(t => getJSON(`${MK}.json?product_type=${t}`)))
    ]);
    const list = [];
    try { (await getJSON(LOCAL)).forEach((p, i) => list.push(fromLocal(p, i))); } catch {}
    if (dj.status === 'fulfilled') dj.value.forEach(r => r.products.forEach(p => list.push(fromDJ(p))));
    if (mk.status === 'fulfilled') mk.value.flat().forEach(p => {
      const x = fromMK(p);
      if (x.title && x.price > 0 && x.rating && x.image) list.push(x);
    });
    if (!list.length) throw new Error('Tidak dapat terhubung ke server data');
    return list;
  })();
  return catalogPromise;
}

export async function getProduct(id) {
  const [src, num] = id.split('-');
  if (src === 's') return fromLocal((await getJSON(LOCAL))[+num], +num);
  if (src === 'd') return fromDJ(await getJSON(`${DJ}/${num}`));
  if (src === 'm') return fromMK(await getJSON(`${MK}/${num}.json`));
  throw new Error('Produk tidak valid');
}

export function formatRupiah(usd) {
  return 'Rp ' + (Math.round(usd * KURS / 1000) * 1000).toLocaleString('id-ID');
}

const TONES = ['#ffd9e2', '#e4d6fb', '#ffe1cf', '#d8f0ea', '#fde6f7'];
export const tone = id => TONES[parseInt(id.split('-')[1], 10) % TONES.length];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const FALLBACK = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#ffd9e2"/><text x="50" y="58" font-size="34" text-anchor="middle">*</text></svg>'
);

export const imgTag = (src, alt, cls = '') => {
  const cleanSrc = src && String(src).trim() ? String(src).trim() : '';
  const initialSrc = cleanSrc || FALLBACK;
  return `<img class="${cls}" src="${esc(initialSrc)}" alt="${esc(alt)}" loading="lazy" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src=decodeURIComponent('${encodeURIComponent(FALLBACK)}');}">`;
};