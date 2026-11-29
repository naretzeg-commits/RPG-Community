// Ambiyans mikseri: ortam sesleri tarayıcıda Web Audio ile sıfırdan üretilir. Ses dosyası, telif ya da internet gerekmez.

export const KATMANLAR = [
  { id: 'yagmur', ad: 'Yağmur', kisa: 'Sürekli yağış', ust: 0.5 },
  { id: 'ruzgar', ad: 'Rüzgâr', kisa: 'Dalgalanan esinti', ust: 0.6 },
  { id: 'ates', ad: 'Ateş', kisa: 'Çıtırdayan ocak', ust: 0.7 },
  { id: 'han', ad: 'Han uğultusu', kisa: 'Uzaktan konuşmalar', ust: 0.6 },
  { id: 'dere', ad: 'Dere', kisa: 'Akan su', ust: 0.45 },
  { id: 'gok', ad: 'Gök gürültüsü', kisa: 'Aralıklı gümbürtü', ust: 0.9 },
];

// Hazır ortamlar: katman kimliği -> 0..1 seviye
export const HAZIR = [
  { ad: 'Han gecesi', katmanlar: { han: 0.6, ates: 0.45, ruzgar: 0.12 } },
  { ad: 'Fırtınalı yol', katmanlar: { yagmur: 0.7, ruzgar: 0.6, gok: 0.5 } },
  { ad: 'Orman kıyısı', katmanlar: { dere: 0.5, ruzgar: 0.25 } },
  { ad: 'Kamp ateşi', katmanlar: { ates: 0.65, ruzgar: 0.2 } },
  { ad: 'Yağmurlu han', katmanlar: { yagmur: 0.4, han: 0.45, ates: 0.35 } },
  { ad: 'Sessiz', katmanlar: {} },
];

// 0..1 kaydırıcı değerini algıya uygun kazanca çevirir (kare, katmanın üst sınırıyla ölçeklenir)
export const kazanc = (deger, ust = 1) => Math.max(0, Math.min(1, Number(deger) || 0)) ** 2 * ust;

// Rastgele aralık (saniye): rng() [0,1) döndürür
export const aralik = (en, fazla, rng = Math.random) => en + rng() * (fazla - en);

// Gürültü arabelleği üretir: beyaz, pembe (Paul Kellet) ya da kahverengi
export function gurultuDoldur(veri, tur, rng = Math.random) {
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, son = 0;
  for (let i = 0; i < veri.length; i++) {
    const w = rng() * 2 - 1;
    if (tur === 'beyaz') veri[i] = w * 0.5;
    else if (tur === 'pembe') {
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
      veri[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
    } else { son = (son + 0.02 * w) / 1.02; veri[i] = son * 3.5; } // kahverengi
  }
  return veri;
}

// Tarayıcıda çalışan motor
export class Ambiyans {
  constructor() { this.ctx = null; this.katman = new Map(); this.master = null; this.zamanlayici = []; }

  baslat() {
    if (this.ctx) { this.ctx.resume?.(); return; }
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) throw new Error('Bu tarayıcı Web Audio desteklemiyor');
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.8;
    this.master.connect(this.ctx.destination);
    this.tampon = {};
    for (const tur of ['beyaz', 'pembe', 'kahverengi']) {
      const b = this.ctx.createBuffer(1, this.ctx.sampleRate * 4, this.ctx.sampleRate);
      gurultuDoldur(b.getChannelData(0), tur);
      this.tampon[tur] = b;
    }
    for (const k of KATMANLAR) this.katman.set(k.id, this._kur(k));
  }

  _kaynak(tur) { const s = this.ctx.createBufferSource(); s.buffer = this.tampon[tur]; s.loop = true; s.start(0, Math.random() * 3); return s; }
  _filtre(tip, frekans, q = 0.7) { const f = this.ctx.createBiquadFilter(); f.type = tip; f.frequency.value = frekans; f.Q.value = q; return f; }
  _lfo(hedef, hiz, derinlik) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.frequency.value = hiz; g.gain.value = derinlik;
    o.connect(g); g.connect(hedef); o.start();
  }

  _kur(k) {
    const c = this.ctx, cikis = c.createGain();
    cikis.gain.value = 0;
    cikis.connect(this.master);
    if (k.id === 'yagmur') {
      const s = this._kaynak('beyaz'), f = this._filtre('highpass', 1400), g = c.createGain(); g.gain.value = 0.6;
      s.connect(f); f.connect(g); g.connect(cikis);
    } else if (k.id === 'ruzgar') {
      const s = this._kaynak('kahverengi'), f = this._filtre('bandpass', 420, 0.8), g = c.createGain(); g.gain.value = 0.9;
      s.connect(f); f.connect(g); g.connect(cikis);
      this._lfo(f.frequency, 0.11, 250); this._lfo(g.gain, 0.07, 0.35);
    } else if (k.id === 'ates') {
      const s = this._kaynak('kahverengi'), f = this._filtre('lowpass', 700), g = c.createGain(); g.gain.value = 0.55;
      s.connect(f); f.connect(g); g.connect(cikis);
      const kivilcim = () => {
        if (!this.ctx) return;
        const t = c.currentTime, p = c.createBufferSource(); p.buffer = this.tampon.beyaz; p.loop = false;
        const bf = this._filtre('bandpass', 1500 + Math.random() * 3500, 3), pg = c.createGain();
        pg.gain.setValueAtTime(0, t); pg.gain.linearRampToValueAtTime(0.5, t + 0.004); pg.gain.exponentialRampToValueAtTime(0.001, t + 0.05 + Math.random() * 0.07);
        p.connect(bf); bf.connect(pg); pg.connect(cikis); p.start(t, Math.random() * 3, 0.15);
        this.zamanlayici.push(setTimeout(kivilcim, aralik(40, 420) * (Math.random() < 0.15 ? 4 : 1)));
      };
      kivilcim();
    } else if (k.id === 'han') {
      const s = this._kaynak('pembe'), f = this._filtre('bandpass', 650, 0.9), g = c.createGain(); g.gain.value = 1.2;
      s.connect(f); f.connect(g); g.connect(cikis);
      this._lfo(f.frequency, 0.23, 180); this._lfo(g.gain, 0.4, 0.5);
    } else if (k.id === 'dere') {
      const s = this._kaynak('beyaz'), f = this._filtre('bandpass', 2100, 0.6), g = c.createGain(); g.gain.value = 0.7;
      s.connect(f); f.connect(g); g.connect(cikis);
      this._lfo(f.frequency, 0.6, 500); this._lfo(g.gain, 0.9, 0.2);
    } else if (k.id === 'gok') {
      const gumbur = () => {
        if (!this.ctx) return;
        const t = c.currentTime, s = c.createBufferSource(); s.buffer = this.tampon.kahverengi;
        const f = this._filtre('lowpass', 140 + Math.random() * 90), g = c.createGain();
        const sure = 2.5 + Math.random() * 2.5;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1.6, t + 0.15 + Math.random() * 0.4); g.gain.exponentialRampToValueAtTime(0.01, t + sure);
        s.connect(f); f.connect(g); g.connect(cikis); s.start(t, Math.random() * 3, sure + 0.2);
        this.zamanlayici.push(setTimeout(gumbur, aralik(9, 28) * 1000));
      };
      this.zamanlayici.push(setTimeout(gumbur, aralik(2, 8) * 1000));
    }
    return { cikis, ust: k.ust };
  }

  ayarla(id, deger) {
    const k = this.katman.get(id);
    if (!k) return;
    k.cikis.gain.setTargetAtTime(kazanc(deger, k.ust), this.ctx.currentTime, 0.2);
  }

  ana(deger) { if (this.master) this.master.gain.setTargetAtTime(Math.max(0, Math.min(1, deger)), this.ctx.currentTime, 0.1); }

  durdur() {
    this.zamanlayici.forEach(clearTimeout);
    this.zamanlayici = [];
    this.ctx?.close();
    this.ctx = null; this.katman = new Map(); this.master = null;
  }
}
