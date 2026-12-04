import { SENARYO_SISTEMLER, SENARYOLAR, ACIK_KAYNAK_SENARYOLAR, senaryoSuz } from '../../assets/tools/senaryolar.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Eski ?sec=<id> bağlantılarını ilgili maceranın kendi sayfasına yönlendir
const urlSec = new URLSearchParams(location.search).get('sec');
if (urlSec && SENARYOLAR.some((x) => x.id === urlSec)) {
  location.replace(`./${encodeURIComponent(urlSec)}/`);
}

$('sn-sistem').innerHTML = SENARYO_SISTEMLER.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join('');

let aktifKat = 'tumu';

function katUygun(s, kat) {
  if (kat === 'tumu') return true;
  const t = String(s.tur || '').toLowerCase();
  if (kat === 'gizem-korku') return /gizem|korku|gotik|konak/.test(t);
  if (kat === 'kesif-zindan') return /mağara|zindan|orman|salgın|keşif/.test(t) && !/korku|gotik/.test(t);
  return true;
}

const KAPAKLAR = {
  'lockwood-konagi': ['../../img/sanat/yusufacar-vampir-kalesi.jpg', 'Vampir Kalesi'],
  'kan-olmlarinin-yukselisi': ['../../img/sanat/yusufacar-devil-passage.jpg', 'Devil Passage'],
  'tegny-ormani-soleni': ['../../img/sanat/yusufacar-beton-agac.jpg', 'Beton Ağaç Anomalisi'],
  'ikiz-gollerde-dert': ['../../img/sanat/yusufacar-antik-sutunlar.jpg', 'Antik Sütunlar'],
};

function cizListe() {
  const temel = senaryoSuz(SENARYOLAR, {
    sistem: $('sn-sistem').value,
    ara: $('sn-ara').value,
  });
  const sonuc = temel.filter((s) => katUygun(s, aktifKat));
  $('sn-sayac').textContent = `${sonuc.length} Türkçe macera gösteriliyor. (Kapak çizimleri: Yusuf Açar / @yusufacart)`;

  $('sn-liste').innerHTML = sonuc.length
    ? sonuc.map((s) => {
        const k = KAPAKLAR[s.id];
        return `<li class="sn-kart">
        ${k ? `<a href="${esc(s.id)}/"><img class="sn-kart__foto" src="${esc(k[0])}" alt="${esc(s.ad)} — ${esc(k[1])}, Yusuf Açar" width="690" height="388" loading="lazy"></a>` : ''}
        <div class="sn-rozetler">
          <span class="sn-hap sn-hap--ana">${esc(s.sistem)}</span>
          <span class="sn-hap">${esc(s.tur)}</span>
          <span class="sn-hap">${esc(s.lisans)}</span>
        </div>
        <h3><a href="${esc(s.id)}/">${esc(s.ad)}</a></h3>
        <p class="sn-kart__ozet">${esc(s.ozet)}</p>
        <div class="sn-kart__alt">
          <span class="sn-kart__meta">${esc(s.yazar || 'Topluluk')} · ${s.sahneler.length} sahne · <a class="link" href="https://www.instagram.com/yusufacart/" target="_blank" rel="noopener">Art: @yusufacart</a></span>
          <a class="btn btn--primary" href="${esc(s.id)}/">Macerayı Oku</a>
        </div>
      </li>`;
      }).join('')
    : '<li class="sn-kart"><h3>Eşleşme bulunamadı</h3><p class="sn-kart__ozet">Aramayı veya kategori filtresini temizleyip tekrar dene.</p></li>';
}

$('sn-kat-bar').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sn-kat]');
  if (!b) return;
  aktifKat = b.dataset.snKat;
  for (const x of $('sn-kat-bar').querySelectorAll('button[data-sn-kat]')) {
    x.classList.toggle('btn--primary', x.dataset.snKat === aktifKat);
    x.classList.toggle('btn--secondary', x.dataset.snKat !== aktifKat);
  }
  cizListe();
});

$('senaryo-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); cizListe(); });
$('sn-sistem').addEventListener('change', cizListe);
$('sn-ara').addEventListener('input', cizListe);

$('ak-liste').innerHTML = ACIK_KAYNAK_SENARYOLAR.map((a) => `<li class="ak-kart">
  <div class="sn-rozetler">
    <span class="sn-hap sn-hap--ana">${esc(a.sistem)}</span>
    <span class="sn-hap">${esc(a.lisans)}</span>
  </div>
  <h3>${esc(a.ad)}</h3>
  <p>${esc(a.ozet)}</p>
  <div class="ak-kart__alt">
    <span class="sn-kart__meta">${esc(a.yazar)}</span>
    <a class="btn btn--secondary" href="${esc(a.url)}" target="_blank" rel="noopener">Arşivi Aç ↗</a>
  </div>
</li>`).join('');

cizListe();
