import assert from 'node:assert/strict';
import { PANO_ORTAMLARI, panoUret, panoHtml, panoMetin } from '../assets/tools/pano.js';

const p = panoUret({ ortam: PANO_ORTAMLARI[1], adet: 5, rng: () => 0.2 });
assert.equal(p.ilanlar.length, 5);
assert.ok(panoHtml(p).includes('Sınır Hanı'));
assert.ok(panoMetin(p).includes('Sınır Hanı'));
console.log('İlan panosu testi geçti');
