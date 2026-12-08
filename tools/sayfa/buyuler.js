import { SINIFLAR, BUYULER, suz, buyuSatirHtml, buyuKitabiHtml } from '../../assets/tools/buyuler.js';
import { ekle, sil } from '../../assets/tools/canta.js';
import { hizliZarBagla } from '../../assets/tools/hizli-zar.js';

const $ = (id) => document.getElementById(id);
hizliZarBagla(document);
const DEPO = 'rpgcommunity-buyu-kitabi-v1';
$('bu-sinif').innerHTML = SINIFLAR.map((s) => `<option value="${s}">${s}</option>`).join('');
const urlSinif = new URLSearchParams(location.search).get('sinif');
if (urlSinif && SINIFLAR.includes(urlSinif)) $('bu-sinif').value = urlSinif;

function sevHapGuncelle() {
  const v = $('bu-sev').value;
  for (const b of document.querySelectorAll('#bu-sev-hap button[data-bu-sev]')) {
    const sec = b.dataset.buSev === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
$('bu-sev-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-bu-sev]');
  if (!b) return;
  $('bu-sev').value = b.dataset.buSev;
  sevHapGuncelle();
  ciz();
});

let secili = [];
try { secili = JSON.parse(localStorage.getItem(DEPO) || '[]'); } catch { secili = []; }
if (!Array.isArray(secili)) secili = [];

function sakla() { try { localStorage.setItem(DEPO, JSON.stringify(secili)); } catch {} }
function durum(m) { const d = $('bu-durum'); if (d) d.textContent = m; }

function cantaSenkron(buyuObj, ekleMi) {
  if (!buyuObj) return;
  if (ekleMi) {
    ekle({
      tur: 'Büyü',
      id: buyuObj.en,
      ad: buyuObj.tr + ' (' + buyuObj.en + ')',
      url: 'araclar/buyuler/',
      satirlar: [(buyuObj.sev === 0 ? 'Küçük büyü' : buyuObj.sev + '. seviye') + (buyuObj.odak ? ' · Odaklanma' : '') + (buyuObj.rituel ? ' · Ritüel' : ''), buyuObj.sinif.join(', ')],
      ozet: buyuObj.ozet,
    });
  } else {
    sil('Büyü', buyuObj.en);
  }
  dispatchEvent(new Event('storage'));
}

const SINIF_SINIR = {
  Ozan: 6, Büyücü: 9, Rahip: 7, Druid: 6, Sihirbaz: 6, Büyübağlı: 4, Paladin: 4, Korucu: 4,
};

function aktifSinir() {
  if (!$('bu-sinirla')?.checked) return null;
  const s = $('bu-sinif')?.value;
  return s && SINIF_SINIR[s] ? SINIF_SINIR[s] : null;
}

function toggleBuyu(ad) {
  const b = BUYULER.find((x) => x.en === ad);
  if (!b) return;
  const vardi = secili.includes(ad);
  if (vardi) {
    secili = secili.filter((x) => x !== ad);
    cantaSenkron(b, false);
    durum(`${b.tr} sepetten çıkarıldı.`);
  } else {
    const sinir = aktifSinir();
    if (sinir && secili.length >= sinir) {
      durum(`${$('bu-sinif').value} için başlangıç sınırı (${sinir} büyü) doldu. Önce bir büyü çıkar veya "Sınıf büyü sınırını uygula" kutusunu kaldır.`);
      return;
    }
    secili.push(ad);
    cantaSenkron(b, true);
    durum(`${b.tr} sepete eklendi.${sinir ? ` (${secili.length}/${sinir})` : ''}`);
  }
  sakla();
  ciz();
}

function ciz() {
  const l = suz({
    sorgu: $('bu-ara').value,
    seviye: $('bu-sev').value,
    sinif: $('bu-sinif').value,
    odak: $('bu-odak').checked,
    rituel: $('bu-rituel').checked,
  });
  $('bu-sayac').textContent = l.length ? `${l.length} büyü gösteriliyor. Eklemek veya çıkarmak için herhangi bir büyüye tıkla.` : 'Eşleşen büyü bulunamadı.';
  $('bu-liste').innerHTML = l.map((b) => buyuSatirHtml(b, secili.includes(b.en))).join('');
  $('bu-kitap').innerHTML = buyuKitabiHtml(secili);
}

$('bu-liste').addEventListener('click', (e) => {
  if (e.target.closest('.hz-chip')) return;
  const hedef = e.target.closest('[data-kitap]');
  if (!hedef) return;
  toggleBuyu(hedef.dataset.kitap);
});
$('bu-liste').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const satir = e.target.closest('li[data-kitap]');
  if (!satir || e.target.closest('button')) return;
  e.preventDefault();
  toggleBuyu(satir.dataset.kitap);
});

$('bu-karaktere')?.addEventListener('click', () => {
  const secilenler = BUYULER.filter((b) => secili.includes(b.en)).sort((a, b) => a.sev - b.sev || a.tr.localeCompare(b.tr, 'tr'));
  if (!secilenler.length) { durum('Önce soldan en az 1 büyü seç (büyüye tıklaman yeterli).'); return; }
  const OZEL_KEY = 'rpgcommunity-kk-ozel-v1';
  let mevcut = [];
  try { const k = JSON.parse(localStorage.getItem(OZEL_KEY) || '[]'); if (Array.isArray(k)) mevcut = k; } catch {}
  let eklenen = 0;
  for (const b of secilenler) {
    const etiket = `${b.tr} (${b.sev === 0 ? 'Küçük' : b.sev + '. sv'})`;
    if (!mevcut.some((x) => x.ad === etiket)) {
      mevcut.push({ ad: etiket, sal: b.odak ? 'Odak' : '', has: b.rituel ? 'Ritüel' : '' });
      eklenen++;
    }
  }
  try { localStorage.setItem(OZEL_KEY, JSON.stringify(mevcut)); } catch {}
  const d = $('bu-durum');
  if (d) d.innerHTML = `${eklenen ? eklenen + ' büyü aktif karakter kâğıdına eklendi.' : 'Seçili büyüler zaten karakterinde kayıtlı.'} <a class="link" href="../karakter/">Karakter kâğıdında aç →</a>`;
});
$('bu-yazdir').addEventListener('click', () => {
  if (!secili.length) { durum('Önce soldan en az 1 büyü seç (büyüye tıklaman yeterli).'); return; }
  window.print();
});
$('bu-kopyala')?.addEventListener('click', async () => {
  const secilenler = BUYULER.filter((b) => secili.includes(b.en)).sort((a, b) => a.sev - b.sev || a.tr.localeCompare(b.tr, 'tr'));
  if (!secilenler.length) { durum('Önce listene büyü ekle.'); return; }
  const metin = '**Büyü Listem (' + secilenler.length + ' büyü)**\n' + secilenler.map((b) => `- **${b.tr}** (${b.en}, ${b.sev === 0 ? 'Küçük' : b.sev + '. sv'}${b.odak ? ', Odak' : ''}${b.rituel ? ', Ritüel' : ''}): ${b.ozet}`).join('\n');
  try { await navigator.clipboard.writeText(metin); durum(secilenler.length + ' büyü Discord biçiminde kopyalandı.'); }
  catch { durum('Pano izni yok.'); }
});
$('bu-temizle').addEventListener('click', () => {
  for (const ad of secili) sil('Büyü', ad);
  secili = [];
  sakla();
  dispatchEvent(new Event('storage'));
  ciz();
  durum('Büyü listesi temizlendi.');
});
$('buyu-form').addEventListener('input', ciz);
$('buyu-form').addEventListener('change', () => { sevHapGuncelle(); ciz(); });
$('buyu-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
ciz();
