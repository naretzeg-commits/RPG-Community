import assert from 'node:assert/strict';
import { ganimetBol, oyuncuNotuMetin } from '../assets/tools/oyuncu-notu.js';

const b = ganimetBol({ altin: 100, gumus: 40, bakir: 5, kisi: 4 });
assert.equal(b.kisiBasi.ap, 26);
assert.equal(b.kisiBasi.gp, 0);
assert.equal(b.kisiBasi.bp, 1);
assert.equal(b.artan.bp, 1);
assert.ok(oyuncuNotuMetin({ karakter: 'Test', bolum: b }).includes('26 ap'));
console.log('Oyuncu notu ve ganimet bölüştürücü testi geçti');
