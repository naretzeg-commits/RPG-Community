import { DUKKAN_TURLERI, dukkanUret, dukkanHtml, dukkanMetin } from '../../assets/tools/dukkan.js';
import { mdIndir, kartPngIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('dk-tur').innerHTML = DUKKAN_TURLERI.map((t) => `<option value="${t}">${t}</option>`).join('');

let son = null;
function uret() {
  son = dukkanUret({ tur: $('dk-tur').value });
  $('dk-kart').innerHTML = dukkanHtml(son);
}

$('dukkan-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('dukkan-form').addEventListener('change', uret);
$('dk-yazdir').addEventListener('click', () => window.print());
$('dk-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(dukkanMetin(son)); $('dk-durum').textContent = 'Dükkân özeti panoya kopyalandı.'; }
  catch { $('dk-durum').textContent = 'Pano izni yok.'; }
});
$('dk-md')?.addEventListener('click', () => {
  if (!son) return;
  mdIndir('dukkan.md', `# ${son.ad}\n\n${dukkanMetin(son)}\n`);
  $('dk-durum').textContent = 'dukkan.md indirildi.';
});
$('dk-png')?.addEventListener('click', () => {
  if (!son) return;
  kartPngIndir({ baslik: son.ad, alt: `${son.tur} · ${son.tuccar.ad} (İkna ZD ${son.tuccar.zd})`, satirlar: [son.tuccar.kisilik, `Sır: ${son.tuccar.sir}`, ...son.stok.slice(0, 4).map(([e, f]) => `${e}: ${f}`)], dosyaAdi: 'dukkan-kart.png' });
  $('dk-durum').textContent = 'dukkan-kart.png indirildi.';
});
$('dk-oturum')?.addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'mekanlar', metin: `${son.ad} (${son.tur}) — ${son.tuccar.ad}` });
  oturumaAktar({ alan: 'sirlar', metin: `${son.ad}: ${son.tuccar.sir}` });
  $('dk-durum').textContent = 'Oturum hazırlık kâğıdına aktarıldı.';
});
uret();
