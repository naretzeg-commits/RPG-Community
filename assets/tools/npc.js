
                                                           
                                                                                       
                                                 

                                      
                                           
                                              
                                        
                                                
                                   
                          
                      
                               
 

                                 
             
               
               
                 
                    
               
                       
                    
                        
                        
             
             
             
                    
                
                         
                
                    
          
                
                
                
                
                
                
    
                         
                   
                 
                    
                    
                   
                   
                     
                    
                 
                   
               
               
                      
 

const pick =     (arr     )    => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min        , max        ) => Math.floor(Math.random() * (max - min + 1)) + min;
const modOf = (score        ) => Math.floor((score - 10) / 2);
const fmtMod = (m        ) => (m >= 0 ? `+${m}` : `${m}`);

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
]         ;

export const NPC_5E_ALIGNMENTS = [
  'Lawful Good (Yasal İyi)',
  'Neutral Good (Doğal İyi)',
  'Chaotic Good (Kaotik İyi)',
  'Lawful Neutral (Yasal Tarafsız)',
  'True Neutral (Tarafsız)',
  'Chaotic Neutral (Kaotik Tarafsız)',
  'Lawful Evil (Yasal Kötü)',
  'Neutral Evil (Doğal Kötü)',
  'Chaotic Evil (Kaotik Kötü)',
];

export const NPC_ATTITUDE_LABELS                              = {
  friendly: 'Dostça & Yardımsever',
  neutral: 'Temkinli & Tarafsız',
  suspicious: 'Şüpheci & Mesafeli',
  greedy: 'Çıkarcı & Pazarlıkçı',
  hostile: 'Gergin & Düşmanca',
};

                                  
             
                
               
                
                                                         
                                                           
                    
                 
                   
                                                                    
                                                                
                   
                     
 

export const NPC_5E_ROLES                    = [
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
      'Gizemli Kütüphane: Kadim rün ve tılsımlar konusunda ansiklopedik bilgi.',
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

const GOKTURK_FIRST = ['Alparslan', 'Tuğrul', 'Bumin', 'Kürşad', 'Bilge', 'İstemi', 'Tarkan', 'İlteriş', 'Aybike', 'Tomris', 'Selcen', 'Börte', 'Umay', 'Gökçe', 'Oğuz', 'Sancar'];
const GOKTURK_LAST = ['Demirkan', 'Börüoğlu', 'Ergenekon', 'Altınel', 'Kızılkurt', 'Göktaş', 'Yıldırım', 'Karael', 'Taşyürek', 'Bozkurt'];
const FANTASY_FIRST = ['Alden', 'Lyra', 'Thorne', 'Vex', 'Mirella', 'Garrick', 'Sera', 'Bram', 'Kaelen', 'Nyx', 'Dorian', 'Elara', 'Orin', 'Talia', 'Cedric', 'Isolde'];
const FANTASY_LAST = ['Gölgekan', 'Kuzgun', 'Fırtına', 'Kızılçelik', 'Yıldız', 'Kül', 'Gümüşyay', 'Karaorman', 'Şafak', 'Demirbilek'];

const APPEARANCES = [
  'Sol kaşının üzerinde eski bir kılıç izi ve gümüş tokalı pelerin taşır.',
  'Gözleri kehribar rengindedir; parmaklarında birden fazla oyma yüzük parlar.',
  'Saçları örülüdür, omuzlarında seyahatten yıpranmış koyu bir kürk vardır.',
  'Uzun boylu, dimdik duruşlu; belinde her zaman parlatılmış küçük bir pusula asılıdır.',
  'Kısa ama yapılı; sürekli gülümseyen kırışık gözleri ve mürekkepli parmakları vardır.',
  'Kapüşonlu koyu cüppesinin altından eski rünlerle işlenmiş bir kolye görünür.',
];

const MANNERISMS = [
  'Konuşurken sürekli bir gümüş sikkeyi parmaklarının arasında çevirir.',
  'Cümlelere başlamadan önce kısık sesle etrafı süzer ve fısıldar.',
  'Her sohbete eski bir atasözü veya destan dizesi sıkıştırır.',
  'Sinirlendiğinde masaya ritmik şekilde parmaklarıyla vurur.',
  'Yabancılara hep takma isimler takar ve gür bir kahkaha atar.',
  'Sürekli piposunu yakmaya çalışır ve yavaş, ölçülü konuşur.',
];

const SECRETS = [
  'Aslında yeraltı Gölge Loncasına her hafta şifreli bilgi satıyor.',
  'Yıllar önce lanetli bir kalıntıyı sakladı; şimdi peşinde gizemli ödül avcıları var.',
  'Bölgedeki kayıp yolcuların nereye götürüldüğünü gördü ama konuşmaya korkuyor.',
  'Sürgün edilmiş köklü bir soylu hanedanın gizli varisi.',
  'Gece yarısı eski harabelerde yasak büyü parşömenleri topluyor.',
  'Büyük bir borç içinde; partinin lehine ya da aleyhine kolayca taraf değiştirebilir.',
  'Aslında gerçek kimliğini gizleyen bir gümüş ejderha veya kadim tarikat gözcüsü.',
];

const PLOT_HOOKS = [
  'Kuzeydeki eski taş köprüde kaybolan kervanını bulacak cesur maceracılara 150 gp ödül vadediyor.',
  'Terk edilmiş gözetleme kulesinden getirilmesi gereken mühürlü bir sandık için gizli bir iş teklif ediyor.',
  'Kasabadaki bir soylunun aslında kılık değiştirmiş bir kült lideri olduğundan şüpheleniyor.',
  'Eski bir haritanın yarısına sahip; diğer yarısını bulurlarsa hazineyi paylaşmaya hazır.',
  'Bu gece handa gerçekleşecek gizli bir suikast girişimini tesadüfen duymuş.',
];

export const NPC_CR_OPTIONS                                                          = [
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

export function generateRandomNpcName(style               = 'mixed')         {
  const useGokturk = style === 'gokturk' || (style === 'mixed' && Math.random() < 0.5);
  return useGokturk
    ? `${pick(GOKTURK_FIRST)} ${pick(GOKTURK_LAST)}`
    : `${pick(FANTASY_FIRST)} ${pick(FANTASY_LAST)}`;
}

export function generateDnd5eNpc(opts                               = {})                 {
  const nameStyle = opts.nameStyle || 'mixed';
  const name =
    opts.customName && opts.customName.trim().length > 0
      ? opts.customName.trim()
      : generateRandomNpcName(nameStyle);

  const raceObj =
    opts.race && opts.race !== 'random'
      ? NPC_5E_RACES.find((r) => r.name === opts.race) || pick([...NPC_5E_RACES])
      : pick([...NPC_5E_RACES]);

  const roleObj =
    opts.role && opts.role !== 'random'
      ? NPC_5E_ROLES.find((r) => r.id === opts.role) || pick(NPC_5E_ROLES)
      : pick(NPC_5E_ROLES);

  const crEntry =
    opts.cr && opts.cr !== 'random'
      ? NPC_CR_OPTIONS.find((c) => c.cr === opts.cr) || pick(NPC_CR_OPTIONS)
      : pick(NPC_CR_OPTIONS.slice(0, 8));

  const alignment =
    opts.alignment && opts.alignment !== 'random'
      ? opts.alignment
      : pick(NPC_5E_ALIGNMENTS);

  const attitude              =
    opts.attitude && opts.attitude !== 'random'
      ? opts.attitude
      : pick(['friendly', 'neutral', 'suspicious', 'greedy', 'hostile']                 );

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
    const key = k                          ;
    baseStats[key] = Math.min(22, baseStats[key] + (bonus || 0));
  });

  const conMod = modOf(baseStats.CON);
  const dexMod = modOf(baseStats.DEX);
  const primMod = modOf(baseStats[roleObj.primary]);
  const hitDiceCount = Math.max(1, Math.round(1 + crEntry.num * 2.3));
  const hpMax = Math.max(6, Math.round(hitDiceCount * (4.5 + conMod)));
  const ac = Math.min(21, roleObj.baseAc + Math.max(0, Math.min(3, dexMod)) + Math.floor(crEntry.num / 4));
  const atkBonus = crEntry.prof + primMod;
  const spellDc = 8 + crEntry.prof + primMod;

  const savingThrows = [
    `${roleObj.primary} ${fmtMod(primMod + crEntry.prof)}`,
    `${roleObj.secondary} ${fmtMod(modOf(baseStats[roleObj.secondary]) + crEntry.prof)}`,
  ];

  const skills = roleObj.skills.map((s) => `${s} ${fmtMod(primMod + crEntry.prof)}`);

  const spellMode = opts.includeSpells || 'auto';
  let spells           = [];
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

  return {
    id: `npc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    race: raceObj.name,
    roleId: roleObj.id,
    roleLabel: roleObj.label,
    size: raceObj.name.includes('Halfling') || raceObj.name.includes('Gnome') ? 'Küçük (Small)' : 'Orta (Medium)',
    creatureType: 'Humanoid',
    alignment,
    attitude,
    attitudeLabel: NPC_ATTITUDE_LABELS[attitude],
    cr: crEntry.cr,
    xp: crEntry.xp,
    ac,
    armorDesc: roleObj.armorDesc,
    hpMax,
    hitDiceFormula: `${hitDiceCount}d8${conMod !== 0 ? (conMod > 0 ? `+${conMod * hitDiceCount}` : `${conMod * hitDiceCount}`) : ''}`,
    speed: raceObj.speed,
    profBonus: crEntry.prof,
    stats: baseStats,
    savingThrows,
    skills,
    senses: raceObj.senses,
    languages: raceObj.langs,
    attacks: roleObj.attacks(atkBonus, primMod, crEntry.num),
    spells,
    traits: roleObj.traits,
    appearance: pick(APPEARANCES),
    mannerism: pick(MANNERISMS),
    secret: pick(SECRETS),
    plotHook: pick(PLOT_HOOKS),
    loot: pick(roleObj.lootPool),
    icon: roleObj.icon,
    accentColor: roleObj.color,
  };
}
