import { TONLAR, kancaUret, kancaHtml, kancaMetin } from '../../assets/tools/kanca.js';
import { mdIndir, kartPngIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('kn-ton').innerHTML = TONLAR.map((t) => `<option value="${t}">${t}</option>`).join('');

let son = null;
function uret() {
  son = kancaUret({ ton: $('kn-ton').value });
  $('kn-kart').innerHTML = kancaHtml(son);
}

$('kanca-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('kanca-form').addEventListener('change', uret);
$('kn-yazdir').addEventListener('click', () => window.print());
$('kn-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(kancaMetin(son)); $('kn-durum').textContent = 'Macera iskeleti panoya kopyalandı.'; }
  catch { $('kn-durum').textContent = 'Pano izni yok.'; }
});
$('kn-md')?.addEventListener('click', () => {
  if (!son) return;
  mdIndir('macera-iskeleti.md', `# Tek Oturumluk Macera (${son.ton})\n\n${kancaMetin(son)}\n`);
  $('kn-durum').textContent = 'macera-iskeleti.md indirildi.';
});
$('kn-png')?.addEventListener('click', () => {
  if (!son) return;
  kartPngIndir({ baslik: 'Tek Oturumluk Macera', alt: `${son.ton} · Merkez varlık: ${son.tehdit.ad} (Zorluk ${son.tehdit.cr})`, satirlar: [`Kanca: ${son.kanca}`, `Mekân: ${son.mekan}`, `Dönüm: ${son.donum}`, `Ödül: ${son.odul}`], dosyaAdi: 'macera-iskeleti.png' });
  $('kn-durum').textContent = 'macera-iskeleti.png indirildi.';
});
$('kn-oturum')?.addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'baslangic', metin: son.kanca });
  oturumaAktar({ alan: 'mekanlar', metin: son.mekan });
  oturumaAktar({ alan: 'sirlar', metin: son.donum });
  oturumaAktar({ alan: 'karsilasma', metin: `${son.tehdit.ad} (Zorluk ${son.tehdit.cr}) · Ödül: ${son.odul}` });
  $('kn-durum').textContent = 'Tüm 4 blok Oturum hazırlık kâğıdına aktarıldı.';
});
uret();
