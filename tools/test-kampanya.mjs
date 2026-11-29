import assert from 'node:assert/strict';
import { ORNEK_SAATLER, saatEkle, saatDegistir, saatSil, saatSvg } from '../assets/tools/kampanya.js';

let l = saatEkle([...ORNEK_SAATLER], { ad: 'Yeni Saat', dilim: 8, not: 'Test' });
assert.equal(l.length, 3);
l = saatDegistir(l, l[2].id, 3);
assert.equal(l[2].dolu, 3);
assert.ok(saatSvg(8, 3).includes('<svg'));
l = saatSil(l, l[2].id);
assert.equal(l.length, 2);
console.log('Kampanya tehdit saatleri testi geçti');
