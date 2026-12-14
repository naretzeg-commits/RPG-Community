// 18 Masaüstü FRP sistemi için özgün SVG amblemler, filigranlar, sistem damgaları ve köşe işlemeleri.

const wrap = (inner, cls = 'st-arma-svg') =>
  `<svg class="${cls}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const PATHS = {
  // Call of Cthulhu: Okült göz & dokunaç mührü
  'call-of-cthulhu': `
    <circle cx="32" cy="32" r="27" stroke-dasharray="3 4" opacity=".65"/>
    <path d="M12 32c6-10 14-14 20-14s14 4 20 14c-6 10-14 14-20 14s-14-4-20-14Z"/>
    <circle cx="32" cy="32" r="7"/>
    <ellipse cx="32" cy="32" rx="2.2" ry="6" fill="currentColor"/>
    <path d="M22 44c-3 6-7 10-11 11M42 44c3 6 7 10 11 11M28 46c-1 6-3 10-5 13M36 46c1 6 3 10 5 13"/>
  `,
  // Vampire V5: Gotik Ankh & kan damlası
  'vampire-v5': `
    <path d="M32 8c-7 0-11 5-11 11 0 7 11 15 11 15s11-8 11-15c0-6-4-11-11-11Z"/>
    <path d="M32 34v23M20 40h24"/>
    <path d="M32 14c2.5 3.5 4 5.8 4 7.5a4 4 0 1 1-8 0c0-1.7 1.5-4 4-7.5Z" fill="currentColor" opacity=".85"/>
  `,
  // Cyberpunk RED: Siber nişangâh & devre
  'cyberpunk-red': `
    <polygon points="32,6 54,19 54,45 32,58 10,45 10,19"/>
    <circle cx="32" cy="32" r="10"/>
    <path d="M32 12v10M32 42v10M12 32h10M42 32h10"/>
    <circle cx="32" cy="32" r="2.5" fill="currentColor"/>
    <path d="M18 18l5 5M46 18l-5 5M18 46l5-5M46 46l-5-5" opacity=".7"/>
  `,
  // Pathfinder 2e: Kalkan & Üç Eylem Elması ◆◆◆
  'pathfinder-2e': `
    <path d="M32 6 52 14v16c0 14-8.5 23-20 28C20.5 53 12 44 12 30V14L32 6Z"/>
    <polygon points="32,17 37,22 32,27 27,22" fill="currentColor"/>
    <polygon points="23,31 28,36 23,41 18,36" fill="currentColor"/>
    <polygon points="41,31 46,36 41,41 36,36" fill="currentColor"/>
  `,
  // Blades in the Dark: Doskvol Saat Kadranı (Clock) & Hançer
  'blades-in-the-dark': `
    <circle cx="32" cy="32" r="24"/>
    <path d="M32 8v48M8 32h48M15 15l34 34M49 15 15 49" opacity=".35"/>
    <path d="M32 11 36 30 32 53 28 30Z" fill="currentColor" opacity=".9"/>
    <path d="M24 29h16" stroke-width="2.6"/>
  `,
  // Mörk Borg: Kırık Taç & Kafatası
  'mork-borg': `
    <path d="M14 20 20 10 28 18 32 8 36 18 44 10 50 20Z"/>
    <path d="M16 26c0-4 7-6 16-6s16 2 16 6v12c0 6-5 10-8 12v6H24v-6c-3-2-8-6-8-12V26Z"/>
    <circle cx="25" cy="34" r="3.5" fill="currentColor"/>
    <circle cx="39" cy="34" r="3.5" fill="currentColor"/>
    <path d="M30 43l2-4 2 4M28 52v4M32 52v4M36 52v4"/>
  `,
  // Alien RPG: MU/TH/UR Radar & Biyometrik Uyarı Üçgeni
  'alien-rpg': `
    <polygon points="32,8 56,52 8,52"/>
    <circle cx="32" cy="37" r="9"/>
    <path d="M32 28v18M23 37h18" opacity=".65"/>
    <circle cx="32" cy="37" r="2.5" fill="currentColor"/>
    <path d="M18 14h-6v6M46 14h6v6M12 50v6h6M52 50v6h-6" opacity=".6"/>
  `,
  // Warhammer Fantasy 4e: Çift Kuyruklu Kuyrukluyıldız & Balmumu Mühür
  'warhammer-frp': `
    <circle cx="32" cy="32" r="25" stroke-dasharray="6 3"/>
    <circle cx="32" cy="32" r="19"/>
    <polygon points="32,16 35,24 44,24 37,29 40,38 32,33 24,38 27,29 20,24 29,24" fill="currentColor" opacity=".85"/>
    <path d="M27 38c-3 7-5 13-9 18M37 38c3 7 5 13 9 18"/>
  `,
  // Shadowrun: Siber Ejderha Devresi
  'shadowrun': `
    <path d="M14 48c0-14 8-22 18-22s18 8 18 22"/>
    <path d="M20 26l-8-10 12 4 8-12 8 12 12-4-8 10"/>
    <circle cx="26" cy="36" r="2" fill="currentColor"/>
    <circle cx="38" cy="36" r="2" fill="currentColor"/>
    <path d="M24 48h16M32 48v8M16 54h10M38 54h10"/>
  `,
  // Traveller: Yıldızlararası Yörünge & Gezegen
  'traveller': `
    <circle cx="32" cy="32" r="11"/>
    <ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(-24 32 32)"/>
    <circle cx="51" cy="21" r="3" fill="currentColor"/>
    <path d="M10 14h6M13 11v6M50 48h4M52 46v4" opacity=".7"/>
  `,
  // Savage Worlds: Pulp Şimşek & Yıldız Rozeti
  'savage-worlds': `
    <polygon points="32,6 39,22 57,24 43,36 47,54 32,45 17,54 21,36 7,24 25,22"/>
    <polygon points="35,17 24,34 32,34 29,47 40,30 32,30" fill="currentColor"/>
  `,
  // Symbaroum: Davokar Rün Ağacı & Taç
  'symbaroum': `
    <path d="M32 56V12"/>
    <path d="M32 22 20 12M32 22 44 12M32 34 16 24M32 34 48 24M32 45 20 38M32 45 44 38"/>
    <circle cx="32" cy="10" r="3" fill="currentColor"/>
    <path d="M22 56h20"/>
  `,
  // Shadowdark: Yanan Zindan Meşalesi
  'shadowdark': `
    <path d="M32 8c6 7 10 12 10 18a10 10 0 1 1-20 0c0-6 4-11 10-18Z"/>
    <path d="M32 18c3 4 5 7 5 10a5 5 0 1 1-10 0c0-3 2-6 5-10Z" fill="currentColor" opacity=".85"/>
    <path d="M25 38h14l-3 18h-8l-3-18Z"/>
    <path d="M22 38h20"/>
  `,
  // Dungeon World: Çapraz Kılıç & Kalkan
  'dungeon-world': `
    <path d="M14 14l36 36M50 14 14 50" stroke-width="2.4"/>
    <path d="M32 10 48 16v14c0 12-7 20-16 24-9-4-16-12-16-24V16L32 10Z" fill="rgba(0,0,0,.45)"/>
    <path d="M32 18v26M23 28h18"/>
  `,
  // GURPS: Teknik Pergel & Altıgen Izgara
  'gurps': `
    <polygon points="32,8 52,20 52,44 32,56 12,44 12,20"/>
    <circle cx="32" cy="32" r="12" stroke-dasharray="3 3"/>
    <path d="M32 14 21 48M32 14 43 48M22 38h20"/>
    <circle cx="32" cy="14" r="2.5" fill="currentColor"/>
  `,
  // Starfinder: Yıldız Gemisi & Kozmik Pusula
  'starfinder': `
    <polygon points="32,6 42,46 32,39 22,46"/>
    <path d="M22 36 10 46l12-2M42 36l12 10-12-2"/>
    <circle cx="32" cy="24" r="3" fill="currentColor"/>
    <path d="M28 52h8M30 56h4" opacity=".7"/>
  `,
  // Werewolf: Dolunay & Üçlü Pençe İzi
  'werewolf-wta': `
    <circle cx="32" cy="32" r="24"/>
    <path d="M20 16c4 10 7 20 8 32M31 12c2 12 4 24 4 38M42 16c-1 10-2 20-3 32" stroke-width="3"/>
  `,
  // Mage: Dokuz Köşeli Büyü Çemberi & Yıldız
  'mage-mta': `
    <circle cx="32" cy="32" r="25"/>
    <circle cx="32" cy="32" r="18" stroke-dasharray="2 3"/>
    <polygon points="32,10 38,26 54,26 41,36 46,52 32,42 18,52 23,36 10,26 26,26"/>
    <circle cx="32" cy="32" r="4" fill="currentColor"/>
  `,
};

export const SISTEM_DAMGA = {
  'call-of-cthulhu': { damga: 'GİZLİ DOSYA · ARKHAM 1926', zarIkon: '👁', cerceve: 'cerceve-dosya' },
  'vampire-v5': { damga: 'CAMARILLA · GECE SİCİLİ', zarIkon: '🩸', cerceve: 'cerceve-gotik' },
  'cyberpunk-red': { damga: 'NET_ID // NIGHT CITY 2045', zarIkon: '⚡', cerceve: 'cerceve-hud' },
  'pathfinder-2e': { damga: 'ORC REMASTER · ◆◆◆', zarIkon: '◆', cerceve: 'cerceve-gravur' },
  'blades-in-the-dark': { damga: 'DOSKVOL · ÇETE KAYDI', zarIkon: '🗡', cerceve: 'cerceve-viktorya' },
  'mork-borg': { damga: 'SEFALET VII · ÖLEN DÜNYA', zarIkon: '☠', cerceve: 'cerceve-punk' },
  'alien-rpg': { damga: 'MU/TH/UR 6000 · BİYOMETRİK', zarIkon: '☢', cerceve: 'cerceve-crt' },
  'warhammer-frp': { damga: 'REIKLAND İMPARATORLUK SİCİLİ', zarIkon: '⚜', cerceve: 'cerceve-dosya' },
  'shadowrun': { damga: 'ALTINCI DÜNYA · SIN-SİZ', zarIkon: '⌘', cerceve: 'cerceve-hud' },
  'traveller': { damga: 'IMPERIAL SCOUT · UPP', zarIkon: '✦', cerceve: 'cerceve-uzay' },
  'savage-worlds': { damga: 'PULP AKSİYON · VAHŞİ ZAR', zarIkon: '★', cerceve: 'cerceve-pulp' },
  'symbaroum': { damga: 'DAVOKAR KEŞİF MÜHRÜ', zarIkon: 'ᛉ', cerceve: 'cerceve-gravur' },
  'shadowdark': { damga: 'KARANLIK ZİNDAN · 60 DK MEŞALE', zarIkon: '🔥', cerceve: 'cerceve-gotik' },
  'dungeon-world': { damga: 'MACERACI PLAYBOOK', zarIkon: '⚔', cerceve: 'cerceve-gravur' },
  'gurps': { damga: 'GURPS 4E · TEKNİK ŞARTNAME', zarIkon: '◎', cerceve: 'cerceve-crt' },
  'starfinder': { damga: 'PACT WORLDS · HOLO-DOSYA', zarIkon: '✧', cerceve: 'cerceve-hud' },
  'werewolf-wta': { damga: 'GAIA SÜRÜ KAYDI · ÖFKE', zarIkon: '☾', cerceve: 'cerceve-gotik' },
  'mage-mta': { damga: 'UYANIŞ · 9 KÜRE GRİMOİRE', zarIkon: '✶', cerceve: 'cerceve-viktorya' },
};

export function sistemArmaSvg(id, cls = 'st-arma-svg') {
  return wrap(PATHS[id] || PATHS['dungeon-world'], cls);
}
