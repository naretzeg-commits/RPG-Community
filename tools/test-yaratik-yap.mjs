import assert from 'node:assert/strict';
import { duzenleyici, yaratikStatHtml, yaratikMetin } from '../assets/tools/yaratik-yap.js';

assert.equal(duzenleyici(16), '16 (+3)');
assert.equal(duzenleyici(8), '8 (-1)');
const y = { ad: 'Deneme', tur: 'Canavar', zs: '14', cp: '30', hiz: '9 m', zorluk: '1', guc: 14, cev: 12, day: 12, zek: 8, bil: 10, kar: 8, ozellikler: 'Hızlı', eylemler: 'Isırık' };
assert.ok(yaratikStatHtml(y).includes('Deneme'));
assert.ok(yaratikMetin(y).includes('14 (+2)'));
console.log('Homebrew yaratık oluşturucu testi geçti');
