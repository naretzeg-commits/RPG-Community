                                                                            
                                
             
               
                                                              
                      
 
                                 
                  
               
                         
 
export const COIN_NAMES                              = {
  cp: 'Bakır (CP)', sp: 'Gümüş (SP)', ep: 'Elektrum (EP)', gp: 'Altın (GP)', pp: 'Platin (PP)',
};

                        
               
                                      
                      
                 
                   
                   
 

export const BALANCED_5E_LOOT_POOL                 = [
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

const randInt = (min        , max        ) => Math.floor(Math.random() * (max - min + 1)) + min;

function pickWeightedLoot(excludeNames             , tier        )               {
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

function tierCoins(tier        )        {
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

export function generateBalanced5eChestLoot(crTier = 1)                 {
  const tier = Math.max(1, Math.min(4, Math.round(crTier)));
  const coins = tierCoins(tier);
  const itemCount = tier >= 4 ? randInt(4, 6) : tier === 3 ? randInt(3, 5) : tier === 2 ? randInt(2, 4) : randInt(2, 3);
  const chosenNames = new Set        ();
  const items                  = [];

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
export function generateEnemyLootDrop(enemyHpMax = 20, crTier         )                 {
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
