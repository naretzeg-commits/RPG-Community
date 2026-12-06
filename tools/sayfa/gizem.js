import { GIZEM_TUR, gizemUret, gizemHtml, gizemMetin } from '../../assets/tools/gizem.js';
import { mdIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('gz-tur').innerHTML = Object.entries(GIZEM_TUR).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');

let son = null;
function uret() {
  son = gizemUret({ tur: $('gz-tur').value });
  $('gz-kart').innerHTML = gizemHtml(son);
}

$('gizem-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('gizem-form').addEventListener('change', uret);
$('gz-yazdir').addEventListener('click', () => window.print());
$('gz-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(gizemMetin(son)); $('gz-durum').textContent = 'Soruşturma dosyası panoya kopyalandı.'; }
  catch { $('gz-durum').textContent = 'Pano izni yok.'; }
});
$('gz-md').addEventListener('click', () => {
  if (!son) return;
  mdIndir('sorusturma-dosyasi.md', gizemMetin(son));
  $('gz-durum').textContent = 'sorusturma-dosyasi.md indirildi.';
});
$('gz-oturum').addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'sirlar', metin: `${son.vaka} — İpuçları: ${son.ipuclari.join(' | ')}` });
  $('gz-durum').textContent = 'Oturum kâğıdına aktarıldı.';
});
uret();
