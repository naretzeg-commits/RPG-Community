import { ILISKI_DURUMLARI, ORNEK_ILISKILER, iliskiEkle, iliskiSil, iliskiMarkdown, iliskiListeHtml, iliskiSvg } from '../../assets/tools/iliski.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-iliski-v1';
$('il-durum').innerHTML = ILISKI_DURUMLARI.map((d) => `<option value="${d}">${d}</option>`).join('');

let liste = [];
try {
  const k = JSON.parse(localStorage.getItem(DEPO) || 'null');
  liste = Array.isArray(k) ? k : [...ORNEK_ILISKILER];
} catch { liste = [...ORNEK_ILISKILER]; }

function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(liste)); } catch {} }
function ciz() {
  $('il-liste').innerHTML = iliskiListeHtml(liste);
  if ($('il-svg')) $('il-svg').innerHTML = iliskiSvg(liste);
}

$('iliski-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const a = $('il-a').value.trim(), b = $('il-b').value.trim();
  if (!a || !b) { $('il-bilgi').textContent = 'İki taraf adını da yaz.'; return; }
  liste = iliskiEkle(liste, { tarafA: a, tarafB: b, durum: $('il-durum').value, not: $('il-not').value });
  kaydet();
  ciz();
  $('il-a').value = '';
  $('il-b').value = '';
  $('il-not').value = '';
  $('il-bilgi').textContent = 'İlişki kaydı eklendi.';
});

$('il-liste').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-sil]');
  if (!btn) return;
  liste = iliskiSil(liste, btn.dataset.sil);
  kaydet();
  ciz();
});

$('il-ornek').addEventListener('click', () => { liste = [...ORNEK_ILISKILER]; kaydet(); ciz(); $('il-bilgi').textContent = 'Örnek matris yüklendi.'; });
$('il-temizle').addEventListener('click', () => { liste = []; kaydet(); ciz(); $('il-bilgi').textContent = 'Matris temizlendi.'; });
$('il-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(iliskiMarkdown(liste)); $('il-bilgi').textContent = 'İlişki matrisi panoya kopyalandı.'; }
  catch { $('il-bilgi').textContent = 'Pano izni yok.'; }
});
$('il-png')?.addEventListener('click', () => {
  const svgMetin = iliskiSvg(liste);
  const blob = new Blob([svgMetin], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = 1360; c.height = 840;
    c.getContext('2d').drawImage(img, 0, 0, 1360, 840);
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = 'iliski-agi.png';
    a.click();
    URL.revokeObjectURL(url);
    $('il-bilgi').textContent = 'iliski-agi.png indirildi.';
  };
  img.src = url;
});
ciz();
