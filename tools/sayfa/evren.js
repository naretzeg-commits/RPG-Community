import { STANDART_KURALLAR, evrenMetin, evrenHtml } from '../../assets/tools/evren.js';

const $ = (id) => document.getElementById(id);
$('ev-kurallar').innerHTML = STANDART_KURALLAR.map((k) => `<div class="field field--full"><label for="ek-${k.id}"><input type="checkbox" id="ek-${k.id}" checked> ${k.ad}</label></div>`).join('');

function oku() {
  return {
    ad: $('ev-ad').value,
    tur: $('ev-tur').value,
    donem: $('ev-donem').value,
    guc: $('ev-guc').value,
    platform: $('ev-platform').value,
    catisma: $('ev-catisma').value,
    bolgeler: $('ev-bolge').value,
    turSuresi: $('ev-tursure').value,
    kurallar: STANDART_KURALLAR.filter((k) => $(`ek-${k.id}`).checked).map((k) => k.id),
    ekKural: $('ev-ekkural').value,
    basvuru: $('ev-basvuru').value,
  };
}

function ciz() {
  $('ev-onizleme').innerHTML = evrenHtml(oku());
}

$('evren-form').addEventListener('input', ciz);
$('evren-form').addEventListener('change', ciz);
$('evren-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('ev-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(evrenMetin(oku())); $('ev-durum').textContent = 'Kural kitapçığı panoya kopyalandı.'; }
  catch { $('ev-durum').textContent = 'Pano izni yok; ekrandan kopyalayabilirsin.'; }
});
$('ev-yazdir').addEventListener('click', () => window.print());
// Modüler Evren Kartları (@etiket çapraz bağlantılı)
const KART_KEY = 'rpgc.evren.kartlar.v1';
let evKartlar = [];
try { evKartlar = JSON.parse(localStorage.getItem(KART_KEY) || '[]'); } catch { evKartlar = []; }
if (!Array.isArray(evKartlar) || !evKartlar.length) {
  evKartlar = [
    { id: 'k1', ad: 'Kızılhisar', tur: 'Mekân', not: 'Doğu kervan yolunu tutan taş kale; @BeyOrhan burada hüküm sürer.' },
    { id: 'k2', ad: 'BeyOrhan', tur: 'Karakter', not: '@Kızılhisar kalesinin yaşlı beyi; gizlice yeni bir ittifak arıyor.' },
  ];
}
const kEsc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function evKartCiz(vurguId = '') {
  const kutu = $('ev-k-liste');
  if (!kutu) return;
  const adHarita = new Map(evKartlar.map((k) => [k.ad.toLocaleLowerCase('tr'), k.id]));
  kutu.innerHTML = evKartlar.map((k) => {
    const notHtml = kEsc(k.not).replace(/@([A-Za-z0-9ÇĞİÖŞÜçğıöşü_-]+)/g, (tam, isim) => {
      const hedef = adHarita.get(isim.toLocaleLowerCase('tr'));
      return hedef ? `<button type="button" data-ev-git="${hedef}" style="border:0;background:rgba(228,0,43,.16);color:#f87171;border-radius:5px;padding:1px 6px;font:600 12px/1.2 var(--f-sans,sans-serif);cursor:pointer;">@${kEsc(isim)}</button>` : tam;
    });
    return `<div id="ev-kart-${k.id}" style="padding:10px 12px;border-radius:10px;border:1px solid ${vurguId === k.id ? '#e4002b' : 'var(--line,rgba(255,255,255,.14))'};background:rgba(255,255,255,.03);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
        <strong>${kEsc(k.ad)} <span class="muted" style="font-size:11.5px;font-weight:600;">· ${kEsc(k.tur)}</span></strong>
        <button type="button" data-ev-sil="${k.id}" style="border:0;background:transparent;color:var(--muted,#a6a29d);cursor:pointer;font-weight:700;" aria-label="${kEsc(k.ad)} kartını sil">×</button>
      </div>
      <p class="t-small" style="margin:0;line-height:1.5;">${notHtml}</p>
    </div>`;
  }).join('');
}
$('ev-k-ekle')?.addEventListener('click', () => {
  const ad = ($('ev-k-ad').value || '').trim();
  const not = ($('ev-k-not').value || '').trim();
  if (!ad) return;
  evKartlar.unshift({ id: 'k' + Date.now(), ad, tur: $('ev-k-tur').value, not: not || 'Not eklenmedi.' });
  $('ev-k-ad').value = ''; $('ev-k-not').value = '';
  try { localStorage.setItem(KART_KEY, JSON.stringify(evKartlar)); } catch {}
  evKartCiz();
});
$('ev-k-liste')?.addEventListener('click', (e) => {
  const git = e.target.closest('button[data-ev-git]');
  if (git) {
    evKartCiz(git.dataset.evGit);
    document.getElementById('ev-kart-' + git.dataset.evGit)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }
  const sil = e.target.closest('button[data-ev-sil]');
  if (sil) {
    evKartlar = evKartlar.filter((x) => x.id !== sil.dataset.evSil);
    try { localStorage.setItem(KART_KEY, JSON.stringify(evKartlar)); } catch {}
    evKartCiz();
  }
});
evKartCiz();
ciz();
