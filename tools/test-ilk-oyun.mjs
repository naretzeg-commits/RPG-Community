import assert from 'node:assert/strict';
import { ROLLER_DEMO, SAHNELER, SENARYOLAR_DEMO, zarCoz } from '../assets/tools/ilk-oyun.js';

assert.equal(ROLLER_DEMO.length, 4, '4 başlangıç rolü olmalı');
assert.ok(SAHNELER.giris && SAHNELER.kiler && SAHNELER.kopru && SAHNELER.son, 'tüm ana sahneler mevcut olmalı');
assert.ok(SENARYOLAR_DEMO['kis-hani'] && SENARYOLAR_DEMO['kayip-muhur'] && SENARYOLAR_DEMO.kizkalesi && SENARYOLAR_DEMO.bozkir, '4 interaktif senaryo mevcut olmalı');

for (const [id, sen] of Object.entries(SENARYOLAR_DEMO)) {
  assert.ok(sen.sahneler.giris && sen.sahneler.son, `${id} başlangıç ve bitiş sahneleri olmalı`);
  for (const s of Object.values(sen.sahneler)) {
    assert.ok(s.atmosfer, `${id}/${s.id} atmosfer etiketi olmalı`);
    for (const o of s.secenekler) {
      assert.ok(sen.sahneler[o.sonraki], `${id}/${s.id} -> ${o.sonraki} geçerli sahne olmalı`);
    }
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

console.log('test-ilk-oyun: OK (4 rol, 4 senaryo / 16 sahne, atmosfer & zar çözücü)');
