// Kullanım: node tools/bulten-kanal-kesfet.mjs
// YouTube'da son 14 günde gerçek Türkçe masaüstü FRP / D&D / kutu oyunu videosu atan
// yeni bağımsız kanalları otomatik bulur ve data/bulten-kaynaklar.json dosyasına ekler.
import { readFileSync, writeFileSync } from 'node:fs';

const KAYNAK_YOL = 'data/bulten-kaynaklar.json';
const cfg = JSON.parse(readFileSync(KAYNAK_YOL, 'utf8'));
const mevcutIds = new Set((cfg.youtube || []).map((y) => y.channelId));

const ENGELLI_KANALLAR = new Set([
  'UC6q0eGHt5euC8aYLDjhaHpA', // Can Sungur (büyük/ana akım)
  'UCY5YwQRqKqjFoaMhtzsBmdg', // FRPNET Video (sinema ağırlıklı)
  'UC4Sa5v34MFR8bGopKCQQ54A', // Kayıp Rıhtım YT
  'UCzJLgvBdLyPvF0CYXxxWxsQ', // FABİSAD YT
]);

const SORGULAR = [
  'Türkçe FRP',
  'D&D 5e Türkçe',
  'DnD Türkçe bölüm',
  'Call of Cthulhu Türkçe FRP',
  'Vampire the Masquerade Türkçe FRP',
  'Daggerheart Türkçe',
  'Pathfinder 2e Türkçe',
  'Masaüstü FRP',
  'FRP one shot Türkçe',
  'Warhammer FRP Türkçe',
  'OSR D&D Türkçe',
  'kutu oyunu inceleme Türkçe',
];

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'Accept-Language': 'tr-TR,tr;q=0.9',
  Cookie: 'SOCS=CAESEwgDEgk0ODE3Nzk3MjQaAmVuIAEaBgiA_LyaBg',
};

const SIMDI = Date.now();
const MAX_MS = 14 * 24 * 60 * 60 * 1000;

const FRP_RE = /(?:frp|d&amp;d|d&d|dnd|dungeons|pathfinder|cthulhu|vampire|vtm|daggerheart|ttrpg|müryo|masaüstü|rol yapma|zindan|one[\s-]?shot|kampanya|dungeon master|dm rehber|warhammer 40k|warhammer frp|cyberpunk red|world of darkness|kutu oyun|board ?game)/i;
const YASAK_RE = /(?:bypass|google lock|android|samsung|xiaomi|redmi|tecno|infinix|vivo|oppo|mipo|factory reset|tmt pro|unlock tool|fivem|gta\s*rp|minecraft|roblox|baldur'?s\s*gate\s*3|bg3|dark alliance|skyrim|elden ring|metin2|knight online|valorant|league of legends|pubg|fortnite|cs2|fc\s*25|fc\s*26|dawn of war|space marine 2|total war|darktide|vermintide|cutscenes|gameplay|walkthrough)/i;
const TR_RE = /[çğıöşüÇĞİÖŞÜ]|\b(?:türkçe|bölüm|sezon|oynuyoruz|rehber|masaüstü|evren|ejderha|zindan|hikaye|macera|kutu|inceleme)\b/i;
const KUTU_RE = /(?:kutu oyun|board ?game|meeple)/i;
const REHBER_RE = /(?:rehber|lore|inceleme|analiz|nasıl oynanır|tavsiyeleri|dm |dungeon master|warhammer 40k)/i;

function slug(s) {
  return String(s || '')
    .toLocaleLowerCase('tr')
    .replace(/[ıİ]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
    .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 36) || 'kanal';
}

async function metinCek(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers: HEADERS });
    if (!r.ok) return '';
    return await r.text();
  } catch {
    return '';
  } finally {
    clearTimeout(t);
  }
}

const adaylar = new Set();
for (const q of SORGULAR) {
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}&sp=EgIIBA%253D%253D`;
  const html = await metinCek(url);
  for (const m of html.matchAll(/"browseId":"(UC[a-zA-Z0-9_-]{22})"/g)) {
    const cid = m[1];
    if (!mevcutIds.has(cid) && !ENGELLI_KANALLAR.has(cid)) adaylar.add(cid);
  }
}

console.log(`Keşif taraması: ${adaylar.size} yeni aday kanal inceleniyor...`);
const eklenenler = [];
const mevcutSlugs = new Set((cfg.youtube || []).map((y) => y.id));

for (const cid of adaylar) {
  const xml = await metinCek(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(cid)}`);
  if (!xml) continue;
  const chAd = (xml.match(/<title>([^<]+)<\/title>/)?.[1] || '').trim();
  if (!chAd || YASAK_RE.test(chAd)) continue;

  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  let eslesenBaslik = '';
  let trSay = TR_RE.test(chAd) ? 1 : 0;

  for (const e of entries.slice(0, 6)) {
    const pub = e.match(/<published>([^<]+)<\/published>/)?.[1] || '';
    const vt = (e.match(/<title>([^<]+)<\/title>/)?.[1] || '').trim();
    if (!pub || !vt) continue;
    if (TR_RE.test(vt)) trSay++;
    const ts = Date.parse(pub);
    if (!Number.isFinite(ts) || (SIMDI - ts) > MAX_MS) continue;
    if (YASAK_RE.test(vt)) continue;
    if (FRP_RE.test(vt) && TR_RE.test(vt)) {
      eslesenBaslik = vt;
      break;
    }
  }

  if (!eslesenBaslik || trSay < 2) continue;

  let id = slug(chAd);
  while (mevcutSlugs.has(id)) id += '-tr';
  mevcutSlugs.add(id);

  const kategori = KUTU_RE.test(eslesenBaslik) || KUTU_RE.test(chAd)
    ? 'kutu'
    : (REHBER_RE.test(eslesenBaslik) ? 'rehber' : 'oturum');

  const kayit = {
    id,
    ad: chAd,
    channelId: cid,
    url: `https://www.youtube.com/channel/${cid}`,
    limit: 1,
    kategori,
    frpFiltre: true,
  };
  cfg.youtube.push(kayit);
  mevcutIds.add(cid);
  eklenenler.push(`${chAd} (${kategori}) — ${eslesenBaslik.slice(0, 60)}`);
}

if (eklenenler.length) {
  writeFileSync(KAYNAK_YOL, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
  console.log(`Yeni eklenen bağımsız kanallar (${eklenenler.length}):`);
  for (const s of eklenenler) console.log('  + ' + s);
} else {
  console.log('Yeni uygun bağımsız Türkçe FRP kanalı bulunamadı.');
}
