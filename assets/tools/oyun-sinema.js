// Sinematik Oyun Modu (100dvh tam kadraj) + WebAudio sürekli ortam sesi & mikro foley.
let ortamCtx = null;
let ortamDugum = null;
let citirtiZaman = 0;
let ortamTur = null;
let ortamIstenen = false;

const azHareket = () => document.documentElement.classList.contains('az-hareket')
  || matchMedia('(prefers-reduced-motion: reduce)').matches;

function sesAc() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ortamCtx || ortamCtx.state === 'closed') ortamCtx = new AC();
  if (ortamCtx.state === 'suspended') ortamCtx.resume().catch(() => {});
  return ortamCtx;
}

function kahveGurultuTamponu(ctx, saniye = 4) {
  const uzunluk = Math.floor(ctx.sampleRate * saniye);
  const buf = ctx.createBuffer(1, uzunluk, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let son = 0;
  for (let i = 0; i < uzunluk; i++) {
    const beyaz = Math.random() * 2 - 1;
    son = (son + 0.024 * beyaz) / 1.024;
    data[i] = son * 3.1;
  }
  return buf;
}

export function ortamDurdur() {
  clearTimeout(citirtiZaman);
  citirtiZaman = 0;
  if (ortamDugum) {
    const { gain, src, lfo } = ortamDugum;
    try {
      const t = ortamCtx?.currentTime || 0;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setTargetAtTime(0.0001, t, 0.14);
      setTimeout(() => {
        try { src.stop(); lfo?.stop(); } catch {}
      }, 450);
    } catch {}
    ortamDugum = null;
  }
}

export function ortamAyarla(acik, tur = 'mesale') {
  ortamIstenen = Boolean(acik);
  ortamTur = tur || 'mesale';
  if (!ortamIstenen || document.hidden) {
    ortamDurdur();
    return;
  }
  ortamDurdur();
  const ctx = sesAc();
  if (!ctx) return;
  try {
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 4);
    src.loop = true;

    const filtre = ctx.createBiquadFilter();
    const yagmur = ortamTur === 'yagmur';
    const sis = ortamTur === 'sis';
    filtre.type = yagmur ? 'bandpass' : 'lowpass';
    filtre.frequency.value = yagmur ? 920 : sis ? 240 : 340;
    filtre.Q.value = yagmur ? 0.65 : 0.9;

    // Rüzgâr/yağmur nefes modülasyonu
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = yagmur ? 0.16 : 0.11;
    lfoGain.gain.value = yagmur ? 160 : 95;
    lfo.connect(lfoGain).connect(filtre.frequency);

    const gain = ctx.createGain();
    const t = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(yagmur ? 0.038 : 0.046, t + 0.9);

    src.connect(filtre).connect(gain).connect(ctx.destination);
    src.start(t);
    lfo.start(t);
    ortamDugum = { src, lfo, gain };

    // Ocak çıtırtısı (yalnızca mesale/kar sahnelerinde)
    if (ortamTur === 'mesale' || ortamTur === 'kar') {
      const citir = () => {
        if (!ortamDugum || !ortamCtx || document.hidden) return;
        try {
          const ct = ortamCtx.currentTime;
          const o = ortamCtx.createOscillator();
          const g = ortamCtx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(900 + Math.random() * 1600, ct);
          o.frequency.exponentialRampToValueAtTime(220, ct + 0.018);
          g.gain.setValueAtTime(0.0001, ct);
          g.gain.linearRampToValueAtTime(0.014 + Math.random() * 0.012, ct + 0.003);
          g.gain.exponentialRampToValueAtTime(0.0001, ct + 0.022);
          o.connect(g).connect(ortamCtx.destination);
          o.start(ct);
          o.stop(ct + 0.025);
        } catch {}
        citirtiZaman = setTimeout(citir, 650 + Math.random() * 2200);
      };
      citirtiZaman = setTimeout(citir, 900);
    }
  } catch {}
}

export function foleyCal(tip, acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    if (tip === 'secim') {
      // Organik kâğıt hışırtısı / parşömen teması (filtreli kısa gürültü)
      const len = Math.floor(ctx.sampleRate * 0.065);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600, t);
      bp.Q.value = 1.4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.05, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.062);
      src.connect(bp).connect(g).connect(ctx.destination);
      src.start(t);
    } else if (tip === 'darbe') {
      // Tok ahşap / taş darbesi + hafif rezonans
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(108, t);
      o.frequency.exponentialRampToValueAtTime(38, t + 0.18);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.08, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(g).connect(ctx.destination);
      o.start(t); o.stop(t + 0.21);
    }
  } catch {}
}

export function sinemaSars(el) {
  if (!el || azHareket()) return;
  el.classList.remove('sinema-sars');
  void el.offsetWidth;
  el.classList.add('sinema-sars');
  setTimeout(() => el.classList.remove('sinema-sars'), 420);
}

export function sinemaModuBagla({ cerceve, buton, baslikAl, sesDurumAl, ortamTurAl }) {
  if (!cerceve || !buton) return { guncelle() {}, kapat() {} };

  const ust = document.createElement('div');
  ust.className = 'sinema-hud';
  ust.hidden = true;
  ust.innerHTML = `
    <span class="sinema-hud__ad"></span>
    <div class="sinema-hud__tuslar">
      <button type="button" class="sinema-hud__btn" data-sinema-ortam aria-pressed="false">Ortam Sesi: Kapalı</button>
      <button type="button" class="sinema-hud__btn sinema-hud__cik" data-sinema-cik>✕ Sitede Gör (Esc)</button>
    </div>`;
  cerceve.prepend(ust);

  const adEl = ust.querySelector('.sinema-hud__ad');
  const ortamBtn = ust.querySelector('[data-sinema-ortam]');
  const cikBtn = ust.querySelector('[data-sinema-cik]');
  let acik = false;
  let ortamAcik = false;

  const ortamDugmeGuncelle = () => {
    ortamBtn.setAttribute('aria-pressed', ortamAcik ? 'true' : 'false');
    ortamBtn.textContent = ortamAcik ? 'Ortam Sesi: Açık' : 'Ortam Sesi: Kapalı';
  };

  const ayarla = (durum) => {
    acik = Boolean(durum);
    cerceve.classList.toggle('vn-sinema-aktif', acik);
    document.documentElement.classList.toggle('sinema-kilit', acik);
    ust.hidden = !acik;
    buton.setAttribute('aria-pressed', acik ? 'true' : 'false');
    buton.textContent = acik ? '✕ Oyun Modundan Çık' : '⛶ Sinematik Oyun Modu';
    if (acik) {
      adEl.textContent = baslikAl?.() || 'FRP Dene';
      if (sesDurumAl?.() && !ortamAcik) {
        ortamAcik = true;
        ortamDugmeGuncelle();
        ortamAyarla(true, ortamTurAl?.());
      }
      cerceve.scrollTop = 0;
    } else {
      ortamAcik = false;
      ortamDugmeGuncelle();
      ortamDurdur();
    }
  };

  buton.addEventListener('click', () => ayarla(!acik));
  cikBtn.addEventListener('click', () => ayarla(false));
  ortamBtn.addEventListener('click', () => {
    ortamAcik = !ortamAcik;
    ortamDugmeGuncelle();
    ortamAyarla(ortamAcik, ortamTurAl?.());
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && acik && !document.querySelector('dialog[open]')) ayarla(false);
  });
  window.addEventListener('pagehide', ortamDurdur);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) ortamDurdur();
    else if (acik && ortamAcik) ortamAyarla(true, ortamTurAl?.());
  });

  return {
    guncelle() {
      if (!cerceve.contains(ust)) cerceve.prepend(ust);
      adEl.textContent = baslikAl?.() || 'FRP Dene';
      if (acik && ortamAcik) ortamAyarla(true, ortamTurAl?.());
    },
    kapat() { ayarla(false); },
  };
}
