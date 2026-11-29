import { PANO_ORTAMLARI, panoUret, panoHtml, panoMetin } from '../../assets/tools/pano.js';
import { mdIndir, kartPngIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('pn-ortam').innerHTML = PANO_ORTAMLARI.map((o) => `<option value="${o}">${o}</option>`).join('');

let son = null;
function uret() {
  son = panoUret({ ortam: $('pn-ortam').value, adet: $('pn-adet').value });
  $('pn-kart').innerHTML = panoHtml(son);
}

$('pano-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('pano-form').addEventListener('change', uret);
$('pn-yazdir').addEventListener('click', () => window.print());
$('pn-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(panoMetin(son)); $('pn-durum').textContent = 'İlan panosu kopyalandı.'; }
  catch { $('pn-durum').textContent = 'Pano izni yok.'; }
});
$('pn-md').addEventListener('click', () => {
  if (!son) return;
  mdIndir('ilan-panosu.md', panoMetin(son));
  $('pn-durum').textContent = 'ilan-panosu.md indirildi.';
});
$('pn-png').addEventListener('click', () => {
  if (!son) return;
  kartPngIndir({ baslik: `${son.ortam} — İlan Panosu`, alt: 'Güncel iş ilanları ve söylentiler', satirlar: son.ilanlar.map((x) => `[${x.tur}] ${x.baslik}: ${x.metin}`), dosyaAdi: 'ilan-panosu.png' });
  $('pn-durum').textContent = 'ilan-panosu.png indirildi.';
});
uret();
