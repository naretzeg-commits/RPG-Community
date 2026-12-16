// Gece Kapısı — 60fps Çift Katmanlı İnteraktif Buzlu Pencere Canvas Motoru.
// Arka katman: rüzgârda sallanan çamlar, yağan tipi, uzak fener ve geçen karaltı.
// Ön katman: parmakla/fareyle gerçek 'destination-out' kırağı silme + soğukta yavaşça yeniden buzlanma.

export function pencereMotoruKur({ sahneCanvas, buzCanvas, azHareketFn, temizlendiCb }) {
  if (!sahneCanvas || !buzCanvas) {
    return { baslat() {}, durdur() {}, sifirla() {}, buzSil() {}, siluetGecir() {} };
  }
  const sCtx = sahneCanvas.getContext('2d');
  const bCtx = buzCanvas.getContext('2d');
  if (!sCtx || !bCtx) {
    return { baslat() {}, durdur() {}, sifirla() {}, buzSil() {}, siluetGecir() {} };
  }

  const W = Number(sahneCanvas.getAttribute('width')) || 420;
  const H = Number(sahneCanvas.getAttribute('height')) || 240;
  const dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
  if (dpr > 1) {
    sahneCanvas.width = Math.round(W * dpr);
    sahneCanvas.height = Math.round(H * dpr);
    buzCanvas.width = Math.round(W * dpr);
    buzCanvas.height = Math.round(H * dpr);
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  let rafId = 0;
  let aktif = false;
  let t = 0;
  let sonMs = 0;
  let silinenPuan = 0;
  let temizBildirildi = false;
  let siluetX = -120;
  let siluetAktif = false;
  let hedefBakX = 0;
  let hedefBakY = 0;
  let anlikBakX = 0;
  let anlikBakY = 0;
  let gozAlfa = 0;

  // Gerçek PBR göz dokusundan üretilmiş uncanny pencere gözü (sıfır WebGL, yalnız pencere açıkken)
  const gozImg = typeof Image !== 'undefined' ? new Image() : null;
  if (gozImg) {
    gozImg.decoding = 'async';
    gozImg.src = '../../../img/sahne/gece-kapisi/goz-pencere.webp';
  }
  const bakisGuncelle = (e) => {
    const r = buzCanvas.getBoundingClientRect?.();
    if (!r || !r.width || !r.height) return;
    hedefBakX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.54) * 2.2));
    hedefBakY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.44) * 2.2));
  };
  buzCanvas.addEventListener?.('pointermove', bakisGuncelle, { passive: true });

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
    hedefBakX = Math.max(-1, Math.min(1, (normX - 0.54) * 2.2));
    hedefBakY = Math.max(-1, Math.min(1, (normY - 0.44) * 2.2));
    if (!temizBildirildi && silinenPuan >= 10) {
      temizBildirildi = true;
      siluetAktif = true;
      siluetX = -45;
      temizlendiCb?.();
    }
  }

  function sahneCiz(dt) {
    // 1. Lovecraftian kozmik gece gökyüzü (Kör Yıldız & hastalıklı derin-yeşil/mor yarık)
    const sky = sCtx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#04060c');
    sky.addColorStop(0.48, '#0c1822');
    sky.addColorStop(1, '#121d26');
    sCtx.fillStyle = sky;
    sCtx.fillRect(0, 0, W, H);

    // Gökyüzünde yavaşça nefes alan kozmik yarık (Colour Out of Space / R'lyeh ışığı)
    const yarikNefes = 0.14 + Math.sin(t * 0.55) * 0.06;
    const yarik = sCtx.createRadialGradient(W * 0.56, H * 0.18, 6, W * 0.56, H * 0.24, W * 0.44);
    yarik.addColorStop(0, `rgba(116, 178, 152, ${(yarikNefes * 1.15).toFixed(3)})`);
    yarik.addColorStop(0.45, `rgba(74, 58, 108, ${(yarikNefes * 0.85).toFixed(3)})`);
    yarik.addColorStop(1, 'rgba(6, 10, 18, 0)');
    sCtx.fillStyle = yarik;
    sCtx.fillRect(0, 0, W, H);

    // İmkânsız 7 köşeli yanlış takımyıldız (yıldızlar yanlış sırada!)
    const yildizlar = [
      [0.22, 0.14], [0.34, 0.22], [0.48, 0.11], [0.58, 0.25], [0.71, 0.16], [0.82, 0.28], [0.64, 0.34],
    ];
    sCtx.save();
    sCtx.strokeStyle = `rgba(154, 206, 188, ${(0.12 + Math.sin(t * 0.9) * 0.05).toFixed(3)})`;
    sCtx.lineWidth = 0.7;
    sCtx.beginPath();
    yildizlar.forEach(([yx, yy], idx) => {
      if (idx === 0) sCtx.moveTo(yx * W, yy * H);
      else sCtx.lineTo(yx * W, yy * H);
    });
    sCtx.stroke();
    yildizlar.forEach(([yx, yy], idx) => {
      const p = 0.55 + Math.sin(t * 2.1 + idx * 1.4) * 0.35;
      sCtx.fillStyle = `rgba(218, 242, 232, ${p.toFixed(3)})`;
      sCtx.beginPath();
      sCtx.arc(yx * W, yy * H, idx === 2 ? 2.1 : 1.3, 0, Math.PI * 2);
      sCtx.fill();
    });
    sCtx.restore();

    // Dağ sırtının arkasında yükselen Öklid-dışı devasa kara monolit / siklopean kule
    sCtx.save();
    sCtx.fillStyle = 'rgba(4, 7, 11, 0.86)';
    sCtx.beginPath();
    sCtx.moveTo(W * 0.50, H * 0.76);
    sCtx.lineTo(W * 0.535, H * 0.21);
    sCtx.lineTo(W * 0.585, H * 0.17);
    sCtx.lineTo(W * 0.615, H * 0.76);
    sCtx.closePath();
    sCtx.fill();
    // Monolit üzerinde belirsiz soluk yarık parıltısı
    sCtx.strokeStyle = `rgba(138, 202, 174, ${(0.16 + Math.sin(t * 1.3) * 0.08).toFixed(3)})`;
    sCtx.lineWidth = 1;
    sCtx.beginPath();
    sCtx.moveTo(W * 0.565, H * 0.22);
    sCtx.lineTo(W * 0.558, H * 0.58);
    sCtx.stroke();
    sCtx.restore();

    // Karlı zemin tepesi
    sCtx.fillStyle = '#121c24';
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
    sCtx.fillStyle = '#070c12';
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

    // 3. Çamların ardından süzülen insan-dışı uzun kozmik gölge + üç soluk göz + dalgalanan uzantılar
    if (siluetAktif) {
      siluetX += dt * 34;
      const sy = H * 0.78 + Math.sin(t * 3.2) * 2.2;
      sCtx.save();
      sCtx.fillStyle = 'rgba(3, 5, 9, 0.94)';
      // İmkânsız uzun ince gövde
      sCtx.beginPath();
      sCtx.ellipse(siluetX, sy - 58, 12, 46, 0.04, 0, Math.PI * 2);
      sCtx.fill();
      // Dalgalanan karanlık dokunaç/gölge şeritleri
      sCtx.strokeStyle = 'rgba(3, 5, 9, 0.88)';
      sCtx.lineWidth = 3.2;
      for (let d = -1; d <= 1; d++) {
        sCtx.beginPath();
        sCtx.moveTo(siluetX + d * 7, sy - 30);
        sCtx.quadraticCurveTo(
          siluetX + d * 20 + Math.sin(t * 4.5 + d) * 9,
          sy - 12,
          siluetX + d * 14 - Math.cos(t * 3.8 + d) * 8,
          sy + 6
        );
        sCtx.stroke();
      }
      // Baş üzerinde üç soluk kozmik göz
      sCtx.fillStyle = 'rgba(182, 232, 212, 0.52)';
      sCtx.fillRect(siluetX - 4, sy - 92, 2, 2);
      sCtx.fillRect(siluetX + 3, sy - 92, 2, 2);
      sCtx.fillRect(siluetX - 0.5, sy - 97, 2, 2);
      sCtx.restore();
      if (siluetX > W + 70) siluetAktif = false;
    }

    // 3b. Buz kazındığında karanlıktan fareyi/parmağı takip eden gerçekçi uncanny göz
    const hedefGozAlfa = silinenPuan >= 6 ? Math.min(0.82, (silinenPuan - 5) * 0.11) : 0;
    gozAlfa += (hedefGozAlfa - gozAlfa) * Math.min(1, dt * 2.4);
    anlikBakX += (hedefBakX - anlikBakX) * Math.min(1, dt * 5.2);
    anlikBakY += (hedefBakY - anlikBakY) * Math.min(1, dt * 5.2);
    if (gozAlfa > 0.02 && gozImg?.complete && gozImg.naturalWidth > 0) {
      const gx = W * 0.54;
      const gy = H * 0.44;
      const gw = 92;
      // Seyrek, huzursuz edici göz kırpma (~7.5 sn'de bir)
      const kirpFaz = t % 7.5;
      const kirp = kirpFaz < 0.22 ? Math.sin((kirpFaz / 0.22) * Math.PI) : 0;
      const gh = Math.max(1.5, 38 * (1 - kirp * 0.94));
      sCtx.save();
      sCtx.globalAlpha = gozAlfa * (0.86 + Math.sin(t * 1.1) * 0.1);
      // Badem göz kapağı kesimi
      sCtx.beginPath();
      sCtx.moveTo(gx - gw * 0.5, gy);
      sCtx.quadraticCurveTo(gx, gy - gh, gx + gw * 0.5, gy);
      sCtx.quadraticCurveTo(gx, gy + gh, gx - gw * 0.5, gy);
      sCtx.closePath();
      sCtx.clip();
      const cap = 104;
      const ox = anlikBakX * 10;
      const oy = anlikBakY * 6;
      sCtx.drawImage(gozImg, gx - cap * 0.5 + ox, gy - cap * 0.5 + oy, cap, cap);
      // Üst kapak ve kenar gölgesi (gece karanlığına yedir)
      const lidG = sCtx.createRadialGradient(gx, gy, 10, gx, gy, gw * 0.55);
      lidG.addColorStop(0, 'rgba(0, 0, 0, 0)');
      lidG.addColorStop(0.7, 'rgba(3, 5, 9, 0.48)');
      lidG.addColorStop(1, 'rgba(3, 5, 9, 0.94)');
      sCtx.fillStyle = lidG;
      sCtx.fillRect(gx - gw * 0.6, gy - gh * 1.2, gw * 1.2, gh * 2.4);
      sCtx.restore();
    }

    // 4. Tipi kar taneleri (her 5 taneden biri yerçekimine aykırı YUKARI süzülür!)
    sCtx.fillStyle = 'rgba(218, 236, 238, 0.76)';
    karlar.forEach((k, idx) => {
      const tersMi = idx % 5 === 0;
      k.x = (k.x + (k.vx + Math.sin(t * 1.8 + k.faz) * 16) * dt) % (W + 10);
      k.y = tersMi
        ? (k.y - k.vy * 0.55 * dt + H + 10) % (H + 10)
        : (k.y + k.vy * dt) % (H + 10);
      sCtx.beginPath();
      sCtx.arc(k.x - 5, k.y - 5, k.r, 0, Math.PI * 2);
      sCtx.fill();
    });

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
      siluetAktif = false;
      siluetX = -120;
      gozAlfa = zatenTemiz ? 0.55 : 0;
      hedefBakX = 0;
      hedefBakY = 0;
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
  const W = Number(canvasEl.getAttribute('width')) || 480;
  const H = Number(canvasEl.getAttribute('height')) || 68;
  const dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
  if (dpr > 1) {
    canvasEl.width = Math.round(W * dpr);
    canvasEl.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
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

