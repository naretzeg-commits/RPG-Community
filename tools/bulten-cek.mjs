// Kullanım: node tools/bulten-cek.mjs  →  Web RSS + YouTube Atom akışlarından data/bulten.json üretir.
import { readFileSync, writeFileSync } from 'node:fs';

const kaynaklar = JSON.parse(readFileSync('data/bulten-kaynaklar.json', 'utf8'));
const manuelEtkinlikler = JSON.parse(readFileSync('data/bulten-etkinlikler.json', 'utf8'));

const ENTITIES = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'", '&nbsp;': ' ',
  '&#8217;': '’', '&#8216;': '‘', '&#8220;': '“', '&#8221;': '”', '&#8211;': '–', '&#8212;': '—', '&#8230;': '…',
};

function temizle(ham, maxLen = 200) {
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

function tarihIso(raw) {
  const ts = Date.parse(String(raw || '').trim());
  return Number.isFinite(ts) ? new Date(ts).toISOString() : '';
}

function tagAl(blok, tag) {
  const m = blok.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return m ? m[1] : '';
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
  for (const b of bloklar.slice(0, kaynak.limit || 8)) {
    const baslik = temizle(tagAl(b, 'title'), 140);
    const url = guvenliUrl(temizle(tagAl(b, 'link'), 500));
    if (!baslik || !url) continue;
    const ozet = temizle(tagAl(b, 'description'), 190);
    const tarih = tarihIso(tagAl(b, 'pubDate') || tagAl(b, 'dc:date'));
    items.push({
      id: `${kaynak.id}-${items.length + 1}`,
      baslik,
      ozet,
      url,
      tarih,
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
  for (const b of bloklar.slice(0, kanal.limit || 6)) {
    const vid = temizle(tagAl(b, 'yt:videoId'), 32);
    const baslik = temizle(tagAl(b, 'title'), 140);
    const tarih = tarihIso(tagAl(b, 'published') || tagAl(b, 'updated'));
    if (!vid || !/^[a-zA-Z0-9_-]{8,16}$/.test(vid) || !baslik) continue;
    items.push({
      id: vid,
      baslik,
      kanal: kanal.ad,
      kanalId: kanal.id,
      kanalUrl: kanal.url,
      url: `https://www.youtube.com/watch?v=${vid}`,
      kapak: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
      tarih,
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
    console.log(`YT  OK: ${y.ad} (${okunan.length} video)`);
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
console.log(`\ndata/bulten.json yazıldı: ${cikti.etkinlikler.length} etkinlik, ${haberler.length} haber, ${videolar.length} video.`);
