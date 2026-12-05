import { KRIZ_TURLERI, krizUret, krizHtml, krizMarkdown } from '../../assets/tools/kriz.js';
import { mdIndir, kartPngIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('kr-tur').innerHTML = KRIZ_TURLERI.map((t) => `<option value="${t}">${t}</option>`).join('');
if ($('kr-tur-hap')) {
  $('kr-tur-hap').innerHTML = KRIZ_TURLERI.map((t, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-kr-tur="${t}" aria-pressed="${i === 0 ? 'true' : 'false'}">${t}</button>`).join('');
  $('kr-tur-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-kr-tur]');
    if (!b) return;
    $('kr-tur').value = b.dataset.krTur;
    uret();
  });
}

let son = null;
function hapGuncelle() {
  const v = $('kr-tur').value;
  for (const b of document.querySelectorAll('#kr-tur-hap button[data-kr-tur]')) {
    const sec = b.dataset.krTur === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
function uret() {
  hapGuncelle();
  son = krizUret({ tur: $('kr-tur').value, ulke: $('kr-ulke').value });
  $('kr-kart').innerHTML = krizHtml(son);
}

$('kriz-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('kr-tur').addEventListener('change', uret);
$('kr-ulke').addEventListener('input', () => { if (son) { son.ulke = $('kr-ulke').value.trim() || 'Devlet'; $('kr-kart').innerHTML = krizHtml(son); } });
$('kr-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(krizMarkdown(son)); $('kr-durum').textContent = 'Kriz olayı panoya kopyalandı.'; }
  catch { $('kr-durum').textContent = 'Pano izni yok.'; }
});
$('kr-md').addEventListener('click', () => {
  if (!son) return;
  mdIndir('kriz-olayi.md', krizMarkdown(son) + '\n');
  $('kr-durum').textContent = 'kriz-olayi.md indirildi.';
});
$('kr-png')?.addEventListener('click', () => {
  if (!son) return;
  kartPngIndir({ baslik: son.baslik, alt: `${son.tur} · ${son.ulke}`, satirlar: [son.ozet, ...son.secenekler], dosyaAdi: 'kriz-karti.png' });
  $('kr-durum').textContent = 'kriz-karti.png indirildi.';
});
uret();
