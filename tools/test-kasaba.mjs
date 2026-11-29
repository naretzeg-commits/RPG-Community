import assert from 'node:assert/strict';
import { YERLESIM_OLCEKLERI, kasabaUret, kasabaHtml, kasabaMetin } from '../assets/tools/kasaba.js';

assert.equal(YERLESIM_OLCEKLERI.length, 4);
const k = kasabaUret({ olcek: YERLESIM_OLCEKLERI[2], rng: () => 0.3 });
assert.equal(k.yapilar.length, 3);
assert.equal(k.kancalar.length, 2);
assert.ok(kasabaHtml(k).includes('<article class="rapor">'));
assert.ok(kasabaMetin(k).includes(k.ad));
console.log('Kasaba üretici testi geçti');
