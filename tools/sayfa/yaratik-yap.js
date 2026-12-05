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
$('yy-png')?.addEventListener('click', () => {
  const y = oku();
  kartPngIndir({ baslik: y.ad || 'Homebrew Varlık', alt: `${y.tur} · Zorluk ${y.zorluk}`, satirlar: yaratikMetin(y).split('\n').slice(1, 9), dosyaAdi: 'homebrew-kart.png' });
  $('yy-durum').textContent = 'homebrew-kart.png indirildi.';
});

// Simple Monster Stats by CR (Tek Tıkla Doğaçlama Yaratık Matrisi)
const CR_MATRIS = [
  { cr: '0', tp: 10, zs: 12, cp: 4, isabet: 2, sal: 1, hasar: '1d4', guc: 8, cev: 11, day: 10, zek: 8, bil: 10, kar: 8 },
  { cr: '1/4', tp: 50, zs: 13, cp: 12, isabet: 3, sal: 1, hasar: '1d6+1', guc: 11, cev: 13, day: 11, zek: 9, bil: 10, kar: 9 },
  { cr: '1/2', tp: 100, zs: 13, cp: 22, isabet: 3, sal: 1, hasar: '1d8+2', guc: 12, cev: 13, day: 12, zek: 10, bil: 11, kar: 10 },
  { cr: '1', tp: 200, zs: 14, cp: 32, isabet: 4, sal: 1, hasar: '2d6+2', guc: 14, cev: 13, day: 13, zek: 10, bil: 11, kar: 10 },
  { cr: '2', tp: 450, zs: 14, cp: 45, isabet: 5, sal: 2, hasar: '1d8+3', guc: 15, cev: 13, day: 14, zek: 10, bil: 12, kar: 10 },
  { cr: '3', tp: 700, zs: 15, cp: 60, isabet: 5, sal: 2, hasar: '2d6+3', guc: 16, cev: 14, day: 15, zek: 11, bil: 12, kar: 11 },
  { cr: '5', tp: 1800, zs: 16, cp: 95, isabet: 6, sal: 2, hasar: '2d8+4', guc: 18, cev: 14, day: 16, zek: 11, bil: 13, kar: 12 },
  { cr: '8', tp: 3900, zs: 17, cp: 135, isabet: 7, sal: 2, hasar: '3d8+4', guc: 19, cev: 15, day: 18, zek: 12, bil: 14, kar: 13 },
  { cr: '10', tp: 5900, zs: 17, cp: 165, isabet: 8, sal: 3, hasar: '2d10+5', guc: 20, cev: 15, day: 18, zek: 14, bil: 15, kar: 14 },
  { cr: '13', tp: 10000, zs: 18, cp: 205, isabet: 9, sal: 3, hasar: '3d10+5', guc: 21, cev: 16, day: 20, zek: 15, bil: 16, kar: 16 },
  { cr: '17', tp: 18000, zs: 19, cp: 265, isabet: 11, sal: 3, hasar: '4d10+6', guc: 23, cev: 16, day: 22, zek: 16, bil: 17, kar: 18 },
  { cr: '20', tp: 25000, zs: 20, cp: 320, isabet: 12, sal: 4, hasar: '4d10+7', guc: 25, cev: 17, day: 24, zek: 18, bil: 18, kar: 20 },
];
const matrisEl = $('yy-cr-matris');
if (matrisEl) {
  matrisEl.innerHTML = CR_MATRIS.map((m, i) => `<button type="button" class="btn btn--secondary btn--sm" data-crm="${i}" title="ZS ${m.zs} · CP ${m.cp} · +${m.isabet} isabet">ZD ${m.cr}</button>`).join('');
  matrisEl.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-crm]');
    if (!b) return;
    const m = CR_MATRIS[Number(b.dataset.crm)];
    $('yy-zs').value = `${m.zs} (doğal zırh)`;
    $('yy-cp').value = `${m.cp}`;
    $('yy-zorluk').value = `${m.cr} (${m.tp.toLocaleString('tr-TR')} TP)`;
    $('yy-guc').value = m.guc; $('yy-cev').value = m.cev; $('yy-day').value = m.day;
    $('yy-zek').value = m.zek; $('yy-bil').value = m.bil; $('yy-kar').value = m.kar;
    $('yy-ey').value = `${m.sal > 1 ? `Çoklu Saldırı: Turunda ${m.sal} saldırı yapar.\n` : ''}Ana Saldırı: Yakın saldırı, +${m.isabet} isabet, (${m.hasar}) hasar.`;
    ciz();
    $('yy-durum').textContent = `ZD ${m.cr} temel canavar değerleri (ZS ${m.zs}, CP ${m.cp}, +${m.isabet} isabet) dolduruldu.`;
  });
}
ciz();
