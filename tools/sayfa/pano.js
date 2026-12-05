import { PANO_ORTAMLARI, panoUret, panoHtml, panoMetin } from '../../assets/tools/pano.js';
import { mdIndir, kartPngIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('pn-ortam').innerHTML = PANO_ORTAMLARI.map((o) => `<option value="${o}">${o}</option>`).join('');
if ($('pn-ortam-hap')) {
  $('pn-ortam-hap').innerHTML = PANO_ORTAMLARI.map((o, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-pn-ortam="${o}" aria-pressed="${i === 0 ? 'true' : 'false'}">${o}</button>`).join('');
  $('pn-ortam-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-pn-ortam]');
    if (!b) return;
    $('pn-ortam').value = b.dataset.pnOrtam;
    uret();
  });
}

function panoFoto(ortam) {
  const s = String(ortam || '').toLowerCase();
  if (s.includes('liman') || s.includes('iskele')) return '../../img/foto/kizkalesi-k.jpg';
  if (s.includes('kale') || s.includes('sınır') || s.includes('garnizon')) return '../../img/foto/sumela-k.jpg';
  if (s.includes('lonca') || s.includes('pazar') || s.includes('meydan')) return '../../img/hazine-ganimet.jpg';
  return '../../img/portre/hanci.jpg';
}

let son = null;
function hapGuncelle() {
  const v = $('pn-ortam').value;
  for (const b of document.querySelectorAll('#pn-ortam-hap button[data-pn-ortam]')) {
    const sec = b.dataset.pnOrtam === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
function uret() {
  hapGuncelle();
  son = panoUret({ ortam: $('pn-ortam').value, adet: $('pn-adet').value });
  const img = `<img class="gv-kart__img io-giris-anim" src="${panoFoto(son.ortam)}" alt="${son.ortam} atmosferi (kamu malı)" width="640" height="200" loading="lazy">`;
  $('pn-kart').innerHTML = img + panoHtml(son);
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
$('pn-png')?.addEventListener('click', () => {
  if (!son) return;
  kartPngIndir({ baslik: `${son.ortam} — İlan Panosu`, alt: 'Güncel iş ilanları ve söylentiler', satirlar: son.ilanlar.map((x) => `[${x.tur}] ${x.baslik}: ${x.metin}`), dosyaAdi: 'ilan-panosu.png' });
  $('pn-durum').textContent = 'ilan-panosu.png indirildi.';
});
uret();
