// Kullanım: node tools/test-seo.mjs  →  build-seo.mjs birim testleri (canonical, og:url, JSON-LD, CRLF idempotensi ve profil/index.html doğrulaması).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { yolUrl, semalar, seoUygula, seoDogrula } from './build-seo.mjs';

// 1. yolUrl normalizasyonu
assert.equal(yolUrl('index.html'), '/');
assert.equal(yolUrl('./index.html'), '/');
assert.equal(yolUrl('profil/index.html'), '/profil/');
assert.equal(yolUrl('araclar\\zar\\index.html'), '/araclar/zar/');
assert.equal(yolUrl('efsaneler/yol/index.html'), '/efsaneler/yol/');

// 2. Zehirlenmiş (araclar/npc/ kopyalanmış) HTML üzerinde temizleme ve doğru SEO üretimi
const zehirliProfil = [
  '<!doctype html>',
  '<html lang="tr">',
  '<head>',
  '<title>RPG Oyuncu Profilim | RPG Community</title>',
  '<meta name="description" content="Kayıtlı D&D karakterlerin.">',
  '',
  '',
  '',
  '<!-- seo:start -->',
  '<link rel="canonical" href="https://rpgcommunity.live/araclar/npc/">',
  '<meta property="og:url" content="https://rpgcommunity.live/araclar/npc/">',
  '<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebApplication","url":"https://rpgcommunity.live/araclar/npc/"}]}</script>',
  '<!-- seo:end -->',
  '</head>',
  '<body><main id="top"><h1>Oyuncu Profilim</h1></main></body>',
  '</html>',
].join('\r\n');

const duzeltilmisProfil = seoUygula('profil/index.html', zehirliProfil, '7 Aralık 2026');
assert.deepEqual(seoDogrula('profil/index.html', duzeltilmisProfil), []);
assert.ok(!duzeltilmisProfil.includes('araclar/npc/'), 'Eski araclar/npc/ kopyası tamamen silinmeli');
assert.ok(duzeltilmisProfil.includes('<link rel="canonical" href="https://rpgcommunity.live/profil/">'));
assert.ok(duzeltilmisProfil.includes('<meta property="og:url" content="https://rpgcommunity.live/profil/">'));

// 3. araclar/zar/index.html üzerinde araclar/npc/ zehirlenmesi testi
const zehirliZar = zehirliProfil
  .replace('RPG Oyuncu Profilim', 'Zar Atıcı')
  .replace('Oyuncu Profilim', 'Zar Atıcı');
const duzeltilmisZar = seoUygula('araclar/zar/index.html', zehirliZar, '7 Aralık 2026');
assert.deepEqual(seoDogrula('araclar/zar/index.html', duzeltilmisZar), []);
assert.ok(!duzeltilmisZar.includes('araclar/npc/'));
assert.ok(duzeltilmisZar.includes('https://rpgcommunity.live/araclar/zar/'));

// 4. CRLF idempotensi: 5 kez üst üste çalıştırıldığında boş satır birikmemeli
let yinele = duzeltilmisProfil;
const ilkUzunluk = yinele.length;
for (let i = 0; i < 5; i++) {
  yinele = seoUygula('profil/index.html', yinele, '7 Aralık 2026');
}
assert.equal(yinele.length, ilkUzunluk, 'CRLF tekrar çalıştırmada boş satır birikmemeli');
assert.equal((yinele.match(/<!-- seo:start -->/g) || []).length, 1);

// 5. efsaneler/yol/ 3 seviyeli breadcrumb testi
const yolSema = semalar('efsaneler/yol/index.html', '<title>Anadolu Yolu</title><h1>Anadolu Yolu</h1>', '/efsaneler/yol/');
const ekmek = yolSema.find((x) => x['@type'] === 'BreadcrumbList');
assert.equal(ekmek.itemListElement.length, 3);
assert.equal(ekmek.itemListElement[1].item, 'https://rpgcommunity.live/efsaneler/');
assert.equal(ekmek.itemListElement[2].item, 'https://rpgcommunity.live/efsaneler/yol/');

// 6. Gerçek dosyalar (index.html ve profil/index.html) doğrulaması
for (const dosya of ['index.html', 'profil/index.html']) {
  const html = readFileSync(dosya, 'utf8');
  const hatalar = seoDogrula(dosya, html);
  assert.deepEqual(hatalar, [], `${dosya} SEO doğrulaması başarısız: ${hatalar.join('; ')}`);
}

console.log('SEO testleri geçti (6/6)');
