import { TEMALAR, takvimOlustur, takvimHtml, takvimMetin } from '../../assets/tools/takvim.js';
import { mdIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const temaAdlari = Object.keys(TEMALAR);
$('tk-tema').innerHTML = temaAdlari.map((k) => `<option value="${k}">${k}</option>`).join('');
if ($('tk-tema-hap')) {
  $('tk-tema-hap').innerHTML = temaAdlari.map((k, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-tk-tema="${k}" aria-pressed="${i === 0 ? 'true' : 'false'}">${k}</button>`).join('');
  $('tk-tema-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-tk-tema]');
    if (!b) return;
    $('tk-tema').value = b.dataset.tkTema;
    ciz();
  });
}

let son = null;
function hapGuncelle() {
  const v = $('tk-tema').value;
  for (const b of document.querySelectorAll('#tk-tema-hap button[data-tk-tema]')) {
    const sec = b.dataset.tkTema === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
function ciz() {
  hapGuncelle();
  son = takvimOlustur({
    evren: $('tk-evren').value,
    tema: $('tk-tema').value,
    yil: $('tk-yil').value,
    gunSayisi: $('tk-gun').value,
    olaylar: $('tk-olay').value,
  });
  $('tk-kart').innerHTML = takvimHtml(son);
}

$('takvim-form').addEventListener('input', ciz);
$('takvim-form').addEventListener('change', ciz);
$('takvim-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('tk-yazdir').addEventListener('click', () => window.print());
$('tk-md')?.addEventListener('click', () => {
  if (!son) return;
  mdIndir('takvim-kronoloji.md', takvimMetin(son) + '\n');
  $('tk-durum').textContent = 'takvim-kronoloji.md indirildi.';
});
$('tk-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(takvimMetin(son)); $('tk-durum').textContent = 'Takvim ve kronoloji panoya kopyalandı.'; }
  catch { $('tk-durum').textContent = 'Pano izni yok.'; }
});
ciz();
