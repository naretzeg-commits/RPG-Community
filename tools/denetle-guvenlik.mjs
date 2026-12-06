// Kullanım: node tools/denetle-guvenlik.mjs  →  yayın öncesi savunma odaklı statik güvenlik denetimi (sır taraması, SAST, HTML hijyeni, Supabase & Worker kuralları).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, basename, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const KOK = process.cwd();
const YOKSAY_DIZIN = new Set(['.git', 'node_modules', '.claude', '.taste-skill', 'shots']);
const METIN_UZANTI = new Set(['.html', '.js', '.mjs', '.cjs', '.css', '.json', '.sql', '.yml', '.yaml', '.md', '.txt']);
const IZINLI_DIS_SCRIPT_HOST = new Set([
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'gc.zgo.at',
]);
const SRI_ZORUNLU_HOST = new Set(['cdnjs.cloudflare.com']);

const YASAKLI_DOSYALAR = [
  /^\.env(\..+)?$/i,
  /\.(pem|key|p12|pfx)$/i,
  /^id_(rsa|ed25519)$/i,
  /^credentials\.json$/i,
];

const SIR_KALIPLARI = [
  { ad: 'Google API anahtarı', re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { ad: 'OpenAI/Anthropic gizli anahtarı', re: /\bsk-(?:proj-|ant-)?[A-Za-z0-9_-]{24,}\b/ },
  { ad: 'GitHub PAT', re: /\bgh[pousr]_[A-Za-z0-9]{36}\b/ },
  { ad: 'AWS erişim anahtarı', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { ad: 'Özel anahtar bloğu', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { ad: 'Supabase service_role JWT', re: /service_role[^.\n]{0,80}eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/i },
];

const hatalar = [];
const uyarilar = [];
let tarananDosya = 0;
let htmlSayisi = 0;
let jsSayisi = 0;

function yuru(dizin, sonuc = []) {
  for (const ad of readdirSync(dizin)) {
    if (YOKSAY_DIZIN.has(ad)) continue;
    const tam = join(dizin, ad);
    const st = statSync(tam);
    if (st.isDirectory()) {
      yuru(tam, sonuc);
    } else if (st.isFile()) {
      sonuc.push(tam);
    }
  }
  return sonuc;
}

const tumDosyalar = yuru(KOK);

// 1. Sır / gizli dosya ve anahtar taraması
for (const tam of tumDosyalar) {
  const goreli = relative(KOK, tam).replace(/\\/g, '/');
  const ad = basename(tam);

  for (const re of YASAKLI_DOSYALAR) {
    if (re.test(ad)) {
      hatalar.push(`[SIR] Yasaklı gizli dosya depoda: ${goreli}`);
    }
  }

  if (!METIN_UZANTI.has(extname(tam).toLowerCase())) continue;
  // Kendi desenlerimizi yanlış pozitif sayma
  if (goreli === 'tools/denetle-guvenlik.mjs') continue;

  tarananDosya++;
  const icerik = readFileSync(tam, 'utf8');

  for (const k of SIR_KALIPLARI) {
    if (k.re.test(icerik)) {
      hatalar.push(`[SIR] ${k.ad} tespit edildi: ${goreli}`);
    }
  }

  // 2. HTML güvenlik hijyeni
  if (tam.endsWith('.html')) {
    htmlSayisi++;
    const scriptSiz = icerik.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');

    // target="_blank" -> rel="noopener" zorunlu
    for (const m of scriptSiz.matchAll(/<a\b([^>]*\btarget=["']_blank["'][^>]*)>/gi)) {
      const attr = m[1];
      const rel = attr.match(/\brel=["']([^"']*)["']/i);
      if (!rel || !/\bnoopener\b/i.test(rel[1])) {
        hatalar.push(`[HTML] target="_blank" bağlantısında rel="noopener" eksik: ${goreli}`);
        break;
      }
    }

    // javascript: URI kontrolü
    if (/\b(?:href|src|action)\s*=\s*["']\s*javascript:/i.test(scriptSiz)) {
      hatalar.push(`[HTML] javascript: URI kullanımı: ${goreli}`);
    }

    // Karma içerik (http:// script/link/iframe)
    for (const m of icerik.matchAll(/<(?:script|iframe|link)\b[^>]*\b(?:src|href)=["'](http:\/\/[^"']+)["']/gi)) {
      if (!/^http:\/\/localhost\b|^http:\/\/127\.0\.0\.1\b/i.test(m[1])) {
        hatalar.push(`[HTML] Güvensiz http:// kaynak (${m[1]}): ${goreli}`);
      }
    }

    // Dış <script src="https://..."> izin listesi ve SRI kontrolü
    for (const m of icerik.matchAll(/<script\b([^>]*\bsrc=["'](https:\/\/[^"']+)["'][^>]*)>/gi)) {
      const attr = m[1];
      const url = m[2];
      try {
        const host = new URL(url).hostname;
        if (!IZINLI_DIS_SCRIPT_HOST.has(host)) {
          hatalar.push(`[HTML] İzin listesi dışı dış script (${host}): ${goreli}`);
        } else if (SRI_ZORUNLU_HOST.has(host)) {
          if (!/\bintegrity=["']sha(?:256|384|512)-[A-Za-z0-9+/=]+["']/i.test(attr) || !/\bcrossorigin=["']anonymous["']/i.test(attr)) {
            hatalar.push(`[HTML] CDN script'te SRI (integrity + crossorigin) eksik (${host}): ${goreli}`);
          }
        }
      } catch {
        hatalar.push(`[HTML] Geçersiz script URL (${url}): ${goreli}`);
      }
    }
  }

  // 3. JS statik analiz (istemci & worker)
  if ((goreli.startsWith('assets/') || goreli.startsWith('workers/') || goreli === 'sw.js') && tam.endsWith('.js')) {
    jsSayisi++;
    // Yorumları kaba temizle (false positive azaltmak için)
    const kod = icerik.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

    if (/\beval\s*\(/.test(kod)) {
      hatalar.push(`[SAST] eval() kullanımı yasak: ${goreli}`);
    }
    if (/\bnew\s+Function\s*\(/.test(kod)) {
      hatalar.push(`[SAST] new Function() kullanımı yasak: ${goreli}`);
    }
    if (/\bdocument\.write(?:ln)?\s*\(/.test(kod)) {
      hatalar.push(`[SAST] document.write() kullanımı yasak: ${goreli}`);
    }
    if (/\binnerHTML\s*=[^;\n]*\b(?:location\.(?:hash|search|href)|URLSearchParams|document\.cookie)\b/.test(kod)) {
      hatalar.push(`[SAST] innerHTML içine doğrudan URL/cookie verisi yazılıyor: ${goreli}`);
    }
  }
}

// 4. Supabase şema güvenlik kuralları
const semaYolu = join(KOK, 'supabase', 'schema.sql');
if (existsSync(semaYolu)) {
  const sql = readFileSync(semaYolu, 'utf8');
  if (!/enable\s+row\s+level\s+security/i.test(sql)) {
    hatalar.push('[SUPABASE] schema.sql içinde ENABLE ROW LEVEL SECURITY eksik');
  }
  if (!/force\s+row\s+level\s+security/i.test(sql)) {
    hatalar.push('[SUPABASE] schema.sql içinde FORCE ROW LEVEL SECURITY eksik');
  }
  if (!/revoke\s+all\s+on\s+public\.kullanici_verisi\s+from\s+anon,\s*public/i.test(sql)) {
    hatalar.push('[SUPABASE] schema.sql içinde anon/public REVOKE eksik');
  }
  if (!/veri_boyut_siniri/i.test(sql)) {
    hatalar.push('[SUPABASE] schema.sql içinde JSON boyut sınırı constraint eksik');
  }
  if (/security\s+definer/i.test(sql)) {
    hatalar.push('[SUPABASE] schema.sql içinde gereksiz SECURITY DEFINER tespit edildi');
  }
}

// 5. Cloudflare Worker güvenlik kuralları ve birim doğrulaması
const workerYolu = join(KOK, 'workers', 'ai-gm-worker.js');
if (existsSync(workerYolu)) {
  const wKod = readFileSync(workerYolu, 'utf8');
  if (/Access-Control-Allow-Origin['"]\s*:\s*['"]\*['"]/.test(wKod)) {
    hatalar.push('[WORKER] Wildcard CORS (*) tespit edildi: workers/ai-gm-worker.js');
  }
  if (!/X-Content-Type-Options['"]\s*:\s*['"]nosniff['"]/.test(wKod)) {
    hatalar.push('[WORKER] X-Content-Type-Options: nosniff başlığı eksik');
  }
  if (!/Cache-Control['"]\s*:\s*['"]no-store['"]/.test(wKod)) {
    hatalar.push('[WORKER] Cache-Control: no-store başlığı eksik');
  }
  if (/\?key=\$\{.*GEMINI_API_KEY/.test(wKod)) {
    hatalar.push('[WORKER] GEMINI_API_KEY URL query string içinde gönderilmemeli (x-goog-api-key başlığı kullan)');
  }

  const workerMod = await import(pathToFileURL(workerYolu).href);
  const worker = workerMod.default;
  const env = { GEMINI_API_KEY: 'test-dummy' };

  const durumlar = [
    ['Yasaklı origin -> 403', new Request('https://w.example/', { method: 'POST', headers: { Origin: 'https://evil.example' }, body: '{}' }), 403],
    ['Origin yok -> 403', new Request('https://w.example/', { method: 'POST', body: '{}' }), 403],
    ['İzinli OPTIONS -> 204', new Request('https://w.example/', { method: 'OPTIONS', headers: { Origin: 'https://rpgcommunity.live' } }), 204],
    ['Boş geçmiş -> 400', new Request('https://w.example/', { method: 'POST', headers: { Origin: 'https://rpgcommunity.live', 'CF-Connecting-IP': '198.51.100.1' }, body: JSON.stringify({ gecmis: [] }) }), 400],
    ['Geçersiz rol -> 400', new Request('https://w.example/', { method: 'POST', headers: { Origin: 'https://rpgcommunity.live', 'CF-Connecting-IP': '198.51.100.2' }, body: JSON.stringify({ gecmis: [{ rol: 'system', metin: 'test' }] }) }), 400],
    ['Büyük gövde (20 KB) -> 413', new Request('https://w.example/', { method: 'POST', headers: { Origin: 'https://rpgcommunity.live', 'CF-Connecting-IP': '198.51.100.3' }, body: 'x'.repeat(20000) }), 413],
  ];

  for (const [ad, req, beklenen] of durumlar) {
    const res = await worker.fetch(req, env);
    if (res.status !== beklenen) {
      hatalar.push(`[WORKER] ${ad}: beklenen ${beklenen}, gelen ${res.status}`);
    }
  }
}

if (uyarilar.length) {
  console.warn(`Güvenlik uyarıları (${uyarilar.length}):\n` + uyarilar.join('\n'));
}

if (hatalar.length) {
  console.error(`Güvenlik denetimi başarısız (${hatalar.length} sorun):\n` + hatalar.join('\n'));
  process.exit(1);
}

console.log(`Güvenlik denetimi geçti (${tarananDosya} dosya, ${htmlSayisi} HTML, ${jsSayisi} JS, Supabase + Worker kontrolleri, 0 sorun)`);
