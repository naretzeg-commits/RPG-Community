import { YERLESIM_OLCEKLERI, kasabaUret, kasabaHtml, kasabaMetin } from '../../assets/tools/kasaba.js';
import { mdIndir, kartPngIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('ks-olcek').innerHTML = YERLESIM_OLCEKLERI.map((o) => `<option value="${o}">${o}</option>`).join('');

let son = null;
function uret() {
  son = kasabaUret({ olcek: $('ks-olcek').value });
  $('ks-kart').innerHTML = kasabaHtml(son);
}

$('kasaba-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('kasaba-form').addEventListener('change', uret);
$('ks-yazdir').addEventListener('click', () => window.print());
$('ks-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(kasabaMetin(son)); $('ks-durum').textContent = 'Yerleşim özeti panoya kopyalandı.'; }
  catch { $('ks-durum').textContent = 'Pano izni yok.'; }
});
$('ks-md')?.addEventListener('click', () => {
  if (!son) return;
  mdIndir('kasaba.md', `# ${son.ad}\n\n${kasabaMetin(son)}\n`);
  $('ks-durum').textContent = 'kasaba.md indirildi.';
});
$('ks-png')?.addEventListener('click', () => {
  if (!son) return;
  kartPngIndir({ baslik: son.ad, alt: `${son.olcek} · ${son.yonetim}`, satirlar: [`Ekonomi: ${son.ekonomi}`, `Gerilim: ${son.gerilim}`, ...son.kancalar.map((k) => `Kanca: ${k}`)], dosyaAdi: 'kasaba-kart.png' });
  $('ks-durum').textContent = 'kasaba-kart.png indirildi.';
});
$('ks-oturum')?.addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'mekanlar', metin: `${son.ad} (${son.olcek}) — ${son.yapilar.join(', ')}` });
  oturumaAktar({ alan: 'sirlar', metin: `${son.ad} gerilimi: ${son.gerilim}` });
  $('ks-durum').textContent = 'Oturum hazırlık kâğıdına aktarıldı.';
});
uret();
