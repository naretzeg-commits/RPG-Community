const $ = (id) => document.getElementById(id);

function guncelle() {
  const kulup = $('br-kulup').value.trim() || 'FRP Kulübü';
  $('br-v-kulup').textContent = `${kulup} — Hoş Geldin!`;
  $('br-v-bulusma').textContent = $('br-bulusma').value.trim() || 'Buluşma bilgisi eklenecek';
  $('br-v-iletisim').textContent = $('br-iletisim').value.trim() || 'İletişim bilgisi eklenecek';
}

$('brosur-form').addEventListener('input', guncelle);
$('brosur-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('br-yazdir').addEventListener('click', () => window.print());
guncelle();
