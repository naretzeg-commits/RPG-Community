export interface MapRoomLabel {
  id: string;
  name: string;
  xPct: number; // 0..1 yatay oran (tüm harita kare boyutlarıyla uyumlu)
  yPct: number; // 0..1 dikey oran
  color?: string;
}

export interface MapEdgeConnector {
  t: number; // 0..1 kesin kenar konumu (90 derece çıkış)
  kind: 'road' | 'river';
  style?: 'dirt' | 'cobble' | 'snow' | 'canyon' | 'sand';
}

export interface MapEdgeMeta {
  north: MapEdgeConnector[];
  south: MapEdgeConnector[];
  east: MapEdgeConnector[];
  west: MapEdgeConnector[];
  groundRgb: [number, number, number];
  biome?: string;
}

export interface MapPortal {
  id: string;
  label: string;
  xPct: number;
  yPct: number;
  kind: 'enter' | 'exit';
  interiorTheme: 'cabin' | 'tavern' | 'tower' | 'cave' | 'castle' | 'dungeon';
  targetSceneId?: string;
  returnSceneId?: string;
}



export type MapTheme =
  | 'dungeon'
  | 'tavern'
  | 'forest'
  | 'canyon'
  | 'ruins'
  | 'mountain'
  | 'coast'
  | 'town'
  | 'cave'
  | 'castle'
  | 'swamp'
  | 'ship';

export type MapDensity = 'low' | 'medium' | 'high';
export type MapScale = 'close' | 'medium' | 'far';
export type MapAtmosphere = 'original' | 'night' | 'torch' | 'cursed' | 'mist';
export type MapFloorLevel = 'ground' | 'upper' | 'basement';
export type MapExtendDirection = 'north' | 'south' | 'east' | 'west';

export const INDOOR_THEMES: MapTheme[] = ['castle', 'tavern', 'dungeon', 'cave', 'ship'];

export const FLOOR_LABELS: Record<MapFloorLevel, string> = {
  ground: 'Zemin Kat',
  upper: 'Üst Kat',
  basement: 'Bodrum / Mahzen',
};

export const EXTEND_DIR_LABELS: Record<MapExtendDirection, string> = {
  north: 'Yukarı (Kuzey)',
  south: 'Aşağı (Güney)',
  east: 'Sağ (Doğu)',
  west: 'Sol (Batı)',
};

export const MAP_THEMES: { id: MapTheme; label: string }[] = [
  { id: 'dungeon', label: 'Zindan (Çok Odalı + Kat Desteği)' },
  { id: 'cave', label: 'Mağara / Yeraltı İni (Kat Desteği)' },
  { id: 'castle', label: 'Kale (Taht, Ziyafet, Kışla + Katlar)' },
  { id: 'tavern', label: 'Han / Taverna (Sahne, Bar, Odalar + Katlar)' },
  { id: 'forest', label: 'Orman (Çoklu Yollar, Kule, Mağara, Kamp)' },
  { id: 'canyon', label: 'Kanyon & Mağara Geçidi (Dış Mekan)' },
  { id: 'ruins', label: 'Antik Harabeler & Tapınak (Dış Mekan)' },
  { id: 'mountain', label: 'Dağ Geçidi & Buzul Kampı (Dış Mekan)' },
  { id: 'coast', label: 'Sahil Koyu & Kaçakçı Mağarası (Dış Mekan)' },
  { id: 'swamp', label: 'Bataklık & Cadı Harabeleri (Dış Mekan)' },
  { id: 'town', label: 'Şehir / Kasaba Meydanı' },
  { id: 'ship', label: 'Korsan Gemisi / Kalyon (Güverte & Ambar)' },
];

export interface SuggestedChestSpot {
  xPct: number;
  yPct: number;
  label: string;
}

export interface GeneratedMapResult {
  dataUrl: string;
  mapName: string;
  feetPerSquare: number;
  rooms: MapRoomLabel[];
  suggestedChests: SuggestedChestSpot[];
  edgeMeta: MapEdgeMeta;
  portals: MapPortal[];
}

// Aktif üretim sırasında drawLabel, hazine sandığı, kapı portalları ve kesin kenar çıkışlarını toplar
interface MapEdgeHints {
  seamSide: 'north' | 'south' | 'east' | 'west';
  edgeGroundRGB: [number, number, number];
  edgeStripRGB?: [number, number, number][];
  roadAnchors: number[];
  riverAnchors: number[];
  preferredRoadStyle?: 'dirt' | 'cobble' | 'snow' | 'canyon' | 'sand';
  sourceBiome?: string;
}

let activeRoomCollector: MapRoomLabel[] | null = null;
let activeChestCollector: SuggestedChestSpot[] | null = null;
let activeChestMax = 1;
let activePortalCollector: MapPortal[] | null = null;
let activeEdgeCollector: MapEdgeMeta | null = null;
let activeEdgeHints: MapEdgeHints | null = null;
let activeMapDims = { w: 1400, h: 900 };

function recordChestSpot(x: number, y: number, label = 'Hazine Sandığı') {
  if (!activeChestCollector) return;
  if (activeChestCollector.length >= activeChestMax) return;
  const nx = clamp(x / activeMapDims.w, 0.06, 0.94);
  const ny = clamp(y / activeMapDims.h, 0.08, 0.92);
  // İki sandık birbirine aşırı yakın oluşmasın
  if (activeChestCollector.some((c) => Math.hypot(c.xPct - nx, c.yPct - ny) < 0.16)) return;
  activeChestCollector.push({
    xPct: nx,
    yPct: ny,
    label,
  });
}

function recordEdgeConnector(
  side: 'north' | 'south' | 'east' | 'west',
  t: number,
  kind: 'road' | 'river',
  style?: MapEdgeConnector['style']
) {
  if (!activeEdgeCollector) return;
  const list = activeEdgeCollector[side];
  const ct = Number(clamp(t, 0.06, 0.94).toFixed(4));
  if (list.some((c) => c.kind === kind && Math.abs(c.t - ct) < 0.06)) return;
  list.push({ t: ct, kind, ...(style ? { style } : {}) });
}

function recordPortal(
  x: number,
  y: number,
  label: string,
  interiorTheme: MapPortal['interiorTheme'],
  kind: 'enter' | 'exit' = 'enter'
) {
  if (!activePortalCollector) return;
  activePortalCollector.push({
    id: `portal-${activePortalCollector.length}-${Math.random().toString(36).slice(2, 6)}`,
    label,
    xPct: clamp(x / activeMapDims.w, 0.04, 0.96),
    yPct: clamp(y / activeMapDims.h, 0.05, 0.95),
    kind,
    interiorTheme,
  });
}

const rand = (min: number, max: number) => Math.random() * (max - min) + min;
const randInt = (min: number, max: number) => Math.floor(rand(min, max + 1));
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

const ADJECTIVES = [
  'Kızıl',
  'Gölge',
  'Kadim',
  'Karanlık',
  'Altın',
  'Sisli',
  'Lanetli',
  'Demir',
  'Zümrüt',
  'Kuzgun',
  'Fırtına',
  'Sessiz',
  'Kırık',
  'Buzul',
  'Alevli',
];

const PLACE_NOUNS: Record<MapTheme, string[]> = {
  dungeon: ['Zindanı', 'Mahzeni', 'Yeraltı Mezarı', 'Labirenti', 'Kriptası'],
  tavern: ['Hanı', 'Tavernası', 'Kadehi', 'Ocağı', 'Meyhanesi'],
  forest: ['Ormanı', 'Korusu', 'Vadi Geçidi', 'Druid Çemberi', 'Sığınağı'],
  canyon: ['Kanyonu', 'Kızıl Geçidi', 'Uçurumu', 'Kaya Boğazı'],
  ruins: ['Harabeleri', 'Unutulmuş Tapınağı', 'Dikilitaşları', 'Kalıntıları'],
  mountain: ['Dağ Geçidi', 'Buzul Zirvesi', 'Kar Kampı', 'Sarp Yokuşu'],
  coast: ['Koyu', 'Kaçakçı Sahili', 'Kayalık Kıyısı', 'Enkaz Koyu'],
  town: ['Kasabası', 'Meydanı', 'Pazarı', 'Limanı', 'Kenti'],
  cave: ['Mağarası', 'İni', 'Kristal Kovuğu', 'Uçurumu', 'Galerisi'],
  castle: ['Kalesi', 'Hisarı', 'Taht Salonu', 'Tapınağı', 'Burcu'],
  swamp: ['Bataklığı', 'Harabeleri', 'Sazlığı', 'Cadı Kıyısı'],
  ship: ['Kalyonu', 'Fırkateyni', 'Korsan Gemisi', 'Karavelası'],
};

type DungeonRoomRole =
  | 'entrance'
  | 'guard'
  | 'library'
  | 'cells'
  | 'treasure'
  | 'ritual'
  | 'armory'
  | 'crypt'
  | 'storage';

const ROOM_ROLES: { role: DungeonRoomRole; label: string }[] = [
  { role: 'guard', label: 'Muhafız Odası' },
  { role: 'library', label: 'Eski Kütüphane' },
  { role: 'cells', label: 'Zindan Hücreleri' },
  { role: 'treasure', label: 'Hazine Odası' },
  { role: 'armory', label: 'Cephanelik' },
  { role: 'storage', label: 'Kiler & Mahzen' },
  { role: 'crypt', label: 'Kadim Kripta' },
];

/* ================= 2D VALUE NOISE & FBM ORGANİK DOKU MOTORU ================= */

function createNoise2D(seed: number) {
  const hash = (ix: number, iy: number) => {
    const n = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  };

  const smooth = (t: number) => t * t * (3 - 2 * t);

  const value = (x: number, y: number) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = smooth(x - ix);
    const fy = smooth(y - iy);
    const a = hash(ix, iy);
    const b = hash(ix + 1, iy);
    const c = hash(ix, iy + 1);
    const d = hash(ix + 1, iy + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };

  return (x: number, y: number, octaves = 3) => {
    let total = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      total += value(x * freq, y * freq) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.04;
    }
    return total / norm;
  };
}

/**
 * Organik FBM zemin dokusunu düşük çözünürlüklü ara canvas'ta üretip
 * yüksek çözünürlüğe yumuşak (bilinear) aktarır — hızlı ve resimsel görünür.
 */
function paintFbmGround(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  palette: [number, number, number][],
  scale = 0.025,
  seed = Math.random() * 1000
) {
  const down = 4;
  const sw = Math.ceil(w / down);
  const sh = Math.ceil(h / down);
  const off = document.createElement('canvas');
  off.width = sw;
  off.height = sh;
  const octx = off.getContext('2d')!;
  const img = octx.createImageData(sw, sh);
  const fbm = createNoise2D(seed);
  const blendFbm = activeEdgeHints ? createNoise2D(seed + 419.3) : null;
  const edge = activeEdgeHints;
  const smoothstep = (e0: number, e1: number, v: number) => {
    const t = clamp((v - e0) / Math.max(0.0001, e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  // Haritanın kendi zemin rengini metadata'ya kaydet (sonraki uzatmalar için)
  if (activeEdgeCollector && palette.length > 0) {
    const mid = palette[Math.floor(palette.length / 2)];
    activeEdgeCollector.groundRgb = [mid[0], mid[1], mid[2]];
  }

  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const n = fbm(x * scale * down, y * scale * down, 4);
      const t = clamp(n, 0, 0.999) * (palette.length - 1);
      const idx = Math.floor(t);
      const frac = t - idx;
      const c0 = palette[idx];
      const c1 = palette[Math.min(palette.length - 1, idx + 1)];
      const grain = (Math.random() - 0.5) * 9;
      let r = c0[0] + (c1[0] - c0[0]) * frac;
      let g = c0[1] + (c1[1] - c0[1]) * frac;
      let b = c0[2] + (c1[2] - c0[2]) * frac;

      // Devam haritasında eski haritanın KENAR PİKSEL ŞERİDİNDEN birebir renkle başlayıp %48 boyunca yeni biyoma organik erit!
      if (edge && blendFbm) {
        const isVertSeam = edge.seamSide === 'east' || edge.seamSide === 'west';
        const distFromSeam =
          edge.seamSide === 'south'
            ? (sh - 1 - y) / Math.max(1, sh - 1)
            : edge.seamSide === 'north'
            ? y / Math.max(1, sh - 1)
            : edge.seamSide === 'east'
            ? (sw - 1 - x) / Math.max(1, sw - 1)
            : x / Math.max(1, sw - 1);
        const along = isVertSeam
          ? y / Math.max(1, sh - 1)
          : x / Math.max(1, sw - 1);

        // Sınırda 0 dalgalanma (piksel-piksel tam renk eşleşmesi), içe doğru organik dalgalı geçiş!
        const wobbleAmp = clamp(distFromSeam * 3.2, 0, 1) * 0.14;
        const wobble = (blendFbm(x * 0.028, y * 0.028, 3) - 0.5) * wobbleAmp;
        const oldWeight = 1 - smoothstep(0.0, 0.48, distFromSeam + wobble);

        if (oldWeight > 0.001) {
          let sr = edge.edgeGroundRGB[0];
          let sg = edge.edgeGroundRGB[1];
          let sb = edge.edgeGroundRGB[2];
          if (edge.edgeStripRGB && edge.edgeStripRGB.length >= 2) {
            const pos = clamp(along, 0, 0.999) * (edge.edgeStripRGB.length - 1);
            const i0 = Math.floor(pos);
            const i1 = Math.min(edge.edgeStripRGB.length - 1, i0 + 1);
            const f = pos - i0;
            sr = edge.edgeStripRGB[i0][0] * (1 - f) + edge.edgeStripRGB[i1][0] * f;
            sg = edge.edgeStripRGB[i0][1] * (1 - f) + edge.edgeStripRGB[i1][1] * f;
            sb = edge.edgeStripRGB[i0][2] * (1 - f) + edge.edgeStripRGB[i1][2] * f;
          }
          const shadeVar = (n - 0.5) * 14 * clamp(distFromSeam * 4, 0.25, 1);
          const er = clamp(sr + shadeVar, 0, 255);
          const eg = clamp(sg + shadeVar, 0, 255);
          const eb = clamp(sb + shadeVar, 0, 255);
          r = r * (1 - oldWeight) + er * oldWeight;
          g = g * (1 - oldWeight) + eg * oldWeight;
          b = b * (1 - oldWeight) + eb * oldWeight;
        }
      }

      const p = (y * sw + x) * 4;
      img.data[p] = clamp(r + grain, 0, 255);
      img.data[p + 1] = clamp(g + grain, 0, 255);
      img.data[p + 2] = clamp(b + grain, 0, 255);
      img.data[p + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(off, 0, 0, w, h);
  ctx.restore();
}

/* ================= GEOMETRİ & ÇAKIŞMA YARDIMCILARI ================= */

interface Pt {
  x: number;
  y: number;
}

function sampleCubicBezier(p0: Pt, p1: Pt, p2: Pt, p3: Pt, steps = 60): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x =
      mt * mt * mt * p0.x +
      3 * mt * mt * t * p1.x +
      3 * mt * t * t * p2.x +
      t * t * t * p3.x;
    const y =
      mt * mt * mt * p0.y +
      3 * mt * mt * t * p1.y +
      3 * mt * t * t * p2.y +
      t * t * t * p3.y;
    pts.push({ x, y });
  }
  return pts;
}

function distToPolyline(px: number, py: number, poly: Pt[]): number {
  let minD = Infinity;
  for (let i = 0; i < poly.length - 1; i++) {
    const a = poly[i];
    const b = poly[i + 1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lenSq = dx * dx + dy * dy || 1;
    const t = clamp(((px - a.x) * dx + (py - a.y) * dy) / lenSq, 0, 1);
    const d = Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
    if (d < minD) minD = d;
  }
  return minD;
}

function findPolylineIntersection(
  polyA: Pt[],
  polyB: Pt[]
): { x: number; y: number; angleB: number } | null {
  let bestDist = Infinity;
  let best: { x: number; y: number; angleB: number } | null = null;
  for (let i = 0; i < polyA.length; i++) {
    for (let j = 0; j < polyB.length - 1; j++) {
      const d = Math.hypot(polyA[i].x - polyB[j].x, polyA[i].y - polyB[j].y);
      if (d < bestDist) {
        bestDist = d;
        const next = polyB[j + 1];
        best = {
          x: (polyA[i].x + polyB[j].x) / 2,
          y: (polyA[i].y + polyB[j].y) / 2,
          angleB: Math.atan2(next.y - polyB[j].y, next.x - polyB[j].x),
        };
      }
    }
  }
  return bestDist < 65 ? best : null;
}

function strokePolyline(ctx: CanvasRenderingContext2D, pts: Pt[]) {
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.stroke();
}

/* ================= ANA ÜRETİCİ ================= */

export function generateTopDownMap(
  theme: MapTheme,
  density: MapDensity = 'medium',
  scale: MapScale = 'close',
  atmosphere: MapAtmosphere = 'original',
  showBanner = true,
  bakeLabels = false,
  floor: MapFloorLevel = 'ground',
  customSize?: { w: number; h: number },
  edgeHints?: MapEdgeHints
): GeneratedMapResult {
  const w = customSize ? clamp(Math.round(customSize.w), 560, 2200) : 1400;
  const h = customSize ? clamp(Math.round(customSize.h), 520, 1800) : 900;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const df = density === 'low' ? 0.72 : density === 'high' ? 1.35 : 1;
  const sf = scale === 'close' ? 1.1 : scale === 'far' ? 0.74 : 0.94;
  const feetPerSquare = scale === 'close' ? 5 : scale === 'medium' ? 10 : 30;
  const baseName = `${pick(ADJECTIVES)} ${pick(PLACE_NOUNS[theme])}`;
  const isIndoor = INDOOR_THEMES.includes(theme);
  const effectiveFloor: MapFloorLevel = isIndoor ? floor : 'ground';
  const floorSuffix =
    effectiveFloor === 'upper'
      ? ' • Üst Kat'
      : effectiveFloor === 'basement'
      ? ' • Bodrum / Mahzen'
      : '';
  const mapName = `${baseName}${floorSuffix}`;
  const rooms: MapRoomLabel[] = [];
  const suggestedChests: SuggestedChestSpot[] = [];
  const portals: MapPortal[] = [];
  const edgeMeta: MapEdgeMeta = {
    north: [],
    south: [],
    east: [],
    west: [],
    groundRgb: [36, 62, 30],
  };

  activeMapDims = { w, h };
  activeRoomCollector = bakeLabels ? null : rooms;
  activeChestCollector = suggestedChests;
  // Dengeli ganimet yoğunluğu: Dış mekanlarda en fazla 1, devam haritalarında %45 olasılıkla 1,
  // büyük iç mekanlarda (zindan/kale/han) en fazla 1-2 sandık oluşsun!
  activeChestMax = edgeHints
    ? Math.random() < 0.45
      ? 1
      : 0
    : isIndoor
    ? density === 'high'
      ? 2
      : 1
    : 1;
  activePortalCollector = portals;
  activeEdgeCollector = edgeMeta;
  activeEdgeHints = edgeHints || null;
  try {
    if (theme === 'dungeon') drawDungeon(ctx, w, h, df, sf, effectiveFloor);
    else if (theme === 'tavern') drawTavern(ctx, w, h, df, sf, effectiveFloor);
    else if (theme === 'forest') drawForest(ctx, w, h, df, sf);
    else if (theme === 'canyon') drawCanyon(ctx, w, h, df, sf);
    else if (theme === 'ruins') drawRuins(ctx, w, h, df, sf);
    else if (theme === 'mountain') drawMountain(ctx, w, h, df, sf);
    else if (theme === 'coast') drawCoast(ctx, w, h, df, sf);
    else if (theme === 'town') drawTown(ctx, w, h, df, sf);
    else if (theme === 'cave') drawCave(ctx, w, h, df, sf, effectiveFloor);
    else if (theme === 'castle') drawCastle(ctx, w, h, df, sf, effectiveFloor);
    else if (theme === 'swamp') drawSwamp(ctx, w, h, df, sf);
    else drawShip(ctx, w, h, df, sf, effectiveFloor);
  } finally {
    activeRoomCollector = null;
    activeChestCollector = null;
    activePortalCollector = null;
    activeEdgeCollector = null;
    activeEdgeHints = null;
  }

  applyAtmosphere(ctx, w, h, atmosphere);

  // Dış mekan kenarlarında koyu çerçeve/vignette KULLANMA ki harita uzatıldığında karanlık çizgi oluşmasın!
  if (isIndoor) {
    const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.42, w / 2, h / 2, w * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(4,6,12,0.28)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  if (showBanner) {
    const sub =
      effectiveFloor !== 'ground'
        ? `${FLOOR_LABELS[effectiveFloor]} • 1 Kare = ${feetPerSquare} ft`
        : `Ölçek: 1 Kare = ${feetPerSquare} ft`;
    drawBanner(ctx, mapName, sub);
  }

  return {
    dataUrl: canvas.toDataURL('image/jpeg', 0.92),
    mapName,
    feetPerSquare,
    rooms,
    suggestedChests,
    edgeMeta,
    portals,
  };
}

/**
 * Dış mekandaki bir yapı kapısına (Avcı Kulübesi, Gözetleme Kulesi, Mağara, Han vb.) tıklanınca
 * o yapıya özel 2D iç mekan haritası ve çıkış kapısı (exit portal) üretir!
 */
export function generateBuildingInteriorMap(
  interiorTheme: MapPortal['interiorTheme'],
  title: string,
  scale: MapScale = 'close',
  atmosphere: MapAtmosphere = 'original'
): GeneratedMapResult {
  if (interiorTheme === 'tavern' || interiorTheme === 'cave' || interiorTheme === 'castle' || interiorTheme === 'dungeon') {
    const res = generateTopDownMap(interiorTheme, 'medium', scale, atmosphere, true, false, 'ground');
    const exitX = interiorTheme === 'cave' ? 0.14 : 0.5;
    const exitY = interiorTheme === 'cave' ? 0.5 : 0.91;
    return {
      ...res,
      mapName: `${title} (İç Mekan)`,
      portals: [
        {
          id: `portal-exit-${Date.now()}`,
          label: `Dışarı Çık (${title})`,
          xPct: exitX,
          yPct: exitY,
          kind: 'exit',
          interiorTheme,
        },
      ],
    };
  }

  // Özel 2D Kulübe veya Taş Kule İç Mekan Çizimi
  const w = 1400;
  const h = 900;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const sf = scale === 'close' ? 1.1 : scale === 'far' ? 0.78 : 0.94;
  const feetPerSquare = scale === 'close' ? 5 : scale === 'medium' ? 10 : 30;
  const rooms: MapRoomLabel[] = [];
  const suggestedChests: SuggestedChestSpot[] = [];
  const portals: MapPortal[] = [];
  const edgeMeta: MapEdgeMeta = { north: [], south: [], east: [], west: [], groundRgb: [28, 38, 24] };

  activeMapDims = { w, h };
  activeRoomCollector = rooms;
  activeChestCollector = suggestedChests;
  activeChestMax = 1;
  activePortalCollector = portals;
  activeEdgeCollector = edgeMeta;
  activeEdgeHints = null;

  try {
    paintFbmGround(
      ctx,
      w,
      h,
      [
        [18, 28, 16],
        [26, 40, 22],
        [34, 50, 28],
      ],
      0.025
    );

    if (interiorTheme === 'tower') {
      const cx = w / 2;
      const cy = h / 2;
      const rad = 310;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.clip();
      fillStoneFloor(ctx, cx - rad, cy - rad, rad * 2, rad * 2, '#47454f', 32);
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 28;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#71717a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, cy, rad - 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      drawSpiralStairs(ctx, cx - 135, cy - 95, 58, 'Üst Kule Merdiveni');
      drawWeaponRackTopDown(ctx, cx + 115, cy - 130, 120, false);
      drawBedTopDown(ctx, cx + 150, cy + 40, 44, 68, 0, '#1e3a8a');
      drawRoundTable(ctx, cx - 15, cy + 25, 38);
      drawCrateOrBarrel(ctx, cx - 150, cy + 105, true, 1.1);
      drawCrateOrBarrel(ctx, cx - 105, cy + 125, false, 1.05);
      drawTorch(ctx, cx - 220, cy, 130);
      drawTorch(ctx, cx + 220, cy, 130);
      drawDoor(ctx, cx, cy + rad, false, 'DIŞARI ÇIKIŞ');
      drawLabel(ctx, `${title} — İç Mekan`, cx, cy - 190, '#fde68a');
      recordChestSpot(cx + 95, cy + 145, 'Kule Sandığı');
      recordPortal(cx, cy + rad, `Dışarı Çık (${title})`, 'tower', 'exit');
    } else {
      // Sıcak, Zengin Detaylı 2D Avcı / Oduncu / Cadı Kulübesi İçi!
      const bw = 780;
      const bh = 560;
      const bx = Math.round((w - bw) / 2);
      const by = Math.round((h - bh) / 2);
      fillWoodFloor(ctx, bx, by, bw, bh, '#6b4226', 18);
      drawWallRect(ctx, bx, by, bw, bh, 22);

      // Sol duvar taş şömine + ayı postu kilimi
      drawFireplaceDetailed(ctx, bx + 26, by + bh * 0.48, true, 1);
      drawLabel(ctx, 'Şömine', bx + 98, by + bh * 0.48 - 60);

      // Sağ üst: Yatak & Komodin bölmesi
      const rugCol = pick(['#7f1d1d', '#14532d', '#1e3a8a']);
      ctx.fillStyle = rugCol;
      ctx.fillRect(bx + bw - 255, by + 32, 215, 195);
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(bx + bw - 249, by + 38, 203, 183);
      drawBedTopDown(ctx, bx + bw - 105, by + 115, 68, 92, 0, '#991b1b');
      drawBookshelfTopDown(ctx, bx + bw - 195, by + 34, 92, 18, false);
      drawLabel(ctx, 'Yatak Köşesi', bx + bw - 155, by + 205);

      // Sol üst: Mutfak & Erzak Kileri
      drawCrateOrBarrel(ctx, bx + 62, by + 56, true, 1.15);
      drawCrateOrBarrel(ctx, bx + 106, by + 56, true, 1.15);
      drawCrateOrBarrel(ctx, bx + 62, by + 104, false, 1.1);
      drawWeaponRackTopDown(ctx, bx + 230, by + 32, 120, false);

      // Orta: Büyük Ahşap Yemek / Çalışma Masası
      drawRoundTable(ctx, bx + bw * 0.46, by + bh * 0.54, 46 * Math.min(1.1, sf));

      // Sağ alt: Hazine Sandığı + Kiler rafları
      drawCrateOrBarrel(ctx, bx + bw - 62, by + bh - 64, false, 1.1);
      drawCrateOrBarrel(ctx, bx + bw - 108, by + bh - 64, true, 1.05);
      recordChestSpot(bx + bw - 82, by + bh - 126, `${title} Sandığı`);

      drawTorch(ctx, bx + bw - 34, by + bh * 0.48, 125);
      drawDoor(ctx, bx + bw / 2, by + bh, false, 'DIŞARI ÇIKIŞ');
      drawLabel(ctx, `${title} — İç Mekan`, bx + bw / 2, by + 68, '#fde68a');
      recordPortal(bx + bw / 2, by + bh, `Dışarı Çık (${title})`, 'cabin', 'exit');
    }
  } finally {
    activeRoomCollector = null;
    activeChestCollector = null;
    activePortalCollector = null;
    activeEdgeCollector = null;
  }

  applyAtmosphere(ctx, w, h, atmosphere);
  drawBanner(ctx, `${title} (İç Mekan)`, `Kapıya tıklayarak dışarı çıkabilirsin • 1 Kare = ${feetPerSquare} ft`);

  return {
    dataUrl: canvas.toDataURL('image/jpeg', 0.92),
    mapName: `${title} (İç Mekan)`,
    feetPerSquare,
    rooms,
    suggestedChests,
    edgeMeta,
    portals,
  };
}

function loadImgElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

/**
 * Mevcut haritanın birleşim kenarından:
 * - 64 noktalı kesin kenar zemin renk profilini (edgeStripRGB — küt renk geçişini tamamen bitirir!)
 * - Eğer mapEdgeMeta yoksa fallback olarak yol & nehir konumlarını okur!
 */
function analyzeMapEdge(
  existingImg: HTMLImageElement,
  direction: MapExtendDirection,
  existingMeta?: MapEdgeMeta
): MapEdgeHints {
  const sw = 320;
  const sh = 200;
  const sc = document.createElement('canvas');
  sc.width = sw;
  sc.height = sh;
  const sctx = sc.getContext('2d')!;
  sctx.drawImage(existingImg, 0, 0, sw, sh);
  const data = sctx.getImageData(0, 0, sw, sh).data;

  const buckets = 64;
  const stripDepth = 4;
  const rawRGB: [number, number, number][] = [];

  for (let i = 0; i < buckets; i++) {
    const t = (i + 0.5) / buckets;
    let sr = 0;
    let sg = 0;
    let sb = 0;
    let cnt = 0;
    for (let d = 1; d <= stripDepth; d++) {
      let px = 0;
      let py = 0;
      if (direction === 'north') {
        px = clamp(Math.floor(t * sw), 0, sw - 1);
        py = clamp(d, 0, sh - 1);
      } else if (direction === 'south') {
        px = clamp(Math.floor(t * sw), 0, sw - 1);
        py = clamp(sh - 1 - d, 0, sh - 1);
      } else if (direction === 'east') {
        px = clamp(sw - 1 - d, 0, sw - 1);
        py = clamp(Math.floor(t * sh), 0, sh - 1);
      } else {
        px = clamp(d, 0, sw - 1);
        py = clamp(Math.floor(t * sh), 0, sh - 1);
      }
      const idx = (py * sw + px) * 4;
      sr += data[idx];
      sg += data[idx + 1];
      sb += data[idx + 2];
      cnt++;
    }
    rawRGB.push([sr / cnt, sg / cnt, sb / cnt]);
  }

  const isRiverPx = rawRGB.map(([r, g, b]) => b > r + 28 && b > 82 && b >= g - 12);
  const groundSamples = rawRGB.filter((_, i) => !isRiverPx[i]);
  const medianOf = (vals: number[]) => {
    if (vals.length === 0) return 40;
    const sorted = [...vals].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)];
  };
  const medR = medianOf(groundSamples.map((c) => c[0]));
  const medG = medianOf(groundSamples.map((c) => c[1]));
  const medB = medianOf(groundSamples.map((c) => c[2]));
  const edgeGroundRGB: [number, number, number] = existingMeta?.groundRgb
    ? [
        Math.round(existingMeta.groundRgb[0] * 0.55 + medR * 0.45),
        Math.round(existingMeta.groundRgb[1] * 0.55 + medG * 0.45),
        Math.round(existingMeta.groundRgb[2] * 0.55 + medB * 0.45),
      ]
    : [clamp(Math.round(medR), 14, 232), clamp(Math.round(medG), 14, 236), clamp(Math.round(medB), 14, 242)];

  // Yol/nehir/ağaç piksellerini zemin şeridinden temizleyip yumuşak 64-noktalı zemin renk profili oluştur!
  const cleanStrip: [number, number, number][] = rawRGB.map(([r, g, b], i) => {
    if (isRiverPx[i] || Math.hypot(r - medR, g - medG, b - medB) > 42) {
      return [...edgeGroundRGB];
    }
    return [r, g, b];
  });
  // 5-noktalı yumuşatma filtresi (pürüzsüz zemin renk şeridi)
  const edgeStripRGB: [number, number, number][] = cleanStrip.map((_, i) => {
    let r = 0;
    let g = 0;
    let b = 0;
    let n = 0;
    for (let k = -2; k <= 2; k++) {
      const idx = clamp(i + k, 0, cleanStrip.length - 1);
      r += cleanStrip[idx][0];
      g += cleanStrip[idx][1];
      b += cleanStrip[idx][2];
      n++;
    }
    return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
  });

  const seamSide: MapEdgeHints['seamSide'] =
    direction === 'north'
      ? 'south'
      : direction === 'south'
      ? 'north'
      : direction === 'east'
      ? 'west'
      : 'east';

  // KESİN METADATA VARSA %100 DOĞRU 90° KONUMLARI KULLAN! (Tahmin yok!)
  if (existingMeta) {
    const connectors = existingMeta[direction] || [];
    const roadConns = connectors.filter((c) => c.kind === 'road');
    const riverConns = connectors.filter((c) => c.kind === 'river');
    return {
      seamSide,
      edgeGroundRGB,
      edgeStripRGB,
      roadAnchors: roadConns.map((c) => c.t),
      riverAnchors: riverConns.map((c) => c.t),
      preferredRoadStyle: roadConns[0]?.style,
      sourceBiome: existingMeta.biome,
    };
  }

  // Fallback (eski kaydedilmiş metadata'sız haritalar için piksel taraması)
  const isRoadPx = rawRGB.map(([r, g, b], i) => {
    if (i < 3 || i >= buckets - 3 || isRiverPx[i]) return false;
    if (Math.hypot(r - medR, g - medG, b - medB) < 20) return false;
    const bright = (r + g + b) / 3;
    if (r - g > 44 && r > 125) return false;
    if (g > r + 14 && g > b + 12) return false;
    const isDirt = r >= g - 4 && g >= b - 4 && r - b >= 12 && r - b <= 74 && bright >= 56 && bright <= 198;
    const isStone = Math.abs(r - g) <= 18 && Math.abs(g - b) <= 22 && bright >= 62 && bright <= 185;
    return isDirt || isStone;
  });

  const extractRuns = (flags: boolean[], minLen: number, maxLen: number): number[] => {
    const anchors: number[] = [];
    let start = -1;
    for (let i = 0; i <= flags.length; i++) {
      if (i < flags.length && flags[i]) {
        if (start === -1) start = i;
      } else if (start !== -1) {
        const len = i - start;
        if (len >= minLen && len <= maxLen) {
          const center = (start + (i - 1)) / 2 / (buckets - 1);
          if (anchors.every((a) => Math.abs(a - center) > 0.14)) {
            anchors.push(clamp(center, 0.08, 0.92));
          }
        }
        start = -1;
      }
    }
    return anchors.slice(0, 2);
  };

  return {
    seamSide,
    edgeGroundRGB,
    edgeStripRGB,
    roadAnchors: extractRuns(isRoadPx, 2, 11),
    riverAnchors: extractRuns(isRiverPx, 2, 18),
  };
}

/**
 * Mevcut haritayı HİÇ BOZMADAN, ESNETMEDEN (1:1 ölçekte) ve İÇ İÇE BLENDLEMEDEN seçilen yöne uzatır!
 * 90 derecelik kesin yol/nehir bağlantılarını ve kenar renk şeridini korur.
 */
export async function extendMapDirectional(opts: {
  existingDataUrl: string;
  existingEdgeMeta?: MapEdgeMeta;
  direction: MapExtendDirection;
  oldCols: number;
  oldRows: number;
  addCols: number;
  addRows: number;
  theme: MapTheme;
  density: MapDensity;
  scale: MapScale;
  atmosphere: MapAtmosphere;
  floor?: MapFloorLevel;
}): Promise<{
  dataUrl: string;
  mapName: string;
  rooms: MapRoomLabel[];
  suggestedChests: SuggestedChestSpot[];
  portals: MapPortal[];
  edgeMeta: MapEdgeMeta;
}> {
  const {
    existingDataUrl,
    existingEdgeMeta,
    direction,
    oldCols,
    oldRows,
    addCols,
    addRows,
    theme,
    density,
    scale,
    atmosphere,
    floor = 'ground',
  } = opts;

  const existingImg = await loadImgElement(existingDataUrl);
  const edgeHints = analyzeMapEdge(existingImg, direction, existingEdgeMeta);

  const isHorizontal = direction === 'east' || direction === 'west';
  const totalCols = isHorizontal ? oldCols + addCols : oldCols;
  const totalRows = isHorizontal ? oldRows : oldRows + addRows;

  // 1:1 SABİT DÜNYA ÖLÇEĞİ + ASİMETRİK KESİLME ÖNLEYİCİ UNİFORM ÖLÇEKLEME!
  const baseCellPx = 38.89;
  const rawOldW = Math.round(oldCols * baseCellPx);
  const rawOldH = Math.round(oldRows * baseCellPx);
  const rawNewW = isHorizontal ? Math.round(addCols * baseCellPx) : rawOldW;
  const rawNewH = isHorizontal ? rawOldH : Math.round(addRows * baseCellPx);
  const rawTotalW = isHorizontal ? rawOldW + rawNewW : rawOldW;
  const rawTotalH = isHorizontal ? rawOldH : rawOldH + rawNewH;

  // Eğer dikey/yatay zincirleme uzatmada bir kenar 1800px'i aşarsa İKİ KENARI BİRDEN eşit oranla küçült (asimetrik kayma 0!)
  const genUniformScale = Math.min(1, 1800 / Math.max(rawNewW, rawNewH));
  const genW = Math.max(560, Math.round(rawNewW * genUniformScale));
  const genH = Math.max(520, Math.round(rawNewH * genUniformScale));

  const continuation = generateTopDownMap(
    theme,
    density,
    scale,
    atmosphere,
    false,
    false,
    floor,
    { w: genW, h: genH },
    edgeHints
  );
  const newImg = await loadImgElement(continuation.dataUrl);

  // Final kompozit tuvali tek seferde orantılı ölçekle (maks 2200px)
  const finalScale = Math.min(1, 2200 / Math.max(rawTotalW, rawTotalH));
  const outW = Math.max(800, Math.round(rawTotalW * finalScale));
  const outH = Math.max(560, Math.round(rawTotalH * finalScale));

  const oldW = isHorizontal ? Math.round((oldCols / totalCols) * outW) : outW;
  const oldH = isHorizontal ? outH : Math.round((oldRows / totalRows) * outH);
  const newW = isHorizontal ? outW - oldW : outW;
  const newH = isHorizontal ? outH : outH - oldH;

  const oldX = direction === 'west' ? newW : 0;
  const oldY = direction === 'north' ? newH : 0;
  const newX = direction === 'east' ? oldW : 0;
  const newY = direction === 'south' ? oldH : 0;

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#090b12';
  ctx.fillRect(0, 0, outW, outH);

  // 1. Mevcut haritayı birebir koruyarak kendi bölgesine çiz
  ctx.drawImage(existingImg, oldX, oldY, oldW, oldH);

  // 2. Yeni devam haritasını ÇAKIŞMASIZ ve GHOST-BLENDSİZ olarak tam bitişik çiz (sadece 14px mikro anti-alias!)
  const microSeam = 14;
  const patchW = newW + (isHorizontal ? microSeam : 0);
  const patchH = newH + (isHorizontal ? 0 : microSeam);
  const patchCanvas = document.createElement('canvas');
  patchCanvas.width = patchW;
  patchCanvas.height = patchH;
  const pctx = patchCanvas.getContext('2d')!;
  pctx.drawImage(newImg, 0, 0, patchW, patchH);

  pctx.globalCompositeOperation = 'destination-in';
  let grad: CanvasGradient;
  if (direction === 'east') {
    const sr = microSeam / patchW;
    grad = pctx.createLinearGradient(0, 0, patchW, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(sr, 'rgba(0,0,0,1)');
    grad.addColorStop(1, 'rgba(0,0,0,1)');
  } else if (direction === 'west') {
    const sr = microSeam / patchW;
    grad = pctx.createLinearGradient(0, 0, patchW, 0);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(1 - sr, 'rgba(0,0,0,1)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
  } else if (direction === 'south') {
    const sr = microSeam / patchH;
    grad = pctx.createLinearGradient(0, 0, 0, patchH);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(sr, 'rgba(0,0,0,1)');
    grad.addColorStop(1, 'rgba(0,0,0,1)');
  } else {
    const sr = microSeam / patchH;
    grad = pctx.createLinearGradient(0, 0, 0, patchH);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(1 - sr, 'rgba(0,0,0,1)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
  }
  pctx.fillStyle = grad;
  pctx.fillRect(0, 0, patchW, patchH);
  pctx.globalCompositeOperation = 'source-over';

  const drawPatchX = direction === 'east' ? newX - microSeam : newX;
  const drawPatchY = direction === 'south' ? newY - microSeam : newY;
  ctx.drawImage(patchCanvas, drawPatchX, drawPatchY);

  // Yeni bölgenin oda etiketlerini, sandıklarını ve kapı portallarını global 0..1 yüzdelerine haritala
  const mapPct = (xPct: number, yPct: number) => ({
    xPct: isHorizontal ? (newX + xPct * newW) / outW : xPct,
    yPct: isHorizontal ? yPct : (newY + yPct * newH) / outH,
  });

  const mappedRooms: MapRoomLabel[] = continuation.rooms.map((r, i) => {
    const pos = mapPct(r.xPct, r.yPct);
    return {
      ...r,
      id: `room-ext-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 5)}`,
      xPct: clamp(pos.xPct, 0.03, 0.97),
      yPct: clamp(pos.yPct, 0.04, 0.96),
    };
  });

  const mappedChests: SuggestedChestSpot[] = continuation.suggestedChests.map((c) => {
    const pos = mapPct(c.xPct, c.yPct);
    return {
      ...c,
      xPct: clamp(pos.xPct, 0.04, 0.96),
      yPct: clamp(pos.yPct, 0.05, 0.95),
    };
  });

  const mappedPortals: MapPortal[] = continuation.portals.map((pt, i) => {
    const pos = mapPct(pt.xPct, pt.yPct);
    return {
      ...pt,
      id: `portal-ext-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 5)}`,
      xPct: clamp(pos.xPct, 0.04, 0.96),
      yPct: clamp(pos.yPct, 0.05, 0.95),
    };
  });

  // Birleştirilmiş haritanın 4 kenarındaki kesin 90° çıkışlarını güncelle (zincirleme uzatma desteği!)
  const oldMeta: MapEdgeMeta = existingEdgeMeta || {
    north: [],
    south: [],
    east: [],
    west: [],
    groundRgb: edgeHints.edgeGroundRGB,
  };
  const newMeta = continuation.edgeMeta;
  const remapSideList = (
    oldList: MapEdgeConnector[],
    newList: MapEdgeConnector[],
    oldSpan: number,
    newSpan: number,
    newFirst: boolean
  ): MapEdgeConnector[] => {
    const tot = oldSpan + newSpan;
    const oldMapped = oldList.map((c) => ({
      ...c,
      t: Number(((newFirst ? newSpan / tot : 0) + c.t * (oldSpan / tot)).toFixed(4)),
    }));
    const newMapped = newList.map((c) => ({
      ...c,
      t: Number(((newFirst ? 0 : oldSpan / tot) + c.t * (newSpan / tot)).toFixed(4)),
    }));
    return [...oldMapped, ...newMapped];
  };

  const mergedEdgeMeta: MapEdgeMeta = isHorizontal
    ? {
        west: direction === 'west' ? newMeta.west : oldMeta.west,
        east: direction === 'east' ? newMeta.east : oldMeta.east,
        north: remapSideList(oldMeta.north, newMeta.north, oldCols, addCols, direction === 'west'),
        south: remapSideList(oldMeta.south, newMeta.south, oldCols, addCols, direction === 'west'),
        groundRgb: newMeta.groundRgb,
        biome: newMeta.biome || oldMeta.biome,
      }
    : {
        north: direction === 'north' ? newMeta.north : oldMeta.north,
        south: direction === 'south' ? newMeta.south : oldMeta.south,
        west: remapSideList(oldMeta.west, newMeta.west, oldRows, addRows, direction === 'north'),
        east: remapSideList(oldMeta.east, newMeta.east, oldRows, addRows, direction === 'north'),
        groundRgb: newMeta.groundRgb,
        biome: newMeta.biome || oldMeta.biome,
      };

  const webp = canvas.toDataURL('image/webp', 0.86);
  const finalDataUrl = webp.startsWith('data:image/webp')
    ? webp
    : canvas.toDataURL('image/jpeg', 0.86);

  return {
    dataUrl: finalDataUrl,
    mapName: continuation.mapName,
    rooms: mappedRooms,
    suggestedChests: mappedChests,
    portals: mappedPortals,
    edgeMeta: mergedEdgeMeta,
  };
}

/* ================= DOKU, IŞIK, GÖLGE & DETAYLI OBJE KATMANLARI ================= */

function applyAtmosphere(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  atm: MapAtmosphere
) {
  if (atm === 'night') {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, 'rgba(10, 20, 64, 0.44)');
    g.addColorStop(1, 'rgba(6, 12, 38, 0.52)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  } else if (atm === 'torch') {
    const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.08, w / 2, h / 2, w * 0.65);
    g.addColorStop(0, 'rgba(251, 146, 60, 0.14)');
    g.addColorStop(0.55, 'rgba(30, 15, 8, 0.24)');
    g.addColorStop(1, 'rgba(8, 5, 4, 0.58)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  } else if (atm === 'cursed') {
    const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.12, w / 2, h / 2, w * 0.7);
    g.addColorStop(0, 'rgba(88, 28, 135, 0.18)');
    g.addColorStop(1, 'rgba(127, 29, 29, 0.36)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  } else if (atm === 'mist') {
    for (let i = 0; i < 22; i++) {
      const mx = rand(0, w);
      const my = rand(0, h);
      const mr = rand(140, 340);
      const g = ctx.createRadialGradient(mx, my, 12, mx, my, mr);
      g.addColorStop(0, 'rgba(226, 232, 240, 0.16)');
      g.addColorStop(1, 'rgba(226, 232, 240, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawNoiseSpeckles(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  count: number,
  alpha = 0.05
) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    ctx.fillStyle =
      i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha * 1.4})`;
    ctx.fillRect(x + Math.random() * w, y + Math.random() * h, rand(1.5, 4.5), rand(1.5, 4.5));
  }
  ctx.restore();
}

function fillStoneFloor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  baseHex = '#3c3845',
  tile = 34
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = baseHex;
  ctx.fillRect(x, y, w, h);

  for (let py = y; py < y + h; py += tile) {
    const rowIdx = Math.floor((py - y) / tile);
    const offset = rowIdx % 2 === 0 ? 0 : tile * 0.5;
    for (let px = x - tile; px < x + w; px += tile) {
      const hash = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453;
      const frac = hash - Math.floor(hash);
      const shade = (frac - 0.5) * 26;
      const tx = px + offset;

      ctx.fillStyle =
        shade > 0 ? `rgba(255,250,240,${shade / 240})` : `rgba(0,0,0,${-shade / 170})`;
      ctx.fillRect(tx + 1.5, py + 1.5, tile - 3, tile - 3);

      // Taş kenar vurgusu (bevel)
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(tx + 1.5, py + 1.5, tile - 3, 2);

      // Derz çizgisi
      ctx.strokeStyle = 'rgba(8, 8, 12, 0.58)';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(tx, py, tile, tile);

      // Doğal çatlak veya yosun detayı
      if (frac > 0.87) {
        ctx.strokeStyle = 'rgba(0,0,0,0.44)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(tx + tile * 0.18, py + tile * 0.25);
        ctx.lineTo(tx + tile * 0.52, py + tile * 0.58);
        ctx.lineTo(tx + tile * 0.78, py + tile * 0.48);
        ctx.stroke();
      } else if (frac < 0.06) {
        ctx.fillStyle = 'rgba(34, 85, 48, 0.32)';
        ctx.beginPath();
        ctx.arc(tx + tile * 0.3, py + tile * 0.7, tile * 0.18, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  drawNoiseSpeckles(ctx, x, y, w, h, Math.min(700, Math.floor((w * h) / 1100)), 0.045);
  ctx.restore();
}

function fillWoodFloor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  baseHex = '#5b3920',
  plankH = 18
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = baseHex;
  ctx.fillRect(x, y, w, h);

  for (let py = y; py < y + h; py += plankH) {
    const idx = Math.floor((py - y) / plankH);
    const hash = Math.sin(idx * 37.3 + x * 0.13) * 43758.5453;
    const frac = hash - Math.floor(hash);
    ctx.fillStyle =
      frac > 0.6
        ? 'rgba(255,215,170,0.065)'
        : frac < 0.3
        ? 'rgba(0,0,0,0.1)'
        : 'rgba(0,0,0,0.02)';
    ctx.fillRect(x, py, w, plankH);

    // Ahşap damarları
    ctx.strokeStyle = 'rgba(25, 12, 4, 0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, py + plankH * 0.35);
    ctx.lineTo(x + w, py + plankH * 0.38);
    ctx.moveTo(x, py + plankH * 0.72);
    ctx.lineTo(x + w, py + plankH * 0.69);
    ctx.stroke();

    // Tahta derzi
    ctx.strokeStyle = 'rgba(18, 8, 3, 0.75)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();

    const startJoint = x + ((idx * 113) % 170) + 45;
    for (let jx = startJoint; jx < x + w; jx += 190) {
      ctx.beginPath();
      ctx.moveTo(jx, py);
      ctx.lineTo(jx, py + plankH);
      ctx.stroke();

      ctx.fillStyle = 'rgba(15, 8, 4, 0.78)';
      ctx.fillRect(jx - 5, py + 3, 2, 2);
      ctx.fillRect(jx - 5, py + plankH - 5, 2, 2);
      ctx.fillRect(jx + 3, py + 3, 2, 2);
      ctx.fillRect(jx + 3, py + plankH - 5, 2, 2);
    }
  }
  ctx.restore();
}

function drawWallRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  thickness = 14
) {
  ctx.save();
  // İç ve dış ortam gölgesi (Ambient Occlusion)
  ctx.strokeStyle = 'rgba(0,0,0,0.52)';
  ctx.lineWidth = thickness + 12;
  ctx.strokeRect(x, y, w, h);

  ctx.strokeStyle = '#1b1922';
  ctx.lineWidth = thickness;
  ctx.strokeRect(x, y, w, h);

  ctx.strokeStyle = '#625d72';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(
    x - thickness / 2 + 2,
    y - thickness / 2 + 2,
    w + thickness - 4,
    h + thickness - 4
  );
  ctx.restore();
}

function drawDoor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  vertical: boolean,
  label?: string
) {
  ctx.save();
  // Taş kapı eşiği
  ctx.fillStyle = '#26232d';
  if (vertical) ctx.fillRect(x - 10, y - 28, 20, 56);
  else ctx.fillRect(x - 28, y - 10, 56, 20);

  // Ahşap kapı kanadı + demir şeritler
  ctx.fillStyle = '#7c3f12';
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  if (vertical) {
    ctx.fillRect(x - 5, y - 23, 10, 46);
    ctx.strokeRect(x - 5, y - 23, 10, 46);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(x - 5, y - 12, 10, 3);
    ctx.fillRect(x - 5, y + 9, 10, 3);
  } else {
    ctx.fillRect(x - 23, y - 5, 46, 10);
    ctx.strokeRect(x - 23, y - 5, 46, 10);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(x - 12, y - 5, 3, 10);
    ctx.fillRect(x + 9, y - 5, 3, 10);
  }

  if (label) drawLabel(ctx, label, x, vertical ? y - 34 : y - 22, '#4ade80');
  ctx.restore();
}

function drawTorch(ctx: CanvasRenderingContext2D, x: number, y: number, radius = 110) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 2, x, y, radius);
  g.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
  g.addColorStop(0.28, 'rgba(251, 146, 60, 0.28)');
  g.addColorStop(0.65, 'rgba(234, 88, 12, 0.08)');
  g.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Demir meşale çanağı
  ctx.fillStyle = '#27272a';
  ctx.beginPath();
  ctx.arc(x, y, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.arc(x, y, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fef9c3';
  ctx.beginPath();
  ctx.arc(x, y, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRoundTable(ctx: CanvasRenderingContext2D, x: number, y: number, r = 32) {
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.45;
    const cx = x + Math.cos(a) * (r + 12);
    const cy = y + Math.sin(a) * (r + 12);
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.arc(cx + 3, cy + 4, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4a2810';
    ctx.strokeStyle = '#1f1007';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.arc(x + 6, y + 7, r, 0, Math.PI * 2);
  ctx.fill();

  const tg = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
  tg.addColorStop(0, '#965d30');
  tg.addColorStop(1, '#5c3317');
  ctx.fillStyle = tg;
  ctx.strokeStyle = '#241105';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ahşap halka + kupalar + mum ışığı
  ctx.strokeStyle = 'rgba(30, 14, 4, 0.3)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#e7e5e4';
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.22, Math.max(2.6, r * 0.12), 0, Math.PI * 2);
  ctx.arc(x + r * 0.32, y + r * 0.2, Math.max(2.6, r * 0.12), 0, Math.PI * 2);
  ctx.fill();

  drawTorch(ctx, x, y, r * 1.45);
  ctx.restore();
}

function drawCrateOrBarrel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  isBarrel: boolean,
  scale = 1
) {
  ctx.save();
  const s = Math.max(0.65, scale);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  if (isBarrel) {
    const r = 13.5 * s;
    ctx.beginPath();
    ctx.arc(x + 4, y + 5, r, 0, Math.PI * 2);
    ctx.fill();

    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
    g.addColorStop(0, '#8a5228');
    g.addColorStop(1, '#4c2910');
    ctx.fillStyle = g;
    ctx.strokeStyle = '#241206';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#71717a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    const sz = 25 * s;
    ctx.fillRect(x - sz / 2 + 4, y - sz / 2 + 5, sz, sz);
    ctx.fillStyle = '#7c4b24';
    ctx.strokeStyle = '#241206';
    ctx.lineWidth = 2;
    ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
    ctx.strokeRect(x - sz / 2, y - sz / 2, sz, sz);
    ctx.strokeStyle = 'rgba(28, 14, 5, 0.65)';
    ctx.beginPath();
    ctx.moveTo(x - sz / 2, y - sz / 2);
    ctx.lineTo(x + sz / 2, y + sz / 2);
    ctx.moveTo(x + sz / 2, y - sz / 2);
    ctx.lineTo(x - sz / 2, y + sz / 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPillar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.beginPath();
  ctx.arc(x + 6, y + 7, r * 1.05, 0, Math.PI * 2);
  ctx.fill();

  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, '#78716c');
  g.addColorStop(0.7, '#44403c');
  g.addColorStop(1, '#1c1917');
  ctx.fillStyle = g;
  ctx.strokeStyle = '#a8a29e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Sütun yivleri
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.68, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawTreeTopDown(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  palette: 'summer' | 'autumn' | 'dark' | 'cypress'
) {
  ctx.save();
  // Yumuşak zemin gölgesi
  const sg = ctx.createRadialGradient(x + r * 0.3, y + r * 0.35, r * 0.1, x + r * 0.3, y + r * 0.35, r * 1.15);
  sg.addColorStop(0, 'rgba(0,0,0,0.48)');
  sg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(x + r * 0.3, y + r * 0.35, r * 1.15, 0, Math.PI * 2);
  ctx.fill();

  const colors =
    palette === 'autumn'
      ? { deep: '#5c1d0c', mid: '#9a3412', hi: '#ea580c', tip: '#fb923c' }
      : palette === 'dark'
      ? { deep: '#0b2618', mid: '#14452b', hi: '#1e6b43', tip: '#34d399' }
      : palette === 'cypress'
      ? { deep: '#17281a', mid: '#264226', hi: '#3f6212', tip: '#65a30d' }
      : { deep: '#0c331b', mid: '#165a2e', hi: '#228b42', tip: '#4ade80' };

  // Ana yaprak tabanı (organik tırtıklı silüet)
  const lobes = 9;
  const phase = (x * 0.07 + y * 0.05) % (Math.PI * 2);
  ctx.fillStyle = colors.deep;
  ctx.beginPath();
  for (let i = 0; i <= lobes * 2; i++) {
    const a = (i / (lobes * 2)) * Math.PI * 2 + phase;
    const rad = i % 2 === 0 ? r * 1.04 : r * 0.84;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  // Orta yaprak kümeleri
  for (let i = 0; i < 7; i++) {
    const a = (i * Math.PI * 2) / 7 + phase;
    const dist = r * 0.42;
    ctx.fillStyle = colors.mid;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * dist, y + Math.sin(a) * dist, r * 0.48, 0, Math.PI * 2);
    ctx.fill();
  }

  // Güneş gören üst yaprak katmanı (sol-üst ışık)
  for (let i = 0; i < 4; i++) {
    const a = -2.3 + i * 0.65;
    ctx.fillStyle = colors.hi;
    ctx.globalAlpha = 0.62;
    ctx.beginPath();
    ctx.arc(
      x + Math.cos(a) * r * 0.34,
      y + Math.sin(a) * r * 0.34,
      r * 0.36,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
  ctx.fillStyle = colors.tip;
  ctx.globalAlpha = 0.34;
  ctx.beginPath();
  ctx.arc(x - r * 0.24, y - r * 0.24, r * 0.28, 0, Math.PI * 2);
  ctx.fill();

  // Merkez gövde noktası
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = '#3b210e';
  ctx.beginPath();
  ctx.arc(x, y, Math.max(3, r * 0.12), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRockCluster(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, moss = true) {
  ctx.save();
  const count = r > 18 ? 3 : 2;
  for (let i = 0; i < count; i++) {
    const ox = i === 0 ? 0 : Math.cos(i * 2.4 + x) * r * 0.62;
    const oy = i === 0 ? 0 : Math.sin(i * 2.4 + y) * r * 0.55;
    const rr = i === 0 ? r : r * rand(0.48, 0.72);

    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(x + ox + 4, y + oy + 5, rr, rr * 0.85, 0.3, 0, Math.PI * 2);
    ctx.fill();

    const g = ctx.createRadialGradient(x + ox - rr * 0.3, y + oy - rr * 0.3, 1, x + ox, y + oy, rr);
    g.addColorStop(0, '#8b857e');
    g.addColorStop(0.6, '#57534e');
    g.addColorStop(1, '#292524');
    ctx.fillStyle = g;
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const sides = 7;
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * Math.PI * 2 + i;
      const rad = rr * (0.82 + ((Math.sin(s * 5.1 + x) + 1) * 0.14));
      const px = x + ox + Math.cos(a) * rad;
      const py = y + oy + Math.sin(a) * rad;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (moss && i === 0) {
      ctx.fillStyle = 'rgba(34, 139, 66, 0.38)';
      ctx.beginPath();
      ctx.arc(x + ox - rr * 0.2, y + oy + rr * 0.25, rr * 0.36, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color = '#fef3c7'
) {
  if (activeRoomCollector !== null) {
    activeRoomCollector.push({
      id: `room-${activeRoomCollector.length}-${Math.random().toString(36).slice(2, 6)}`,
      name: text,
      xPct: clamp(x / activeMapDims.w, 0.04, 0.96),
      yPct: clamp(y / activeMapDims.h, 0.05, 0.95),
      color,
    });
    return;
  }
  ctx.save();
  ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
  const tw = ctx.measureText(text).width;
  ctx.fillStyle = 'rgba(10, 12, 20, 0.84)';
  ctx.strokeStyle = 'rgba(234, 179, 8, 0.48)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x - tw / 2 - 9, y - 11, tw + 18, 21, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 3.5);
  ctx.restore();
}

function drawBanner(ctx: CanvasRenderingContext2D, title: string, subtitle: string) {
  ctx.save();
  ctx.fillStyle = 'rgba(9, 11, 18, 0.88)';
  ctx.strokeStyle = 'rgba(234, 179, 8, 0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(18, 18, 310, 56, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fbbf24';
  ctx.font = '700 19px "Marcellus", Georgia, serif';
  ctx.fillText(title, 32, 43);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(subtitle, 32, 62);
  ctx.restore();
}

/* ================= ÇOK YÖNLÜ YOLLAR & ZENGİN KUŞ BAKIŞI MİMARİ/DOĞA DETAY YARDIMCILARI ================= */

function distToAnyPolyline(px: number, py: number, polys: Pt[][]): number {
  let best = Infinity;
  for (const poly of polys) {
    if (poly.length < 2) continue;
    const d = distToPolyline(px, py, poly);
    if (d < best) best = d;
  }
  return best;
}

type RoadStyle = 'dirt' | 'cobble' | 'snow' | 'canyon' | 'sand';

/**
 * Verilen poligonlardan (yol/nehir) ve mevcut yapılardan kesinlikle uzak, çakışmasız boş bir nokta bulur.
 */
function findFreeSpot(
  w: number,
  h: number,
  radius: number,
  avoidPolys: { poly: Pt[]; clearance: number }[],
  blockedZones: { x: number; y: number; r: number }[],
  preferredBox?: { xMin: number; xMax: number; yMin: number; yMax: number }
): Pt | null {
  const marginX = Math.max(105, radius + 34);
  const marginY = Math.max(115, radius + 34);

  const testPt = (x: number, y: number): boolean => {
    if (x < marginX || x > w - marginX || y < marginY || y > h - marginY) return false;
    // Sol üst başlık bandını koru
    if (x < 360 && y < 110) return false;
    // Devam haritasında yapıların yumuşak birleşim sınırında kesilmesini önle
    if (activeEdgeHints) {
      const s = activeEdgeHints.seamSide;
      if (s === 'south' && y > h * 0.78) return false;
      if (s === 'north' && y < h * 0.22) return false;
      if (s === 'east' && x > w * 0.78) return false;
      if (s === 'west' && x < w * 0.22) return false;
    }
    for (const item of avoidPolys) {
      if (item.poly.length >= 2 && distToPolyline(x, y, item.poly) < item.clearance + radius) {
        return false;
      }
    }
    for (const z of blockedZones) {
      if (Math.hypot(x - z.x, y - z.y) < z.r + radius + 24) return false;
    }
    return true;
  };

  if (preferredBox) {
    for (let i = 0; i < 80; i++) {
      const x = rand(preferredBox.xMin, preferredBox.xMax);
      const y = rand(preferredBox.yMin, preferredBox.yMax);
      if (testPt(x, y)) return { x, y };
    }
  }
  for (let i = 0; i < 160; i++) {
    const x = rand(marginX, w - marginX);
    const y = rand(marginY, h - marginY);
    if (testPt(x, y)) return { x, y };
  }
  return null;
}

/**
 * 90° Dik Kenar Çıkışlı, İçeride Doğal Kıvrımlı 3–4 Yönlü Kavşak Yol Ağı:
 * - Her yol kenardan TAM 90° (dik) açıyla girer/çıkar ve `recordEdgeConnector` ile kesin konumunu kaydeder.
 * - Harita içinde yumuşak kıvrımlarla ortak kavşak meydanında (hub) mantıklı biçimde birleşir.
 * - Devam haritasında eski haritanın 90° çıkış konumlarını BİREBİR yakalayıp pürüzsüz devam ettirir!
 */
function drawBranchingRoads(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sf: number,
  style: RoadStyle,
  opts?: {
    orientation?: 'horizontal' | 'vertical';
    includeFork?: boolean;
    customPolys?: Pt[][];
    drawSignpost?: boolean;
  }
): { allRoads: Pt[][]; hub: Pt; roadHalfW: number } {
  const effectiveStyle: RoadStyle = activeEdgeHints?.preferredRoadStyle || style;
  const roadHalfW = Math.max(18, Math.round(24 * sf));
  const palette =
    effectiveStyle === 'cobble'
      ? { verge: 'rgba(30,32,40,0.65)', base: '#575a68', hi: '#717586', rut: 'rgba(20,22,28,0.32)', pebble: '#94a3b8' }
      : effectiveStyle === 'snow'
      ? { verge: 'rgba(71,85,105,0.52)', base: '#64748b', hi: '#94a3b8', rut: 'rgba(30,41,59,0.38)', pebble: '#cbd5e1' }
      : effectiveStyle === 'canyon'
      ? { verge: 'rgba(66,32,16,0.52)', base: '#a66e46', hi: '#c28b5e', rut: 'rgba(62,28,12,0.32)', pebble: '#7c4527' }
      : effectiveStyle === 'sand'
      ? { verge: 'rgba(120,90,52,0.42)', base: '#bfa06b', hi: '#d4b886', rut: 'rgba(84,60,30,0.26)', pebble: '#8c6d42' }
      : { verge: 'rgba(42,30,18,0.7)', base: '#6f553b', hi: '#8b6d4c', rut: 'rgba(38,24,12,0.32)', pebble: '#a89275' };

  const allRoads: Pt[][] = [];
  let hub: Pt = { x: rand(w * 0.36, w * 0.64), y: rand(h * 0.36, h * 0.64) };
  let hasFork = false;

  type Side = 'north' | 'south' | 'east' | 'west';
  const edgePt = (side: Side, t: number, over = 24): Pt => {
    if (side === 'north') return { x: t * w, y: -over };
    if (side === 'south') return { x: t * w, y: h + over };
    if (side === 'west') return { x: -over, y: t * h };
    return { x: w + over, y: t * h };
  };
  // Dış kenardan içeri TAM 90° dik giren düz giriş parçası + kavşağa doğal kıvrım!
  // ÖNEMLİ: Gelen sınır bağlantılarında (isIncoming=true) köşeye yakın yolları ASLA 0.14..0.86'ya sıkıştırma!
  const buildPerpendicularBranch = (
    side: Side,
    t: number,
    targetHub: Pt,
    recordOut = true,
    isIncoming = false
  ): Pt[] => {
    const ct = isIncoming ? clamp(t, 0.03, 0.97) : clamp(t, 0.14, 0.86);
    if (recordOut) recordEdgeConnector(side, ct, 'road', effectiveStyle);
    const pEdge = edgePt(side, ct, 26);
    const straightDepth =
      side === 'north' || side === 'south'
        ? Math.min(72, Math.max(40, h * 0.1))
        : Math.min(72, Math.max(44, w * 0.1));
    const pStraight: Pt =
      side === 'north'
        ? { x: ct * w, y: straightDepth }
        : side === 'south'
        ? { x: ct * w, y: h - straightDepth }
        : side === 'west'
        ? { x: straightDepth, y: ct * h }
        : { x: w - straightDepth, y: ct * h };
    const pCtrl1: Pt =
      side === 'north'
        ? { x: ct * w, y: straightDepth + (targetHub.y - straightDepth) * 0.48 }
        : side === 'south'
        ? { x: ct * w, y: h - straightDepth + (targetHub.y - (h - straightDepth)) * 0.48 }
        : side === 'west'
        ? { x: straightDepth + (targetHub.x - straightDepth) * 0.48, y: ct * h }
        : { x: w - straightDepth + (targetHub.x - (w - straightDepth)) * 0.48, y: ct * h };
    const pCtrl2: Pt = {
      x: (pCtrl1.x + targetHub.x) / 2,
      y: (pCtrl1.y + targetHub.y) / 2,
    };
    const curved = sampleCubicBezier(pStraight, pCtrl1, pCtrl2, targetHub, 42);
    return [pEdge, ...curved];
  };

  if (opts?.customPolys && opts.customPolys.length > 0) {
    allRoads.push(...opts.customPolys);
    const first = opts.customPolys[0];
    hub = first[Math.floor(first.length / 2)] || hub;
  } else if (activeEdgeHints) {
    const seam = activeEdgeHints.seamSide;
    const opp: Side =
      seam === 'north' ? 'south' : seam === 'south' ? 'north' : seam === 'east' ? 'west' : 'east';
    const sideEdges: Side[] =
      seam === 'north' || seam === 'south' ? ['west', 'east'] : ['north', 'south'];

    if (activeEdgeHints.roadAnchors.length > 0) {
      // Kavşağı gelen yolların ortalamasına yakın, birleşimden makul mesafede konumlandır
      const avgT =
        activeEdgeHints.roadAnchors.reduce((acc, v) => acc + v, 0) / activeEdgeHints.roadAnchors.length;
      if (seam === 'north' || seam === 'south') {
        hub = {
          x: clamp(avgT * w + rand(-w * 0.08, w * 0.08), w * 0.28, w * 0.72),
          y: seam === 'north' ? rand(h * 0.44, h * 0.62) : rand(h * 0.38, h * 0.56),
        };
      } else {
        hub = {
          x: seam === 'west' ? rand(w * 0.44, w * 0.62) : rand(w * 0.38, w * 0.56),
          y: clamp(avgT * h + rand(-h * 0.08, h * 0.08), h * 0.28, h * 0.72),
        };
      }

      // 1. Eski haritanın TÜM 90° sınır çıkışlarını (köşeye yakın olanlar dahil!) BİREBİR bağla!
      for (const anchorT of activeEdgeHints.roadAnchors) {
        allRoads.push(buildPerpendicularBranch(seam, anchorT, hub, true, true));
      }

      // 2. Karşı kenara devam + 1 veya 2 yan kenara 90° çıkış (dengeli 3-4 yönlü ağ!)
      const oppT = clamp(avgT + rand(-0.18, 0.18), 0.22, 0.78);
      allRoads.push(buildPerpendicularBranch(opp, oppT, hub, true));

      const chosenSides = Math.random() < 0.45 ? sideEdges : [pick(sideEdges)];
      for (const sEdge of chosenSides) {
        const sT =
          sEdge === 'north' || sEdge === 'south'
            ? clamp(hub.x / w + rand(-0.14, 0.14), 0.24, 0.76)
            : clamp(hub.y / h + rand(-0.14, 0.14), 0.24, 0.76);
        allRoads.push(buildPerpendicularBranch(sEdge, sT, hub, true));
      }
      hasFork = allRoads.length >= 3;
    } else {
      // Eski kenarda yol yoksa birleşime ASLA dokunma: diğer 3 kenarı kavşakta buluştur!
      if (seam === 'north' || seam === 'south') {
        hub = {
          x: rand(w * 0.36, w * 0.64),
          y: seam === 'north' ? rand(h * 0.52, h * 0.68) : rand(h * 0.32, h * 0.48),
        };
      } else {
        hub = {
          x: seam === 'west' ? rand(w * 0.52, w * 0.68) : rand(w * 0.32, w * 0.48),
          y: rand(h * 0.36, h * 0.64),
        };
      }
      for (const sEdge of sideEdges) {
        const sT =
          sEdge === 'west' || sEdge === 'east'
            ? clamp(hub.y / h + rand(-0.12, 0.12), seam === 'north' ? 0.46 : 0.22, seam === 'south' ? 0.54 : 0.78)
            : clamp(hub.x / w + rand(-0.12, 0.12), seam === 'west' ? 0.46 : 0.22, seam === 'east' ? 0.54 : 0.78);
        allRoads.push(buildPerpendicularBranch(sEdge, sT, hub, true));
      }
      allRoads.push(buildPerpendicularBranch(opp, rand(0.28, 0.72), hub, true));
      hasFork = true;
    }
  } else {
    // Taze harita: 3 veya 4 kenardan TAM 90° girişle gelip ortak kavşakta buluşan zengin, mantıklı yol ağı!
    const allSides: Side[] = ['north', 'south', 'east', 'west'];
    const branchCount = opts?.includeFork === false ? 2 : Math.random() < 0.48 ? 4 : 3;
    let chosenSides: Side[];
    if (branchCount === 2) {
      chosenSides = opts?.orientation === 'vertical' ? ['north', 'south'] : ['west', 'east'];
    } else if (branchCount === 4) {
      chosenSides = allSides;
    } else {
      const drop = pick(allSides);
      chosenSides = allSides.filter((s) => s !== drop);
    }

    hub = { x: rand(w * 0.36, w * 0.64), y: rand(h * 0.36, h * 0.64) };
    for (const sEdge of chosenSides) {
      const baseT =
        sEdge === 'north' || sEdge === 'south'
          ? clamp(hub.x / w + rand(-0.18, 0.18), 0.22, 0.78)
          : clamp(hub.y / h + rand(-0.18, 0.18), 0.22, 0.78);
      allRoads.push(buildPerpendicularBranch(sEdge, baseT, hub, true));
    }
    hasFork = chosenSides.length >= 3;
  }

  const drawRoadPass = (polys: Pt[][], widthMult: number) => {
    const rw = roadHalfW * widthMult;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.strokeStyle = palette.verge;
    ctx.lineWidth = rw * 2 + 10;
    polys.forEach((p) => strokePolyline(ctx, p));

    ctx.strokeStyle = palette.base;
    ctx.lineWidth = rw * 2;
    polys.forEach((p) => strokePolyline(ctx, p));

    ctx.strokeStyle = palette.hi;
    ctx.lineWidth = rw * 1.1;
    polys.forEach((p) => strokePolyline(ctx, p));

    // Hafif araba tekerlek izleri
    ctx.strokeStyle = palette.rut;
    ctx.lineWidth = Math.max(1.8, rw * 0.13);
    ctx.setLineDash([14, 10]);
    polys.forEach((pts) => {
      for (const offsetSign of [-0.4, 0.4]) {
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const prev = pts[Math.max(0, i - 1)];
          const next = pts[Math.min(pts.length - 1, i + 1)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x) + Math.PI / 2;
          const ox = pts[i].x + Math.cos(ang) * rw * offsetSign;
          const oy = pts[i].y + Math.sin(ang) * rw * offsetSign;
          if (i === 0) ctx.moveTo(ox, oy);
          else ctx.lineTo(ox, oy);
        }
        ctx.stroke();
      }
    });
    ctx.setLineDash([]);

    ctx.fillStyle = palette.pebble;
    polys.forEach((pts) => {
      for (let i = 3; i < pts.length - 3; i += 4) {
        const pt = pts[i];
        const a = rand(0, Math.PI * 2);
        const d = rand(rw * 0.65, rw * 1.15);
        ctx.globalAlpha = 0.42;
        ctx.beginPath();
        ctx.arc(pt.x + Math.cos(a) * d, pt.y + Math.sin(a) * d, rand(1.5, 3.2), 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();
  };

  if (allRoads.length > 1) {
    drawRoadPass([allRoads[0]], 1);
    drawRoadPass(allRoads.slice(1), 0.84);
  } else {
    drawRoadPass(allRoads, 1);
  }

  // Y-kavşak göbeği ve ahşap yön tabelası
  if (hasFork) {
    ctx.save();
    ctx.fillStyle = palette.base;
    ctx.beginPath();
    ctx.arc(hub.x, hub.y, roadHalfW * 1.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = palette.hi;
    ctx.beginPath();
    ctx.arc(hub.x, hub.y, roadHalfW * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (opts?.drawSignpost !== false) {
      const sx = hub.x + roadHalfW * 1.15;
      const sy = hub.y - roadHalfW * 0.95;
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath();
      ctx.ellipse(sx + 4, sy + 5, 11, 5, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.translate(sx, sy);
      ctx.rotate(-0.38);
      ctx.fillStyle = '#784421';
      ctx.strokeStyle = '#291508';
      ctx.lineWidth = 1.4;
      ctx.fillRect(-13, -3, 26, 6);
      ctx.strokeRect(-13, -3, 26, 6);
      ctx.rotate(1.05);
      ctx.fillStyle = '#925429';
      ctx.fillRect(-11, -3, 22, 6);
      ctx.strokeRect(-11, -3, 22, 6);
      ctx.fillStyle = '#45220c';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  return { allRoads, hub, roadHalfW };
}

function drawBushCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  tone: 'green' | 'autumn' | 'dry' | 'snow' = 'green'
) {
  ctx.save();
  const colors =
    tone === 'autumn'
      ? ['#6b2d0c', '#9a3412', '#d97706']
      : tone === 'dry'
      ? ['#4d4a26', '#6b6734', '#8b8546']
      : tone === 'snow'
      ? ['#264236', '#3d6352', '#cbd5e1']
      : ['#113d20', '#1d6334', '#2e8b47'];
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.arc(x + 3, y + 4, r * 1.05, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 + x * 0.03;
    const dist = r * 0.42;
    ctx.fillStyle = colors[i % 2];
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * dist, y + Math.sin(a) * dist, r * 0.56, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = colors[2];
  ctx.globalAlpha = 0.72;
  ctx.beginPath();
  ctx.arc(x - r * 0.18, y - r * 0.18, r * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFlowerPatch(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color = '#fde047') {
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const a = rand(0, Math.PI * 2);
    const d = rand(2, r);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, rand(1.8, 3.2), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCanvasTent(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
  wid: number,
  angle: number,
  color = '#b45309'
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  // Gölge
  ctx.fillStyle = 'rgba(0,0,0,0.44)';
  ctx.fillRect(-len / 2 + 5, -wid / 2 + 6, len, wid);
  // İki eğimli çadır kanadı
  ctx.fillStyle = color;
  ctx.fillRect(-len / 2, -wid / 2, len, wid / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(-len / 2, 0, len, wid / 2);
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.82;
  ctx.fillRect(-len / 2, 0, len, wid / 2);
  ctx.globalAlpha = 1;
  // Dış kenar & gergi ipleri
  ctx.strokeStyle = '#fef3c7';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(-len / 2, -wid / 2, len, wid);
  // Orta sırt direği
  ctx.strokeStyle = '#fffbeb';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-len / 2 - 4, 0);
  ctx.lineTo(len / 2 + 4, 0);
  ctx.stroke();
  // Gergi kazıkları
  ctx.strokeStyle = 'rgba(254,243,199,0.5)';
  ctx.lineWidth = 1;
  [
    [-len / 2, -wid / 2, -len / 2 - 8, -wid / 2 - 7],
    [len / 2, -wid / 2, len / 2 + 8, -wid / 2 - 7],
    [-len / 2, wid / 2, -len / 2 - 8, wid / 2 + 7],
    [len / 2, wid / 2, len / 2 + 8, wid / 2 + 7],
  ].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });
  ctx.restore();
}

function drawWagonTopDown(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, sf = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const wl = 72 * sf;
  const ww = 38 * sf;
  // Gölge
  ctx.fillStyle = 'rgba(0,0,0,0.48)';
  ctx.fillRect(-wl / 2 + 6, -ww / 2 + 7, wl, ww);
  // Koşum okları (ön)
  ctx.strokeStyle = '#45220c';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(wl / 2, -ww * 0.25);
  ctx.lineTo(wl / 2 + 24 * sf, -ww * 0.2);
  ctx.moveTo(wl / 2, ww * 0.25);
  ctx.lineTo(wl / 2 + 24 * sf, ww * 0.2);
  ctx.stroke();
  // 4 tekerlek
  ctx.fillStyle = '#291508';
  [
    [-wl * 0.34, -ww / 2 - 4],
    [wl * 0.3, -ww / 2 - 4],
    [-wl * 0.34, ww / 2],
    [wl * 0.3, ww / 2],
  ].forEach(([wx, wy]) => {
    ctx.fillRect(wx - 7, wy, 14, 4);
  });
  // Ahşap kasa + bez tente kemeri
  ctx.fillStyle = '#784421';
  ctx.strokeStyle = '#291508';
  ctx.lineWidth = 2;
  ctx.fillRect(-wl / 2, -ww / 2, wl, ww);
  ctx.strokeRect(-wl / 2, -ww / 2, wl, ww);
  // Keten tente
  const cg = ctx.createLinearGradient(0, -ww / 2, 0, ww / 2);
  cg.addColorStop(0, '#d6c7ae');
  cg.addColorStop(0.5, '#f5efe2');
  cg.addColorStop(1, '#b8a586');
  ctx.fillStyle = cg;
  ctx.fillRect(-wl * 0.45, -ww * 0.44, wl * 0.72, ww * 0.88);
  // Tente kasnak çizgileri
  ctx.strokeStyle = 'rgba(92, 68, 40, 0.45)';
  ctx.lineWidth = 1.6;
  for (let kx = -wl * 0.32; kx <= wl * 0.2; kx += wl * 0.16) {
    ctx.beginPath();
    ctx.moveTo(kx, -ww * 0.44);
    ctx.lineTo(kx, ww * 0.44);
    ctx.stroke();
  }
  ctx.restore();
}

function drawStoneWell(ctx: CanvasRenderingContext2D, x: number, y: number, r = 24) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.arc(x + 5, y + 6, r * 1.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#57534e';
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // İç su kuyusu
  const wg = ctx.createRadialGradient(x - 3, y - 3, 2, x, y, r * 0.65);
  wg.addColorStop(0, '#38bdf8');
  wg.addColorStop(0.6, '#0369a1');
  wg.addColorStop(1, '#082f49');
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.65, 0, Math.PI * 2);
  ctx.fill();
  // Üst ahşap çıkrık kirişi
  ctx.fillStyle = '#6f4222';
  ctx.strokeStyle = '#241105';
  ctx.lineWidth = 1.6;
  ctx.fillRect(x - r * 1.08, y - 4, r * 2.16, 8);
  ctx.strokeRect(x - r * 1.08, y - 4, r * 2.16, 8);
  ctx.restore();
}

function drawBrokenColumn(ctx: CanvasRenderingContext2D, x: number, y: number, len: number, angle: number, r = 13) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = 'rgba(0,0,0,0.44)';
  ctx.fillRect(-len / 2 + 4, -r + 5, len, r * 2);
  const g = ctx.createLinearGradient(0, -r, 0, r);
  g.addColorStop(0, '#a8a29e');
  g.addColorStop(0.5, '#d6d3d1');
  g.addColorStop(1, '#57534e');
  ctx.fillStyle = g;
  ctx.strokeStyle = '#292524';
  ctx.lineWidth = 2;
  ctx.fillRect(-len / 2, -r, len, r * 2);
  ctx.strokeRect(-len / 2, -r, len, r * 2);
  // Kırık halka derzleri
  ctx.strokeStyle = 'rgba(28,25,23,0.5)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-len * 0.15, -r);
  ctx.lineTo(-len * 0.15, r);
  ctx.moveTo(len * 0.22, -r);
  ctx.lineTo(len * 0.22, r);
  ctx.stroke();
  ctx.restore();
}

function drawBedTopDown(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bw = 38,
  bh = 58,
  angle = 0,
  blanketColor = '#991b1b'
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.fillRect(-bw / 2 + 4, -bh / 2 + 5, bw, bh);
  // Ahşap yatak kasası
  ctx.fillStyle = '#5c3317';
  ctx.strokeStyle = '#1f1007';
  ctx.lineWidth = 2;
  ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
  ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
  // Çarşaf
  ctx.fillStyle = '#e7e5e4';
  ctx.fillRect(-bw / 2 + 3, -bh / 2 + 4, bw - 6, bh - 8);
  // Yastık(lar)
  ctx.fillStyle = '#fafaf9';
  ctx.strokeStyle = '#a8a29e';
  ctx.lineWidth = 1;
  ctx.fillRect(-bw / 2 + 6, -bh / 2 + 6, bw - 12, Math.max(10, bh * 0.2));
  ctx.strokeRect(-bw / 2 + 6, -bh / 2 + 6, bw - 12, Math.max(10, bh * 0.2));
  // Yorgan
  ctx.fillStyle = blanketColor;
  ctx.fillRect(-bw / 2 + 3, -bh / 2 + bh * 0.34, bw - 6, bh * 0.6);
  // Katlanmış yorgan kenarı
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(-bw / 2 + 3, -bh / 2 + bh * 0.34, bw - 6, 6);
  ctx.restore();
}

function drawBookshelfTopDown(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len = 76,
  depth = 18,
  vertical = false
) {
  ctx.save();
  ctx.translate(x, y);
  if (vertical) ctx.rotate(Math.PI / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.fillRect(-len / 2 + 3, -depth / 2 + 4, len, depth);
  ctx.fillStyle = '#45220c';
  ctx.strokeStyle = '#1c0f06';
  ctx.lineWidth = 2;
  ctx.fillRect(-len / 2, -depth / 2, len, depth);
  ctx.strokeRect(-len / 2, -depth / 2, len, depth);
  // Renkli kitap sırtları
  const bookColors = ['#991b1b', '#1e40af', '#166534', '#92400e', '#6b21a8', '#b45309'];
  let bx = -len / 2 + 4;
  let idx = 0;
  while (bx < len / 2 - 7) {
    const wBook = 4 + ((idx * 3) % 4);
    ctx.fillStyle = bookColors[idx % bookColors.length];
    ctx.fillRect(bx, -depth / 2 + 3, wBook, depth - 6);
    bx += wBook + 1.5;
    idx++;
  }
  ctx.restore();
}

function drawWeaponRackTopDown(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len = 66,
  vertical = false
) {
  ctx.save();
  ctx.translate(x, y);
  if (vertical) ctx.rotate(Math.PI / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.fillRect(-len / 2 + 3, -9 + 4, len, 18);
  ctx.fillStyle = '#5c3317';
  ctx.strokeStyle = '#1f1007';
  ctx.lineWidth = 2;
  ctx.fillRect(-len / 2, -8, len, 16);
  ctx.strokeRect(-len / 2, -8, len, 16);
  // Çelik kılıç & mızrak namluları
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.2;
  for (let wx = -len / 2 + 10; wx <= len / 2 - 10; wx += 11) {
    ctx.beginPath();
    ctx.moveTo(wx, -13);
    ctx.lineTo(wx, 13);
    ctx.stroke();
    ctx.fillStyle = '#d97706';
    ctx.fillRect(wx - 3, -2, 6, 3);
  }
  ctx.restore();
}

function drawLongBanquetTable(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len = 170,
  wid = 46,
  vertical = false
) {
  ctx.save();
  ctx.translate(x, y);
  if (vertical) ctx.rotate(Math.PI / 2);
  // Yan banklar / sandalyeler
  ctx.fillStyle = '#4a2810';
  ctx.strokeStyle = '#1c0f06';
  ctx.lineWidth = 1.6;
  for (let sx = -len / 2 + 16; sx <= len / 2 - 16; sx += 28) {
    ctx.fillRect(sx - 8, -wid / 2 - 13, 16, 9);
    ctx.strokeRect(sx - 8, -wid / 2 - 13, 16, 9);
    ctx.fillRect(sx - 8, wid / 2 + 4, 16, 9);
    ctx.strokeRect(sx - 8, wid / 2 + 4, 16, 9);
  }
  // Masa gölgesi & üstü
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(-len / 2 + 5, -wid / 2 + 6, len, wid);
  ctx.fillStyle = '#6f4222';
  ctx.strokeStyle = '#241105';
  ctx.lineWidth = 2.5;
  ctx.fillRect(-len / 2, -wid / 2, len, wid);
  ctx.strokeRect(-len / 2, -wid / 2, len, wid);
  // Masa örtüsü şeridi (runner)
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(-len / 2 + 8, -wid * 0.22, len - 16, wid * 0.44);
  // Tabaklar & şamdanlar
  for (let px = -len / 2 + 18; px <= len / 2 - 18; px += 30) {
    ctx.fillStyle = '#e7e5e4';
    ctx.beginPath();
    ctx.arc(px, -wid * 0.32, 4.2, 0, Math.PI * 2);
    ctx.arc(px, wid * 0.32, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  drawTorch(ctx, -len * 0.25, 0, 58);
  drawTorch(ctx, len * 0.25, 0, 58);
  ctx.restore();
}

function drawSpiralStairs(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r = 32,
  label?: string
) {
  ctx.save();
  ctx.fillStyle = '#27272a';
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const steps = 12;
  for (let i = 0; i < steps; i++) {
    const a1 = (i / steps) * Math.PI * 2;
    const a2 = ((i + 1) / steps) * Math.PI * 2;
    const shade = 75 + Math.round((i / steps) * 70);
    ctx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 8})`;
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, r - 2, a1, a2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Orta taş sütun
  ctx.fillStyle = '#52525b';
  ctx.strokeStyle = '#a1a1aa';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.26, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  if (label) drawLabel(ctx, label, x, y + r + 14, '#38bdf8');
}

function drawStraightStairs(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bw: number,
  bh: number,
  vertical = false,
  label?: string
) {
  ctx.save();
  ctx.fillStyle = '#6f4222';
  ctx.strokeStyle = '#1c0f06';
  ctx.lineWidth = 2.5;
  ctx.fillRect(x, y, bw, bh);
  ctx.strokeRect(x, y, bw, bh);

  const count = 8;
  for (let i = 0; i < count; i++) {
    const t = i / count;
    ctx.fillStyle = `rgba(0,0,0,${0.08 + t * 0.36})`;
    if (vertical) {
      const sy = y + t * bh;
      ctx.fillRect(x + 2, sy, bw - 4, bh / count);
      ctx.strokeStyle = '#1c0f06';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, sy);
      ctx.lineTo(x + bw, sy);
      ctx.stroke();
    } else {
      const sx = x + t * bw;
      ctx.fillRect(sx, y + 2, bw / count, bh - 4);
      ctx.strokeStyle = '#1c0f06';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sx, y);
      ctx.lineTo(sx, y + bh);
      ctx.stroke();
    }
  }
  ctx.restore();
  if (label) drawLabel(ctx, label, x + bw / 2, y - 12, '#38bdf8');
}

function drawFireplaceDetailed(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  vertical = true,
  facingSign: 1 | -1 = -1
) {
  ctx.save();
  ctx.translate(x, y);
  if (!vertical) ctx.rotate(Math.PI / 2);
  // Şömine önü ayı postu / dokuma kilim
  ctx.fillStyle = '#7c2d12';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(facingSign * 42, 0, 26, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Taş şömine ocağı
  ctx.fillStyle = '#3f3f46';
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 2.5;
  ctx.fillRect(-20, -56, 40, 112);
  ctx.strokeRect(-20, -56, 40, 112);
  // Köz çukuru
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(facingSign > 0 ? -4 : -16, -34, 20, 68);
  ctx.restore();
  drawTorch(ctx, x + (vertical ? facingSign * 8 : 0), y + (vertical ? 0 : facingSign * 8), 185);
}

function drawSarcophagus(ctx: CanvasRenderingContext2D, x: number, y: number, vertical = false) {
  ctx.save();
  ctx.translate(x, y);
  if (vertical) ctx.rotate(Math.PI / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.48)';
  ctx.fillRect(-30 + 4, -15 + 5, 60, 30);
  ctx.fillStyle = '#57534e';
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 2;
  ctx.fillRect(-30, -15, 60, 30);
  ctx.strokeRect(-30, -15, 60, 30);
  ctx.fillStyle = '#78716c';
  ctx.fillRect(-24, -10, 48, 20);
  ctx.strokeStyle = '#a8a29e';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-18, 0);
  ctx.lineTo(18, 0);
  ctx.moveTo(-6, -7);
  ctx.lineTo(-6, 7);
  ctx.stroke();
  ctx.restore();
}

/* ================= 1. ZİNDAN: IZGARA TABANLI + PRİM MST + A* KORİDOR MOTORU ================= */

function drawDungeon(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  df: number,
  sf: number,
  floor: MapFloorLevel = 'ground'
) {
  const cell = 50;
  const cols = Math.floor(w / cell); // 28
  const rows = Math.floor(h / cell); // 18

  // 0 = kaya/boşluk, 1 = oda zemini, 2 = koridor zemini
  const grid: number[][] = Array.from({ length: rows }, () => Array(cols).fill(0));
  const roomIdGrid: number[][] = Array.from({ length: rows }, () => Array(cols).fill(-1));

  // Kata göre kaya & taş paleti
  const bgPalette: [number, number, number][] =
    floor === 'basement'
      ? [
          [16, 8, 12],
          [28, 14, 18],
          [40, 18, 22],
        ]
      : floor === 'upper'
      ? [
          [18, 20, 26],
          [28, 30, 38],
          [38, 40, 48],
        ]
      : [
          [11, 10, 16],
          [19, 17, 26],
          [27, 24, 34],
        ];
  paintFbmGround(ctx, w, h, bgPalette, 0.03);

  const stonePalette =
    floor === 'basement'
      ? pick(['#35292d', '#3a2d2b', '#2e2733'])
      : floor === 'upper'
      ? pick(['#4e4c58', '#4a5059', '#544c44'])
      : pick(['#403b4a', '#39404a', '#443b37', '#353e40']);
  const targetRooms = clamp(Math.round((sf > 1.05 ? 5 : sf < 0.8 ? 9 : 7) * df), 4, 10);

  interface GridRoom {
    id: number;
    gx: number;
    gy: number;
    gw: number;
    gh: number;
    cx: number;
    cy: number;
    role: DungeonRoomRole;
    name: string;
  }

  const rooms: GridRoom[] = [];
  const shuffledRoles = [...ROOM_ROLES].sort(() => Math.random() - 0.5);

  for (let attempt = 0; attempt < 350 && rooms.length < targetRooms; attempt++) {
    const gw = randInt(sf > 1 ? 4 : 3, sf > 1 ? 6 : 5);
    const gh = randInt(3, sf > 1 ? 5 : 4);
    const gx = randInt(1, cols - gw - 2);
    const gy = randInt(2, rows - gh - 2); // üst 2 satır başlık banner için güvenli

    // Odalar arası en az 2 kare tampon (çarpışmayan temiz duvarlar ve koridor boşluğu)
    const overlaps = rooms.some(
      (r) =>
        gx < r.gx + r.gw + 2 &&
        gx + gw + 2 > r.gx &&
        gy < r.gy + r.gh + 2 &&
        gy + gh + 2 > r.gy
    );
    if (overlaps) continue;

    const id = rooms.length;
    const roleMeta =
      id === 0
        ? { role: 'entrance' as DungeonRoomRole, label: 'Giriş Salonu' }
        : shuffledRoles[(id - 1) % shuffledRoles.length];

    rooms.push({
      id,
      gx,
      gy,
      gw,
      gh,
      cx: Math.floor(gx + gw / 2),
      cy: Math.floor(gy + gh / 2),
      role: roleMeta.role,
      name: roleMeta.label,
    });

    for (let ry = gy; ry < gy + gh; ry++) {
      for (let rx = gx; rx < gx + gw; rx++) {
        grid[ry][rx] = 1;
        roomIdGrid[ry][rx] = id;
      }
    }
  }

  // Son odayı Ayin / Boss Odası yap
  if (rooms.length >= 2) {
    // Giriş odasına en uzak odayı boss/ayin odası seç
    let farthest = rooms[1];
    let maxD = -1;
    for (let i = 1; i < rooms.length; i++) {
      const d = Math.hypot(rooms[i].cx - rooms[0].cx, rooms[i].cy - rooms[0].cy);
      if (d > maxD) {
        maxD = d;
        farthest = rooms[i];
      }
    }
    farthest.role = 'ritual';
    farthest.name = 'Ayin / Boss Odası';
  }

  // Prim's Minimum Spanning Tree (MST) — En yakın komşuları bağlar, çapraz çakışan yolları engeller
  const edges: [number, number][] = [];
  if (rooms.length > 1) {
    const connected = new Set<number>([0]);
    while (connected.size < rooms.length) {
      let bestA = 0;
      let bestB = 0;
      let bestDist = Infinity;
      for (const a of connected) {
        for (let b = 0; b < rooms.length; b++) {
          if (connected.has(b)) continue;
          const d = Math.hypot(rooms[a].cx - rooms[b].cx, rooms[a].cy - rooms[b].cy);
          if (d < bestDist) {
            bestDist = d;
            bestA = a;
            bestB = b;
          }
        }
      }
      connected.add(bestB);
      edges.push([bestA, bestB]);
    }
    // Taktiksel döngü için 1 kısa ek geçit (eğer 4+ oda varsa)
    if (rooms.length >= 4) {
      let extra: [number, number] | null = null;
      let bestD = Infinity;
      for (let i = 0; i < rooms.length; i++) {
        for (let j = i + 1; j < rooms.length; j++) {
          const exists = edges.some(([a, b]) => (a === i && b === j) || (a === j && b === i));
          if (exists) continue;
          const d = Math.hypot(rooms[i].cx - rooms[j].cx, rooms[i].cy - rooms[j].cy);
          if (d < bestD && d < 11) {
            bestD = d;
            extra = [i, j];
          }
        }
      }
      if (extra) edges.push(extra);
    }
  }

  // A* Koridor Oyucu: Diğer odaların içinden geçmek yerine etrafından dolaşır, mevcut koridorları paylaşabilir
  const carveCorridorAStar = (roomA: GridRoom, roomB: GridRoom) => {
    const startKey = `${roomA.cx},${roomA.cy}`;
    const goalKey = `${roomB.cx},${roomB.cy}`;
    const open: { x: number; y: number; g: number; f: number }[] = [
      {
        x: roomA.cx,
        y: roomA.cy,
        g: 0,
        f: Math.abs(roomA.cx - roomB.cx) + Math.abs(roomA.cy - roomB.cy),
      },
    ];
    const cameFrom = new Map<string, string>();
    const gScore = new Map<string, number>([[startKey, 0]]);
    const dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];

    let found = false;
    while (open.length > 0) {
      open.sort((a, b) => a.f - b.f);
      const cur = open.shift()!;
      const curKey = `${cur.x},${cur.y}`;
      if (curKey === goalKey) {
        found = true;
        break;
      }

      for (const [dx, dy] of dirs) {
        const nx = cur.x + dx;
        const ny = cur.y + dy;
        if (nx < 1 || ny < 1 || nx >= cols - 1 || ny >= rows - 1) continue;

        const rId = roomIdGrid[ny][nx];
        // Başka bir odaya girmeyi yüksek maliyetle cezalandır (çarpışan yolları önler!)
        let stepCost = 4;
        if (rId === roomA.id || rId === roomB.id) stepCost = 1;
        else if (rId !== -1) stepCost = 45;
        else if (grid[ny][nx] === 2) stepCost = 1.6;

        // Gereksiz zikzakları azaltmak için düz devam etme bonusu
        const prevKey = cameFrom.get(curKey);
        if (prevKey) {
          const [px, py] = prevKey.split(',').map(Number);
          if (cur.x - px !== dx || cur.y - py !== dy) {
            stepCost += 1.4;
          }
        }

        const nKey = `${nx},${ny}`;
        const tentative = cur.g + stepCost;
        if (tentative < (gScore.get(nKey) ?? Infinity)) {
          cameFrom.set(nKey, curKey);
          gScore.set(nKey, tentative);
          const hCost = Math.abs(nx - roomB.cx) + Math.abs(ny - roomB.cy);
          open.push({ x: nx, y: ny, g: tentative, f: tentative + hCost });
        }
      }
    }

    if (!found) return;
    let curKey: string | undefined = goalKey;
    while (curKey) {
      const [cx, cy] = curKey.split(',').map(Number);
      if (grid[cy][cx] === 0) {
        grid[cy][cx] = 2;
      }
      curKey = cameFrom.get(curKey);
    }
  };

  edges.forEach(([a, b]) => carveCorridorAStar(rooms[a], rooms[b]));

  // Koridor zeminlerini çiz
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (grid[y][x] === 2) {
        fillStoneFloor(ctx, x * cell, y * cell, cell, cell, '#2d2935', 25);
      }
    }
  }

  // Oda zeminlerini çiz
  rooms.forEach((rm) => {
    fillStoneFloor(ctx, rm.gx * cell, rm.gy * cell, rm.gw * cell, rm.gh * cell, stonePalette, 25);
  });

  // Birleşik Auto-Tile Duvar & Gölge Çizimi (Sadece zemin ile kaya sınırına çizilir — kapı önü KAPANMAZ!)
  ctx.save();
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (grid[y][x] === 0) continue;
      const px = x * cell;
      const py = y * cell;
      const topWall = y === 0 || grid[y - 1][x] === 0;
      const botWall = y === rows - 1 || grid[y + 1][x] === 0;
      const leftWall = x === 0 || grid[y][x - 1] === 0;
      const rightWall = x === cols - 1 || grid[y][x + 1] === 0;

      // Duvar içi ortam gölgesi
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      if (topWall) ctx.fillRect(px, py, cell, 10);
      if (botWall) ctx.fillRect(px, py + cell - 10, cell, 10);
      if (leftWall) ctx.fillRect(px, py, 10, cell);
      if (rightWall) ctx.fillRect(px + cell - 10, py, 10, cell);

      // Kalın taş duvar hattı + üst parlama
      ctx.lineCap = 'square';
      const drawEdge = (x1: number, y1: number, x2: number, y2: number) => {
        ctx.strokeStyle = '#14121b';
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.strokeStyle = '#6c667d';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      };

      if (topWall) drawEdge(px, py, px + cell, py);
      if (botWall) drawEdge(px, py + cell, px + cell, py + cell);
      if (leftWall) drawEdge(px, py, px, py + cell);
      if (rightWall) drawEdge(px + cell, py, px + cell, py + cell);
    }
  }
  ctx.restore();

  // Oda-koridor geçişlerine gerçek kapılar ekle
  const doorPositions = new Set<string>();
  for (let y = 1; y < rows - 1; y++) {
    for (let x = 1; x < cols - 1; x++) {
      if (grid[y][x] !== 2) continue;
      const neighbors: [number, number, boolean][] = [
        [0, -1, false],
        [0, 1, false],
        [-1, 0, true],
        [1, 0, true],
      ];
      for (const [dx, dy, vertical] of neighbors) {
        if (grid[y + dy][x + dx] === 1) {
          const ex = x * cell + (dx === 1 ? cell : dx === -1 ? 0 : cell / 2);
          const ey = y * cell + (dy === 1 ? cell : dy === -1 ? 0 : cell / 2);
          const key = `${Math.round(ex / 25)},${Math.round(ey / 25)}`;
          if (!doorPositions.has(key)) {
            doorPositions.add(key);
            drawDoor(ctx, ex, ey, vertical);
          }
        }
      }
    }
  }

  // Oda Rollerine Göre Özel Zengin İç Mekan Süslemeleri
  rooms.forEach((rm) => {
    const rx = rm.gx * cell;
    const ry = rm.gy * cell;
    const rw = rm.gw * cell;
    const rh = rm.gh * cell;
    const cx = rx + rw / 2;
    const cy = ry + rh / 2;

    if (rm.role === 'ritual') {
      // Kadim rünlü ayin çemberi
      const rad = Math.min(rw, rh) * 0.34;
      ctx.save();
      const rg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad * 1.3);
      rg.addColorStop(0, 'rgba(220, 38, 38, 0.25)');
      rg.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, rad * 1.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(248, 113, 113, 0.72)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, rad * 0.76, 0, Math.PI * 2);
      ctx.stroke();
      // Yıldız çizgileri
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a1 = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const a2 = (((i + 1) * 4) * Math.PI) / 5 - Math.PI / 2;
        ctx.moveTo(cx + Math.cos(a1) * rad * 0.76, cy + Math.sin(a1) * rad * 0.76);
        ctx.lineTo(cx + Math.cos(a2) * rad * 0.76, cy + Math.sin(a2) * rad * 0.76);
      }
      ctx.stroke();
      ctx.restore();
    } else if (rm.role === 'library') {
      // Zengin Kütüphane: Halı + kitaplık rafları + çalışma masası
      ctx.fillStyle = '#581c87';
      ctx.fillRect(cx - rw * 0.25, cy - rh * 0.2, rw * 0.5, rh * 0.4);
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - rw * 0.25 + 4, cy - rh * 0.2 + 4, rw * 0.5 - 8, rh * 0.4 - 8);
      for (let bx = rx + 42; bx < rx + rw - 42; bx += 78) {
        drawBookshelfTopDown(ctx, bx, ry + 18, 62, 16, false);
      }
      drawRoundTable(ctx, cx, cy, Math.min(20, Math.min(rw, rh) * 0.14));
    } else if (rm.role === 'treasure') {
      // Hazine odası altın halısı + etkileşimli sandık noktası!
      const tg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 62);
      tg.addColorStop(0, 'rgba(251, 191, 36, 0.38)');
      tg.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = tg;
      ctx.beginPath();
      ctx.arc(cx, cy, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - 42, cy - 28, 84, 56);
      recordChestSpot(cx, cy, 'Hazine Odası Sandığı');
    } else if (rm.role === 'cells') {
      // Demir parmaklık bölmeleri + saman yataklar
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(rx + 12, cy);
      ctx.lineTo(rx + rw - 12, cy);
      ctx.stroke();
      for (let px = rx + 22; px < rx + rw - 16; px += 18) {
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.arc(px, cy, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      if (rw >= 150) {
        drawBedTopDown(ctx, rx + 36, ry + 32, 26, 40, Math.PI / 2, '#78716c');
        drawBedTopDown(ctx, rx + rw - 36, ry + 32, 26, 40, Math.PI / 2, '#78716c');
      }
    } else if (rm.role === 'crypt') {
      // Taş lahitler + mezar hazinesi
      drawSarcophagus(ctx, cx, cy, false);
      if (rw >= 220) {
        drawSarcophagus(ctx, cx - 72, cy, false);
        drawSarcophagus(ctx, cx + 72, cy, false);
      }
      recordChestSpot(rx + rw - 38, ry + 34, 'Kripta Sandığı');
    } else if (rm.role === 'armory') {
      // Cephanelik: silah rafları + kalkan/sandık
      drawWeaponRackTopDown(ctx, cx, ry + 22, Math.min(110, rw - 50), false);
      if (rh >= 150) drawWeaponRackTopDown(ctx, cx, ry + rh - 28, Math.min(110, rw - 50), false);
      drawCrateOrBarrel(ctx, rx + 28, cy, false, 0.9);
      recordChestSpot(rx + rw - 38, ry + 34, 'Cephanelik Sandığı');
    } else if (rm.role === 'guard') {
      // Muhafız kışlası: ranzalar + masa + silah rafı
      drawBedTopDown(ctx, rx + 34, ry + 36, 28, 44, 0, '#1e3a8a');
      if (rw >= 180) drawBedTopDown(ctx, rx + rw - 34, ry + 36, 28, 44, 0, '#1e3a8a');
      drawRoundTable(ctx, cx, cy + 12, 18);
    } else if (rm.role === 'entrance') {
      // Katlar arası spiral taş merdiven!
      const stairLbl =
        floor === 'upper'
          ? 'Aşağı Zindana İniş'
          : floor === 'basement'
          ? 'Üst Kata Çıkış'
          : 'Alt/Üst Kat Merdiveni';
      drawSpiralStairs(ctx, cx, cy, Math.min(30, Math.min(rw, rh) * 0.24), stairLbl);
    } else {
      // Sütunlar ve variller
      if (rw >= 200 && rh >= 150) {
        drawPillar(ctx, rx + 34, ry + 34, 11);
        drawPillar(ctx, rx + rw - 34, ry + rh - 34, 11);
      }
      drawCrateOrBarrel(ctx, rx + 26, ry + rh - 24, true, 0.9);
      drawCrateOrBarrel(ctx, rx + 54, ry + rh - 24, false, 0.88);
      if (rm.role === 'storage') {
        recordChestSpot(rx + rw - 38, ry + 34, `${rm.name} Sandığı`);
      }
    }

    drawTorch(ctx, rx + 18, ry + 18, 95);
    if (rw >= 200) drawTorch(ctx, rx + rw - 18, ry + rh - 18, 85);
    drawLabel(ctx, rm.name, cx, ry + rh - 16);
  });

  if (rooms.length > 0) {
    const start = rooms[0];
    drawDoor(
      ctx,
      start.gx * cell,
      start.gy * cell + (start.gh * cell) / 2,
      true,
      floor === 'basement' ? 'DERİN GEÇİT' : floor === 'upper' ? 'ÜST GİRİŞ' : 'GİRİŞ'
    );
  }
}

/* ================= 2. HAN / TAVERNA: ZENGİN ÇOK BÖLGELİ + 3 KATLI MİMARİ (ZEMİN / ÜST KAT / BODRUM) ================= */

function drawTavern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  df: number,
  sf: number,
  floor: MapFloorLevel = 'ground'
) {
  paintFbmGround(
    ctx,
    w,
    h,
    floor === 'basement'
      ? [
          [12, 11, 14],
          [20, 18, 22],
          [28, 24, 30],
        ]
      : [
          [20, 26, 18],
          [28, 34, 22],
          [38, 38, 28],
        ],
    0.028
  );

  const pad = sf > 1.05 ? 56 : sf < 0.8 ? 132 : 84;
  const mx = pad;
  const my = pad + 18;
  const mw = w - pad * 2;
  const mh = h - pad * 2 - 18;
  const woodTone = pick(['#5c3a21', '#51321b', '#664226', '#4c301c']);
  const rugColor = pick(['#7f1d1d', '#1e3a8a', '#581c87', '#14532d', '#7c2d12']);

  /* ---------- ÜST KAT: HAN KONAKLAMA ODALARI & LÜKS SÜİT ---------- */
  if (floor === 'upper') {
    fillWoodFloor(ctx, mx, my, mw, mh, woodTone, 17);
    drawWallRect(ctx, mx, my, mw, mh, 18);

    // Orta koridor halısı & fenerler
    const corrH = Math.round(mh * 0.22);
    const corrY = my + Math.round((mh - corrH) / 2);
    ctx.fillStyle = rugColor;
    ctx.fillRect(mx + 22, corrY + corrH * 0.24, mw - 44, corrH * 0.52);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(mx + 28, corrY + corrH * 0.24 + 5, mw - 56, corrH * 0.52 - 10);

    const topH = corrY - my;
    const botY = corrY + corrH;
    const botH = my + mh - botY;

    // Üst Sıra: 3 Misafir Odası + Sağda Lüks Süit
    const roomW = Math.round(mw * 0.22);
    const suiteW = mw - roomW * 3;
    const blankets = ['#991b1b', '#1d4ed8', '#15803d', '#7e22ce', '#b45309'];
    for (let i = 0; i < 3; i++) {
      const rx = mx + i * roomW;
      drawWallRect(ctx, rx, my, roomW, topH, 10);
      drawBedTopDown(ctx, rx + roomW * 0.34, my + topH * 0.38, 38, 56, 0, blankets[i % blankets.length]);
      // Komodin & küçük halı
      ctx.fillStyle = '#45220c';
      ctx.fillRect(rx + roomW * 0.64, my + 24, 24, 24);
      ctx.fillStyle = rugColor;
      ctx.globalAlpha = 0.7;
      ctx.fillRect(rx + roomW * 0.25, my + topH * 0.65, roomW * 0.5, topH * 0.22);
      ctx.globalAlpha = 1;
      drawTorch(ctx, rx + roomW - 22, my + 24, 72);
      drawDoor(ctx, rx + roomW * 0.55, my + topH, false);
      drawLabel(ctx, `Misafir Odası #${i + 1}`, rx + roomW / 2, my + topH - 22);
    }

    // Lüks Tüccar / Kraliyet Süiti (Sağ Üst)
    const sx = mx + roomW * 3;
    fillWoodFloor(ctx, sx + 4, my + 4, suiteW - 8, topH - 8, '#6e4527', 14);
    drawWallRect(ctx, sx, my, suiteW, topH, 12);
    ctx.fillStyle = rugColor;
    ctx.fillRect(sx + 28, my + 32, suiteW - 56, topH - 64);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(sx + 34, my + 38, suiteW - 68, topH - 76);
    drawBedTopDown(ctx, sx + suiteW * 0.68, my + topH * 0.42, 62, 74, 0, '#7f1d1d');
    drawBookshelfTopDown(ctx, sx + 46, my + 22, 68, 16, false);
    drawRoundTable(ctx, sx + suiteW * 0.26, my + topH * 0.62, 20);
    drawDoor(ctx, sx + suiteW * 0.35, my + topH, false);
    drawLabel(ctx, 'Lüks Süit', sx + suiteW / 2, my + topH - 22, '#fde68a');
    recordChestSpot(sx + suiteW - 36, my + topH - 32, 'Süit Sandığı');

    // Alt Sıra: Merdiven Holü + 2 Misafir Odası + Dinlenme Salonu / Balkon
    const stRoomW = Math.round(mw * 0.24);
    drawWallRect(ctx, mx, botY, stRoomW, botH, 10);
    drawStraightStairs(ctx, mx + 24, botY + botH - 110, stRoomW - 48, 84, false, 'Zemin Kata İniş');
    drawDoor(ctx, mx + stRoomW * 0.5, botY, false);

    const botGuestW = Math.round((mw - stRoomW) / 3);
    for (let i = 0; i < 2; i++) {
      const rx = mx + stRoomW + i * botGuestW;
      drawWallRect(ctx, rx, botY, botGuestW, botH, 10);
      drawBedTopDown(ctx, rx + botGuestW * 0.64, botY + botH * 0.62, 38, 56, Math.PI, blankets[(i + 3) % blankets.length]);
      drawCrateOrBarrel(ctx, rx + 28, botY + botH - 28, false, 0.8);
      drawTorch(ctx, rx + 26, botY + 28, 72);
      drawDoor(ctx, rx + botGuestW * 0.45, botY, false);
      drawLabel(ctx, `Misafir Odası #${i + 4}`, rx + botGuestW / 2, botY + 26);
    }

    // Sağ Alt: Kütüphane / Üst Dinlenme Balkonu
    const lx = mx + stRoomW + botGuestW * 2;
    const lw = mx + mw - lx;
    drawWallRect(ctx, lx, botY, lw, botH, 10);
    drawBookshelfTopDown(ctx, lx + lw / 2, botY + botH - 22, Math.min(120, lw - 40), 16, false);
    drawRoundTable(ctx, lx + lw * 0.5, botY + botH * 0.48, 24);
    drawFireplaceDetailed(ctx, lx + lw - 24, botY + botH * 0.5, true, -1);
    drawDoor(ctx, lx + lw * 0.38, botY, false);
    drawLabel(ctx, 'Üst Dinlenme & Kütüphane', lx + lw / 2, botY + 26);
    recordChestSpot(lx + 34, botY + botH - 36, 'Hancı Gizli Sandığı');

    for (let lxTorch = mx + 120; lxTorch < mx + mw - 80; lxTorch += 240) {
      drawTorch(ctx, lxTorch, corrY + corrH / 2, 105);
    }
    drawLabel(ctx, 'Konaklama Koridoru', mx + mw / 2, corrY + corrH / 2);
    return;
  }

  /* ---------- BODRUM / MAHZEN: ŞARAP FIÇILARI & GİZLİ KAÇAKÇI İNİ ---------- */
  if (floor === 'basement') {
    fillStoneFloor(ctx, mx, my, mw, mh, '#34323a', 30);
    drawWallRect(ctx, mx, my, mw, mh, 20);

    const splitX = mx + Math.round(mw * 0.58);
    // Sol Büyük Alan: Şarap & Bira Mahzeni
    drawWallRect(ctx, mx, my, splitX - mx, mh, 14);
    // Sıra sıra büyük şarap fıçıları
    for (let row = 0; row < 3; row++) {
      const by = my + 65 + row * 125;
      for (let bx = mx + 60; bx < splitX - 120; bx += 54) {
        drawCrateOrBarrel(ctx, bx, by, true, 1.32);
      }
    }
    // Erzak sandıkları & soğuk kiler bölmesi
    for (let cy = my + mh - 140; cy < my + mh - 36; cy += 42) {
      drawCrateOrBarrel(ctx, mx + 64, cy, false, 1.05);
      drawCrateOrBarrel(ctx, mx + 110, cy, false, 0.95);
    }
    drawStraightStairs(ctx, splitX - 185, my + 24, 155, 76, false, 'Hana Çıkış Merdiveni');
    drawTorch(ctx, mx + 95, my + 48, 125);
    drawTorch(ctx, splitX - 80, my + mh - 60, 125);
    drawLabel(ctx, 'Şarap & Erzak Mahzeni', mx + (splitX - mx) * 0.44, my + mh * 0.52);
    recordChestSpot(mx + 85, my + mh - 55, 'Mahzen Erzak Sandığı');

    // Sağ Alan: Gizli Duvar Kapısıyla Açılan Kaçakçı / Hırsızlar Loncası İni!
    const secW = mx + mw - splitX;
    fillWoodFloor(ctx, splitX + 10, my + 10, secW - 20, mh - 20, '#442b18', 16);
    drawWallRect(ctx, splitX, my, secW, mh, 14);
    drawDoor(ctx, splitX, my + mh * 0.55, true, 'GİZLİ KAPI');

    // Taktiksel plan masası + kitaplıklar + silah rafı
    drawLongBanquetTable(ctx, splitX + secW * 0.52, my + mh * 0.48, Math.min(200, secW - 110), 52, false);
    drawBookshelfTopDown(ctx, splitX + secW * 0.5, my + 26, Math.min(140, secW - 80), 18, false);
    drawWeaponRackTopDown(ctx, splitX + secW - 28, my + mh * 0.5, 92, true);

    // Kanalizasyon ızgarası kaçış geçidi
    const grateX = splitX + secW * 0.72;
    const grateY = my + mh - 66;
    ctx.fillStyle = '#090b10';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(grateX, grateY, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (let gx = grateX - 20; gx <= grateX + 20; gx += 10) {
      ctx.beginPath();
      ctx.moveTo(gx, grateY - 26);
      ctx.lineTo(gx, grateY + 26);
      ctx.stroke();
    }
    drawLabel(ctx, 'Kanalizasyon Geçidi', grateX, grateY - 38, '#38bdf8');
    drawLabel(ctx, 'Gizli Kaçakçı & Lonca Odası', splitX + secW / 2, my + 66, '#fbbf24');
    recordChestSpot(splitX + 64, my + mh - 56, 'Kaçakçı Ganimet Sandığı');
    return;
  }

  /* ---------- ZEMİN KAT: ZENGİN HAN PLANI (OZAN SAHNESİ, L-BAR, VIP LOCA, MUTFAK, ŞÖMİNE) ---------- */
  const flipX = Math.random() < 0.5;
  fillWoodFloor(ctx, mx, my, mw, mh, woodTone, 17);
  drawWallRect(ctx, mx, my, mw, mh, 18);

  const blockedRects: { x: number; y: number; w: number; h: number }[] = [];
  const block = (x: number, y: number, bw: number, bh: number) =>
    blockedRects.push({ x, y, w: bw, h: bh });

  // 1. Detaylı Mutfak & Kiler (Üst köşe — flipX ile sol veya sağ!)
  const kW = Math.round(mw * 0.25);
  const kH = Math.round(mh * 0.35);
  const kx = flipX ? mx + mw - kW - 10 : mx + 10;
  fillStoneFloor(ctx, kx, my + 10, kW, kH, '#44403c', 24);
  drawWallRect(ctx, kx, my + 10, kW, kH, 10);
  // Ocak & ateş
  const hearthX = flipX ? kx + 14 : kx + kW - 56;
  ctx.fillStyle = '#292524';
  ctx.strokeStyle = '#57534e';
  ctx.lineWidth = 2;
  ctx.fillRect(hearthX, my + 24, 42, 68);
  ctx.strokeRect(hearthX, my + 24, 42, 68);
  drawTorch(ctx, hearthX + 21, my + 58, 92);
  // Hazırlık tezgahı + un çuvalları + fıçılar
  ctx.fillStyle = '#784421';
  ctx.strokeStyle = '#241105';
  ctx.lineWidth = 2;
  ctx.fillRect(kx + kW * 0.3, my + kH * 0.54, kW * 0.44, 30);
  ctx.strokeRect(kx + kW * 0.3, my + kH * 0.54, kW * 0.44, 30);
  drawCrateOrBarrel(ctx, kx + (flipX ? kW - 36 : 36), my + 42, true, 0.95);
  drawCrateOrBarrel(ctx, kx + (flipX ? kW - 66 : 66), my + 42, true, 0.95);
  drawCrateOrBarrel(ctx, kx + (flipX ? kW - 36 : 36), my + 74, false, 0.95);
  drawDoor(ctx, flipX ? kx : kx + kW, my + kH * 0.62, true);
  drawLabel(ctx, 'Mutfak & Kiler', kx + kW / 2, my + 10 + kH * 0.32);
  recordChestSpot(kx + (flipX ? kW - 44 : 44), my + kH - 22, 'Kiler Sandığı');
  block(kx - 16, my, kW + 32, kH + 34);

  // 2. Detaylı L-Bar Tezgahı (Karşı üst köşe — fıçılar, şişeler, tabureler!)
  const barW = Math.min(285, Math.round(mw * 0.27));
  const barX = flipX ? mx + 44 : mx + mw - barW - 44;
  const barY = my + 46;
  ctx.save();
  // Arka içki fıçısı rafı
  ctx.fillStyle = '#291508';
  ctx.fillRect(barX + 18, my + 12, barW - 36, 22);
  for (let fx = barX + 34; fx < barX + barW - 24; fx += 34) {
    drawCrateOrBarrel(ctx, fx, my + 22, true, 0.72);
  }
  // L-Bar gölgesi & yüzeyi
  const legX = flipX ? barX + barW - 40 : barX;
  ctx.fillStyle = 'rgba(0,0,0,0.46)';
  ctx.fillRect(barX + 6, barY + 6, barW, 38);
  ctx.fillRect(legX + 6, barY + 6, 40, 126);
  ctx.fillStyle = '#3b1e0c';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 3;
  ctx.fillRect(barX, barY, barW, 38);
  ctx.fillRect(legX, barY, 40, 126);
  ctx.strokeRect(barX, barY, barW, 38);
  ctx.strokeRect(legX, barY, 40, 126);
  // Bar üstü kupalar & musluk
  for (let mxPos = barX + 46; mxPos < barX + barW - 20; mxPos += 42) {
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(mxPos, barY + 19, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Tabureler (L bacağıyla çakışmaz)
  const stoolStart = flipX ? barX + 20 : barX + 54;
  const stoolEnd = flipX ? barX + barW - 52 : barX + barW - 14;
  for (let sx = stoolStart; sx < stoolEnd; sx += 34) {
    ctx.fillStyle = '#5c3317';
    ctx.strokeStyle = '#1c0f06';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sx, barY + 54, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
  drawTorch(ctx, barX + barW * 0.5, barY + 18, 120);
  drawLabel(ctx, 'Bar Tezgahı', barX + barW / 2, barY + 18);
  block(barX - 30, my, barW + 60, 198);

  // 3. Yükseltilmiş Ozan Sahnesi (Mutfak ile Bar arasına tam ortalı, boşluk garantili!)
  const leftBound = flipX ? barX + barW + 28 : kx + kW + 28;
  const rightBound = flipX ? kx - 28 : barX - 28;
  const availStageW = Math.max(120, rightBound - leftBound);
  const stageW = Math.min(Math.round(mw * 0.22), availStageW);
  const stageH = 92;
  const stageX = Math.round(leftBound + (availStageW - stageW) / 2);
  const stageY = my + 16;
  fillWoodFloor(ctx, stageX, stageY, stageW, stageH, '#7c4a25', 12);
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 3.5;
  ctx.strokeRect(stageX, stageY, stageW, stageH);
  // Kırmızı kadife sahne kilimi + lavta/davul çizimi
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(stageX + 18, stageY + 16, stageW - 36, stageH - 32);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(stageX + 22, stageY + 20, stageW - 44, stageH - 40);
  // Sahne ışıkları
  drawTorch(ctx, stageX + 16, stageY + stageH - 12, 85);
  drawTorch(ctx, stageX + stageW - 16, stageY + stageH - 12, 85);
  drawLabel(ctx, 'Ozan Sahnesi', stageX + stageW / 2, stageY + stageH / 2, '#fde68a');
  block(stageX - 18, stageY - 12, stageW + 36, stageH + 34);

  // 4. Üst Kat Merdiveni + Mahzen Kapağı (Alt köşe)
  const stX = flipX ? mx + mw - 185 : mx + 22;
  const stY = my + mh - 112;
  drawStraightStairs(ctx, stX, stY, 158, 84, false, 'Üst Kat Merdiveni');
  // Mahzen Kapağı (Trapdoor) merdivenin hemen yanında
  const trapX = flipX ? stX - 58 : stX + 178;
  const trapY = stY + 24;
  ctx.fillStyle = '#3b210e';
  ctx.strokeStyle = '#18100a';
  ctx.lineWidth = 2.5;
  ctx.fillRect(trapX, trapY, 44, 44);
  ctx.strokeRect(trapX, trapY, 44, 44);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(trapX + 22, trapY + 22, 6, 0, Math.PI * 2);
  ctx.stroke();
  drawLabel(ctx, 'Mahzen', trapX + 22, trapY - 12, '#c084fc');
  block(Math.min(stX, trapX) - 18, stY - 30, 245, 132);

  // 5. Şömine Dinlenme Köşesi (Yan duvar ortası)
  const fireX = flipX ? mx + 26 : mx + mw - 26;
  const fireY = my + mh * 0.56;
  drawFireplaceDetailed(ctx, fireX, fireY, true, flipX ? 1 : -1);
  drawLabel(ctx, 'Şömine & Dinlenme', fireX + (flipX ? 74 : -74), fireY - 48);
  block(fireX - 95, fireY - 80, 190, 160);

  // 6. Özel VIP Locası (Alt diğer köşe)
  const vipW = 195;
  const vipH = 122;
  const vipX = flipX ? mx + 16 : mx + mw - vipW - 16;
  const vipY = my + mh - vipH - 16;
  ctx.fillStyle = rugColor;
  ctx.fillRect(vipX, vipY, vipW, vipH);
  drawWallRect(ctx, vipX, vipY, vipW, vipH, 8);
  drawLongBanquetTable(ctx, vipX + vipW / 2, vipY + vipH / 2, 118, 36, false);
  drawDoor(ctx, vipX + vipW / 2, vipY, false);
  drawLabel(ctx, 'Özel VIP Locası', vipX + vipW / 2, vipY - 18, '#fbbf24');
  block(vipX - 18, vipY - 30, vipW + 36, vipH + 40);

  // Giriş koridorunu masalardan koru
  block(mx + mw / 2 - 70, my + mh - 100, 140, 110);

  // Orta Dekoratif Salon Halısı
  const rugW = Math.round(mw * 0.34);
  const rugH = Math.round(mh * 0.32);
  const rugX = mx + mw * 0.5 - rugW / 2;
  const rugY = my + mh * 0.54 - rugH / 2;
  ctx.fillStyle = rugColor;
  ctx.fillRect(rugX, rugY, rugW, rugH);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 3;
  ctx.strokeRect(rugX + 8, rugY + 8, rugW - 16, rugH - 16);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(rugX + 16, rugY + 16, rugW - 32, rugH - 32);

  // Çarpışma kontrollü masalar (yuvarlak + dikdörtgen ziyafet masası karışımı!)
  const tables: { x: number; y: number; r: number }[] = [];
  const target = Math.round(8 * df);
  for (let i = 0; i < 200 && tables.length < target; i++) {
    const r = Math.max(22, Math.round(randInt(25, 32) * Math.min(1.05, sf)));
    const tx = randInt(mx + 64, mx + mw - 80);
    const ty = randInt(my + 125, my + mh - 70);
    const padR = r + 26;
    const hitsBlocked = blockedRects.some(
      (b) => tx + padR > b.x && tx - padR < b.x + b.w && ty + padR > b.y && ty - padR < b.y + b.h
    );
    if (hitsBlocked) continue;
    if (tables.every((t) => Math.hypot(t.x - tx, t.y - ty) > t.r + r + 50)) {
      tables.push({ x: tx, y: ty, r });
      if (tables.length === 2 && r >= 27) {
        drawLongBanquetTable(ctx, tx, ty, 96, 36, false);
      } else {
        drawRoundTable(ctx, tx, ty, r);
      }
    }
  }

  drawDoor(ctx, mx + mw / 2, my + mh, false, 'ANA GİRİŞ');
  drawDoor(ctx, flipX ? mx : mx + mw, my + 120, true, 'ARKA KAPI');
}

/* ================= DIŞ MEKAN YAPI YARDIMCILARI (MAĞARA AĞZI, KULE, KULÜBE, KÜTÜK) ================= */

function drawCaveMouth(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  angle = 0,
  label = 'Mağara Girişi'
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  // Dış kaya çıkıntısı kemeri
  for (let i = -3; i <= 3; i++) {
    const a = (i / 3) * 1.15 - Math.PI / 2;
    const bx = Math.cos(a) * r * 0.92;
    const by = Math.sin(a) * r * 0.72;
    const rr = r * (0.44 - Math.abs(i) * 0.04);
    ctx.fillStyle = '#3f3b3a';
    ctx.strokeStyle = '#181617';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, by, rr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  // Karanlık mağara oyuğu
  const g = ctx.createRadialGradient(0, -r * 0.1, 4, 0, 0, r * 0.78);
  g.addColorStop(0, '#04050a');
  g.addColorStop(0.65, '#12131c');
  g.addColorStop(1, 'rgba(34, 30, 32, 0.25)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.74, r * 0.56, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#292524';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
  drawTorch(ctx, x - Math.cos(angle) * r * 0.7, y + Math.sin(angle) * r * 0.5 + 10, 82);
  drawLabel(ctx, label, x, y + r * 0.72, '#c084fc');
  recordPortal(x, y + r * 0.12, label, 'cave', 'enter');
}

function drawFallenLog(ctx: CanvasRenderingContext2D, x: number, y: number, len: number, angle: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.fillRect(-len / 2 + 4, -7, len, 18);
  ctx.fillStyle = '#5c381e';
  ctx.strokeStyle = '#261408';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-len / 2, -9, len, 18, 6);
  ctx.fill();
  ctx.stroke();
  // Yosun benekleri
  ctx.fillStyle = 'rgba(34, 139, 66, 0.5)';
  ctx.beginPath();
  ctx.ellipse(-len * 0.18, -2, len * 0.18, 5, 0.1, 0, Math.PI * 2);
  ctx.ellipse(len * 0.22, 3, len * 0.14, 4, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRuinedStoneTower(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, label = 'Yıkık Gözetleme Kulesi') {
  ctx.save();
  // Zemin taşları
  const sg = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 1.1);
  sg.addColorStop(0, '#57534e');
  sg.addColorStop(0.75, '#44403c');
  sg.addColorStop(1, 'rgba(41, 37, 36, 0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(x, y, r * 1.05, 0, Math.PI * 2);
  ctx.fill();

  // Yıkılmış dairesel taş duvar parçaları
  ctx.strokeStyle = '#292524';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.82, 0.35, Math.PI * 1.65);
  ctx.stroke();
  ctx.strokeStyle = '#78716c';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.82, 0.4, Math.PI * 1.6);
  ctx.stroke();

  // Dökülmüş taş parçaları
  for (let i = 0; i < 6; i++) {
    const a = -0.3 + i * 0.18;
    ctx.fillStyle = '#57534e';
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * (r * 0.85), y + Math.sin(a) * (r * 0.85), rand(5, 9), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  drawTorch(ctx, x - r * 0.2, y - r * 0.1, 95);
  drawLabel(ctx, label, x, y + r * 0.92, '#fbbf24');
  // Kule giriş kapısına tıklayınca kule içi açılabilsin!
  recordPortal(x + r * 0.72, y + r * 0.2, label, 'tower', 'enter');
}

/**
 * Dış Mekan 2D Kuş Bakışı Çatılı Kulübe:
 * Dışarıdan sadece ahşap kiremit çatısı, taş bacası, verandası ve giriş kapısı görünür.
 * Kapısına tıklanınca kulübenin detaylı iç mekanına girilir, içerideki kapıdan tekrar dışarı çıkılır!
 */
function drawWoodenCabin(ctx: CanvasRenderingContext2D, x: number, y: number, bw: number, bh: number, label = 'Avcı Kulübesi') {
  ctx.save();
  // Dış zemin gölgesi
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(x + 10, y + 12, bw, bh);

  // Ön veranda / giriş basamağı
  const porchW = Math.max(48, bw * 0.38);
  const porchH = 22;
  const porchX = x + (bw - porchW) / 2;
  const porchY = y + bh - 4;
  fillWoodFloor(ctx, porchX, porchY, porchW, porchH, '#784421', 7);
  ctx.strokeStyle = '#241105';
  ctx.lineWidth = 2;
  ctx.strokeRect(porchX, porchY, porchW, porchH);

  // İki eğimli 2D ahşap kiremit çatı (üst ve alt kanat)
  const roofA = '#6f3618';
  const roofB = '#50240e';
  ctx.fillStyle = roofA;
  ctx.fillRect(x, y, bw, bh / 2);
  ctx.fillStyle = roofB;
  ctx.fillRect(x, y + bh / 2, bw, bh / 2);

  // Kiremit / ahşap zona çizgileri
  ctx.strokeStyle = 'rgba(20, 8, 2, 0.34)';
  ctx.lineWidth = 1.4;
  for (let ry = y + 11; ry < y + bh; ry += 11) {
    ctx.beginPath();
    ctx.moveTo(x, ry);
    ctx.lineTo(x + bw, ry);
    ctx.stroke();
  }
  for (let rx = x + 16; rx < x + bw - 8; rx += 18) {
    ctx.beginPath();
    ctx.moveTo(rx, y);
    ctx.lineTo(rx, y + bh);
    ctx.stroke();
  }

  // Orta mahya kirişi (ridge beam)
  ctx.fillStyle = '#8b4d24';
  ctx.strokeStyle = '#241105';
  ctx.lineWidth = 2;
  ctx.fillRect(x - 4, y + bh / 2 - 5, bw + 8, 10);
  ctx.strokeRect(x - 4, y + bh / 2 - 5, bw + 8, 10);

  // Çatı dış saçak çerçevesi
  ctx.strokeStyle = '#1c0f06';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, bw, bh);

  // Taş baca & sıcak parıltı
  const chimX = x + bw - 34;
  const chimY = y + 16;
  ctx.fillStyle = '#57534e';
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 2.2;
  ctx.fillRect(chimX, chimY, 20, 20);
  ctx.strokeRect(chimX, chimY, 20, 20);
  ctx.fillStyle = '#18181b';
  ctx.fillRect(chimX + 5, chimY + 5, 10, 10);

  // Veranda feneri & giriş kapısı
  const doorX = x + bw / 2;
  const doorY = y + bh + 6;
  drawDoor(ctx, doorX, doorY - 4, false);
  drawTorch(ctx, doorX + porchW * 0.42, doorY + 4, 64);
  ctx.restore();

  drawLabel(ctx, label, x + bw / 2, y - 14, '#fde68a');
  recordPortal(doorX, doorY + 4, label, 'cabin', 'enter');
}

/* ================= 3. ORMAN: ÇOK YÖNLÜ YOLLAR, 4 BİYOM & RASTGELE ÇİFT YAPI KOMBİNASYONU ================= */

function drawForest(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  df: number,
  sf: number
) {
  type ForestBiome = 'summer' | 'autumn' | 'dark' | 'cypress';
  const inferBiomeFromRgb = ([r, g]: [number, number, number]): ForestBiome => {
    if (r > g + 8) return 'autumn';
    if (g < 45) return 'dark';
    return 'summer';
  };
  const edge = activeEdgeHints;
  const seamBiome: ForestBiome | null = edge
    ? ((edge.sourceBiome as ForestBiome) || inferBiomeFromRgb(edge.edgeGroundRGB))
    : null;
  // Devam haritasında %75 aynı biyom, %25 yumuşak geçişli komşu biyom seç!
  const biome: ForestBiome = seamBiome
    ? Math.random() < 0.75
      ? seamBiome
      : pick(
          seamBiome === 'autumn'
            ? (['summer', 'cypress'] as const)
            : seamBiome === 'dark'
            ? (['cypress', 'summer'] as const)
            : (['autumn', 'cypress', 'dark'] as const)
        )
    : pick(['summer', 'autumn', 'dark', 'cypress'] as const);
  if (activeEdgeCollector) activeEdgeCollector.biome = biome;
  const groundPalette: [number, number, number][] =
    biome === 'autumn'
      ? [
          [42, 30, 16],
          [66, 46, 20],
          [88, 60, 26],
        ]
      : biome === 'dark'
      ? [
          [14, 28, 20],
          [20, 42, 28],
          [30, 56, 36],
        ]
      : biome === 'cypress'
      ? [
          [22, 36, 22],
          [32, 52, 30],
          [44, 68, 36],
        ]
      : [
          [22, 48, 22],
          [34, 68, 30],
          [50, 88, 38],
        ];
  paintFbmGround(ctx, w, h, groundPalette, 0.02);

  const blockedZones: { x: number; y: number; r: number }[] = [];
  const blockZone = (x: number, y: number, r: number) => blockedZones.push({ x, y, r });

  // 1. Nehir: 90° dik giriş/çıkışlı + kesin kenar konumu kaydı!
  const roadOrient: 'horizontal' | 'vertical' = Math.random() < 0.6 ? 'horizontal' : 'vertical';
  let riverPts: Pt[] = [];
  const riverHalfW = Math.max(28, Math.round(42 * sf));
  const buildPerpRiver = (horizontal: boolean, tStart: number, tEnd: number, exactAnchor = false): Pt[] => {
    const t0 = exactAnchor ? clamp(tStart, 0.04, 0.96) : clamp(tStart, 0.16, 0.84);
    const t1 = exactAnchor ? clamp(tEnd, 0.04, 0.96) : clamp(tEnd, 0.16, 0.84);
    if (horizontal) {
      recordEdgeConnector('west', t0, 'river');
      recordEdgeConnector('east', t1, 'river');
      return sampleCubicBezier(
        { x: -30, y: t0 * h },
        { x: w * 0.24, y: t0 * h },
        { x: w * 0.76, y: t1 * h },
        { x: w + 30, y: t1 * h },
        64
      );
    }
    recordEdgeConnector('north', t0, 'river');
    recordEdgeConnector('south', t1, 'river');
    return sampleCubicBezier(
      { x: t0 * w, y: -30 },
      { x: t0 * w, y: h * 0.24 },
      { x: t1 * w, y: h * 0.76 },
      { x: t1 * w, y: h + 30 },
      64
    );
  };

  if (edge) {
    if (edge.riverAnchors.length > 0) {
      const ra = edge.riverAnchors[0];
      const s = edge.seamSide;
      const tOther = clamp(ra + rand(-0.18, 0.18), 0.18, 0.82);
      if (s === 'north') riverPts = buildPerpRiver(false, ra, tOther, true);
      else if (s === 'south') riverPts = buildPerpRiver(false, tOther, ra, true);
      else if (s === 'west') riverPts = buildPerpRiver(true, ra, tOther, true);
      else riverPts = buildPerpRiver(true, tOther, ra, true);
    } else if (Math.random() < 0.28) {
      // Birleşim kenarına paralel ve uzaktan akan nehir (90° kenarlara çıkar!)
      const s = edge.seamSide;
      if (s === 'north' || s === 'south') {
        const tBand = s === 'north' ? rand(0.58, 0.76) : rand(0.24, 0.42);
        riverPts = buildPerpRiver(true, tBand, clamp(tBand + rand(-0.08, 0.08), 0.2, 0.8));
      } else {
        const tBand = s === 'west' ? rand(0.58, 0.76) : rand(0.24, 0.42);
        riverPts = buildPerpRiver(false, tBand, clamp(tBand + rand(-0.08, 0.08), 0.2, 0.8));
      }
    }
  } else if (Math.random() < 0.44) {
    if (roadOrient === 'horizontal') {
      const t0 = rand(0.32, 0.68);
      riverPts = buildPerpRiver(false, t0, clamp(t0 + rand(-0.14, 0.14), 0.22, 0.78));
    } else {
      const t0 = rand(0.32, 0.68);
      riverPts = buildPerpRiver(true, t0, clamp(t0 + rand(-0.14, 0.14), 0.22, 0.78));
    }
  }
  if (riverPts.length > 0) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#4a3d2b';
    ctx.lineWidth = riverHalfW * 2 + 22;
    strokePolyline(ctx, riverPts);
    ctx.strokeStyle = '#0e7490';
    ctx.lineWidth = riverHalfW * 2;
    strokePolyline(ctx, riverPts);
    ctx.strokeStyle = '#0369a1';
    ctx.lineWidth = riverHalfW * 1.4;
    strokePolyline(ctx, riverPts);
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.38)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([16, 22]);
    strokePolyline(ctx, riverPts);
    ctx.setLineDash([]);
    ctx.restore();
  }

  // 2. Mantıklı ana yol + en fazla 1 Y-ayrımı (spagetti yok!)
  const { allRoads, roadHalfW } = drawBranchingRoads(ctx, w, h, sf, 'dirt', {
    orientation: roadOrient,
    drawSignpost: true,
  });

  // Nehir ile kesişen yol koluna köprü koy (en fazla 2 köprü, birbirinden uzak)
  if (riverPts.length > 0) {
    const bridges: Pt[] = [];
    for (const rBranch of allRoads) {
      const crossing = findPolylineIntersection(riverPts, rBranch);
      if (!crossing) continue;
      if (bridges.some((b) => Math.hypot(b.x - crossing.x, b.y - crossing.y) < 150)) continue;
      bridges.push({ x: crossing.x, y: crossing.y });
      ctx.save();
      ctx.translate(crossing.x, crossing.y);
      ctx.rotate(crossing.angleB);
      const bridgeLen = riverHalfW * 2 + 46;
      const bridgeW = roadHalfW * 2 + 8;
      ctx.fillStyle = 'rgba(0,0,0,0.48)';
      ctx.fillRect(-bridgeLen / 2 + 6, -bridgeW / 2 + 8, bridgeLen, bridgeW);
      ctx.fillStyle = '#6f4222';
      ctx.strokeStyle = '#291508';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-bridgeLen / 2, -bridgeW / 2, bridgeLen, bridgeW);
      ctx.strokeRect(-bridgeLen / 2, -bridgeW / 2, bridgeLen, bridgeW);
      for (let bx = -bridgeLen / 2 + 10; bx < bridgeLen / 2 - 4; bx += 11) {
        ctx.strokeStyle = 'rgba(25, 12, 4, 0.72)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(bx, -bridgeW / 2);
        ctx.lineTo(bx, bridgeW / 2);
        ctx.stroke();
      }
      ctx.restore();
      if (bridges.length === 1) {
        drawLabel(ctx, 'Ahşap Köprü', crossing.x, crossing.y - bridgeW / 2 - 16, '#fbbf24');
      }
      blockZone(crossing.x, crossing.y, 115);
    }
  }

  // 3. 2 FARKLI ORMAN YAPISINI NEHİR & YOLLARDAN KESİNLİKLE UZAK BOŞ ALANLARA YERLEŞTİR!
  const avoidForLandmarks = [
    ...allRoads.map((poly) => ({ poly, clearance: roadHalfW + 24 })),
    ...(riverPts.length > 0 ? [{ poly: riverPts, clearance: riverHalfW + 26 }] : []),
  ];
  const quadBoxes = [
    { xMin: 140, xMax: w * 0.42, yMin: 145, yMax: h * 0.44 },
    { xMin: w * 0.58, xMax: w - 140, yMin: 145, yMax: h * 0.44 },
    { xMin: 140, xMax: w * 0.42, yMin: h * 0.56, yMax: h - 140 },
    { xMin: w * 0.58, xMax: w - 140, yMin: h * 0.56, yMax: h - 140 },
  ].sort(() => Math.random() - 0.5);

  const landmarkPool = [
    'druid_grove',
    'bandit_cave',
    'ruined_tower',
    'hunter_cabin',
    'caravan_ambush',
    'ancient_well_camp',
  ].sort(() => Math.random() - 0.5);

  const placeLandmark = (type: string, prefBox: { xMin: number; xMax: number; yMin: number; yMax: number }) => {
    const lmR = Math.round(115 * sf);
    const spot = findFreeSpot(w, h, lmR, avoidForLandmarks, blockedZones, prefBox);
    if (!spot) return;
    const px = spot.x;
    const py = spot.y;
    if (type === 'druid_grove') {
      const gr = 92 * sf;
      const pg = ctx.createRadialGradient(px, py, 6, px, py, gr * 0.55);
      pg.addColorStop(0, '#34d399');
      pg.addColorStop(0.6, '#0284c7');
      pg.addColorStop(1, 'rgba(12, 74, 110, 0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(px, py, gr * 0.55, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI * 2) / 8;
        drawPillar(ctx, px + Math.cos(a) * gr, py + Math.sin(a) * gr, 12 * sf);
        if (i % 2 === 0) drawTorch(ctx, px + Math.cos(a) * gr, py + Math.sin(a) * gr, 58);
      }
      drawLabel(ctx, 'Kadim Druid Çemberi', px, py + gr + 20, '#6ee7b7');
      blockZone(px, py, gr + 32);
      recordChestSpot(px + gr * 0.52, py - 10, 'Druid Kalıntı Sandığı');
    } else if (type === 'bandit_cave') {
      drawCaveMouth(ctx, px, py, 54 * sf, rand(-0.35, 0.35), 'Orman Haydut Mağarası');
      drawCanvasTent(ctx, px - 68 * sf, py + 50 * sf, 44 * sf, 28 * sf, 0.35, '#9a3412');
      drawCrateOrBarrel(ctx, px + 52 * sf, py + 42 * sf, true, 0.9);
      drawTorch(ctx, px - 10 * sf, py + 54 * sf, 110 * sf);
      blockZone(px, py, 118 * sf);
    } else if (type === 'ruined_tower') {
      drawRuinedStoneTower(ctx, px, py, 80 * sf, 'Yıkık Orman Kulesi');
      drawBrokenColumn(ctx, px + 68 * sf, py + 38 * sf, 42 * sf, 0.6, 9);
      blockZone(px, py, 115 * sf);
    } else if (type === 'hunter_cabin') {
      const cw = 162 * sf;
      const ch = 120 * sf;
      drawWoodenCabin(ctx, px - cw / 2, py - ch / 2, cw, ch, 'Avcı / Oduncu Kulübesi');
      drawFallenLog(ctx, px + cw * 0.58, py + 14, 54 * sf, 1.3);
      blockZone(px, py, 124 * sf);
    } else if (type === 'caravan_ambush') {
      drawWagonTopDown(ctx, px, py, rand(-0.5, 0.5), sf * 0.92);
      drawCanvasTent(ctx, px - 62 * sf, py - 46 * sf, 42 * sf, 28 * sf, -0.4, '#1d4ed8');
      drawCanvasTent(ctx, px + 62 * sf, py + 44 * sf, 40 * sf, 26 * sf, 0.5, '#b45309');
      drawCrateOrBarrel(ctx, px + 40 * sf, py - 22 * sf, false, 0.9);
      drawTorch(ctx, px - 22 * sf, py + 42 * sf, 115 * sf);
      drawLabel(ctx, 'Kervan Kampı / Pusu', px, py + 72 * sf, '#fb923c');
      blockZone(px, py, 118 * sf);
      recordChestSpot(px + 40 * sf, py - 22 * sf, 'Kervan Sandığı');
    } else {
      drawStoneWell(ctx, px, py, 22 * sf);
      drawCanvasTent(ctx, px + 58 * sf, py - 26 * sf, 42 * sf, 28 * sf, 0.4, '#15803d');
      drawCanvasTent(ctx, px - 58 * sf, py + 28 * sf, 42 * sf, 28 * sf, -0.5, '#991b1b');
      drawTorch(ctx, px + 6 * sf, py + 46 * sf, 110 * sf);
      drawLabel(ctx, 'Eski Kuyu & Gezgin Kampı', px, py + 72 * sf, '#7dd3fc');
      blockZone(px, py, 108 * sf);
    }
  };

  placeLandmark(landmarkPool[0], quadBoxes[0]);
  placeLandmark(landmarkPool[1], quadBoxes[1]);

  // Çiçek/mantar kümeleri ve çalılar (görsel zenginlik!)
  const bushTone = biome === 'autumn' ? 'autumn' : 'green';
  const flowerCol = biome === 'dark' ? '#38bdf8' : biome === 'autumn' ? '#fb923c' : '#fde047';
  for (let i = 0; i < Math.round(14 * df); i++) {
    const fx = rand(65, w - 65);
    const fy = rand(95, h - 65);
    if (riverPts.length > 0 && distToPolyline(fx, fy, riverPts) < riverHalfW + 18) continue;
    if (distToAnyPolyline(fx, fy, allRoads) < roadHalfW + 16) continue;
    if (blockedZones.some((z) => Math.hypot(z.x - fx, z.y - fy) < z.r + 12)) continue;
    if (i % 2 === 0) drawBushCluster(ctx, fx, fy, rand(12, 22) * sf, bushTone);
    else drawFlowerPatch(ctx, fx, fy, rand(16, 26) * sf, flowerCol);
  }

  // Devrik yosunlu kütükler
  for (let i = 0; i < Math.round(5 * df); i++) {
    const lx = rand(110, w - 110);
    const ly = rand(110, h - 110);
    if (riverPts.length > 0 && distToPolyline(lx, ly, riverPts) < riverHalfW + 38) continue;
    if (distToAnyPolyline(lx, ly, allRoads) < roadHalfW + 28) continue;
    if (blockedZones.some((z) => Math.hypot(z.x - lx, z.y - ly) < z.r + 32)) continue;
    drawFallenLog(ctx, lx, ly, rand(52, 88) * sf, rand(0, Math.PI));
    blockZone(lx, ly, 40);
  }

  // Çarpışmayan Kayalar
  const rocks: { x: number; y: number; r: number }[] = [];
  const rockTarget = Math.round(11 * df);
  for (let i = 0; i < 180 && rocks.length < rockTarget; i++) {
    const r = rand(14, 25) * sf;
    const x = rand(70, w - 70);
    const y = rand(100, h - 70);
    if (riverPts.length > 0 && distToPolyline(x, y, riverPts) < riverHalfW + r + 10) continue;
    if (distToAnyPolyline(x, y, allRoads) < roadHalfW + r + 14) continue;
    if (blockedZones.some((z) => Math.hypot(z.x - x, z.y - y) < z.r + r)) continue;
    if (rocks.some((o) => Math.hypot(o.x - x, o.y - y) < o.r + r + 18)) continue;
    rocks.push({ x, y, r });
    drawRockCluster(ctx, x, y, r, true);
  }

  // Çarpışmayan Çok Katmanlı Ağaçlar (biyom geçişinde kenara yakın ağaçlar kademeli eski biyom tonunu korur!)
  const trees: { x: number; y: number; r: number }[] = [];
  const treeTarget = Math.round((sf < 0.85 ? 46 : 32) * df);
  for (let i = 0; i < 420 && trees.length < treeTarget; i++) {
    const r = rand(25, 44) * sf;
    const x = rand(45, w - 45);
    const y = rand(95, h - 45);
    if (edge) {
      const s = edge.seamSide;
      if (s === 'north' && y < r + 24) continue;
      if (s === 'south' && y > h - r - 24) continue;
      if (s === 'west' && x < r + 24) continue;
      if (s === 'east' && x > w - r - 24) continue;
    }
    if (riverPts.length > 0 && distToPolyline(x, y, riverPts) < riverHalfW + r + 14) continue;
    if (distToAnyPolyline(x, y, allRoads) < roadHalfW + r + 12) continue;
    if (blockedZones.some((z) => Math.hypot(z.x - x, z.y - y) < z.r + r * 0.5)) continue;
    if (rocks.some((o) => Math.hypot(o.x - x, o.y - y) < o.r + r + 8)) continue;
    if (trees.some((t) => Math.hypot(t.x - x, t.y - y) < (t.r + r) * 0.72)) continue;
    trees.push({ x, y, r });
    let treePalette: ForestBiome = biome;
    if (edge && seamBiome && seamBiome !== biome) {
      const dSeam =
        edge.seamSide === 'south'
          ? (h - y) / h
          : edge.seamSide === 'north'
          ? y / h
          : edge.seamSide === 'east'
          ? (w - x) / w
          : x / w;
      if (dSeam < 0.42 && Math.random() < 1 - dSeam / 0.42) {
        treePalette = seamBiome;
      }
    }
    drawTreeTopDown(ctx, x, y, r, treePalette);
  }
}

/* ================= 4. ŞEHİR / KASABA MEYDANI: ÇAKIŞMASIZ MEYDAN & MİMARİ ÇATILAR ================= */

function drawTown(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  df: number,
  sf: number
) {
  fillStoneFloor(ctx, 0, 0, w, h, '#3d3e47', Math.max(20, Math.round(28 * sf)));

  const plazaX = Math.round(w * rand(0.42, 0.58));
  const plazaY = Math.round(h * rand(0.44, 0.58));
  const plazaR = Math.round(115 * sf);
  const roadW = Math.max(66, Math.round(104 * sf));

  // Ana Arnavut kaldırımlı caddeler (4 kenara TAM 90° çıkış kaydedilir!)
  fillStoneFloor(ctx, 0, plazaY - roadW / 2, w, roadW, '#555764', 24);
  fillStoneFloor(ctx, plazaX - roadW / 2, 0, roadW, h, '#555764', 24);
  recordEdgeConnector('west', plazaY / h, 'road', 'cobble');
  recordEdgeConnector('east', plazaY / h, 'road', 'cobble');
  recordEdgeConnector('north', plazaX / w, 'road', 'cobble');
  recordEdgeConnector('south', plazaX / w, 'road', 'cobble');

  // Kaldırım bordür çizgileri
  ctx.strokeStyle = 'rgba(20, 22, 30, 0.65)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, plazaY - roadW / 2);
  ctx.lineTo(w, plazaY - roadW / 2);
  ctx.moveTo(0, plazaY + roadW / 2);
  ctx.lineTo(w, plazaY + roadW / 2);
  ctx.moveTo(plazaX - roadW / 2, 0);
  ctx.lineTo(plazaX - roadW / 2, h);
  ctx.moveTo(plazaX + roadW / 2, 0);
  ctx.lineTo(plazaX + roadW / 2, h);
  ctx.stroke();

  // Dairesel Meydan & Basamaklı Çeşme
  ctx.save();
  ctx.fillStyle = '#5c5f6e';
  ctx.strokeStyle = '#27272a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(plazaX, plazaY, plazaR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Çeşme havuzu
  ctx.fillStyle = '#3f3f46';
  ctx.beginPath();
  ctx.arc(plazaX, plazaY, 54 * sf, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const wg = ctx.createRadialGradient(plazaX, plazaY, 4, plazaX, plazaY, 42 * sf);
  wg.addColorStop(0, '#38bdf8');
  wg.addColorStop(0.7, '#0284c7');
  wg.addColorStop(1, '#0c4a6e');
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.arc(plazaX, plazaY, 42 * sf, 0, Math.PI * 2);
  ctx.fill();
  drawPillar(ctx, plazaX, plazaY, 12 * sf);

  // Meydan fenerleri
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    drawTorch(ctx, plazaX + Math.cos(a) * (plazaR - 14), plazaY + Math.sin(a) * (plazaR - 14), 85);
  }
  ctx.restore();
  drawLabel(ctx, 'Kasaba Meydanı', plazaX, plazaY + 62 * sf);

  // Çizgili Pazar Tezgahları (meydan çevresi, yol açık kalır)
  const stallColors = ['#b91c1c', '#1d4ed8', '#15803d', '#b45309'];
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const sx = plazaX + Math.cos(a) * (plazaR + 28);
    const sy = plazaY + Math.sin(a) * (plazaR + 28);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(-20, -10, 44, 24);
    ctx.fillStyle = stallColors[i % stallColors.length];
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 1.5;
    ctx.fillRect(-22, -12, 44, 22);
    ctx.strokeRect(-22, -12, 44, 22);
    ctx.restore();
  }

  // 4 Kadran içinde çakışmayan, detaylı kırma çatılı binalar
  const roofPalettes = [
    { a: '#8c341a', b: '#632210' },
    { a: '#992525', b: '#6b1616' },
    { a: '#274472', b: '#182b4a' },
    { a: '#7c531c', b: '#52340f' },
    { a: '#4b5563', b: '#333a45' },
    { a: '#5b2a6e', b: '#3d194d' },
  ];
  const bNames = ['Demirci', 'Altın Han', 'Simyacı', 'Lonca', 'Kışla', 'Konak', 'Tapınak', 'Fırın', 'Tüccar'];
  const buildings: { x: number; y: number; bw: number; bh: number }[] = [];
  const target = Math.round((sf < 0.85 ? 12 : 9) * df);

  for (let i = 0; i < 260 && buildings.length < target; i++) {
    const bw = Math.round(randInt(135, 215) * sf);
    const bh = Math.round(randInt(100, 150) * sf);
    const x = randInt(28, Math.max(38, w - bw - 28));
    const y = randInt(88, Math.max(96, h - bh - 28));

    // Cadde ve meydan tamponu
    if (y < plazaY + roadW / 2 + 22 && y + bh > plazaY - roadW / 2 - 22) continue;
    if (x < plazaX + roadW / 2 + 22 && x + bw > plazaX - roadW / 2 - 22) continue;
    if (Math.hypot(x + bw / 2 - plazaX, y + bh / 2 - plazaY) < plazaR + Math.max(bw, bh) * 0.55 + 24)
      continue;
    if (
      buildings.some(
        (b) =>
          x < b.x + b.bw + 24 &&
          x + bw + 24 > b.x &&
          y < b.y + b.bh + 24 &&
          y + bh + 24 > b.y
      )
    )
      continue;

    buildings.push({ x, y, bw, bh });
    const pal = pick(roofPalettes);
    const horizontalRidge = bw >= bh;

    ctx.save();
    // Bina gölgesi
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(x + 12, y + 14, bw, bh);

    // İki eğimli kırma çatı gölgelendirmesi
    if (horizontalRidge) {
      ctx.fillStyle = pal.a;
      ctx.fillRect(x, y, bw, bh / 2);
      ctx.fillStyle = pal.b;
      ctx.fillRect(x, y + bh / 2, bw, bh / 2);
      // Kiremit çizgileri
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.lineWidth = 1;
      for (let ry = y + 10; ry < y + bh; ry += 10) {
        ctx.beginPath();
        ctx.moveTo(x, ry);
        ctx.lineTo(x + bw, ry);
        ctx.stroke();
      }
      // Mahya kirişi
      ctx.strokeStyle = 'rgba(255,245,230,0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 8, y + bh / 2);
      ctx.lineTo(x + bw - 8, y + bh / 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = pal.a;
      ctx.fillRect(x, y, bw / 2, bh);
      ctx.fillStyle = pal.b;
      ctx.fillRect(x + bw / 2, y, bw / 2, bh);
      ctx.strokeStyle = 'rgba(255,245,230,0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + bw / 2, y + 8);
      ctx.lineTo(x + bw / 2, y + bh - 8);
      ctx.stroke();
    }

    // Dış saçak çerçevesi + taş baca
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, bw, bh);
    ctx.fillStyle = '#44403c';
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 2;
    ctx.fillRect(x + bw - 28, y + 14, 16, 16);
    ctx.strokeRect(x + bw - 28, y + 14, 16, 16);
    ctx.restore();

    if (buildings.length <= bNames.length) {
      const bLabel = bNames[buildings.length - 1];
      drawLabel(ctx, bLabel, x + bw / 2, y + bh / 2);
      // Binaların caddeye bakan kapılarına tıklanabilir iç mekan girişi ekle!
      const doorX = x + bw / 2;
      const doorY = y + bh / 2 < plazaY ? y + bh : y;
      drawDoor(ctx, doorX, doorY, false);
      const portalTheme: MapPortal['interiorTheme'] =
        bLabel === 'Altın Han'
          ? 'tavern'
          : bLabel === 'Kışla' || bLabel === 'Tapınak'
          ? 'castle'
          : 'cabin';
      recordPortal(doorX, doorY, bLabel, portalTheme, 'enter');
    }
  }

  // Avlulara çakışmayan süs ağaçları, kasaba kuyusu & park edilmiş tüccar arabası
  drawWagonTopDown(ctx, plazaX + roadW * 0.25, plazaY + plazaR + 54 * sf, 0.08, sf * 0.85);
  drawStoneWell(ctx, plazaX - plazaR - 58 * sf, plazaY - roadW * 0.85, 20 * sf);
  for (let i = 0; i < 8; i++) {
    const tx = rand(65, w - 65);
    const ty = rand(105, h - 65);
    if (Math.abs(ty - plazaY) < roadW / 2 + 32 || Math.abs(tx - plazaX) < roadW / 2 + 32) continue;
    if (buildings.some((b) => tx > b.x - 28 && tx < b.x + b.bw + 28 && ty > b.y - 28 && ty < b.y + b.bh + 28))
      continue;
    drawTreeTopDown(ctx, tx, ty, 22 * sf, 'summer');
  }
}

/* ================= 5. MAĞARA: CELLULAR AUTOMATA + BFS TAM BAĞLANTILI KOVUK ================= */

function drawCave(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  df: number,
  sf: number,
  floor: MapFloorLevel = 'ground'
) {
  const cell = 25;
  const cols = Math.floor(w / cell); // 56
  const rows = Math.floor(h / cell); // 36

  // 1 = yürünebilir mağara, 0 = katı kaya
  let map: number[][] = Array.from({ length: rows }, (_, y) =>
    Array.from({ length: cols }, (_, x) => {
      if (x <= 2 || y <= 3 || x >= cols - 3 || y >= rows - 3) return 0;
      const distEdge = Math.min(x, y, cols - 1 - x, rows - 1 - y);
      const bias = distEdge < 5 ? 0.34 : 0.54;
      return Math.random() < bias ? 1 : 0;
    })
  );

  // Merkezde doğal galeri garantisi
  for (let y = Math.floor(rows * 0.36); y < Math.floor(rows * 0.64); y++) {
    for (let x = Math.floor(cols * 0.2); x < Math.floor(cols * 0.8); x++) {
      if (Math.random() < 0.72) map[y][x] = 1;
    }
  }

  // 4 Tur Cellular Automata yumuşatma (4-5 kuralı)
  for (let step = 0; step < 4; step++) {
    const next = map.map((r) => [...r]);
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        let floorNeighbors = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (map[y + dy][x + dx] === 1) floorNeighbors++;
          }
        }
        next[y][x] = floorNeighbors >= 5 || (map[y][x] === 1 && floorNeighbors >= 4) ? 1 : 0;
      }
    }
    map = next;
  }

  // BFS Flood-Fill: Sadece en büyük tek bağlantılı mağarayı tut (havada kopuk delik kalmaz!)
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  let largestRegion: [number, number][] = [];
  for (let y = 1; y < rows - 1; y++) {
    for (let x = 1; x < cols - 1; x++) {
      if (map[y][x] !== 1 || visited[y][x]) continue;
      const region: [number, number][] = [];
      const q: [number, number][] = [[x, y]];
      visited[y][x] = true;
      while (q.length > 0) {
        const [cx, cy] = q.shift()!;
        region.push([cx, cy]);
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx > 0 && ny > 0 && nx < cols - 1 && ny < rows - 1 && map[ny][nx] === 1 && !visited[ny][nx]) {
            visited[ny][nx] = true;
            q.push([nx, ny]);
          }
        }
      }
      if (region.length > largestRegion.length) largestRegion = region;
    }
  }

  const finalMap = Array.from({ length: rows }, () => Array(cols).fill(0));
  largestRegion.forEach(([x, y]) => {
    finalMap[y][x] = 1;
  });

  // Katı kaya arka planı
  paintFbmGround(
    ctx,
    w,
    h,
    [
      [12, 10, 14],
      [22, 18, 22],
      [33, 27, 30],
    ],
    0.03
  );

  // Kaya duvar konturu + mağara zemini (yumuşak organik katmanlama)
  const caveFloorCanvas = document.createElement('canvas');
  caveFloorCanvas.width = w;
  caveFloorCanvas.height = h;
  const fctx = caveFloorCanvas.getContext('2d')!;
  paintFbmGround(
    fctx,
    w,
    h,
    [
      [42, 36, 35],
      [58, 50, 47],
      [72, 62, 57],
    ],
    0.025
  );

  // 1. Dış kaya çıkıntısı (cliff ledge)
  ctx.save();
  ctx.fillStyle = '#241f21';
  largestRegion.forEach(([gx, gy]) => {
    ctx.beginPath();
    ctx.arc(gx * cell + cell / 2, gy * cell + cell / 2, cell * 0.92, 0, Math.PI * 2);
    ctx.fill();
  });

  // 2. Mağara yürünebilir alan maskesi
  ctx.beginPath();
  largestRegion.forEach(([gx, gy]) => {
    ctx.moveTo(gx * cell + cell / 2 + cell * 0.72, gy * cell + cell / 2);
    ctx.arc(gx * cell + cell / 2, gy * cell + cell / 2, cell * 0.72, 0, Math.PI * 2);
  });
  ctx.clip();
  ctx.drawImage(caveFloorCanvas, 0, 0);

  // Kenar gölgesi
  ctx.strokeStyle = 'rgba(0,0,0,0.48)';
  ctx.lineWidth = 10;
  for (const [gx, gy] of largestRegion) {
    const isEdge =
      finalMap[gy - 1]?.[gx] === 0 ||
      finalMap[gy + 1]?.[gx] === 0 ||
      finalMap[gy]?.[gx - 1] === 0 ||
      finalMap[gy]?.[gx + 1] === 0;
    if (isEdge) {
      ctx.beginPath();
      ctx.arc(gx * cell + cell / 2, gy * cell + cell / 2, cell * 0.68, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();

  if (largestRegion.length === 0) return;

  // En batı ve en doğu noktaları giriş & derin tünel olarak belirle
  const sortedByX = [...largestRegion].sort((a, b) => a[0] - b[0]);
  const entry = sortedByX[Math.min(4, sortedByX.length - 1)];
  const deep = sortedByX[Math.max(0, sortedByX.length - 5)];
  const mid = sortedByX[Math.floor(sortedByX.length / 2)];

  // Lav veya yeraltı kristal gölü (bodrum katında derin magma ağırlıklı!)
  const isLava = floor === 'basement' ? true : floor === 'upper' ? false : Math.random() > 0.5;
  const px = mid[0] * cell + cell / 2;
  const py = mid[1] * cell + cell / 2;
  ctx.save();
  const pg = ctx.createRadialGradient(px, py, 8, px, py, 95 * sf);
  if (isLava) {
    pg.addColorStop(0, '#fef08a');
    pg.addColorStop(0.45, '#ea580c');
    pg.addColorStop(1, '#7c2d12');
  } else {
    pg.addColorStop(0, '#38bdf8');
    pg.addColorStop(0.55, '#0369a1');
    pg.addColorStop(1, '#082f49');
  }
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.ellipse(px, py, 92 * sf, 56 * sf, rand(-0.4, 0.4), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (isLava) drawTorch(ctx, px, py, 195 * sf);
  drawLabel(ctx, isLava ? 'Magma Çukuru' : 'Yeraltı Gölü', px, py);

  // Kristal kümeleri ve dikitler (sadece yürünebilir mağara içinde!)
  const interiorCells = largestRegion.filter(
    ([gx, gy]) =>
      Math.hypot(gx * cell - px, gy * cell - py) > 105 * sf &&
      Math.hypot(gx * cell - entry[0] * cell, gy * cell - entry[1] * cell) > 85
  );

  for (let i = 0; i < Math.round(10 * df) && interiorCells.length > 0; i++) {
    const [gx, gy] = pick(interiorCells);
    drawRockCluster(ctx, gx * cell + cell / 2, gy * cell + cell / 2, rand(10, 18) * sf, false);
  }

  // Parlayan mağara kristalleri
  const crystalColor = isLava ? '#fb923c' : '#a855f7';
  for (let i = 0; i < Math.round(7 * df) && interiorCells.length > 0; i++) {
    const [gx, gy] = pick(interiorCells);
    const cx = gx * cell + cell / 2;
    const cy = gy * cell + cell / 2;
    ctx.save();
    const cg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 42);
    cg.addColorStop(0, isLava ? 'rgba(251,146,60,0.45)' : 'rgba(168,85,247,0.45)');
    cg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = crystalColor;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 12);
    ctx.lineTo(cx + 8, cy);
    ctx.lineTo(cx, cy + 10);
    ctx.lineTo(cx - 8, cy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  drawDoor(
    ctx,
    entry[0] * cell,
    entry[1] * cell + cell / 2,
    true,
    floor === 'basement' ? 'ÜST GALERİYE ÇIKIŞ' : floor === 'upper' ? 'ÜST GİRİŞ' : 'MAĞARA GİRİŞİ'
  );
  drawDoor(
    ctx,
    deep[0] * cell + cell,
    deep[1] * cell + cell / 2,
    true,
    floor === 'upper' ? 'ALT KOVUĞA İNİŞ' : 'DERİN TÜNEL'
  );
  if (interiorCells.length > 0) {
    const [cxCell, cyCell] = pick(interiorCells);
    recordChestSpot(cxCell * cell + cell / 2, cyCell * cell + cell / 2, 'Mağara Hazine Sandığı');
  }
  recordChestSpot(deep[0] * cell - 24, deep[1] * cell + cell / 2, 'Derin Kovuk Sandığı');
}

/* ================= 6. KALE: ÇOK ODALI TAM MİMARİ + 3 KAT (ZEMİN / ÜST KAT / BODRUM ZİNDAN) ================= */

function drawCastle(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  df: number,
  sf: number,
  floor: MapFloorLevel = 'ground'
) {
  paintFbmGround(
    ctx,
    w,
    h,
    floor === 'basement'
      ? [
          [10, 9, 13],
          [18, 15, 22],
          [26, 22, 30],
        ]
      : floor === 'upper'
      ? [
          [22, 30, 22],
          [32, 42, 30],
          [42, 52, 36],
        ]
      : [
          [18, 22, 20],
          [26, 30, 28],
          [36, 38, 36],
        ],
    0.028
  );

  const pad = sf > 1.05 ? 48 : sf < 0.8 ? 115 : 74;
  const hw = w - pad * 2;
  const hh = h - pad * 2;
  const carpetColor = pick(['#7f1d1d', '#1e3a8a', '#581c87', '#14532d']);
  const towerR = 38 * Math.min(1.08, sf);
  const flipWings = Math.random() < 0.5;

  const drawCornerTowers = (stairLabel?: string) => {
    const corners: [number, number][] = [
      [pad, pad],
      [w - pad, pad],
      [pad, h - pad],
      [w - pad, h - pad],
    ];
    corners.forEach(([tx, ty], idx) => {
      drawPillar(ctx, tx, ty, towerR + 6);
      drawSpiralStairs(ctx, tx, ty, towerR * 0.72, idx === 0 ? stairLabel : undefined);
    });
  };

  /* ---------- KALE ÜST KATI: KRALİYET SUİTİ, BÜYÜCÜ KULESİ, SAVAŞ BALKONU & SUR GEÇİTLERİ ---------- */
  if (floor === 'upper') {
    fillStoneFloor(ctx, pad, pad, hw, hh, '#524f57', 30);
    drawWallRect(ctx, pad, pad, hw, hh, 20);

    const wingW = Math.round(hw * 0.3);
    const centerX = pad + wingW;
    const centerW = hw - wingW * 2;
    const midY = pad + Math.round(hh * 0.52);

    // Merkez Üst Galeri / Savaş Balkonu
    fillWoodFloor(ctx, centerX, pad + 10, centerW, hh - 20, '#5a3921', 16);
    drawWallRect(ctx, centerX, pad, centerW, hh, 12);
    // Galeri korkuluğu ve halı
    ctx.fillStyle = carpetColor;
    ctx.fillRect(centerX + 36, pad + 32, centerW - 72, hh - 64);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.strokeRect(centerX + 44, pad + 40, centerW - 88, hh - 80);
    // Savaş strateji masası (ortada)
    drawLongBanquetTable(ctx, centerX + centerW / 2, pad + hh * 0.52, Math.min(190, centerW - 130), 54, false);
    drawLabel(ctx, 'Üst Galeri & Savaş Balkonu', centerX + centerW / 2, pad + 72, '#fde68a');

    // Sol Üst: Kraliyet Yatak Odası (Master Suite)
    const rx = flipWings ? pad + wingW + centerW : pad;
    fillWoodFloor(ctx, rx + 8, pad + 8, wingW - 16, midY - pad - 14, '#6b4226', 15);
    drawWallRect(ctx, rx, pad, wingW, midY - pad, 12);
    ctx.fillStyle = carpetColor;
    ctx.fillRect(rx + 28, pad + 36, wingW - 56, midY - pad - 72);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.strokeRect(rx + 34, pad + 42, wingW - 68, midY - pad - 84);
    drawBedTopDown(ctx, rx + wingW * 0.5, pad + (midY - pad) * 0.36, 70, 82, 0, '#7f1d1d');
    drawBookshelfTopDown(ctx, rx + wingW * 0.5, midY - 26, Math.min(120, wingW - 60), 16, false);
    drawFireplaceDetailed(ctx, rx + (flipWings ? wingW - 22 : 22), pad + (midY - pad) * 0.5, true, flipWings ? -1 : 1);
    drawDoor(ctx, flipWings ? rx : rx + wingW, pad + (midY - pad) * 0.55, true);
    drawLabel(ctx, 'Kraliyet Yatak Odası', rx + wingW / 2, pad + (midY - pad) * 0.78, '#fde68a');
    recordChestSpot(rx + (flipWings ? 42 : wingW - 42), pad + 44, 'Kraliyet Mücevher Sandığı');

    // Sol Alt: Büyücü Çalışma & Rasathane Odası
    fillStoneFloor(ctx, rx + 8, midY + 6, wingW - 16, pad + hh - midY - 14, '#3b374a', 26);
    drawWallRect(ctx, rx, midY, wingW, pad + hh - midY, 12);
    const wzX = rx + wingW / 2;
    const wzY = midY + (pad + hh - midY) / 2;
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(wzX, wzY, Math.min(wingW, pad + hh - midY) * 0.28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    drawBookshelfTopDown(ctx, rx + wingW / 2, midY + 24, Math.min(140, wingW - 60), 16, false);
    drawBookshelfTopDown(ctx, rx + wingW / 2, pad + hh - 24, Math.min(140, wingW - 60), 16, false);
    drawTorch(ctx, wzX, wzY, 115);
    drawDoor(ctx, flipWings ? rx : rx + wingW, wzY, true);
    drawLabel(ctx, 'Büyücü Çalışma Odası', wzX, wzY + 46, '#7dd3fc');
    recordChestSpot(rx + (flipWings ? wingW - 44 : 44), pad + hh - 46, 'Büyücü Sandığı');

    // Karşı Kanat: 2 Soylu Misafir Odası + Sur Nöbet Odası
    const ox = flipWings ? pad : pad + wingW + centerW;
    fillWoodFloor(ctx, ox + 8, pad + 8, wingW - 16, midY - pad - 14, '#5c3a21', 16);
    drawWallRect(ctx, ox, pad, wingW, midY - pad, 12);
    drawBedTopDown(ctx, ox + wingW * 0.5, pad + (midY - pad) * 0.4, 52, 68, 0, '#1e3a8a');
    drawRoundTable(ctx, ox + wingW * 0.5, midY - 62, 20);
    drawDoor(ctx, flipWings ? ox + wingW : ox, pad + (midY - pad) * 0.5, true);
    drawLabel(ctx, 'Soylu Misafir Odası', ox + wingW / 2, pad + 32);

    fillStoneFloor(ctx, ox + 8, midY + 6, wingW - 16, pad + hh - midY - 14, '#47444b', 28);
    drawWallRect(ctx, ox, midY, wingW, pad + hh - midY, 12);
    drawWeaponRackTopDown(ctx, ox + wingW * 0.5, midY + 28, Math.min(130, wingW - 60), false);
    drawCrateOrBarrel(ctx, ox + 46, pad + hh - 48, true, 0.95);
    drawCrateOrBarrel(ctx, ox + 82, pad + hh - 48, false, 0.95);
    drawDoor(ctx, flipWings ? ox + wingW : ox, midY + (pad + hh - midY) * 0.5, true);
    drawLabel(ctx, 'Sur Nöbet & Okçu Salonu', ox + wingW / 2, midY + (pad + hh - midY) * 0.55);

    drawCornerTowers('Zemin Kata İniş');
    return;
  }

  /* ---------- KALE BODRUM / ZİNDAN: HÜCRELER, SORGU ODASI, ŞARAP MAHZENİ, GİZLİ HAZİNE & KRİPTA ---------- */
  if (floor === 'basement') {
    fillStoneFloor(ctx, pad, pad, hw, hh, '#2f2c36', 28);
    drawWallRect(ctx, pad, pad, hw, hh, 20);

    const wingW = Math.round(hw * 0.31);
    const centerX = pad + wingW;
    const centerW = hw - wingW * 2;
    const midY = pad + Math.round(hh * 0.5);

    // Sol Üst: Demir Parmaklıklı Zindan Hücreleri (4 Hücre!)
    drawWallRect(ctx, pad, pad, wingW, midY - pad, 12);
    const cellW = Math.round((wingW - 24) / 2);
    for (let c = 0; c < 2; c++) {
      const cxCell = pad + 12 + c * cellW;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.strokeRect(cxCell, pad + 14, cellW - 4, (midY - pad) * 0.45);
      drawBedTopDown(ctx, cxCell + cellW * 0.5, pad + 44, 28, 42, Math.PI / 2, '#57534e');
    }
    drawDoor(ctx, pad + wingW, pad + (midY - pad) * 0.65, true);
    drawLabel(ctx, 'Kale Zindan Hücreleri', pad + wingW / 2, midY - 24);

    // Sol Alt: Sorgu & İşkence Odası
    drawWallRect(ctx, pad, midY, wingW, pad + hh - midY, 12);
    drawLongBanquetTable(ctx, pad + wingW / 2, midY + (pad + hh - midY) * 0.5, 110, 38, false);
    drawTorch(ctx, pad + 34, midY + 34, 115);
    drawTorch(ctx, pad + wingW - 34, pad + hh - 34, 115);
    drawDoor(ctx, pad + wingW, midY + (pad + hh - midY) * 0.5, true);
    drawLabel(ctx, 'Sorgu Odası', pad + wingW / 2, pad + hh - 26, '#fb923c');

    // Merkez Koridor + Aile Kriptası
    fillStoneFloor(ctx, centerX, pad, centerW, hh, '#282530', 26);
    drawWallRect(ctx, centerX, pad, centerW, hh, 12);
    drawSarcophagus(ctx, centerX + centerW * 0.34, pad + hh * 0.32, false);
    drawSarcophagus(ctx, centerX + centerW * 0.66, pad + hh * 0.32, false);
    drawSarcophagus(ctx, centerX + centerW * 0.34, pad + hh * 0.68, false);
    drawSarcophagus(ctx, centerX + centerW * 0.66, pad + hh * 0.68, false);
    drawTorch(ctx, centerX + centerW / 2, pad + hh / 2, 140);
    drawLabel(ctx, 'Kraliyet Aile Kriptası', centerX + centerW / 2, pad + 44, '#c084fc');

    // Sağ Üst: Gizli Kraliyet Hazine Kasası
    const rx = centerX + centerW;
    fillStoneFloor(ctx, rx + 6, pad + 6, wingW - 12, midY - pad - 12, '#3d342a', 26);
    drawWallRect(ctx, rx, pad, wingW, midY - pad, 14);
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(rx + 36, pad + 36, wingW - 72, midY - pad - 72);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.strokeRect(rx + 42, pad + 42, wingW - 84, midY - pad - 84);
    drawDoor(ctx, rx, pad + (midY - pad) * 0.5, true, 'KASA KAPISI');
    drawLabel(ctx, 'Gizli Kraliyet Hazinesi', rx + wingW / 2, midY - 26, '#fde68a');
    recordChestSpot(rx + wingW * 0.38, pad + (midY - pad) * 0.5, 'Kraliyet Hazine Sandığı');
    recordChestSpot(rx + wingW * 0.66, pad + (midY - pad) * 0.5, 'Altın Kasa Sandığı');

    // Sağ Alt: Şarap Mahzeni & Gizli Kaçış Tüneli
    drawWallRect(ctx, rx, midY, wingW, pad + hh - midY, 12);
    for (let bx = rx + 42; bx < rx + wingW - 105; bx += 42) {
      drawCrateOrBarrel(ctx, bx, midY + 46, true, 1.1);
      drawCrateOrBarrel(ctx, bx, midY + 96, true, 1.1);
    }
    drawCaveMouth(ctx, rx + wingW - 58, pad + hh - 62, 42 * sf, 0.6, 'Gizli Kaçış Tüneli');
    drawDoor(ctx, rx, midY + (pad + hh - midY) * 0.45, true);
    drawLabel(ctx, 'Kale Mahzeni', rx + wingW * 0.36, pad + hh - 26);

    drawCornerTowers('Zemin Kata Çıkış');
    return;
  }

  /* ---------- KALE ZEMİN KATI: 5 ODALI TAM KALE PLANI (TAHT, ZİYAFET, MUTFAK, KIŞLA, SAVAŞ KONSEYİ) ---------- */
  fillStoneFloor(ctx, pad, pad, hw, hh, '#47444b', Math.max(24, Math.round(34 * sf)));
  drawWallRect(ctx, pad, pad, hw, hh, 20);

  const sideW = Math.round(hw * 0.27);
  const throneX = pad + sideW;
  const throneW = hw - sideW * 2;
  const splitY = pad + Math.round(hh * 0.52);

  // 1. MERKEZ: BÜYÜK TAHT SALONU
  fillStoneFloor(ctx, throneX, pad, throneW, hh, '#4d4a54', 32);
  drawWallRect(ctx, throneX, pad, throneW, hh, 14);

  // Kraliyet halısı
  const rugW = Math.round(Math.min(130 * sf, throneW * 0.32));
  ctx.fillStyle = carpetColor;
  ctx.fillRect(w / 2 - rugW / 2, pad + 18, rugW, hh - 36);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.strokeRect(w / 2 - rugW / 2 + 7, pad + 24, rugW - 14, hh - 48);

  // Yükseltilmiş mermer taht platformu
  const daisW = Math.min(220 * sf, throneW - 80);
  const daisH = 92 * sf;
  ctx.fillStyle = '#57534e';
  ctx.strokeStyle = '#a8a29e';
  ctx.lineWidth = 2;
  ctx.fillRect(w / 2 - daisW / 2, pad + 14, daisW, daisH);
  ctx.strokeRect(w / 2 - daisW / 2, pad + 14, daisW, daisH);
  ctx.strokeRect(w / 2 - daisW / 2 + 12, pad + 14, daisW - 24, daisH - 14);

  // Altın taht
  ctx.fillStyle = '#b45309';
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 2.5;
  ctx.fillRect(w / 2 - 38 * sf, pad + 26, 76 * sf, 38 * sf);
  ctx.strokeRect(w / 2 - 38 * sf, pad + 26, 76 * sf, 38 * sf);
  drawLabel(ctx, 'Büyük Taht Salonu', w / 2, pad + daisH + 18, '#fde68a');

  // Sütun dizisi ve mangallar
  const pillars = Math.max(3, Math.round(4 * df));
  const colOff = Math.min(165 * sf, throneW * 0.36);
  for (let i = 0; i < pillars; i++) {
    const py = pad + 145 + i * ((hh - 235) / Math.max(1, pillars - 1));
    [w / 2 - colOff, w / 2 + colOff].forEach((px) => {
      drawPillar(ctx, px, py, Math.max(12, 17 * sf));
      drawTorch(ctx, px, py, 92 * sf);
    });
  }

  // 2. KANAT A (Üst): ZİYAFET SALONU (Dikey Uzun Masa + Karşı Duvarda Şömine — Çakışmasız!)
  const wingAX = flipWings ? throneX + throneW : pad;
  const wingBX = flipWings ? pad : throneX + throneW;

  fillWoodFloor(ctx, wingAX + 8, pad + 8, sideW - 16, splitY - pad - 14, '#5c3a21', 16);
  drawWallRect(ctx, wingAX, pad, sideW, splitY - pad, 12);
  const banquetX = wingAX + sideW * (flipWings ? 0.36 : 0.64);
  drawLongBanquetTable(
    ctx,
    banquetX,
    pad + (splitY - pad) * 0.54,
    Math.min(splitY - pad - 115, 165),
    42,
    true
  );
  drawFireplaceDetailed(
    ctx,
    wingAX + (flipWings ? sideW - 22 : 22),
    pad + (splitY - pad) * 0.52,
    true,
    flipWings ? -1 : 1
  );
  drawDoor(ctx, flipWings ? wingAX : wingAX + sideW, pad + (splitY - pad) * 0.52, true);
  drawLabel(ctx, 'Ziyafet Salonu', wingAX + sideW / 2, pad + 30);

  // 3. KANAT A (Alt): KALE MUTFAĞI & KİLER
  fillStoneFloor(ctx, wingAX + 8, splitY + 6, sideW - 16, pad + hh - splitY - 14, '#3f3d42', 24);
  drawWallRect(ctx, wingAX, splitY, sideW, pad + hh - splitY, 12);
  ctx.fillStyle = '#292524';
  ctx.fillRect(wingAX + sideW * 0.5 - 38, pad + hh - 52, 76, 36);
  drawTorch(ctx, wingAX + sideW * 0.5, pad + hh - 34, 90);
  drawCrateOrBarrel(ctx, wingAX + 48, splitY + 46, true, 1);
  drawCrateOrBarrel(ctx, wingAX + 84, splitY + 46, true, 1);
  drawCrateOrBarrel(ctx, wingAX + 48, splitY + 86, false, 1);
  drawRoundTable(ctx, wingAX + sideW * 0.58, splitY + (pad + hh - splitY) * 0.45, 24);
  drawDoor(ctx, flipWings ? wingAX : wingAX + sideW, splitY + (pad + hh - splitY) * 0.48, true);
  drawDoor(ctx, wingAX + sideW / 2, splitY, false);
  drawLabel(ctx, 'Mutfak & Kiler', wingAX + sideW / 2, splitY + 26);

  // 4. KANAT B (Üst): CEPHANELİK & MUHAFIZ KIŞLASI
  fillStoneFloor(ctx, wingBX + 8, pad + 8, sideW - 16, splitY - pad - 14, '#41444d', 26);
  drawWallRect(ctx, wingBX, pad, sideW, splitY - pad, 12);
  drawWeaponRackTopDown(ctx, wingBX + sideW * 0.5, pad + 28, Math.min(130, sideW - 64), false);
  drawBedTopDown(ctx, wingBX + 46, pad + (splitY - pad) * 0.58, 30, 50, 0, '#1e3a8a');
  drawBedTopDown(ctx, wingBX + sideW - 46, pad + (splitY - pad) * 0.58, 30, 50, 0, '#1e3a8a');
  drawCrateOrBarrel(ctx, wingBX + sideW * 0.5, splitY - 40, false, 0.95);
  drawDoor(ctx, flipWings ? wingBX + sideW : wingBX, pad + (splitY - pad) * 0.52, true);
  drawLabel(ctx, 'Cephanelik & Kışla', wingBX + sideW / 2, splitY - 22);
  recordChestSpot(wingBX + sideW * 0.5, pad + (splitY - pad) * 0.52, 'Cephanelik Sandığı');

  // 5. KANAT B (Alt): SAVAŞ KONSEYİ & KÜTÜPHANE
  fillWoodFloor(ctx, wingBX + 8, splitY + 6, sideW - 16, pad + hh - splitY - 14, '#4e311d', 15);
  drawWallRect(ctx, wingBX, splitY, sideW, pad + hh - splitY, 12);
  ctx.fillStyle = carpetColor;
  ctx.fillRect(wingBX + 30, splitY + 34, sideW - 60, pad + hh - splitY - 68);
  drawBookshelfTopDown(ctx, wingBX + sideW * 0.5, pad + hh - 26, Math.min(145, sideW - 60), 16, false);
  drawBookshelfTopDown(ctx, wingBX + (flipWings ? 26 : sideW - 26), splitY + (pad + hh - splitY) * 0.5, 110, 16, true);
  drawRoundTable(ctx, wingBX + sideW * 0.5, splitY + (pad + hh - splitY) * 0.48, 28);
  drawDoor(ctx, flipWings ? wingBX + sideW : wingBX, splitY + (pad + hh - splitY) * 0.48, true);
  drawLabel(ctx, 'Savaş Konseyi & Kütüphane', wingBX + sideW / 2, splitY + 26, '#fde68a');
  recordChestSpot(wingBX + (flipWings ? sideW - 44 : 44), pad + hh - 56, 'Konsey Arşiv Sandığı');

  // Köşe burç spiral merdiven kuleleri
  drawCornerTowers('Üst / Bodrum Kulesi');

  drawDoor(ctx, w / 2, h - pad, false, 'ANA KALE KAPISI');
  recordChestSpot(w / 2 + daisW / 2 + 28, pad + 56, 'Taht Hazine Sandığı');
}

/* ================= 7. BATAKLIK: BAĞLANTILI ADALAR & KESİNTİSİZ AHŞAP KÖPRÜ ================= */

function drawSwamp(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  df: number,
  sf: number
) {
  paintFbmGround(
    ctx,
    w,
    h,
    [
      [16, 30, 20],
      [24, 45, 28],
      [34, 58, 32],
    ],
    0.024
  );

  // Bataklık suları
  const pools: { x: number; y: number; rx: number; ry: number }[] = [];
  for (let i = 0; i < Math.round(11 * df); i++) {
    const p = {
      x: rand(120, w - 120),
      y: rand(120, h - 120),
      rx: rand(85, 175) * sf,
      ry: rand(52, 105) * sf,
    };
    pools.push(p);
    const g = ctx.createRadialGradient(p.x, p.y, 10, p.x, p.y, p.rx);
    g.addColorStop(0, 'rgba(13, 62, 42, 0.85)');
    g.addColorStop(0.7, 'rgba(20, 83, 45, 0.58)');
    g.addColorStop(1, 'rgba(20, 83, 45, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nilüfer yaprakları
    for (let l = 0; l < 4; l++) {
      ctx.fillStyle = '#2f6f3b';
      ctx.beginPath();
      ctx.arc(p.x + rand(-p.rx * 0.45, p.rx * 0.45), p.y + rand(-p.ry * 0.45, p.ry * 0.45), rand(5, 9), 0.3, Math.PI * 1.9);
      ctx.fill();
    }
  }

  // 3-4 Kuru Ada + Çok Yönlü Dallanan Ahşap İskele/Köprü Ağı!
  const islands = [
    { x: rand(w * 0.14, w * 0.24), y: rand(h * 0.34, h * 0.68), r: 102 * sf, name: 'Batı Kıyısı' },
    { x: rand(w * 0.44, w * 0.56), y: rand(h * 0.36, h * 0.62), r: 122 * sf, name: pick(['Batık Tapınak', 'Cadı Adası', 'Kayıp Sunak']) },
    { x: rand(w * 0.76, w * 0.86), y: rand(h * 0.34, h * 0.68), r: 102 * sf, name: 'Doğu Geçidi' },
    { x: rand(w * 0.38, w * 0.64), y: Math.random() < 0.5 ? rand(h * 0.16, h * 0.24) : rand(h * 0.76, h * 0.84), r: 92 * sf, name: 'Cadı Kulübesi' },
  ];

  // Çok yönlü ahşap köprü yolları (Batı-Merkez, Merkez-Doğu, Merkez-Kuzey/Güney!)
  const boardwalks: Pt[][] = [
    sampleCubicBezier(
      { x: -24, y: islands[0].y },
      { x: islands[0].x, y: islands[0].y },
      { x: (islands[0].x + islands[1].x) / 2, y: (islands[0].y + islands[1].y) / 2 + rand(-45, 45) },
      { x: islands[1].x, y: islands[1].y },
      42
    ),
    sampleCubicBezier(
      { x: islands[1].x, y: islands[1].y },
      { x: (islands[1].x + islands[2].x) / 2, y: (islands[1].y + islands[2].y) / 2 + rand(-45, 45) },
      { x: islands[2].x, y: islands[2].y },
      { x: w + 24, y: islands[2].y },
      42
    ),
    sampleCubicBezier(
      { x: islands[1].x, y: islands[1].y },
      { x: (islands[1].x + islands[3].x) / 2 + rand(-35, 35), y: (islands[1].y + islands[3].y) / 2 },
      { x: islands[3].x, y: islands[3].y },
      { x: islands[3].x, y: islands[3].y < h / 2 ? -24 : h + 24 },
      36
    ),
  ];

  // Kuru adaları çiz
  islands.forEach((isl) => {
    const ig = ctx.createRadialGradient(isl.x, isl.y, isl.r * 0.2, isl.x, isl.y, isl.r);
    ig.addColorStop(0, '#554733');
    ig.addColorStop(0.75, '#3b3426');
    ig.addColorStop(1, 'rgba(30, 42, 26, 0)');
    ctx.fillStyle = ig;
    ctx.beginPath();
    ctx.arc(isl.x, isl.y, isl.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Ahşap tahta köprüler (kalas kalas)
  ctx.save();
  ctx.lineCap = 'round';
  boardwalks.forEach((bw) => {
    ctx.strokeStyle = 'rgba(0,0,0,0.48)';
    ctx.lineWidth = 44 * sf;
    strokePolyline(ctx, bw);
    ctx.strokeStyle = '#5c381e';
    ctx.lineWidth = 36 * sf;
    strokePolyline(ctx, bw);
    for (let i = 1; i < bw.length - 1; i++) {
      const prev = bw[i - 1];
      const cur = bw[i];
      const ang = Math.atan2(cur.y - prev.y, cur.x - prev.x);
      ctx.save();
      ctx.translate(cur.x, cur.y);
      ctx.rotate(ang);
      ctx.strokeStyle = 'rgba(24, 12, 4, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -17 * sf);
      ctx.lineTo(0, 17 * sf);
      ctx.stroke();
      ctx.restore();
    }
  });
  ctx.restore();

  // Merkez adada yıkık taş harabe sütunları + yeşil sis feneri
  const midIsl = islands[1];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    drawPillar(ctx, midIsl.x + Math.cos(a) * 60 * sf, midIsl.y + Math.sin(a) * 60 * sf, 12 * sf);
  }
  drawTorch(ctx, midIsl.x, midIsl.y, 125 * sf);
  recordChestSpot(midIsl.x + 36 * sf, midIsl.y - 26 * sf, 'Batık Tapınak Sandığı');

  // 4. Adada Cadı Kulübesi! (Sandığı dış çatıda değil, kapıdan içeri girince görünür)
  const witchIsl = islands[3];
  drawWoodenCabin(ctx, witchIsl.x - 56 * sf, witchIsl.y - 44 * sf, 112 * sf, 88 * sf, witchIsl.name);
  islands.slice(0, 3).forEach((isl) => drawLabel(ctx, isl.name, isl.x, isl.y + isl.r * 0.65));

  // Köprüye ve adaların merkezine çarpmayan selvi ağaçları & çalılar
  for (let i = 0; i < Math.round(24 * df); i++) {
    const r = rand(22, 40) * sf;
    const x = rand(50, w - 50);
    const y = rand(95, h - 50);
    if (distToAnyPolyline(x, y, boardwalks) < 38 * sf + r) continue;
    if (islands.some((isl) => Math.hypot(x - isl.x, y - isl.y) < isl.r * 0.85 + r)) continue;
    if (i % 4 === 0) drawBushCluster(ctx, x, y, r * 0.55, 'green');
    else drawTreeTopDown(ctx, x, y, r, 'cypress');
  }
}

/* ================= 8. KORSAN GEMİSİ: GERÇEK KALYON GÖVDESİ ================= */

function drawShip(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  df: number,
  sf: number,
  floor: MapFloorLevel = 'ground'
) {
  paintFbmGround(
    ctx,
    w,
    h,
    [
      [8, 46, 78],
      [11, 68, 108],
      [14, 92, 138],
    ],
    0.018
  );

  // Dalga köpük çizgileri
  ctx.save();
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.22)';
  ctx.lineWidth = 2.5;
  for (let y = 34; y < h; y += 44) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 40) {
      const wy = y + Math.sin(x * 0.02 + y * 0.1) * 7;
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();
  }
  ctx.restore();

  const cx = w / 2;
  const cy = h / 2 + 12;
  const halfLen = 490 * Math.min(1.08, sf);
  const halfBeam = 185 * Math.min(1.08, sf);

  // Kalyon gövde silüeti
  const hullPath = () => {
    ctx.beginPath();
    ctx.moveTo(cx - halfLen, cy);
    ctx.bezierCurveTo(
      cx - halfLen * 0.72,
      cy - halfBeam * 1.05,
      cx + halfLen * 0.35,
      cy - halfBeam * 1.08,
      cx + halfLen * 0.88,
      cy - halfBeam * 0.74
    );
    ctx.lineTo(cx + halfLen * 0.94, cy - halfBeam * 0.48);
    ctx.lineTo(cx + halfLen * 0.94, cy + halfBeam * 0.48);
    ctx.lineTo(cx + halfLen * 0.88, cy + halfBeam * 0.74);
    ctx.bezierCurveTo(
      cx + halfLen * 0.35,
      cy + halfBeam * 1.08,
      cx - halfLen * 0.72,
      cy + halfBeam * 1.05,
      cx - halfLen,
      cy
    );
    ctx.closePath();
  };

  /* ---------- ALT GÜVERTE / AMBAR & KAPTAN KAMARASI (BODRUM) ---------- */
  if (floor === 'basement') {
    ctx.save();
    ctx.save();
    hullPath();
    ctx.clip();
    fillWoodFloor(ctx, cx - halfLen - 10, cy - halfBeam - 10, halfLen * 2 + 20, halfBeam * 2 + 20, '#4a2a14', 15);
    // Kaptan Kamarası (Kıç tarafı)
    const cabX = cx + halfLen * 0.36;
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(cabX + 24, cy - halfBeam * 0.52, halfLen * 0.44, halfBeam * 1.04);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(cabX + 30, cy - halfBeam * 0.46, halfLen * 0.44 - 12, halfBeam * 0.92);
    // Bölme duvarı
    ctx.strokeStyle = '#1f1007';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cabX, cy - halfBeam);
    ctx.lineTo(cabX, cy + halfBeam);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = '#241105';
    ctx.lineWidth = 16;
    hullPath();
    ctx.stroke();

    // Kaptan Kamarası mobilyaları
    drawDoor(ctx, cabX, cy, true);
    drawBedTopDown(ctx, cx + halfLen * 0.74, cy - 38, 48, 66, Math.PI / 2, '#7f1d1d');
    drawRoundTable(ctx, cx + halfLen * 0.56, cy + 36, 26);
    drawBookshelfTopDown(ctx, cx + halfLen * 0.54, cy - halfBeam * 0.66, 78, 16, false);
    drawLabel(ctx, 'Kaptan Kamarası', cx + halfLen * 0.62, cy + 78, '#fde68a');
    recordChestSpot(cx + halfLen * 0.76, cy + 44, 'Kaptan Hazine Sandığı');

    // Orta Kargo Ambarı + Barut/Erzak Fıçıları + Yukarı Merdiven
    drawStraightStairs(ctx, cx - 70, cy - 34, 108, 68, false, 'Üst Güverteye Çıkış');
    for (let bx = cx - halfLen * 0.56; bx < cx - 105; bx += 42) {
      drawCrateOrBarrel(ctx, bx, cy - 68, true, 1.05);
      drawCrateOrBarrel(ctx, bx, cy + 68, false, 1.05);
    }
    // Mürettebat yatakları (Pruva)
    drawBedTopDown(ctx, cx - halfLen * 0.68, cy - 26, 28, 44, Math.PI / 2, '#334155');
    drawBedTopDown(ctx, cx - halfLen * 0.68, cy + 28, 28, 44, Math.PI / 2, '#334155');
    drawWeaponRackTopDown(ctx, cx + 80, cy - halfBeam * 0.62, 82, false);
    drawTorch(ctx, cx - 120, cy, 130);
    drawTorch(ctx, cx + 115, cy, 130);
    drawLabel(ctx, 'Alt Güverte & Kargo Ambarı', cx - 110, cy + 88);
    recordChestSpot(cx - halfLen * 0.44, cy, 'Ambar Ganimet Sandığı');
    ctx.restore();
    return;
  }

  // Gemi su köpüğü izi + gölgesi
  ctx.save();
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.35)';
  ctx.lineWidth = 18;
  hullPath();
  ctx.stroke();

  ctx.save();
  hullPath();
  ctx.clip();
  fillWoodFloor(ctx, cx - halfLen - 10, cy - halfBeam - 10, halfLen * 2 + 20, halfBeam * 2 + 20, '#784421', 16);

  // Kıç yüksek güverte (Kaptan Kamarası üstü)
  const qx = cx + halfLen * 0.42;
  fillWoodFloor(ctx, qx, cy - halfBeam, halfLen * 0.6, halfBeam * 2, '#5c3114', 14);
  ctx.strokeStyle = '#291508';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(qx, cy - halfBeam);
  ctx.lineTo(qx, cy + halfBeam);
  ctx.stroke();

  // Kıç güverte merdivenleri
  ctx.fillStyle = '#45220c';
  ctx.fillRect(qx - 26, cy - 68, 26, 36);
  ctx.fillRect(qx - 26, cy + 32, 26, 36);
  ctx.restore();

  // Kalın küpeşte duvarı
  ctx.strokeStyle = '#2b1608';
  ctx.lineWidth = 15;
  hullPath();
  ctx.stroke();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 2.5;
  hullPath();
  ctx.stroke();

  // Civadra direği (Bowsprit)
  ctx.strokeStyle = '#5c3317';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - halfLen + 25, cy);
  ctx.lineTo(cx - halfLen - 115, cy);
  ctx.stroke();

  // Orta kargo ızgarası
  ctx.fillStyle = '#1c120a';
  ctx.strokeStyle = '#45220c';
  ctx.lineWidth = 4;
  ctx.fillRect(cx - 85, cy - 42, 115, 84);
  ctx.strokeRect(cx - 85, cy - 42, 115, 84);
  ctx.strokeStyle = '#6b3e1e';
  ctx.lineWidth = 2;
  for (let gx = cx - 72; gx < cx + 25; gx += 16) {
    ctx.beginPath();
    ctx.moveTo(gx, cy - 42);
    ctx.lineTo(gx, cy + 42);
    ctx.stroke();
  }

  // Borda topları (üst & alt kenar)
  const cannonCount = Math.max(3, Math.round(4 * df));
  for (let i = 0; i < cannonCount; i++) {
    const bx = cx - halfLen * 0.42 + i * ((halfLen * 0.72) / Math.max(1, cannonCount - 1));
    [-1, 1].forEach((side) => {
      const by = cy + side * (halfBeam * 0.76);
      ctx.fillStyle = '#27272a';
      ctx.strokeStyle = '#71717a';
      ctx.lineWidth = 1.5;
      ctx.fillRect(bx - 6, by - 14, 12, 28);
      ctx.strokeRect(bx - 6, by - 14, 12, 28);
    });
  }

  // 2 Ana Direk
  drawPillar(ctx, cx - halfLen * 0.34, cy, 18 * sf);
  drawPillar(ctx, cx + halfLen * 0.18, cy, 22 * sf);

  // Dümen (Kıç güvertede)
  const wheelX = cx + halfLen * 0.62;
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(wheelX, cy, 18, 0, Math.PI * 2);
  ctx.stroke();

  // Fıçılar ve sandıklar (pruva tarafında)
  drawCrateOrBarrel(ctx, cx - halfLen * 0.58, cy - 34, true, 0.9);
  drawCrateOrBarrel(ctx, cx - halfLen * 0.52, cy + 32, false, 0.9);
  drawTorch(ctx, cx + halfLen * 0.82, cy - 58, 95);
  drawTorch(ctx, cx + halfLen * 0.82, cy + 58, 95);

  drawLabel(ctx, 'Kaptan Güvertesi', cx + halfLen * 0.65, cy + 44);
  drawLabel(ctx, 'Ana Güverte', cx - 25, cy - 68);
  recordChestSpot(cx + halfLen * 0.78, cy, 'Kaptan Hazine Sandığı');
  drawDoor(ctx, cx - 25, cy + halfBeam * 0.95, false, 'İSKELE GİRİŞİ');
  ctx.restore();
}

/* ================= 9. KANYON & MAĞARA GEÇİDİ: 3 PALET, ÇOKLU YÖN, KÖPRÜ & ÇİFT YAPI ================= */

function drawCanyon(ctx: CanvasRenderingContext2D, w: number, h: number, df: number, sf: number) {
  const paletteMode = pick(['red_mesa', 'ochre_badlands', 'basalt_gorge'] as const);
  const pal =
    paletteMode === 'ochre_badlands'
      ? {
          ground: [
            [98, 66, 36],
            [132, 92, 50],
            [162, 118, 68],
          ] as [number, number, number][],
          cliffDark: '#472a14',
          cliffMid: '#734522',
          floor: '#b88d5c',
          floorHi: '#cfa878',
          arch: '#9c6234',
        }
      : paletteMode === 'basalt_gorge'
      ? {
          ground: [
            [42, 38, 44],
            [62, 56, 62],
            [82, 74, 80],
          ] as [number, number, number][],
          cliffDark: '#1c191f',
          cliffMid: '#36323c',
          floor: '#6b636e',
          floorHi: '#857c87',
          arch: '#524b56',
        }
      : {
          ground: [
            [84, 38, 22],
            [116, 54, 32],
            [148, 74, 46],
          ] as [number, number, number][],
          cliffDark: '#3b180d',
          cliffMid: '#632c19',
          floor: '#9e6c47',
          floorHi: '#ba885e',
          arch: '#8c492d',
        };

  paintFbmGround(ctx, w, h, pal.ground, 0.022);

  // Kanyon doğrultusu: devam haritasında sınırdan gelen yol varsa oraya bağlanır, yoksa birleşime paralel akar!
  let valleyPts: Pt[];
  const edge = activeEdgeHints;
  if (edge) {
    const s = edge.seamSide;
    if (edge.roadAnchors.length > 0) {
      const t0 = edge.roadAnchors[0];
      if (s === 'north' || s === 'south') {
        const sx = t0 * w;
        const ex = clamp(sx + rand(-180, 180), w * 0.24, w * 0.76);
        const startY = s === 'north' ? -40 : h + 40;
        const endY = s === 'north' ? h + 40 : -40;
        valleyPts = sampleCubicBezier(
          { x: sx, y: startY },
          { x: sx, y: s === 'north' ? h * 0.3 : h * 0.7 },
          { x: ex, y: s === 'north' ? h * 0.7 : h * 0.3 },
          { x: ex, y: endY },
          80
        );
      } else {
        const sy = t0 * h;
        const ey = clamp(sy + rand(-150, 150), h * 0.24, h * 0.76);
        const startX = s === 'west' ? -40 : w + 40;
        const endX = s === 'west' ? w + 40 : -40;
        valleyPts = sampleCubicBezier(
          { x: startX, y: sy },
          { x: s === 'west' ? w * 0.3 : w * 0.7, y: sy },
          { x: s === 'west' ? w * 0.7 : w * 0.3, y: ey },
          { x: endX, y: ey },
          80
        );
      }
    } else if (s === 'north' || s === 'south') {
      const yBase = s === 'north' ? rand(h * 0.56, h * 0.72) : rand(h * 0.28, h * 0.44);
      valleyPts = sampleCubicBezier(
        { x: -40, y: yBase },
        { x: w * 0.34, y: yBase + rand(-65, 65) },
        { x: w * 0.66, y: yBase + rand(-65, 65) },
        { x: w + 40, y: yBase + rand(-35, 35) },
        80
      );
    } else {
      const xBase = s === 'west' ? rand(w * 0.56, w * 0.72) : rand(w * 0.28, w * 0.44);
      valleyPts = sampleCubicBezier(
        { x: xBase, y: -40 },
        { x: xBase + rand(-75, 75), y: h * 0.34 },
        { x: xBase + rand(-75, 75), y: h * 0.66 },
        { x: xBase + rand(-35, 35), y: h + 40 },
        80
      );
    }
  } else {
    const orientation = pick(['horizontal', 'vertical', 'diagonal'] as const);
    if (orientation === 'vertical') {
      const x1 = rand(w * 0.28, w * 0.72);
      const x2 = rand(w * 0.28, w * 0.72);
      valleyPts = sampleCubicBezier(
        { x: x1, y: -40 },
        { x: clamp(x1 + rand(-220, 220), 220, w - 220), y: h * 0.34 },
        { x: clamp(x2 + rand(-220, 220), 220, w - 220), y: h * 0.66 },
        { x: x2, y: h + 40 },
        80
      );
    } else if (orientation === 'diagonal') {
      const flip = Math.random() < 0.5;
      valleyPts = sampleCubicBezier(
        { x: -40, y: flip ? h * 0.22 : h * 0.78 },
        { x: w * 0.34, y: flip ? h * 0.55 : h * 0.38 },
        { x: w * 0.66, y: flip ? h * 0.42 : h * 0.65 },
        { x: w + 40, y: flip ? h * 0.8 : h * 0.22 },
        80
      );
    } else {
      const y1 = rand(h * 0.28, h * 0.72);
      const y2 = rand(h * 0.28, h * 0.72);
      valleyPts = sampleCubicBezier(
        { x: -40, y: y1 },
        { x: w * 0.34, y: clamp(y1 + rand(-180, 180), 200, h - 200) },
        { x: w * 0.66, y: clamp(y2 + rand(-180, 180), 200, h - 200) },
        { x: w + 40, y: y2 },
        80
      );
    }
  }

  const valleyW = Math.round(rand(128, 165) * sf);

  // Çok katmanlı teraslı uçurum duvarları + vadi tabanı
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = valleyW * 2 + 82;
  strokePolyline(ctx, valleyPts);
  ctx.strokeStyle = pal.cliffDark;
  ctx.lineWidth = valleyW * 2 + 62;
  strokePolyline(ctx, valleyPts);
  ctx.strokeStyle = pal.cliffMid;
  ctx.lineWidth = valleyW * 2 + 30;
  strokePolyline(ctx, valleyPts);
  ctx.strokeStyle = pal.floor;
  ctx.lineWidth = valleyW * 2;
  strokePolyline(ctx, valleyPts);
  ctx.strokeStyle = pal.floorHi;
  ctx.lineWidth = valleyW * 1.15;
  strokePolyline(ctx, valleyPts);

  // Kaya katman çatlak çizgileri (yüksek görsel kalite!)
  ctx.strokeStyle = 'rgba(20, 10, 6, 0.32)';
  ctx.lineWidth = 2;
  for (let i = 4; i < valleyPts.length - 4; i += 4) {
    const p = valleyPts[i];
    const n = valleyPts[i + 1];
    const ang = Math.atan2(n.y - p.y, n.x - p.x) + Math.PI / 2;
    for (const side of [-1, 1]) {
      const x1 = p.x + Math.cos(ang) * side * (valleyW + 4);
      const y1 = p.y + Math.sin(ang) * side * (valleyW + 4);
      const x2 = p.x + Math.cos(ang) * side * (valleyW + 32);
      const y2 = p.y + Math.sin(ang) * side * (valleyW + 32);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Vadi tabanı boyunca ilerleyen mantıklı kervan patikası (uçurumların üstünden rastgele kesmez!)
  const mid = valleyPts[Math.floor(valleyPts.length * 0.5)];
  const midNext = valleyPts[Math.min(valleyPts.length - 1, Math.floor(valleyPts.length * 0.5) + 1)];
  const canyonAngle = Math.atan2(midNext.y - mid.y, midNext.x - mid.x);
  const { allRoads, roadHalfW } = drawBranchingRoads(ctx, w, h, sf, 'canyon', {
    customPolys: [valleyPts],
    drawSignpost: false,
  });

  // Köprü: Doğal taş kemer VEYA halatlı asma köprü (rastgele!)
  const isRopeBridge = Math.random() < 0.45;
  ctx.save();
  ctx.translate(mid.x, mid.y);
  ctx.rotate(canyonAngle);
  const brHalf = valleyW + 24;
  ctx.fillStyle = 'rgba(0,0,0,0.46)';
  ctx.fillRect(-30, -brHalf + 8, 66, brHalf * 2);
  if (isRopeBridge) {
    ctx.fillStyle = '#6f4222';
    ctx.strokeStyle = '#291508';
    ctx.lineWidth = 2.5;
    ctx.fillRect(-24, -brHalf, 48, brHalf * 2);
    ctx.strokeRect(-24, -brHalf, 48, brHalf * 2);
    for (let y = -brHalf + 10; y < brHalf - 8; y += 11) {
      ctx.beginPath();
      ctx.moveTo(-24, y);
      ctx.lineTo(24, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#d6b47c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-24, -brHalf);
    ctx.lineTo(-24, brHalf);
    ctx.moveTo(24, -brHalf);
    ctx.lineTo(24, brHalf);
    ctx.stroke();
  } else {
    ctx.fillStyle = pal.arch;
    ctx.strokeStyle = pal.cliffDark;
    ctx.lineWidth = 3.5;
    ctx.fillRect(-34, -brHalf, 68, brHalf * 2);
    ctx.strokeRect(-34, -brHalf, 68, brHalf * 2);
  }
  ctx.restore();
  drawLabel(ctx, isRopeBridge ? 'Halat Asma Köprü' : 'Doğal Taş Kemer Köprü', mid.x, mid.y - 26, '#fde68a');

  // Kanyon duvarına oyulmuş 2 mağara girişi (birbirinden ve köprüden kesinlikle uzak!)
  const c1 = valleyPts[Math.floor(valleyPts.length * 0.25)];
  const c1N = valleyPts[Math.floor(valleyPts.length * 0.25) + 1];
  const a1 = Math.atan2(c1N.y - c1.y, c1N.x - c1.x);
  const cx1 = clamp(c1.x + Math.cos(a1 - Math.PI / 2) * (valleyW * 1.05), 110, w - 110);
  const cy1 = clamp(c1.y + Math.sin(a1 - Math.PI / 2) * (valleyW * 1.05), 125, h - 110);
  drawCaveMouth(ctx, cx1, cy1, 52 * sf, a1, 'Kanyon Mağarası');

  const c2 = valleyPts[Math.floor(valleyPts.length * 0.76)];
  const c2N = valleyPts[Math.min(valleyPts.length - 1, Math.floor(valleyPts.length * 0.76) + 1)];
  const a2 = Math.atan2(c2N.y - c2.y, c2N.x - c2.x);
  const cx2 = clamp(c2.x + Math.cos(a2 + Math.PI / 2) * (valleyW * 1.05), 110, w - 110);
  const cy2 = clamp(c2.y + Math.sin(a2 + Math.PI / 2) * (valleyW * 1.05), 125, h - 110);
  drawCaveMouth(ctx, cx2, cy2, 54 * sf, a2 + Math.PI, 'Haydut Sığınak Mağarası');

  // Kervan Kampı: Mağara ve köprüden uzak, platonun açık ve güvenli bölgesinde!
  const blockedCanyon = [
    { x: mid.x, y: mid.y, r: 120 * sf },
    { x: cx1, y: cy1, r: 115 * sf },
    { x: cx2, y: cy2, r: 115 * sf },
  ];
  const campSpot = findFreeSpot(
    w,
    h,
    95 * sf,
    [{ poly: valleyPts, clearance: valleyW + 46 }],
    blockedCanyon
  );
  const kx = campSpot ? campSpot.x : clamp(w * 0.16, 130, w - 130);
  const ky = campSpot ? campSpot.y : clamp(h * 0.82, 130, h - 130);
  drawWagonTopDown(ctx, kx, ky, canyonAngle + 0.25, sf * 0.92);
  drawCanvasTent(ctx, kx + 58 * sf, ky - 34 * sf, 42 * sf, 28 * sf, -0.4, '#b45309');
  drawCrateOrBarrel(ctx, kx - 36 * sf, ky + 30 * sf, true, 0.9);
  drawTorch(ctx, kx + 20 * sf, ky + 32 * sf, 120 * sf);
  drawLabel(ctx, 'Kervan / Pusu Kampı', kx, ky + 62 * sf, '#fb923c');
  recordChestSpot(kx - 28 * sf, ky + 22 * sf, 'Kervan Hazine Sandığı');
  blockedCanyon.push({ x: kx, y: ky, r: 110 * sf });

  // Plato üzerinde kurak çalılar & siper kayaları (yapılara ve yola çarpmaz!)
  for (let i = 0; i < Math.round(18 * df); i++) {
    const rx = rand(65, w - 65);
    const ry = rand(95, h - 65);
    if (blockedCanyon.some((z) => Math.hypot(rx - z.x, ry - z.y) < z.r + 18)) continue;
    if (distToAnyPolyline(rx, ry, allRoads) < roadHalfW + 24) continue;
    if (i % 3 === 0) drawBushCluster(ctx, rx, ry, rand(12, 20) * sf, 'dry');
    else drawRockCluster(ctx, rx, ry, rand(14, 26) * sf, false);
  }
}

/* ================= 10. ANTİK HARABELER: 3 MİMARİ PLAN, TAPINAK GİRİŞ YOLLARI & ÇAKIŞMASIZ YAPILAR ================= */

function drawRuins(ctx: CanvasRenderingContext2D, w: number, h: number, df: number, sf: number) {
  const biome = pick(['emerald_jungle', 'sandstone_desert', 'cursed_ash'] as const);
  const groundPal: [number, number, number][] =
    biome === 'sandstone_desert'
      ? [
          [116, 92, 58],
          [142, 114, 72],
          [168, 138, 88],
        ]
      : biome === 'cursed_ash'
      ? [
          [26, 24, 34],
          [38, 34, 48],
          [50, 44, 62],
        ]
      : [
          [24, 46, 26],
          [36, 64, 34],
          [50, 82, 42],
        ];
  paintFbmGround(ctx, w, h, groundPal, 0.023);

  const layout = pick(['colonnade_temple', 'circular_amphitheater', 'shattered_citadel'] as const);
  const cx = Math.round(w * rand(0.45, 0.55));
  const cy = Math.round(h * rand(0.46, 0.54));
  const stoneHex =
    biome === 'sandstone_desert' ? '#9c8462' : biome === 'cursed_ash' ? '#3d394a' : '#52535c';
  const runeCol =
    biome === 'cursed_ash' ? '#c084fc' : biome === 'sandstone_desert' ? '#fbbf24' : '#38bdf8';

  const rw = Math.round((layout === 'shattered_citadel' ? 480 : 430) * sf);
  const rh = Math.round((layout === 'shattered_citadel' ? 320 : 285) * sf);
  const outerR = Math.round(205 * sf);
  const templeAvoidR = layout === 'circular_amphitheater' ? outerR + 48 : Math.hypot(rw / 2, rh / 2) + 42;

  // Tapınak girişine dış kenarlardan gelen mantıklı taş yollar (devam haritasında sınırdaki yola bağlanır!)
  const approachPolys: Pt[][] = [];
  const halfW = layout === 'circular_amphitheater' ? outerR : rw / 2;
  const halfH = layout === 'circular_amphitheater' ? outerR : rh / 2;
  const makeApproachFromEdge = (side: 'north' | 'south' | 'east' | 'west', anchorT: number): Pt[] => {
    if (side === 'south') {
      const sx = anchorT * w;
      return sampleCubicBezier(
        { x: sx, y: h + 30 },
        { x: sx, y: h * 0.82 },
        { x: cx, y: cy + halfH + 40 },
        { x: cx, y: cy + halfH - 4 },
        36
      );
    }
    if (side === 'north') {
      const sx = anchorT * w;
      return sampleCubicBezier(
        { x: sx, y: -30 },
        { x: sx, y: h * 0.18 },
        { x: cx, y: cy - halfH - 40 },
        { x: cx, y: cy - halfH + 4 },
        36
      );
    }
    if (side === 'west') {
      const sy = anchorT * h;
      return sampleCubicBezier(
        { x: -30, y: sy },
        { x: w * 0.18, y: sy },
        { x: cx - halfW - 40, y: cy },
        { x: cx - halfW + 4, y: cy },
        36
      );
    }
    const sy = anchorT * h;
    return sampleCubicBezier(
      { x: w + 30, y: sy },
      { x: w * 0.82, y: sy },
      { x: cx + halfW + 40, y: cy },
      { x: cx + halfW - 4, y: cy },
      36
    );
  };

  if (activeEdgeHints) {
    const s = activeEdgeHints.seamSide;
    const opp: 'north' | 'south' | 'east' | 'west' =
      s === 'north' ? 'south' : s === 'south' ? 'north' : s === 'east' ? 'west' : 'east';
    if (activeEdgeHints.roadAnchors.length > 0) {
      approachPolys.push(makeApproachFromEdge(s, activeEdgeHints.roadAnchors[0]));
      approachPolys.push(makeApproachFromEdge(opp, rand(0.38, 0.62)));
    } else {
      const nonSeam = (['north', 'south', 'east', 'west'] as const).filter((e) => e !== s);
      approachPolys.push(makeApproachFromEdge(nonSeam[0], rand(0.38, 0.62)));
      approachPolys.push(makeApproachFromEdge(nonSeam[1], rand(0.38, 0.62)));
    }
  } else {
    approachPolys.push(makeApproachFromEdge('south', clamp(cx / w + rand(-0.08, 0.08), 0.25, 0.75)));
    approachPolys.push(makeApproachFromEdge(Math.random() < 0.5 ? 'west' : 'east', clamp(cy / h + rand(-0.08, 0.08), 0.25, 0.75)));
  }

  const { allRoads, roadHalfW } = drawBranchingRoads(
    ctx,
    w,
    h,
    sf,
    biome === 'sandstone_desert' ? 'sand' : 'cobble',
    { customPolys: approachPolys, drawSignpost: false }
  );

  if (layout === 'circular_amphitheater') {
    ctx.save();
    ctx.fillStyle = stoneHex;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.fill();
    [0.92, 0.76, 0.58].forEach((frac, idx) => {
      ctx.strokeStyle = idx === 0 ? '#27272a' : 'rgba(20,20,24,0.6)';
      ctx.lineWidth = idx === 0 ? 14 : 4;
      ctx.setLineDash(idx === 0 ? [78, 34] : []);
      ctx.beginPath();
      ctx.arc(cx, cy, outerR * frac, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.restore();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI * 2) / 10;
      if (i % 4 === 1) {
        drawBrokenColumn(ctx, cx + Math.cos(a) * outerR * 0.72, cy + Math.sin(a) * outerR * 0.72, 44 * sf, a + 0.5, 10);
      } else {
        drawPillar(ctx, cx + Math.cos(a) * outerR * 0.76, cy + Math.sin(a) * outerR * 0.76, 14 * sf);
      }
    }
    drawLabel(ctx, 'Antik Amfi & Rün Arenası', cx, cy + outerR * 0.45, '#fde68a');
  } else {
    fillStoneFloor(ctx, cx - rw / 2, cy - rh / 2, rw, rh, stoneHex, 30);
    ctx.save();
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 16;
    ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
    ctx.strokeStyle = '#a1a1aa';
    ctx.lineWidth = 6;
    ctx.setLineDash([82, 44]);
    ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
    ctx.setLineDash([]);
    ctx.restore();

    for (let i = 0; i < 6; i++) {
      const px = cx - rw * 0.38 + i * ((rw * 0.76) / 5);
      drawPillar(ctx, px, cy - rh * 0.34, 14 * sf);
      if (i === 2) drawBrokenColumn(ctx, px + 18, cy + rh * 0.3, 46 * sf, 0.4, 10);
      else drawPillar(ctx, px, cy + rh * 0.34, 14 * sf);
    }
    drawLabel(ctx, layout === 'shattered_citadel' ? 'Yıkık Hisar Avlusu' : 'Antik Tapınak Sunağı', cx, cy + 54 * sf, '#fde68a');
  }

  // Merkez Parlayan Rünlü Sunak & Meşaleler
  ctx.save();
  ctx.strokeStyle = runeCol;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(cx, cy, 68 * sf, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 48 * sf, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#3f3f46';
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2.5;
  ctx.fillRect(cx - 40 * sf, cy - 18 * sf, 80 * sf, 36 * sf);
  ctx.strokeRect(cx - 40 * sf, cy - 18 * sf, 80 * sf, 36 * sf);
  ctx.restore();
  drawTorch(ctx, cx - 50 * sf, cy, 94);
  drawTorch(ctx, cx + 50 * sf, cy, 94);
  recordChestSpot(cx, cy - 54 * sf, 'Tapınak Kalıntı Sandığı');

  // İkincil harabe yapılarını tapınak ve yollardan kesinlikle uzak köşelere yerleştir!
  const blockedRuins: { x: number; y: number; r: number }[] = [{ x: cx, y: cy, r: templeAvoidR }];
  const roadAvoid = allRoads.map((poly) => ({ poly, clearance: roadHalfW + 24 }));

  const pCave = findFreeSpot(w, h, 88 * sf, roadAvoid, blockedRuins);
  if (pCave) {
    drawCaveMouth(ctx, pCave.x, pCave.y, 50 * sf, rand(-0.35, 0.35), 'Yeraltı Mahzen Girişi');
    blockedRuins.push({ x: pCave.x, y: pCave.y, r: 96 * sf });
  }
  const pTower = findFreeSpot(w, h, 92 * sf, roadAvoid, blockedRuins);
  if (pTower) {
    drawRuinedStoneTower(ctx, pTower.x, pTower.y, 66 * sf, 'Yıkık Gözetleme Kulesi');
    blockedRuins.push({ x: pTower.x, y: pTower.y, r: 102 * sf });
  }
  const pCamp = findFreeSpot(w, h, 86 * sf, roadAvoid, blockedRuins);
  if (pCamp) {
    drawCanvasTent(ctx, pCamp.x - 24, pCamp.y - 16, 42 * sf, 26 * sf, 0.35, '#1d4ed8');
    drawCanvasTent(ctx, pCamp.x + 30, pCamp.y + 16, 40 * sf, 26 * sf, -0.45, '#b45309');
    drawTorch(ctx, pCamp.x, pCamp.y + 22, 100);
    drawLabel(ctx, 'Kaşif Kampı', pCamp.x, pCamp.y + 50 * sf, '#93c5fd');
    blockedRuins.push({ x: pCamp.x, y: pCamp.y, r: 96 * sf });
  }

  // Çevrede ağaçlar, çalılar & kayalar (çakışmasız!)
  const treePal = biome === 'cursed_ash' ? 'cypress' : 'dark';
  for (let i = 0; i < Math.round(22 * df); i++) {
    const x = rand(55, w - 55);
    const y = rand(95, h - 55);
    if (blockedRuins.some((z) => Math.hypot(x - z.x, y - z.y) < z.r + 18)) continue;
    if (distToAnyPolyline(x, y, allRoads) < roadHalfW + 22) continue;
    if (i % 4 === 0) drawRockCluster(ctx, x, y, rand(14, 24) * sf, biome === 'emerald_jungle');
    else if (i % 4 === 1) drawBushCluster(ctx, x, y, rand(13, 22) * sf, biome === 'sandstone_desert' ? 'dry' : 'green');
    else if (biome !== 'sandstone_desert') drawTreeTopDown(ctx, x, y, rand(22, 36) * sf, treePal);
    else drawBrokenColumn(ctx, x, y, rand(34, 48) * sf, rand(0, Math.PI), 9);
  }
}

/* ================= 11. DAĞ GEÇİDİ & BUZUL KAMPI: MANTIKLI DAĞ YOLU & ÇAKIŞMASIZ YAPILAR ================= */

function drawMountain(ctx: CanvasRenderingContext2D, w: number, h: number, df: number, sf: number) {
  const mode = pick(['alpine_snow', 'glacier_twilight', 'rocky_highland'] as const);
  const groundPal: [number, number, number][] =
    mode === 'glacier_twilight'
      ? [
          [116, 144, 178],
          [150, 178, 210],
          [186, 212, 238],
        ]
      : mode === 'rocky_highland'
      ? [
          [94, 102, 114],
          [128, 138, 152],
          [176, 186, 198],
        ]
      : [
          [164, 180, 198],
          [198, 212, 228],
          [228, 238, 248],
        ];
  paintFbmGround(ctx, w, h, groundPal, 0.022);

  // Rüzgarla savrulmuş kar tepeleri
  ctx.save();
  for (let i = 0; i < 10; i++) {
    const sx = rand(80, w - 80);
    const sy = rand(90, h - 80);
    const g = ctx.createRadialGradient(sx, sy, 8, sx, sy, rand(90, 170));
    g.addColorStop(0, 'rgba(255,255,255,0.26)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(sx, sy, rand(105, 195), rand(36, 68), rand(-0.4, 0.4), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 1 ana dağ geçidi yolu + en fazla 1 Y-ayrımı
  const { allRoads, roadHalfW } = drawBranchingRoads(ctx, w, h, sf, 'snow', {
    drawSignpost: true,
  });

  const roadAvoid = allRoads.map((poly) => ({ poly, clearance: roadHalfW + 24 }));
  const blockedMtn: { x: number; y: number; r: number }[] = [];

  // 1. Donmuş Buzul Gölü (yoldan ve diğer yapılardan tamamen uzak!)
  const lakePt = findFreeSpot(w, h, 128 * sf, roadAvoid, blockedMtn);
  if (lakePt) {
    const fg = ctx.createRadialGradient(lakePt.x, lakePt.y, 10, lakePt.x, lakePt.y, 120 * sf);
    fg.addColorStop(0, '#e0f2fe');
    fg.addColorStop(0.55, '#38bdf8');
    fg.addColorStop(1, '#0369a1');
    ctx.save();
    ctx.fillStyle = fg;
    ctx.strokeStyle = '#f0f9ff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(lakePt.x, lakePt.y, 114 * sf, 72 * sf, rand(-0.3, 0.3), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.72)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(lakePt.x - 54 * sf, lakePt.y - 14);
    ctx.lineTo(lakePt.x + 6, lakePt.y + 8);
    ctx.lineTo(lakePt.x + 64 * sf, lakePt.y - 18);
    ctx.moveTo(lakePt.x + 6, lakePt.y + 8);
    ctx.lineTo(lakePt.x - 20 * sf, lakePt.y + 42 * sf);
    ctx.stroke();
    ctx.restore();
    drawLabel(ctx, 'Donmuş Buzul Gölü', lakePt.x, lakePt.y + 84 * sf, '#e0f2fe');
    blockedMtn.push({ x: lakePt.x, y: lakePt.y, r: 132 * sf });
  }

  // 2. Buzul Mağarası (sandığı içeri girince görünür)
  const cavePt = findFreeSpot(w, h, 95 * sf, roadAvoid, blockedMtn);
  if (cavePt) {
    drawCaveMouth(ctx, cavePt.x, cavePt.y, 56 * sf, rand(-0.35, 0.35), 'Buzul Mağarası');
    blockedMtn.push({ x: cavePt.x, y: cavePt.y, r: 108 * sf });
  }

  // 3. Dağ Karakolu VEYA Buzul Sefer Kampı
  const campPt = findFreeSpot(w, h, 115 * sf, roadAvoid, blockedMtn);
  if (campPt) {
    if (Math.random() < 0.5) {
      drawWoodenCabin(ctx, campPt.x - 72 * sf, campPt.y - 52 * sf, 144 * sf, 104 * sf, 'Dağ Karakolu');
      drawTorch(ctx, campPt.x, campPt.y + 68 * sf, 120 * sf);
    } else {
      drawWagonTopDown(ctx, campPt.x, campPt.y, rand(-0.4, 0.4), sf * 0.9);
      drawCanvasTent(ctx, campPt.x - 60 * sf, campPt.y - 36 * sf, 44 * sf, 28 * sf, 0.3, '#0284c7');
      drawCanvasTent(ctx, campPt.x + 60 * sf, campPt.y + 32 * sf, 42 * sf, 26 * sf, -0.4, '#ea580c');
      drawTorch(ctx, campPt.x + 10, campPt.y + 48 * sf, 125 * sf);
      drawLabel(ctx, 'Buzul Sefer Kampı', campPt.x, campPt.y + 78 * sf, '#fde68a');
      recordChestSpot(campPt.x + 44 * sf, campPt.y - 14 * sf, 'Sefer Sandığı');
    }
    blockedMtn.push({ x: campPt.x, y: campPt.y, r: 122 * sf });
  }

  // Karlı kayalıklar, karlı çalılar & koyu alp çamları (çakışmasız!)
  for (let i = 0; i < Math.round(26 * df); i++) {
    const x = rand(55, w - 55);
    const y = rand(95, h - 55);
    if (distToAnyPolyline(x, y, allRoads) < roadHalfW + 24) continue;
    if (blockedMtn.some((z) => Math.hypot(x - z.x, y - z.y) < z.r + 18)) continue;
    if (i % 3 === 0) drawRockCluster(ctx, x, y, rand(15, 28) * sf, false);
    else if (i % 3 === 1) drawBushCluster(ctx, x, y, rand(13, 20) * sf, 'snow');
    else drawTreeTopDown(ctx, x, y, rand(22, 34) * sf, 'cypress');
  }
}

/* ================= 12. SAHİL KOYU: KIYIYA PARALEL TEK SAHİL PATİKASI & ÇAKIŞMASIZ YAPILAR ================= */

function drawCoast(ctx: CanvasRenderingContext2D, w: number, h: number, df: number, sf: number) {
  const seaPalette = pick([
    [
      [7, 56, 94],
      [14, 96, 142],
      [24, 138, 180],
    ] as [number, number, number][],
    [
      [10, 44, 72],
      [16, 74, 110],
      [24, 108, 144],
    ] as [number, number, number][],
  ]);
  paintFbmGround(ctx, w, h, seaPalette, 0.018);

  const landAtBottom = Math.random() < 0.45;
  const shoreYBase = landAtBottom ? rand(h * 0.38, h * 0.46) : rand(h * 0.54, h * 0.62);
  const shorePts = sampleCubicBezier(
    { x: -20, y: shoreYBase + rand(-35, 35) },
    { x: w * 0.34, y: shoreYBase + rand(-55, 55) },
    { x: w * 0.66, y: shoreYBase + rand(-55, 55) },
    { x: w + 20, y: shoreYBase + rand(-35, 35) },
    64
  );

  ctx.save();
  const seaSign = landAtBottom ? -1 : 1;
  [36, 18].forEach((offset, idx) => {
    ctx.strokeStyle = idx === 0 ? 'rgba(186, 230, 253, 0.24)' : 'rgba(224, 242, 254, 0.44)';
    ctx.lineWidth = idx === 0 ? 6 : 4;
    ctx.beginPath();
    shorePts.forEach((pt, i) => {
      const wy = pt.y + seaSign * (offset + Math.sin(i * 0.6) * 5);
      if (i === 0) ctx.moveTo(pt.x, wy);
      else ctx.lineTo(pt.x, wy);
    });
    ctx.stroke();
  });

  // Kumlu kumsal poligonu
  ctx.beginPath();
  if (landAtBottom) {
    ctx.moveTo(-20, h + 20);
    ctx.lineTo(w + 20, h + 20);
  } else {
    ctx.moveTo(-20, -20);
    ctx.lineTo(w + 20, -20);
  }
  ctx.lineTo(w + 20, shorePts[shorePts.length - 1].y);
  for (let i = shorePts.length - 1; i >= 0; i--) {
    ctx.lineTo(shorePts[i].x, shorePts[i].y);
  }
  ctx.closePath();
  ctx.fillStyle = '#c8a972';
  ctx.fill();
  ctx.strokeStyle = 'rgba(240, 249, 255, 0.78)';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Çimenli falez şeridi
  const bluffY = landAtBottom ? h * 0.73 : h * 0.29;
  ctx.beginPath();
  if (landAtBottom) {
    ctx.moveTo(-20, h + 20);
    ctx.lineTo(w + 20, h + 20);
    ctx.lineTo(w + 20, bluffY);
    ctx.quadraticCurveTo(w * 0.5, bluffY - 40, -20, bluffY + 14);
  } else {
    ctx.moveTo(-20, -20);
    ctx.lineTo(w + 20, -20);
    ctx.lineTo(w + 20, bluffY);
    ctx.quadraticCurveTo(w * 0.5, bluffY + 40, -20, bluffY - 14);
  }
  ctx.closePath();
  ctx.fillStyle = '#335229';
  ctx.fill();
  ctx.strokeStyle = '#57534e';
  ctx.lineWidth = 13;
  ctx.stroke();
  ctx.restore();

  // Kıyıya paralel, denize ve falez içine TAŞMAYAN tek temiz kumsal patikası!
  const trailPts = shorePts.map((pt) => ({
    x: pt.x,
    y: pt.y - seaSign * 78,
  }));
  const { allRoads, roadHalfW } = drawBranchingRoads(ctx, w, h, sf, 'sand', {
    customPolys: [trailPts],
    drawSignpost: false,
  });

  // Ahşap İskele (tam ortada denize uzanır)
  const pierIdx = Math.floor(shorePts.length * rand(0.42, 0.58));
  const pierAnchor = shorePts[pierIdx];
  const pierLen = 180 * sf;
  const pierTopY = landAtBottom ? pierAnchor.y - pierLen + 20 : pierAnchor.y - 20;
  fillWoodFloor(ctx, pierAnchor.x - 28, pierTopY, 56, pierLen, '#6f4222', 12);
  ctx.strokeStyle = '#291508';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(pierAnchor.x - 28, pierTopY, 56, pierLen);
  drawCrateOrBarrel(ctx, pierAnchor.x - 10, pierAnchor.y + seaSign * 30, true, 0.82);
  drawCrateOrBarrel(ctx, pierAnchor.x + 12, pierAnchor.y + seaSign * 56, false, 0.78);
  const boatX = pierAnchor.x + 56;
  const boatY = pierAnchor.y + seaSign * (pierLen * 0.62);
  ctx.save();
  ctx.translate(boatX, boatY);
  ctx.rotate(0.28);
  ctx.fillStyle = '#784421';
  ctx.strokeStyle = '#241105';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 15 * sf, 32 * sf, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  drawLabel(ctx, 'Ahşap İskele', pierAnchor.x, pierAnchor.y + seaSign * (pierLen - 14), '#fde68a');

  // Falez İçi Kaçakçı Mağarası (bir tarafta), Fener / Korsan Kampı (karşı tarafta), Enkaz (kıyı ucunda) — ASLA çakışmaz!
  const caveLeft = Math.random() < 0.5;
  const caveX = caveLeft ? w * 0.2 : w * 0.8;
  const caveY = landAtBottom ? h * 0.79 : h * 0.21;
  drawCaveMouth(ctx, caveX, caveY, 56 * sf, landAtBottom ? Math.PI : 0, 'Kaçakçı Mağarası');

  const wreckX = caveLeft ? w * 0.82 : w * 0.18;
  const wreckShore = shorePts[Math.floor((wreckX / w) * (shorePts.length - 1))];
  const wy = wreckShore ? wreckShore.y + seaSign * 14 : shoreYBase;
  ctx.save();
  ctx.translate(wreckX, wy);
  ctx.rotate(caveLeft ? 0.3 : -0.3);
  ctx.fillStyle = '#5c3317';
  ctx.strokeStyle = '#1f1007';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 88 * sf, 36 * sf, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  for (let kx = -58 * sf; kx <= 58 * sf; kx += 22 * sf) {
    ctx.beginPath();
    ctx.moveTo(kx, -30 * sf);
    ctx.lineTo(kx, 30 * sf);
    ctx.stroke();
  }
  ctx.restore();
  drawLabel(ctx, 'Gemi Enkazı', wreckX, wy + seaSign * 50 * sf, '#fb923c');
  recordChestSpot(wreckX + 12, wy, 'Enkaz Hazine Sandığı');

  const towerX = caveLeft ? w * 0.76 : w * 0.24;
  const towerY = landAtBottom ? h * 0.84 : h * 0.16;
  if (Math.random() < 0.5) {
    drawRuinedStoneTower(ctx, towerX, towerY, 58 * sf, 'Eski Deniz Feneri');
  } else {
    drawCanvasTent(ctx, towerX - 30, towerY, 42 * sf, 26 * sf, 0.3, '#991b1b');
    drawCanvasTent(ctx, towerX + 32, towerY + 12, 40 * sf, 25 * sf, -0.4, '#1e3a8a');
    drawTorch(ctx, towerX, towerY + (landAtBottom ? -32 : 32), 110);
    drawLabel(ctx, 'Korsan Sahil Kampı', towerX, towerY + (landAtBottom ? -54 : 54), '#fbbf24');
  }

  // Sahil kayaları, çalılar & ağaçlar (sadece kara tarafında, yola ve yapılara çarpmaz!)
  for (let i = 0; i < Math.round(16 * df); i++) {
    const rx = rand(65, w - 65);
    const ry = landAtBottom ? rand(bluffY + 26, h - 48) : rand(85, bluffY - 26);
    if (distToAnyPolyline(rx, ry, allRoads) < roadHalfW + 20) continue;
    if (Math.hypot(rx - caveX, ry - caveY) < 110) continue;
    if (Math.hypot(rx - towerX, ry - towerY) < 110) continue;
    if (Math.hypot(rx - wreckX, ry - wy) < 120) continue;
    if (i % 3 === 0) drawRockCluster(ctx, rx, ry, rand(14, 22) * sf, false);
    else if (i % 3 === 1) drawBushCluster(ctx, rx, ry, rand(12, 18) * sf, 'green');
    else drawTreeTopDown(ctx, rx, ry, rand(20, 32) * sf, 'summer');
  }
}
