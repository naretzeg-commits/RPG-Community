import { TONLAR, kancaUret, kancaHtml, kancaMetin } from '../../assets/tools/kanca.js';
import { mdIndir, kartPngIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('kn-ton').innerHTML = TONLAR.map((t) => `<option value="${t}">${t}</option>`).join('');
if ($('kn-ton-hap')) {
  $('kn-ton-hap').innerHTML = TONLAR.map((t, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-kn-ton="${t}" aria-pressed="${i === 0 ? 'true' : 'false'}">${t}</button>`).join('');
  $('kn-ton-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-kn-ton]');
    if (!b) return;
    $('kn-ton').value = b.dataset.knTon;
    uret();
  });
}

function tonFoto(ton) {
  const s = String(ton || '').toLowerCase();
  if (s.includes('karan') || s.includes('korku') || s.includes('gerilim')) return '../../img/pd/kara-buyucu.jpg';
  if (s.includes('gizem') || s.includes('entrika') || s.includes('dedektif')) return '../../img/pd/duzenbaz.jpg';
  if (s.includes('destan') || s.includes('epik') || s.includes('kahraman')) return '../../img/pd/ejderha.jpg';
  return '../../img/pd/paladin.jpg';
}

let son = null;
function hapGuncelle() {
  const v = $('kn-ton').value;
  for (const b of document.querySelectorAll('#kn-ton-hap button[data-kn-ton]')) {
    const sec = b.dataset.knTon === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
function uret() {
  hapGuncelle();
  son = kancaUret({ ton: $('kn-ton').value });
  const img = `<img class="gv-kart__img io-giris-anim" src="${tonFoto(son.ton)}" alt="${son.ton} macera atmosferi (kamu malı illüstrasyon)" width="640" height="200" loading="lazy">`;
  $('kn-kart').innerHTML = img + kancaHtml(son);
}

$('kanca-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('kanca-form').addEventListener('change', uret);
$('kn-yazdir').addEventListener('click', () => window.print());
$('kn-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(kancaMetin(son)); $('kn-durum').textContent = 'Macera iskeleti panoya kopyalandı.'; }
  catch { $('kn-durum').textContent = 'Pano izni yok.'; }
});
$('kn-md')?.addEventListener('click', () => {
  if (!son) return;
  mdIndir('macera-iskeleti.md', `# Tek Oturumluk Macera (${son.ton})\n\n${kancaMetin(son)}\n`);
  $('kn-durum').textContent = 'macera-iskeleti.md indirildi.';
});
$('kn-png')?.addEventListener('click', () => {
  if (!son) return;
  kartPngIndir({ baslik: 'Tek Oturumluk Macera', alt: `${son.ton} · Merkez varlık: ${son.tehdit.ad} (Zorluk ${son.tehdit.cr})`, satirlar: [`Kanca: ${son.kanca}`, `Mekân: ${son.mekan}`, `Dönüm: ${son.donum}`, `Ödül: ${son.odul}`], dosyaAdi: 'macera-iskeleti.png' });
  $('kn-durum').textContent = 'macera-iskeleti.png indirildi.';
});
$('kn-oturum')?.addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'baslangic', metin: son.kanca });
  oturumaAktar({ alan: 'mekanlar', metin: son.mekan });
  oturumaAktar({ alan: 'sirlar', metin: son.donum });
  oturumaAktar({ alan: 'karsilasma', metin: `${son.tehdit.ad} (Zorluk ${son.tehdit.cr}) · Ödül: ${son.odul}` });
  $('kn-durum').textContent = 'Tüm 4 blok Oturum hazırlık kâğıdına aktarıldı.';
});
uret();
