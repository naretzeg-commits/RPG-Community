// Kullanım: node tools/bulten-cek.mjs  →  Web RSS + YouTube Atom akışlarından kesin tarih filtreli data/bulten.json üretir.
import { readFileSync, writeFileSync } from 'node:fs';

const kaynaklar = JSON.parse(readFileSync('data/bulten-kaynaklar.json', 'utf8'));

const SIMDI = Date.now();
const GUN_MS = 24 * 60 * 60 * 1000;
const HABER_MAX_GUN = 14;   // HİÇBİR KAYNAKTA İSTİSNA YOK: 14 günden eski haber asla alınmaz
const VIDEO_MAX_GUN = 14;   // HİÇBİR KANALDA İSTİSNA YOK: 14 günden eski video asla alınmaz

const FRP_VIDEO_RE = /(?:frp|d&d|dnd|dungeons|pathfinder|cthulhu|vampire|vtm|daggerheart|ttrpg|müryo|masaüstü|rol yapma|zindan|one[\s-]?shot|kampanya|dungeon master|dm |warhammer|cyberpunk red|world of darkness|kutu oyun|board ?game)/i;
const YASAKLI_VIDEO_RE = /(?:bypass|google lock|android|samsung|xiaomi|redmi|tecno|infinix|vivo|oppo|mipo|factory reset|tmt pro|unlock tool|fivem|gta\s*rp|minecraft|roblox|baldur'?s\s*gate\s*3|bg3|dark alliance|skyrim|elden ring|metin2|knight online|valorant|league of legends|pubg|fortnite|cs2|fc\s*25|fc\s*26)/i;

// Genel haber portalları için konu filtresi: magazin, arkeoloji, battle royale vb. bültene giremez
const HABER_KONU_RE = /(?:rpg|frp|d&d|dnd|dungeons|pathfinder|ttrpg|kutu oyun|masaüstü|rol yapma|fantastik|bilimkurgu|bilim kurgu|mitoloji|ejderha|zindan|büyü|tolkien|orta dünya|yüzüklerin efendisi|harry potter|game of thrones|house of the dragon|star wars|warhammer|cthulhu|lovecraft|vampir|baldur|witcher|elder scrolls|skyrim|fallout|cyberpunk|elden ring|dark souls|divinity|diablo|warcraft|dragon age|mass effect|persona|final fantasy|disco elysium|indie|bağımsız oyun|çizgi roman|manga|anime|kitap|roman|öykü|edebiyat|dune|arcane|stranger things|lotr|evren)/i;
const HABER_YASAK_RE = /(?:antik kent|arkeoloji|kazı|hristiyanlık|mobilya|oyunculuğu bırak|fortnite|battle royale|pubg|valorant|counter-strike|cs2|fifa|fc\s*2[567]|nba\s*2k|gta\s*6|grand theft auto|magazin|boşanma|evlendi|sevgili|trafik|deprem|enflasyon|dolar|borsa)/i;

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

function gecerliTarihMs(raw, maxGun) {
  const ts = Date.parse(String(raw || '').trim());
  if (!Number.isFinite(ts) || ts <= 0) return 0;
  // Gelecek tarihli bozuk kayıtları (>2 gün ileride) ve maxGun'dan eski kayıtları kesin reddet
  if (ts > SIMDI + 2 * GUN_MS) return 0;
  if ((SIMDI - ts) > maxGun * GUN_MS) return 0;
  return ts;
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
    if (items.length >= (kaynak.limit || 5)) break;
    const baslik = temizle(tagAl(b, 'title'), 140);
    const url = guvenliUrl(temizle(tagAl(b, 'link'), 500));
    if (!baslik || !url) continue;
    // KESİN TARİH KURALI: Tarihi olmayan veya 14 günden eski HİÇBİR haber alınmaz (sıfır istisna)
    const ts = gecerliTarihMs(tagAl(b, 'pubDate') || tagAl(b, 'dc:date'), HABER_MAX_GUN);
    if (!ts) continue;
    const ozet = temizle(tagAl(b, 'description'), 210);
    const tamMetin = `${baslik} ${ozet}`;
    if (HABER_YASAK_RE.test(tamMetin)) continue;
    if (kaynak.konuFiltre && !HABER_KONU_RE.test(tamMetin)) continue;
    const gorsel = gorselBul(b);
    items.push({
      id: `${kaynak.id}-${items.length + 1}`,
      baslik,
      ozet,
      url,
      gorsel,
      tarih: new Date(ts).toISOString(),
      kaynak: kaynak.ad,
      kaynakId: kaynak.id,
      kaynakUrl: kaynak.site,
      tur: kaynak.tur || 'Haber',
      sehir: kaynak.sehir || 'Ulusal',
    });
  }
  return items;
}

function youtubeOku(xml, kanal) {
  const items = [];
  const bloklar = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  for (const b of bloklar) {
    if (items.length >= (kanal.limit || 1)) break;
    const vid = temizle(tagAl(b, 'yt:videoId'), 32);
    const baslik = temizle(tagAl(b, 'title'), 140);
    const ts = gecerliTarihMs(tagAl(b, 'published') || tagAl(b, 'updated'), VIDEO_MAX_GUN);
    if (!vid || !/^[a-zA-Z0-9_-]{8,16}$/.test(vid) || !baslik || !ts) continue;
    if (YASAKLI_VIDEO_RE.test(baslik)) continue;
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
const gorulenUrl = new Set();
for (const k of kaynaklar.web || []) {
  try {
    const xml = await xmlCek(k.rss);
    const okunan = rssOku(xml, k).filter((h) => {
      if (gorulenUrl.has(h.url)) return false;
      gorulenUrl.add(h.url);
      return true;
    });
    haberler.push(...okunan);
    console.log(`WEB OK: ${k.ad} (${okunan.length} güncel haber)`);
  } catch (err) {
    console.warn(`WEB ATLANDI: ${k.ad} -> ${err.message}`);
  }
}

async function ogGorselBul(url) {
  if (!url || !/^https?:\/\//i.test(url)) return '';
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 6000);
  try {
    const r = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RPGCommunityBulten/1.0)', Accept: 'text/html' },
    });
    if (!r.ok) return '';
    const html = (await r.text()).slice(0, 60000);
    const aday =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["'](https?:\/\/[^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["'](https?:\/\/[^"']+)["'][^>]+property=["']og:image["']/i)?.[1] ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["'](https?:\/\/[^"']+)["']/i)?.[1] ||
      '';
    return aday.replace(/^http:\/\//i, 'https://').replace(/&amp;/g, '&').trim();
  } catch {
    return '';
  } finally {
    clearTimeout(t);
  }
}

const gorselsizler = haberler.filter((h) => !h.gorsel && h.url);
if (gorselsizler.length) {
  let bulunan = 0;
  await Promise.all(
    gorselsizler.map(async (h) => {
      const g = await ogGorselBul(h.url);
      if (g) {
        h.gorsel = g;
        bulunan++;
      }
    })
  );
  console.log(`OG görsel tamamlandı: ${bulunan}/${gorselsizler.length}`);
}

const videolar = [];
const gorulenVid = new Set();
for (const y of kaynaklar.youtube || []) {
  try {
    const xml = await xmlCek(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(y.channelId)}`);
    const okunan = youtubeOku(xml, y).filter((v) => {
      if (gorulenVid.has(v.id)) return false;
      gorulenVid.add(v.id);
      return true;
    });
    videolar.push(...okunan);
    if (okunan.length) console.log(`YT  OK: ${y.ad} (${okunan.length} güncel video)`);
  } catch (err) {
    console.warn(`YT  ATLANDI: ${y.ad} -> ${err.message}`);
  }
}

haberler.sort((a, b) => (b.tarih || '').localeCompare(a.tarih || ''));
videolar.sort((a, b) => (b.tarih || '').localeCompare(a.tarih || ''));

const enEskiHaberGun = haberler.length ? Math.floor((SIMDI - Date.parse(haberler[haberler.length - 1].tarih)) / GUN_MS) : 0;
const enEskiVideoGun = videolar.length ? Math.floor((SIMDI - Date.parse(videolar[videolar.length - 1].tarih)) / GUN_MS) : 0;

const cikti = {
  guncelleme: new Date().toISOString(),
  haberler,
  videolar,
  kaynakSayisi: {
    web: (kaynaklar.web || []).length,
    youtube: (kaynaklar.youtube || []).length,
  },
};

writeFileSync('data/bulten.json', JSON.stringify(cikti, null, 2) + '\n', 'utf8');
console.log(`\ndata/bulten.json yazıldı: ${haberler.length} haber (en eski: ${enEskiHaberGun} gün), ${videolar.length} video (en eski: ${enEskiVideoGun} gün).`);
