const $ = (id) => document.getElementById(id);
const kartlar = document.querySelectorAll('.frp-oyun-kart[href]');
const sarici = $('io-sahne-sarici');
const kutu = $('io-sahne-kutu');
const sahneAd = $('io-sahne-ad');
const sahneSistem = $('io-sahne-sistem');
const ayriAc = $('io-ayri-ac');
const tamBtn = $('io-tam-ekran');
let aktifUrl = '';

function oyunuAc({ ad, sistem, url }) {
  if (!sarici || !kutu || !url) return;
  sarici.hidden = false;
  if (sahneAd) sahneAd.textContent = ad;
  if (sahneSistem) sahneSistem.textContent = sistem;
  if (ayriAc) ayriAc.setAttribute('href', url);
  if (aktifUrl !== url) {
    aktifUrl = url;
    kutu.replaceChildren();
    const cerceve = document.createElement('iframe');
    cerceve.src = url;
    cerceve.title = `${ad} — ${sistem}`;
    cerceve.allow = 'fullscreen; autoplay';
    cerceve.allowFullscreen = true;
    kutu.append(cerceve);
  }
  sarici.scrollIntoView({ behavior: 'smooth', block: 'center' });
  kutu.querySelector('iframe')?.focus();
}

kartlar.forEach((kart) => {
  kart.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    oyunuAc({
      ad: kart.dataset.oyunAd || 'FRP Dene',
      sistem: kart.dataset.oyunSistem || '',
      url: kart.getAttribute('href') || ''
    });
  });
});

tamBtn?.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await (kutu || sarici).requestFullscreen();
  } catch {
    if (aktifUrl) location.href = aktifUrl;
  }
});
