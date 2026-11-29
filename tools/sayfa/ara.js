import { TURLER, siteAra, esc } from '../../assets/tools/arama.js';

const $ = (id) => document.getElementById(id);
$('sa-tur').innerHTML = TURLER.map((t) => `<option value="${t}">${t}</option>`).join('');
if ($('sa-tur-hap')) {
  $('sa-tur-hap').innerHTML = TURLER.map((t, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-sa-tur="${esc(t)}" aria-selected="${i === 0 ? 'true' : 'false'}">${esc(t)}</button>`).join('');
}

function hapGuncelle() {
  const v = $('sa-tur').value;
  for (const b of document.querySelectorAll('#sa-tur-hap button[data-sa-tur]')) {
    const sec = b.dataset.saTur === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
}

let indeks = [];
function ciz() {
  hapGuncelle();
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

$('sa-tur-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sa-tur]');
  if (!b) return;
  $('sa-tur').value = b.dataset.saTur;
  ciz();
});
$('sa-oneriler')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sa-ornek]');
  if (!b) return;
  $('sa-q').value = b.dataset.saOrnek;
  ciz();
});

const basQ = new URLSearchParams(location.search).get('q');
if (basQ) $('sa-q').value = basQ;

fetch('../../data/arama-indeks.json')
  .then((r) => r.json())
  .then((d) => { indeks = d; ciz(); })
  .catch(() => { $('sa-sayac').textContent = 'Arama indeksi yüklenemedi.'; });

$('site-ara-form').addEventListener('input', ciz);
$('site-ara-form').addEventListener('change', ciz);
$('site-ara-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
