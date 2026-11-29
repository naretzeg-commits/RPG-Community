import assert from 'node:assert/strict';
import { KRIZ_TURLERI, krizUret, krizHtml, krizMarkdown } from '../assets/tools/kriz.js';

assert.equal(KRIZ_TURLERI.length, 4);
const k = krizUret({ tur: KRIZ_TURLERI[0], ulke: 'Test Beyliği', rng: () => 0.1 });
assert.equal(k.secenekler.length, 3);
assert.ok(krizHtml(k).includes('Test Beyliği'));
assert.ok(krizMarkdown(k).includes('A)'));
console.log('Ülke RP kriz üretici testi geçti');
