const $ = (id) => document.getElementById(id);
const oynaBtn = $('io-oyna-btn');
const sarici = $('io-sahne-sarici');
const kutu = $('io-sahne-kutu');
const tamBtn = $('io-tam-ekran');
let yuklendi = false;

function oyunuAc() {
  if (!sarici || !kutu) return;
  sarici.hidden = false;
  if (!yuklendi) {
    yuklendi = true;
    const cerceve = document.createElement('iframe');
    cerceve.src = './bathyphobia/uygulama.html';
    cerceve.title = 'BATHYPHOBIA — Mothership derin deniz korku oyunu';
    cerceve.allow = 'fullscreen; autoplay';
    cerceve.allowFullscreen = true;
    kutu.append(cerceve);
    if (oynaBtn) oynaBtn.textContent = 'Oyuna Odaklan';
  }
  sarici.scrollIntoView({ behavior: 'smooth', block: 'center' });
  kutu.querySelector('iframe')?.focus();
}

oynaBtn?.addEventListener('click', oyunuAc);

tamBtn?.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await (kutu || sarici).requestFullscreen();
  } catch {
    location.href = './bathyphobia/uygulama.html';
  }
});
