import { ORNEK_BOLGELER, bolgeEkle, bolgeSil, bolgeMarkdown, bolgeListeHtml } from '../../assets/tools/bolge-defteri.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-bolge-defteri-v1';

let bolgeler = [];
try {
  const kayit = JSON.parse(localStorage.getItem(DEPO) || 'null');
  if (Array.isArray(kayit)) bolgeler = kayit;
  else bolgeler = [...ORNEK_BOLGELER];
} catch {
  bolgeler = [...ORNEK_BOLGELER];
}

function kaydet() {
  try { localStorage.setItem(DEPO, JSON.stringify(bolgeler)); } catch {}
}

function ciz() {
  $('bd-liste').innerHTML = bolgeListeHtml(bolgeler);
}

$('bolge-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const ad = $('bd-ad').value.trim();
  if (!ad) { $('bd-durum-bilgi').textContent = 'Önce bir bölge adı yaz.'; return; }
  bolgeler = bolgeEkle(bolgeler, {
    ad,
    sahip: $('bd-sahip').value,
    baskent: $('bd-baskent').value,
    kaynak: $('bd-kaynak').value,
    sinir: $('bd-sinir').value,
    durum: $('bd-durum').value,
  });
  kaydet();
  ciz();
  $('bd-ad').value = '';
  $('bd-durum').value = '';
  $('bd-durum-bilgi').textContent = `${ad} deftere eklendi.`;
});

$('bd-liste').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-sil]');
  if (!btn) return;
  bolgeler = bolgeSil(bolgeler, btn.dataset.sil);
  kaydet();
  ciz();
  $('bd-durum-bilgi').textContent = 'Bölge silindi.';
});

$('bd-ornek').addEventListener('click', () => {
  bolgeler = [...ORNEK_BOLGELER];
  kaydet();
  ciz();
  $('bd-durum-bilgi').textContent = 'Örnek bölgeler yüklendi.';
});

$('bd-temizle').addEventListener('click', () => {
  bolgeler = [];
  kaydet();
  ciz();
  $('bd-durum-bilgi').textContent = 'Defter temizlendi.';
});

$('bd-kopyala').addEventListener('click', async () => {
  const metin = bolgeMarkdown(bolgeler, $('bd-evren').value.trim() || 'Bölge ve Sınır Defteri');
  try {
    await navigator.clipboard.writeText(metin);
    $('bd-durum-bilgi').textContent = 'Bölge özeti panoya kopyalandı.';
  } catch {
    $('bd-durum-bilgi').textContent = 'Pano izni yok.';
  }
});

$('bd-json').addEventListener('click', () => {
  const tarih = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify({ evren: $('bd-evren').value, bolgeler }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `bolge-defteri-${tarih}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  $('bd-durum-bilgi').textContent = `bolge-defteri-${tarih}.json indirildi.`;
});

ciz();
