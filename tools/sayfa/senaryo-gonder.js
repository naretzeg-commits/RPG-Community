import { senaryoDogrula, senaryoMetni, mailtoUret, yayinlananSenaryolar } from '../../assets/tools/katki.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const oku = () => ({
  baslik: $('sg-baslik').value, yazar: $('sg-yazar').value, sistem: $('sg-sistem').value, seviye: $('sg-seviye').value,
  sure: $('sg-sure').value, oyuncu: $('sg-oyuncu').value, oynanma: $('sg-oynanma').value, ozet: $('sg-ozet').value,
  sahneler: $('sg-sahneler').value, ipucu: $('sg-ipucu').value, onayYazar: $('sg-onay-yazar').checked, onayLisans: $('sg-onay-lisans').checked,
});
let metin = '';

$('sg-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const v = oku();
  const hatalar = senaryoDogrula(v);
  $('sg-hata').hidden = !hatalar.length;
  if (hatalar.length) {
    $('sg-hata').innerHTML = `<b>Tamamlanacaklar</b><ul>${hatalar.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`;
    $('sg-sonuc').hidden = true;
    return;
  }
  metin = senaryoMetni(v);
  $('sg-taslak').value = metin;
  const m = mailtoUret(`Senaryo önerisi: ${v.baslik.trim()}`, metin);
  $('sg-mail').href = m.href;
  $('sg-durum').textContent = m.tam ? 'Taslak hazır. E-posta uygulamasında aç ya da kopyala.' : 'Taslak uzun olduğu için e-postaya otomatik sığmıyor. Kopyala, e-posta uygulamasında aç ve yapıştır.';
  $('sg-sonuc').hidden = false;
});
$('sg-kopya').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(metin); $('sg-durum').textContent = 'Taslak kopyalandı.'; }
  catch { $('sg-durum').textContent = 'Kopyalanamadı; metni kutudan elle seç.'; }
});
$('sg-indir').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([metin], { type: 'text/markdown' }));
  a.download = (oku().baslik.replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '') || 'senaryo') + '.md';
  a.click();
  URL.revokeObjectURL(a.href);
});

fetch('../../data/topluluk-senaryolari.json').then((r) => (r.ok ? r.json() : null)).then((d) => { $('sg-raf').innerHTML = yayinlananSenaryolar(d?.senaryolar); }).catch(() => { $('sg-raf').innerHTML = yayinlananSenaryolar([]); });
