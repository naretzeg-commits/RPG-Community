import { DERECELER, yeminEkle, yeminIlerlet, yeminSil, yeminListeHtml } from '../../assets/tools/solo.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-solo-v1';
$('sl-derece').innerHTML = DERECELER.map((d) => `<option value="${d}">${d}</option>`).join('');

let yeminler = [];
try {
  const k = JSON.parse(localStorage.getItem(DEPO) || 'null');
  if (Array.isArray(k)) yeminler = k;
} catch {}

function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(yeminler)); } catch {} }
function ciz() { $('sl-liste').innerHTML = yeminListeHtml(yeminler); }

$('solo-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const baslik = $('sl-baslik').value.trim();
  if (!baslik) { $('sl-durum').textContent = 'Önce bir yemin yaz.'; return; }
  yeminler = yeminEkle(yeminler, { baslik, derece: $('sl-derece').value, not: $('sl-not').value });
  kaydet();
  ciz();
  $('sl-baslik').value = '';
  $('sl-not').value = '';
  $('sl-durum').textContent = 'Yemin deftere eklendi.';
});

$('sl-liste').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.ileri) yeminler = yeminIlerlet(yeminler, b.dataset.ileri, 1);
  else if (b.dataset.geri) yeminler = yeminIlerlet(yeminler, b.dataset.geri, -1);
  else if (b.dataset.sil) yeminler = yeminSil(yeminler, b.dataset.sil);
  else return;
  kaydet();
  ciz();
});

ciz();
