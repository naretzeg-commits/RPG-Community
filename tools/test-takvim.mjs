import assert from 'node:assert/strict';
import { TEMALAR, takvimOlustur, takvimHtml, takvimMetin } from '../assets/tools/takvim.js';

assert.equal(Object.keys(TEMALAR).length, 3);
const t = takvimOlustur({ evren: 'Deneme', tema: 'Klasik Fantezi', yil: 500, gunSayisi: 30, olaylar: '490 — Kuruluş\n500 — Bugün' });
assert.equal(t.yilGunu, 360);
assert.equal(t.kronoloji.length, 2);
assert.ok(takvimHtml(t).includes('Deneme'));
assert.ok(takvimMetin(t).includes('360 gün'));
console.log('Takvim ve kronoloji testi geçti');
