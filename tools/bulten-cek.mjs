// Kullanım: node tools/bulten-cek.mjs  →  Web RSS + YouTube Atom akışlarından haftalık data/bulten.json üretir.
import { readFileSync, writeFileSync } from 'node:fs';

const kaynaklar = JSON.parse(readFileSync('data/bulten-kaynaklar.json', 'utf8'));
const manuelEtkinlikler = JSON.parse(readFileSync('data/bulten-etkinlikler.json', 'utf8'));

const SIMDI = Date.now();
const GUN_MS = 24 * 60 * 60 * 1000;
const VIDEO_MAX_GUN = 14;   // Yalnızca son 2 haftanın bağımsız Türkçe FRP videoları
const FRP_VIDEO_RE = /(?:frp|d&d|dnd|dungeons|pathfinder|cthulhu|vampire|vtm|daggerheart|ttrpg|müryo|masaüstü|rol yapma|zindan|one[\s-]?shot|kampanya|dungeon master|dm|warhammer|cyberpunk red|world of darkness)/i;
const HABER_MAX_GUN = 14;   // Yalnızca son 2 haftanın haberleri

const ENTITIES = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'", '&nbsp;': ' ',
  '&#8217;': '’', '&#8216;': '‘', '&#8220;': '“', '&#8221;': '”', '&#8211;': '–', '&#8212;': '—', '&#8230;': '…',
};

function temizle(ham, maxLen = 220) {
  let s = String(ham || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => {
      const code = Number(n);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => {
      const code = parseInt(h, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp|#8217|#8216|#8220|#8221|#8211|#8212|#8230);/g, (m) => ENTITIES[m] ?? m)
    .replace(/\s+/g, ' ')
    .trim();
  if (s.length > maxLen) s = s.slice(0, maxLen - 1).trimEnd() + '…';
  return s;
}

function guvenliUrl(u) {
  try {
    const x = new URL(String(u || '').trim());
    return x.protocol === 'https:' || x.protocol === 'http:' ? x.href : null;
  } catch {
    return null;
  }
}

function tarihMs(raw) {
  const ts = Date.parse(String(raw || '').trim());
  return Number.isFinite(ts) ? ts : 0;
}

function tagAl(blok, tag) {
  const m = blok.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return m ? m[1] : '';
}

function gorselBul(blok) {
  const adaylar = [
    blok.match(/<media:content[^>]*\burl=["']([^"']+)["']/i)?.[1],
    blok.match(/<media:thumbnail[^>]*\burl=["']([^"']+)["']/i)?.[1],
    blok.match(/<enclosure[^>]*\btype=["']image\/[^"']*["'][^>]*\burl=["']([^"']+)["']/i)?.[1],
    blok.match(/<img[^>]*\bsrc=["'](https:\/\/[^"']+)["']/i)?.[1],
  ];
  for (const a of adaylar) {
    const u = guvenliUrl(a);
    if (u && !/gravatar|emoji|1x1|pixel/i.test(u)) return u;
  }
  return '';
}

async function xmlCek(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'RPGCommunityBultenBot/1.0 (+https://rpgcommunity.live/bulten/)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

function rssOku(xml, kaynak) {
  const items = [];
  const bloklar = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const b of bloklar) {
    if (items.length >= (kaynak.limit || 8)) break;
    const baslik = temizle(tagAl(b, 'title'), 140);
    const url = guvenliUrl(temizle(tagAl(b, 'link'), 500));
    if (!baslik || !url) continue;
    const ts = tarihMs(tagAl(b, 'pubDate') || tagAl(b, 'dc:date'));
    // Onaylı dernek (FABİSAD) dışındaki haberlerde 14 günden eskileri alma
    if (!kaynak.izinli && ts && (SIMDI - ts) > HABER_MAX_GUN * GUN_MS) continue;
    if (kaynak.izinli && items.length >= 3) break;
    const ozet = temizle(tagAl(b, 'description'), 210);
    const gorsel = gorselBul(b);
    items.push({
      id: `${kaynak.id}-${items.length + 1}`,
      baslik,
      ozet,
      url,
      gorsel,
      tarih: ts ? new Date(ts).toISOString() : '',
      kaynak: kaynak.ad,
      kaynakId: kaynak.id,
      kaynakUrl: kaynak.site,
      tur: kaynak.tur || 'Haber',
      sehir: kaynak.sehir || 'Ulusal',
      izinli: Boolean(kaynak.izinli),
    });
  }
  return items;
}

function youtubeOku(xml, kanal) {
  const items = [];
  const bloklar = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  for (const b of bloklar) {
    if (items.length >= (kanal.limit || 6)) break;
    const vid = temizle(tagAl(b, 'yt:videoId'), 32);
    const baslik = temizle(tagAl(b, 'title'), 140);
    const ts = tarihMs(tagAl(b, 'published') || tagAl(b, 'updated'));
    if (!vid || !/^[a-zA-Z0-9_-]{8,16}$/.test(vid) || !baslik || !ts) continue;
    // Kesin haftalık filtre: 14 günden eski videoları ASLA ekleme
    if ((SIMDI - ts) > VIDEO_MAX_GUN * GUN_MS) continue;
    // Karma kanallarda yalnızca gerçek FRP/TTRPG başlıklarını al
    if (kanal.frpFiltre && !FRP_VIDEO_RE.test(baslik)) continue;
    items.push({
      id: vid,
      baslik,
      kanal: kanal.ad,
      kanalId: kanal.id,
      kanalUrl: kanal.url,
      kategori: kanal.kategori || 'oturum',
      url: `https://www.youtube.com/watch?v=${vid}`,
      kapak: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
      tarih: new Date(ts).toISOString(),
    });
  }
  return items;
}

const haberler = [];
for (const k of kaynaklar.web || []) {
  try {
    const xml = await xmlCek(k.rss);
    const okunan = rssOku(xml, k);
    haberler.push(...okunan);
    console.log(`WEB OK: ${k.ad} (${okunan.length} kayıt)`);
  } catch (err) {
    console.warn(`WEB ATLANDI: ${k.ad} -> ${err.message}`);
  }
}

const videolar = [];
for (const y of kaynaklar.youtube || []) {
  try {
    const xml = await xmlCek(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(y.channelId)}`);
    const okunan = youtubeOku(xml, y);
    videolar.push(...okunan);
    console.log(`YT  OK: ${y.ad} (${okunan.length} güncel video)`);
  } catch (err) {
    console.warn(`YT  ATLANDI: ${y.ad} -> ${err.message}`);
  }
}

haberler.sort((a, b) => (b.tarih || '').localeCompare(a.tarih || ''));
videolar.sort((a, b) => (b.tarih || '').localeCompare(a.tarih || ''));

const cikti = {
  guncelleme: new Date().toISOString(),
  etkinlikler: Array.isArray(manuelEtkinlikler) ? manuelEtkinlikler : [],
  haberler,
  videolar,
  kaynakSayisi: {
    web: (kaynaklar.web || []).length,
    youtube: (kaynaklar.youtube || []).length,
  },
};

writeFileSync('data/bulten.json', JSON.stringify(cikti, null, 2) + '\n', 'utf8');
console.log(`\ndata/bulten.json yazıldı: ${cikti.etkinlikler.length} etkinlik, ${haberler.length} haber, ${videolar.length} haftalık video.`);
