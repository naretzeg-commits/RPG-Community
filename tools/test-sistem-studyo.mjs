import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { HUB_SISTEMLER, STUDYO_SISTEMLER } from '../assets/tools/sistem-studyo-veri.js';
import { ozellikZarAt, sistemTuretilmis, sistemZarTesti, rastgeleVeri, veriKodla, veriCoz } from '../assets/tools/sistem-studyo.js';

// 1. 22 Masaüstü FRP + 18 Stüdyo bütünlüğü ve kapak dosyaları
assert.equal(HUB_SISTEMLER.length, 22, 'HUB_SISTEMLER 22 sistem içermeli');
assert.equal(Object.keys(STUDYO_SISTEMLER).length, 18, 'STUDYO_SISTEMLER 18 sistem içermeli');
for (const s of HUB_SISTEMLER) {
  const kapakYol = path.join('img', 'kulliyat', s.kapak);
  assert.ok(fs.existsSync(kapakYol), `Kapak eksik: ${kapakYol}`);
}

// 2. Tüm 18 stüdyo sistemi için üretim + formül + zar testi
let seed = 1;
const rng = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

for (const [id, s] of Object.entries(STUDYO_SISTEMLER)) {
  const v = rastgeleVeri(s, rng);
  assert.ok(v.ad && v.rol && v.ikincil, `${id} temel alanlar dolu olmalı`);
  assert.equal(Object.keys(v.oz).length, s.ozellikler.length, `${id} özellik sayısı eşleşmeli`);
  const tur = sistemTuretilmis(s, v);
  assert.equal(typeof tur.ozet, 'string');
  for (const o of s.ozellikler) {
    const sonuc = sistemZarTesti(s, o, v.oz[o.id], v.sayac, rng);
    assert.ok(sonuc.includes(o.ad), `${id} zar sonucu özellik adını içermeli`);
  }
}

// 3. Kritik sistem formülleri
const coc = STUDYO_SISTEMLER['call-of-cthulhu'];
const cocTur = sistemTuretilmis(coc, { oz: { CON: 60, SIZ: 70, POW: 55, STR: 50 } });
assert.equal(cocTur.otomatikSayac.hp, 13);
assert.equal(cocTur.otomatikSayac.mp, 11);
assert.equal(cocTur.otomatikSayac.san, 55);

const cp = STUDYO_SISTEMLER['cyberpunk-red'];
const cpTur = sistemTuretilmis(cp, { oz: { BODY: 6, WILL: 6, EMP: 7 } });
assert.equal(cpTur.otomatikSayac.hp, 40);
assert.equal(cpTur.otomatikSayac.hum, 70);

const tr = STUDYO_SISTEMLER['traveller'];
const trTur = sistemTuretilmis(tr, { oz: { STR: 7, DEX: 10, END: 11, INT: 12, EDU: 8, SOC: 9 } });
assert.ok(trTur.ozet.includes('7ABC89'), `Traveller Hex UPP hatalı: ${trTur.ozet}`);

const alien = STUDYO_SISTEMLER['alien-rpg'];
const alienPanik = sistemZarTesti(alien, alien.ozellikler[0], 3, { stress: 2 }, () => 0.01);
assert.ok(alienPanik.includes('PANİK TESTİ'), `Alien stres 1 panik tetiklemeli: ${alienPanik}`);

// 4. UTF-8 Türkçe paylaşım kodlama / çözme
const ornek = { ad: 'Şahin Yağız', not: 'İğne, ışık, çığlık, öfke, ümit' };
const cozulen = veriCoz(veriKodla(ornek));
assert.deepEqual(cozulen, ornek);

// 5. Özellik zar sınırları
assert.ok([4, 6, 8, 10, 12].includes(ozellikZarAt('die', rng)));

console.log('22 Masaüstü FRP Stüdyosu testi geçti (22 kapak, 18 motor, formüller, UTF-8 paylaşım)');
