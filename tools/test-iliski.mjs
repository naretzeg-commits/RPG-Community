import assert from 'node:assert/strict';
import { ORNEK_ILISKILER, iliskiEkle, iliskiSil, iliskiMarkdown } from '../assets/tools/iliski.js';

let l = iliskiEkle([...ORNEK_ILISKILER], { tarafA: 'A', tarafB: 'B', durum: 'Savaş', not: 'Sınır ihlali' });
assert.equal(l.length, 3);
assert.ok(iliskiMarkdown(l).includes('A ↔ B'));
l = iliskiSil(l, l[2].id);
assert.equal(l.length, 2);
console.log('İlişki matrisi testi geçti');
