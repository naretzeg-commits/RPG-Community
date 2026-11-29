import assert from 'node:assert/strict';
import { ATASOZLERI, TEMALAR, MASA_SORULARI, suz, rastgeleSoz, rastgeleSoru } from '../assets/tools/atasozu.js';

assert.ok(ATASOZLERI.length >= 30);
const metinler = new Set();
for (const a of ATASOZLERI) {
  assert.ok(a.metin.endsWith('.') && a.anlam.endsWith('.') && a.tema, a.metin);
  assert.ok(a.anlam.length >= 20 && a.anlam.length <= 90, 'anlam kısa ve yalın olmalı: ' + a.metin);
  assert.ok(!metinler.has(a.metin), 'kopya: ' + a.metin);
  metinler.add(a.metin);
}
assert.equal(TEMALAR[0], 'Tümü');
assert.ok(TEMALAR.length > 8);
assert.equal(suz('Tümü').length, ATASOZLERI.length);
assert.ok(suz('Sabır').every((a) => a.tema === 'Sabır') && suz('Sabır').length >= 2);
assert.ok(suz('Tümü', 'DAMLAYA').length === 1, 'harf ve büyüklük duyarsız arama');
assert.ok(suz('Tümü', 'sabir').length >= 2, 'Türkçe harf duyarsız');
assert.equal(suz('Tümü', 'bulunmayan-xyz').length, 0);
assert.equal(rastgeleSoz(ATASOZLERI, () => 0), ATASOZLERI[0]);
assert.equal(rastgeleSoz(ATASOZLERI, () => 0.999999), ATASOZLERI[ATASOZLERI.length - 1]);
assert.equal(rastgeleSoru(() => 0), MASA_SORULARI[0]);
console.log('Atasözü testi geçti (' + ATASOZLERI.length + ' söz, ' + (TEMALAR.length - 1) + ' tema)');
