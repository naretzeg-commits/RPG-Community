import assert from 'node:assert/strict';
import { cairnUret, cairnHtml, cairnMetin } from '../assets/tools/cairn.js';

const c = cairnUret(() => 0.4);
assert.ok(c.guc >= 3 && c.guc <= 18);
assert.ok(c.kp >= 1 && c.kp <= 6);
assert.equal(c.esya.length, 4);
assert.ok(cairnHtml(c).includes('Cairn'));
assert.ok(cairnMetin(c).includes(c.ad));
console.log('Cairn karakter üretici testi geçti');
