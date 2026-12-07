
export type NpcNameStyle = 'mixed' | 'gokturk' | 'fantasy';
export type NpcAttitude = 'friendly' | 'neutral' | 'suspicious' | 'hostile' | 'greedy';
export type NpcSpellMode = 'auto' | 'yes' | 'no';

export interface NpcGeneratorOptions {
  race: string; // 'random' veya 5e ırk adı
  role: string; // 'random' veya meslek/rol id
  cr: string; // 'random' veya '0'..'15'
  alignment: string; // 'random' veya 5e yönelim
  attitude: NpcAttitude | 'random';
  nameStyle: NpcNameStyle;
  customName?: string;
  includeSpells?: NpcSpellMode;
}

export interface GeneratedNpc5e {
  id: string;
  name: string;
  race: string;
  roleId: string;
  roleLabel: string;
  archetype?: string;
  size: string;
  creatureType: string;
  alignment: string;
  attitude: NpcAttitude;
  attitudeLabel: string;
  cr: string;
  xp: number;
  ac: number;
  armorDesc: string;
  hpMax: number;
  hitDiceFormula: string;
  speed: string;
  profBonus: number;
  passivePerception?: number;
  stats: {
    STR: number;
    DEX: number;
    CON: number;
    INT: number;
    WIS: number;
    CHA: number;
  };
  savingThrows: string[];
  skills: string[];
  senses: string;
  languages: string;
  attacks: string[];
  spells: string[];
  traits: string[];
  appearance: string;
  mannerism: string;
  temperament?: string;
  voice?: string;
  motivation?: string;
  bond?: string;
  flaw?: string;
  coherenceNote?: string;
  secret: string;
  plotHook: string;
  loot: string;
  icon: string;
  accentColor: string;
}

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const modOf = (score: number) => Math.floor((score - 10) / 2);
const fmtMod = (m: number) => (m >= 0 ? `+${m}` : `${m}`);

export const NPC_5E_RACES = [
  { name: 'Human (İnsan)', speed: '30 ft', senses: 'Pasif Algı 11', langs: 'Ortak Dil + 1 Dil', bonuses: { STR: 1, DEX: 1, CON: 1, INT: 1, WIS: 1, CHA: 1 } },
  { name: 'Elf (Orman/Yüce)', speed: '30 ft', senses: 'Darkvision 60 ft', langs: 'Ortak Dil, Elfçe', bonuses: { DEX: 2, INT: 1 } },
  { name: 'Dwarf (Dağ/Tepe Cücesi)', speed: '25 ft', senses: 'Darkvision 60 ft', langs: 'Ortak Dil, Cücece', bonuses: { CON: 2, STR: 2 } },
  { name: 'Halfling (Buçukluk)', speed: '25 ft', senses: 'Pasif Algı 12', langs: 'Ortak Dil, Buçuklukça', bonuses: { DEX: 2, CHA: 1 } },
  { name: 'Dragonborn (Ejderdoğumlu)', speed: '30 ft', senses: 'Pasif Algı 11', langs: 'Ortak Dil, Ejderce', bonuses: { STR: 2, CHA: 1 } },
  { name: 'Gnome (Cüce Cin)', speed: '25 ft', senses: 'Darkvision 60 ft', langs: 'Ortak Dil, Gnomca', bonuses: { INT: 2, CON: 1 } },
  { name: 'Half-Elf (Yarı-Elf)', speed: '30 ft', senses: 'Darkvision 60 ft', langs: 'Ortak Dil, Elfçe + 1 Dil', bonuses: { CHA: 2, DEX: 1, WIS: 1 } },
  { name: 'Half-Orc (Yarı-Ork)', speed: '30 ft', senses: 'Darkvision 60 ft', langs: 'Ortak Dil, Orkça', bonuses: { STR: 2, CON: 1 } },
  { name: 'Tiefling (İblissoylu)', speed: '30 ft', senses: 'Darkvision 60 ft', langs: 'Ortak Dil, İblisce', bonuses: { CHA: 2, INT: 1 } },
] as const;

export const NPC_5E_ALIGNMENTS = [
  'Lawful Good (Kuralcı İyi)',
  'Neutral Good (Nötr İyi)',
  'Chaotic Good (Kaotik İyi)',
  'Lawful Neutral (Kuralcı Nötr)',
  'True Neutral (Tam Nötr)',
  'Chaotic Neutral (Kaotik Nötr)',
  'Lawful Evil (Kuralcı Kötü)',
  'Neutral Evil (Nötr Kötü)',
  'Chaotic Evil (Kaotik Kötü)',
];

export const NPC_ATTITUDE_LABELS: Record<NpcAttitude, string> = {
  friendly: 'Dostça & Yardımsever',
  neutral: 'Temkinli & Tarafsız',
  suspicious: 'Şüpheci & Mesafeli',
  greedy: 'Çıkarcı & Pazarlıkçı',
  hostile: 'Gergin & Düşmanca',
};

export interface NpcRoleTemplate {
  id: string;
  label: string;
  icon: string;
  color: string;
  primary: 'STR' | 'DEX' | 'CON' | 'INT' | 'WIS' | 'CHA';
  secondary: 'STR' | 'DEX' | 'CON' | 'INT' | 'WIS' | 'CHA';
  armorDesc: string;
  baseAc: number;
  skills: string[];
  attacks: (atk: number, dmgMod: number, crNum: number) => string[];
  spells?: (dc: number, atk: number, crNum: number) => string[];
  traits: string[];
  lootPool: string[];
}

export const NPC_5E_ROLES: NpcRoleTemplate[] = [
  {
    id: 'innkeeper',
    label: 'Hancı / Taverna Sahibi',
    icon: '🍺',
    color: '#d97706',
    primary: 'CHA',
    secondary: 'CON',
    armorDesc: 'Kalın Deri Önlük',
    baseAc: 11,
    skills: ['Insight (Sezgi)', 'Persuasion (İkna)', 'Perception (Algı)'],
    attacks: (atk, mod) => [
      `Meşe Sopa (Club): ${fmtMod(atk)} to hit, 1d6${fmtMod(mod)} ezici hasar (5 ft)`,
      `Fırlatma Hançeri: ${fmtMod(atk)} to hit, 1d4${fmtMod(mod)} delici hasar (20/60 ft)`,
    ],
    traits: [
      'Dedikodu Ağı: Kasabadaki neredeyse her sırrı duyar.',
      'Sağlam Sinirler: Kavgaları tek bakışta yatıştırmada Avantaj kazanır.',
    ],
    lootPool: ['2d10 gp bozuk para', 'Han mahzeni anahtarı', 'Özel baharatlı şarap şişesi'],
  },
  {
    id: 'guard_captain',
    label: 'Muhafız Kaptanı / Şövalye',
    icon: '🛡️',
    color: '#0284c7',
    primary: 'STR',
    secondary: 'CON',
    armorDesc: 'Chain Mail / Plate + Kalkan',
    baseAc: 16,
    skills: ['Athletics (Atletizm)', 'Intimidation (Gözdağı)', 'Perception (Algı)'],
    attacks: (atk, mod, cr) => [
      `Uzun Kılıç (Longsword): ${fmtMod(atk)} to hit, 1d8${fmtMod(mod)} kesici hasar (5 ft)${cr >= 3 ? ' — Multiattack (2x)' : ''}`,
      `Ağır Arbalet (Heavy Crossbow): ${fmtMod(atk - 1)} to hit, 1d10+1 delici hasar (100/400 ft)`,
    ],
    traits: [
      'Cesur (Brave): Korkutulmaya (Frightened) karşı kurtarma atışlarında Avantaj.',
      'Liderlik Emri (1/Kısa Dinlenme): 30 ft içindeki müttefiklere 1d4 saldırı/kurtarma bonusu verir.',
    ],
    lootPool: ['Şehir muhafız mührü', '3d10 gp', 'Bileme taşı & 1x Potion of Healing'],
  },
  {
    id: 'blacksmith',
    label: 'Usta Demirci / Rün Ustası',
    icon: '⚒️',
    color: '#ea580c',
    primary: 'STR',
    secondary: 'CON',
    armorDesc: 'Ateşe Dayanıklı Deri Zırh',
    baseAc: 13,
    skills: ['Athletics (Atletizm)', 'History (Tarih)', 'Investigation (Araştırma)'],
    attacks: (atk, mod) => [
      `Demirci Çekici (Warhammer): ${fmtMod(atk)} to hit, 1d8${fmtMod(mod)} ezici hasar (5 ft)`,
      `Kızgın Maşa: ${fmtMod(atk)} to hit, 1d6${fmtMod(mod)} ezici + 1d4 ateş hasarı (5 ft)`,
    ],
    traits: [
      'Ateş Ustalığı: Ateş hasarına karşı dayanıklı (Resistance).',
      'Silah Değerleme: Büyülü veya sahte silahları tek bakışta ayırt edebilir.',
    ],
    lootPool: ['Gümüş kaplı çekiç', '2d12 gp', '2 adet kaliteli çelik külçe'],
  },
  {
    id: 'arcane_mage',
    label: 'Büyücü / Bilgin',
    icon: '🔮',
    color: '#9333ea',
    primary: 'INT',
    secondary: 'WIS',
    armorDesc: 'Mage Armor (AC 13 + DEX)',
    baseAc: 13,
    skills: ['Arcana (Büyü İlmi)', 'History (Tarih)', 'Investigation (Araştırma)'],
    attacks: (atk, mod) => [
      `Fire Bolt (Cantrip): ${fmtMod(atk)} to hit, 2d10 ateş hasarı (120 ft)`,
      `Asa (Quarterstaff): ${fmtMod(atk - 1)} to hit, 1d6${fmtMod(mod)} ezici hasar (5 ft)`,
    ],
    spells: (dc, atk, cr) => [
      `Spell Save DC ${dc} • Büyü Saldırısı ${fmtMod(atk)}`,
      'Cantrips: Fire Bolt, Mage Hand, Ray of Frost',
      '1. Seviye (4 slot): Shield, Magic Missile, Detect Magic, Mage Armor',
      ...(cr >= 2 ? ['2. Seviye (3 slot): Misty Step, Hold Person, Scorching Ray'] : []),
      ...(cr >= 4 ? ['3. Seviye (2 slot): Counterspell, Fireball (8d6), Summon Fey'] : []),
    ],
    traits: [
      'Büyü Odaklanması: Konsantrasyon testlerinde Avantaj.',
      'Gizemli Kütüphane: Eski rün ve tılsımlar konusunda ansiklopedik bilgi.',
    ],
    lootPool: ['Büyü kitabı (Spellbook)', 'Kristal odak küresi', 'Spell Scroll (2. Seviye) & 4d10 gp'],
  },
  {
    id: 'bard_diplomat',
    label: 'Ozan / Hitabet Ustası',
    icon: '🎻',
    color: '#ec4899',
    primary: 'CHA',
    secondary: 'DEX',
    armorDesc: 'Zarif Deri Zırh',
    baseAc: 13,
    skills: ['Persuasion (İkna)', 'Performance (Sahne)', 'Deception (Aldatma)'],
    attacks: (atk, mod) => [
      `İnce Kılıç (Rapier): ${fmtMod(atk)} to hit, 1d8${fmtMod(mod)} delici (5 ft)`,
      `Vicious Mockery: WIS Save, 2d4 psişik + Dezavantaj (60 ft)`,
    ],
    spells: (dc, atk, cr) => [
      `Spell Save DC ${dc} • Büyü Saldırısı ${fmtMod(atk)}`,
      'Cantrips: Vicious Mockery, Minor Illusion, Prestidigitation',
      '1. Seviye (4 slot): Healing Word, Charm Person, Dissonant Whispers, Faerie Fire',
      ...(cr >= 2 ? ['2. Seviye (3 slot): Shatter, Suggestion, Invisibility'] : []),
    ],
    traits: [
      'Bardic Inspiration (3/Gün): Müttefiklere bonus aksiyonla 1d8 ilham zarı verir.',
    ],
    lootPool: ['Usta işi lavta / keman', '3d10 gp', 'Soyluların balo davetiyesi'],
  },
  {
    id: 'merchant',
    label: 'Kervan Tüccarı / Simsar',
    icon: '💰',
    color: '#eab308',
    primary: 'CHA',
    secondary: 'INT',
    armorDesc: 'Zırhlı İpek Yelek',
    baseAc: 12,
    skills: ['Persuasion (İkna)', 'Deception (Aldatma)', 'Insight (Sezgi)'],
    attacks: (atk, mod) => [
      `Gizli Hançer: ${fmtMod(atk)} to hit, 1d4${fmtMod(mod)} delici hasar (5 ft)`,
      `Hafif Arbalet: ${fmtMod(atk)} to hit, 1d8${fmtMod(mod)} delici hasar (80/320 ft)`,
    ],
    traits: [
      'Keskin Pazarlıkçı: Eşyaların gerçek değerini saniyeler içinde hesaplar.',
      'Kervan Bağlantıları: Nadir malzeme veya kaçak geçit ayarlayabilir.',
    ],
    lootPool: ['5d12 gp + ticaret senedi', 'Nadir baharat kesesi', 'Sahte gümüş sikke testi için terazi'],
  },
  {
    id: 'rogue_guild',
    label: 'Gölge Loncası Casusu',
    icon: '🗡️',
    color: '#e11d48',
    primary: 'DEX',
    secondary: 'INT',
    armorDesc: 'Studded Leather (Çivili Deri)',
    baseAc: 15,
    skills: ['Stealth (Gizlilik)', 'Sleight of Hand (El Çabukluğu)', 'Deception (Aldatma)'],
    attacks: (atk, mod, cr) => [
      `Zehirli Kısa Kılıç: ${fmtMod(atk)} to hit, 1d6${fmtMod(mod)} psişik/delici + ${Math.max(1, Math.ceil(cr / 2))}d6 Sneak Attack (5 ft)`,
      `El Arbaleti (Hand Crossbow): ${fmtMod(atk)} to hit, 1d6${fmtMod(mod)} delici (30/120 ft)`,
    ],
    traits: [
      'Sneak Attack (1/Tur): Avantajlı saldırıda ekstra gizli saldırı hasarı vurur.',
    ],
    lootPool: ['Thieves\' Tools (Maymuncuk seti)', '1 şişe temel zehir (DC 13 CON)', '3d10 gp'],
  },
  {
    id: 'cleric_healer',
    label: 'Tapınak Rahibi / Şifacı',
    icon: '✨',
    color: '#10b981',
    primary: 'WIS',
    secondary: 'CHA',
    armorDesc: 'Scale Mail + Kutsal Kalkan',
    baseAc: 15,
    skills: ['Medicine (Tıp)', 'Religion (Din)', 'Insight (Sezgi)'],
    attacks: (atk, mod) => [
      `Kutsal Gürz (Mace): ${fmtMod(atk)} to hit, 1d6${fmtMod(mod)} ezici + 1d4 radiant (5 ft)`,
      `Sacred Flame: DEX Save, 2d8 radiant hasar (60 ft)`,
    ],
    spells: (dc, atk, cr) => [
      `Spell Save DC ${dc} • Büyü Saldırısı ${fmtMod(atk)}`,
      'Cantrips: Sacred Flame, Guidance, Thaumaturgy, Spare the Dying',
      '1. Seviye (4 slot): Cure Wounds, Healing Word, Bless, Guiding Bolt',
      ...(cr >= 2 ? ['2. Seviye (3 slot): Lesser Restoration, Spiritual Weapon'] : []),
      ...(cr >= 4 ? ['3. Seviye (2 slot): Revivify, Spirit Guardians'] : []),
    ],
    traits: [
      'Kutsal Dokunuş: Hastalık ve zehir teşhisinde Avantaj.',
      'Turn Undead (1/Kısa Dinlenme): 30 ft içindeki müttefikleri korur veya hortlakları kovar.',
    ],
    lootPool: ['Gümüş kutsal sembol', '2x Potion of Healing', '2d10 gp bağış kesesi'],
  },
  {
    id: 'ranger_scout',
    label: 'Orman Gözcüsü',
    icon: '🏹',
    color: '#059669',
    primary: 'DEX',
    secondary: 'WIS',
    armorDesc: 'Deri Zırh & Kamuflaj Pelerini',
    baseAc: 14,
    skills: ['Survival (Hayatta Kalma)', 'Nature (Doğa)', 'Stealth (Gizlilik)', 'Perception (Algı)'],
    attacks: (atk, mod, cr) => [
      `Uzun Yay (Longbow): ${fmtMod(atk)} to hit, 1d8${fmtMod(mod)} delici (150/600 ft)${cr >= 3 ? ' — Multiattack (2x)' : ''}`,
      `Av Bıçağı (Shortsword): ${fmtMod(atk)} to hit, 1d6${fmtMod(mod)} delici + 1d4 psişik (5 ft)`,
    ],
    traits: [
      'Keskin Göz & Kulak: Görme ve duyma Perception testlerinde Avantaj.',
    ],
    lootPool: ['20 ok + 3 gümüş uçlu ok', 'Bölge haritası', 'Şifalı ot kesesi & 2d8 gp'],
  },
  {
    id: 'alchemist',
    label: 'Simyacı / İksir Ustası',
    icon: '⚗️',
    color: '#06b6d4',
    primary: 'INT',
    secondary: 'DEX',
    armorDesc: 'Koruyucu Simyacı Önlüğü',
    baseAc: 12,
    skills: ['Arcana (Büyü İlmi)', 'Nature (Doğa)', 'Medicine (Tıp)'],
    attacks: (atk) => [
      `Asit Şişesi (Acid Vial): ${fmtMod(atk)} to hit, 2d6 asit hasarı (20/60 ft)`,
      `Alchemist's Fire: ${fmtMod(atk)} to hit, 1d6 ateş + her tur 1d4 yanma (20/60 ft)`,
    ],
    traits: [
      'Zehir Direnci: Zehir kurtarma atışlarında Avantaj.',
    ],
    lootPool: ['Alchemist\'s Supplies', '1x Potion of Healing + 1x Antitoxin', '3d10 gp'],
  },
  {
    id: 'noble',
    label: 'Soylu / Diplomat / Vali',
    icon: '👑',
    color: '#a855f7',
    primary: 'CHA',
    secondary: 'INT',
    armorDesc: 'Zarif İpek + Gizli Mithral Gömlek',
    baseAc: 14,
    skills: ['Persuasion (İkna)', 'History (Tarih)', 'Deception (Aldatma)', 'Insight (Sezgi)'],
    attacks: (atk, mod) => [
      `İnce Kılıç (Rapier): ${fmtMod(atk)} to hit, 1d8${fmtMod(mod)} delici hasar (5 ft)`,
    ],
    traits: [
      'Parry (Reaksiyon): Yakın dövüş saldırısına karşı AC\'sine +2 ekleyebilir.',
      'Siyasi Nüfuz: Şehir kapılarını, mahkemeleri ve muhafızları etkileyebilir.',
    ],
    lootPool: ['Altın mühür yüzüğü (75 gp)', '6d12 gp', 'Soylu geçiş fermanı'],
  },
];

const GOKTURK_FIRST = ['Alparslan', 'Tuğrul', 'Bumin', 'Kürşad', 'Bilge', 'İstemi', 'Tarkan', 'İlteriş', 'Aybike', 'Tomris', 'Selcen', 'Börte', 'Umay', 'Gökçe', 'Oğuz', 'Sancar', 'Korkut', 'Bayındır', 'Kutluğ', 'Asena', 'Almila', 'İlbilge', 'Kaan', 'Timur', 'Yavuz', 'Ertuğrul', 'Çağrı', 'Sungur', 'İpek', 'Nilüfer'];
const GOKTURK_LAST = ['Demirkan', 'Börüoğlu', 'Ergenekon', 'Altınel', 'Kızılkurt', 'Göktaş', 'Yıldırım', 'Karael', 'Taşyürek', 'Bozkurt', 'Kayaalp', 'Sarıçelik', 'Akdoğan', 'Karahan', 'Yalçınkaya', 'Bozdoğan', 'Tanyeli', 'Kılıçarslan', 'Dağdelen', 'Gümüşok'];

const RACE_NAMES: Record<string, { first: string[]; last: string[] }> = {
  Human: {
    first: ['Alden', 'Rowan', 'Garrick', 'Mirella', 'Cedric', 'Talia', 'Bram', 'Isolde', 'Edric', 'Helena', 'Marcus', 'Freya', 'Henrik', 'Clara', 'Bastian', 'Nadia'],
    last: ['Kuzgun', 'Fırtına', 'Karaorman', 'Şafak', 'Demirbilek', 'Taşköprü', 'Külhan', 'Gümüşyay', 'Yelken', 'Bozkır'],
  },
  Elf: {
    first: ['Aelar', 'Sylvaria', 'Theren', 'Caelynn', 'Faelar', 'Lia', 'Galinndan', 'Naivara', 'Soveliss', 'Xanaphia', 'Thamior', 'Keyleth'],
    last: ['Amastacia', 'Galanodel', 'Holimion', 'Liadon', 'Siannodel', 'Ayışığı', 'Yıldızdalı', 'Gümüşyaprak'],
  },
  Dwarf: {
    first: ['Thorin', 'Brynja', 'Baern', 'Dagnal', 'Flint', 'Helja', 'Kildrak', 'Liftrasa', 'Orsik', 'Riswynn', 'Tordek', 'Vistra'],
    last: ['Demirçekiç', 'Taşsakal', 'Örsdöven', 'Ateşocağı', 'Kayaçene', 'Altındamar', 'Buzkalkan', 'Balderk'],
  },
  Halfling: {
    first: ['Milo', 'Bree', 'Cade', 'Lidda', 'Corrin', 'Merla', 'Garret', 'Seraphina', 'Lyle', 'Verna', 'Roscoe', 'Shaena'],
    last: ['Tealeaf', 'Goodbarrel', 'Yeşiltepe', 'Fırınkokusu', 'Hızlıadım', 'Çayırgülü', 'Thorngage', 'Underbough'],
  },
  Dragonborn: {
    first: ['Arjhan', 'Akra', 'Balasar', 'Biri', 'Donaar', 'Farideh', 'Ghesh', 'Kava', 'Medrash', 'Sora', 'Rhogar', 'Thava'],
    last: ['Kızılpul', 'Fırtınakanat', 'Külpençe', 'Altınalev', 'Clethtinthiallor', 'Kerrhylon', 'Verthisathurgiesh', 'Demirnefes'],
  },
  Gnome: {
    first: ['Alston', 'Bimpnottin', 'Boddynock', 'Ellywick', 'Fonkin', 'Nissa', 'Orryn', 'Shamil', 'Sindri', 'Zook', 'Wrenn', 'Loopmottin'],
    last: ['Çarkçı', 'Kıvılcım', 'Beren', 'Nackle', 'Scheppen', 'Timbers', 'Mercekli', 'Turen'],
  },
  'Half-Elf': {
    first: ['Kaelen', 'Elara', 'Varian', 'Sera', 'Corvus', 'Lyra', 'Alistair', 'Elowen', 'Ronan', 'Sylvi', 'Darian', 'Mira'],
    last: ['Alacakaranlık', 'Yelkovan', 'Rüzgârkesen', 'Gümüşiz', 'Kuzeyyıldızı', 'Sınırgezen', 'Vadi', 'Gölgedal'],
  },
  'Half-Orc': {
    first: ['Dench', 'Baggi', 'Feng', 'Emen', 'Gell', 'Kansif', 'Holg', 'Myev', 'Krusk', 'Ovak', 'Ront', 'Vola'],
    last: ['Kırıkdiş', 'Kanbalta', 'Kemikkıran', 'Demiryumruk', 'Külboğaz', 'Gürses', 'Taşomuz', 'Savaşyarası'],
  },
  Tiefling: {
    first: ['Akmenos', 'Akta', 'Damakos', 'Bryseis', 'Ekemon', 'Kallista', 'Mordai', 'Nemeia', 'Orianna', 'Therai', 'Kairon', 'Rieta'],
    last: ['Kıvılcım', 'Gölgeli', 'Yemin', 'Keder', 'Sükûnet', 'Kızılboynuz', 'Duman', 'Tövbe', 'Alevsöz'],
  },
};

const APPEARANCES = [
  'Sol kaşının üzerinde eski bir kılıç izi ve gümüş tokalı pelerin taşır.',
  'Gözleri kehribar rengindedir; parmaklarında birden fazla oyma yüzük parlar.',
  'Saçları örülüdür, omuzlarında seyahatten yıpranmış koyu bir kürk vardır.',
  'Uzun boylu, dimdik duruşlu; belinde her zaman parlatılmış küçük bir pusula asılıdır.',
  'Kısa ama yapılı; sürekli gülümseyen kırışık gözleri ve mürekkepli parmakları vardır.',
  'Kapüşonlu koyu cüppesinin altından eski rünlerle işlenmiş bir kolye görünür.',
  'Bir kulağının ucu eksiktir; kollarını sıvadığında soluk denizci dövmeleri seçilir.',
  'Gümüş teller düşmüş gür sakalı, tertemiz ütülü yeleği ve tek camlı gözlüğü vardır.',
  'Yüzünde hafif çiçek bozuğu izleri, sırtında ise yağlı bezle sarılı uzun bir paket taşır.',
  'Bakır kızılı saçları dağınıktır; çizme topuklarında kurumuş kırmızı toprak kalıntıları vardır.',
  'Sol elinde deriden bir eldiven hiç çıkmaz; çenesinde belirgin bir gamze bulunur.',
  'Geniş kenarlı yıpranmış bir şapka takar, kemerinde üç küçük cam şişe şıngırdar.',
  'Zayıf ve kemikli bir yüzü, keskin gri gözleri ve yakasında solmuş bir lonca rozeti vardır.',
  'Bileklerinde ince pirinç halhallar ve omuzunda sürekli tırmanan uysal bir gelincik taşır.',
  'Ağır yürüyüşlü, nasırlı elleri kömür karası; boynunda ufak bir demir tılsım asılıdır.',
  'Gözlerinin altında derin uykusuzluk halkaları ve cebinden taşan katlı harita parçaları vardır.',
  'Parlak bordo bir kaftan giyer; her hareketinde hafif karanfil ve sedir kokusu yayılır.',
  'Alnında eski bir yanık izi, belinde ise kabzası sargılı kısa bir kama durur.',
  'Bembeyaz saçlarına rağmen sesi genç ve dinamiktir; yakasında kurumuş bir lavanta dalı taşır.',
  'İri yapılı, neşeli yüzlü; önlüğünün cepleri çivi, ip ve tuhaf anahtarlarla doludur.',
  'İki gözü farklı renktedir (biri ela, biri buz mavisi); omuzları hafifçe öne eğiktir.',
  'Sade gri yün pelerininin kenarları ince altın iplikle yeniden dikilmiştir.',
  'Sürekli temizlediği bronz bir cep saati taşır; dik bakışları insanı huzursuz eder.',
  'Dişlerinden biri altın kaplamadır; konuşurken ellerini geniş hareketlerle kullanır.',
];

const MANNERISMS = [
  'Konuşurken sürekli bir gümüş sikkeyi parmaklarının arasında çevirir.',
  'Cümlelere başlamadan önce kısık sesle etrafı süzer ve mırıldanır.',
  'Her sohbete eski bir atasözü veya destan dizesi sıkıştırır.',
  'Sinirlendiğinde masaya ritmik şekilde parmaklarıyla vurur.',
  'Yabancılara hep takma isimler takar ve gür bir kahkaha atar.',
  'Sürekli piposunu yakmaya çalışır ve yavaş, ölçülü konuşur.',
  'Bir şey düşünürken kaşını kaşır ve kendi kendine sayılar mırıldanır.',
  'Karşısındakinin gözlerine değil, ayakkabılarına veya silahlarına bakarak konuşur.',
  'Sık sık boğazını temizler ve her cümlenin sonunu "anladın mı?" diye bağlar.',
  'Cebinden çıkardığı kuru üzüm veya fındığı konuşurken durmadan atıştırır.',
  'Önemli bir şey söylerken sesi bir anda aşırı yükselir, sonra hemen normale döner.',
  'Hiç acele etmez; bir soruya cevap vermeden önce mutlaka üç saniye susar.',
  'Sürekli küçük bir deftere duyduğu isimleri ve fiyatları not alır.',
  'Konuşurken bıçağıyla bir tahta parçasını yontar, gözünü elinden ayırmaz.',
  'İsimleri sürekli karıştırır ama yüzleri ve borçları asla unutmaz.',
  'Güldüğünde ses çıkarmaz, sadece omuzları sarsılır.',
  'Her yeni tanıştığı kişiye memleketinin havasını ve yemeğini sorar.',
  'Sözü kesildiğinde hiç kızmaz ama cümlesine en başından kelimesi kelimesine tekrar başlar.',
  'Ellerini arkasında bağlayıp odada küçük daireler çizerek konuşur.',
  'Konuşurken kadehini veya kupasını sürekli parmak uçlarıyla döndürür.',
  'Tehlike sezdiğinde ıslık çalmaya başlar.',
  'Her fırsatta küçük bahislere girer ("5 gümüşüne iddiaya girerim...").',
  'Kısa, askeri emir gibi cümleler kurar; gereksiz sıfat kullanmaz.',
  'Sohbetin ortasında alakasız bir eski anısını hatırlayıp gülümser.',
];

const SECRETS = [
  'Aslında yeraltı Gölge Loncasına her hafta şifreli bilgi satıyor.',
  'Yıllar önce lanetli bir kalıntıyı sakladı; şimdi peşinde gizemli ödül avcıları var.',
  'Bölgedeki kayıp yolcuların nereye götürüldüğünü gördü ama konuşmaya korkuyor.',
  'Sürgün edilmiş köklü bir soylu hanedanın gizli varisi.',
  'Gece yarısı eski harabelerde yasak büyü parşömenleri topluyor.',
  'Büyük bir borç içinde; partinin lehine ya da aleyhine kolayca taraf değiştirebilir.',
  'Şehir muhafızlarının aradığı eski bir kaçakçılık ortağını bodrumunda saklıyor.',
  'Aslında kendi mesleğinde sahtekâr; belgelerini ölen bir ustadan devralmış.',
  'Kasabanın suyuna karışan tuhaf maddenin kaynağını biliyor ama susturulmuş.',
  'Yıllar önce yanlış bir tanıklık yüzünden masum birinin hapse girmesine sebep oldu.',
  'Gizlice rakip şehrin elçisiyle mektuplaşıyor ve barış anlaşmasını sabote etmeye çalışıyor.',
  'Evinin altında kimsenin bilmediği, doğrudan sur dışına açılan eski bir tünel var.',
  'Büyü yapma yeteneği var ama yerel halktan çekindiği için bunu tamamen gizliyor.',
  'Bir zamanlar ünlü bir paralı asker birliğinin tek hayatta kalan üyesiydi.',
  'En yakın dostunun aslında bir taklitçi (Doppelganger) olduğundan şüpheleniyor.',
  'Tüccar loncasının kasasından zimmetine para geçirdi; denetim yaklaşıyor.',
  'Kayıp kardeşini bulabilmek için tehlikeli bir tarikatla tek seferlik anlaşma yaptı.',
  'Sahip olduğu en değerli aile yadigârı aslında çalıntı ve gerçek sahibi şehirde.',
  'Gece rüyalarında yaklaşan bir felaketi görüyor ama kimse ona inanmıyor.',
  'Vergi memuruna rüşvet vererek yasak simya malzemeleri sokuyor.',
  'Yıllar önce bir canavarla anlaşma yapıp köyünü kurtardı; bedel ödeme vakti geldi.',
  'Aslında emekli bir kraliyet casusu; hâlâ eski şifre defterini saklıyor.',
  'Kasabadaki en sevilen hayırseverin karanlık işlerini kanıtlayan bir mektuba sahip.',
  'Bir lanet yüzünden gün batımından sonra uykuya dalamıyor.',
];

const PLOT_HOOKS = [
  'Kuzeydeki eski taş köprüde kaybolan kervanını bulacak cesur maceracılara 150 gp ödül vadediyor.',
  'Terk edilmiş gözetleme kulesinden getirilmesi gereken mühürlü bir sandık için gizli bir iş teklif ediyor.',
  'Kasabadaki bir soylunun aslında kılık değiştirmiş bir kült lideri olduğundan şüpheleniyor.',
  'Eski bir haritanın yarısına sahip; diğer yarısını bulurlarsa hazineyi paylaşmaya hazır.',
  'Bu gece handa gerçekleşecek gizli bir suikast girişimini tesadüfen duymuş.',
  'Maden ocağının alt galerisinde kazma sesine benzer garip yankılar duyulduğunu anlatıyor.',
  'Kayıp çırağının son görüldüğü bataklık harabesine girecek bir ekip arıyor.',
  'Şehir dışındaki eski değirmende geceleri mor ışıklar yandığını söylüyor.',
  'Bir kuryenin düşürdüğü şifreli mektubu bulmuş; kime teslim edeceğini bilmiyor.',
  'Yakındaki köyde tüm köpekler ve atlar üç gündür kuzeye bakıp huysuzlanıyor.',
  'Mezarlık bekçisi dün gece eski anıt mezarın kapısının içeriden kırıldığını görmüş.',
  'Nehirdeki balıkçılar ağlarına eski bir bronz miğfer ve tuhaf bir tılsım takıldığını söylüyor.',
  'Bir simyacının laboratuvarından kaçan görünmez bir yaratık ambarları talan ediyor.',
  'İki rakip lonca arasındaki gizli buluşmaya tarafsız koruma olarak katılacak yabancılar arıyor.',
  'Dağ geçidindeki kervansaraydan iki haftadır tek bir haber bile gelmedi.',
  'Eski bir ozanın kayıp defterini bulana nadir bir büyülü tılsım vadediyor.',
  'Limana yanaşan sahipsiz bir geminin güvertesinde kimse yok ama fenerleri hâlâ yanıyor.',
  'Yerel lordun av köpekleri ormanda dev pençe izleri buldu; ödül ilanı asılacak.',
  'Tapınağın mahzenindeki mühürlü kapıdan soğuk bir rüzgâr sızmaya başlamış.',
  'Pazarda satılan ucuz bir gümüş yüzük alan herkes aynı kâbusu görmeye başlamış.',
];

export const NPC_CR_OPTIONS: { cr: string; num: number; xp: number; prof: number }[] = [
  { cr: '0', num: 0, xp: 10, prof: 2 },
  { cr: '1/8', num: 0.125, xp: 25, prof: 2 },
  { cr: '1/4', num: 0.25, xp: 50, prof: 2 },
  { cr: '1/2', num: 0.5, xp: 100, prof: 2 },
  { cr: '1', num: 1, xp: 200, prof: 2 },
  { cr: '2', num: 2, xp: 450, prof: 2 },
  { cr: '3', num: 3, xp: 700, prof: 2 },
  { cr: '4', num: 4, xp: 1100, prof: 2 },
  { cr: '5', num: 5, xp: 1800, prof: 3 },
  { cr: '7', num: 7, xp: 2900, prof: 3 },
  { cr: '10', num: 10, xp: 5900, prof: 4 },
  { cr: '12', num: 12, xp: 8400, prof: 4 },
  { cr: '15', num: 15, xp: 13000, prof: 5 },
];

type AbilityKey = 'STR' | 'DEX' | 'CON' | 'INT' | 'WIS' | 'CHA';
type Archetype = 'urban' | 'martial' | 'arcane' | 'underworld' | 'trade' | 'wilderness' | 'noble' | 'faith';

const SKILL_ABILITY: Record<string, AbilityKey> = {
  Athletics: 'STR',
  Acrobatics: 'DEX',
  'Sleight of Hand': 'DEX',
  Stealth: 'DEX',
  Arcana: 'INT',
  History: 'INT',
  Investigation: 'INT',
  Nature: 'INT',
  Religion: 'INT',
  'Animal Handling': 'WIS',
  Insight: 'WIS',
  Medicine: 'WIS',
  Perception: 'WIS',
  Survival: 'WIS',
  Deception: 'CHA',
  Intimidation: 'CHA',
  Performance: 'CHA',
  Persuasion: 'CHA',
};

const ROLE_META: Record<string, { archetype: Archetype; armorType: 'none' | 'light' | 'medium' | 'heavy'; hitDie: number; alignWeights: string[] }> = {
  innkeeper: { archetype: 'urban', armorType: 'none', hitDie: 8, alignWeights: ['Neutral Good (Nötr İyi)', 'True Neutral (Tam Nötr)', 'Chaotic Good (Kaotik İyi)', 'Lawful Neutral (Kuralcı Nötr)'] },
  guard_captain: { archetype: 'martial', armorType: 'heavy', hitDie: 10, alignWeights: ['Lawful Good (Kuralcı İyi)', 'Lawful Neutral (Kuralcı Nötr)', 'Lawful Evil (Kuralcı Kötü)'] },
  blacksmith: { archetype: 'urban', armorType: 'light', hitDie: 10, alignWeights: ['Lawful Neutral (Kuralcı Nötr)', 'Neutral Good (Nötr İyi)', 'True Neutral (Tam Nötr)'] },
  arcane_mage: { archetype: 'arcane', armorType: 'light', hitDie: 6, alignWeights: ['True Neutral (Tam Nötr)', 'Lawful Neutral (Kuralcı Nötr)', 'Chaotic Neutral (Kaotik Nötr)', 'Neutral Good (Nötr İyi)'] },
  bard_diplomat: { archetype: 'urban', armorType: 'light', hitDie: 8, alignWeights: ['Chaotic Good (Kaotik İyi)', 'Chaotic Neutral (Kaotik Nötr)', 'Neutral Good (Nötr İyi)'] },
  merchant: { archetype: 'trade', armorType: 'light', hitDie: 8, alignWeights: ['True Neutral (Tam Nötr)', 'Lawful Neutral (Kuralcı Nötr)', 'Neutral Evil (Nötr Kötü)', 'Chaotic Neutral (Kaotik Nötr)'] },
  rogue_guild: { archetype: 'underworld', armorType: 'light', hitDie: 8, alignWeights: ['Chaotic Neutral (Kaotik Nötr)', 'Neutral Evil (Nötr Kötü)', 'Chaotic Evil (Kaotik Kötü)', 'True Neutral (Tam Nötr)'] },
  cleric_healer: { archetype: 'faith', armorType: 'medium', hitDie: 8, alignWeights: ['Lawful Good (Kuralcı İyi)', 'Neutral Good (Nötr İyi)', 'Lawful Neutral (Kuralcı Nötr)'] },
  ranger_scout: { archetype: 'wilderness', armorType: 'light', hitDie: 10, alignWeights: ['Neutral Good (Nötr İyi)', 'Chaotic Good (Kaotik İyi)', 'True Neutral (Tam Nötr)'] },
  alchemist: { archetype: 'arcane', armorType: 'none', hitDie: 6, alignWeights: ['True Neutral (Tam Nötr)', 'Chaotic Neutral (Kaotik Nötr)', 'Neutral Good (Nötr İyi)'] },
  noble: { archetype: 'noble', armorType: 'medium', hitDie: 8, alignWeights: ['Lawful Neutral (Kuralcı Nötr)', 'Lawful Evil (Kuralcı Kötü)', 'Lawful Good (Kuralcı İyi)', 'Neutral Evil (Nötr Kötü)'] },
};

const MOTIVATIONS: Record<Archetype, string[]> = {
  urban: ['Dükkanını ve mahallesini dış baskılardan ayakta tutmak.', 'Lonca borcunu kapatıp kendi sözünün geçtiği bir yer kurmak.', 'Kasabadaki sıradan insanların hakkını sessizce korumak.'],
  martial: ['Garnizon disiplinini bozmadan sınır güvenliğini sağlamak.', 'Eski bir yenilginin lekesini onurlu bir zaferle silmek.', 'Üst rütbeli bir komutanın yozlaşmasını kanıtlamak.'],
  arcane: ['Kayıp bir büyü kuramını kanıtlayacak antik metni bulmak.', 'Kontrolsüz bir büyülü sızıntıyı şehir duymadan mühürlemek.', 'Akademi kurulunda kendi araştırmasını kabul ettirmek.'],
  underworld: ['Lonca içindeki rakibini saf dışı bırakıp bölgeyi devralmak.', 'Eski bir suç ortağını yakalanmadan sınır dışına çıkarmak.', 'Tek bir büyük vurgunla yeraltı dünyasından çekilmek.'],
  trade: ['Kuzey geçidindeki yeni ticaret tekelini ilk kuran olmak.', 'Kayıp kervanının sigorta zararını kurtaracak nadir mal bulmak.', 'Rakip tüccar evinin kaçakçılık ağını ortaya çıkarmak.'],
  wilderness: ['Ormanın dengesini bozan yabancı yaratığın izini sürmek.', 'Sınır köylerine yaklaşan tehlikeyi zamanında haber vermek.', 'Kaybolan bir keşif kolunun son kamp yerini bulmak.'],
  noble: ['Hanesinin zayıflayan siyasi nüfuzunu yeni bir ittifakla güçlendirmek.', 'Konseydeki rakibinin gizli mali açığını ele geçirmek.', 'Bölgedeki vergi isyanını kan dökülmeden bastırmak.'],
  faith: ['Tapınağın unutulmuş kutsal emanetini geri getirmek.', 'Salgının kaynağını bulup yoksul mahalleyi iyileştirmek.', 'İnanç içinde büyüyen karanlık sapmayı içeriden durdurmak.'],
};

const BONDS: Record<Archetype, string[]> = {
  urban: ['Çırağını kendi çocuğu gibi korur.', 'Hanın/atölyenin temeli dedesinden kalma tek mirastır.'],
  martial: ['Eski bölüğünden sağ kalan iki silah arkadaşına can borçludur.', 'Taşıdığı kılıç düşmüş bir komutanın emanetidir.'],
  arcane: ['Bir zamanlar öğrencisi olan kayıp bir büyücüyü hâlâ arar.', 'Not defterinde yılların araştırması kayıtlıdır; onsuz yola çıkmaz.'],
  underworld: ['Şehir dışındaki hasta kardeşine gizlice para gönderir.', 'Kendisine ilk şansı veren yaşlı kaçakçıya sadıktır.'],
  trade: ['Aile kervanının itibarı her türlü kârdan önce gelir.', 'Kuzey limanındaki eski ortağıyla yazılı olmayan bir yemini vardır.'],
  wilderness: ['Sınır korusundaki yaşlı kurdu yıllardır kendi gölgesi gibi bilir.', 'Köyün şifacısına her mevsim nadir ot getirir.'],
  noble: ['Hanesinin küçük varisini saray entrikalarından uzak tutmaya çalışır.', 'Eski sütannesi onun güvendiği tek sırdaştır.'],
  faith: ['Tapınağın yetimhanesindeki çocukların geleceğini omuzlar.', 'Gençliğinde hayatını kurtaran gezgin rahibin yolunu sürdürür.'],
};

const FLAWS_BY_AXIS: Record<'good' | 'neutral' | 'evil', string[]> = {
  good: ['Tehlikeyi küçümseyip yardıma muhtaç herkese fazla çabuk güvenir.', 'Kendi ilkelerinden ödün vermemek için pratik çözümleri reddeder.', 'Başkalarının yükünü sırtlanıp kendi sınırını gizler.'],
  neutral: ['Kendi çıkarı tehlikeye girmedikçe taraf seçmekten kaçınır.', 'İnsanları önce cüzdanına ve faydasına göre tartar.', 'Aşırı temkinli olduğu için kritik anlarda karar geciktirir.'],
  evil: ['Güçsüz gördüğü kişileri araç olarak kullanmakta tereddüt etmez.', 'Kibri yüzünden kendinden daha kurnaz rakipleri hafife alır.', 'Eski bir kini asla unutmaz ve intikam için uzun planlar kurar.'],
};

const TAGGED_SECRETS: { text: string; tags: Archetype[] }[] = [
  { text: SECRETS[0], tags: ['underworld', 'urban', 'trade'] },
  { text: SECRETS[1], tags: ['arcane', 'faith', 'wilderness'] },
  { text: SECRETS[2], tags: ['urban', 'wilderness', 'trade'] },
  { text: SECRETS[3], tags: ['noble', 'urban'] },
  { text: SECRETS[4], tags: ['arcane', 'underworld'] },
  { text: SECRETS[5], tags: ['trade', 'urban', 'noble'] },
  { text: SECRETS[6], tags: ['underworld', 'urban', 'martial'] },
  { text: SECRETS[7], tags: ['urban', 'arcane', 'faith'] },
  { text: SECRETS[8], tags: ['urban', 'faith', 'arcane'] },
  { text: SECRETS[9], tags: ['martial', 'noble', 'faith'] },
  { text: SECRETS[10], tags: ['noble', 'underworld'] },
  { text: SECRETS[11], tags: ['urban', 'underworld', 'trade'] },
  { text: SECRETS[12], tags: ['arcane', 'urban'] },
  { text: SECRETS[13], tags: ['martial', 'wilderness'] },
  { text: SECRETS[14], tags: ['noble', 'urban', 'arcane'] },
  { text: SECRETS[15], tags: ['trade', 'noble'] },
  { text: SECRETS[16], tags: ['faith', 'underworld', 'urban'] },
  { text: SECRETS[17], tags: ['noble', 'trade', 'underworld'] },
  { text: SECRETS[18], tags: ['faith', 'arcane', 'wilderness'] },
  { text: SECRETS[19], tags: ['arcane', 'trade', 'underworld'] },
  { text: SECRETS[20], tags: ['wilderness', 'martial', 'faith'] },
  { text: SECRETS[21], tags: ['martial', 'noble', 'underworld'] },
  { text: SECRETS[22], tags: ['noble', 'urban', 'trade'] },
  { text: SECRETS[23], tags: ['arcane', 'faith', 'wilderness'] },
];

const TAGGED_HOOKS: { text: string; tags: Archetype[] }[] = [
  { text: PLOT_HOOKS[0], tags: ['trade', 'martial', 'wilderness'] },
  { text: PLOT_HOOKS[1], tags: ['noble', 'underworld', 'trade'] },
  { text: PLOT_HOOKS[2], tags: ['noble', 'faith', 'underworld'] },
  { text: PLOT_HOOKS[3], tags: ['trade', 'underworld', 'wilderness'] },
  { text: PLOT_HOOKS[4], tags: ['urban', 'underworld', 'martial'] },
  { text: PLOT_HOOKS[5], tags: ['urban', 'wilderness', 'martial'] },
  { text: PLOT_HOOKS[6], tags: ['arcane', 'wilderness', 'urban'] },
  { text: PLOT_HOOKS[7], tags: ['arcane', 'faith', 'urban'] },
  { text: PLOT_HOOKS[8], tags: ['underworld', 'noble', 'urban'] },
  { text: PLOT_HOOKS[9], tags: ['wilderness', 'faith'] },
  { text: PLOT_HOOKS[10], tags: ['faith', 'martial', 'arcane'] },
  { text: PLOT_HOOKS[11], tags: ['arcane', 'trade', 'wilderness'] },
  { text: PLOT_HOOKS[12], tags: ['arcane', 'urban'] },
  { text: PLOT_HOOKS[13], tags: ['trade', 'noble', 'martial'] },
  { text: PLOT_HOOKS[14], tags: ['trade', 'wilderness', 'martial'] },
  { text: PLOT_HOOKS[15], tags: ['urban', 'arcane'] },
  { text: PLOT_HOOKS[16], tags: ['trade', 'martial', 'arcane'] },
  { text: PLOT_HOOKS[17], tags: ['wilderness', 'martial', 'noble'] },
  { text: PLOT_HOOKS[18], tags: ['faith', 'arcane'] },
  { text: PLOT_HOOKS[19], tags: ['trade', 'arcane', 'urban'] },
];

function alignmentAxis(al: string): 'good' | 'neutral' | 'evil' {
  if (/Good|İyi/i.test(al)) return 'good';
  if (/Evil|Kötü/i.test(al)) return 'evil';
  return 'neutral';
}

function coherentAttitude(al: string, archetype: Archetype): NpcAttitude {
  const axis = alignmentAxis(al);
  if (axis === 'good') return pick(archetype === 'martial' ? ['friendly', 'neutral', 'neutral'] : ['friendly', 'friendly', 'neutral']);
  if (axis === 'evil') return pick(archetype === 'trade' || archetype === 'noble' ? ['greedy', 'suspicious', 'hostile'] : ['hostile', 'suspicious', 'greedy']);
  return pick(archetype === 'trade' ? ['greedy', 'neutral', 'suspicious'] : ['neutral', 'suspicious', 'greedy', 'friendly']);
}

export function generateRandomNpcName(style: NpcNameStyle = 'mixed', raceName?: string): string {
  const useGokturk = style === 'gokturk' || (style === 'mixed' && Math.random() < 0.38);
  if (useGokturk) return `${pick(GOKTURK_FIRST)} ${pick(GOKTURK_LAST)}`;
  const raceKey = raceName ? Object.keys(RACE_NAMES).find((k) => raceName.startsWith(k)) : undefined;
  const pool = (raceKey && RACE_NAMES[raceKey]) || RACE_NAMES.Human;
  return `${pick(pool.first)} ${pick(pool.last)}`;
}

export function generateDnd5eNpc(opts: Partial<NpcGeneratorOptions> = {}): GeneratedNpc5e {
  const raceObj =
    opts.race && opts.race !== 'random'
      ? NPC_5E_RACES.find((r) => r.name === opts.race) || pick([...NPC_5E_RACES])
      : pick([...NPC_5E_RACES]);

  const nameStyle = opts.nameStyle || 'mixed';
  const name =
    opts.customName && opts.customName.trim().length > 0
      ? opts.customName.trim()
      : generateRandomNpcName(nameStyle, raceObj.name);

  const roleObj =
    opts.role && opts.role !== 'random'
      ? NPC_5E_ROLES.find((r) => r.id === opts.role) || pick(NPC_5E_ROLES)
      : pick(NPC_5E_ROLES);

  const meta = ROLE_META[roleObj.id] || { archetype: 'urban' as Archetype, armorType: 'light' as const, hitDie: 8, alignWeights: NPC_5E_ALIGNMENTS };

  const crEntry =
    opts.cr && opts.cr !== 'random'
      ? NPC_CR_OPTIONS.find((c) => c.cr === opts.cr) || pick(NPC_CR_OPTIONS)
      : pick(NPC_CR_OPTIONS.slice(0, 8));

  const alignment =
    opts.alignment && opts.alignment !== 'random'
      ? opts.alignment
      : (Math.random() < 0.78 ? pick(meta.alignWeights) : pick(NPC_5E_ALIGNMENTS));

  const attitude: NpcAttitude =
    opts.attitude && opts.attitude !== 'random'
      ? opts.attitude
      : coherentAttitude(alignment, meta.archetype);

  // 5e CR ölçekli yetenek puanları
  const crBoost = Math.min(7, Math.floor(crEntry.num / 2));
  const baseStats = {
    STR: randInt(9, 13),
    DEX: randInt(9, 13),
    CON: randInt(10, 14),
    INT: randInt(9, 13),
    WIS: randInt(9, 13),
    CHA: randInt(9, 13),
  };
  baseStats[roleObj.primary] = Math.min(22, randInt(14, 16) + crBoost);
  baseStats[roleObj.secondary] = Math.min(20, randInt(12, 15) + Math.floor(crBoost / 2));

  Object.entries(raceObj.bonuses).forEach(([k, bonus]) => {
    const key = k as keyof typeof baseStats;
    baseStats[key] = Math.min(22, baseStats[key] + (bonus || 0));
  });

  const isSmall = raceObj.name.includes('Halfling') || raceObj.name.includes('Gnome');
  const hitDie = isSmall && meta.hitDie > 6 ? 6 : meta.hitDie;
  const dieAvg = hitDie / 2 + 0.5;

  const conMod = modOf(baseStats.CON);
  const dexMod = modOf(baseStats.DEX);
  const wisMod = modOf(baseStats.WIS);
  const primMod = modOf(baseStats[roleObj.primary]);
  const hitDiceCount = Math.max(1, Math.round(1 + crEntry.num * 2.3));
  const hpMax = Math.max(6, Math.round(hitDiceCount * (dieAvg + conMod)));

  // Zırh türüne göre gerçek 5e ZS (AC) hesabı
  const dexAcKatki = meta.armorType === 'heavy' ? 0 : meta.armorType === 'medium' ? Math.min(2, dexMod) : dexMod;
  const ac = Math.min(21, Math.max(10, roleObj.baseAc + Math.max(0, dexAcKatki) + Math.floor(crEntry.num / 5)));
  const atkBonus = crEntry.prof + primMod;
  const spellDc = 8 + crEntry.prof + primMod;

  const savingThrows = [
    `${roleObj.primary} ${fmtMod(primMod + crEntry.prof)}`,
    `${roleObj.secondary} ${fmtMod(modOf(baseStats[roleObj.secondary]) + crEntry.prof)}`,
  ];

  // Her beceriyi kendi gerçek yetenek düzenleyicisiyle hesapla
  const skills = roleObj.skills.map((s) => {
    const eng = s.split(' (')[0].trim();
    const abil = SKILL_ABILITY[eng] || roleObj.primary;
    return `${s} ${fmtMod(modOf(baseStats[abil]) + crEntry.prof)}`;
  });

  const hasPerception = roleObj.skills.some((s) => s.startsWith('Perception'));
  const passivePerception = 10 + wisMod + (hasPerception ? crEntry.prof : 0);
  const baseSense = raceObj.senses.replace(/Pasif Algı \d+/i, '').trim();
  const senses = baseSense ? `${baseSense}, Pasif Algı ${passivePerception}` : `Pasif Algı ${passivePerception}`;

  const spellMode = opts.includeSpells || 'auto';
  let spells: string[] = [];
  if (spellMode === 'no') {
    spells = [];
  } else if (roleObj.spells) {
    spells = roleObj.spells(spellDc, atkBonus, crEntry.num);
  } else if (spellMode === 'yes') {
    spells = [
      `Spell Save DC ${spellDc} • Büyü Saldırısı ${fmtMod(atkBonus)}`,
      'Cantrips: Fire Bolt, Prestidigitation',
      '1. Seviye (3 slot): Shield, Cure Wounds, Magic Missile',
      ...(crEntry.num >= 3 ? ['2. Seviye (2 slot): Misty Step, Hold Person'] : []),
    ];
  }

  const axis = alignmentAxis(alignment);
  const motivation = pick(MOTIVATIONS[meta.archetype]);
  const bond = pick(BONDS[meta.archetype]);
  const flaw = pick(FLAWS_BY_AXIS[axis]);
  const secretPool = TAGGED_SECRETS.filter((x) => x.tags.includes(meta.archetype));
  const hookPool = TAGGED_HOOKS.filter((x) => x.tags.includes(meta.archetype));
  const secret = (secretPool.length ? pick(secretPool) : pick(TAGGED_SECRETS)).text;
  const plotHook = (hookPool.length ? pick(hookPool) : pick(TAGGED_HOOKS)).text;
  const coherenceNote = `${alignment} yönelimi, ${roleObj.label.toLocaleLowerCase('tr')} rolü ve ${NPC_ATTITUDE_LABELS[attitude].toLocaleLowerCase('tr')} tavrıyla tutarlı bir profil oluşturur.`;

  return {
    id: `npc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    race: raceObj.name,
    roleId: roleObj.id,
    roleLabel: roleObj.label,
    archetype: meta.archetype,
    size: isSmall ? 'Küçük (Small)' : 'Orta (Medium)',
    creatureType: 'Humanoid',
    alignment,
    attitude,
    attitudeLabel: NPC_ATTITUDE_LABELS[attitude],
    cr: crEntry.cr,
    xp: crEntry.xp,
    ac,
    armorDesc: roleObj.armorDesc,
    hpMax,
    hitDiceFormula: `${hitDiceCount}d${hitDie}${conMod !== 0 ? (conMod > 0 ? `+${conMod * hitDiceCount}` : `${conMod * hitDiceCount}`) : ''}`,
    speed: raceObj.speed,
    profBonus: crEntry.prof,
    passivePerception,
    stats: baseStats,
    savingThrows,
    skills,
    senses,
    languages: raceObj.langs,
    attacks: roleObj.attacks(atkBonus, primMod, crEntry.num),
    spells,
    traits: roleObj.traits,
    appearance: pick(APPEARANCES),
    mannerism: pick(MANNERISMS),
    temperament: `Sakinken ${pick(['sıcakkanlı', 'mesafeli', 'alaycı', 'sabırlı', 'meraklı', 'resmî', 'neşe dolu', 'ketum'])}, stresliyken ${pick(['aşırı korumacı', 'titiz ve sert', 'panikleyen', 'şüpheci', 'soğukkanlı ve sessiz', 'fevri', 'pazarlıkçı', 'inatçı'])}.`,
    voice: pick(['Boğuk ve yavaş konuşur, cümle sonlarını yutar.', 'Hızlı, enerjik ve el kol hareketleriyle konuşur.', 'Mırıldanır gibi alçak sesle ama net telaffuzla konuşur.', 'Derin, otoriter ve tok bir sesi vardır.', 'Sürekli eski deyimler ve atasözleri kullanır.', 'Resmî, mesafeli ve ölçülmüş kelimeler seçer.', 'Konuşurken sık sık hafifçe öksürür veya boğazını temizler.', 'Şakacı, alaycı tonla ama gözleri hep tetikte konuşur.']),
    motivation,
    bond,
    flaw,
    coherenceNote,
    secret,
    plotHook,
    loot: pick(roleObj.lootPool),
    icon: roleObj.icon,
    accentColor: roleObj.color,
  };
}

export function rerollNpcTrait(field: 'appearance' | 'mannerism' | 'temperament' | 'voice' | 'motivation' | 'bond' | 'flaw' | 'secret' | 'plotHook', archetype: Archetype = 'urban'): string {
  if (field === 'appearance') return pick(APPEARANCES);
  if (field === 'mannerism') return pick(MANNERISMS);
  if (field === 'motivation') return pick(MOTIVATIONS[archetype] || MOTIVATIONS.urban);
  if (field === 'bond') return pick(BONDS[archetype] || BONDS.urban);
  if (field === 'flaw') return pick([...FLAWS_BY_AXIS.good, ...FLAWS_BY_AXIS.neutral, ...FLAWS_BY_AXIS.evil]);
  if (field === 'secret') {
    const p = TAGGED_SECRETS.filter((x) => x.tags.includes(archetype));
    return (p.length ? pick(p) : pick(TAGGED_SECRETS)).text;
  }
  if (field === 'plotHook') {
    const p = TAGGED_HOOKS.filter((x) => x.tags.includes(archetype));
    return (p.length ? pick(p) : pick(TAGGED_HOOKS)).text;
  }
  if (field === 'voice') return pick(['Boğuk ve yavaş konuşur, cümle sonlarını yutar.', 'Hızlı, enerjik ve el kol hareketleriyle konuşur.', 'Mırıldanır gibi alçak sesle ama net telaffuzla konuşur.', 'Derin, otoriter ve tok bir sesi vardır.', 'Sürekli eski deyimler ve atasözleri kullanır.', 'Resmî, mesafeli ve ölçülmüş kelimeler seçer.', 'Konuşurken sık sık hafifçe öksürür veya boğazını temizler.', 'Şakacı, alaycı tonla ama gözleri hep tetikte konuşur.']);
  return `Sakinken ${pick(['sıcakkanlı', 'mesafeli', 'alaycı', 'sabırlı', 'meraklı', 'resmî', 'neşe dolu', 'ketum'])}, stresliyken ${pick(['aşırı korumacı', 'titiz ve sert', 'panikleyen', 'şüpheci', 'soğukkanlı ve sessiz', 'fevri', 'pazarlıkçı', 'inatçı'])}.`;
}
