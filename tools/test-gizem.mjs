import assert from 'node:assert/strict';
import { GIZEM_TUR, gizemUret, gizemHtml, gizemMetin } from '../assets/tools/gizem.js';

for (const tur of Object.keys(GIZEM_TUR)) {
  const g = gizemUret({ tur, rng: () => 0.5 });
  assert.equal(g.supheliler.length, 3);
  assert.equal(g.supheliler.filter((s) => s.fail).length, 1);
  assert.equal(g.ipuclari.length, 3);
  assert.ok(!/\[[^\]]+\]/.test(gizemHtml(g)), 'HTML köşeli parantez içermemeli');
  assert.ok(gizemMetin(g).includes(g.vaka));
}
console.log('Soruşturma ve gizem testi geçti');
