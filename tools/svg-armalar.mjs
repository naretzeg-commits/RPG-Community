// 11 Mitoloji kategorisi ve 4 RPG Külliyatı dalı için hafif, tek renk geometrik SVG armalar.

const sar = (ic) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;vertical-align:-3px;margin-right:8px;opacity:.88;">${ic}</svg>`;

export const MITOLOJI_SVG = {
  'Türk ve Anadolu': sar('<path d="M15 4a8 8 0 1 0 5 14 7 7 0 1 1-5-14Z"/><path d="M17 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z"/>'),
  'Mezopotamya': sar('<path d="M3 20h18M5 20v-4h14v4M7 16v-4h10v4M9 12V8h6v4M12 4v4"/>'),
  'Yunan ve Ege': sar('<path d="M4 20h16M5 7h14M6 7v13M10 7v13M14 7v13M18 7v13M4 7l8-3 8 3"/>'),
  'İskandinav': sar('<path d="M12 3l6 6-6 6-6-6Z"/><path d="M12 9l6 6-6 6-6-6Z"/>'),
  'Slav': sar('<circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'),
  'Mısır': sar('<path d="M12 4L3 19h18L12 4Z"/><circle cx="12" cy="14" r="2"/>'),
  'Japon (Yokai)': sar('<path d="M3 7h18M5 10h14M7 7v13M17 7v13M4 5c4 1 12 1 16 0"/>'),
  'Kelt': sar('<circle cx="12" cy="8" r="4"/><circle cx="8.5" cy="14.5" r="4"/><circle cx="15.5" cy="14.5" r="4"/>'),
  'Pers ve İran': sar('<path d="M12 6c3-3 7-2 9 1-2 4-5 6-9 6s-7-2-9-6c2-3 6-4 9-1Z"/><path d="M12 13v7M9 18l3 2 3-2"/>'),
  'Afrika': sar('<path d="M12 3l7 4v5c0 5-3 7.5-7 9-4-1.5-7-4-7-9V7l7-4Z"/><path d="M12 7v10M8 11h8"/>'),
  'Maya ve Aztek': sar('<path d="M2 20h20M4 20v-3h16v3M6 17v-3h12v3M8 14v-3h8v3M10 11V8h4v3"/>'),
};

export const DAL_SVG = {
  'Masaüstü FRP': sar('<polygon points="12 2 21 7 21 17 12 22 3 17 3 7"/><path d="M12 2v20M3 7l9 5 9-5"/>'),
  'Bilgisayar ve Konsol RPG': sar('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  'Yazılı RP': sar('<path d="M20 4c-6 1-11 5-13 11l-3 5 5-3c6-2 10-7 11-13Z"/><path d="M9 15l6-6"/>'),
  'Solo RPG ve LARP': sar('<circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/>'),
  'Öner': sar('<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z"/>'),
  'Kartlar': sar('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  'Tarihçe': sar('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  'Açık Sistemler': sar('<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v14.5a1.5 1.5 0 0 0-1.5-1.5H4.5A2.5 2.5 0 0 1 2 15.5Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v14.5a1.5 1.5 0 0 1 1.5-1.5h6a2.5 2.5 0 0 0 2.5-2.5Z"/>'),
};

export const mitolojiArma = (ad) => MITOLOJI_SVG[ad] || MITOLOJI_SVG['Türk ve Anadolu'];
export const dalArma = (ad) => DAL_SVG[ad] || DAL_SVG['Masaüstü FRP'];
