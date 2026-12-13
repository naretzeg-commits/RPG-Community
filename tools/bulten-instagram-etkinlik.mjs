// Kullanım:
//   APIFY_TOKEN=... node tools/bulten-instagram-etkinlik.mjs [--limit=46] [--days=14] [--dry-run]
// data/kulupler.json içindeki doğrulanmış kulüp/kafe Instagram hesaplarının son gönderilerini
// Apify (apify~instagram-post-scraper) ile tarar, FRP/kutu oyunu etkinlik duyurularını ayıklayıp
// data/bulten-etkinlikler.json dosyasına yazar (manuel kayıtları korur). Sıfır npm bağımlılığı.
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const APIFY_TOKEN = (process.env.APIFY_TOKEN || '').trim();
const args = process.argv.slice(2);
const argVal = (ad, varsayilan) => {
  const m = args.find((a) => a.startsWith(`--${ad}=`));
  return m ? m.slice(ad.length + 3) : varsayilan;
};
const DRY_RUN = args.includes('--dry-run');
const LIMIT = Number(argVal('limit', '80')) || 80;
const DAYS = Number(argVal('days', '14')) || 14;
const PER_ACCOUNT = Number(argVal('per', '3')) || 3;
const GORSEL_DIZIN = 'img/etkinlikler';

function guvenliDosyaAdi(id) {
  return String(id || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80) || 'etkinlik';
}

async function gorselIndir(url, id) {
  if (!url || !/^https:\/\//i.test(url)) return '';
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return '';
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    if (!ct.startsWith('image/')) return '';
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 4000 || buf.length > 3 * 1024 * 1024) return '';
    const ext = ct.includes('png') ? 'png' : ct.includes('webp') ? 'webp' : 'jpg';
    const ad = `${guvenliDosyaAdi(id)}.${ext}`;
    mkdirSync(GORSEL_DIZIN, { recursive: true });
    writeFileSync(join(GORSEL_DIZIN, ad), buf);
    return `${GORSEL_DIZIN}/${ad}`;
  } catch {
    return '';
  }
}

function eskiGorselleriTemizle(aktifYollar) {
  if (!existsSync(GORSEL_DIZIN)) return 0;
  let silinen = 0;
  for (const dosya of readdirSync(GORSEL_DIZIN)) {
    if (!/\.(jpg|jpeg|png|webp)$/i.test(dosya)) continue;
    const yol = `${GORSEL_DIZIN}/${dosya}`;
    if (!aktifYollar.has(yol)) {
      try {
        unlinkSync(join(GORSEL_DIZIN, dosya));
        silinen++;
      } catch {}
    }
  }
  return silinen;
}

const ETKINLIK_RE = /(etkinlik|buluşma|bulusma|frp|d&d|dnd|one[- ]?shot|kutu oyun|oyun gecesi|masaüstü|masaustu|turnuva|atölye|atolye|festival|con\b|kayıt|kayit|başvuru|basvuru|oturum|saat\s*\d|cumartesi|pazar\b|cuma\b|perşembe|persembe|çay\s*saati|tanışma|tanisma)/i;
const JENERIK_BASLIK_RE = /^[\p{Emoji}\p{Symbol}\p{Punctuation}\s]*(etkinlik\s*duyurusu|duyuru|haber|selam(lar)?|merhaba(lar)?)[\p{Emoji}\p{Symbol}\p{Punctuation}\s]*$/iu;
const SADECE_KARELER_RE = /(etkinliğimizden kareler|etkinliklerimizden kareler|etkinliğinden kareler|geçtiğimiz hafta sonu yaptığımız)/i;

function temizleMetin(str) {
  return String(str ?? '')
    .replace(/\r/g, '')
    .replace(/#[a-zA-Z0-9_çğıöşüÇĞİÖŞÜ]+/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function kisalt(str, max) {
  const s = String(str ?? '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  return `${s.slice(0, max - 1).trimEnd()}…`;
}

function baslikCikar(caption, kurum) {
  const satirlar = String(caption || '')
    .replace(/\r/g, '')
    .split('\n')
    .map((s) => temizleMetin(s))
    .filter((s) => s.length >= 12);
  const anlamli = satirlar.find((s) => !JENERIK_BASLIK_RE.test(s));
  if (anlamli) return kisalt(anlamli, 110);
  if (satirlar.length) return kisalt(satirlar[0], 110);
  return `${kurum} — Yeni Duyuru`;
}

function ozetCikar(caption) {
  const temiz = temizleMetin(String(caption || '').replace(/\n+/g, ' '));
  return kisalt(temiz, 210);
}

function handleCikar(url) {
  const m = String(url || '').match(/instagram\.com\/([a-zA-Z0-9._]+)/i);
  if (!m) return '';
  const h = m[1].toLowerCase();
  if (['p', 'reel', 'explore', 'accounts', 'stories'].includes(h)) return '';
  return h;
}

function turEtiketi(kulupTur) {
  const t = String(kulupTur || '').toLowerCase();
  if (t.includes('kafe')) return 'Kafe Etkinliği';
  if (t.includes('dernek')) return 'Dernek Etkinliği';
  if (t.includes('üniversite')) return 'Kulüp Etkinliği';
  return 'Topluluk Etkinliği';
}

async function apifyTekBatch(usernames) {
  const endpoint = `https://api.apify.com/v2/acts/apify~instagram-post-scraper/run-sync-get-dataset-items?token=${encodeURIComponent(APIFY_TOKEN)}&timeout=180&memory=512`;
  const body = {
    username: usernames,
    resultsLimit: PER_ACCOUNT,
    onlyPostsNewerThan: `${DAYS} days`,
  };
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(200000),
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Apify HTTP ${res.status}: ${txt.slice(0, 300)}`);
  }
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

async function apifyCek(usernames) {
  const BATCH = 22;
  const parcalar = [];
  for (let i = 0; i < usernames.length; i += BATCH) {
    parcalar.push(usernames.slice(i, i + BATCH));
  }
  const sonuclar = await Promise.all(
    parcalar.map((p, idx) =>
      apifyTekBatch(p).catch((err) => {
        console.warn(`Batch ${idx + 1}/${parcalar.length} hatası (${p.length} hesap): ${err.message}`);
        return [];
      })
    )
  );
  return sonuclar.flat();
}

async function main() {
  if (!APIFY_TOKEN) {
    console.log('APIFY_TOKEN tanımlı değil; Instagram etkinlik taraması atlandı.');
    return;
  }

  const kulupler = JSON.parse(readFileSync('data/kulupler.json', 'utf8'));
  const iller = JSON.parse(readFileSync('data/turkiye-iller.json', 'utf8')).iller;
  const ilAd = new Map(iller.map((i) => [i.plaka, i.ad]));

  const hesapHarita = new Map();
  for (const k of kulupler) {
    const h = handleCikar(k.iletisim);
    if (!h || hesapHarita.has(h)) continue;
    hesapHarita.set(h, {
      handle: h,
      ad: k.ad,
      sehir: ilAd.get(k.il) || 'Türkiye',
      tur: turEtiketi(k.tur),
    });
  }

  const hedefler = [...hesapHarita.keys()].slice(0, LIMIT);
  console.log(`Apify Instagram taraması başlıyor: ${hedefler.length} kulüp (son ${DAYS} gün, hesap başı max ${PER_ACCOUNT} gönderi)...`);

  const postlar = await apifyCek(hedefler);
  console.log(`Apify ham gönderi sayısı: ${postlar.length}`);

  const kesimMs = Date.now() - DAYS * 24 * 60 * 60 * 1000;
  const gorulenUrl = new Set();
  const yeniOtomatik = [];

  for (const p of postlar) {
    const handle = String(p.ownerUsername || p.inputUrl || '').toLowerCase().replace(/^.*instagram\.com\//, '').replace(/\/.*$/, '');
    const kulup = hesapHarita.get(handle);
    if (!kulup) continue;

    const caption = String(p.caption || '').trim();
    if (!caption || caption.length < 25) continue;
    if (!ETKINLIK_RE.test(caption) || SADECE_KARELER_RE.test(caption)) continue;

    const ts = p.timestamp ? new Date(p.timestamp) : null;
    if (!ts || Number.isNaN(ts.getTime()) || ts.getTime() < kesimMs) continue;

    const url = p.url || (p.shortCode ? `https://www.instagram.com/p/${p.shortCode}/` : `https://www.instagram.com/${handle}/`);
    if (gorulenUrl.has(url)) continue;
    gorulenUrl.add(url);

    const tarih = ts.toISOString().slice(0, 10);
    const id = `ig-${handle}-${p.shortCode || tarih}`;
    const gorselUrl = String(p.displayUrl || (Array.isArray(p.images) ? p.images[0] : '') || '').trim();

    yeniOtomatik.push({
      id,
      baslik: baslikCikar(caption, kulup.ad),
      kurum: kulup.ad,
      sehir: kulup.sehir,
      tur: kulup.tur,
      tarih,
      ozet: ozetCikar(caption),
      url,
      kaynakTip: 'instagram-auto',
      _gorselUrl: gorselUrl,
    });
  }

  yeniOtomatik.sort((a, b) => b.tarih.localeCompare(a.tarih) || a.kurum.localeCompare(b.kurum, 'tr'));
  const secilenOtomatik = yeniOtomatik.slice(0, 25);

  if (!DRY_RUN) {
    let inen = 0;
    for (const e of secilenOtomatik) {
      const yerel = await gorselIndir(e._gorselUrl, e.id);
      if (yerel) {
        e.gorsel = yerel;
        inen++;
      }
      delete e._gorselUrl;
    }
    console.log(`İndirilen etkinlik afişi: ${inen}/${secilenOtomatik.length}`);
  } else {
    for (const e of secilenOtomatik) delete e._gorselUrl;
  }

  const hedefYol = 'data/bulten-etkinlikler.json';
  const mevcut = existsSync(hedefYol) ? JSON.parse(readFileSync(hedefYol, 'utf8')) : [];
  const manuelKayitlar = (Array.isArray(mevcut) ? mevcut : []).filter((e) => e.kaynakTip !== 'instagram-auto');
  const birlesik = [...secilenOtomatik, ...manuelKayitlar];

  console.log(`Ayıklanan gerçek etkinlik: ${secilenOtomatik.length} (manuel korunan: ${manuelKayitlar.length})`);
  for (const e of secilenOtomatik.slice(0, 10)) {
    console.log(`  - [${e.tarih}] ${e.sehir} | ${e.kurum}: ${e.baslik}`);
  }

  if (!DRY_RUN) {
    const aktifGorseller = new Set(birlesik.map((e) => e.gorsel).filter(Boolean));
    const silinen = eskiGorselleriTemizle(aktifGorseller);
    if (silinen > 0) console.log(`Temizlenen eski afiş görseli: ${silinen}`);
    writeFileSync(hedefYol, JSON.stringify(birlesik, null, 2) + '\n', 'utf8');
    console.log(`Kaydedildi: ${hedefYol} (toplam ${birlesik.length} kayıt)`);
  }
}

main().catch((err) => {
  console.error('Instagram etkinlik tarama hatası:', err.message);
  process.exit(1);
});
