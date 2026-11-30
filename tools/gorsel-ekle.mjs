// Kullanım:
//   node tools/gorsel-ekle.mjs <varlik-slug> <gorsel-url> "<Sanatçı Adı>" "<Kaynak/Profil URL>" ["Lisans"]
// Örnek:
//   node tools/gorsel-ekle.mjs humbaba "https://..." "MisterFeelGood" "https://..." "Sanatçı Atıflı"
//
// Görseli indirir, img/varlik/<slug>.jpg olarak kaydeder, data/foto-atiflar.json'a işler
// ve bestiyer + gizlilik sayfalarını otomatik günceller.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const [slug, url, yazar, kaynak, lisans = 'Sanatçı Atıflı'] = process.argv.slice(2);
if (!slug || !url || !yazar) {
  console.error('Kullanım: node tools/gorsel-ekle.mjs <slug> <gorsel-url> "<Sanatçı>" "<Kaynak URL>" ["Lisans"]');
  process.exit(1);
}

mkdirSync('img/varlik', { recursive: true });
const res = await fetch(url, { headers: { 'User-Agent': 'RPGCommunitySite/1.0' } });
if (!res.ok) throw new Error(`Görsel indirilemedi (${res.status}): ${url}`);
const buf = Buffer.from(await res.arrayBuffer());
const dosya = `img/varlik/${slug}.jpg`;
writeFileSync(dosya, buf);

const atiflar = JSON.parse(readFileSync('data/foto-atiflar.json', 'utf8')).filter((a) => a.dosya !== dosya);
atiflar.push({
  dosya,
  ad: `${slug} illüstrasyonu`,
  yazar,
  lisans,
  lisansUrl: '',
  kaynak: kaynak || url,
  boyut: buf.length,
});
writeFileSync('data/foto-atiflar.json', JSON.stringify(atiflar, null, 2) + '\n');

execFileSync(process.execPath, ['build-bestiyer.mjs'], { stdio: 'inherit' });
execFileSync(process.execPath, ['tools/build-yayin.mjs'], { stdio: 'inherit' });
execFileSync(process.execPath, ['tools/build-seo.mjs'], { stdio: 'inherit' });
console.log(`OK: ${dosya} eklendi (Çizim: ${yazar}) ve site güncellendi.`);
