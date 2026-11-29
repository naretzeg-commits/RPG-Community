// Kullanım: node tools/test-siniflar.mjs  →  SRD 12 temel sınıf rehberini denetler.
import assert from 'node:assert/strict';
import { ROLLER, SINIFLAR, sinifSuz } from '../assets/tools/siniflar.js';

assert.equal(SINIFLAR.length, 12, '12 SRD temel sınıfı olmalı');
for (const s of SINIFLAR) assert.ok(ROLLER.includes(s.rol), `geçersiz rol: ${s.rol}`);
assert.equal(sinifSuz('Tümü').length, 12);
assert.ok(sinifSuz('Ön saf').some((s) => s.en === 'Fighter'));
assert.ok(sinifSuz('Büyücü').some((s) => s.en === 'Wizard'));

console.log('siniflar testleri geçti');
