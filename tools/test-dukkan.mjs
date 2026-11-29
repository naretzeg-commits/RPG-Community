import assert from 'node:assert/strict';
import { DUKKAN_TURLERI, dukkanUret, dukkanHtml, dukkanMetin } from '../assets/tools/dukkan.js';

assert.equal(DUKKAN_TURLERI.length, 4);
const d = dukkanUret({ tur: DUKKAN_TURLERI[0], rng: () => 0.25 });
assert.ok(d.ad && d.tuccar.ad && d.stok.length >= 5);
assert.ok(dukkanHtml(d).includes('<article class="rapor">'));
assert.ok(dukkanMetin(d).includes(d.ad));
console.log('Dükkân ve tüccar üretici testi geçti');
