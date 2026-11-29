import assert from 'node:assert/strict';
import { ARAZILER, MEVSIMLER, yolculukUret, yolculukHtml, yolculukMetin } from '../assets/tools/yolculuk.js';

assert.equal(ARAZILER.length, 4);
assert.equal(MEVSIMLER.length, 4);
const y = yolculukUret({ arazi: ARAZILER[1], mevsim: MEVSIMLER[3], rng: () => 0.1 });
assert.equal(y.arazi, 'Dağ Geçidi');
assert.ok(yolculukHtml(y).includes('<article class="rapor">'));
assert.ok(yolculukMetin(y).includes('Dağ Geçidi'));
console.log('Yolculuk olayları testi geçti');
