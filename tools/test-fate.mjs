import assert from 'node:assert/strict';
import { FATE_BECERILER, fateTaslakUret, fateHtml, fateMetin } from '../assets/tools/fate.js';

assert.ok(FATE_BECERILER.length >= 15);
const k = fateTaslakUret(() => 0.3);
assert.equal(k.piramit.arti4.length, 1);
assert.equal(k.piramit.arti3.length, 2);
assert.equal(k.piramit.arti2.length, 3);
assert.equal(k.piramit.arti1.length, 4);
assert.ok(fateHtml(k).includes('Fate Condensed'));
assert.ok(fateMetin(k).includes('Ana Kavram'));
console.log('Fate Condensed testi geçti');
