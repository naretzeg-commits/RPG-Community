// Zar atıcı: "2d6+3", "4d6k3" (en yüksek 3'ü tut), "d20 avantaj" gibi ifadeleri çözer ve atar.
export const SINIR = { adet: 100, yuz: 1000 };

// 0 ile yuz-1 arası tarafsız tamsayı (modulo yanlılığı için reddederek)
export function guvenliRng(kaynak = globalThis.crypto) {
  return (yuz) => {
    const aralik = 2 ** 32, limit = aralik - (aralik % yuz);
    const t = new Uint32Array(1);
    do { kaynak.getRandomValues(t); } while (t[0] >= limit);
    return t[0] % yuz;
  };
}

// Çözümleme: terimler dizisi [{isaret, adet, yuz, tut?, sabit?}] ya da hata fırlatır
export function zarCoz(girdi) {
  const ham = String(girdi ?? '').toLowerCase();
  if (/\d\s+\d/.test(ham)) throw new Error('Terimleri + ya da - ile ayır');
  let s = ham.replace(/\s+/g, '');
  let mod = null;
  if (/(dezavantaj|dez|dis)$/.test(s)) { mod = 'dezavantaj'; s = s.replace(/(dezavantaj|dez|dis)$/, ''); }
  else if (/(avantaj|adv)$/.test(s)) { mod = 'avantaj'; s = s.replace(/(avantaj|adv)$/, ''); }
  if (!s) throw new Error('Bir zar ifadesi yaz, örneğin 2d6+3');
  if (mod) { if (!/^d?20$/.test(s) && s !== '1d20') throw new Error('Avantaj ve dezavantaj yalnızca d20 için'); s = '1d20'; }
  const terimler = [];
  const re = /([+-]?)(?:(\d*)d(\d+)(?:k(h|l)?(\d+))?|(\d+))/gy;
  let m, konum = 0;
  while (konum < s.length && (m = re.exec(s))) {
    konum = re.lastIndex;
    if (m.index > 0 && !m[1]) throw new Error('Terimleri + ya da - ile ayır');
    const isaret = m[1] === '-' ? -1 : 1;
    if (m[6] !== undefined) terimler.push({ isaret, sabit: Number(m[6]) });
    else {
      const adet = m[2] === '' ? 1 : Number(m[2]), yuz = Number(m[3]);
      if (adet < 1 || adet > SINIR.adet) throw new Error(`Zar adedi 1 ile ${SINIR.adet} arasında olmalı`);
      if (yuz < 2 || yuz > SINIR.yuz) throw new Error(`Zar yüzü 2 ile ${SINIR.yuz} arasında olmalı`);
      const tut = m[5] ? Number(m[5]) : null;
      if (tut !== null && (tut < 1 || tut > adet)) throw new Error('Tutulacak zar sayısı 1 ile zar adedi arasında olmalı');
      terimler.push({ isaret, adet, yuz, tut, yon: m[4] === 'l' ? 'dusuk' : 'yuksek' });
    }
  }
  if (konum !== s.length || !terimler.length) throw new Error('İfade anlaşılamadı. Örnek: 2d6+3, d20 avantaj, 4d6k3');
  return { terimler, mod };
}

// rng(yuz) → 0..yuz-1
export function zarAt(girdi, rng = guvenliRng()) {
  const { terimler, mod } = zarCoz(girdi);
  const at = (t) => Array.from({ length: t.adet }, () => 1 + rng(t.yuz));
  const parcalar = [];
  let toplam = 0;
  const kayit = (t, sonuc) => {
    let tutulan = sonuc;
    if (t.tut) {
      const sirali = [...sonuc].sort((a, b) => (t.yon === 'dusuk' ? a - b : b - a));
      tutulan = sirali.slice(0, t.tut);
    }
    const alt = tutulan.reduce((a, b) => a + b, 0);
    toplam += t.isaret * alt;
    parcalar.push({ terim: t, zarlar: sonuc, tutulan, alt: t.isaret * alt });
  };
  if (mod) {
    const iki = [at(terimler[0]), at(terimler[0])];
    const secilen = mod === 'avantaj' ? Math.max(iki[0][0], iki[1][0]) : Math.min(iki[0][0], iki[1][0]);
    toplam = secilen;
    parcalar.push({ terim: terimler[0], zarlar: [iki[0][0], iki[1][0]], tutulan: [secilen], alt: secilen });
    return { toplam, parcalar, mod, ifade: `d20 ${mod}`, kritik: secilen === 20 ? 'kritik' : secilen === 1 ? 'felaket' : null };
  }
  for (const t of terimler) {
    if (t.sabit !== undefined) { toplam += t.isaret * t.sabit; parcalar.push({ terim: t, sabit: t.isaret * t.sabit }); }
    else kayit(t, at(t));
  }
  const tek = terimler.length === 1 && terimler[0].adet === 1 && terimler[0].yuz === 20 ? parcalar[0].zarlar[0] : null;
  return { toplam, parcalar, mod: null, ifade: String(girdi).trim(), kritik: tek === 20 ? 'kritik' : tek === 1 ? 'felaket' : null };
}

export function sonucMetni(s) {
  const ayrinti = s.parcalar.map((p) => p.sabit !== undefined ? (p.sabit >= 0 ? '+' : '') + p.sabit
    : `[${p.zarlar.join(', ')}]${p.terim.tut ? ' → ' + p.tutulan.join(', ') : ''}`).join(' ');
  return `🎲 ${s.ifade} = ${s.toplam}  (${ayrinti})`;
}
