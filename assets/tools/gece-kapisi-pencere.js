// Gece Kapısı — 60fps Çift Katmanlı İnteraktif Buzlu Pencere Canvas Motoru.
// Arka katman: rüzgârda sallanan çamlar, yağan tipi, uzak fener ve geçen karaltı.
// Ön katman: parmakla/fareyle gerçek 'destination-out' kırağı silme + soğukta yavaşça yeniden buzlanma.

export function pencereMotoruKur({ sahneCanvas, buzCanvas, azHareketFn, temizlendiCb }) {
  if (!sahneCanvas || !buzCanvas) {
    return { baslat() {}, durdur() {}, sifirla() {}, siluetGecir() {} };
  }
  const sCtx = sahneCanvas.getContext('2d');
  const bCtx = buzCanvas.getContext('2d');
  if (!sCtx || !bCtx) {
    return { baslat() {}, durdur() {}, sifirla() {}, siluetGecir() {} };
  }

  const W = sahneCanvas.width || 420;
  const H = sahneCanvas.height || 240;
  let rafId = 0;
  let aktif = false;
  let t = 0;
  let sonMs = 0;
  let silinenPuan = 0;
  let temizBildirildi = false;
  let siluetX = -120;
  let siluetAktif = false;

  // Kar taneleri
  const karlar = Array.from({ length: 78 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.9 + Math.random() * 2.1,
    vx: 38 + Math.random() * 52,
    vy: 26 + Math.random() * 38,
    faz: Math.random() * Math.PI * 2,
  }));

  // Sabit çam ağacı siluetleri
  const camlar = [
    { x: 42, boy: 112, en: 44, faz: 0.2 },
    { x: 96, boy: 138, en: 54, faz: 1.1 },
    { x: 162, boy: 96, en: 38, faz: 2.3 },
    { x: 268, boy: 128, en: 50, faz: 0.7 },
    { x: 334, boy: 146, en: 56, faz: 1.9 },
    { x: 392, boy: 108, en: 42, faz: 2.8 },
  ];

  // Buz kristali dokusunu ön katmana çizer
  function buzKatmaniCiz(yogunluk = 1) {
    bCtx.save();
    bCtx.globalCompositeOperation = 'source-over';
    if (yogunluk >= 0.99) {
      bCtx.clearRect(0, 0, W, H);
    }
    // Yarı saydam donuk cam tabakası
    const g = bCtx.createRadialGradient(W * 0.5, H * 0.5, 24, W * 0.5, H * 0.5, W * 0.65);
    g.addColorStop(0, `rgba(186, 208, 224, ${(0.72 * yogunluk).toFixed(3)})`);
    g.addColorStop(0.65, `rgba(198, 218, 232, ${(0.86 * yogunluk).toFixed(3)})`);
    g.addColorStop(1, `rgba(218, 232, 242, ${(0.95 * yogunluk).toFixed(3)})`);
    bCtx.fillStyle = g;
    bCtx.fillRect(0, 0, W, H);

    // İnce kırağı kristalleri ve kenar buz saçakları
    const adet = yogunluk >= 0.99 ? 140 : 12;
    for (let i = 0; i < adet; i++) {
      const cx = Math.random() * W;
      const cy = Math.random() * H;
      const rad = 6 + Math.random() * 24;
      bCtx.strokeStyle = `rgba(232, 244, 252, ${(0.22 * yogunluk).toFixed(3)})`;
      bCtx.lineWidth = 0.8;
      bCtx.beginPath();
      for (let k = 0; k < 4; k++) {
        const aci = (k * Math.PI) / 4 + Math.random() * 0.3;
        bCtx.moveTo(cx - Math.cos(aci) * rad, cy - Math.sin(aci) * rad);
        bCtx.lineTo(cx + Math.cos(aci) * rad, cy + Math.sin(aci) * rad);
      }
      bCtx.stroke();
    }
    bCtx.restore();
  }

  function buzSil(normX, normY, yaricap = 28) {
    const px = normX * W;
    const py = normY * H;
    bCtx.save();
    bCtx.globalCompositeOperation = 'destination-out';
    const g = bCtx.createRadialGradient(px, py, 3, px, py, yaricap);
    g.addColorStop(0, 'rgba(0,0,0,0.88)');
    g.addColorStop(0.6, 'rgba(0,0,0,0.45)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    bCtx.fillStyle = g;
    bCtx.beginPath();
    bCtx.arc(px, py, yaricap, 0, Math.PI * 2);
    bCtx.fill();
    bCtx.restore();

    silinenPuan += 1;
    if (!temizBildirildi && silinenPuan >= 10) {
      temizBildirildi = true;
      siluetAktif = true;
      siluetX = -45;
      temizlendiCb?.();
    }
  }

  function sahneCiz(dt) {
    // 1. Gece gökyüzü + ay sisi
    const sky = sCtx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#070c14');
    sky.addColorStop(0.58, '#122030');
    sky.addColorStop(1, '#1a2734');
    sCtx.fillStyle = sky;
    sCtx.fillRect(0, 0, W, H);

    // Soluk ay halesi
    const ayX = W * 0.72 + Math.sin(t * 0.25) * 4;
    const ayY = H * 0.26;
    const ayG = sCtx.createRadialGradient(ayX, ayY, 4, ayX, ayY, 68);
    ayG.addColorStop(0, 'rgba(210, 228, 242, 0.34)');
    ayG.addColorStop(0.45, 'rgba(130, 166, 194, 0.12)');
    ayG.addColorStop(1, 'rgba(18, 32, 48, 0)');
    sCtx.fillStyle = ayG;
    sCtx.fillRect(0, 0, W, H);

    // Karlı zemin tepesi
    sCtx.fillStyle = '#182430';
    sCtx.beginPath();
    sCtx.moveTo(0, H);
    sCtx.lineTo(0, H * 0.76);
    sCtx.quadraticCurveTo(W * 0.35, H * 0.68, W * 0.68, H * 0.75);
    sCtx.quadraticCurveTo(W * 0.88, H * 0.79, W, H * 0.73);
    sCtx.lineTo(W, H);
    sCtx.closePath();
    sCtx.fill();

    // 2. Rüzgârda sallanan çam ağaçları
    const ruzgar = Math.sin(t * 1.4) * 5.5 + Math.sin(t * 3.1) * 2.2;
    sCtx.fillStyle = '#091119';
    for (const c of camlar) {
      const tepeX = c.x + ruzgar * (c.boy / 120) + Math.sin(t * 2 + c.faz) * 2;
      const tabanY = H * 0.82;
      sCtx.beginPath();
      sCtx.moveTo(tepeX, tabanY - c.boy);
      sCtx.lineTo(c.x - c.en * 0.5, tabanY);
      sCtx.lineTo(c.x + c.en * 0.5, tabanY);
      sCtx.closePath();
      sCtx.fill();
    }

    // 3. Uzaktan geçen uzun karaltı (kimlikten bağımsız atmosferik gerilim)
    if (siluetAktif) {
      siluetX += dt * 42;
      const sy = H * 0.78 + Math.sin(t * 5.2) * 1.8;
      sCtx.save();
      sCtx.fillStyle = 'rgba(4, 6, 10, 0.92)';
      // Gövde + baş
      sCtx.beginPath();
      sCtx.ellipse(siluetX, sy - 42, 10, 28, 0.06, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.beginPath();
      sCtx.arc(siluetX + 2, sy - 76, 8.5, 0, Math.PI * 2);
      sCtx.fill();
      // Çok hafif donuk göz parıltısı (anlık)
      sCtx.fillStyle = 'rgba(220, 232, 240, 0.35)';
      sCtx.fillRect(siluetX + 3, sy - 77, 2, 2);
      sCtx.restore();
      if (siluetX > W + 60) siluetAktif = false;
    }

    // 4. Tipi kar taneleri
    sCtx.fillStyle = 'rgba(232, 242, 250, 0.78)';
    for (const k of karlar) {
      k.x = (k.x + (k.vx + Math.sin(t * 1.8 + k.faz) * 16) * dt) % (W + 10);
      k.y = (k.y + k.vy * dt) % (H + 10);
      sCtx.beginPath();
      sCtx.arc(k.x - 5, k.y - 5, k.r, 0, Math.PI * 2);
      sCtx.fill();
    }

    // 5. Soğukta camın çok yavaş yeniden buzlanması (yalnız silindikten sonra)
    if (silinenPuan > 0 && Math.random() < dt * 0.9) {
      buzKatmaniCiz(0.035);
    }
  }

  function dongu(ms) {
    if (!aktif) return;
    const dt = sonMs ? Math.min(0.05, (ms - sonMs) / 1000) : 0.016;
    sonMs = ms;
    t += dt;
    sahneCiz(dt);
    if (!azHareketFn?.()) {
      rafId = requestAnimationFrame(dongu);
    }
  }

  return {
    baslat() {
      if (aktif) return;
      aktif = true;
      sonMs = 0;
      sahneCiz(0.016);
      if (!azHareketFn?.()) rafId = requestAnimationFrame(dongu);
    },
    durdur() {
      aktif = false;
      cancelAnimationFrame(rafId);
      rafId = 0;
    },
    sifirla(zatenTemiz = false) {
      silinenPuan = zatenTemiz ? 12 : 0;
      temizBildirildi = Boolean(zatenTemiz);
      buzKatmaniCiz(zatenTemiz ? 0.25 : 1);
      sahneCiz(0.016);
    },
    buzSil,
    siluetGecir() {
      siluetAktif = true;
      siluetX = -45;
    },
  };
}

// 60fps Ocak Ateşi + yükselen köz parçacıkları Canvas motoru (Ocak Odası tepesinde)
export function ocakAtesiKur({ canvasEl, azHareketFn }) {
  if (!canvasEl) return { baslat() {}, durdur() {}, harla() {} };
  const ctx = canvasEl.getContext('2d');
  if (!ctx) return { baslat() {}, durdur() {}, harla() {} };
  const W = canvasEl.width || 480;
  const H = canvasEl.height || 68;
  let rafId = 0;
  let aktif = false;
  let t = 0;
  let guc = 0.65;
  let hedefGuc = 0.65;

  const kozler = Array.from({ length: 34 }, () => ({
    x: W * (0.2 + Math.random() * 0.6),
    y: H * Math.random(),
    r: 0.9 + Math.random() * 1.9,
    vy: 14 + Math.random() * 28,
    faz: Math.random() * Math.PI * 2,
  }));

  function ciz(dt) {
    guc += (hedefGuc - guc) * Math.min(1, dt * 2.5);
    ctx.clearRect(0, 0, W, H);
    // Kor tabanı parıltısı
    const bg = ctx.createRadialGradient(W * 0.5, H * 1.05, 10, W * 0.5, H * 0.95, W * 0.52);
    bg.addColorStop(0, `rgba(255, 152, 54, ${(0.42 * guc).toFixed(3)})`);
    bg.addColorStop(0.5, `rgba(184, 68, 22, ${(0.22 * guc).toFixed(3)})`);
    bg.addColorStop(1, 'rgba(12, 8, 8, 0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 5 organik alev dili
    for (let i = 0; i < 5; i++) {
      const fx = W * (0.34 + i * 0.08) + Math.sin(t * (3.1 + i * 0.5) + i) * 6;
      const boy = (22 + Math.sin(t * (5.2 + i) + i * 1.4) * 7) * guc;
      const g = ctx.createRadialGradient(fx, H - 6, 2, fx, H - boy * 0.5, boy);
      g.addColorStop(0, 'rgba(255, 232, 168, 0.85)');
      g.addColorStop(0.5, 'rgba(232, 118, 36, 0.55)');
      g.addColorStop(1, 'rgba(140, 32, 12, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(fx, H - boy * 0.42, 14 * guc, boy, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Yükselen köz taneleri
    for (const k of kozler) {
      k.y -= k.vy * guc * dt;
      k.x += Math.sin(t * 2.6 + k.faz) * 14 * dt;
      if (k.y < -4) {
        k.y = H + 2;
        k.x = W * (0.28 + Math.random() * 0.44);
      }
      const alfa = Math.max(0, Math.min(0.95, (k.y / H) * guc));
      ctx.fillStyle = `rgba(255, 198, 108, ${alfa.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(k.x, k.y, k.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let son = 0;
  function dongu(ms) {
    if (!aktif) return;
    const dt = son ? Math.min(0.05, (ms - son) / 1000) : 0.016;
    son = ms;
    t += dt;
    ciz(dt);
    if (!azHareketFn?.()) rafId = requestAnimationFrame(dongu);
  }

  return {
    baslat() {
      if (aktif) return;
      aktif = true;
      son = 0;
      ciz(0.016);
      if (!azHareketFn?.()) rafId = requestAnimationFrame(dongu);
    },
    durdur() {
      aktif = false;
      cancelAnimationFrame(rafId);
      rafId = 0;
    },
    harla() {
      hedefGuc = 1.28;
    },
  };
}

