import assert from 'node:assert/strict';
import { tuzakUret, tuzakHtml, tuzakMetin } from '../assets/tools/tuzak.js';

for (const tur of ['mekanik', 'buyulu', 'bilmece']) {
  const t = tuzakUret({ tur, kademe: 2, rng: () => 0.3 });
  assert.ok(t.ad.length > 3);
  assert.ok(t.algiZd >= 12);
  assert.ok(!/\[[^\]]+\]/.test(tuzakHtml(t)), 'HTML köşeli parantez içermemeli');
  assert.ok(tuzakMetin(t).includes(t.ad));
}
console.log('Tuzak ve bilmece testi geçti');
