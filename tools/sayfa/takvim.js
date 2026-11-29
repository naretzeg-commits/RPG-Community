import { TEMALAR, takvimOlustur, takvimHtml, takvimMetin } from '../../assets/tools/takvim.js';

const $ = (id) => document.getElementById(id);
$('tk-tema').innerHTML = Object.keys(TEMALAR).map((k) => `<option value="${k}">${k}</option>`).join('');

let son = null;
function ciz() {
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
$('tk-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(takvimMetin(son)); $('tk-durum').textContent = 'Takvim ve kronoloji panoya kopyalandı.'; }
  catch { $('tk-durum').textContent = 'Pano izni yok.'; }
});
ciz();
