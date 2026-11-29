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

/* ================= DENGELİ D&D 5E SANDIK LOOT ÜRETİCİSİ (OP DEĞİL) ================= */

interface LootTemplate {
  name: string;
  category: ChestLootItem['category'];
  description: string;
  weight: number;
}

export const BALANCED_5E_LOOT_POOL: LootTemplate[] = [
  // İksirler & Tüketilebilirler (Düşük-Orta seviye dengeli)
  { name: 'Potion of Healing', category: 'potion', description: '2d4 + 2 HP iyileştirir (Standart 5e iksir).', weight: 14 },
  { name: 'Antitoxin Şişesi', category: 'potion', description: '1 saat boyunca zehir kurtarma atışlarında Avantaj.', weight: 9 },
  { name: "Alchemist's Fire", category: 'potion', description: '20 ft fırlatılır; isabette her tur 1d4 ateş hasarı.', weight: 8 },
  { name: 'Acid Vial (Asit Şişesi)', category: 'potion', description: '20 ft fırlatılır; isabette 2d6 asit hasarı.', weight: 8 },
  { name: 'Holy Water (Kutsal Su)', category: 'potion', description: 'İblis ve hortlaklara 2d6 radiant hasar verir.', weight: 7 },
  { name: 'Duman Bombası', category: 'potion', description: '10 ft alanda 2 tur boyunca görüşü kapatan yoğun sis.', weight: 7 },
  { name: 'Potion of Climbing', category: 'potion', description: '1 saat boyunca yürüme hızın kadar tırmanma hızı.', weight: 5 },

  // Maceracı Ekipmanları (PHB Ch.5)
  { name: 'Meşale Demeti (5 Adet)', category: 'gear', description: 'Her biri 1 saat boyunca 20 ft parlak ışık verir.', weight: 12 },
  { name: '50 ft İpek İp', category: 'gear', description: 'Hafif ve sağlam tırmanma ipi (10 gp değer).', weight: 10 },
  { name: "Healer's Kit (5 Kullanım)", category: 'gear', description: 'Zar atmadan 0 HP’deki yoldaşı stabilize eder.', weight: 9 },
  { name: 'Caltrops (Demir Diken Kesesi)', category: 'gear', description: '5 ft kareye serpilir; basan hedef DC 15 DEX Save atar.', weight: 8 },
  { name: 'Ball Bearings (Metal Bilyeler)', category: 'gear', description: '10 ft alana yayılır; yürüyenler DC 10 DEX yoksa Prone düşer.', weight: 8 },
  { name: '3 Günlük Yol Kumanyası', category: 'gear', description: 'Kurutulmuş et, peksimet ve kuruyemiş.', weight: 11 },
  { name: 'Tırmanma Kancası (Grappling Hook)', category: 'gear', description: 'İple bağlanarak duvar ve uçurumlara tutunur.', weight: 7 },
  { name: 'Bileme Taşı & Silah Yağı', category: 'gear', description: 'Bakım kiti; paslanmış ekipmanları yeniler.', weight: 7 },
  { name: 'Gümüş Kaplı Oklar (5 Adet)', category: 'item', description: 'Kurtadam ve bazı iblislerin direncini aşar.', weight: 6 },
  { name: 'Usta İşi Hançer (Dagger)', category: 'item', description: '1d4 delici, Finesse, hafif ve dengeli (20/60 ft).', weight: 6 },
  { name: 'Yağ Kandili + 2 Şişe Yağ', category: 'gear', description: '30 ft ışık hüzmesi sağlar.', weight: 8 },

  // Düşük Seviye Tek Kullanımlık Parşömenler (Lv 1 — dengeli!)
  { name: 'Spell Scroll: Shield (Lv 1)', category: 'scroll', description: 'Tek kullanımlık: Reaksiyonla +5 AC kazandırır.', weight: 5 },
  { name: 'Spell Scroll: Cure Wounds (Lv 1)', category: 'scroll', description: 'Tek kullanımlık: Dokunarak 1d8+2 HP iyileştirir.', weight: 6 },
  { name: 'Spell Scroll: Identify (Lv 1)', category: 'scroll', description: 'Tek kullanımlık: Büyülü bir nesnenin özelliklerini çözer.', weight: 5 },
  { name: 'Spell Scroll: Bless (Lv 1)', category: 'scroll', description: 'Tek kullanımlık: 3 müttefike saldırı ve kurtarmalarda +1d4.', weight: 5 },
  { name: 'Spell Scroll: Detect Magic (Lv 1)', category: 'scroll', description: 'Tek kullanımlık: 30 ft içindeki büyü auralarını gör.', weight: 5 },

  // Değerli Takılar & Zindan Kalıntıları (10–35 gp dengeli değer)
  { name: 'Oyma Gümüş Yüzük (15 gp)', category: 'trinket', description: 'Tüccarlara satılabilir eski soylu yüzüğü.', weight: 9 },
  { name: 'Akik Taşı (10 gp)', category: 'trinket', description: 'Cilalı yarı değerli taş.', weight: 10 },
  { name: 'Mavi Kuvars Kolye (20 gp)', category: 'trinket', description: 'Zarif zincirli taş kolye.', weight: 7 },
  { name: 'Eski Zindan Parşömen Parçası', category: 'trinket', description: 'Yakındaki gizli bir geçide dair ipucu içerir.', weight: 6 },
  { name: 'Pirinç Pusula (15 gp)', category: 'trinket', description: 'Kuzeyi gösteren sağlam maceracı pusulası.', weight: 7 },
  { name: 'Şifalı Dağ Otları Kesesi', category: 'trinket', description: 'Simyacılar veya şifacılar tarafından iksir yapımında kullanılır.', weight: 8 },
];

const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

function pickWeightedLoot(excludeNames: Set<string>): LootTemplate {
  const available = BALANCED_5E_LOOT_POOL.filter((i) => !excludeNames.has(i.name));
  const pool = available.length > 0 ? available : BALANCED_5E_LOOT_POOL;
  const totalW = pool.reduce((s, x) => s + x.weight, 0);
  let r = Math.random() * totalW;
  for (const item of pool) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return pool[0];
}

export function generateBalanced5eChestLoot(): ChestLootState {
  // Dengeli 5e CR 1–4 bireysel/küçük zindan sandığı hazinesi (OP değil!)
  const coins: Coins = {
    cp: Math.random() < 0.75 ? randInt(10, 55) : 0,
    sp: Math.random() < 0.85 ? randInt(6, 32) : 0,
    ep: Math.random() < 0.22 ? randInt(1, 6) : 0,
    gp: randInt(4, 24),
    pp: Math.random() < 0.14 ? randInt(1, 2) : 0,
  };

  const itemCount = randInt(1, 3);
  const chosenNames = new Set<string>();
  const items: ChestLootItem[] = [];

  for (let i = 0; i < itemCount; i++) {
    const picked = pickWeightedLoot(chosenNames);
    chosenNames.add(picked.name);
    items.push({
      id: `loot-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      name: picked.name,
      category: picked.category,
      description: picked.description,
    });
  }

  return {
    isOpen: false,
    coins,
    items,
  };
}

// Ölen bir düşmanın HP/zorluğuna göre dengeli 5e ganimet kesesi üretir
export function generateEnemyLootDrop(enemyHpMax = 20): ChestLootState {
  const tier = enemyHpMax >= 90 ? 3 : enemyHpMax >= 45 ? 2 : 1;
  const coins: Coins = {
    cp: Math.random() < 0.8 ? randInt(4, 18 * tier) : 0,
    sp: Math.random() < 0.8 ? randInt(3, 12 * tier) : 0,
    ep: tier >= 2 && Math.random() < 0.25 ? randInt(1, 4) : 0,
    gp: randInt(tier === 1 ? 1 : 4 * tier, tier === 1 ? 8 : 14 * tier),
    pp: tier === 3 && Math.random() < 0.35 ? randInt(1, 2) : 0,
  };

  const itemCount = tier === 3 ? randInt(2, 3) : tier === 2 ? randInt(1, 2) : Math.random() < 0.65 ? 1 : 0;
  const chosenNames = new Set<string>();
  const items: ChestLootItem[] = [];
  for (let i = 0; i < itemCount; i++) {
    const picked = pickWeightedLoot(chosenNames);
    chosenNames.add(picked.name);
    items.push({
      id: `edrop-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      name: picked.name,
      category: picked.category,
      description: picked.description,
    });
  }

  return {
    isOpen: false,
    coins,
    items,
  };
}
