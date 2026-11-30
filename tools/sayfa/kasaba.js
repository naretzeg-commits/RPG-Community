import { YERLESIM_OLCEKLERI, kasabaUret, kasabaHtml, kasabaMetin } from '../../assets/tools/kasaba.js';
import { mdIndir, kartPngIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('ks-olcek').innerHTML = YERLESIM_OLCEKLERI.map((o) => `<option value="${o}">${o}</option>`).join('');
if ($('ks-olcek-hap')) {
  $('ks-olcek-hap').innerHTML = YERLESIM_OLCEKLERI.map((o, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-ks-olcek="${o}" aria-pressed="${i === 0 ? 'true' : 'false'}">${o}</button>`).join('');
  $('ks-olcek-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-ks-olcek]');
    if (!b) return;
    $('ks-olcek').value = b.dataset.ksOlcek;
    uret();
  });
}

function kasabaFoto(olcek) {
  const s = String(olcek || '').toLowerCase();
  if (s.includes('liman') || s.includes('kıyı')) return '../../img/foto/kizkalesi-k.jpg';
  if (s.includes('kale') || s.includes('sınır')) return '../../img/foto/sumela-k.jpg';
  if (s.includes('köy')) return '../../img/foto/kapadokya-k.jpg';
  return '../../img/foto/akdamar-k.jpg';
}

let son = null;
function hapGuncelle() {
  const v = $('ks-olcek').value;
  for (const b of document.querySelectorAll('#ks-olcek-hap button[data-ks-olcek]')) {
    const sec = b.dataset.ksOlcek === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
function uret() {
  hapGuncelle();
  son = kasabaUret({ olcek: $('ks-olcek').value });
  const img = `<img class="gv-kart__img io-giris-anim" src="${kasabaFoto(son.olcek)}" alt="${son.olcek} yerleşim atmosferi (Wikimedia Commons)" width="640" height="200" loading="lazy">`;
  $('ks-kart').innerHTML = img + kasabaHtml(son);
}

$('kasaba-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('kasaba-form').addEventListener('change', uret);
$('ks-yazdir').addEventListener('click', () => window.print());
$('ks-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(kasabaMetin(son)); $('ks-durum').textContent = 'Yerleşim özeti panoya kopyalandı.'; }
  catch { $('ks-durum').textContent = 'Pano izni yok.'; }
});
$('ks-md')?.addEventListener('click', () => {
  if (!son) return;
  mdIndir('kasaba.md', `# ${son.ad}\n\n${kasabaMetin(son)}\n`);
  $('ks-durum').textContent = 'kasaba.md indirildi.';
});
$('ks-png')?.addEventListener('click', () => {
  if (!son) return;
  kartPngIndir({ baslik: son.ad, alt: `${son.olcek} · ${son.yonetim}`, satirlar: [`Ekonomi: ${son.ekonomi}`, `Gerilim: ${son.gerilim}`, ...son.kancalar.map((k) => `Kanca: ${k}`)], dosyaAdi: 'kasaba-kart.png' });
  $('ks-durum').textContent = 'kasaba-kart.png indirildi.';
});
$('ks-oturum')?.addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'mekanlar', metin: `${son.ad} (${son.olcek}) — ${son.yapilar.join(', ')}` });
  oturumaAktar({ alan: 'sirlar', metin: `${son.ad} gerilimi: ${son.gerilim}` });
  $('ks-durum').textContent = 'Oturum hazırlık kâğıdına aktarıldı.';
});
uret();
