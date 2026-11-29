import assert from 'node:assert/strict';
import { ZINDAN_TEMALARI, besOdaUret, besOdaHtml, besOdaMetin } from '../assets/tools/bes-oda.js';

assert.equal(ZINDAN_TEMALARI.length, 4);
const z = besOdaUret(ZINDAN_TEMALARI[0]);
assert.ok(z.oda1 && z.oda5);
assert.ok(besOdaHtml(z).includes('5 Odalı Zindan'));
assert.ok(besOdaMetin(z).includes('Zirve Çatışması'));
console.log('5 odalı zindan testi geçti');
