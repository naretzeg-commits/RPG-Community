import { HAN_BOLGE, HAN_KALITE, hanUret, hanHtml, hanMetin } from '../../assets/tools/han.js';
import { mdIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('hn-bolge').innerHTML = Object.entries(HAN_BOLGE).map(([k, v]) => `<option value="${k}">${v.ad}</option>`).join('');
$('hn-kalite').innerHTML = Object.entries(HAN_KALITE).map(([k, v]) => `<option value="${k}"${k === 'orta' ? ' selected' : ''}>${v.ad}</option>`).join('');

let son = null;
function uret() {
  son = hanUret({ bolge: $('hn-bolge').value, kalite: $('hn-kalite').value });
  $('hn-kart').innerHTML = hanHtml(son);
}

$('han-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('han-form').addEventListener('change', uret);
$('hn-yazdir').addEventListener('click', () => window.print());
$('hn-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(hanMetin(son)); $('hn-durum').textContent = 'Han özeti panoya kopyalandı.'; }
  catch { $('hn-durum').textContent = 'Pano izni yok.'; }
});
$('hn-md').addEventListener('click', () => {
  if (!son) return;
  mdIndir('han-menusu.md', hanMetin(son));
  $('hn-durum').textContent = 'han-menusu.md indirildi.';
});
$('hn-oturum').addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'mekanlar', metin: `${son.ad} (${son.kaliteAd}) — ${son.hanci}` });
  $('hn-durum').textContent = 'Oturum kâğıdına aktarıldı.';
});
uret();
