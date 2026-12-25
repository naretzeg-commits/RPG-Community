const $ = (id) => document.getElementById(id);
const kart = $('io-bathy-kart');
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
  }
  sarici.scrollIntoView({ behavior: 'smooth', block: 'center' });
  kutu.querySelector('iframe')?.focus();
}

kart?.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  oyunuAc();
});

tamBtn?.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await (kutu || sarici).requestFullscreen();
  } catch {
    location.href = './bathyphobia/uygulama.html';
  }
});
