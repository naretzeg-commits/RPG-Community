import assert from 'node:assert/strict';
import { ROLLER_DEMO, SAHNELER, SENARYOLAR_DEMO, zarCoz } from '../assets/tools/ilk-oyun.js';
import { SISTEMLER, sistemZarAt, sistemZarCoz } from '../assets/tools/sistem-motoru.js';
import { sistemTalimatiKur, kopyalaPaketiKur, hikayeMarkdownKur } from '../assets/tools/ai-rp-motoru.js';

assert.equal(ROLLER_DEMO.length, 4, '4 başlangıç rolü olmalı');
assert.ok(SAHNELER.giris && SAHNELER.kiler && SAHNELER.kopru && SAHNELER.son, 'tüm ana sahneler mevcut olmalı');
assert.equal(Object.keys(SENARYOLAR_DEMO).length, 8, '8 interaktif senaryo (5 sistem) mevcut olmalı');
assert.equal(Object.keys(SISTEMLER).length, 5, '5 RPG sistemi tanımlı olmalı');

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

// 5 sistem zar çözücü kontrolleri
const pfKrit = sistemZarCoz('pf2e', ROLLER_DEMO[0], { yetenek: 'guc', zd: 12, basari: 'ok', basarisiz: 'no', gmDers: '', sonraki: 'son' }, 20);
assert.equal(pfKrit.kritik, true);
const ft = sistemZarCoz('fate', ROLLER_DEMO[1], { yetenek: 'cev', zd: 2, basari: 'ok', basarisiz: 'no', gmDers: '', sonraki: 'son' }, { zarlar: [1, 1, 0, 0] });
assert.equal(ft.basarili, true);
const cc = sistemZarCoz('d100', ROLLER_DEMO[2], { yetenek: 'zek', zd: 60, basari: 'ok', basarisiz: 'no', gmDers: '', sonraki: 'son' }, 10);
assert.equal(cc.kritik, true);
const vt = sistemZarAt('vampire', 5, 2);
assert.equal(vt.normaller.length + vt.acliklar.length, 5);
const aiPrompt = sistemTalimatiKur({ sistemId: 'vampire', defter: { karakter: 'Aylin', durum: 'Açlık 2', envanter: 'Hanımeli', notlar: 'Beyoğlu' } });
assert.ok(aiPrompt.includes('Aylin') && aiPrompt.includes('Açlık'));
assert.ok(kopyalaPaketiKur({ sistemId: '5e', defter: { karakter: 'Kaya' }, gecmis: [] }).includes('Kaya'));
assert.ok(hikayeMarkdownKur({ sistemId: 'fate', defter: { karakter: 'Deniz' }, gecmis: [{ rol: 'user', metin: 'Merhaba' }] }).includes('Deniz'));

console.log('test-ilk-oyun: OK (4 rol, 8 senaryo / 5 sistem, tam hafızalı AI GM)');
