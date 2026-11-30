import { Ambiyans, KATMANLAR, HAZIR } from '../../assets/tools/ambiyans.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let motor = null;

$('am-katmanlar').innerHTML = KATMANLAR.map((k) => `<div class="field field--full am-satir"><label for="am-${k.id}">${esc(k.ad)} <span class="muted">${esc(k.kisa)}</span></label><input id="am-${k.id}" type="range" min="0" max="100" value="0" data-k="${k.id}"><output id="am-${k.id}-o" for="am-${k.id}">0</output></div>`).join('');
$('am-hazir').innerHTML = HAZIR.map((h, i) => `<button type="button" class="btn btn--secondary" data-h="${i}">${esc(h.ad)}</button>`).join('');

const deger = (id) => Number($('am-' + id).value) / 100;
function uygula(id, elle = false) {
  const v = Number($('am-' + id).value);
  $('am-' + id + '-o').textContent = String(v);
  $('am-' + id).closest('.am-satir')?.classList.toggle('am-satir--aktif', v > 0);
  if (elle) {
    for (const btn of $('am-hazir').querySelectorAll('[data-h]')) btn.className = 'btn btn--secondary';
    if ($('am-aktif-ad')) $('am-aktif-ad').textContent = 'Ortam: Özel karışım';
  }
  if (motor) motor.ayarla(id, deger(id));
}
for (const k of KATMANLAR) $('am-' + k.id).addEventListener('input', () => uygula(k.id, true));
$('am-genel').addEventListener('input', () => {
  const v = Number($('am-genel').value);
  if ($('am-genel-o')) $('am-genel-o').textContent = String(v);
  $('am-genel').closest('.am-satir')?.classList.toggle('am-satir--aktif', v > 0);
  if (motor) motor.ana(v / 100);
});

$('am-hazir').addEventListener('click', (e) => {
  const b = e.target.closest('[data-h]');
  if (!b) return;
  const h = HAZIR[Number(b.dataset.h)];
  for (const btn of $('am-hazir').querySelectorAll('[data-h]')) {
    btn.className = 'btn ' + (btn === b ? 'btn--primary' : 'btn--secondary');
  }
  if ($('am-aktif-ad')) $('am-aktif-ad').textContent = 'Ortam: ' + h.ad;
  for (const k of KATMANLAR) { $('am-' + k.id).value = Math.round((h.katmanlar[k.id] ?? 0) * 100); uygula(k.id); }
  $('am-durum').textContent = h.ad + ' ortamı ayarlandı.' + (motor ? '' : ' Duymak için "Sesi başlat"a bas.');
});

$('am-ana').addEventListener('click', () => {
  if (motor) {
    motor.durdur(); motor = null;
    $('am-panel')?.classList.remove('am-caliyor');
    $('am-ana').textContent = 'Sesi başlat'; $('am-ana').setAttribute('aria-pressed', 'false');
    $('am-durum').textContent = 'Ses durdu.';
    return;
  }
  try {
    motor = new Ambiyans();
    motor.baslat();
  } catch {
    motor = null;
    $('am-durum').textContent = 'Bu tarayıcı ses üretmeyi desteklemiyor.';
    return;
  }
  motor.ana(Number($('am-genel').value) / 100);
  for (const k of KATMANLAR) motor.ayarla(k.id, deger(k.id));
  $('am-panel')?.classList.add('am-caliyor');
  $('am-ana').textContent = 'Sesi durdur'; $('am-ana').setAttribute('aria-pressed', 'true');
  $('am-durum').textContent = 'Ses açık. Kaydırıcılarla karıştır ya da hazır bir ortam seç.';
});
