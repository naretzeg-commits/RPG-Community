// Her iki araçta sahne değişince önceki çizim ve animasyon karesi de kaldırılır.
let raf = 0;
let tuval;
const durgun = () => document.hidden || document.documentElement.classList.contains('az-hareket')
  || matchMedia('(prefers-reduced-motion: reduce)').matches;

export function atmosferiDurdur() {
  cancelAnimationFrame(raf);
  tuval?.remove();
  tuval = null;
  raf = 0;
}

export function atmosfer(alan, tur) {
  atmosferiDurdur();
  if (!alan?.clientWidth || !tur || durgun()) return;
  tuval = document.createElement('canvas');
  tuval.className = 'masa-hava';
  tuval.id = 'vn-parcacik';
  tuval.setAttribute('aria-hidden', 'true');
  alan.append(tuval);
  const c = tuval.getContext('2d');
  if (!c) return atmosferiDurdur();
  const w = tuval.clientWidth, h = tuval.clientHeight;
  const oran = Math.min(window.devicePixelRatio || 1, 1.5);
  tuval.width = w * oran;
  tuval.height = h * oran;
  c.scale(oran, oran);
  const yagmur = tur === 'yagmur', sis = tur === 'sis', kar = tur === 'kar', kor = tur === 'mesale';
  const renk = { kar:'#f1f5f9', yagmur:'#bae6fd', mesale:'#ffad52', sis:'#d8e6ee', safak:'#ffe9b0', sehir:'#facc15' };
  const n = sis ? 6 : Math.min(78, Math.round(w / (yagmur ? 10 : 16)));
  const pts = Array.from({length: n}, () => ({
    x: Math.random() * w, y: Math.random() * h,
    derinlik: .35 + Math.random() * .65, faz: Math.random() * Math.PI * 2,
  }));
  const bas = performance.now();
  function kare(simdi) {
    const t = Math.max(0, simdi - bas) / 1000;
    if (t >= 3.8 || durgun() || !tuval?.isConnected || !alan.clientWidth) return atmosferiDurdur();
    c.clearRect(0, 0, w, h);
    const gecis = Math.min(1, t * 3, (3.8 - t) * 1.2);
    c.strokeStyle = c.fillStyle = renk[tur] || renk.safak;
    for (const p of pts) {
      const d = p.derinlik, ritim = Math.sin(t * 2 + p.faz);
      const dx = yagmur ? -135 * t : sis ? 35 * t : (kar ? 23 : 5) * t + ritim * 8;
      const dy = yagmur ? 560 : sis ? -6 : kar ? 58 : kor ? -72 : -20;
      const x = ((p.x + dx * d) % w + w) % w;
      const y = ((p.y + dy * d * t) % h + h) % h;
      c.globalAlpha = gecis * d * (yagmur ? .42 : kar ? .76 : .48 + .22 * ritim);
      if (sis) {
        const r = Math.min(w * .5, 245);
        const halo = c.createRadialGradient(x, y, 0, x, y, r);
        halo.addColorStop(0, 'rgba(216,230,238,.34)');
        halo.addColorStop(1, 'rgba(216,230,238,0)');
        c.fillStyle = halo;
        c.fillRect(x - r, y - r, 2 * r, 2 * r);
      } else if (yagmur) {
        c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4 * d, y + 17 * d); c.stroke();
      } else {
        const px = kor ? w*.5 + (x-w*.5)*(.1+.25*(1-y/h)) : x;
        c.beginPath(); c.arc(px, y, d * (kar ? 2 : 1.65), 0, Math.PI * 2); c.fill();
      }
    }
    raf = requestAnimationFrame(kare);
  }
  raf = requestAnimationFrame(kare);
}

document.addEventListener('visibilitychange', () => { if (document.hidden) atmosferiDurdur(); });
