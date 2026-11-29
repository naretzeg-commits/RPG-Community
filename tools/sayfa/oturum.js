import { esc, oturumMetin, oturumHtml } from '../../assets/tools/oturum.js';
import { mdIndir, OTURUM_AKTAR_ANAHTAR } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-oturumlar-v1';
const ALANLAR = ['ad', 'tarih', 'baslangic', 'sahneler', 'sirlar', 'npcler', 'mekanlar', 'karsilasma'];

let aktifId = null;
let kayitlar = [];
try { kayitlar = JSON.parse(localStorage.getItem(DEPO) || '[]'); } catch { kayitlar = []; }
if (!Array.isArray(kayitlar)) kayitlar = [];

function oku() {
  const o = { id: aktifId || String(Date.now()) };
  for (const a of ALANLAR) o[a] = $(`o-${a}`).value;
  return o;
}

function yaz(o = {}) {
  aktifId = o.id || null;
  for (const a of ALANLAR) $(`o-${a}`).value = o[a] ?? '';
  cizOnizleme();
}

function sakla() {
  try { localStorage.setItem(DEPO, JSON.stringify(kayitlar)); } catch {}
}

function cizOnizleme() {
  $('o-onizleme').innerHTML = oturumHtml(oku());
}

function cizListe() {
  $('o-liste').innerHTML = kayitlar.length
    ? kayitlar.map((k, i) => `<li>
        <span class="rows__name">${esc(k.ad || 'Adsız oturum')}</span>
        <p>${esc(k.tarih || 'Tarihsiz')}</p>
        <span class="rows__value">
          <button type="button" class="btn btn--secondary btn--sm" data-ac="${i}">Aç</button>
          <button type="button" class="btn btn--secondary btn--sm" data-sil="${i}">Sil</button>
        </span>
      </li>`).join('')
    : '<li><span class="rows__name muted">Henüz kayıtlı oturum yok.</span></li>';
}

$('oturum-form').addEventListener('input', cizOnizleme);
$('oturum-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const o = oku();
  aktifId = o.id;
  const idx = kayitlar.findIndex((x) => x.id === o.id);
  if (idx >= 0) kayitlar[idx] = o;
  else kayitlar.unshift(o);
  sakla();
  cizListe();
  $('o-durum').textContent = 'Oturum tarayıcıya kaydedildi.';
});

$('o-yeni').addEventListener('click', () => { yaz({}); $('o-durum').textContent = 'Yeni boş kâğıt açıldı.'; });
$('o-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(oturumMetin(oku())); $('o-durum').textContent = 'Markdown panoya kopyalandı.'; }
  catch { $('o-durum').textContent = 'Pano izni yok; ekrandan kopyalayabilirsin.'; }
});
$('o-md')?.addEventListener('click', () => {
  const o = oku();
  const dosya = (o.ad || 'oturum-hazirlik').toLocaleLowerCase('tr').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'oturum';
  mdIndir(`${dosya}.md`, oturumMetin(o));
  $('o-durum').textContent = `${dosya}.md indirildi.`;
});
$('o-yazdir').addEventListener('click', () => window.print());

// Diğer araçlardan (Bestiyer, Kasaba, Dükkân, Kanca) tek tıkla aktarılan notları al
try {
  const kuyruk = JSON.parse(localStorage.getItem(OTURUM_AKTAR_ANAHTAR) || '[]');
  if (Array.isArray(kuyruk) && kuyruk.length) {
    const harita = { karsilasmalar: 'karsilasma', karsilasma: 'karsilasma', mekanlar: 'mekanlar', npcler: 'npcler', sahneler: 'sahneler', sirlar: 'sirlar', baslangic: 'baslangic' };
    for (const item of kuyruk) {
      const hedef = $(`o-${harita[item.alan] || 'sahneler'}`);
      if (hedef && item.metin) hedef.value = hedef.value ? `${hedef.value}\n${item.metin}` : item.metin;
    }
    localStorage.removeItem(OTURUM_AKTAR_ANAHTAR);
    $('o-durum').textContent = `${kuyruk.length} kayıt diğer araçlardan bu kâğıda aktarıldı.`;
  }
} catch {}

$('o-liste').addEventListener('click', (e) => {
  const ac = e.target.closest('button[data-ac]');
  if (ac) { yaz(kayitlar[Number(ac.dataset.ac)]); $('o-durum').textContent = 'Oturum yüklendi.'; return; }
  const sil = e.target.closest('button[data-sil]');
  if (sil) { kayitlar.splice(Number(sil.dataset.sil), 1); sakla(); cizListe(); $('o-durum').textContent = 'Oturum silindi.'; }
});

cizOnizleme();
cizListe();
