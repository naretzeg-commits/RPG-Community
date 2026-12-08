// Kullanım: node tools/test-karsilasma.mjs  →  SRD karşılaşma zorluğu, aksiyon ekonomisi ve ortam sinerjisi hesabını denetler.
import assert from 'node:assert/strict';
import { carpan, carpanDuzelt, hesapla, karsilasmaOner, karsilasmaSvg, karsilasmaMetin } from '../assets/tools/karsilasma.js';

assert.equal(carpan(1), 1);
assert.equal(carpan(2), 1.5);
assert.equal(carpan(4), 2);
assert.equal(carpan(8), 2.5);

// Küçük / büyük grup çarpan düzeltmesi (5e DMG)
assert.equal(carpanDuzelt(2, 2), 2);   // <3 oyuncu: bir kademe yukarı
assert.equal(carpanDuzelt(2, 6), 1);   // >=6 oyuncu: bir kademe aşağı
assert.equal(carpanDuzelt(2, 4), 1.5); // standart

// 4 tane 1. seviye oyuncu (eşikler: 100, 200, 300, 400) karşısında 1 adet CR 1 (200 TP) → Orta
const r1 = hesapla({ oyuncuSayisi: 4, seviye: 1, dusmanlar: [{ cr: '1', adet: 1 }] });
assert.equal(r1.derece, 'Orta');
assert.equal(r1.hamTp, 200);
assert.equal(r1.kisiBasiTp, 50);
assert.equal(r1.aksiyonEkonomisi.durum, 'Oyuncu Üstünlüğü');

// 2 adet CR 1 (400 ham * 1.5 = 600 >= 400) → Ölümcül
const r2 = hesapla({ oyuncuSayisi: 4, seviye: 1, dusmanlar: [{ cr: '1', adet: 2 }] });
assert.equal(r2.derece, 'Ölümcül');
assert.equal(r2.duzeltilmisTp, 600);

// Ortam sinerjisi: tuzaklı arena (+%30) etkin TP'yi artırır
const r3 = hesapla({ oyuncuSayisi: 4, seviye: 3, ortam: 'tuzakli-arena', dusmanlar: [{ cr: '2', adet: 1 }] });
assert.equal(r3.ortamliTp, Math.round(450 * 1.3));
assert.ok(r3.taktikNotlar.length >= 2);
assert.ok(karsilasmaSvg(r3).includes('<svg'));
assert.ok(karsilasmaMetin(r3, [{ ad: 'İtbarak', cr: '2', adet: 1 }]).includes('Aksiyon Ekonomisi'));

// Boş liste
assert.equal(hesapla({ oyuncuSayisi: 4, seviye: 5, dusmanlar: [] }).derece, 'Düşman eklenmedi');

// Çok-amaçlı Bestiyer karşılaşma optimizatörü (1, 5, 12, 18. seviyeler)
const ornekBestiyer = [
  { slug: 'goblin', ad: 'Goblin', cr: '1/4' },
  { slug: 'iskelet', ad: 'İskelet', cr: '1/2' },
  { slug: 'al-karisi', ad: 'Al Karısı', cr: '1' },
  { slug: 'itbarak', ad: 'İtbarak', cr: '2' },
  { slug: 'tepegoz', ad: 'Tepegöz', cr: '5' },
  { slug: 'sahmeran', ad: 'Şahmeran', cr: '8' },
  { slug: 'ejder', ad: 'Bozkır Ejderi', cr: '12' },
  { slug: 'erliki', ad: 'Yeraltı Beyi', cr: '16' },
];
for (const sev of [1, 5, 12, 18]) {
  const on = karsilasmaOner({ bestiyer: ornekBestiyer, oyuncuSayisi: 4, seviye: sev, hedef: 'orta', rng: () => 0.1 });
  assert.ok(on.dusmanlar.length >= 1, `Seviye ${sev} için öneri üretilmeli`);
  assert.ok(on.sonuc.ortamliTp > 0, `Seviye ${sev} TP > 0`);
}

console.log('karsilasma testleri geçti');
