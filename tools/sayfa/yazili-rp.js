import { karakterKarti, turHamlesi, rpIlani, antlasma, turOzeti } from '../../assets/tools/yazili-rp.js';

const $ = (id) => document.getElementById(id);

function guncelle() {
  const s = $('y-sablon').value;
  const platform = $('y-platform').value;
  $('alan-hamle').hidden = s !== 'hamle';
  $('alan-karakter').hidden = s !== 'karakter';
  $('alan-antlasma').hidden = s !== 'antlasma';
  $('alan-ozet').hidden = s !== 'ozet';
  $('alan-ilan').hidden = s !== 'ilan';

  let metin = '';
  if (s === 'hamle') {
    metin = turHamlesi({
      taraf: $('h-taraf').value,
      tur: $('h-tur').value,
      ekonomi: $('h-eko').value,
      diplomasi: $('h-dip').value,
      askeri: $('h-ask').value,
      icisleri: $('h-ic').value,
      gizli: $('h-gizli').value,
      platform,
    });
  } else if (s === 'karakter') {
    metin = karakterKarti({
      ad: $('k-ad').value,
      unvan: $('k-unvan').value,
      yas: $('k-yas').value,
      koken: $('k-koken').value,
      gorunus: $('k-gor').value,
      kisilik: $('k-kis').value,
      gecmis: $('k-gec').value,
      platform,
    });
  } else if (s === 'antlasma') {
    metin = antlasma({
      baslikMetin: $('an-bas').value,
      taraflar: $('an-tar').value,
      sure: $('an-sur').value,
      maddeler: $('an-mad').value,
      muhur: $('an-muh').value,
      platform,
    });
  } else if (s === 'ozet') {
    metin = turOzeti({
      tur: $('oz-tur').value,
      tarih: $('oz-tar').value,
      olaylar: $('oz-ol').value,
      sonuclar: $('oz-son').value,
      siradaki: $('oz-sir').value,
      platform,
    });
  } else {
    metin = rpIlani({
      ad: $('il-ad').value,
      tur: $('il-tur').value,
      donem: $('il-donem').value,
      platformAdi: platform === 'discord' ? 'Discord' : platform === 'telegram' ? 'Telegram' : 'Facebook',
      ozet: $('il-ozet').value,
      kural: $('il-kural').value,
      baglanti: $('il-bag').value,
      platform,
    });
  }
  $('y-cikti').value = metin;
}

$('yrp-form').addEventListener('input', guncelle);
$('yrp-form').addEventListener('change', guncelle);
$('yrp-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('y-kopyala').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('y-cikti').value);
    $('y-durum').textContent = 'Metin panoya kopyalandı.';
  } catch {
    $('y-durum').textContent = 'Pano izni yok; metni seçip kopyalayabilirsin.';
  }
});
guncelle();
