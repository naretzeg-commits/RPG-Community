import assert from 'node:assert/strict';
import { EKIPMANLAR, KATEGORILER, ekipmanSuz, ekipmanSatirHtml } from '../assets/tools/ekipman.js';

assert.ok(EKIPMANLAR.length >= 45, 'En az 45 SRD eşyası olmalı');
assert.equal(KATEGORILER.length, 5);
for (const e of EKIPMANLAR) {
  assert.ok(e.ad && e.kat && e.fiyat && e.ozellik);
  assert.ok(KATEGORILER.includes(e.kat), `Geçersiz kategori: ${e.kat}`);
}
assert.ok(ekipmanSuz({ kat: 'Zırh ve Kalkan' }).length >= 10);
assert.ok(ekipmanSuz({ ara: 'kılıç' }).length >= 3);
assert.ok(ekipmanSatirHtml(EKIPMANLAR[0]).includes('rows__name'));
console.log(`SRD ekipman testi geçti (${EKIPMANLAR.length} eşya)`);
