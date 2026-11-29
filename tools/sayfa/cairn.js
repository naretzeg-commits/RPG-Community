import { cairnUret, cairnHtml, cairnMetin } from '../../assets/tools/cairn.js';

const $ = (id) => document.getElementById(id);
let son = null;

function uret() {
  son = cairnUret();
  $('cr-kart').innerHTML = cairnHtml(son);
}

$('cr-uret').addEventListener('click', uret);
$('cr-yazdir').addEventListener('click', () => window.print());
$('cr-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(cairnMetin(son)); $('cr-durum').textContent = 'Cairn karakteri panoya kopyalandı.'; }
  catch { $('cr-durum').textContent = 'Pano izni yok.'; }
});
uret();
