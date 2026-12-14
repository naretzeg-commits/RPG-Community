// PixiJS v8 (MIT) WebGL2 2.5D Sahne & Parçacık / Dinamik Işık Motoru.
// assets/vendor/pixi.min.mjs üzerinden gerçek GPU hızlandırmalı katman kurar.

let pixiModPromise = null;

async function pixiAl(kok = '../../') {
  if (!pixiModPromise) pixiModPromise = import(kok + 'assets/vendor/pixi.min.mjs');
  return pixiModPromise;
}

export async function pixiSahneKur(alan, { tur = 'kar', kok = '../../' } = {}) {
  if (!alan?.clientWidth) return null;
  if (document.documentElement.classList.contains('az-hareket') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  let PIXI;
  try {
    PIXI = await pixiAl(kok);
  } catch {
    return null;
  }

  const app = new PIXI.Application();
  try {
    await app.init({
      width: Math.max(320, alan.clientWidth),
      height: Math.max(200, alan.clientHeight),
      backgroundAlpha: 0,
      antialias: true,
      resolution: Math.min(window.devicePixelRatio || 1, 1.5),
      autoDensity: true,
    });
  } catch {
    try { app.destroy(true); } catch {}
    return null;
  }

  const canvas = app.canvas;
  canvas.className = 'masa-hava pixi-hava';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';
  alan.append(canvas);

  // 1. Dinamik GPU radyal ışık dokusu (titreyen ocak / fener ışığı)
  const isikCanvas = document.createElement('canvas');
  isikCanvas.width = 256; isikCanvas.height = 256;
  const ic = isikCanvas.getContext('2d');
  const sicak = tur === 'mesale' || tur === 'kar' || tur === 'safak';
  const g = ic.createRadialGradient(128, 128, 4, 128, 128, 128);
  if (sicak) {
    g.addColorStop(0, 'rgba(255, 178, 92, 0.42)');
    g.addColorStop(0.42, 'rgba(196, 98, 42, 0.14)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else {
    g.addColorStop(0, 'rgba(176, 212, 232, 0.28)');
    g.addColorStop(0.45, 'rgba(92, 134, 162, 0.10)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  }
  ic.fillStyle = g;
  ic.fillRect(0, 0, 256, 256);

  const isikTex = PIXI.Texture.from(isikCanvas);
  const isik = new PIXI.Sprite(isikTex);
  isik.anchor.set(0.5);
  isik.blendMode = 'add';
  app.stage.addChild(isik);

  // 2. GPU parçacık katmanı (kar, köz, yağmur, sis)
  const parcaKatman = new PIXI.Container();
  app.stage.addChild(parcaKatman);

  const yagmur = tur === 'yagmur', sis = tur === 'sis', kor = tur === 'mesale', kar = tur === 'kar';
  const adet = sis ? 10 : Math.min(85, Math.max(32, Math.round(app.screen.width / 14)));

  const noktaCanvas = document.createElement('canvas');
  noktaCanvas.width = sis ? 128 : 16; noktaCanvas.height = sis ? 128 : 16;
  const nc = noktaCanvas.getContext('2d');
  const nr = noktaCanvas.width / 2;
  const ng = nc.createRadialGradient(nr, nr, 0, nr, nr, nr);
  if (kor) {
    ng.addColorStop(0, 'rgba(255, 224, 150, 1)');
    ng.addColorStop(0.5, 'rgba(255, 138, 52, 0.65)');
    ng.addColorStop(1, 'rgba(255, 100, 20, 0)');
  } else if (sis) {
    ng.addColorStop(0, 'rgba(216, 230, 238, 0.22)');
    ng.addColorStop(1, 'rgba(216, 230, 238, 0)');
  } else {
    ng.addColorStop(0, 'rgba(238, 244, 250, 0.95)');
    ng.addColorStop(0.55, 'rgba(220, 232, 244, 0.45)');
    ng.addColorStop(1, 'rgba(220, 232, 244, 0)');
  }
  nc.fillStyle = ng;
  nc.fillRect(0, 0, noktaCanvas.width, noktaCanvas.height);
  const noktaTex = PIXI.Texture.from(noktaCanvas);

  const parcalar = Array.from({ length: adet }, () => {
    const sp = new PIXI.Sprite(noktaTex);
    const d = 0.32 + Math.random() * 0.68;
    sp.anchor.set(0.5);
    sp.x = Math.random() * app.screen.width;
    sp.y = Math.random() * app.screen.height;
    if (sis) {
      sp.scale.set(1.6 + d * 2.2);
      sp.alpha = 0.25 + d * 0.25;
    } else if (yagmur) {
      sp.scale.set(0.18, 1.8 * d);
      sp.rotation = 0.24;
      sp.alpha = 0.35 * d;
    } else {
      sp.scale.set((kor ? 0.35 : 0.42) * d);
      sp.alpha = (kor ? 0.85 : 0.72) * d;
      if (kor) sp.blendMode = 'add';
    }
    parcaKatman.addChild(sp);
    return { sp, d, faz: Math.random() * Math.PI * 2 };
  });

  // 3. Yumuşak 2.5D fare paralaksı
  let hx = 0, hy = 0, cx = 0, cy = 0;
  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const r = alan.getBoundingClientRect();
    if (!r.width || !r.height) return;
    hx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    hy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onLeave = () => { hx = 0; hy = 0; };
  alan.addEventListener('pointermove', onMove, { passive: true });
  alan.addEventListener('pointerleave', onLeave, { passive: true });
  alan.classList.add('atmosfer-canli');

  let t = 0;
  const tickerFn = (ticker) => {
    if (document.hidden || !canvas.isConnected) return;
    const dt = Math.min(0.05, ticker.deltaMS / 1000);
    t += dt;
    cx += (hx - cx) * Math.min(1, dt * 4.5);
    cy += (hy - cy) * Math.min(1, dt * 4.5);
    alan.style.setProperty('--px', (cx * -11).toFixed(2) + 'px');
    alan.style.setProperty('--py', (cy * -7).toFixed(2) + 'px');

    const w = app.screen.width, h = app.screen.height;
    const tit = 0.86 + 0.08 * Math.sin(t * 7.1) + 0.06 * Math.sin(t * 16.3 + 1.1);
    isik.x = w * (kor ? 0.52 : 0.46) + Math.sin(t * 0.8) * 14 - cx * 20;
    isik.y = h * (kor ? 0.62 : 0.38) + Math.cos(t * 0.9) * 9 - cy * 12;
    const isikScale = (Math.max(w, h) / 220) * (0.94 + 0.08 * tit);
    isik.scale.set(isikScale);
    isik.alpha = 0.72 * tit;

    for (const p of parcalar) {
      const sal = Math.sin(t * (kor ? 2.5 : 1.6) + p.faz);
      const vx = yagmur ? -140 : sis ? 14 : kar ? 22 + sal * 16 : kor ? sal * 18 : 7;
      const vy = yagmur ? 580 : sis ? -2 : kar ? 48 : kor ? -54 : -12;
      p.sp.x = ((p.sp.x + vx * p.d * dt - cx * p.d * 0.4) % w + w) % w;
      p.sp.y = ((p.sp.y + vy * p.d * dt - cy * p.d * 0.25) % h + h) % h;
      if (kor) p.sp.alpha = (0.45 + 0.45 * sal) * p.d;
    }
  };
  app.ticker.add(tickerFn);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
    if (!alan.clientWidth || !alan.clientHeight) return;
    app.renderer.resize(alan.clientWidth, alan.clientHeight);
  }) : null;
  ro?.observe(alan);

  return {
    durum: 'webgl',
    temizle() {
      ro?.disconnect();
      alan.removeEventListener('pointermove', onMove);
      alan.removeEventListener('pointerleave', onLeave);
      alan.classList.remove('atmosfer-canli');
      alan.style.removeProperty('--px');
      alan.style.removeProperty('--py');
      try { app.destroy(true, { children: true, texture: true }); } catch {}
    },
  };
}
