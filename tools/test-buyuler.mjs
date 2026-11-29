// Kullanım: node tools/test-buyuler.mjs  →  SRD büyü hızlı başvuru listesini denetler.
import assert from 'node:assert/strict';
import { SINIFLAR, BUYULER, suz, buyuKitabiHtml } from '../assets/tools/buyuler.js';

assert.equal(BUYULER.length, 144, '144 temel SRD büyüsü olmalı');
const enler = new Set(BUYULER.map((b) => b.en));
assert.equal(enler.size, BUYULER.length, 'yinelenen büyü olmamalı');

for (const b of BUYULER) {
  for (const s of b.sinif) assert.ok(SINIFLAR.includes(s), `geçersiz sınıf: ${s}`);
}

assert.ok(suz({ sorgu: 'ates topu' }).some((b) => b.en === 'Fireball'));
assert.ok(suz({ seviye: '4' }).length === 16);
assert.ok(suz({ seviye: '5' }).length === 16);
assert.ok(suz({ seviye: '9' }).some((b) => b.en === 'Wish'));
assert.ok(suz({ rituel: true }).every((b) => b.rituel));
assert.ok(buyuKitabiHtml(['Fireball', 'Shield']).includes('Ateş Topu'));

console.log('buyuler testleri geçti');
