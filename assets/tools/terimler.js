// Üretici çıktılarındaki İngilizce oyun terimlerini Türkçeye çevirir. Sözlük burada, düzenlemek için yeterli.
// Karar: büyü adları ve eşya adları İngilizce kalır (Türkçe karşılıkları kaynaklara göre değişiyor);
// kurallı terimler (isabet, kurtarma, mesafe, yetenek kısaltmaları) Türkçeleştirilir ve bestiyerle aynıdır.

const YETENEK = { STR: 'GÜÇ', DEX: 'ÇEV', CON: 'DAY', INT: 'ZEK', WIS: 'BİL', CHA: 'KAR' };

const BECERI = {
  Acrobatics: 'Akrobasi', Arcana: 'Büyü İlmi', Athletics: 'Atletizm', Deception: 'Aldatma', History: 'Tarih',
  Insight: 'Sezgi', Intimidation: 'Gözdağı', Investigation: 'Araştırma', Medicine: 'Tıp', Nature: 'Doğa',
  Perception: 'Algı', Performance: 'Sahne', Persuasion: 'İkna', Religion: 'Din', 'Sleight of Hand': 'El Çabukluğu',
  Stealth: 'Gizlilik', Survival: 'Hayatta Kalma',
};

const mesafe = (n) => {
  const m = Math.round(Number(n) * 0.3 * 10) / 10; // 5 ft = 1,5 m
  return String(m).replace('.', ',');
};

// sıra önemli: önce uzun kalıplar
const KURALLAR = [
  [/(\d+)(?:\/(\d+))? ft\b/g, (_, a, b) => `${mesafe(a)}${b ? '/' + mesafe(b) : ''} m`],
  [/([+-]\d+) to hit/g, 'isabet $1'],
  [/Spell Save DC (\d+)/g, 'Büyü kurtarma ZD $1'],
  [/\bDC (\d+)/g, 'ZD $1'],
  [/\b(STR|DEX|CON|INT|WIS|CHA) Save\b/g, (_, k) => `${YETENEK[k]} kurtarması`],
  [/\b(STR|DEX|CON|INT|WIS|CHA)\b/g, (_, k) => YETENEK[k]],
  [/Multiattack/g, 'Çoklu Saldırı'],
  [/Sneak Attack/g, 'Sinsi Saldırı'],
  [/Bardic Inspiration/g, 'Ozan İlhamı'],
  [/Cantrips:/g, 'Küçük büyüler:'],
  [/\(Cantrip\)/g, '(küçük büyü)'],
  [/\bradiant hasar\b/g, 'ışıldayan hasar'],
  [/\bradiant\b/g, 'ışıldayan hasar'],
  [/Darkvision/g, 'Karanlık görüş'],
  [/Prone düşer/g, 'yere düşer'],
  [/\bHP\b/g, 'CP'],
  [/\bAC\b/g, 'ZS'],
  [/(\d+) slot\b/g, '$1 yuva'],
  [/\(Lv (\d+)\)/g, '($1. seviye)'],
  [/Spell Scroll:/g, 'Büyü parşömeni:'],
  [/^Potion of Healing$/, 'İyileştirme İksiri (Potion of Healing)'],
  [/^Potion of Climbing$/, 'Tırmanma İksiri (Potion of Climbing)'],
  [/^Alchemist's Fire$/, "Simyacı Ateşi (Alchemist's Fire)"],
  [/^Human \(([^)]+)\)$/, '$1'],
  [/^(?:Elf|Dwarf|Halfling|Dragonborn|Gnome|Half-Elf|Half-Orc|Tiefling) \(([^)]+)\)$/, '$1'],
  [/^(?:Lawful|Neutral|Chaotic|True) [A-Za-z ]+ \(([^)]+)\)$/, '$1'],
  [/^(Küçük|Orta|Büyük) \((?:Small|Medium|Large)\)$/, '$1'],
  [/^Humanoid$/, 'İnsansı'],
];

export function trTerim(s) {
  let r = String(s);
  // "Persuasion (İkna) +5" -> "İkna +5"
  r = r.replace(/^([A-Za-z' ]+) \(([^)]+)\)( [+-]\d+)$/, (m, ing, tr, puan) => (BECERI[ing.trim()] ? `${tr}${puan}` : m));
  for (const [re, yerine] of KURALLAR) r = r.replace(re, yerine);
  return r;
}

// Nesnedeki bütün metinleri çevirir (id alanı hariç).
export function terimle(o, anahtar = '') {
  if (typeof o === 'string') return anahtar === 'id' ? o : trTerim(o);
  if (Array.isArray(o)) return o.map((x) => terimle(x, anahtar));
  if (o && typeof o === 'object') return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, terimle(v, k)]));
  return o;
}
