import assert from 'node:assert/strict';
import { TONLAR, kancaUret, kancaHtml, kancaMetin } from '../assets/tools/kanca.js';

const k = kancaUret({ ton: TONLAR[0], rng: () => 0.2 });
assert.ok(k.kanca && k.mekan && k.tehdit.slug && k.donum && k.odul);
assert.ok(kancaHtml(k).includes('../../bestiyer/'));
assert.ok(kancaMetin(k).includes(k.tehdit.ad));
console.log('Macera kancası testi geçti');
