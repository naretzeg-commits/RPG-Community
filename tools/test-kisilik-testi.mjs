import { MUHURLER, hatiraBul } from '../assets/tools/oyun-muhru.js';
import { REPLIKLER, KARSILIK, ilkSoz } from '../assets/tools/oyun-replikleri.js';
import { durumBaslat, secenekDurumu } from '../assets/tools/senaryo-motoru.js';
import { sistemRolleri } from '../assets/tools/ilk-oyun-akis.js';
import { SENARYOLAR_DEMO } from '../assets/tools/ilk-oyun.js';
import assert from 'node:assert/strict';
import {
  EKSENLER, ROLLER, YONELIMLER, ALIGNMENTLAR, SINIFLAR, SORULAR,
  testKaydiCoz, sahneSorusu, maceraOner, kararIzi,
  sonucHesapla, kodCoz, uyumHesapla, paylasimMetni, aiPromptUret,
} from '../assets/tools/kisilik-testi.js';
import { monteCarloCalistir } from './monte-carlo-kisilik.mjs';

import { readFileSync } from 'node:fs';
import { SORU_HAMLELERI } from '../assets/tools/kisilik-hamleleri.js';
import { hamleler } from '../assets/tools/oyun-masasi.js';

const pullar = readFileSync(new URL('../img/sahne/emanetler.svg', import.meta.url), 'utf8');
assert.equal(new Set(SORULAR.map(s => s.gorsel)).size, SORULAR.length);
for (const q of SORULAR) {
  assert.ok(REPLIKLER[q.id], q.id);
  assert.equal(new Set(KARSILIK[q.id]).size, q.secenekler.length, q.id);
  assert.ok(KARSILIK[q.id].every(s => s.trim()), q.id);
  assert.equal(ilkSoz(q.id, () => undefined), REPLIKLER[q.id][2]);
  const nesneler = SORU_HAMLELERI[q.id];
  assert.equal(nesneler.length, q.secenekler.length, q.id);
  assert.ok(q.sanatci && q.sanatciUrl.startsWith('https://'), q.id);
  for (const [i, [pul, fiil]] of nesneler.entries()) {
    assert.ok(pullar.includes('<symbol id="' + pul + '"'), q.id + ' ' + pul);
    assert.ok(fiil && fiil.length <= 10, q.id + ' ' + fiil);
    const html = hamleler(nesneler, q.secenekler, i);
    assert.equal((html.match(/data-hamle=/g) || []).length, 4);
    assert.equal((html.match(/aria-pressed="true"/g) || []).length, 1);
    assert.match(html, new RegExp('data-hamle="' + i + '"[^>]+aria-pressed="true"'));
  }
}

// 1. Yapısal doğrulamalar
assert.equal(Object.keys(SINIFLAR).length, 12, '12 D&D 5e sınıfı olmalı');
assert.equal(Object.keys(YONELIMLER).length, 9, '9 yönelim olmalı');
assert.equal(ALIGNMENTLAR, YONELIMLER, 'ALIGNMENTLAR geriye dönük takma adı korunmalı');
assert.equal(EKSENLER.length, 6, '6 davranış ekseni olmalı');
assert.ok(SORULAR.length >= 16 && SORULAR.length <= 20, `16-20 arası soru olmalı, bulunan: ${SORULAR.length}`);

for (const s of Object.values(SINIFLAR)) {
  assert.equal(s.altSiniflar.length, 2, `${s.id} için 2 alt sınıf olmalı`);
  assert.ok(s.guclu.length >= 2 && s.kor.length >= 2, `${s.id} güçlü ve kör noktalar`);
  assert.ok(ROLLER[s.rol], `${s.id} geçerli bir parti rolüne sahip olmalı`);
  for (const e of EKSENLER) {
    assert.equal(typeof s.vektor?.[e.id], 'number', `${s.id}.vektor.${e.id} sayısal olmalı`);
  }
}

for (const q of SORULAR) {
  assert.equal(q.secenekler.length, 4, `${q.id} 4 seçenek içermeli`);
  for (const sec of q.secenekler) {
    assert.ok(sec.metin && sec.tepki, `${q.id} seçenek metni ve tepkisi dolu olmalı`);
    assert.ok(sec.v && typeof sec.duzen === 'number' && typeof sec.etik === 'number', `${q.id} eksen ve yönelim ağırlıkları eksiksiz olmalı`);
  }
}

// 2. Deterministik uç yanıtlar, güven yüzdesi ve eksen skorları
const r0 = sonucHesapla(Array(SORULAR.length).fill(0));
const r3 = sonucHesapla(Array(SORULAR.length).fill(3));
assert.ok(r0.sinif && r0.altSinif && r0.yonelim && r0.partiRolu);
assert.ok(r3.sinif && r3.altSinif && r3.yonelim && r3.partiRolu);
assert.notEqual(r0.kod, r3.kod, 'farklı cevaplar farklı profil üretmeli');
assert.ok(r0.guven >= 45 && r0.guven <= 98, `güven yüzdesi aralıkta olmalı: ${r0.guven}`);
assert.ok(r0.duzenSkor >= -100 && r0.duzenSkor <= 100, 'düzen skoru [-100, 100]');
assert.ok(r0.etikSkor >= -100 && r0.etikSkor <= 100, 'etik skoru [-100, 100]');
for (const e of EKSENLER) {
  const y = r0.eksenler[e.id];
  assert.ok(y >= 0 && y <= 100, `eksen ${e.id} 0-100 aralığında olmalı`);
}

// 3. Kod çözme (yeni 5 parçalı + eski 3 parçalı geriye dönük format)
const cozulen = kodCoz(r0.kod);
assert.ok(cozulen && cozulen.sinif.id === r0.sinif.id && cozulen.yonelim.kod === r0.yonelim.kod);
assert.equal(cozulen.duzenSkor, r0.duzenSkor);
assert.equal(cozulen.etikSkor, r0.etikSkor);

const eskiFormat = kodCoz('paladin-0-lg');
assert.ok(eskiFormat && eskiFormat.sinif.id === 'paladin' && eskiFormat.yonelim.kod === 'lg');
assert.equal(kodCoz('gecersiz-9-xx'), null);

// 4. Arkadaş uyumu
const uyum = uyumHesapla(r0, r3);
assert.ok(uyum && uyum.etiket && uyum.anlasma && uyum.tamamlama && uyum.surtusme && uyum.masaNotu);
assert.ok(uyum.puan >= 25 && uyum.puan <= 98, `uyum puanı aralıkta olmalı: ${uyum.puan}`);
assert.ok(uyum.rolUyumu >= 0 && uyum.etikUyumu >= 0 && uyum.taktikDenge >= 0);

// 5. Paylaşım metni ve AI prompt
const paylas = paylasimMetni(r0, 'https://rpgcommunity.live/araclar/kisilik-testi/?k=' + r0.kod);
assert.ok(paylas.includes(r0.sinif.ad) && paylas.includes(r0.yonelim.ad));
const prompt = aiPromptUret(r0);
assert.ok(prompt.includes(r0.altSinif.ad) && prompt.includes(r0.yonelim.en) && prompt.includes(r0.partiRolu.ad));

// 6. Monte Carlo regresyon testi (10.000 rastgele + 12 sınıf + 9 yönelim arketipi)
const mc = monteCarloCalistir(10000, 20261207);

for (const [sid, adet] of Object.entries(mc.sinifSayac)) {
  const oran = (adet / mc.n) * 100;
  assert.ok(oran >= 4.0 && oran <= 14.0, `Sınıf dağılımı bozuldu: ${sid} = %${oran.toFixed(2)} (beklenen %4–%14)`);
  assert.ok(mc.sinifArketip[sid].eslesti, `Sınıf arketipi ulaşılamaz: ${sid} -> ${mc.sinifArketip[sid].sonuc}`);
}

for (const [kod, adet] of Object.entries(mc.yonelimSayac)) {
  const oran = (adet / mc.n) * 100;
  assert.ok(oran >= 5.0 && oran <= 18.0, `Yönelim dağılımı bozuldu: ${kod} = %${oran.toFixed(2)} (beklenen %5–%18)`);
  assert.ok(mc.yonelimArketip[kod].eslesti, `Yönelim arketipi ulaşılamaz: ${kod} -> ${mc.yonelimArketip[kod].sonuc}`);
}

const alt0Oran = (mc.altSayac[0] / mc.n) * 100;
assert.ok(alt0Oran >= 35 && alt0Oran <= 65, `Alt sınıf dengesi bozuldu: alt0 = %${alt0Oran.toFixed(1)}`);


// Önceki sürümün kayıtları, seçimi değiştirme ve yarım kalan tepkiler.
assert.equal(testKaydiCoz({ cevaplar: [3, 1] }).adim, 2);
assert.equal(testKaydiCoz({ cevaplar: [3, 1], adim: 1 }).tepki, SORULAR[1].secenekler[1].tepki);
for (const bozuk of [null, {}, { cevaplar: [null] }, { cevaplar: [-1] }, { cevaplar: [4] },
  { cevaplar: ['1'] }, { cevaplar: [0], adim: 2 }, { cevaplar: Array(19).fill(0) }]) {
  assert.equal(testKaydiCoz(bozuk), null);
}
const yankilar = new Set();
for (const [i, soru] of SORULAR.entries()) {
  for (const [j, secim] of soru.secenekler.entries()) {
    assert.ok(secim.iz && secim.tepki);
    if (!secim.yanki) continue;
    const c = Array(i + 1).fill(0);
    c[i] = j;
    const hedefler = SORULAR.filter((_, n) => n > i && sahneSorusu(n, c).startsWith(secim.yanki));
    assert.equal(hedefler.length, 1, soru.id);
    yankilar.add(secim.yanki);
  }
}
assert.equal(yankilar.size, 36);
for (const sinif of Object.values(SINIFLAR)) {
  const onerilen = maceraOner(sinif);
  assert.ok(SENARYOLAR_DEMO[onerilen.id]);
  assert.equal(onerilen.yol, '../ilk-oyun/?senaryo=' + onerilen.id + '#io-sahne-kutu');
}
const etkiler = new Set();
for (let t = 0; t < 32; t++) {
  const c = t === 0 ? Array.from('000202002122320013', Number)
    : SORULAR.map((_, i) => (t + Math.floor(i * t / 6)) % 4);
  const once = [...c];
  const iz = kararIzi(c);
  assert.deepEqual(c, once);
  assert.ok(testKaydiCoz({ cevaplar: c }).bitti);
  const asil = sonucHesapla(c).sinif.id;
  const sonSinif = (i, j) => sonucHesapla(c.map((v, k) => k === i ? j : v)).sinif.id;
  etkiler.add(iz.degisti);
  if (iz.degisti) {
    assert.notEqual(iz.sinif, asil);
    assert.equal(sonSinif(iz.i, iz.j), iz.sinif);
    assert.ok(iz.metin.includes(SORULAR[iz.i].secenekler[iz.j].metin));
  } else {
    for (const [i, soru] of SORULAR.entries()) {
      for (const j of soru.secenekler.keys()) assert.equal(sonSinif(i, j), asil);
    }
  }
}
assert.equal(etkiler.size, 2);


// Her öneri gerçekten başlangıçta erişilebilir olmalı ve doğru rolü tarif etmeli.
const oneriler = new Set();
const esliSorular = new Set();
for (const sinif of Object.values(SINIFLAR)) {
  for (const i of [0, 1]) {
    const m = maceraOner(sinif, i);
    const sen = SENARYOLAR_DEMO[m.id];
    const rol = sistemRolleri(sen.sistem).find(x => x.id === m.rol);
    const secim = sen.sahneler.giris.secenekler.find(o => o.id === m.secim);
    assert.ok(secim && rol && m.hamle.startsWith(rol.ad + ' rolünde '), sinif.id);
    assert.ok(secenekDurumu(durumBaslat(sen, rol), secim).acik);
    assert.ok(rol.bonus[secim.yetenek] > 0);
    oneriler.add(m.hamle);
  }
  for (const diger of Object.values(SINIFLAR)) {
    const bir = kodCoz(sinif.id + '-0-lg');
    const iki = kodCoz(diger.id + '-1-cn-m47-p8');
    const a = uyumHesapla(bir, iki);
    const b = uyumHesapla(iki, bir);
    assert.equal(a.masaNotu, b.masaNotu);
    assert.ok(a.masaNotu && a.masaNotu.length > 30);
    esliSorular.add(a.masaNotu);
  }
}
assert.equal(oneriler.size, 24);
assert.equal(esliSorular.size, 15);

// Kullanıcının elinde tam cevaplar, arkadaşında yalnız paylaşım kodu var.
let tohum = 222;
const denek = () => sonucHesapla(SORULAR.map(() => {
  tohum = (Math.imul(tohum, 1664525) + 1013904223) >>> 0;
  return tohum >>> 30;
}));
for (let n = 0; n < 200; n++) {
  const x = denek(), y = denek();
  const a = uyumHesapla(x, kodCoz(y.kod));
  const b = uyumHesapla(y, kodCoz(x.kod));
  for (const k of ['puan', 'rolUyumu', 'etikUyumu', 'taktikDenge', 'etiket', 'masaNotu']) {
    assert.equal(a[k], b[k], x.kod + ' / ' + y.kod + ' · ' + k);
  }
  assert.equal(uyumHesapla(x, kodCoz(x.kod)).etikUyumu, 100);
}

const emanetler = Object.values(MUHURLER).filter(m => m.donus);
assert.equal(emanetler.length, 4);
for (const [i, q] of SORULAR.entries()) {
  const m = MUHURLER[q.id];
  if (!m) continue;
  assert.ok(SORULAR.findIndex(x => x.id === m.donus) > i);
  assert.equal(hatiraBul(m.donus, []), undefined);
  assert.equal(hatiraBul(m.donus, emanetler), m);
}

for (const id of ['gece-sarayi', 'dar-gecit-savasi', 'tuhaf-ev', 'kemik-bekci']) {
  const sozler = [0, 1, 2, 3].map(yanit => ilkSoz(id, eski => {
    const sira = SORULAR.findIndex(q => q.id === eski);
    assert.ok(sira >= 0 && sira < SORULAR.findIndex(q => q.id === id));
    return yanit;
  }));
  assert.equal(new Set(sozler).size, 4, id);
}

console.log(`kisilik-testi testleri geçti (12 sınıf, 24 alt sınıf, 9 yönelim, ${SORULAR.length} senaryo, 10.000 Monte Carlo dengeli)`);
