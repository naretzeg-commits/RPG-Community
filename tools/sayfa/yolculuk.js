import { ARAZILER, MEVSIMLER, yolculukUret, yolculukHtml, yolculukMetin } from '../../assets/tools/yolculuk.js';

const $ = (id) => document.getElementById(id);
$('y-arazi').innerHTML = ARAZILER.map((a) => `<option value="${a}">${a}</option>`).join('');
$('y-mevsim').innerHTML = MEVSIMLER.map((m) => `<option value="${m}">${m}</option>`).join('');
if ($('y-arazi-hap')) {
  $('y-arazi-hap').innerHTML = ARAZILER.map((a, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-y-arazi="${a}" aria-selected="${i === 0 ? 'true' : 'false'}">${a}</button>`).join('');
  $('y-arazi-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-y-arazi]');
    if (!b) return;
    $('y-arazi').value = b.dataset.yArazi;
    uret();
  });
}

function araziFoto(arazi) {
  const s = String(arazi || '').toLowerCase();
  if (s.includes('bozkır') || s.includes('step') || s.includes('ova')) return '../../img/foto/mit-turk-ve-anadolu-k.jpg';
  if (s.includes('kıyı') || s.includes('deniz') || s.includes('nehir')) return '../../img/foto/kizkalesi-k.jpg';
  if (s.includes('dağ') || s.includes('geçit') || s.includes('yayla')) return '../../img/foto/sumela-k.jpg';
  return '../../img/foto/kapadokya-k.jpg';
}

let son = null;
function hapGuncelle() {
  const v = $('y-arazi').value;
  for (const b of document.querySelectorAll('#y-arazi-hap button[data-y-arazi]')) {
    const sec = b.dataset.yArazi === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
}
function uret() {
  hapGuncelle();
  son = yolculukUret({ arazi: $('y-arazi').value, mevsim: $('y-mevsim').value });
  const img = `<img class="gv-kart__img io-giris-anim" src="${araziFoto(son.arazi)}" alt="${son.arazi} yolculuk atmosferi (Wikimedia Commons)" width="640" height="200" loading="lazy">`;
  $('y-kart').innerHTML = img + yolculukHtml(son);
}

$('yol-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('yol-form').addEventListener('change', uret);
$('y-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(yolculukMetin(son)); $('y-durum').textContent = 'Yolculuk olayı panoya kopyalandı.'; }
  catch { $('y-durum').textContent = 'Pano izni yok.'; }
});
uret();
