import { ORNEK_MASALAR, GERI_BILDIRIM_SABLONU, masaEkle, masaSil, masaKapiListesiHtml, esc } from '../../assets/tools/masa-plani.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-masa-plani-v1';

let masalar = [];
try {
  const k = JSON.parse(localStorage.getItem(DEPO) || 'null');
  masalar = Array.isArray(k) ? k : [...ORNEK_MASALAR];
} catch { masalar = [...ORNEK_MASALAR]; }

function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(masalar)); } catch {} }

function ciz() {
  $('mp-kart').innerHTML = masaKapiListesiHtml(masalar, $('mp-etkinlik').value.trim() || 'Kulüp Oyun Gecesi', $('mp-tarih').value.trim());
  $('mp-yonetim').innerHTML = masalar.map((m) => `<li><span class="rows__name">${esc(m.ad)}</span><p>${esc(m.sistem)} · ${m.kontenjan} kişi</p><span class="rows__value"><button class="btn btn--secondary" type="button" data-sil="${esc(m.id)}">Sil</button></span></li>`).join('');
}

$('masa-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const ad = $('mp-ad').value.trim();
  if (!ad) { $('mp-durum').textContent = 'Masa adı yaz.'; return; }
  masalar = masaEkle(masalar, {
    ad,
    sistem: $('mp-sistem').value,
    gm: $('mp-gm').value,
    kontenjan: $('mp-kontenjan').value,
    seviye: $('mp-seviye').value,
    not: $('mp-not').value,
  });
  kaydet();
  ciz();
  $('mp-ad').value = '';
  $('mp-not').value = '';
  $('mp-durum').textContent = 'Masa eklendi.';
});

$('mp-etkinlik').addEventListener('input', ciz);
$('mp-tarih').addEventListener('input', ciz);

$('mp-yonetim').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-sil]');
  if (!btn) return;
  masalar = masaSil(masalar, btn.dataset.sil);
  kaydet();
  ciz();
});

$('mp-ornek').addEventListener('click', () => { masalar = [...ORNEK_MASALAR]; kaydet(); ciz(); $('mp-durum').textContent = 'Örnek masalar yüklendi.'; });
$('mp-yazdir').addEventListener('click', () => window.print());
$('mp-anket').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(GERI_BILDIRIM_SABLONU); $('mp-durum').textContent = 'Anonim geri bildirim şablonu kopyalandı.'; }
  catch { $('mp-durum').textContent = 'Pano izni yok.'; }
});

ciz();
