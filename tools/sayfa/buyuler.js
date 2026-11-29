import { SINIFLAR, BUYULER, suz, buyuSatirHtml, buyuKitabiHtml } from '../../assets/tools/buyuler.js';
import { ekle } from '../../assets/tools/canta.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-buyu-kitabi-v1';
$('bu-sinif').innerHTML = SINIFLAR.map((s) => `<option value="${s}">${s}</option>`).join('');
const urlSinif = new URLSearchParams(location.search).get('sinif');
if (urlSinif && SINIFLAR.includes(urlSinif)) $('bu-sinif').value = urlSinif;

function sevHapGuncelle() {
  const v = $('bu-sev').value;
  for (const b of document.querySelectorAll('#bu-sev-hap button[data-bu-sev]')) {
    const sec = b.dataset.buSev === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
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

function ciz() {
  const l = suz({
    sorgu: $('bu-ara').value,
    seviye: $('bu-sev').value,
    sinif: $('bu-sinif').value,
    odak: $('bu-odak').checked,
    rituel: $('bu-rituel').checked,
  });
  $('bu-sayac').textContent = l.length ? `${l.length} büyü gösteriliyor.` : 'Eşleşen büyü bulunamadı.';
  $('bu-liste').innerHTML = l.map((b) => buyuSatirHtml(b, secili.includes(b.en))).join('');
  $('bu-kitap').innerHTML = buyuKitabiHtml(secili);
}

$('bu-liste').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-kitap]');
  if (!btn) return;
  const ad = btn.dataset.kitap;
  if (secili.includes(ad)) secili = secili.filter((x) => x !== ad);
  else secili.push(ad);
  sakla();
  ciz();
});
$('bu-yazdir').addEventListener('click', () => window.print());
$('bu-temizle').addEventListener('click', () => { secili = []; sakla(); ciz(); });
$('buyu-form').addEventListener('input', ciz);
$('buyu-form').addEventListener('change', () => { sevHapGuncelle(); ciz(); });
$('buyu-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
ciz();

// Büyü kitabını Masa Çantam'a aktar
$('bu-canta').addEventListener('click', () => {
  const secilenler = BUYULER.filter((b) => secili.includes(b.en));
  if (!secilenler.length) { $('bu-sayac').textContent = 'Önce kitabına büyü ekle.'; return; }
  let n = 0;
  for (const b of secilenler) {
    const r = ekle({ tur: 'Büyü', id: b.en, ad: b.tr + ' (' + b.en + ')', url: 'araclar/buyuler/', satirlar: [(b.sev === 0 ? 'Küçük büyü' : b.sev + '. seviye') + (b.odak ? ' · Odaklanma' : '') + (b.rituel ? ' · Ritüel' : ''), b.sinif.join(', ')], ozet: b.ozet });
    if (r.tamam) n++;
  }
  $('bu-sayac').textContent = n + ' büyü Masa Çantana eklendi.';
});
