import { ORNEK_SOY, uyeEkle, uyeSil, soyMarkdown, soySvg, esc } from '../../assets/tools/soyagaci.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-soyagaci-v1';

let uyeler = [];
try {
  const k = JSON.parse(localStorage.getItem(DEPO) || 'null');
  uyeler = Array.isArray(k) ? k : [...ORNEK_SOY];
} catch { uyeler = [...ORNEK_SOY]; }

function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(uyeler)); } catch {} }

function ciz() {
  const baslik = $('sy-baslik').value.trim() || 'Hanedan Soy Ağacı';
  $('sy-svg').innerHTML = soySvg(uyeler, baslik);
  $('sy-liste').innerHTML = uyeler.length
    ? uyeler.map((u) => `<li><span class="rows__name">${esc(u.ad)} <span class="muted">(${u.kusak}. kuşak)</span></span><p>${esc(u.unvan)} · ${esc(u.durum)}</p><span class="rows__value"><button class="btn btn--secondary" type="button" data-sil="${esc(u.id)}">Sil</button></span></li>`).join('')
    : '<li><span class="rows__name">Liste boş</span><p>Soldaki formdan üye ekle.</p><span class="rows__value">0</span></li>';
}

$('soy-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const ad = $('sy-ad').value.trim();
  if (!ad) { $('sy-bilgi').textContent = 'Önce bir karakter adı yaz.'; return; }
  uyeler = uyeEkle(uyeler, { ad, unvan: $('sy-unvan').value, kusak: $('sy-kusak').value, durum: $('sy-durum').value });
  kaydet();
  ciz();
  $('sy-ad').value = '';
  $('sy-unvan').value = '';
  $('sy-bilgi').textContent = `${ad} soy ağacına eklendi.`;
});

$('sy-baslik').addEventListener('input', ciz);
$('sy-liste').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sil]');
  if (!b) return;
  uyeler = uyeSil(uyeler, b.dataset.sil);
  kaydet();
  ciz();
});
$('sy-ornek').addEventListener('click', () => { uyeler = [...ORNEK_SOY]; kaydet(); ciz(); $('sy-bilgi').textContent = 'Örnek hanedan yüklendi.'; });
$('sy-temizle').addEventListener('click', () => { uyeler = []; kaydet(); ciz(); $('sy-bilgi').textContent = 'Soy ağacı temizlendi.'; });
$('sy-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(soyMarkdown(uyeler, $('sy-baslik').value.trim() || 'Hanedan Soy Ağacı')); $('sy-bilgi').textContent = 'Soy ağacı metni kopyalandı.'; }
  catch { $('sy-bilgi').textContent = 'Pano izni yok.'; }
});
$('sy-png').addEventListener('click', () => {
  const svgMetin = soySvg(uyeler, $('sy-baslik').value.trim() || 'Hanedan Soy Ağacı');
  const blob = new Blob([svgMetin], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = 1440; c.height = 840;
    c.getContext('2d').drawImage(img, 0, 0, 1440, 840);
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = 'soy-agaci.png';
    a.click();
    URL.revokeObjectURL(url);
    $('sy-bilgi').textContent = 'soy-agaci.png indirildi.';
  };
  img.src = url;
});

ciz();
