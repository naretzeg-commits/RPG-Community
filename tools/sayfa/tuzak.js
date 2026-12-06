import { TUZAK_TUR, TUZAK_KADEME, tuzakUret, tuzakHtml, tuzakMetin } from '../../assets/tools/tuzak.js';
import { mdIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('tz-tur').innerHTML = Object.entries(TUZAK_TUR).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
$('tz-kademe').innerHTML = Object.entries(TUZAK_KADEME).map(([k, v]) => `<option value="${k}">${v.ad}</option>`).join('');

let son = null;
function uret() {
  son = tuzakUret({ tur: $('tz-tur').value, kademe: Number($('tz-kademe').value) || 1 });
  $('tz-kart').innerHTML = tuzakHtml(son);
}

$('tuzak-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('tuzak-form').addEventListener('change', uret);
$('tz-yazdir').addEventListener('click', () => window.print());
$('tz-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(tuzakMetin(son)); $('tz-durum').textContent = 'Tuzak özeti panoya kopyalandı.'; }
  catch { $('tz-durum').textContent = 'Pano izni yok.'; }
});
$('tz-md').addEventListener('click', () => {
  if (!son) return;
  mdIndir('zindan-tuzagi.md', tuzakMetin(son));
  $('tz-durum').textContent = 'zindan-tuzagi.md indirildi.';
});
$('tz-oturum').addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'sahneler', metin: `${son.ad} (Algı ZD ${son.algiZd}): ${son.etki}` });
  $('tz-durum').textContent = 'Oturum kâğıdına aktarıldı.';
});
uret();
