import { KAMP_BOLGE, kampPlanla, kampHtml, kampMetin } from '../../assets/tools/kamp.js';
import { mdIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('kp-bolge').innerHTML = Object.entries(KAMP_BOLGE).map(([k, v]) => `<option value="${k}"${k === 'yaban' ? ' selected' : ''}>${v.ad}</option>`).join('');

let son = null;
function uret() {
  const oyuncular = $('kp-oyuncular').value.split('\n');
  son = kampPlanla({ oyuncular, bolge: $('kp-bolge').value });
  $('kp-kart').innerHTML = kampHtml(son);
}

$('kamp-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('kamp-form').addEventListener('change', uret);
$('kp-yazdir').addEventListener('click', () => window.print());
$('kp-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(kampMetin(son)); $('kp-durum').textContent = 'Kamp planı panoya kopyalandı.'; }
  catch { $('kp-durum').textContent = 'Pano izni yok.'; }
});
$('kp-md').addEventListener('click', () => {
  if (!son) return;
  mdIndir('kamp-nobet-plani.md', kampMetin(son));
  $('kp-durum').textContent = 'kamp-nobet-plani.md indirildi.';
});
$('kp-oturum').addEventListener('click', () => {
  if (!son) return;
  const olayli = son.vardiyalar.find((v) => v.olayli);
  oturumaAktar({ alan: 'sahneler', metin: olayli ? `Gece Nöbeti (${olayli.saat} · ${olayli.nobetci}): ${olayli.olay}` : `Sakin gece kampı (${son.bolgeAd}).` });
  $('kp-durum').textContent = 'Oturum kâğıdına aktarıldı.';
});
uret();
