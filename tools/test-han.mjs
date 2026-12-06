import assert from 'node:assert/strict';
import { hanUret, hanHtml, hanMetin } from '../assets/tools/han.js';

const h = hanUret({ kalite: 'orta', bolge: 'anadolu', rng: () => 0.25 });
assert.ok(h.ad.length > 3);
assert.equal(h.yemekler.length, 3);
assert.equal(h.mudavimler.length, 3);
assert.ok(!/\[[^\]]+\]/.test(hanHtml(h)), 'HTML köşeli parantez içermemeli');
assert.ok(hanMetin(h).includes(h.ad));
console.log('Han üretici testi geçti');
