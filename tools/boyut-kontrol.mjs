// Kullanım: node tools/boyut-kontrol.mjs  →  statik dosyaların performans/boyut bütçesini denetler.
import { statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const hatalar = [];
const kb = (p) => Math.round((statSync(p).size / 1024) * 10) / 10;

const BUTCE = [
  ['page.css', 60],
  ['data/arama-indeks.json', 250],
  ['data/varliklar.json', 550],
  ['sitemap.xml', 100],
];

for (const [dosya, limit] of BUTCE) {
  const boyut = kb(dosya);
  if (boyut > limit) hatalar.push(`${dosya}: ${boyut} KB (bütçe ≤ ${limit} KB)`);
}

for (const ad of readdirSync('assets/tools')) {
  if (!ad.endsWith('.js')) continue;
  const yol = join('assets/tools', ad);
  const boyut = kb(yol);
  if (boyut > 250) hatalar.push(`${yol}: ${boyut} KB (bütçe ≤ 250 KB)`);
}

const KOKLER = ['index.html', '404.html', 'araclar', 'bestiyer', 'kulliyat', 'kulupler', 'gizlilik', 'hakkinda', 'efsaneler', 'site-haritasi'];
function topla(yol, sonuc = []) {
  const st = statSync(yol);
  if (st.isFile() && yol.endsWith('.html')) sonuc.push(yol);
  else if (st.isDirectory()) {
    for (const ad of readdirSync(yol)) topla(join(yol, ad), sonuc);
  }
  return sonuc;
}

let htmlSayisi = 0;
for (const dosya of KOKLER.flatMap((k) => topla(k))) {
  if (dosya.endsWith('uygulama.html')) continue;
  htmlSayisi++;
  const boyut = kb(dosya);
  if (boyut > 200) hatalar.push(`${dosya}: ${boyut} KB (bütçe ≤ 200 KB)`);
}

if (hatalar.length) {
  console.error(`Boyut bütçesi aşıldı (${hatalar.length} dosya):\n` + hatalar.join('\n'));
  process.exit(1);
}
console.log(`Boyut kontrolü geçti (${htmlSayisi} HTML + veri/CSS/JS bütçe içinde)`);
