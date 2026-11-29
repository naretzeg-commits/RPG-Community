import { SINIFLAR, suz, buyuSatirHtml, buyuKitabiHtml } from '../../assets/tools/buyuler.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-buyu-kitabi-v1';
$('bu-sinif').innerHTML = SINIFLAR.map((s) => `<option value="${s}">${s}</option>`).join('');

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
$('buyu-form').addEventListener('change', ciz);
$('buyu-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
ciz();
