import assert from 'node:assert/strict';
import { ANAHTAR, SINIR, gecerli, temizle, oku, ekle, sil, bosalt, varMi, markdown } from '../assets/tools/canta.js';

// Sahte depo (localStorage gibi)
const depo = () => { const d = {}; return { getItem: (k) => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, _d: d }; };
const varlik = { tur: 'Varlık', id: 'tepegoz', ad: 'Tepegöz', url: 'bestiyer/tepegoz/', ozet: 'Tek gözlü dev.', satirlar: ['Zorluk 11', 'ZS 15, CP 200'] };
const efsane = { tur: 'Efsane', id: 'akdamar', ad: 'Akdamar ve Tamara', yer: 'Van', ozet: 'Bir genç...', kaynak: 'https://x.gov.tr/a', kaynakAd: 'Kültür Portalı' };

assert.ok(gecerli(varlik) && gecerli(efsane));
for (const k of [null, {}, { ...varlik, tur: 'Kitap' }, { ...varlik, id: '' }, { ...varlik, ad: 5 }]) assert.ok(!gecerli(k));

let d = depo();
assert.deepEqual(oku(d), []);
assert.equal(ekle(varlik, d).tamam, true);
assert.equal(ekle(varlik, d).liste.length, 1, 'aynı kayıt iki kez eklenmez');
assert.equal(ekle(efsane, d).liste.length, 2);
assert.ok(varMi('Varlık', 'tepegoz', d) && !varMi('Efsane', 'tepegoz', d));
assert.equal(ekle({ tur: 'Kitap', id: 'x', ad: 'y' }, d).neden, 'gecersiz');
assert.equal(ekle({ tur: 'Büyü', id: 'Fire Bolt', ad: 'Ateş Oku (Fire Bolt)', ozet: 'x' }, d).tamam, true);
assert.equal(ekle({ tur: 'Senaryo', id: 'kuru-cesme', ad: 'Kuru Çeşme', satirlar: ['1. Sahne'] }, d).tamam, true);
assert.ok(markdown(oku(d)).includes('## Büyüler') && markdown(oku(d)).includes('## Senaryolar'));
sil('Büyü', 'Fire Bolt', d); sil('Senaryo', 'kuru-cesme', d);
assert.equal(sil('Varlık', 'tepegoz', d).length, 1);
assert.equal(bosalt(d).length, 0);

// Temizlik: bilinmeyen alanlar atılır, uzun metin kesilir, satır sayısı sınırlı
const t = temizle({ ...varlik, ozet: 'x'.repeat(5000), kotu: '<script>', satirlar: Array(20).fill('a'.repeat(500)) });
assert.equal(t.ozet.length, 700); assert.equal(t.kotu, undefined); assert.equal(t.satirlar.length, 8); assert.equal(t.satirlar[0].length, 160);

// Bozuk depo verisi çökertmez
d = depo(); d.setItem(ANAHTAR, '{bozuk');
assert.deepEqual(oku(d), []);
d.setItem(ANAHTAR, JSON.stringify([varlik, { tur: 'Kitap', id: 'a', ad: 'b' }, 7, null]));
assert.equal(oku(d).length, 1, 'geçersiz kayıtlar süzülür');

// Sınır
d = depo();
for (let i = 0; i < SINIR; i++) assert.equal(ekle({ ...varlik, id: 'v' + i }, d).tamam, true);
assert.equal(ekle({ ...varlik, id: 'fazla' }, d).neden, 'dolu');

// Markdown
const md = markdown([temizle(varlik), temizle(efsane)]);
assert.ok(md.startsWith('# Masa Çantam') && md.includes('## Varlıklar') && md.includes('## Efsaneler'));
assert.ok(md.includes('### Tepegöz') && md.includes('- Zorluk 11') && md.includes('Kaynak: Kültür Portalı (https://x.gov.tr/a)'));
assert.ok(!markdown([temizle(efsane)]).includes('## Varlıklar'), 'boş grup yazılmaz');
console.log('Masa Çantam testi geçti');
