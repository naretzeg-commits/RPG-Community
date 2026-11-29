import { TEMALAR, TURLER, afisCiz, metinler, icsUret, tarihMetni } from '../../assets/tools/duyuru.js';

const $ = (id) => document.getElementById(id);
const form = $('duyuru-form');
const ANAHTAR = 'rpgc.duyuru.v1';
const HATIRLANAN = ['kulup', 'yer', 'iletisim', 'tema', 'bicim', 'emoji', 'imza'];

$('d-tur').innerHTML = TURLER.map((t) => `<option>${t}</option>`).join('');
$('d-tema').innerHTML = Object.entries(TEMALAR).map(([k, t]) => `<option value="${k}">${t.ad}</option>`).join('');

// varsayılan tarih: bir sonraki cumartesi
const d = new Date(); d.setDate(d.getDate() + (((6 - d.getDay() + 7) % 7) || 7));
$('d-tarih').value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// bu tarayıcıda hatırlanan alanlar
try {
  const kayit = JSON.parse(localStorage.getItem(ANAHTAR) || '{}');
  for (const k of HATIRLANAN) {
    const el = form.elements[k];
    if (!el || kayit[k] === undefined) continue;
    if (el.type === 'checkbox') el.checked = !!kayit[k]; else el.value = kayit[k];
  }
} catch { /* tarayıcı depolamayı engelliyorsa varsayılanlarla devam edilir */ }

// defterden gelen bilgi ("?baslik=...&tarih=...") kayıtlı değerlerin üstüne yazılır
const q = new URLSearchParams(location.search);
for (const [p, ad] of [['baslik', 'baslik'], ['tur', 'tur'], ['kulup', 'kulup'], ['tarih', 'tarih'], ['saat', 'saat'], ['yer', 'yer'], ['aciklama', 'aciklama']]) {
  const el = form.elements[ad], deger = q.get(p);
  if (!el || !deger) continue;
  if (el.tagName === 'SELECT' && ![...el.options].some((o) => o.value === deger)) continue;
  el.value = deger.slice(0, 200);
}

const veriAl = () => {
  const f = form.elements;
  return {
    baslik: f.baslik.value.trim(), tur: f.tur.value, kulup: f.kulup.value.trim(), tarih: f.tarih.value, saat: f.saat.value,
    yer: f.yer.value.trim(), aciklama: f.aciklama.value.trim(), kontenjan: f.kontenjan.value.replace(/\D/g, ''),
    iletisim: f.iletisim.value.trim(), yeni: f.yeni.checked, tema: f.tema.value, bicim: f.bicim.value, emoji: f.emoji.checked, imza: f.imza.checked,
  };
};
const dugmeler = () => [$('indir'), $('ics'), ...document.querySelectorAll('[data-kopya]')];

let sira = 0;
async function guncelle() {
  const v = veriAl();
  const eksik = [!v.baslik && 'etkinlik adı', !v.tarih && 'tarih', !v.saat && 'saat', !v.yer && 'yer'].filter(Boolean);
  for (const b of dugmeler()) b.disabled = eksik.length > 0;
  if (eksik.length) { $('durum').textContent = `Eksik bilgi: ${eksik.join(', ')}.`; return; }
  $('durum').textContent = '';
  const benim = ++sira;
  await afisCiz($('afis'), v, v.tema, v.bicim, v.imza);
  if (benim !== sira) return; // daha yeni bir güncelleme başladı
  $('deftere').href = '../defter/?' + new URLSearchParams({ ekle: '1', baslik: v.baslik, tur: v.tur, tarih: v.tarih, yer: v.yer, ozet: v.aciklama, kulup: v.kulup }).toString();
  $('afis').setAttribute('aria-label', `Etkinlik afişi: ${v.baslik}, ${tarihMetni(v.tarih, v.saat)}, ${v.yer}`);
  const m = metinler(v, v.emoji);
  for (const [ad, metin] of Object.entries(m)) $(`m-${ad}`).value = metin;
  try {
    const kayit = {};
    for (const k of HATIRLANAN) { const el = form.elements[k]; kayit[k] = el.type === 'checkbox' ? el.checked : el.value; }
    localStorage.setItem(ANAHTAR, JSON.stringify(kayit));
  } catch { /* depolama kapalı */ }
}

let bekle;
form.addEventListener('input', () => { clearTimeout(bekle); bekle = setTimeout(guncelle, 200); });
form.addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); guncelle(); });

const dosyaAdi = (v) => v.baslik.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'etkinlik';
const indir = (blob, ad) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ad; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };

$('indir').addEventListener('click', () => {
  const v = veriAl();
  $('afis').toBlob((b) => { indir(b, `afis-${dosyaAdi(v)}.png`); $('durum').textContent = 'Afiş indirildi.'; }, 'image/png');
});
$('ics').addEventListener('click', () => {
  const v = veriAl();
  indir(new Blob([icsUret(v)], { type: 'text/calendar;charset=utf-8' }), `etkinlik-${dosyaAdi(v)}.ics`);
  $('durum').textContent = 'Takvim dosyası indirildi.';
});
for (const b of document.querySelectorAll('[data-kopya]')) {
  b.addEventListener('click', async () => {
    const alan = $(b.dataset.kopya);
    try { await navigator.clipboard.writeText(alan.value); }
    catch { alan.select(); document.execCommand('copy'); }
    $('durum').textContent = `${b.dataset.ad} metni kopyalandı.`;
  });
}

guncelle();
