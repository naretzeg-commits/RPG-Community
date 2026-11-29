import assert from 'node:assert/strict';
import { ESYALAR_SRD, ENDERLIKLER, esyaSuz, esyaSatirHtml } from '../assets/tools/esyalar.js';

assert.ok(ESYALAR_SRD.length >= 35, 'En az 35 büyülü eşya olmalı');
assert.equal(ENDERLIKLER.length, 6);
assert.ok(esyaSuz({ enderlik: 'Nadir' }).length >= 5);
assert.ok(esyaSuz({ sadeceUyumsuz: true }).length >= 10);
assert.ok(esyaSatirHtml(ESYALAR_SRD[0]).includes('rows__name'));
console.log(`Büyülü eşyalar testi geçti (${ESYALAR_SRD.length} eşya)`);
