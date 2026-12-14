// Sürekli 2.5D sahne atmosferi: katmanlı parçacık, titreyen ocak/fener ışığı,
// ince film dokusu ve fareyle yumuşak kamera derinliği (parallax).
// Görünürlük dışına çıkınca veya sekme gizlenince CPU harcamaz.
let raf = 0;
let tuval = null;
let gozlemci = null;
let aktifAlan = null;
let temizlikler = [];

const durgun = () => document.hidden || document.documentElement.classList.contains('az-hareket')
  || matchMedia('(prefers-reduced-motion: reduce)').matches;

export function atmosferiDurdur() {
  cancelAnimationFrame(raf);
  raf = 0;
  gozlemci?.disconnect();
  gozlemci = null;
  for (const fn of temizlikler) { try { fn(); } catch {} }
  temizlikler = [];
  if (aktifAlan) {
    aktifAlan.classList.remove('atmosfer-canli');
    aktifAlan.style.removeProperty('--px');
    aktifAlan.style.removeProperty('--py');
    aktifAlan = null;
  }
  tuval?.remove();
  tuval = null;
}

export function atmosfer(alan, tur) {
  atmosferiDurdur();
  if (!alan?.clientWidth || !tur || durgun()) return;

  aktifAlan = alan;
  alan.classList.add('atmosfer-canli');

  tuval = document.createElement('canvas');
  tuval.className = 'masa-hava';
  tuval.id = 'vn-parcacik';
  tuval.setAttribute('aria-hidden', 'true');
  alan.append(tuval);

  const c = tuval.getContext('2d');
  if (!c) return atmosferiDurdur();

  let w = 0, h = 0, oran = 1;
  const boyutla = () => {
    if (!tuval || !alan.clientWidth) return;
    w = tuval.clientWidth || alan.clientWidth;
    h = tuval.clientHeight || alan.clientHeight;
    oran = Math.min(window.devicePixelRatio || 1, 1.5);
    tuval.width = Math.max(1, Math.round(w * oran));
    tuval.height = Math.max(1, Math.round(h * oran));
    c.setTransform(oran, 0, 0, oran, 0, 0);
  };
  boyutla();

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(boyutla) : null;
  ro?.observe(alan);
  if (ro) temizlikler.push(() => ro.disconnect());

  // 2.5D yumuşak kamera paralaksı (fare hareketi -> --px / --py)
  let hedefX = 0, hedefY = 0, curX = 0, curY = 0;
  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const r = alan.getBoundingClientRect();
    if (!r.width || !r.height) return;
    hedefX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    hedefY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onLeave = () => { hedefX = 0; hedefY = 0; };
  alan.addEventListener('pointermove', onMove, { passive: true });
  alan.addEventListener('pointerleave', onLeave, { passive: true });
  temizlikler.push(() => {
    alan.removeEventListener('pointermove', onMove);
    alan.removeEventListener('pointerleave', onLeave);
  });

  const yagmur = tur === 'yagmur', sis = tur === 'sis', kar = tur === 'kar', kor = tur === 'mesale';
  const renk = { kar: '#eef4fa', yagmur: '#bae6fd', mesale: '#ffad52', sis: '#d8e6ee', safak: '#ffe9b0', sehir: '#fbbf24' };
  const n = sis ? 7 : Math.min(72, Math.max(24, Math.round(w / (yagmur ? 12 : 18))));
  const pts = Array.from({ length: n }, () => ({
    x: Math.random() * Math.max(w, 320),
    y: Math.random() * Math.max(h, 200),
    derinlik: 0.3 + Math.random() * 0.7,
    faz: Math.random() * Math.PI * 2,
    boy: 0.7 + Math.random() * 1.1,
  }));

  // İnce film dokusu (bir kez küçük desene çizilir, her karede hafifçe kaydırılır)
  const gren = document.createElement('canvas');
  gren.width = 96; gren.height = 96;
  const gc = gren.getContext('2d');
  if (gc) {
    const img = gc.createImageData(96, 96);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() > 0.5 ? 255 : 0;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 11;
    }
    gc.putImageData(img, 0, 0);
  }
  const grenDesen = c.createPattern(gren, 'repeat');

  let gorunur = true;
  if (typeof IntersectionObserver !== 'undefined') {
    gozlemci = new IntersectionObserver((entries) => {
      gorunur = entries[0]?.isIntersecting ?? true;
      if (gorunur && !raf && tuval?.isConnected && !durgun()) {
        onceki = performance.now();
        raf = requestAnimationFrame(kare);
      }
    }, { threshold: 0.05 });
    gozlemci.observe(alan);
  }

  let t = 0;
  let onceki = performance.now();
  let grenKare = 0;

  function kare(simdi) {
    raf = 0;
    if (!gorunur || durgun() || !tuval?.isConnected || !alan.clientWidth) return;
    const dt = Math.min(0.05, Math.max(0.001, (simdi - onceki) / 1000));
    onceki = simdi;
    t += dt;

    // Yumuşak paralaks takibi
    curX += (hedefX - curX) * Math.min(1, dt * 4.5);
    curY += (hedefY - curY) * Math.min(1, dt * 4.5);
    alan.style.setProperty('--px', (curX * -10).toFixed(2) + 'px');
    alan.style.setProperty('--py', (curY * -6).toFixed(2) + 'px');

    c.clearRect(0, 0, w, h);

    // 1. Organik titreyen ocak / fener / ay ışığı katmanı
    const titresim = 0.86 + 0.09 * Math.sin(t * 7.3) + 0.05 * Math.sin(t * 17.1 + 1.4);
    const isikX = w * (kor ? 0.52 : sis ? 0.32 : 0.48) + Math.sin(t * 0.7) * 14 - curX * 18;
    const isikY = h * (kor ? 0.62 : 0.34) + Math.cos(t * 0.9) * 8 - curY * 10;
    const isikR = Math.max(w, h) * (kor ? 0.58 : 0.52);
    c.save();
    c.globalCompositeOperation = 'screen';
    const isik = c.createRadialGradient(isikX, isikY, 0, isikX, isikY, isikR);
    if (kor || tur === 'sehir' || tur === 'safak') {
      isik.addColorStop(0, `rgba(255, 168, 76, ${(0.16 * titresim).toFixed(3)})`);
      isik.addColorStop(0.45, `rgba(210, 96, 38, ${(0.06 * titresim).toFixed(3)})`);
      isik.addColorStop(1, 'rgba(0,0,0,0)');
    } else {
      isik.addColorStop(0, `rgba(176, 212, 232, ${(0.1 * titresim).toFixed(3)})`);
      isik.addColorStop(0.5, `rgba(104, 148, 178, ${(0.04 * titresim).toFixed(3)})`);
      isik.addColorStop(1, 'rgba(0,0,0,0)');
    }
    c.fillStyle = isik;
    c.fillRect(0, 0, w, h);
    c.restore();

    // 2. Katmanlı atmosfer parçacıkları (kar, köz, yağmur, sis, toz)
    const giris = Math.min(1, t * 1.4);
    c.strokeStyle = c.fillStyle = renk[tur] || renk.safak;
    for (const p of pts) {
      const d = p.derinlik;
      const salinim = Math.sin(t * (kor ? 2.4 : 1.5) + p.faz);
      const vx = yagmur ? -125 : sis ? 14 : kar ? 18 + salinim * 14 : kor ? salinim * 16 : 6 + salinim * 5;
      const vy = yagmur ? 540 : sis ? -3 : kar ? 44 : kor ? -48 : -12;
      p.x = ((p.x + vx * d * dt) % w + w) % w;
      p.y = ((p.y + vy * d * dt) % h + h) % h;

      const px = p.x - curX * d * 14;
      const py = p.y - curY * d * 8;
      c.globalAlpha = giris * d * (yagmur ? 0.36 : kar ? 0.68 : kor ? 0.52 + 0.24 * salinim : 0.38 + 0.16 * salinim);

      if (sis) {
        const r = Math.min(w * 0.45, 220) * (0.7 + d * 0.5);
        const halo = c.createRadialGradient(px, py, 0, px, py, r);
        halo.addColorStop(0, 'rgba(216,230,238,.22)');
        halo.addColorStop(1, 'rgba(216,230,238,0)');
        c.fillStyle = halo;
        c.fillRect(px - r, py - r, 2 * r, 2 * r);
      } else if (yagmur) {
        c.lineWidth = d * 1.1;
        c.beginPath();
        c.moveTo(px, py);
        c.lineTo(px - 4.5 * d, py + 16 * d);
        c.stroke();
      } else if (kor) {
        const rx = w * 0.5 + (px - w * 0.5) * (0.25 + 0.75 * (1 - p.y / Math.max(h, 1)));
        c.fillStyle = d > 0.65 ? '#ffd685' : '#ff8c38';
        c.beginPath();
        c.arc(rx, py, d * p.boy * 1.55, 0, Math.PI * 2);
        c.fill();
      } else {
        c.fillStyle = renk[tur] || renk.safak;
        c.beginPath();
        c.arc(px, py, d * p.boy * (kar ? 1.85 : 1.35), 0, Math.PI * 2);
        c.fill();
      }
    }

    // 3. Sinematik vinyet + hafif analog film greni (No, I'm Not a Human / Pentiment dokusu)
    c.globalAlpha = 1;
    const vin = c.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    vin.addColorStop(0, 'rgba(0,0,0,0)');
    vin.addColorStop(1, 'rgba(5,4,8,0.42)');
    c.fillStyle = vin;
    c.fillRect(0, 0, w, h);

    if (grenDesen) {
      grenKare = (grenKare + 1) % 3;
      c.save();
      c.globalAlpha = 0.55;
      c.translate((grenKare * 31) % 96 - 48, (grenKare * 47) % 96 - 48);
      c.fillStyle = grenDesen;
      c.fillRect(0, 0, w + 96, h + 96);
      c.restore();
    }

    raf = requestAnimationFrame(kare);
  }

  raf = requestAnimationFrame(kare);
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
});

// İsteğe bağlı PixiJS v8 (MIT) WebGL2 sahne motoru tembel yükleyicisi
let pixiMod = null;
export async function pixiYukle() {
  if (!pixiMod) pixiMod = await import('../vendor/pixi.min.mjs');
  return pixiMod;
}
