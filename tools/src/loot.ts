type Coins = { cp: number; sp: number; ep: number; gp: number; pp: number };
export interface ChestLootItem {
  id: string;
  name: string;
  category: 'potion' | 'gear' | 'item' | 'scroll' | 'trinket';
  description: string;
}
export interface ChestLootState {
  isOpen: boolean;
  coins: Coins;
  items: ChestLootItem[];
}
export const COIN_NAMES: Record<keyof Coins, string> = {
  cp: 'Bakır (CP)', sp: 'Gümüş (SP)', ep: 'Elektrum (EP)', gp: 'Altın (GP)', pp: 'Platin (PP)',
};

interface LootTemplate {
  name: string;
  category: ChestLootItem['category'];
  description: string;
  weight: number;
  minTier?: number;
  maxTier?: number;
}

export const BALANCED_5E_LOOT_POOL: LootTemplate[] = [
  // Kademe 1 (CR 0-4)
  { name: 'Potion of Healing', category: 'potion', description: '2d4 + 2 HP iyileştirir (Standart 5e iksir).', weight: 14, minTier: 1, maxTier: 2 },
  { name: 'Antitoxin Şişesi', category: 'potion', description: '1 saat boyunca zehir kurtarma atışlarında Avantaj.', weight: 8, minTier: 1, maxTier: 2 },
  { name: "Alchemist's Fire", category: 'potion', description: '20 ft fırlatılır; isabette her tur 1d4 ateş hasarı.', weight: 7, minTier: 1, maxTier: 2 },
  { name: 'Holy Water (Kutsal Su)', category: 'potion', description: 'İblis ve hortlaklara 2d6 radiant hasar verir.', weight: 7, minTier: 1, maxTier: 2 },
  { name: '50 ft İpek İp', category: 'gear', description: 'Hafif ve sağlam tırmanma ipi (10 gp değer).', weight: 8, minTier: 1, maxTier: 1 },
  { name: "Healer's Kit (10 Kullanım)", category: 'gear', description: 'Zar atmadan 0 HP’deki yoldaşı stabilize eder.', weight: 8, minTier: 1, maxTier: 2 },
  { name: 'Gümüş Kaplı Oklar (10 Adet)', category: 'item', description: 'Kurtadam ve bazı iblislerin direncini aşar.', weight: 7, minTier: 1, maxTier: 2 },
  { name: 'Spell Scroll: Shield (Lv 1)', category: 'scroll', description: 'Tek kullanımlık: Reaksiyonla +5 AC kazandırır.', weight: 6, minTier: 1, maxTier: 2 },
  { name: 'Spell Scroll: Cure Wounds (Lv 1)', category: 'scroll', description: 'Tek kullanımlık: Dokunarak 1d8+2 HP iyileştirir.', weight: 6, minTier: 1, maxTier: 2 },
  { name: 'Oyma Gümüş Yüzük (25 gp)', category: 'trinket', description: 'Tüccarlara satılabilir eski soylu yüzüğü.', weight: 8, minTier: 1, maxTier: 1 },
  { name: 'Mavi Kuvars Kolye (40 gp)', category: 'trinket', description: 'Zarif zincirli yarı değerli taş kolye.', weight: 7, minTier: 1, maxTier: 2 },

  // Kademe 2 (CR 5-10 — Uncommon / Rare başlangıcı)
  { name: 'Potion of Greater Healing', category: 'potion', description: '4d4 + 4 HP iyileştirir (Orta kademe şifa iksiri).', weight: 14, minTier: 2, maxTier: 3 },
  { name: '+1 Büyülü Silah (Uzun Kılıç / Yay / Hançer)', category: 'item', description: 'Saldırı ve hasar zarlarına +1 bonus, büyülü hasar sayılır (Uncommon).', weight: 10, minTier: 2, maxTier: 3 },
  { name: '+1 Büyülü Kalkan', category: 'item', description: 'Standart kalkan bonusuna ek +1 AC (+3 toplam AC, Uncommon).', weight: 9, minTier: 2, maxTier: 3 },
  { name: 'Bag of Holding (Sihirli Çanta)', category: 'item', description: 'İçine 225 kg eşya alır ama dışarıdan hep 7 kg ağırlığındadır (Uncommon).', weight: 9, minTier: 2, maxTier: 3 },
  { name: 'Cloak of Protection', category: 'item', description: 'Uyumlanınca AC ve tüm kurtarma atışlarına +1 bonus (Uncommon).', weight: 9, minTier: 2, maxTier: 3 },
  { name: 'Boots of Elvenkind', category: 'item', description: 'Adımların ses çıkarmaz; sessiz hareket (Stealth) testlerinde Avantaj (Uncommon).', weight: 8, minTier: 2, maxTier: 3 },
  { name: 'Spell Scroll: Fireball (Lv 3)', category: 'scroll', description: 'Tek kullanımlık: 20 ft yarıçapta 8d6 ateş hasarı (DEX Save DC 15).', weight: 8, minTier: 2, maxTier: 3 },
  { name: 'Spell Scroll: Revivify (Lv 3)', category: 'scroll', description: 'Tek kullanımlık: Son 1 dakikada ölen yoldaşı 1 HP ile hayata döndürür.', weight: 7, minTier: 2, maxTier: 3 },
  { name: 'Zümrüt Broş (250 gp)', category: 'trinket', description: 'Soylular ve büyük tüccarlar için yüksek değerli mücevher.', weight: 9, minTier: 2, maxTier: 3 },

  // Kademe 3 (CR 11-16 — Rare / Very Rare)
  { name: 'Potion of Superior Healing', category: 'potion', description: '8d4 + 8 HP iyileştirir (Yüksek kademe şifa iksiri).', weight: 14, minTier: 3, maxTier: 4 },
  { name: '+2 Büyülü Silah', category: 'item', description: 'Saldırı ve hasar zarlarına +2 bonus kazandırır (Rare).', weight: 11, minTier: 3, maxTier: 4 },
  { name: '+2 Büyülü Zırh', category: 'item', description: 'Zırh sınıfına +2 büyülü bonus kazandırır (Very Rare).', weight: 9, minTier: 3, maxTier: 4 },
  { name: 'Flame Tongue (Alev Dilli Kılıç)', category: 'item', description: 'Bonus eylemle alev alır; isabette ek +2d6 ateş hasarı verir (Rare).', weight: 10, minTier: 3, maxTier: 4 },
  { name: 'Ring of Spell Storing', category: 'item', description: 'İçinde toplam 5 seviyeye kadar büyü saklayıp sonradan serbest bırakır (Rare).', weight: 9, minTier: 3, maxTier: 4 },
  { name: 'Amulet of Health', category: 'item', description: 'Uyumlanınca Dayanıklılık (CON) puanını 19 yapar (Rare).', weight: 9, minTier: 3, maxTier: 4 },
  { name: 'Winged Boots (Kanatlı Çizmeler)', category: 'item', description: 'Günde 4 saate kadar yürüme hızınla uçma yeteneği verir (Uncommon/Rare).', weight: 8, minTier: 3, maxTier: 4 },
  { name: 'Spell Scroll: Greater Restoration (Lv 5)', category: 'scroll', description: 'Tek kullanımlık: Lanet, taşlaşma veya yorgunluğu kaldırır.', weight: 8, minTier: 3, maxTier: 4 },
  { name: 'Kraliyet Yakutu (1.000 gp)', category: 'trinket', description: 'Hazine odalarına layık kusursuz kesimli yakut.', weight: 9, minTier: 3, maxTier: 4 },

  // Kademe 4 (CR 17+ — Efsanevi / Boss Hazinesi)
  { name: 'Potion of Supreme Healing', category: 'potion', description: '10d4 + 20 HP iyileştirir (Efsanevi şifa iksiri).', weight: 14, minTier: 4, maxTier: 4 },
  { name: '+3 Efsanevi Silah', category: 'item', description: 'Saldırı ve hasar zarlarına +3 bonus kazandırır (Very Rare).', weight: 12, minTier: 4, maxTier: 4 },
  { name: 'Staff of Power', category: 'item', description: '+2 AC/Kurtarma/Büyü Saldırısı, 20 şarj ile Fireball, Cone of Cold, Wall of Force (Very Rare).', weight: 10, minTier: 4, maxTier: 4 },
  { name: 'Cloak of Invisibility', category: 'item', description: 'Kapüşonu çekince günde 2 saate kadar tamamen görünmez olursun (Legendary).', weight: 9, minTier: 4, maxTier: 4 },
  { name: 'Vorpal Sword', category: 'item', description: '+3 kesici silah; doğal 20 zarında kritik + efsanevi kesme etkisi (Legendary).', weight: 8, minTier: 4, maxTier: 4 },
  { name: 'Ring of Regeneration', category: 'item', description: 'Her 10 dakikada 1d6 HP yeniler ve kopan uzuvları onarır (Very Rare).', weight: 9, minTier: 4, maxTier: 4 },
  { name: 'Spell Scroll: Wish / True Resurrection (Lv 9)', category: 'scroll', description: 'Tek kullanımlık 9. seviye efsanevi büyü parşömeni.', weight: 8, minTier: 4, maxTier: 4 },
  { name: 'Kadim Ejderha Taç Mücevheri (5.000 gp)', category: 'trinket', description: 'Krallık hazinelerine denk kadim elmas ve altın işlemeli taç parçası.', weight: 10, minTier: 4, maxTier: 4 },
];

const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

function pickWeightedLoot(excludeNames: Set<string>, tier: number): LootTemplate {
  const byTier = BALANCED_5E_LOOT_POOL.filter((i) => (i.minTier ?? 1) <= tier && (i.maxTier ?? 4) >= tier);
  const available = byTier.filter((i) => !excludeNames.has(i.name));
  const pool = available.length > 0 ? available : byTier.length > 0 ? byTier : BALANCED_5E_LOOT_POOL;
  const totalW = pool.reduce((s, x) => s + x.weight, 0);
  let r = Math.random() * totalW;
  for (const item of pool) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return pool[0];
}

function tierCoins(tier: number): Coins {
  if (tier >= 4) {
    return { cp: 0, sp: 0, ep: 0, gp: randInt(12000, 42000), pp: randInt(1200, 4800) };
  }
  if (tier === 3) {
    return { cp: 0, sp: randInt(200, 800), ep: 0, gp: randInt(1800, 7500), pp: randInt(120, 480) };
  }
  if (tier === 2) {
    return { cp: randInt(50, 200), sp: randInt(120, 600), ep: Math.random() < 0.3 ? randInt(10, 40) : 0, gp: randInt(180, 950), pp: randInt(10, 55) };
  }
  return {
    cp: Math.random() < 0.75 ? randInt(15, 70) : 0,
    sp: Math.random() < 0.85 ? randInt(10, 45) : 0,
    ep: Math.random() < 0.2 ? randInt(2, 8) : 0,
    gp: randInt(12, 65),
    pp: Math.random() < 0.2 ? randInt(1, 4) : 0,
  };
}

export function generateBalanced5eChestLoot(crTier = 1): ChestLootState {
  const tier = Math.max(1, Math.min(4, Math.round(crTier)));
  const coins = tierCoins(tier);
  const itemCount = tier >= 4 ? randInt(4, 6) : tier === 3 ? randInt(3, 5) : tier === 2 ? randInt(2, 4) : randInt(2, 3);
  const chosenNames = new Set<string>();
  const items: ChestLootItem[] = [];

  for (let i = 0; i < itemCount; i++) {
    const picked = pickWeightedLoot(chosenNames, tier);
    chosenNames.add(picked.name);
    items.push({
      id: `loot-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      name: picked.name,
      category: picked.category,
      description: picked.description,
    });
  }

  return { isOpen: false, coins, items };
}

// Ölen bir düşmanın HP veya CR kademesine göre gerçekçi D&D 5e ganimeti üretir
export function generateEnemyLootDrop(enemyHpMax = 20, crTier?: number): ChestLootState {
  const hpTier = enemyHpMax >= 350 ? 4 : enemyHpMax >= 150 ? 3 : enemyHpMax >= 55 ? 2 : 1;
  const tier = crTier ? Math.max(1, Math.min(4, Math.round(crTier))) : hpTier;
  const base = generateBalanced5eChestLoot(tier);
  // 500+ HP aşırı boss'lar için ekstra altın bonusu
  if (enemyHpMax >= 500) {
    const carpan = Math.min(6, Math.max(1, Math.round(enemyHpMax / 400)));
    base.coins.gp *= carpan;
    base.coins.pp *= carpan;
  }
  return base;
}

// ---- Donjon Tarzı Profesyonel Çoklu Hazine Motoru (Seviye/ZD 1–20, Zar Tabanlı) ----
const rollDice = (n: number, d: number) => {
  let s = 0;
  for (let i = 0; i < n; i++) s += randInt(1, d);
  return s;
};
const pickOne = <T>(a: T[]): T => a[Math.floor(Math.random() * a.length)];

const TASLAR: Record<number, string[]> = {
  10: ['Azurit', 'Şeritli akik', 'Mavi kuvars', 'Hematit', 'Lapis lazuli', 'Malakit', 'Obsidyen', 'Turkuaz'],
  50: ['Kan taşı', 'Akik (Carnelian)', 'Sitrin', 'Yeşim (Jasper)', 'Ay taşı', 'Oniks', 'Zirkon'],
  100: ['Kehribar', 'Ametist', 'Mercan', 'Lâl (Garnet)', 'Yeşim taşı (Jade)', 'İnci', 'Turmalin'],
  500: ['Aleksandrit', 'Akuamarin', 'Siyah inci', 'Mavi spinel', 'Peridot', 'Topaz'],
  1000: ['Siyah opal', 'Mavi safir', 'Zümrüt', 'Ateş opali', 'Sarı safir', 'Yıldız yakutu'],
  5000: ['Siyah safir', 'Kusursuz elmas', 'Kraliyet yakutu', 'Zümrüt taç taşı'],
};

const SANAT: Record<number, string[]> = {
  25: ['Gümüş ibrik', 'Oymalı kemik heykelcik', 'Altın bilezik', 'İşlemeli kadife maske', 'Gümüş kakmalı kadeh'],
  250: ['Altın yüzük (kan taşlı)', 'Oymalı fildişi heykelcik', 'Altın gerdanlık', 'İpek duvar halısı', 'Gümüş kılıç kabzası'],
  750: ['Gümüş kadeh (ay taşlı)', 'Altın kaplama uzun kılıç', 'Küçük altın müzik kutusu', 'Altın tören maskesi'],
  2500: ['İnce altın zincir (ateş opali)', 'Antik şaheser tablo', 'İşlemeli kraliyet pelerini', 'Platin bilezik (safirli)'],
  7500: ['Mücevherli altın taç', 'Elmas kakmalı hançer', 'Altın kadeh (zümrütlü)', 'Antik imparatorluk mührü'],
};

const TAKAS_MAL = [
  { ad: 'İpek kervan kumaşı topu', gp: 25 },
  { ad: 'Safran ve nadir baharat sandığı', gp: 50 },
  { ad: 'İşlenmiş gümüş külçesi', gp: 50 },
  { ad: 'Fıçı yıllanmış şarap', gp: 25 },
  { ad: 'Dövme çelik kılıç balyası', gp: 100 },
  { ad: 'Usta işi kürk balyası', gp: 100 },
  { ad: 'Simya cıvası ve kristal şişeler', gp: 250 },
];

export type LootRarity = 'common' | 'uncommon' | 'rare' | 'very_rare' | 'legendary';

export const RARITY_LABELS: Record<LootRarity, string> = {
  common: 'Yaygın',
  uncommon: 'Sıra Dışı',
  rare: 'Nadir',
  very_rare: 'Çok Nadir',
  legendary: 'Efsanevi',
};

export const RARITY_COLORS: Record<LootRarity, string> = {
  common: '#94a3b8',
  uncommon: '#22c55e',
  rare: '#3b82f6',
  very_rare: '#a855f7',
  legendary: '#f59e0b',
};

// D&D 5e DMG kademeye göre nadirlik dağılım ağırlıkları
export const RARITY_WEIGHTS_BY_TIER: Record<number, Record<LootRarity, number>> = {
  1: { common: 62, uncommon: 34, rare: 4, very_rare: 0, legendary: 0 },
  2: { common: 22, uncommon: 52, rare: 23, very_rare: 3, legendary: 0 },
  3: { common: 6, uncommon: 24, rare: 44, very_rare: 23, legendary: 3 },
  4: { common: 0, uncommon: 8, rare: 24, very_rare: 42, legendary: 26 },
};

function inferRarity(item: LootTemplate): LootRarity {
  const txt = `${item.name} ${item.description}`;
  if (/Legendary|Efsanevi|Wish|Vorpal|Invisibility/i.test(txt)) return 'legendary';
  if (/Very Rare|\+3 |Staff of Power|Regeneration|\+2 Büyülü Zırh/i.test(txt)) return 'very_rare';
  if (/Rare|\+2 |Flame Tongue|Spell Storing|Amulet of Health|Greater Restoration|1\.000 gp/i.test(txt)) return 'rare';
  if (/Uncommon|\+1 |Greater Healing|Bag of Holding|Cloak of Protection|Elvenkind|Winged Boots|Fireball|Revivify|250 gp/i.test(txt)) return 'uncommon';
  return 'common';
}

export interface DonjonHoardOptions {
  level?: number;
  count?: number;
  mode?: 'hoard' | 'individual';
  coinsMult?: number;
  valuablesMult?: number;
  itemsMult?: number;
  includeGems?: boolean;
  includeArt?: boolean;
  tradeRatio?: number;
  magicCategory?: string; // 'hepsi' | 'potion' | 'scroll' | 'item' | 'gear' | 'trinket'
  maxItemGp?: number;
}

export interface DonjonHoardResult {
  coins: Coins;
  gems: { name: string; gp: number; count: number }[];
  art: { name: string; gp: number; count: number }[];
  trade: { name: string; gp: number; count: number }[];
  items: { name: string; category: string; rarity: LootRarity; rarityLabel: string; description: string; estGp: number }[];
  coinGp: number;
  valGp: number;
  itemGp: number;
  totalGp: number;
  coinWeightKg: number;
  tier: number;
  tierLabel: string;
  rarityCounts: Record<LootRarity, number>;
}

const ITEM_EST_GP: Record<number, number> = { 1: 50, 2: 350, 3: 2500, 4: 15000 };
const TIER_LABELS: Record<number, string> = {
  1: 'Kademe 1 (ZD 1–4 · Yerel)',
  2: 'Kademe 2 (ZD 5–10 · Bölgesel)',
  3: 'Kademe 3 (ZD 11–16 · Krallık)',
  4: 'Kademe 4 (ZD 17–20 · Efsanevi)',
};

function pickCrWeightedItem(pool: LootTemplate[], tier: number): LootTemplate {
  const rWeights = RARITY_WEIGHTS_BY_TIER[tier] || RARITY_WEIGHTS_BY_TIER[1];
  const scored = pool.map((item) => {
    const r = inferRarity(item);
    const rw = Math.max(1, rWeights[r] ?? 5);
    return { item, w: item.weight * rw };
  });
  const total = scored.reduce((s, x) => s + x.w, 0);
  let roll = Math.random() * total;
  for (const s of scored) {
    roll -= s.w;
    if (roll <= 0) return s.item;
  }
  return scored[0].item;
}

export function generateDonjonHoard(opts: DonjonHoardOptions = {}): DonjonHoardResult {
  const lvl = Math.max(1, Math.min(20, Math.round(opts.level ?? 3)));
  const count = Math.max(1, Math.min(10, Math.round(opts.count ?? 1)));
  const mode = opts.mode || 'hoard';
  const cMult = opts.coinsMult ?? 1;
  const vMult = opts.valuablesMult ?? 1;
  const iMult = opts.itemsMult ?? 1;
  const tier = lvl >= 17 ? 4 : lvl >= 11 ? 3 : lvl >= 5 ? 2 : 1;

  const coins: Coins = { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 };
  const gemMap = new Map<string, { name: string; gp: number; count: number }>();
  const artMap = new Map<string, { name: string; gp: number; count: number }>();
  const tradeMap = new Map<string, { name: string; gp: number; count: number }>();
  const items: { name: string; category: string; rarity: LootRarity; rarityLabel: string; description: string; estGp: number }[] = [];
  const rarityCounts: Record<LootRarity, number> = { common: 0, uncommon: 0, rare: 0, very_rare: 0, legendary: 0 };

  for (let r = 0; r < count; r++) {
    // 1. Zar tabanlı D&D 5e sikkeler
    if (cMult > 0) {
      if (mode === 'individual') {
        if (tier === 1) { coins.cp += rollDice(4, 6); coins.sp += rollDice(3, 6); coins.gp += rollDice(2, 6); }
        else if (tier === 2) { coins.sp += rollDice(4, 6) * 10; coins.gp += rollDice(3, 6) * 10; coins.pp += rollDice(1, 6); }
        else if (tier === 3) { coins.gp += rollDice(4, 6) * 100; coins.pp += rollDice(2, 6) * 10; }
        else { coins.gp += rollDice(2, 6) * 1000; coins.pp += rollDice(2, 6) * 100; }
      } else {
        if (tier === 1) { coins.cp += rollDice(6, 6) * 100; coins.sp += rollDice(3, 6) * 100; coins.gp += rollDice(2, 6) * 10; }
        else if (tier === 2) { coins.cp += rollDice(2, 6) * 100; coins.sp += rollDice(2, 6) * 1000; coins.gp += rollDice(6, 6) * 100; coins.pp += rollDice(3, 6) * 10; }
        else if (tier === 3) { coins.gp += rollDice(4, 6) * 1000; coins.pp += rollDice(5, 6) * 100; }
        else { coins.gp += rollDice(12, 6) * 1000; coins.pp += rollDice(8, 6) * 1000; }
      }
    }

    // 2. Değerli Taşlar & Sanat Eserleri (Hoard modu)
    if (mode === 'hoard' && vMult > 0) {
      if (opts.includeGems !== false) {
        const gTier = tier === 1 ? pickOne([10, 50]) : tier === 2 ? pickOne([50, 100]) : tier === 3 ? pickOne([500, 1000]) : pickOne([1000, 5000]);
        const gCount = Math.max(1, Math.round(rollDice(2, 4) * vMult));
        for (let g = 0; g < gCount; g++) {
          const ad = pickOne(TASLAR[gTier]);
          const key = `${ad}-${gTier}`;
          const cur = gemMap.get(key) || { name: ad, gp: gTier, count: 0 };
          cur.count++;
          gemMap.set(key, cur);
        }
      }
      if (opts.includeArt !== false) {
        const aTier = tier === 1 ? 25 : tier === 2 ? 250 : tier === 3 ? 750 : pickOne([2500, 7500]);
        const aCount = Math.max(1, Math.round(rollDice(1, 3) * vMult));
        for (let a = 0; a < aCount; a++) {
          const ad = pickOne(SANAT[aTier]);
          const key = `${ad}-${aTier}`;
          const cur = artMap.get(key) || { name: ad, gp: aTier, count: 0 };
          cur.count++;
          artMap.set(key, cur);
        }
      }
    }

    // 3. CR'ye göre ağırlıklı nadirlik dağılımlı büyülü eşyalar
    if (iMult > 0) {
      const baseAdet = mode === 'individual' ? (tier >= 2 ? 1 : 0) : (tier >= 4 ? randInt(3, 5) : tier === 3 ? randInt(2, 4) : randInt(1, 3));
      const adet = Math.round(baseAdet * iMult);
      const kat = opts.magicCategory || 'hepsi';
      const maxGp = opts.maxItemGp && opts.maxItemGp > 0 ? opts.maxItemGp : Infinity;
      const havuz = BALANCED_5E_LOOT_POOL.filter((x) => {
        const tOk = (x.minTier ?? 1) <= tier && (x.maxTier ?? 4) >= tier;
        const kOk = kat === 'hepsi' || x.category === kat;
        const gOk = (ITEM_EST_GP[x.minTier ?? 1] || 50) <= maxGp;
        return tOk && kOk && gOk;
      });
      const gercekHavuz = havuz.length ? havuz : BALANCED_5E_LOOT_POOL.filter((x) => kat === 'hepsi' || x.category === kat);
      for (let m = 0; m < adet && gercekHavuz.length; m++) {
        const sec = pickCrWeightedItem(gercekHavuz, tier);
        const rarity = inferRarity(sec);
        rarityCounts[rarity]++;
        items.push({
          name: sec.name,
          category: sec.category,
          rarity,
          rarityLabel: RARITY_LABELS[rarity],
          description: sec.description,
          estGp: ITEM_EST_GP[sec.minTier ?? 1] || 50,
        });
      }
    }
  }

  for (const k of Object.keys(coins) as (keyof Coins)[]) coins[k] = Math.round(coins[k] * cMult);

  // 4. Sikkeyi takas malına çevirme (%)
  const ratio = opts.tradeRatio ?? 0;
  if (ratio > 0 && coins.gp >= 25) {
    let butce = Math.floor(coins.gp * ratio);
    coins.gp -= butce;
    let guvenlik = 0;
    while (butce >= 25 && guvenlik < 20) {
      guvenlik++;
      const uygun = TAKAS_MAL.filter((t) => t.gp <= butce);
      if (!uygun.length) break;
      const t = pickOne(uygun);
      const cur = tradeMap.get(t.ad) || { name: t.ad, gp: t.gp, count: 0 };
      cur.count++;
      tradeMap.set(t.ad, cur);
      butce -= t.gp;
    }
    coins.gp += butce;
  }

  const gems = [...gemMap.values()];
  const art = [...artMap.values()];
  const trade = [...tradeMap.values()];
  const coinGp = Math.round(coins.cp / 100 + coins.sp / 10 + coins.ep / 2 + coins.gp + coins.pp * 10);
  const valGp = Math.round(gems.reduce((s, x) => s + x.gp * x.count, 0) + art.reduce((s, x) => s + x.gp * x.count, 0) + trade.reduce((s, x) => s + x.gp * x.count, 0));
  const itemGp = Math.round(items.reduce((s, x) => s + x.estGp, 0));
  const totalCoins = coins.cp + coins.sp + coins.ep + coins.gp + coins.pp;
  const coinWeightKg = +(totalCoins * 0.009).toFixed(1); // 50 sikke = 1 lb ≈ 0.45 kg
  return {
    coins,
    gems,
    art,
    trade,
    items,
    coinGp,
    valGp,
    itemGp,
    totalGp: coinGp + valGp + itemGp,
    coinWeightKg,
    tier,
    tierLabel: TIER_LABELS[tier],
    rarityCounts,
  };
}
