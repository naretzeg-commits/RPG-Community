import assert from 'node:assert/strict';
import { SRD_SEVIYE_SINIFLAR, uzmanlikBonusu, seviyeOzeti, seviyeHtml } from '../assets/tools/seviye.js';

assert.equal(SRD_SEVIYE_SINIFLAR.length, 12);
assert.equal(uzmanlikBonusu(1), 2);
assert.equal(uzmanlikBonusu(5), 3);
assert.equal(uzmanlikBonusu(17), 6);
const o = seviyeOzeti('Savaşçı (Fighter)', 5);
assert.ok(o.kazanclar.some((k) => k.includes('Ekstra Saldırı')));
assert.ok(seviyeHtml(o).includes('Savaşçı'));
console.log('Seviye atlama rehberi testi geçti (12 sınıf)');
