// Kullanım: node tools/baglanti-kontrol.mjs  →  sitedeki bütün yerel href/src bağlantılarını ve modül yollarını denetler.
// Kırık bağlantı varsa 1 ile çıkar. Dış bağlantılara (https://...) dokunmaz.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';

const altSayfalar = (klasor) => !existsSync(klasor) ? [] : readdirSync(klasor, { withFileTypes: true })
  .filter((e) => e.isDirectory() && !e.name.startsWith('.')).map((e) => `${klasor}/${e.name}/index.html`).filter(existsSync);
const sayfalar = ['index.html', 'duyurular/index.html', 'homebrew/index.html', 'rp-arsivi/index.html', 'site-haritasi/index.html', 'hakkinda/index.html', 'efsaneler/index.html', 'efsaneler/yol/index.html', 'gizlilik/index.html', 'kulliyat/index.html', ...altSayfalar('kulliyat'), 'kulupler/index.html', ...altSayfalar('kulupler'), 'araclar/index.html', ...altSayfalar('araclar'), ...altSayfalar('araclar/siniflar'), 'bestiyer/index.html', ...altSayfalar('bestiyer'), ...altSayfalar('bestiyer/mitoloji')]
  .filter(existsSync);

let kirik = 0, toplam = 0;
for (const sayfa of sayfalar) {
  const h = readFileSync(sayfa, 'utf8');
  for (const m of h.matchAll(/(?:href|src)="([^"#?]+)(?:\?[^"#]*)?(?:#[^"]*)?"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|data:)/.test(u) || u === '#' || u.includes('${') || u.includes("' +")) continue; // betik içindeki şablonlar
    toplam++;
    let dosya = join(dirname(sayfa), u);
    if (u.endsWith('/') || u === '.' || u === './' || !extname(dosya)) dosya = join(dosya, 'index.html');
    if (!existsSync(dosya)) { kirik++; console.log(`KIRIK  ${sayfa} -> ${u}`); }
  }
  for (const m of h.matchAll(/from '([^']+\.js)'/g)) {
    toplam++;
    if (!existsSync(join(dirname(sayfa), m[1]))) { kirik++; console.log(`KIRIK MODÜL  ${sayfa} -> ${m[1]}`); }
  }
}
console.log(`${sayfalar.length} sayfa, ${toplam} bağlantı, ${kirik} kırık`);
process.exit(kirik ? 1 : 0);
