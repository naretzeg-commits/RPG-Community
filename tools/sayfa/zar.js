import { zarAt, sonucMetni } from '../../assets/tools/zar.js';

const $ = (id) => document.getElementById(id);
const gecmis = [];
let son = null;
const HIZLI = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20', 'd100', 'd20 avantaj', 'd20 dezavantaj', '4d6k3'];
$('zr-hizli').innerHTML = HIZLI.map((h) => `<button type="button" class="btn btn--secondary" data-z="${h}">${h}</button>`).join('');

const DEPO_3D = 'rpgcommunity-zar-3d-v1';
const cb3d = $('zr-3d');
const sahne3d = $('zr-sahne');
const kup3d = $('zr-kup');
const yuzOn = $('zr-yuz-on');
try {
  const kayit = localStorage.getItem(DEPO_3D);
  if (kayit === '0') cb3d.checked = false;
  else if (kayit === null && matchMedia('(prefers-reduced-motion: reduce)').matches) cb3d.checked = false;
} catch {}
function guncelle3d() {
  sahne3d.hidden = !cb3d.checked;
}
cb3d.addEventListener('change', () => {
  try { localStorage.setItem(DEPO_3D, cb3d.checked ? '1' : '0'); } catch {}
  guncelle3d();
});
guncelle3d();

let turSayac = 0;
function animasyon3d(sonuc) {
  if (!cb3d.checked) return;
  turSayac++;
  const rx = turSayac * 360;
  const ry = turSayac * 720;
  kup3d.classList.remove('zar-kup--kritik', 'zar-kup--felaket');
  kup3d.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  yuzOn.textContent = String(sonuc.toplam);
  if (sonuc.kritik === 'kritik') kup3d.classList.add('zar-kup--kritik');
  else if (sonuc.kritik === 'felaket') kup3d.classList.add('zar-kup--felaket');
}

function sonuclariCiz() {
  if (son) {
    const ek = son.kritik === 'kritik' ? ' <b class="zr-k">Kritik!</b>' : son.kritik === 'felaket' ? ' <b class="zr-k">Felaket!</b>' : '';
    $('zr-sonuc').innerHTML = `<p class="zr-toplam">${son.toplam}${ek}</p><p class="muted">${son.ifade}</p><p class="t-small">${sonucMetni(son).replace(/^🎲 [^=]+= \d+\s*/, '')}</p>`;
  }
  $('zr-gecmis').innerHTML = gecmis.map((g) => `<li>${g.ifade}: <b>${g.toplam}</b></li>`).join('');
}
function at(ifade) {
  $('zr-hata').hidden = true;
  try { son = zarAt(ifade); }
  catch (err) { $('zr-hata').textContent = err.message; $('zr-hata').hidden = false; $('zr-ifade').setAttribute('aria-invalid', 'true'); return; }
  $('zr-ifade').removeAttribute('aria-invalid');
  gecmis.unshift(son);
  gecmis.length = Math.min(gecmis.length, 15);
  animasyon3d(son);
  sonuclariCiz();
}
$('zr-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); at($('zr-ifade').value); });
$('zr-hizli').addEventListener('click', (e) => {
  const b = e.target.closest('[data-z]');
  if (b) { $('zr-ifade').value = b.dataset.z; at(b.dataset.z); }
});
$('zr-kopya').addEventListener('click', async () => {
  if (!son) { $('zr-durum').textContent = 'Önce bir zar at.'; return; }
  try { await navigator.clipboard.writeText(sonucMetni(son)); $('zr-durum').textContent = 'Sonuç kopyalandı.'; }
  catch { $('zr-durum').textContent = 'Kopyalanamadı; tarayıcı izin vermedi.'; }
});
$('zr-temizle').addEventListener('click', () => { gecmis.length = 0; son = null; $('zr-sonuc').innerHTML = '<p class="muted">Henüz zar atılmadı.</p>'; sonuclariCiz(); $('zr-durum').textContent = 'Geçmiş temizlendi.'; });
