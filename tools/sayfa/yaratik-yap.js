import { yaratikStatHtml, yaratikMetin } from '../../assets/tools/yaratik-yap.js';
import { mdIndir, kartPngIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);

function oku() {
  return {
    ad: $('yy-ad').value, tur: $('yy-tur').value, zs: $('yy-zs').value, cp: $('yy-cp').value,
    hiz: $('yy-hiz').value, zorluk: $('yy-zorluk').value,
    guc: $('yy-guc').value, cev: $('yy-cev').value, day: $('yy-day').value,
    zek: $('yy-zek').value, bil: $('yy-bil').value, kar: $('yy-kar').value,
    ozellikler: $('yy-oz').value, eylemler: $('yy-ey').value,
  };
}

function ciz() { $('yy-kart').innerHTML = yaratikStatHtml(oku()); }

$('yaratik-form').addEventListener('input', ciz);
$('yaratik-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('yy-yazdir').addEventListener('click', () => window.print());
$('yy-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(yaratikMetin(oku())); $('yy-durum').textContent = 'Statblock panoya kopyalandı.'; }
  catch { $('yy-durum').textContent = 'Pano izni yok.'; }
});
$('yy-md').addEventListener('click', () => {
  const y = oku();
  mdIndir('homebrew-varlik.md', `# ${y.ad}\n\n~~~\n${yaratikMetin(y)}\n~~~\n`);
  $('yy-durum').textContent = 'homebrew-varlik.md indirildi.';
});
$('yy-png').addEventListener('click', () => {
  const y = oku();
  kartPngIndir({ baslik: y.ad || 'Homebrew Varlık', alt: `${y.tur} · Zorluk ${y.zorluk}`, satirlar: yaratikMetin(y).split('\n').slice(1, 9), dosyaAdi: 'homebrew-kart.png' });
  $('yy-durum').textContent = 'homebrew-kart.png indirildi.';
});
ciz();
