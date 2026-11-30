import { KATEGORILER, ara, satirHtml } from '../../assets/tools/sozluk.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

$('s-kat').innerHTML = KATEGORILER.map((k) => `<option value="${k}">${k}</option>`).join('');
if ($('s-kat-hap')) {
  $('s-kat-hap').innerHTML = KATEGORILER.map((k, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-s-kat="${k}" aria-pressed="${i === 0 ? 'true' : 'false'}">${k}</button>`).join('');
}

function flashCiz() {
  const havuz = ara('', 'Tümü');
  if (!havuz.length || !$('s-flash-ic')) return;
  const t = havuz[Math.floor(Math.random() * havuz.length)];
  $('s-flash-ic').innerHTML = `<span class="t-small muted" style="display:block;margin-bottom:2px;">Hızlı Terim Kartı · ${esc(t.kat)}</span><b>${esc(t.tr)}</b> <span class="muted">(${esc(t.en)})</span><p style="margin:4px 0 0;font-size:14px;">${esc(t.aciklama)}</p>`;
}
$('s-flash-yeni')?.addEventListener('click', flashCiz);
flashCiz();

function hapGuncelle() {
  const v = $('s-kat').value;
  for (const b of document.querySelectorAll('#s-kat-hap button[data-s-kat]')) {
    const sec = b.dataset.sKat === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}

function ciz() {
  hapGuncelle();
  const sonuclar = ara($('s-ara').value, $('s-kat').value);
  $('s-sayac').textContent = sonuclar.length
    ? `${sonuclar.length} terim gösteriliyor.`
    : 'Eşleşen terim bulunamadı. Farklı bir sözcükle dene.';
  $('s-liste').innerHTML = sonuclar.map(satirHtml).join('');
}

$('s-kat-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-s-kat]');
  if (!b) return;
  $('s-kat').value = b.dataset.sKat;
  ciz();
});
$('sozluk-form').addEventListener('input', ciz);
$('sozluk-form').addEventListener('change', ciz);
$('sozluk-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
ciz();
