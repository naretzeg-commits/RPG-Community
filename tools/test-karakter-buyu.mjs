import assert from 'node:assert/strict';
import { BUYULER } from '../assets/tools/buyuler.js';
import { buyuSecenekleri } from '../assets/tools/karakter-ekipman.js';
// Her büyü için zorunlu alanlar ve kopya yok
const adlar = new Set();
for (const b of BUYULER) {
  assert.ok(b.en && b.tr && b.ozet && Array.isArray(b.sinif) && b.sinif.length, b.en);
  assert.ok(Number.isInteger(b.sev) && b.sev >= 0 && b.sev <= 9, b.en);
  assert.ok(!adlar.has(b.en), 'kopya: ' + b.en);
  adlar.add(b.en);
}
// SRD 5.1 resmî listeleri (dnd5eapi.co ile doğrulandı): Druid 7 hile + 16 seviye 1, Warlock 7 hile + 7 seviye 1
const say = (et, sev) => BUYULER.filter((b) => b.sev === sev && b.sinif.includes(et)).length;
assert.equal(say('Druid', 0), 7); assert.equal(say('Druid', 1), 16);
assert.equal(say('Büyübağlı', 0), 7); assert.equal(say('Büyübağlı', 1), 7);
// Altı büyücü sınıfının hepsinde seçim sunulur
for (const [id, spec] of [['ozan', { hile: 2, bilinen: 4 }], ['rahip', { hile: 3, hazirla: 6 }], ['druid', { hile: 2, hazirla: 6 }], ['efsuncu', { hile: 4, bilinen: 2 }], ['antlasmaci', { hile: 2, bilinen: 2 }], ['buyucu', { hile: 3, buyuKitabi: 6 }]])
  assert.ok(buyuSecenekleri(id, spec), id + ' büyü seçimi açık olmalı');
console.log('Büyü listesi testi geçti (' + BUYULER.length + ' büyü)');
