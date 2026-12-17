import { createBabble } from '../vendor/babble.min.mjs';

// Sinematik Oyun Modu (100dvh tam kadraj) + WebAudio sürekli ortam sesi & açık kaynak @gitchad/babble mırıldanma.
let ortamCtx = null;
let ortamDugum = null;
let ortamKayit = null;
let darkAmbientKayit = null;
let darkAmbientGece = 0;
let paketHazir = false;
let paketYukleniyor = null;
const SES_PAKET_CACHE = 'rpg-gece-kapisi-ses-v1';
const paketSesHavuz = new Map();
let gerilimDugum = null;
let masterFiltre = null;
let babbleOrnek = null;
let citirtiZaman = 0;
let mikroSesZaman = 0;
let sessizlikZaman = 0;
let gerilimDurdurZaman = 0;
let ortamTur = null;
let ortamIstenen = false;
let sonMıriltiMs = 0;
let sonFisiltiMs = 0;
let klostrofobiSeviye = 0;
let onbellekGurultu = null;

const BABBLE_PROFILLERI = {
  selim:    { pitch: 1.08, formant: 1.04, intonation: 1.45, speed: 1.65, volume: 0.24, softness: 0.65 },
  zubeyde:  { pitch: 0.86, formant: 0.92, intonation: 0.35, speed: 1.18, volume: 0.24, softness: 0.82 },
  dervis:   { pitch: 0.72, formant: 0.82, intonation: 0.55, speed: 1.05, volume: 0.25, softness: 0.86 },
  bekir:    { pitch: 0.64, formant: 0.78, intonation: 1.20, speed: 1.38, volume: 0.26, softness: 0.48 },
  kenan:    { pitch: 1.02, formant: 1.00, intonation: 1.55, speed: 1.72, volume: 0.24, softness: 0.60 },
  yusuf:    { pitch: 1.52, formant: 1.28, intonation: 1.35, speed: 1.48, volume: 0.22, softness: 0.78 },
  leyla:    { pitch: 1.34, formant: 1.18, intonation: 1.15, speed: 1.22, volume: 0.22, softness: 0.88 },
  hanci:    { pitch: 0.68, formant: 0.80, intonation: 0.85, speed: 1.14, volume: 0.26, softness: 0.62 },
  anlatici: { pitch: 0.92, formant: 0.96, intonation: 0.45, speed: 1.55, volume: 0.13, softness: 0.92 },
};

function babbleAl() {
  if (typeof window === 'undefined') return null;
  if (!babbleOrnek) {
    const ctx = sesAc();
    babbleOrnek = ctx ? createBabble({ context: ctx }) : createBabble();
  }
  return babbleOrnek;
}

export function miriltiDurdur() {
  try { babbleOrnek?.stop(); } catch {}
}

let sonVokalMs = 0;
const KARAKTER_VOKAL = {
  dervis:  { id: 'vocal_male_deep', vol: 0.24, rate: 0.92 },
  hanci:   { id: 'vocal_male_deep', vol: 0.24, rate: 0.96 },
  kenan:   { id: 'vocal_male_deep', vol: 0.22, rate: 1.04 },
  selim:   { id: 'vocal_male_std',  vol: 0.22, rate: 1.02 },
  yusuf:   { id: 'vocal_male_std',  vol: 0.22, rate: 1.18 },
  zubeyde: { id: 'vocal_female_old', vol: 0.24, rate: 0.94 },
  leyla:   { id: 'vocal_female_soft', vol: 0.22, rate: 0.98 },
  bekir:   { id: 'vocal_giggle',    vol: 0.20, rate: 1.02 },
};

// V4 Paket C: CC0 organik vokal öncelikli (paket hazırsa asla robotik babble'a düşmez)
export function miriltiKonus(karakter = 'anlatici', metin = '', acik = true, bozuk = false) {
  if (!acik || document.hidden || !metin) return;
  const simdi = performance.now ? performance.now() : Date.now();
  if (paketHazir) {
    if (simdi - sonVokalMs < 900) return;
    const prof = bozuk
      ? { id: 'vocal_mimic_whisper', vol: 0.28, rate: 0.90 }
      : KARAKTER_VOKAL[karakter];
    if (prof) {
      const pitchSapma = 0.95 + Math.random() * 0.10;
      if (paketSesCal(prof.id, { vol: prof.vol, rate: Number((prof.rate * pitchSapma).toFixed(2)) })) {
        sonVokalMs = simdi;
      }
    }
    return;
  }
  const b = babbleAl();
  if (!b) return;
  const temel = BABBLE_PROFILLERI[karakter] || BABBLE_PROFILLERI.anlatici;
  const temiz = String(metin)
    .replace(/~~[^~]+~~/g, '')
    .replace(/[""«»]/g, '')
    .trim()
    .slice(0, 140);
  if (!temiz) return;
  try {
    b.stop();
    b.speak(temiz, {
      ...temel,
      formant: bozuk ? Number((temel.formant * 0.88).toFixed(2)) : temel.formant,
      intonation: bozuk ? 0.12 : temel.intonation,
    });
  } catch {}
}

const SES_PROFILLERI = {
  selim:    { f: 245, q: 4.2, type: 'triangle', vol: 0.024, span: 46 },
  zubeyde:  { f: 162, q: 5.5, type: 'sine',     vol: 0.026, span: 5  },
  dervis:   { f: 132, q: 3.8, type: 'sine',     vol: 0.024, span: 14 },
  bekir:    { f: 112, q: 2.8, type: 'sawtooth', vol: 0.018, span: 22 },
  kenan:    { f: 218, q: 3.6, type: 'triangle', vol: 0.022, span: 38 },
  yusuf:    { f: 305, q: 4.5, type: 'triangle', vol: 0.022, span: 32 },
  leyla:    { f: 278, q: 5.0, type: 'sine',     vol: 0.022, span: 24 },
  hanci:    { f: 126, q: 3.4, type: 'triangle', vol: 0.022, span: 18 },
  anlatici: { f: 188, q: 2.2, type: 'sine',     vol: 0.012, span: 16 },
};

const azHareket = () => document.documentElement.classList.contains('az-hareket')
  || matchMedia('(prefers-reduced-motion: reduce)').matches;

function sesAc() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ortamCtx || ortamCtx.state === 'closed') {
    ortamCtx = new AC();
    masterFiltre = null;
    onbellekGurultu = null;
    babbleOrnek = null;
    try {
      const L = ortamCtx.listener;
      if (L?.positionX) {
        L.positionX.value = 0; L.positionY.value = 0; L.positionZ.value = 0;
        L.forwardX.value = 0; L.forwardY.value = 0; L.forwardZ.value = -1;
        L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0;
      }
    } catch {}
  }
  if (ortamCtx.state === 'suspended') ortamCtx.resume().catch(() => {});
  return ortamCtx;
}

// Dinamik klostrofobi/boğulma veriyolu: ortam + gerilim sesleri bu low-pass üzerinden çıkar.
function masterCikisAl(ctx) {
  if (!ctx) return null;
  if (!masterFiltre || masterFiltre.context !== ctx) {
    masterFiltre = ctx.createBiquadFilter();
    masterFiltre.type = 'lowpass';
    masterFiltre.frequency.value = 18000;
    masterFiltre.Q.value = 0.7;
    masterFiltre.connect(ctx.destination);
  }
  return masterFiltre;
}

// Metanet düşüşü veya kapı deliğinden uzun bakışta ortamı dinamik olarak boğar (0.0 -> 1.0).
export function klostrofobiAyarla(seviye = 0, acik = true) {
  klostrofobiSeviye = acik && !document.hidden ? Math.max(0, Math.min(1, Number(seviye) || 0)) : 0;
  if (ortamKayit) {
    const baz = (ortamTur === 'mesale' || ortamTur === 'safak') ? 0.22 : 0.18;
    try { ortamKayit.volume = Math.max(0.04, baz * (1 - klostrofobiSeviye * 0.65)); } catch {}
  }
  if (darkAmbientKayit) {
    try { darkAmbientKayit.volume = Math.max(0.03, 0.16 * (1 - klostrofobiSeviye * 0.45)); } catch {}
  }
  if (!ortamCtx || !masterFiltre) return;
  try {
    const t = ortamCtx.currentTime;
    // 0 -> 18000Hz (açık), 1 -> 380Hz (boğuk tünel/kulak çınlaması hissi)
    const hedefFreq = 380 + Math.pow(1 - klostrofobiSeviye, 2.4) * 17620;
    const hedefQ = 0.7 + klostrofobiSeviye * 1.9;
    masterFiltre.frequency.setTargetAtTime(hedefFreq, t, 0.32);
    masterFiltre.Q.setTargetAtTime(hedefQ, t, 0.32);
  } catch {}
}

function kahveGurultuTamponu(ctx, saniye = 4) {
  if (saniye === 4 && onbellekGurultu && onbellekGurultu.sampleRate === ctx.sampleRate) {
    return onbellekGurultu;
  }
  const uzunluk = Math.floor(ctx.sampleRate * saniye);
  const buf = ctx.createBuffer(1, uzunluk, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let son = 0;
  for (let i = 0; i < uzunluk; i++) {
    const beyaz = Math.random() * 2 - 1;
    son = (son + 0.024 * beyaz) / 1.024;
    data[i] = son * 3.1;
  }
  if (saniye === 4) onbellekGurultu = buf;
  return buf;
}

export function ortamDurdur() {
  clearTimeout(citirtiZaman);
  citirtiZaman = 0;
  clearTimeout(mikroSesZaman);
  mikroSesZaman = 0;
  clearTimeout(sessizlikZaman);
  sessizlikZaman = 0;
  clearTimeout(gerilimDurdurZaman);
  gerilimDurdurZaman = 0;
  miriltiDurdur();
  if (ortamKayit) {
    try { ortamKayit.pause(); ortamKayit.currentTime = 0; } catch {}
    ortamKayit = null;
  }
  if (darkAmbientKayit) {
    try { darkAmbientKayit.pause(); darkAmbientKayit.currentTime = 0; } catch {}
    darkAmbientKayit = null;
  }
  if (gerilimDugum) {
    const { gain, o1, o2, o3, lfo } = gerilimDugum;
    try {
      const t = ortamCtx?.currentTime || 0;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setTargetAtTime(0.0001, t, 0.14);
      setTimeout(() => {
        try { o1.stop(); o2.stop(); o3.stop(); lfo.stop(); } catch {}
      }, 450);
    } catch {}
    gerilimDugum = null;
  }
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

// Korku / yalan anında ortam sesini kısa süre tamamen keser (diegetic silence)
export function ortamSessizlik(ms = 1200) {
  clearTimeout(sessizlikZaman);
  sessizlikZaman = 0;
  if (ortamKayit || darkAmbientKayit) {
    try {
      if (ortamKayit) ortamKayit.volume = 0.001;
      if (darkAmbientKayit) darkAmbientKayit.volume = 0.001;
      sessizlikZaman = setTimeout(() => {
        sessizlikZaman = 0;
        if (ortamKayit) {
          const baz = (ortamTur === 'mesale' || ortamTur === 'safak') ? 0.22 : 0.18;
          try { ortamKayit.volume = Math.max(0.04, baz * (1 - klostrofobiSeviye * 0.65)); } catch {}
        }
        if (darkAmbientKayit) {
          try { darkAmbientKayit.volume = Math.max(0.03, 0.16 * (1 - klostrofobiSeviye * 0.45)); } catch {}
        }
      }, ms);
    } catch {}
  }
  if (!ortamDugum || !ortamCtx) return;
  try {
    const t = ortamCtx.currentTime;
    const g = ortamDugum.gain.gain;
    const hedefGain = ortamTur === 'yagmur' ? 0.038 : 0.046;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(0.0001, t, 0.04);
    g.setTargetAtTime(hedefGain, t + ms / 1000, 0.35);
  } catch {}
}

// Slay the Princess / Disco Elysium: sol (-0.55) veya sağ (+0.55) kulaktan iç ses tınısı
export function icSesStereoTon(pan = 0, acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(pan < 0 ? 196 : pan > 0 ? 164 : 220, t);
    o.frequency.exponentialRampToValueAtTime(pan < 0 ? 146 : 123, t + 0.34);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.036, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      o.connect(g).connect(p).connect(ctx.destination);
    } else {
      o.connect(g).connect(ctx.destination);
    }
    o.start(t);
    o.stop(t + 0.38);
  } catch {}
}

// Pentiment / Undertale / babble usulü prosedürel karakter ses mırıltısı (sıfır bağımlılık)
export function konusmaSesCal(karakter = 'anlatici', ch = '', acik = true, bozuk = false) {
  if (!acik || document.hidden) return;
  if (!ch || /[\s"'(),;:\-]/.test(ch)) return;
  const simdi = performance.now ? performance.now() : Date.now();
  if (simdi - sonMıriltiMs < 62) return;
  sonMıriltiMs = simdi;

  const ctx = sesAc();
  if (!ctx) return;
  const pr = SES_PROFILLERI[karakter] || SES_PROFILLERI.anlatici;
  try {
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    const kod = ch.charCodeAt(0);
    let temel = pr.f + (((kod * 17) % 11) - 5) * (pr.span / 10);
    if (bozuk) temel *= (kod % 2 === 0 ? 0.62 : 1.19);
    const soru = ch === '?';
    const durak = ch === '.' || ch === '…';

    o.type = bozuk ? 'sawtooth' : pr.type;
    o.frequency.setValueAtTime(temel, t);
    o.frequency.exponentialRampToValueAtTime(
      Math.max(55, temel * (soru ? 1.18 : durak ? 0.86 : 0.96)),
      t + 0.052
    );

    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(temel * 2.4, t);
    flt.Q.setValueAtTime(pr.q, t);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(pr.vol, t + 0.009);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.058);

    o.connect(flt).connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.062);
  } catch {}
}

// 3 Katmanlı Etkileşimli Korku Gerilim Drone'u (Vertical Remixing: 0.0 -> 1.0)
export function gerilimAyarla(seviye = 0, acik = true) {
  const s = acik && !document.hidden ? Math.max(0, Math.min(1, Number(seviye) || 0)) : 0;
  clearTimeout(gerilimDurdurZaman);
  gerilimDurdurZaman = 0;
  if (s <= 0.05) {
    if (gerilimDugum && ortamCtx) {
      const t = ortamCtx.currentTime;
      const duracak = gerilimDugum;
      try {
        duracak.subGain.gain.setTargetAtTime(0.0001, t, 0.35);
        duracak.droneGain.gain.setTargetAtTime(0.0001, t, 0.35);
      } catch {}
      gerilimDurdurZaman = setTimeout(() => {
        gerilimDurdurZaman = 0;
        if (gerilimDugum === duracak) {
          try { duracak.o1.stop(); duracak.o2.stop(); duracak.o3.stop(); duracak.lfo.stop(); } catch {}
          gerilimDugum = null;
        }
      }, 1400);
    }
    return;
  }
  const ctx = sesAc();
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    if (!gerilimDugum) {
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1, t);
      gain.connect(masterCikisAl(ctx));

      // Katman 2: Çift detune sub-bass nabız (46Hz + 47.6Hz)
      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.0001, t);
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o1.type = 'sine'; o1.frequency.value = 46;
      o2.type = 'sine'; o2.frequency.value = 47.6;
      o1.connect(subGain); o2.connect(subGain);
      subGain.connect(gain);

      // Katman 3: Yavaş LFO'lu karanlık yaylı/metalik drone
      const droneGain = ctx.createGain();
      droneGain.gain.setValueAtTime(0.0001, t);
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass'; flt.frequency.value = 260; flt.Q.value = 3.2;
      const o3 = ctx.createOscillator();
      o3.type = 'sawtooth'; o3.frequency.value = 138.6;
      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      lfo.frequency.value = 0.14; lfoG.gain.value = 75;
      lfo.connect(lfoG).connect(flt.frequency);
      o3.connect(flt).connect(droneGain).connect(gain);

      o1.start(t); o2.start(t); o3.start(t); lfo.start(t);
      gerilimDugum = { gain, subGain, droneGain, o1, o2, o3, lfo };
    }
    const subHedef = s >= 0.3 ? Math.min(0.048, (s - 0.2) * 0.06) : 0.0001;
    const droneHedef = s >= 0.65 ? Math.min(0.022, (s - 0.6) * 0.055) : 0.0001;
    gerilimDugum.subGain.gain.setTargetAtTime(subHedef, t, 0.45);
    gerilimDugum.droneGain.gain.setTargetAtTime(droneHedef, t, 0.6);
  } catch {}
}

// Gerçek CC0 organik ses paketi yardımcıları (Cache API önbellekli + WebAudio fallback)
function paketUrlAl(id) {
  return new URL(`../audio/paket/${id}.ogg`, import.meta.url).href;
}

const dspBagliElemanlar = new WeakSet();
function audioDspBagla(a) {
  if (!a || dspBagliElemanlar.has(a)) return;
  const ctx = sesAc();
  if (!ctx || typeof ctx.createMediaElementSource !== 'function') return;
  try {
    const src = ctx.createMediaElementSource(a);
    src.connect(masterCikisAl(ctx));
    dspBagliElemanlar.add(a);
  } catch {}
}

function paketSesCal(id, { vol = 0.34, rate = 1 } = {}) {
  if (!paketHazir || typeof Audio === 'undefined' || document.hidden) return false;
  try {
    let a = paketSesHavuz.get(id);
    if (!a) {
      a = new Audio(paketUrlAl(id));
      a.crossOrigin = 'anonymous';
      paketSesHavuz.set(id, a);
    }
    audioDspBagla(a);
    a.pause();
    a.currentTime = 0;
    a.volume = Math.max(0.02, Math.min(0.85, vol));
    a.playbackRate = Math.max(0.5, Math.min(1.6, rate));
    const p = a.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
    return true;
  } catch {
    return false;
  }
}

export function sesPaketiHazirMi() {
  return paketHazir;
}

export function geceDarkAmbientAyarla(geceNo = 1, acik = true) {
  const g = Number(geceNo) === 3 ? 3 : Number(geceNo) === 2 ? 2 : 1;
  darkAmbientGece = g;
  if (!acik || document.hidden || !paketHazir || typeof Audio === 'undefined') {
    if (darkAmbientKayit) {
      try { darkAmbientKayit.pause(); } catch {}
      darkAmbientKayit = null;
    }
    return;
  }
  const hedefUrl = paketUrlAl(`dark_ambient_${g}`);
  if (darkAmbientKayit && darkAmbientKayit.src === hedefUrl && !darkAmbientKayit.paused) return;
  if (darkAmbientKayit) {
    try { darkAmbientKayit.pause(); darkAmbientKayit.currentTime = 0; } catch {}
    darkAmbientKayit = null;
  }
  try {
    const a = new Audio(hedefUrl);
    a.crossOrigin = 'anonymous';
    a.loop = true;
    a.volume = Math.max(0.03, 0.16 * (1 - klostrofobiSeviye * 0.45));
    audioDspBagla(a);
    const p = a.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
    darkAmbientKayit = a;
  } catch {}
}

export async function sesPaketiYukle({ onIlerleme } = {}) {
  if (paketHazir) {
    onIlerleme?.({ yuzde: 100, indirilenBayt: 1, toplamBayt: 1, hazir: true, onbellekten: true });
    return true;
  }
  if (paketYukleniyor) return paketYukleniyor;
  paketYukleniyor = (async () => {
    try {
      const manifestUrl = new URL('../audio/paket/manifest.json', import.meta.url).href;
      const mRes = await fetch(manifestUrl);
      if (!mRes.ok) return false;
      const manifest = await mRes.json();
      const dosyalar = Array.isArray(manifest?.dosyalar) ? manifest.dosyalar : [];
      if (!dosyalar.length) return false;
      const toplamBayt = Number(manifest.toplamBayt) || dosyalar.reduce((t, d) => t + (d.bayt || 0), 0) || 1;
      let indirilenBayt = 0;
      let onbellekSayisi = 0;
      const cache = (typeof caches !== 'undefined') ? await caches.open(SES_PAKET_CACHE).catch(() => null) : null;

      for (const d of dosyalar) {
        const url = paketUrlAl(d.id);
        const mevcut = cache ? await cache.match(url).catch(() => null) : null;
        if (mevcut) {
          onbellekSayisi += 1;
        } else {
          const resp = await fetch(url);
          if (resp.ok && cache) {
            await cache.put(url, resp.clone()).catch(() => {});
          }
        }
        indirilenBayt += (d.bayt || 0);
        onIlerleme?.({
          yuzde: Math.min(99, Math.round((indirilenBayt / toplamBayt) * 100)),
          indirilenBayt,
          toplamBayt,
          hazir: false,
          onbellekten: onbellekSayisi === dosyalar.length,
        });
      }
      paketHazir = true;
      onIlerleme?.({
        yuzde: 100,
        indirilenBayt: toplamBayt,
        toplamBayt,
        hazir: true,
        onbellekten: onbellekSayisi === dosyalar.length,
      });
      if (ortamIstenen && !document.hidden) {
        ortamAyarla(true, ortamTur || 'mesale');
        if (darkAmbientGece) geceDarkAmbientAyarla(darkAmbientGece, true);
      }
      return true;
    } catch {
      return false;
    } finally {
      paketYukleniyor = null;
    }
  })();
  return paketYukleniyor;
}

// Darkwood esinli: metinden önce kulaktan tanınan karaktere özel kapı vurma / ıslık ritimleri
export function kapiRitmiCal(karakter = 'selim', taklitMi = false, acik = true) {
  if (!acik || document.hidden) return;
  if (paketHazir) {
    if (karakter === 'zubeyde') paketSesCal('door_handle_creak', { vol: 0.34, rate: 0.92 });
    else if (karakter === 'bekir' || karakter === 'kenan') paketSesCal('door_knock_heavy', { vol: 0.44, rate: 0.88 });
    else if (karakter === 'hanci') paketSesCal('door_knocker', { vol: 0.42, rate: 0.85 });
    else if (karakter !== 'yusuf' && karakter !== 'leyla') paketSesCal('door_knock_heavy', { vol: 0.34, rate: 1.06 });
  }
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.03;

  const vur = (dt, freq = 105, vol = 0.09, dur = 0.11) => {
    try {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, t0 + dt);
      o.frequency.exponentialRampToValueAtTime(36, t0 + dt + dur);
      g.gain.setValueAtTime(0.0001, t0 + dt);
      g.gain.linearRampToValueAtTime(vol, t0 + dt + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + dur + 0.02);
      o.connect(g).connect(masterCikisAl(ctx));
      o.start(t0 + dt);
      o.stop(t0 + dt + dur + 0.03);
    } catch {}
  };

  if (karakter === 'selim') {
    // 3 hızlı telaşlı yumruk (taklitçide aralık fazla mekanik/eşit)
    const aralik = taklitMi ? [0, 0.24, 0.48] : [0, 0.16, 0.34];
    aralik.forEach((d, i) => vur(d, 128 - i * 8, 0.08, 0.09));
  } else if (karakter === 'zubeyde') {
    // Tahtayı yavaşça tırmalayan 2 uzun çizik
    [0, 0.42].forEach((d) => {
      try {
        const src = ctx.createBufferSource();
        src.buffer = kahveGurultuTamponu(ctx, 0.35);
        const flt = ctx.createBiquadFilter();
        flt.type = 'bandpass';
        flt.frequency.setValueAtTime(920, t0 + d);
        flt.frequency.linearRampToValueAtTime(1480, t0 + d + 0.26);
        flt.Q.value = 5.5;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0 + d);
        g.gain.linearRampToValueAtTime(0.055, t0 + d + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.3);
        src.connect(flt).connect(g).connect(ctx.destination);
        src.start(t0 + d);
        src.stop(t0 + d + 0.32);
      } catch {}
    });
  } else if (karakter === 'dervis') {
    // 3 ağır tahta asa vuruşu
    [0, 0.34, 0.68].forEach((d) => vur(d, 152, 0.085, 0.08));
  } else if (karakter === 'bekir' || karakter === 'kenan') {
    // Menteşeyi sarsan ağır darbeler
    vur(0, karakter === 'kenan' ? 98 : 82, 0.13, 0.16);
    vur(karakter === 'kenan' ? 0.24 : 0.36, 74, 0.14, 0.2);
  } else if (karakter === 'yusuf' || karakter === 'leyla') {
    // 3 notalı ince ıslık / ninni (taklitçiyse 3. nota mekanik detune kayar!)
    const base = karakter === 'leyla' ? [523, 494, 587] : [784, 659, 880];
    const notalar = taklitMi ? [base[0], base[1], Math.round(base[1] * 0.96)] : base;
    notalar.forEach((f, i) => {
      try {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, t0 + i * 0.26);
        if (taklitMi && i === 2) o.frequency.linearRampToValueAtTime(f * 0.88, t0 + i * 0.26 + 0.24);
        g.gain.setValueAtTime(0.0001, t0 + i * 0.26);
        g.gain.linearRampToValueAtTime(0.03, t0 + i * 0.26 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.26 + 0.23);
        o.connect(g).connect(ctx.destination);
        o.start(t0 + i * 0.26);
        o.stop(t0 + i * 0.26 + 0.25);
      } catch {}
    });
  } else {
    // 2. Gece — Kayıp Hancı: ağır yavaş 2 vuruş + taklitçiyse soğuk yankı
    vur(0, 92, 0.11, 0.15);
    vur(0.45, 86, 0.11, 0.16);
    if (taklitMi) vur(0.58, 172, 0.04, 0.14);
  }
}

let sonSurguSesMs = 0;
// Demir sürgü sürüklenirken metal sürtünme / klik hissi
export function surguSesiCal(oran = 0, acik = true) {
  if (!acik || document.hidden) return;
  const simdi = performance.now ? performance.now() : Date.now();
  if (simdi - sonSurguSesMs < 160) return;
  sonSurguSesMs = simdi;
  if (paketSesCal('foley_bolt_slide', { vol: 0.30, rate: 0.88 + Math.abs(oran) * 0.25 })) return;
  const ctx = sesAc();
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 0.25);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = 540 + Math.abs(oran) * 380;
    flt.Q.value = 3.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.08, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    src.connect(flt).connect(g).connect(masterCikisAl(ctx));
    src.start(t);
    src.stop(t + 0.2);
  } catch {}
}

// Darkwood ani karartma sonrası kibrit çakma sesi (saf WebAudio)
export function kibritSesiCal(acik = true) {
  if (!acik || document.hidden) return;
  if (paketSesCal('foley_match_strike', { vol: 0.36, rate: 1 })) return;
  const ctx = sesAc();
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 0.35);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(1800, t);
    flt.frequency.exponentialRampToValueAtTime(420, t + 0.28);
    flt.Q.value = 2.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.11, t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t);
    src.stop(t + 0.32);
  } catch {}
}

export function ortamAyarla(acik, tur = 'mesale') {
  ortamIstenen = Boolean(acik);
  ortamTur = tur || 'mesale';
  if (!ortamIstenen || document.hidden) {
    ortamDurdur();
    return;
  }
  ortamDurdur();
  // Gerçek CC0 saha kaydı katmanı (paket hazırsa 60 sn organik kayıt, değilse hafif fallback)
  if (typeof Audio !== 'undefined') {
    try {
      const dosya = paketHazir
        ? ((ortamTur === 'mesale' || ortamTur === 'safak') ? '../audio/paket/hearth_fire_deep.ogg' : '../audio/paket/blizzard_howl.ogg')
        : ((ortamTur === 'mesale' || ortamTur === 'safak') ? '../audio/ambient_fire.ogg' : '../audio/ambient_wind.ogg');
      const a = new Audio(new URL(dosya, import.meta.url).href);
      a.loop = true;
      a.volume = (ortamTur === 'mesale' || ortamTur === 'safak') ? 0.22 : 0.18;
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      ortamKayit = a;
    } catch {}
  }
  if (paketHazir && darkAmbientGece) {
    geceDarkAmbientAyarla(darkAmbientGece, true);
  }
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

    src.connect(filtre).connect(gain).connect(masterCikisAl(ctx));
    src.start(t);
    lfo.start(t);
    ortamDugum = { src, lfo, gain };
    klostrofobiAyarla(klostrofobiSeviye, true);

    // Sessizlik mimarisi: 15–32 sn aralıkla uzaktan rastgele tahta gıcırtısı / cam tıklaması (stereo panlı)
    const mikroSesCal = () => {
      if (!ortamDugum || !ortamCtx) return;
      if (!document.hidden && ortamCtx.state === 'running') {
        try {
          const ct = ortamCtx.currentTime;
          const panYon = (Math.random() < 0.5 ? -1 : 1) * (0.45 + Math.random() * 0.45);
          const cikis = typeof ortamCtx.createStereoPanner === 'function'
            ? (() => { const p = ortamCtx.createStereoPanner(); p.pan.value = panYon; p.connect(masterCikisAl(ortamCtx)); return p; })()
            : masterCikisAl(ortamCtx);
          if (Math.random() < 0.55) {
            // Uzak döşeme tahtası gıcırtısı
            const o = ortamCtx.createOscillator();
            const f = ortamCtx.createBiquadFilter();
            const g = ortamCtx.createGain();
            o.type = 'sawtooth';
            o.frequency.setValueAtTime(78 + Math.random() * 34, ct);
            o.frequency.linearRampToValueAtTime(62 + Math.random() * 18, ct + 0.42);
            f.type = 'bandpass'; f.frequency.value = 340; f.Q.value = 5.5;
            g.gain.setValueAtTime(0.0001, ct);
            g.gain.linearRampToValueAtTime(0.012, ct + 0.14);
            g.gain.exponentialRampToValueAtTime(0.0001, ct + 0.46);
            o.connect(f).connect(g).connect(cikis);
            o.start(ct); o.stop(ct + 0.48);
          } else {
            // Uzak pencere / ahşap tıklaması
            const o = ortamCtx.createOscillator();
            const g = ortamCtx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(420 + Math.random() * 280, ct);
            o.frequency.exponentialRampToValueAtTime(110, ct + 0.045);
            g.gain.setValueAtTime(0.0001, ct);
            g.gain.linearRampToValueAtTime(0.016, ct + 0.005);
            g.gain.exponentialRampToValueAtTime(0.0001, ct + 0.055);
            o.connect(g).connect(cikis);
            o.start(ct); o.stop(ct + 0.06);
          }
        } catch {}
      }
      mikroSesZaman = setTimeout(mikroSesCal, 15000 + Math.random() * 17000);
    };
    mikroSesZaman = setTimeout(mikroSesCal, 12000 + Math.random() * 10000);

    // Ocak çıtırtısı (yalnızca mesale/kar sahnelerinde)
    if (ortamTur === 'mesale' || ortamTur === 'kar') {
      const citir = () => {
        if (!ortamDugum || !ortamCtx) return;
        if (!document.hidden && ortamCtx.state === 'running') {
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
        }
        citirtiZaman = setTimeout(citir, 650 + Math.random() * 2200);
      };
      citirtiZaman = setTimeout(citir, 900);
    }
  } catch {}
}

const KENNEY_FOLEY = {
  secim: 'assets/audio/book_flip_2.ogg',
  darbe: 'assets/audio/book_close.ogg',
  kapiAc: 'assets/audio/door_open_1.ogg',
  kapiKapat: 'assets/audio/door_close_1.ogg',
  gicirti: 'assets/audio/creak_1.ogg',
};

const foleyHavuz = new Map();
export function foleyCal(tip, acik = true, kok = '../../') {
  if (!acik || document.hidden) return;
  const ogg = KENNEY_FOLEY[tip];
  if (ogg && typeof Audio !== 'undefined') {
    try {
      const anahtar = kok + ogg;
      let a = foleyHavuz.get(anahtar);
      if (!a) {
        a = new Audio(anahtar);
        foleyHavuz.set(anahtar, a);
      }
      a.pause();
      a.currentTime = 0;
      a.volume = tip === 'secim' ? 0.36 : 0.48;
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return;
    } catch {}
  }
  const ctx = sesAc();
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(108, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.16);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.06, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + 0.19);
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

// Prosedürel korku sesleri: ağır kalp atışı, kapı arkası fısıltı ve kapı kırılma darbesi.
export function kalpAtisiCal(yogunluk = 0.7, acik = true) {
  if (!acik || document.hidden) return;
  if (paketHazir && paketSesCal(yogunluk >= 0.85 ? 'heartbeat_fast' : 'heartbeat_slow', { vol: Math.max(0.18, Math.min(0.46, 0.38 * yogunluk)) })) {
    return;
  }
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.02;
  const vol = Math.max(0.04, Math.min(0.16, 0.12 * yogunluk));
  [[0, 62, 34, 0.14], [0.22, 52, 28, 0.16]].forEach(([dt, f1, f2, dur]) => {
    try {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f1, t0 + dt);
      o.frequency.exponentialRampToValueAtTime(f2, t0 + dt + dur);
      g.gain.setValueAtTime(0.0001, t0 + dt);
      g.gain.linearRampToValueAtTime(vol, t0 + dt + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t0 + dt);
      o.stop(t0 + dt + dur + 0.02);
    } catch {}
  });
}

// Binaural 3D HRTF fısıltı: dinleyicinin ensesinde soldan sağa (veya sağdan sola) dönen çift katmanlı fısıltı.
export function fisiltiCal(acik = true, yon = 0) {
  if (!acik || document.hidden) return;
  const simdi = performance.now ? performance.now() : Date.now();
  if (simdi - sonFisiltiMs < 350) return;
  sonFisiltiMs = simdi;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.02;
  const basX = yon === 0 ? (Math.random() < 0.5 ? -1.45 : 1.45) : (yon < 0 ? -1.45 : 1.45);
  const bitX = -basX;
  try {
    let uzayDugum = ctx.destination;
    if (typeof ctx.createPanner === 'function') {
      const p = ctx.createPanner();
      p.panningModel = 'HRTF';
      p.distanceModel = 'inverse';
      p.refDistance = 1;
      p.maxDistance = 10;
      p.rolloffFactor = 1.2;
      if (p.positionX) {
        p.positionX.setValueAtTime(basX, t0);
        p.positionX.linearRampToValueAtTime(bitX, t0 + 1.32);
        p.positionY.setValueAtTime(0.08, t0);
        p.positionZ.setValueAtTime(-0.55, t0);
        p.positionZ.linearRampToValueAtTime(-0.95, t0 + 0.65);
        p.positionZ.linearRampToValueAtTime(-0.45, t0 + 1.32);
      } else if (typeof p.setPosition === 'function') {
        p.setPosition(basX, 0.08, -0.7);
      }
      p.connect(ctx.destination);
      uzayDugum = p;
    } else if (typeof ctx.createStereoPanner === 'function') {
      const sp = ctx.createStereoPanner();
      sp.pan.setValueAtTime(Math.sign(basX) * 0.85, t0);
      sp.pan.linearRampToValueAtTime(Math.sign(bitX) * 0.85, t0 + 1.32);
      sp.connect(ctx.destination);
      uzayDugum = sp;
    }

    const tampon = kahveGurultuTamponu(ctx, 4);
    // Katman 1: boğaz fısıltısı
    const src = ctx.createBufferSource();
    src.buffer = tampon;
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(640, t0);
    flt.frequency.linearRampToValueAtTime(1480, t0 + 0.55);
    flt.frequency.linearRampToValueAtTime(510, t0 + 1.28);
    flt.Q.value = 6.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.068, t0 + 0.24);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.34);
    src.connect(flt).connect(g).connect(uzayDugum);
    src.start(t0);
    src.stop(t0 + 1.38);

    // Katman 2: tiz sibilant nefes ("şşş/hhh")
    const src2 = ctx.createBufferSource();
    src2.buffer = tampon;
    const flt2 = ctx.createBiquadFilter();
    flt2.type = 'bandpass';
    flt2.frequency.setValueAtTime(2150, t0);
    flt2.frequency.linearRampToValueAtTime(1650, t0 + 1.15);
    flt2.Q.value = 4.2;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, t0);
    g2.gain.linearRampToValueAtTime(0.026, t0 + 0.32);
    g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.22);
    src2.connect(flt2).connect(g2).connect(uzayDugum);
    src2.start(t0);
    src2.stop(t0 + 1.26);
  } catch {}
}

// Korku darbesi / maske düşüşü sonrası kısa, çok ince kulak çınlaması (tinnitus — 2.4 sn sönümlü)
export function kulakCinlamasiCal(yogunluk = 0.6, acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.02;
  try {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(3180, t0);
    o.frequency.linearRampToValueAtTime(2940, t0 + 2.3);
    const vol = Math.max(0.002, Math.min(0.009, 0.007 * yogunluk));
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.35);
    o.connect(g).connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + 2.4);
  } catch {}
}

let sonBuzMs = 0;
// Buzlu pencere kırağısı kazınırken ince kristal sürtünme sesi (rate-limited)
export function buzKazimaCal(acik = true) {
  if (!acik || document.hidden) return;
  const simdi = performance.now ? performance.now() : Date.now();
  if (simdi - sonBuzMs < 135) return;
  sonBuzMs = simdi;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.01;
  try {
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 4);
    const flt = ctx.createBiquadFilter();
    flt.type = 'highpass';
    flt.frequency.setValueAtTime(2400 + Math.random() * 900, t0);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.022, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.11);
    if (typeof ctx.createStereoPanner === 'function') {
      const pan = ctx.createStereoPanner();
      pan.pan.value = 0.72; // Pencere sağ kulakta
      src.connect(flt).connect(g).connect(pan).connect(ctx.destination);
    } else {
      src.connect(flt).connect(g).connect(ctx.destination);
    }
    src.start(t0, Math.random() * 2.5, 0.13);
  } catch {}
}

// Belge masasında kırmızı tebeşir çizgisi çekilirken kâğıt-tebeşir sürtünme sesi
export function tebesirSesiCal(acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.01;
  try {
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 4);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(1650, t0);
    flt.frequency.linearRampToValueAtTime(2350, t0 + 0.22);
    flt.Q.value = 3.6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.042, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t0, Math.random() * 2, 0.26);
  } catch {}
}

export function kapiKirilmaCal(acik = true) {
  if (!acik || document.hidden) return;
  if (paketSesCal('foley_door_break', { vol: 0.56, rate: 0.92 })) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.02;
  try {
    // Derin bas darbesi
    const o = ctx.createOscillator();
    const og = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(95, t0);
    o.frequency.exponentialRampToValueAtTime(24, t0 + 0.52);
    og.gain.setValueAtTime(0.0001, t0);
    og.gain.linearRampToValueAtTime(0.18, t0 + 0.012);
    og.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);
    o.connect(og).connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + 0.58);
    // Ahşap parçalanma çatırtısı
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 0.72);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(780, t0);
    flt.frequency.exponentialRampToValueAtTime(210, t0 + 0.65);
    flt.Q.value = 1.6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.16, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.7);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t0);
    src.stop(t0 + 0.72);
  } catch {}
}

// Eşik altına kaya tuzu serpilirken ince kristal hışırtısı
export function tuzSerpmeCal(acik = true) {
  if (!acik || document.hidden) return;
  if (paketSesCal('foley_salt_pour', { vol: 0.34, rate: 1.05 })) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.01;
  try {
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 4);
    const flt = ctx.createBiquadFilter();
    flt.type = 'highpass';
    flt.frequency.setValueAtTime(3200, t0);
    flt.frequency.linearRampToValueAtTime(4800, t0 + 0.34);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.055, t0 + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.38);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t0, Math.random() * 2, 0.4);
  } catch {}
}

// Kırık ayna: normalde ince cam tınlaması, taklitçide keskin sır çatlaması
export function aynaCatlamaCal(catladiMi = false, acik = true) {
  if (!acik || document.hidden) return;
  if (catladiMi && paketSesCal('foley_glass_crack', { vol: 0.42, rate: 1 })) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.01;
  try {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = catladiMi ? 'triangle' : 'sine';
    o.frequency.setValueAtTime(catladiMi ? 2480 : 1760, t0);
    o.frequency.exponentialRampToValueAtTime(catladiMi ? 4120 : 1480, t0 + (catladiMi ? 0.14 : 0.28));
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(catladiMi ? 0.065 : 0.028, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + (catladiMi ? 0.24 : 0.32));
    o.connect(g).connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + 0.34);

    if (catladiMi) {
      const src = ctx.createBufferSource();
      src.buffer = kahveGurultuTamponu(ctx, 4);
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(3600, t0 + 0.06);
      flt.Q.value = 4.2;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t0 + 0.05);
      ng.gain.linearRampToValueAtTime(0.09, t0 + 0.065);
      ng.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
      src.connect(flt).connect(ng).connect(ctx.destination);
      src.start(t0 + 0.05, Math.random() * 2, 0.2);
    }
  } catch {}
}

// Kandil yağı döküldüğünde sıcak alevin gürleme sesi
export function kandilParlamaCal(acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.01;
  try {
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 4);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(280, t0);
    flt.frequency.exponentialRampToValueAtTime(640, t0 + 0.22);
    flt.frequency.exponentialRampToValueAtTime(220, t0 + 0.55);
    flt.Q.value = 1.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.085, t0 + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.58);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t0, Math.random() * 2, 0.6);
  } catch {}
}

let sonKibritSurtMs = 0;
// Kibrit çöpü şeritte sürüklenirken ince sürtünme hışırtısı
export function kibritSurtmeCal(ilerleme = 0.5, acik = true) {
  if (!acik || document.hidden) return;
  const simdi = performance.now ? performance.now() : Date.now();
  if (simdi - sonKibritSurtMs < 95) return;
  sonKibritSurtMs = simdi;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.01;
  try {
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 4);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(1400 + ilerleme * 1600, t0);
    flt.Q.value = 2.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.032, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.085);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t0, Math.random() * 2, 0.1);
  } catch {}
}

// Analog kaset kesintisi (tape splice) + 60Hz düşük uğultu
export function analogStatikCal(sureMs = 240, acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.01;
  const sn = Math.max(0.12, Math.min(0.65, sureMs / 1000));
  try {
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 4);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(1950, t0);
    flt.Q.value = 1.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.055, t0 + 0.015);
    g.gain.setValueAtTime(0.048, t0 + sn * 0.72);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + sn);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t0, Math.random() * 2.2, sn + 0.02);

    const hum = ctx.createOscillator();
    const hg = ctx.createGain();
    hum.type = 'sawtooth';
    hum.frequency.setValueAtTime(58, t0);
    hg.gain.setValueAtTime(0.0001, t0);
    hg.gain.linearRampToValueAtTime(0.022, t0 + 0.02);
    hg.gain.exponentialRampToValueAtTime(0.0001, t0 + sn);
    hum.connect(hg).connect(ctx.destination);
    hum.start(t0);
    hum.stop(t0 + sn + 0.02);
  } catch {}
}

// Kaset durma / bant takılma pitch düşüşü (analog korku vurgu sesi)
export function bantTakilmaCal(acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.01;
  try {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(340, t0);
    o.frequency.exponentialRampToValueAtTime(74, t0 + 0.28);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.036, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.30);
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(1100, t0);
    flt.frequency.exponentialRampToValueAtTime(220, t0 + 0.28);
    o.connect(flt).connect(g).connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + 0.32);
  } catch {}
}

// Uzak resmi uyarı / arşiv yayını çift tonlu soğuk sinyal (çok kısık)
export function yanlisFrekansCal(acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.02;
  try {
    for (const freq of [853, 960]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.014, t0 + 0.03);
      g.gain.setValueAtTime(0.012, t0 + 0.32);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.44);
      o.connect(g).connect(ctx.destination);
      o.start(t0);
      o.stop(t0 + 0.46);
    }
  } catch {}
}

// İfşa / maske düşüşünden 460 ms sonra arkadan gelen boğuk, alçak tonlu ters-nefes yankısı
export function gecikmeliYankiCal(acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.46;
  try {
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 4);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(520, t0);
    flt.frequency.exponentialRampToValueAtTime(165, t0 + 0.65);
    flt.Q.value = 3.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.048, t0 + 0.34);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.72);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t0, Math.random() * 2, 0.75);
  } catch {}
}

// Konuşma öncesi donuk bakış gecikmesinde (580 ms) odaya çöken klinik basınç / sessizlik vakumu
export function donukSessizlikVurgusuCal(acik = true) {
  if (!acik || document.hidden) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime;
  try {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(174, t0);
    osc.frequency.exponentialRampToValueAtTime(162, t0 + 0.58);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.011, t0 + 0.08);
    g.gain.setValueAtTime(0.010, t0 + 0.44);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.60);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.62);
  } catch {}
}

// Lovecraftian derin deniz / dağın altındaki monolit borusu (R'lyeh kozmik titreşimi)
export function kozmikUcurumCal(acik = true) {
  if (!acik || document.hidden) return;
  paketSesCal('ritual_abyss', { vol: 0.42, rate: 0.96 });
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime;
  try {
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(165, t0);
    flt.frequency.exponentialRampToValueAtTime(92, t0 + 2.4);
    flt.Q.value = 4.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.055, t0 + 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.6);
    flt.connect(g).connect(ctx.destination);
    for (const frek of [54.5, 57.2, 81.8]) {
      const o = ctx.createOscillator();
      o.type = frek > 70 ? 'sine' : 'sawtooth';
      o.frequency.setValueAtTime(frek, t0);
      o.frequency.linearRampToValueAtTime(frek * 0.92, t0 + 2.5);
      o.connect(flt);
      o.start(t0);
      o.stop(t0 + 2.65);
    }
  } catch {}
}

// 1. Kaynar Bakır Tas sesi: sıcak sıvı tıslaması + rezonant bakır tınlaması
export function bakirTasCal(acik = true) {
  if (!acik || document.hidden) return;
  paketSesCal('ritual_copper_boil', { vol: 0.36 });
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime;
  try {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, t0);
    osc.frequency.exponentialRampToValueAtTime(590, t0 + 0.45);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.032, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.58);
    // Buhar tıslaması
    const src = ctx.createBufferSource();
    src.buffer = kahveGurultuTamponu(ctx, 2);
    const flt = ctx.createBiquadFilter();
    flt.type = 'highpass';
    flt.frequency.value = 2600;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, t0);
    g2.gain.linearRampToValueAtTime(0.025, t0 + 0.08);
    g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.65);
    src.connect(flt).connect(g2).connect(ctx.destination);
    src.start(t0, 0.2, 0.7);
  } catch {}
}

// 2. Kurmalı 1890'lar Pirinç Cep Saati: keskin tık-tak (son vuruş hafif tökezler)
export function cepSaatiCal(acik = true) {
  if (!acik || document.hidden) return;
  if (paketSesCal('ritual_pocket_watch', { vol: 0.38 })) return;
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime;
  try {
    const zamanlar = [0, 0.24, 0.48, 0.72, 1.04];
    zamanlar.forEach((dt, idx) => {
      const src = ctx.createBufferSource();
      src.buffer = kahveGurultuTamponu(ctx, 0.08);
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = idx % 2 === 0 ? 2400 : 1850;
      flt.Q.value = 8;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0 + dt);
      g.gain.linearRampToValueAtTime(0.11, t0 + dt + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 0.028);
      src.connect(flt).connect(g).connect(masterCikisAl(ctx));
      src.start(t0 + dt);
      src.stop(t0 + dt + 0.035);
    });
  } catch {}
}

// 3. Yarım Ağıt & İki Oktavlı Yankı: 0.38 sn gecikmeyle alttan gelen tekinsiz çift-ses yankısı
export function yankiSesCal(acik = true) {
  if (!acik || document.hidden) return;
  paketSesCal('ritual_eerie_whisper', { vol: 0.38 });
  const ctx = sesAc();
  if (!ctx) return;
  const t0 = ctx.currentTime;
  try {
    for (const [dt, frek, vol] of [[0, 220, 0.024], [0.38, 220, 0.018], [0.40, 110, 0.026]]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(frek, t0 + dt);
      o.frequency.exponentialRampToValueAtTime(frek * 0.94, t0 + dt + 0.65);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0 + dt);
      g.gain.linearRampToValueAtTime(vol, t0 + dt + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 0.72);
      o.connect(g).connect(ctx.destination);
      o.start(t0 + dt);
      o.stop(t0 + dt + 0.76);
    }
  } catch {}
}
