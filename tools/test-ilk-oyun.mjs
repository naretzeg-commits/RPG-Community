import assert from 'node:assert/strict';
import { ROLLER_DEMO, SAHNELER, zarCoz } from '../assets/tools/ilk-oyun.js';

assert.equal(ROLLER_DEMO.length, 4, '4 başlangıç rolü olmalı');
assert.ok(SAHNELER.giris && SAHNELER.kiler && SAHNELER.kopru && SAHNELER.son, 'tüm ana sahneler mevcut olmalı');

for (const s of Object.values(SAHNELER)) {
  for (const o of s.secenekler) {
    assert.ok(SAHNELER[o.sonraki], `${s.id} -> ${o.sonraki} geçerli sahne olmalı`);
  }
}

const rBasari = zarCoz(ROLLER_DEMO[0], SAHNELER.giris.secenekler[0], 15);
assert.equal(rBasari.basarili, true);
assert.equal(rBasari.hasar, 0);

const rKritik = zarCoz(ROLLER_DEMO[2], SAHNELER.kiler.secenekler[1], 20);
assert.equal(rKritik.kritik, true);
assert.equal(rKritik.basarili, true);

const rFelaket = zarCoz(ROLLER_DEMO[0], SAHNELER.kiler.secenekler[1], 1);
assert.equal(rFelaket.felaket, true);
assert.equal(rFelaket.basarili, false);
assert.ok(rFelaket.hasar > 0);

console.log('test-ilk-oyun: OK (4 rol, 4 sahne, zar çözücü)');
