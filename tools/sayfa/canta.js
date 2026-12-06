import { TURLER, BASLIK, oku, sil, bosalt, markdown } from '../../assets/tools/canta.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Kayıtlı bağlantılar site köküne görelidir; yalnızca site içi yollar bağlanır
const yol = (u) => (/^[a-z0-9][a-z0-9\-/#_]*$/i.test(u || '') ? '../../' + u : '');
let bosaltOnay = false;

function ciz() {
  const l = oku();
  $('cn-liste').innerHTML = l.length ? TURLER.map((tur) => {
    const grup = l.filter((x) => x.tur === tur);
    if (!grup.length) return '';
    return `<h2 class="t-h3">${BASLIK[tur]} (${grup.length})</h2><div class="canta-izgara">${grup.map((x) => `<article class="canta-blok">
      <h3>${yol(x.url) ? `<a href="${esc(yol(x.url))}">${esc(x.ad)}</a>` : esc(x.ad)}</h3>
      ${x.yer ? `<p class="t-small muted">${esc(x.yer)}</p>` : ''}
      ${x.satirlar.length ? `<ul>${x.satirlar.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
      ${x.ozet ? `<p>${esc(x.ozet)}</p>` : ''}
      ${x.kaynakAd ? `<p class="t-small muted">Kaynak: ${esc(x.kaynakAd)}</p>` : ''}
      <button type="button" class="btn btn--secondary cn-sil" data-tur="${esc(x.tur)}" data-id="${esc(x.id)}">Çıkar</button>
    </article>`).join('')}</div>`;
  }).join('') : '<div class="ui ui-panel cn-bos"><p><b>Çantan boş.</b></p><p class="muted">Bir <a class="link" href="../../bestiyer/">bestiyer varlığında</a>, <a class="link" href="../../efsaneler/">efsane</a>, <a class="link" href="../senaryolar/">senaryo</a> ya da <a class="link" href="../buyuler/">büyü kitabında</a> "Çantaya ekle" düğmesine bas.</p></div>';
  for (const id of ['cn-yazdir', 'cn-md', 'cn-bosalt']) $(id).disabled = !l.length;
}

$('cn-liste').addEventListener('click', (e) => {
  const b = e.target.closest('.cn-sil');
  if (!b) return;
  sil(b.dataset.tur, b.dataset.id);
  dispatchEvent(new Event('storage'));
  ciz();
});
$('cn-yazdir').addEventListener('click', () => window.print());
$('cn-md').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([markdown(oku())], { type: 'text/markdown;charset=utf-8' }));
  a.download = 'masa-cantam.md';
  a.click();
  URL.revokeObjectURL(a.href);
});
$('cn-bosalt').addEventListener('click', () => {
  if (!bosaltOnay) { bosaltOnay = true; $('cn-bosalt').textContent = 'Emin misin? Tekrar bas'; $('cn-durum').textContent = 'Bütün kayıtlar silinecek.'; setTimeout(() => { bosaltOnay = false; $('cn-bosalt').textContent = 'Çantayı boşalt'; }, 4000); return; }
  bosalt(); dispatchEvent(new Event('storage')); bosaltOnay = false; $('cn-bosalt').textContent = 'Çantayı boşalt'; $('cn-durum').textContent = 'Çanta boşaltıldı.'; ciz();
});
ciz();
if (new URLSearchParams(location.search).get('yazdir') === '1' && oku().length) {
  setTimeout(() => window.print(), 250);
}
