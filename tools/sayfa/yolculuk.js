import { ARAZILER, MEVSIMLER, yolculukUret, yolculukHtml, yolculukMetin } from '../../assets/tools/yolculuk.js';

const $ = (id) => document.getElementById(id);
$('y-arazi').innerHTML = ARAZILER.map((a) => `<option value="${a}">${a}</option>`).join('');
$('y-mevsim').innerHTML = MEVSIMLER.map((m) => `<option value="${m}">${m}</option>`).join('');

let son = null;
function uret() {
  son = yolculukUret({ arazi: $('y-arazi').value, mevsim: $('y-mevsim').value });
  $('y-kart').innerHTML = yolculukHtml(son);
}

$('yol-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('yol-form').addEventListener('change', uret);
$('y-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(yolculukMetin(son)); $('y-durum').textContent = 'Yolculuk olayı panoya kopyalandı.'; }
  catch { $('y-durum').textContent = 'Pano izni yok.'; }
});
uret();
