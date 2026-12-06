import { gunlukDogrula, gunlukMetni, mailtoUret, yayinlananGunlukler } from '../../assets/tools/katki.js';
import { RENK, satirlaraBol, zeminCiz, kilimCiz, pngIndir, dosyaAdi } from '../../assets/tools/kart-ciz.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const oku = () => ({
  yazar: $('mg-yazar').value, sistem: $('mg-sistem').value, oyuncu: $('mg-oyuncu').value, sure: $('mg-sure').value,
  ozet: $('mg-ozet').value, isledi: $('mg-isledi').value, tutmadi: $('mg-tutmadi').value, tavsiye: $('mg-tavsiye').value, onay: $('mg-onay').checked,
});
let metin = '';

$('mg-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const v = oku();
  const hatalar = gunlukDogrula(v);
  $('mg-hata').hidden = !hatalar.length;
  if (hatalar.length) {
    $('mg-hata').innerHTML = `<b>Tamamlanacaklar</b><ul>${hatalar.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`;
    $('mg-sonuc').hidden = true;
    return;
  }
  metin = gunlukMetni(v);
  $('mg-taslak').value = metin;
  const m = mailtoUret(`Masa günlüğü: ${v.sistem.trim()}`, metin);
  $('mg-mail').href = m.href;
  $('mg-durum').textContent = m.tam ? 'Günlük hazır. E-posta uygulamasında aç ya da kopyala.' : 'Günlük uzun olduğu için e-postaya otomatik sığmıyor. Kopyala, e-posta uygulamasında aç ve yapıştır.';
  $('mg-sonuc').hidden = false;
});
$('mg-kopya').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(metin); $('mg-durum').textContent = 'Günlük kopyalandı.'; }
  catch { $('mg-durum').textContent = 'Kopyalanamadı; metni kutudan elle seç.'; }
});
$('mg-indir').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([metin], { type: 'text/markdown;charset=utf-8' }));
  a.download = 'masa-gunlugu.md';
  a.click();
  URL.revokeObjectURL(a.href);
});

fetch('../../data/masa-gunlukleri.json').then((r) => (r.ok ? r.json() : null)).then((d) => { $('mg-raf').innerHTML = yayinlananGunlukler(d?.gunlukler); }).catch(() => { $('mg-raf').innerHTML = yayinlananGunlukler([]); });

// Görsel: 1080x1350, işe yarayan ve yaramayan iki ayrı blokla
let son = null;
$('mg-form').addEventListener('submit', () => { son = oku(); }, true);
function gorselCiz(v) {
  const G = 1080;
  const cv = document.createElement('canvas');
  const c = cv.getContext('2d');
  const yazi = 'Archivo, system-ui, sans-serif';
  const f = (px, kalin) => { c.font = (kalin ? '700 ' : '400 ') + px + 'px ' + yazi; };
  const bloklar = [['NE OYNANDI', v.ozet], ['İŞE YARAYAN', v.isledi], ['İŞE YARAMAYAN', v.tutmadi], ...(v.tavsiye.trim() ? [["BİR SONRAKİ GM'E TAVSİYE", v.tavsiye]] : [])];
  // Önce yüksekliği hesapla
  cv.width = G; cv.height = 2000;
  f(30);
  let y = 330;
  const duzen = bloklar.map(([b, m]) => { const s = satirlaraBol(m, G - 160, (t) => c.measureText(t).width); const bas = y; y += 44 + s.length * 42 + 30; return { b, s, bas }; });
  const Y = Math.max(900, y + 120);
  cv.height = Y;
  zeminCiz(c, G, Y);
  c.textAlign = 'left';
  c.fillStyle = RENK.soluk; f(28, true); c.fillText('MASA GÜNLÜĞÜ', 80, 120);
  c.fillStyle = RENK.yazi; f(64, true); c.fillText(v.sistem.trim().slice(0, 28), 80, 195);
  c.fillStyle = RENK.soluk; f(30);
  c.fillText(v.oyuncu + ' oyuncu' + (v.sure.trim() ? '  ·  ' + v.sure.trim() : '') + '  ·  ' + v.yazar.trim().slice(0, 24), 80, 245);
  kilimCiz(c, 80, 272, G - 160, RENK.vurgu, 14);
  for (const { b, s, bas } of duzen) {
    c.fillStyle = b === 'İŞE YARAMAYAN' ? RENK.vurgu : RENK.soluk; f(26, true); c.fillText(b, 80, bas + 30);
    c.fillStyle = RENK.yazi; f(30);
    s.forEach((satir, i) => c.fillText(satir, 80, bas + 74 + i * 42));
  }
  c.fillStyle = RENK.soluk; f(24);
  c.fillText('RPG Community  ·  CC BY 4.0', 80, Y - 56);
  return cv;
}
$('mg-png')?.addEventListener('click', () => {
  const v = son ?? oku();
  if (gunlukDogrula(v).length) { $('mg-durum').textContent = 'Önce günlüğü eksiksiz doldurup "Günlüğü hazırla" de.'; return; }
  pngIndir(gorselCiz(v), 'masa-gunlugu-' + dosyaAdi(v.sistem, 'oyun'));
  $('mg-durum').textContent = 'Görsel indirildi.';
});
