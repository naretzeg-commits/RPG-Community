import assert from 'node:assert/strict';
import { dehlizlerUret, dehlizlerHtml, dehlizlerMetin, bxMod, SINIFLAR } from '../assets/tools/dehlizler.js';

assert.equal(bxMod(3), -3);
assert.equal(bxMod(10), 0);
assert.equal(bxMod(18), 3);

for (const id of Object.keys(SINIFLAR)) {
  const c = dehlizlerUret(id);
  assert.equal(c.sinif.id, id);
  assert.ok(c.cp >= 1);
  assert.ok(c.servet >= 30 && c.servet <= 180);
  assert.deepEqual(Object.keys(c.ozellikler), ['KUV', 'ZEK', 'BİL', 'ÇEV', 'BÜN', 'KAR']);
  assert.ok(dehlizlerHtml(c).includes(c.sinif.ad));
  assert.ok(dehlizlerMetin(c).includes('Dehlizler & Devler'));
}

const oto = dehlizlerUret('oto');
assert.ok(SINIFLAR[oto.sinif.id]);
console.log('Dehlizler & Devler karakter üretici testi geçti (7 sınıf + otomatik)');
