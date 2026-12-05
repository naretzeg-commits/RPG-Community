// Kullanım: node tools/test-isim.mjs  →  Türkçe isim, han ve mekân üreticisini denetler.
import assert from 'node:assert/strict';
import { EVRENLER, uret, listeMetin } from '../assets/tools/isim.js';

assert.equal(Object.keys(EVRENLER).length, 8, '8 evren olmalı');

for (const evren of Object.keys(EVRENLER)) {
  for (const tur of ['karakter', 'mekan', 'yer', 'lonca', 'eser']) {
    const l = uret({ evren, tur, adet: 5 });
    assert.ok(l.length >= 4, `${evren}/${tur} en az 4 benzersiz öneri`);
    if (tur !== 'karakter') assert.ok(l.every((x) => x.not.length > 10), `${evren}/${tur} açıklama olmalı`);
  }
}

const m = listeMetin([{ ad: 'Kızıl Han', not: 'Sıcak ocak.' }]);
assert.equal(m, '- Kızıl Han: Sıcak ocak.');

console.log('isim testleri geçti');
