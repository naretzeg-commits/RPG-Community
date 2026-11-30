import { TEMALAR, suz, rastgeleSoz, rastgeleSoru } from '../../assets/tools/atasozu.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rng = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;

$('as-tema').innerHTML = TEMALAR.map((t) => `<option>${esc(t)}</option>`).join('');

function listele() {
  const l = suz($('as-tema').value, $('as-ara').value);
  $('as-liste').innerHTML = l.length
    ? l.map((a) => `<li><span class="rows__name">${esc(a.metin)}</span><p>${esc(a.anlam)}</p><span class="rows__value">${esc(a.tema)}</span></li>`).join('')
    : '<li><span class="rows__name">Eşleşen söz yok</span><p>Temayı ya da aramayı değiştir.</p><span class="rows__value">0</span></li>';
}
$('as-form').addEventListener('input', listele);
$('as-form').addEventListener('change', listele);
$('as-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });

let sonSoz = null;
function sozCek() {
  const havuz = suz($('as-tema').value, $('as-ara').value);
  const a = rastgeleSoz(havuz.length ? havuz : undefined, rng);
  const soru = rastgeleSoru(rng);
  sonSoz = `${a.metin}\nAnlamı: ${a.anlam} (${a.tema})\nMasa sorusu: ${soru}`;
  $('as-kart').innerHTML = `<div class="io-giris-anim"><p class="as-soz">${esc(a.metin)}</p><p class="muted">${esc(a.anlam)} <span class="as-tema">${esc(a.tema)}</span></p><p class="yol-soru"><b>Masa sorusu.</b> ${esc(soru)}</p></div>`;
}
$('as-cek').addEventListener('click', sozCek);
$('as-kopyala')?.addEventListener('click', async () => {
  if (!sonSoz) return;
  try { await navigator.clipboard.writeText(sonSoz); $('as-durum').textContent = 'Atasözü ve masa sorusu panoya kopyalandı.'; }
  catch { $('as-durum').textContent = 'Pano izni yok.'; }
});
listele();
sozCek();
