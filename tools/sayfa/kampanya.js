import { ORNEK_SAATLER, saatEkle, saatDegistir, saatSil, saatSvg, saatMarkdown, esc } from '../../assets/tools/kampanya.js';
import { mdIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-kampanya-v1';

let saatler = [];
try {
  const k = JSON.parse(localStorage.getItem(DEPO) || 'null');
  saatler = Array.isArray(k) ? k : [...ORNEK_SAATLER];
} catch { saatler = [...ORNEK_SAATLER]; }

function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(saatler)); } catch {} }

function dilimHapGuncelle() {
  const v = String($('km-dilim').value);
  for (const b of document.querySelectorAll('#km-dilim-hap button[data-km-dilim]')) {
    const sec = b.dataset.kmDilim === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
$('km-dilim-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-km-dilim]');
  if (!b) return;
  $('km-dilim').value = b.dataset.kmDilim;
  dilimHapGuncelle();
});
$('km-dilim')?.addEventListener('change', dilimHapGuncelle);

function ciz() {
  $('km-liste').innerHTML = saatler.length
    ? saatler.map((s) => {
        const doluMu = s.dolu >= s.dilim;
        return `<li class="${doluMu ? 'km-dolu' : ''}">
        <span class="rows__name" style="display:flex;align-items:center;gap:12px;">${saatSvg(s.dilim, s.dolu)} <span>${esc(s.ad)} (${s.dolu}/${s.dilim})${doluMu ? ' <span class="rozet-uyari">TETİKLENDİ</span>' : ''}</span></span>
        <p>${esc(s.not || 'Tetikleyici notu yok.')}</p>
        <span class="rows__value">
          <button class="btn btn--secondary" type="button" data-arti="${esc(s.id)}">+1</button>
          <button class="btn btn--secondary" type="button" data-eksi="${esc(s.id)}">-1</button>
          <button class="btn btn--secondary" type="button" data-sil="${esc(s.id)}">Sil</button>
        </span>
      </li>`;
      }).join('')
    : '<li><span class="rows__name">Saat yok</span><p>Soldaki formdan ilk tehdit veya görev saatini ekle.</p><span class="rows__value">0</span></li>';
}

$('kamp-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const ad = $('km-ad').value.trim();
  if (!ad) { $('km-durum').textContent = 'Önce bir saat adı yaz.'; return; }
  saatler = saatEkle(saatler, { ad, dilim: $('km-dilim').value, not: $('km-not').value });
  kaydet(); ciz();
  $('km-ad').value = ''; $('km-not').value = '';
  $('km-durum').textContent = `${ad} eklendi.`;
});

$('km-liste').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.arti) saatler = saatDegistir(saatler, b.dataset.arti, 1);
  else if (b.dataset.eksi) saatler = saatDegistir(saatler, b.dataset.eksi, -1);
  else if (b.dataset.sil) saatler = saatSil(saatler, b.dataset.sil);
  else return;
  kaydet(); ciz();
});

$('km-ornek').addEventListener('click', () => { saatler = [...ORNEK_SAATLER]; kaydet(); ciz(); $('km-durum').textContent = 'Örnek saatler yüklendi.'; });
$('km-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(saatMarkdown(saatler)); $('km-durum').textContent = 'Saatler panoya kopyalandı.'; }
  catch { $('km-durum').textContent = 'Pano izni yok.'; }
});
$('km-md').addEventListener('click', () => {
  mdIndir('kampanya-saatleri.md', saatMarkdown(saatler) + '\n');
  $('km-durum').textContent = 'kampanya-saatleri.md indirildi.';
});
ciz();
