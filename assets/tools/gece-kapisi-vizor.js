// Gece Kapısı — 8 karakter × 4 inceleme kanalı için tekrar etmeyen 60fps canlı yakın çekim vizörü.
// Hiçbir yapay zekâ görseli kullanmaz; mevcut sanatçı portreleri + prosedürel canlı sinematik katmanlar çizer.
// Gizlilik: Yalnız zar başarılı ve yanıltıcı değilse kimlik işaretini gösterir; başarısızda belirsiz karanlık oynatır.

export const VIZOR_PROFILLER = {
  selim: {
    ad: 'Kâtip Selim',
    iris: '#9b6b38',
    ten: '#cfb399',
    tenSoguk: '#b8949c',
    elTip: 'murekkep_eldiven',
    golgeTip: 'katip',
    nefesRitim: 1.35,
    gozOdakY: 0.28,
  },
  zubeyde: {
    ad: 'Ebe Zübeyde',
    iris: '#5a3d28',
    ten: '#c9ad93',
    tenSoguk: '#ae8f96',
    elTip: 'sal_bohca',
    golgeTip: 'salli',
    nefesRitim: 0.95,
    gozOdakY: 0.30,
  },
  dervis: {
    ad: 'Kör Derviş',
    iris: '#d6d4cc',
    kor: true,
    ten: '#c2a68c',
    tenSoguk: '#a78d91',
    elTip: 'tespih',
    golgeTip: 'asali',
    nefesRitim: 0.82,
    gozOdakY: 0.29,
  },
  bekir: {
    ad: 'Deli Bekir',
    iris: '#6c7c85',
    ten: '#c5a288',
    tenSoguk: '#a8848c',
    elTip: 'kan_katran',
    golgeTip: 'tufekli',
    nefesRitim: 1.25,
    gozOdakY: 0.27,
  },
  kenan: {
    ad: 'Ulak Kenan',
    iris: '#7a6f45',
    ten: '#cca98e',
    tenSoguk: '#b28b92',
    elTip: 'sargili_kilic',
    golgeTip: 'ulak',
    nefesRitim: 1.4,
    gozOdakY: 0.28,
  },
  yusuf: {
    ad: 'Çırak Yusuf',
    iris: '#4a3525',
    ten: '#d8beaa',
    tenSoguk: '#b697ab',
    elTip: 'tuz_cocuk',
    golgeTip: 'cirak',
    nefesRitim: 1.55,
    gozOdakY: 0.32,
  },
  leyla: {
    ad: 'Gelin Leyla',
    iris: '#6f818f',
    ten: '#dcc8bd',
    tenSoguk: '#beb0c4',
    elTip: 'duvak_toka',
    golgeTip: 'duvakli',
    nefesRitim: 1.15,
    gozOdakY: 0.29,
  },
  hanci: {
    ad: 'Kayıp Hancı',
    iris: '#6e5235',
    ten: '#be9a7e',
    tenSoguk: '#a28188',
    elTip: 'talas_mandal',
    golgeTip: 'hanci',
    nefesRitim: 0.9,
    gozOdakY: 0.27,
  },
};

const KANAL_BASLIK = {
  goz: 'Eşik Sınaması · Kurmalı Cep Saati',
  el: 'Eşik Sınaması · Kaynar Bakır Tas',
  nefes: 'Eşik Sınaması · Yarım Ağıt & Yankı',
  golge: 'Eşik Sınaması · Kandil & Ters Gölge',
  ayna: 'Eşik Emaneti · Kırık Ayna',
  tuz: 'Eşik Emaneti · Kaya Tuzu Çizgisi',
  yag: 'Eşik Emaneti · Kandil Yağı',
};

const VIDEO_KOK = '../../../assets/video/gece-kapisi/';
const VIDEO_KANALLAR = new Set(['el', 'goz', 'nefes', 'golge', 'ayna', 'tuz', 'yag']);

export function vizorDenetleyiciKur({ kapEl, canvasEl, videoEl, etiketEl, portreImgEl, azHareketFn }) {
  const vEl = videoEl || kapEl?.querySelector?.('#gk-vizor-video') || null;
  let rafId = 0;
  let aktif = false;
  let durum = null;
  let acilisSayac = 0;
  let hedefIx = 0.5;
  let hedefIy = 0.42;
  let anlikIx = 0.5;
  let anlikIy = 0.42;
  let fareAktif = false;

  if (canvasEl) {
    const isikGuncelle = (e) => {
      const r = canvasEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      hedefIx = Math.max(0.08, Math.min(0.92, (e.clientX - r.left) / r.width));
      hedefIy = Math.max(0.08, Math.min(0.92, (e.clientY - r.top) / r.height));
      fareAktif = true;
    };
    canvasEl.addEventListener('pointermove', isikGuncelle, { passive: true });
    canvasEl.addEventListener('pointerdown', isikGuncelle, { passive: true });
    canvasEl.addEventListener('pointerleave', () => { fareAktif = false; hedefIx = 0.5; hedefIy = 0.42; }, { passive: true });
  }
  const parcalar = Array.from({ length: 42 }, (_, i) => ({
    x: (i * 0.173) % 1,
    y: (i * 0.291) % 1,
    r: 1.2 + (i % 5) * 0.9,
    v: 0.15 + (i % 7) * 0.06,
    faz: i * 0.7,
  }));

  function videoTemizle() {
    if (!vEl) return;
    vEl.onerror = null;
    try { vEl.pause(); } catch {}
    vEl.hidden = true;
    vEl.classList.remove('gk-vizor-belirsiz');
    if (vEl.getAttribute('src')) {
      vEl.removeAttribute('src');
      try { vEl.load(); } catch {}
    }
  }

  function durdur() {
    aktif = false;
    acilisSayac += 1;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    videoTemizle();
    if (canvasEl) canvasEl.hidden = false;
    if (kapEl) kapEl.hidden = true;
  }

  function arkaPortreCiz(ctx, w, h, zoom, odakY, sx, sy, karart = 0.55) {
    ctx.fillStyle = '#070609';
    ctx.fillRect(0, 0, w, h);
    if (portreImgEl?.complete && portreImgEl.naturalWidth > 0) {
      const iw = portreImgEl.naturalWidth;
      const ih = portreImgEl.naturalHeight;
      const olcek = Math.max(w / iw, h / ih) * zoom;
      const dw = iw * olcek;
      const dh = ih * olcek;
      const dx = (w - dw) / 2 + sx;
      const dy = (h * 0.45 - dh * odakY) + sy;
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.filter = 'contrast(1.14) saturate(0.86)';
      ctx.drawImage(portreImgEl, dx, dy, dw, dh);
      ctx.restore();
    }
    ctx.fillStyle = `rgba(6,5,8,${karart})`;
    ctx.fillRect(0, 0, w, h);
  }

  function vinyetVeKarCiz(ctx, w, h, t, yogunluk = 1) {
    // Tipi kar taneleri
    ctx.fillStyle = 'rgba(225,236,246,0.34)';
    for (const p of parcalar) {
      const px = ((p.x + t * p.v * 0.22 * yogunluk) % 1) * w;
      const py = ((p.y + t * p.v * 0.35 * yogunluk) % 1) * h;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Sinematik koyu vinyet + hafif analog 16mm film greni / soğuk scanline
    ctx.fillStyle = 'rgba(255,244,225,0.032)';
    const cizgiBas = Math.floor((t * 28) % 4);
    for (let y = cizgiBas; y < h; y += 4) {
      ctx.fillRect(0, y, w, 1);
    }
    const g = ctx.createRadialGradient(w * 0.5, h * 0.5, h * 0.14, w * 0.5, h * 0.5, w * 0.66);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(4,2,5,0.92)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function gozSahnesiCiz(ctx, w, h, t, profil, mod) {
    const camX = Math.sin(t * 1.1) * 4;
    const camY = Math.cos(t * 0.85) * 3;
    // Zifiri karanlık arka plan + hafif portre gölgesi (helder23 / Mandela göz çukuru atmosferi)
    arkaPortreCiz(ctx, w, h, 2.15, profil.gozOdakY, camX, camY, mod === 'belirsiz' ? 0.90 : 0.78);

    // Oyuncunun kandil ışığı (fare/dokunma varsa onu izler, yoksa yavaşça gezinir)
    const alevX = w * (fareAktif ? anlikIx : (0.5 + Math.sin(t * 1.05) * 0.32));
    const alevY = h * (fareAktif ? anlikIy : (0.46 + Math.cos(t * 0.85) * 0.12));
    const isik = ctx.createRadialGradient(alevX, alevY, 4, alevX, alevY, w * 0.42);
    isik.addColorStop(0, 'rgba(246,214,158,0.22)');
    isik.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = isik;
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5 + camX * 0.35;
    const cy = h * 0.5 + camY * 0.35;
    const gozW = Math.min(w * 0.32, 168);
    const gozH = gozW * 0.48;
    const ara = gozW * 1.22;

    // İnsan: organik kırpma; taklitçi: hiç kırpmaz, ara sıra mikro seğirme yapar
    const kirpFaz = (t * 0.34) % 1;
    const kirpma = mod === 'insan' && kirpFaz > 0.91
      ? Math.sin(((kirpFaz - 0.91) / 0.09) * Math.PI)
      : 0;
    const segirme = (mod === 'taklit' && ((t * 1.7) % 4.3) > 4.18) ? (Math.sin(t * 90) * 3.5) : 0;
    const acikH = gozH * (1 - kirpma * 0.94);

    for (const yon of [-1, 1]) {
      const gx = cx + yon * ara * 0.52;
      const gy = cy;

      // Derin göz çukuru gölgesi
      const cukur = ctx.createRadialGradient(gx, gy, gozW * 0.18, gx, gy, gozW * 0.78);
      cukur.addColorStop(0, 'rgba(4,3,4,0.88)');
      cukur.addColorStop(0.65, 'rgba(8,6,7,0.62)');
      cukur.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cukur;
      ctx.beginPath();
      ctx.ellipse(gx, gy + 4, gozW * 0.76, gozH * 1.45, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(gx - gozW * 0.52, gy);
      ctx.quadraticCurveTo(gx, gy - acikH * 1.06, gx + gozW * 0.52, gy);
      ctx.quadraticCurveTo(gx, gy + acikH * 0.98, gx - gozW * 0.52, gy);
      ctx.closePath();
      ctx.clip();

      // 3D küre gölgeli sklera (göz akı)
      const skleraG = ctx.createRadialGradient(gx, gy - gozH * 0.1, gozW * 0.08, gx, gy, gozW * 0.58);
      if (mod === 'insan') {
        skleraG.addColorStop(0, '#ebe0d6');
        skleraG.addColorStop(0.68, '#cbb5aa');
        skleraG.addColorStop(1, '#583834');
      } else if (mod === 'taklit') {
        skleraG.addColorStop(0, '#dfe2e0');
        skleraG.addColorStop(0.65, '#9ea4a2');
        skleraG.addColorStop(1, '#262426');
      } else {
        skleraG.addColorStop(0, '#968d85');
        skleraG.addColorStop(1, '#2a2422');
      }
      ctx.fillStyle = skleraG;
      ctx.fillRect(gx - gozW, gy - gozH, gozW * 2, gozH * 2);

      // Köşelerden içe doğru organik kılcal damarlar
      ctx.strokeStyle = mod === 'insan' ? 'rgba(156,42,38,0.34)' : 'rgba(62,36,40,0.42)';
      ctx.lineWidth = 0.9;
      for (const kose of [-1, 1]) {
        for (let d = 0; d < 4; d++) {
          const sx = gx + kose * gozW * 0.48;
          const sy = gy + (d - 1.5) * (gozH * 0.24);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(
            sx - kose * gozW * 0.14,
            sy + Math.sin(d * 2.1 + yon) * 5,
            sx - kose * gozW * 0.24,
            sy + (d - 1.5) * 3,
          );
          ctx.stroke();
        }
      }

      // Bakış yönü: insan alevden hafifçe göz kaçırır; taklitçi buz gibi farenin/kandilin üstüne kilitlenir!
      let bakX = 0;
      let bakY = 0;
      if (mod === 'insan' && !profil.kor) {
        bakX = -((alevX - gx) / w) * 14;
        bakY = Math.sin(t * 2.1) * 1.8;
      } else if (mod === 'taklit') {
        bakX = Math.max(-14, Math.min(14, ((alevX - gx) / w) * 28)) + segirme;
        bakY = Math.max(-6, Math.min(6, ((alevY - gy) / h) * 16));
      }

      const ix = gx + bakX;
      const iy = gy + bakY;
      const irisR = gozH * 0.64;

      // Dış limbal halka + lifli iris
      const irisG = ctx.createRadialGradient(ix, iy, irisR * 0.25, ix, iy, irisR);
      if (profil.kor && mod === 'insan') {
        irisG.addColorStop(0, '#dcdad2');
        irisG.addColorStop(0.8, '#b5b2a8');
        irisG.addColorStop(1, '#585650');
      } else if (mod === 'taklit') {
        irisG.addColorStop(0, '#141216');
        irisG.addColorStop(0.75, '#2b262a');
        irisG.addColorStop(1, '#080709');
      } else {
        irisG.addColorStop(0, profil.iris);
        irisG.addColorStop(0.78, '#2b1e16');
        irisG.addColorStop(1, '#0d0908');
      }
      ctx.beginPath();
      ctx.arc(ix, iy, irisR, 0, Math.PI * 2);
      ctx.fillStyle = irisG;
      ctx.fill();

      // Radyal iris lifleri
      ctx.strokeStyle = mod === 'taklit' ? 'rgba(190,198,205,0.14)' : 'rgba(244,218,176,0.22)';
      ctx.lineWidth = 0.8;
      for (let f = 0; f < 28; f++) {
        const a = (f / 28) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(ix + Math.cos(a) * irisR * 0.36, iy + Math.sin(a) * irisR * 0.36);
        ctx.lineTo(ix + Math.cos(a) * irisR * 0.94, iy + Math.sin(a) * irisR * 0.94);
        ctx.stroke();
      }

      // Göz bebeği: insanda ışık yaklaşınca daralır; taklitçide karanlık kuyu gibi büyür
      const alevYakinlik = 1 - Math.min(1, Math.hypot(alevX - gx, alevY - gy) / (w * 0.48));
      const bebekR = (profil.kor && mod === 'insan')
        ? irisR * 0.24
        : mod === 'insan'
          ? irisR * (0.48 - alevYakinlik * 0.24)
          : mod === 'taklit'
            ? irisR * (0.76 + Math.min(0.15, t * 0.032) + Math.sin(t * 1.9) * 0.025)
            : irisR * 0.45;

      ctx.beginPath();
      ctx.arc(ix, iy, bebekR, 0, Math.PI * 2);
      ctx.fillStyle = (profil.kor && mod === 'insan') ? '#b6b4ac' : '#030204';
      ctx.fill();

      // Üst göz kapağı döküm gölgesi (derinlik ve korku hissi verir)
      const ustGolge = ctx.createLinearGradient(gx, gy - acikH, gx, gy + acikH * 0.2);
      ustGolge.addColorStop(0, 'rgba(5,3,4,0.82)');
      ustGolge.addColorStop(0.45, 'rgba(5,3,4,0.28)');
      ustGolge.addColorStop(1, 'rgba(5,3,4,0)');
      ctx.fillStyle = ustGolge;
      ctx.fillRect(gx - gozW, gy - gozH, gozW * 2, gozH * 1.4);

      // Nemli kornea ve kandil alevi yansıması
      if (mod !== 'belirsiz') {
        const px = ix + Math.max(-irisR * 0.35, Math.min(irisR * 0.35, (alevX - gx) * 0.07));
        const py = iy - irisR * 0.24;
        ctx.beginPath();
        ctx.arc(px, py, mod === 'insan' ? 4.4 : 2.1, 0, Math.PI * 2);
        ctx.fillStyle = mod === 'insan' ? 'rgba(255,236,196,0.92)' : 'rgba(210,222,230,0.42)';
        ctx.fill();
        if (mod === 'insan') {
          ctx.beginPath();
          ctx.arc(px - 5, py + 4, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,238,204,0.55)';
          ctx.fill();
        }
      }
      ctx.restore();

      // Göz kapağı kenarı ve üst kıvrım çizgisi
      ctx.strokeStyle = 'rgba(14,10,9,0.96)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(gx - gozW * 0.52, gy);
      ctx.quadraticCurveTo(gx, gy - acikH * 1.06, gx + gozW * 0.52, gy);
      ctx.quadraticCurveTo(gx, gy + acikH * 0.98, gx - gozW * 0.52, gy);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(28,20,18,0.65)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx - gozW * 0.44, gy - acikH * 0.55);
      ctx.quadraticCurveTo(gx, gy - acikH * 1.38, gx + gozW * 0.44, gy - acikH * 0.55);
      ctx.stroke();
    }

    if (mod === 'belirsiz') {
      ctx.fillStyle = 'rgba(18,16,22,0.52)';
      ctx.fillRect(0, 0, w, h);
    }
    vinyetVeKarCiz(ctx, w, h, t, mod === 'belirsiz' ? 2.1 : 0.85);
  }

  function elSahnesiCiz(ctx, w, h, t, profil, mod) {
    arkaPortreCiz(ctx, w, h, 1.55, 0.82, Math.sin(t * 0.7) * 4, 0, 0.72);
    const titremeX = mod === 'insan' ? Math.sin(t * 17) * 2.1 + Math.cos(t * 11) * 1.1 : 0;
    const titremeY = mod === 'insan' ? Math.cos(t * 15) * 1.4 : Math.sin(t * 0.8) * 1.2;
    const cekilme = mod === 'belirsiz' ? Math.min(1, t * 0.35) * 65 : 0;

    const cx = w * 0.5 + titremeX;
    const cy = h * 0.58 + titremeY + cekilme;

    // Kandil sıcaklığı
    const alevX = w * (0.45 + Math.sin(t * 1.4) * 0.16);
    const isik = ctx.createRadialGradient(alevX, h * 0.42, 10, alevX, h * 0.5, w * 0.48);
    isik.addColorStop(0, 'rgba(255,198,116,0.24)');
    isik.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = isik;
    ctx.fillRect(0, 0, w, h);

    // Avuç ve 4 parmak + başparmak (karaktere özgü ten ve soğuk morarma)
    const ten = mod === 'insan' ? profil.tenSoguk : (mod === 'taklit' ? '#d8d2c9' : '#9c8b7e');
    const olcek = profil.elTip === 'tuz_cocuk' ? 0.78 : profil.elTip === 'duvak_toka' ? 0.88 : 1.04;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(olcek, olcek);

    // Bilek / kol yen
    ctx.fillStyle = '#211c1a';
    ctx.fillRect(-58, 42, 116, 120);

    // Avuç içi
    ctx.fillStyle = ten;
    ctx.beginPath();
    ctx.roundRect(-52, -32, 104, 88, 22);
    ctx.fill();

    // 4 parmak (taklitçide hafifçe uzun)
    const uzun = mod === 'taklit' ? 14 : 0;
    const parmaklar = [
      { x: -44, y: -96 - uzun, pw: 18, ph: 72 + uzun },
      { x: -18, y: -112 - uzun, pw: 19, ph: 86 + uzun },
      { x: 9, y: -106 - uzun, pw: 19, ph: 82 + uzun },
      { x: 34, y: -86 - uzun, pw: 17, ph: 64 + uzun },
    ];
    for (const p of parmaklar) {
      ctx.fillStyle = ten;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.pw, p.ph, 8);
      ctx.fill();
      if (mod === 'insan') {
        // Soğuktan morarmış parmak uçları
        ctx.fillStyle = 'rgba(128,58,76,0.38)';
        ctx.beginPath();
        ctx.roundRect(p.x + 1, p.y, p.pw - 2, 18, 7);
        ctx.fill();
      }
    }
    // Başparmak
    ctx.save();
    ctx.translate(-56, 8);
    ctx.rotate(-0.52);
    ctx.fillStyle = ten;
    ctx.beginPath();
    ctx.roundRect(-12, -56, 22, 62, 10);
    ctx.fill();
    ctx.restore();

    // Karaktere özel benzersiz ayrıntı (8 karakterde 8 farklı nesne/iz!)
    if (profil.elTip === 'murekkep_eldiven') {
      // Selim: eldiven kenarı + başparmakta koyu mürekkep/mühür mumu lekesi
      const kayma = mod === 'taklit' ? Math.sin(t * 1.4) * 14 : 0;
      ctx.fillStyle = '#33241c';
      ctx.beginPath();
      ctx.roundRect(-54, 10 + kayma, 108, 46, 8);
      ctx.fill();
      // Başparmaktaki koyu leke
      ctx.fillStyle = mod === 'insan' ? '#582026' : '#1b171b';
      ctx.beginPath();
      ctx.ellipse(-62, -16, 10, 7, -0.4, 0, Math.PI * 2);
      ctx.fill();
      if (mod === 'taklit') {
        // Eldiven üstünde birebir aynı ikinci leke!
        ctx.beginPath();
        ctx.ellipse(-34, 24 + kayma, 10, 7, -0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (profil.elTip === 'tespih') {
      // Derviş: buzlu ahşap tespih taneleri
      ctx.strokeStyle = '#9aaab8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(10, 12, 36, 0.2, Math.PI * 1.25);
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const a = 0.25 + i * 0.36;
        ctx.fillStyle = '#5c422e';
        ctx.beginPath();
        ctx.arc(10 + Math.cos(a) * 36, 12 + Math.sin(a) * 36, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (profil.elTip === 'kan_katran') {
      // Bekir: taze kırmızı kan (insan) vs mat donmuş katran (taklitçi)
      ctx.fillStyle = mod === 'insan' ? 'rgba(148,22,26,0.85)' : 'rgba(22,20,24,0.92)';
      ctx.beginPath();
      ctx.ellipse(8, 2, 26, 16, 0.25, 0, Math.PI * 2);
      ctx.fill();
    } else if (profil.elTip === 'sargili_kilic') {
      // Kenan: sargılı bilek
      ctx.fillStyle = '#dfd5c5';
      ctx.fillRect(-55, 22, 110, 26);
      if (mod === 'insan') {
        ctx.fillStyle = 'rgba(142,26,28,0.72)';
        ctx.beginPath();
        ctx.ellipse(-12, 34, 18, 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (profil.elTip === 'tuz_cocuk') {
      // Yusuf: avuçta kaya tuzu kristalleri
      ctx.fillStyle = 'rgba(242,246,252,0.85)';
      for (let i = 0; i < 12; i++) {
        ctx.fillRect(-28 + (i * 11) % 56, -12 + (i * 7) % 34, 4, 4);
      }
    } else if (profil.elTip === 'duvak_toka') {
      // Leyla: beyaz duvak danteli + sedef toka
      ctx.fillStyle = 'rgba(235,232,240,0.42)';
      ctx.fillRect(-62, 14, 124, 52);
      ctx.fillStyle = '#f2ece0';
      ctx.beginPath();
      ctx.ellipse(4, 18, 22, 5, -0.18, 0, Math.PI * 2);
      ctx.fill();
    } else if (profil.elTip === 'talas_mandal') {
      // Hancı: kırık demir mandal + çam talaşı
      ctx.fillStyle = '#525860';
      ctx.fillRect(-42, -4, 84, 12);
      if (mod === 'insan') {
        ctx.fillStyle = '#c89b5c';
        for (let i = 0; i < 8; i++) ctx.fillRect(-30 + i * 9, 10 + (i % 3) * 5, 5, 2);
      }
    } else if (profil.elTip === 'sal_bohca') {
      // Zübeyde: donmuş yün şal kenarı
      ctx.fillStyle = '#4a3d38';
      ctx.fillRect(-60, 26, 120, 44);
      ctx.strokeStyle = 'rgba(218,232,245,0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(-60, 26, 120, 44);
    }

    ctx.restore();
    vinyetVeKarCiz(ctx, w, h, t, mod === 'belirsiz' ? 2.2 : 1.0);
  }

  function nefesSahnesiCiz(ctx, w, h, t, profil, mod) {
    const titreme = mod === 'insan' ? Math.sin(t * 14) * 1.4 : 0;
    arkaPortreCiz(ctx, w, h, 1.85, 0.54, titreme, Math.sin(t * profil.nefesRitim) * (mod === 'insan' ? 4 : 0), 0.56);

    // İnsan: ritmik beyaz nefes buğusu; belirsiz: zayıf kar sisi; taklitçi: sıfır buğu
    if (mod === 'insan' || mod === 'belirsiz') {
      const dongu = (t * profil.nefesRitim * 0.45) % 1;
      const guc = mod === 'insan' ? 0.62 : 0.18;
      for (let i = 0; i < 9; i++) {
        const faz = (dongu + i * 0.11) % 1;
        const bx = w * 0.5 + faz * 95 + Math.sin(t * 2 + i) * 14;
        const by = h * 0.54 - faz * 78;
        const br = 18 + faz * 52;
        const alfa = Math.sin(faz * Math.PI) * guc;
        const g = ctx.createRadialGradient(bx, by, 2, bx, by, br);
        g.addColorStop(0, `rgba(232,242,252,${alfa.toFixed(3)})`);
        g.addColorStop(1, 'rgba(232,242,252,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Altta canlı soluk/ses dalgası osiloskobu
    const y0 = h * 0.84;
    ctx.strokeStyle = mod === 'taklit' ? 'rgba(212,112,112,0.72)' : 'rgba(216,198,166,0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 24; x < w - 24; x += 4) {
      const u = (x - 24) / (w - 48);
      const zarf = Math.sin(u * Math.PI);
      const dalga = mod === 'insan'
        ? Math.sin(u * 26 - t * 6 * profil.nefesRitim) * 14 * zarf
        : mod === 'taklit'
          ? (Math.sin(u * 38 - t * 9) * 8 + Math.sin(u * 77 + t * 5) * 6) * zarf
          : Math.sin(u * 18 - t * 3) * 4 * zarf;
      if (x === 24) ctx.moveTo(x, y0 + dalga);
      else ctx.lineTo(x, y0 + dalga);
    }
    ctx.stroke();

    vinyetVeKarCiz(ctx, w, h, t, mod === 'belirsiz' ? 2.4 : 1.15);
  }

  function golgeSahnesiCiz(ctx, w, h, t, profil, mod) {
    // Karlı ahşap han eşiği
    ctx.fillStyle = '#0c0a0e';
    ctx.fillRect(0, 0, w, h);
    const zeminY = h * 0.62;
    const zeminGrad = ctx.createLinearGradient(0, zeminY, 0, h);
    zeminGrad.addColorStop(0, '#1d1917');
    zeminGrad.addColorStop(1, '#09080b');
    ctx.fillStyle = zeminGrad;
    ctx.fillRect(0, zeminY, w, h - zeminY);

    // Sallanan kandil ışığı (fare/parmak hareketine canlı tepki verir)
    const alevSalinim = fareAktif
      ? (anlikIx - 0.5) * 0.72
      : (mod === 'belirsiz' ? Math.sin(t * 5.2) * 0.36 : Math.sin(t * 1.45) * 0.24);
    const alevX = w * (0.5 + alevSalinim);
    const alevY = fareAktif ? h * Math.max(0.14, Math.min(0.55, anlikIy)) : h * 0.22;
    const isik = ctx.createRadialGradient(alevX, alevY, 6, alevX, zeminY, w * 0.62);
    isik.addColorStop(0, 'rgba(255,204,124,0.44)');
    isik.addColorStop(0.55, 'rgba(200,136,72,0.14)');
    isik.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = isik;
    ctx.fillRect(0, 0, w, h);

    // Gölge açısı: insanda anında ters yöne; taklitçide 0.55 sn gecikmeli ve uzayan!
    const gecikmeliSalinim = Math.sin((t - 0.55) * 1.45) * 0.24;
    const golgeEgim = mod === 'taklit' ? -gecikmeliSalinim * 210 : -alevSalinim * 160;
    const golgeBoy = mod === 'taklit' ? 1.38 : 1.0;

    // İkinci ayrılan gölge (yalnız taklitçide)
    if (mod === 'taklit') {
      ctx.save();
      ctx.translate(w * 0.5 + golgeEgim * 0.55 + 26, zeminY + 6);
      ctx.fillStyle = 'rgba(2,1,4,0.62)';
      ctx.beginPath();
      ctx.ellipse(0, -54 * golgeBoy, 22, 68 * golgeBoy, 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Ana karakter silueti
    ctx.save();
    ctx.translate(w * 0.5, zeminY + 12);
    ctx.transform(1, 0, golgeEgim / 260, 1, 0, 0);
    ctx.fillStyle = 'rgba(4,3,6,0.92)';
    const boyCarpan = (profil.golgeTip === 'cirak' ? 0.78 : profil.golgeTip === 'hanci' ? 1.15 : 1.0) * golgeBoy;
    // Gövde
    ctx.beginPath();
    ctx.roundRect(-28, -96 * boyCarpan, 56, 98 * boyCarpan, 20);
    ctx.fill();
    // Baş
    ctx.beginPath();
    ctx.arc(0, -116 * boyCarpan, 20, 0, Math.PI * 2);
    ctx.fill();
    // Karaktere özel siluet aksesuarı
    if (profil.golgeTip === 'asali') {
      ctx.fillRect(34, -126 * boyCarpan, 6, 128 * boyCarpan);
    } else if (profil.golgeTip === 'tufekli') {
      ctx.save();
      ctx.rotate(-0.4);
      ctx.fillRect(10, -128 * boyCarpan, 7, 108 * boyCarpan);
      ctx.restore();
    } else if (profil.golgeTip === 'duvakli') {
      ctx.beginPath();
      ctx.moveTo(-20, -118 * boyCarpan);
      ctx.lineTo(-42, -16 * boyCarpan);
      ctx.lineTo(42, -16 * boyCarpan);
      ctx.lineTo(20, -118 * boyCarpan);
      ctx.fill();
    }
    ctx.restore();

    // İnsanda çizmelerin dibinde eriyen ıslak kar parıltısı
    if (mod === 'insan') {
      ctx.fillStyle = 'rgba(182,208,232,0.32)';
      ctx.beginPath();
      ctx.ellipse(w * 0.45, zeminY + 26, 26, 8, 0, 0, Math.PI * 2);
      ctx.ellipse(w * 0.56, zeminY + 32, 22, 7, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    vinyetVeKarCiz(ctx, w, h, t, mod === 'belirsiz' ? 2.5 : 1.1);
  }

  let videoOverlayMod = false;

  function interaktifOverlayCiz(ctx, w, h, t, kanal, mod) {
    ctx.clearRect(0, 0, w, h);
    if (kanal === 'golge') {
      /* V5.2: Çöp-adam oval yerine karakterin GERÇEK BRIA cutout silüeti kandile göre duvara düşer! */
      const kx = anlikIx * w;
      const ky = anlikIy * h;
      const dx = anlikIx - 0.5;
      const pImg = portreImgEl;
      const pHazir = Boolean(pImg && pImg.complete && pImg.naturalWidth > 0);
      const golgeOfsetX = mod === 'taklit' ? (dx * w * 0.34) : (mod === 'insan' ? (-dx * w * 0.34) : 0);
      const egim = mod === 'taklit' ? (dx * 0.24) : (mod === 'insan' ? (-dx * 0.24) : 0);

      const siluetCiz = (ofsetX, skew, op) => {
        ctx.save();
        ctx.translate(w * 0.5 + ofsetX, h * 0.98);
        ctx.transform(1, 0, skew, 1, 0, 0);
        if (pHazir) {
          const oran = pImg.naturalWidth / pImg.naturalHeight;
          const sh = h * 0.92;
          const sw = sh * oran;
          ctx.globalAlpha = op;
          ctx.filter = 'brightness(0) blur(2.5px)';
          ctx.drawImage(pImg, -sw * 0.5, -sh, sw, sh);
        }
        ctx.restore();
      };

      siluetCiz(golgeOfsetX, egim, 0.72);
      if (mod === 'taklit') {
        siluetCiz(golgeOfsetX + (dx >= 0 ? -42 : 42), -egim * 0.7, 0.42);
      }

      // Sıcak kandil ışık halesi (fareyi takip eder)
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const kg = ctx.createRadialGradient(kx, ky, 6, kx, ky, Math.min(w, h) * 0.46);
      kg.addColorStop(0, 'rgba(255, 206, 126, 0.38)');
      kg.addColorStop(0.5, 'rgba(210, 134, 56, 0.14)');
      kg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = kg;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      ctx.save();
      ctx.font = '600 11px monospace';
      ctx.fillStyle = 'rgba(236, 212, 168, 0.82)';
      ctx.textAlign = 'center';
      ctx.fillText('Kandili sağa sola gezdir — gölgenin yönüne bak', w * 0.5, h - 14);
      ctx.restore();
    } else if (kanal === 'goz') {
      /* V4 Paket B: Canlı 1890'lar Pirinç Cep Saati Kadranı (taklitçide yelkovan 1 diş geri seker) */
      const r = Math.min(w, h) * 0.16;
      const cx = w - r - 24;
      const cy = h - r - 22;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(18, 14, 10, 0.84)';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#c8a872';
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6));
        ctx.lineTo(cx + Math.cos(a) * (r - 1), cy + Math.sin(a) * (r - 1));
        ctx.strokeStyle = 'rgba(232, 206, 158, 0.72)';
        ctx.lineWidth = i % 3 === 0 ? 2 : 1;
        ctx.stroke();
      }
      let saniye = Math.floor(t);
      if (mod === 'taklit') {
        const faz = t % 2.4;
        if (faz > 1.5 && faz < 2.05) saniye = Math.floor(t) - 1;
      }
      const sa = ((saniye % 60) / 60) * Math.PI * 2 - Math.PI / 2;
      const ya = ((t / 60) % 1) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ya) * (r * 0.56), cy + Math.sin(ya) * (r * 0.56));
      ctx.strokeStyle = '#f0dec0';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sa) * (r * 0.78), cy + Math.sin(sa) * (r * 0.78));
      ctx.strokeStyle = mod === 'taklit' ? '#d96b62' : '#e6c07b';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = '#c8a872';
      ctx.fill();
      ctx.restore();
    } else if (kanal === 'el' && mod === 'taklit') {
      /* V4 Paket B: Bakır Tas taklitçi kırağı çerçevesi */
      const ilerle = Math.min(1, t / 3.5);
      ctx.save();
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * (0.48 - ilerle * 0.14), w * 0.5, h * 0.5, Math.max(w, h) * 0.62);
      grad.addColorStop(0, 'rgba(180, 218, 240, 0)');
      grad.addColorStop(1, `rgba(190, 224, 245, ${(0.28 * ilerle).toFixed(3)})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
  }

  function cizKare(simdi) {
    if (!aktif || !durum || !canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;
    const w = canvasEl.clientWidth || 640;
    const h = canvasEl.clientHeight || 360;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvasEl.width !== Math.round(w * dpr) || canvasEl.height !== Math.round(h * dpr)) {
      canvasEl.width = Math.round(w * dpr);
      canvasEl.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const t = (simdi - durum.baslangic) / 1000;
    anlikIx += (hedefIx - anlikIx) * 0.14;
    anlikIy += (hedefIy - anlikIy) * 0.14;

    if (videoOverlayMod) {
      interaktifOverlayCiz(ctx, w, h, t, durum.kanal, durum.mod);
      if (!azHareketFn?.()) rafId = requestAnimationFrame(cizKare);
      return;
    }

    const profil = VIZOR_PROFILLER[durum.karakter] || VIZOR_PROFILLER.selim;
    if (durum.kanal === 'goz') gozSahnesiCiz(ctx, w, h, t, profil, durum.mod);
    else if (durum.kanal === 'el') elSahnesiCiz(ctx, w, h, t, profil, durum.mod);
    else if (durum.kanal === 'nefes') nefesSahnesiCiz(ctx, w, h, t, profil, durum.mod);
    else golgeSahnesiCiz(ctx, w, h, t, profil, durum.mod);

    // Etkileşimli kandil odak parıltısı (tüm yakın çekim kanallarında fare/parmak ışığını taşır)
    if (fareAktif && durum.kanal !== 'golge') {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const kx = anlikIx * w;
      const ky = anlikIy * h;
      const kg = ctx.createRadialGradient(kx, ky, 4, kx, ky, Math.min(w, h) * 0.36);
      kg.addColorStop(0, 'rgba(255, 206, 132, 0.24)');
      kg.addColorStop(0.55, 'rgba(210, 138, 66, 0.08)');
      kg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = kg;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    if (!azHareketFn?.()) {
      rafId = requestAnimationFrame(cizKare);
    }
  }

  function canvasBaslat() {
    videoOverlayMod = false;
    videoTemizle();
    if (canvasEl) canvasEl.hidden = false;
    if (!aktif) return;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(cizKare);
  }

  function ac({ karakter, kanal, mod = 'belirsiz' }) {
    if (!kapEl || !canvasEl) return;
    durdur();
    const turNo = acilisSayac;
    durum = { karakter, kanal, mod, baslangic: performance.now() };
    if (etiketEl) {
      etiketEl.textContent = KANAL_BASLIK[kanal] || 'Eşik Sınaması';
    }
    kapEl.hidden = false;
    aktif = true;

    const videoUygun = Boolean(
      vEl &&
      VIDEO_KANALLAR.has(kanal) &&
      !azHareketFn?.()
    );

    if (videoUygun) {
      // Gizlilik koruması: belirsiz modda taklit/insan ayrımı sızmasın diye her zaman nötr insan klibi + sisli karartma kullanılır.
      const videoMod = mod === 'taklit' ? 'taklit' : 'insan';
      const dosya = `${VIDEO_KOK}${kanal}_${videoMod}.webm`;
      const yedekle = () => {
        if (!aktif || acilisSayac !== turNo) return;
        canvasBaslat();
      };
      const interaktifMi = kanal === 'golge' || kanal === 'goz' || kanal === 'el';
      videoOverlayMod = interaktifMi;
      canvasEl.hidden = !interaktifMi;
      vEl.hidden = false;
      vEl.classList.toggle('gk-vizor-belirsiz', mod === 'belirsiz');
      vEl.muted = true;
      vEl.loop = true;
      vEl.playsInline = true;
      vEl.onerror = yedekle;
      vEl.src = dosya;
      try { vEl.currentTime = 0; } catch {}
      const p = vEl.play?.();
      if (p && typeof p.catch === 'function') {
        p.catch(yedekle);
      }
      if (interaktifMi) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(cizKare);
      }
      return;
    }

    canvasBaslat();
  }

  return { ac, durdur, aktifMi: () => aktif };
}
