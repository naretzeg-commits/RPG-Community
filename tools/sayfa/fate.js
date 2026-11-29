import { fateTaslakUret, fateHtml, fateMetin } from '../../assets/tools/fate.js';

const $ = (id) => document.getElementById(id);
let taslak = fateTaslakUret();

function formaYaz() {
  $('ft-ana').value = taslak.anaKavram;
  $('ft-sorun').value = taslak.sorun;
  $('ft-bag').value = taslak.bag;
  $('ft-numara').value = taslak.numara;
}

function guncelle() {
  taslak = {
    ...taslak,
    ad: $('ft-ad').value.trim() || 'İsimsiz Karakter',
    anaKavram: $('ft-ana').value.trim() || 'Belirtilmedi',
    sorun: $('ft-sorun').value.trim() || 'Belirtilmedi',
    bag: $('ft-bag').value.trim() || 'Belirtilmedi',
    numara: $('ft-numara').value.trim() || 'Belirtilmedi',
  };
  $('ft-kart').innerHTML = fateHtml(taslak);
}

$('ft-uret').addEventListener('click', () => {
  const ad = $('ft-ad').value;
  taslak = fateTaslakUret();
  taslak.ad = ad || taslak.ad;
  formaYaz();
  guncelle();
});
$('fate-form').addEventListener('input', guncelle);
$('fate-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('ft-yazdir').addEventListener('click', () => window.print());
$('ft-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(fateMetin(taslak)); $('ft-durum').textContent = 'Fate karakteri panoya kopyalandı.'; }
  catch { $('ft-durum').textContent = 'Pano izni yok.'; }
});

formaYaz();
guncelle();
