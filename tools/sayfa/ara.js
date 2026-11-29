import { TURLER, siteAra, esc } from '../../assets/tools/arama.js';

const $ = (id) => document.getElementById(id);
$('sa-tur').innerHTML = TURLER.map((t) => `<option value="${t}">${t}</option>`).join('');

let indeks = [];
function ciz() {
  const q = $('sa-q').value;
  const tur = $('sa-tur').value;
  const sonuclar = siteAra(indeks, q, tur, 50);
  $('sa-sayac').textContent = sonuclar.length
    ? `${sonuclar.length} sonuç gösteriliyor (toplam ${indeks.length} kayıt içinde).`
    : 'Eşleşen sonuç bulunamadı. Farklı bir anahtar sözcük dene.';
  $('sa-liste').innerHTML = sonuclar.map((x) => `<li>
    <span class="rows__name"><a href="${esc(x.url)}">${esc(x.ad)}</a></span>
    <p>${esc(x.ozet)}</p>
    <span class="rows__value">${esc(x.tur)}</span>
  </li>`).join('');
}

const basQ = new URLSearchParams(location.search).get('q');
if (basQ) $('sa-q').value = basQ;

fetch('../../data/arama-indeks.json')
  .then((r) => r.json())
  .then((d) => { indeks = d; ciz(); })
  .catch(() => { $('sa-sayac').textContent = 'Arama indeksi yüklenemedi.'; });

$('site-ara-form').addEventListener('input', ciz);
$('site-ara-form').addEventListener('change', ciz);
$('site-ara-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
