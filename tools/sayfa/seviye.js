import { SRD_SEVIYE_SINIFLAR, seviyeOzeti, seviyeHtml } from '../../assets/tools/seviye.js';

const $ = (id) => document.getElementById(id);
$('sv-sinif').innerHTML = SRD_SEVIYE_SINIFLAR.map((c) => `<option value="${c.ad}">${c.ad}</option>`).join('');
const urlSinif = new URLSearchParams(location.search).get('sinif');
if (urlSinif) {
  const eslesen = SRD_SEVIYE_SINIFLAR.find((c) => c.ad === urlSinif || c.ad.startsWith(urlSinif + ' '));
  if (eslesen) $('sv-sinif').value = eslesen.ad;
}

if ($('sv-sinif-hap')) {
  $('sv-sinif-hap').innerHTML = SRD_SEVIYE_SINIFLAR.map((c, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-sv-sinif="${c.ad}" aria-pressed="${i === 0 ? 'true' : 'false'}">${c.ad}</button>`).join('');
  $('sv-sinif-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-sv-sinif]');
    if (!b) return;
    $('sv-sinif').value = b.dataset.svSinif;
    ciz();
  });
}

const SV_GORSEL = {
  Barbar: 'barbar.jpg', Ozan: 'ozan.jpg', Rahip: 'rahip.jpg', Druid: 'druid.jpg',
  Savaşçı: 'savasci.jpg', Keşiş: 'kesis.jpg', Paladin: 'paladin.jpg', Korucu: 'korucu.jpg',
  Düzenbaz: 'duzenbaz.jpg', Sihirbaz: 'efsuncu.jpg', Büyübağlı: 'kara-buyucu.jpg', Büyücü: 'buyucu.jpg',
};

function hapGuncelle() {
  const v = $('sv-sinif').value;
  for (const b of document.querySelectorAll('#sv-sinif-hap button[data-sv-sinif]')) {
    const sec = b.dataset.svSinif === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}

function ciz() {
  hapGuncelle();
  const o = seviyeOzeti($('sv-sinif').value, $('sv-sev').value);
  const temelAd = $('sv-sinif').value.split(' ')[0];
  const pd = SV_GORSEL[temelAd];
  const img = pd ? `<div class="kk-portre-kutu"><img class="sinif-gorsel sinif-gorsel--detay io-giris-anim" src="../../img/pd/${pd}" alt="${$('sv-sinif').value} klasik kamu malı illüstrasyonu" width="520" height="210"></div>` : '';
  $('sv-kart').innerHTML = img + seviyeHtml(o);
}

$('seviye-form').addEventListener('input', ciz);
$('seviye-form').addEventListener('change', ciz);
$('seviye-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('sv-yazdir').addEventListener('click', () => window.print());
ciz();
