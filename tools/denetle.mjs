// Kullanım: node tools/denetle.mjs  →  tüm HTML sayfalarında erişilebilirlik, SRD ve yapı denetimi yapar.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const KOKLER = ['index.html', '404.html', 'araclar', 'bestiyer', 'kulliyat', 'kulupler', 'gizlilik', 'hakkinda', 'efsaneler', 'site-haritasi'];
const YASAK_SRD = /\b(Tasha|Xanathar|Artificer|TCoE|XGtE)\b/i;

function topla(yol, sonuc = []) {
  const st = statSync(yol);
  if (st.isFile() && yol.endsWith('.html')) sonuc.push(yol);
  else if (st.isDirectory()) {
    for (const ad of readdirSync(yol)) topla(join(yol, ad), sonuc);
  }
  return sonuc;
}

const dosyalar = KOKLER.flatMap((k) => topla(k));
const hatalar = [];

for (const dosya of dosyalar) {
  const html = readFileSync(dosya, 'utf8');
  const scriptsuz = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');

  // 1. Tek <h1> (istemci tarafında #app içine çizen uygulama.html hariç)
  if (!dosya.endsWith('uygulama.html')) {
    const h1ler = scriptsuz.match(/<h1\b/gi) ?? [];
    if (h1ler.length !== 1) hatalar.push(`${dosya}: tam 1 <h1> beklenir, ${h1ler.length} bulundu`);
  }

  // 2. Tüm <img> etiketlerinde alt özniteliği
  for (const m of scriptsuz.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt\s*=/i.test(m[1])) hatalar.push(`${dosya}: alt özniteliği eksik <img>`);
  }

  // 3. Görünür form alanları için <label for="...">
  const etiketler = new Set([...scriptsuz.matchAll(/<label\b[^>]*\bfor="([^"]+)"/gi)].map((m) => m[1]));
  for (const m of scriptsuz.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)) {
    const attrs = m[2];
    if (/\btype="(?:hidden|file)"/i.test(attrs) || /\bhidden\b/i.test(attrs)) continue;
    const id = attrs.match(/\bid="([^"]+)"/i)?.[1];
    if (id && !etiketler.has(id)) hatalar.push(`${dosya}: #${id} alanı için <label for="${id}"> eksik`);
  }

  // 4. SRD dışı yasak kaynak/terim kontrolü
  const yasak = scriptsuz.match(YASAK_SRD);
  if (yasak) hatalar.push(`${dosya}: SRD dışı terim bulundu (${yasak[0]})`);

  // 5. Yinelenen harici <script src="...">
  const srcGorulen = new Set();
  for (const m of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/gi)) {
    if (srcGorulen.has(m[1])) hatalar.push(`${dosya}: yinelenen script (${m[1]})`);
    srcGorulen.add(m[1]);
  }

  // 6. SEO: canonical ve geçerli JSON-LD (404 ve uygulama.html hariç)
  if (!dosya.endsWith('404.html') && !dosya.endsWith('uygulama.html')) {
    if (!/<link\b[^>]*\brel="canonical"/i.test(html)) hatalar.push(`${dosya}: canonical eksik`);
    const jld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    if (!jld.length) hatalar.push(`${dosya}: JSON-LD eksik`);
    for (const m of jld) {
      try {
        const obj = JSON.parse(m[1]);
        if (!obj['@context']) hatalar.push(`${dosya}: JSON-LD @context eksik`);
      } catch { hatalar.push(`${dosya}: geçersiz JSON-LD`); }
    }
  }

  // 7. Sayfa içi çapa (#id) hedefleri aynı sayfada var mı?
  if (!dosya.endsWith('uygulama.html')) {
    const idler = new Set([...scriptsuz.matchAll(/\bid="([^"]+)"/gi)].map((m) => m[1]));
    for (const m of scriptsuz.matchAll(/\bhref="#([^"]+)"/gi)) {
      if (!idler.has(m[1])) hatalar.push(`${dosya}: kırık sayfa içi çapa (#${m[1]})`);
    }
  }
}

if (hatalar.length) {
  for (const h of hatalar) console.error('HATA:', h);
  process.exit(1);
}
console.log(`${dosyalar.length} sayfa denetlendi, 0 hata`);
