import assert from 'node:assert/strict';
import { SORULAR, gecmisHtml, gecmisMetin } from '../assets/tools/gecmis.js';

assert.equal(SORULAR.length, 10);
const v = { ad: 'Deneme', sinif: 'Ozan', cevaplar: { s1: 'Liman kenti' } };
assert.ok(gecmisHtml(v).includes('Liman kenti'));
assert.ok(gecmisMetin(v).includes('Deneme'));
console.log('Karakter geçmişi testi geçti (10 soru)');
