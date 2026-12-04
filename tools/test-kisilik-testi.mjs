import assert from 'node:assert/strict';
import { ALIGNMENTLAR, SINIFLAR, SORULAR, sonucHesapla, kodCoz, uyumHesapla, paylasimMetni, aiPromptUret } from '../assets/tools/kisilik-testi.js';

assert.equal(Object.keys(SINIFLAR).length, 12, '12 D&D 5e sınıfı olmalı');
assert.equal(Object.keys(ALIGNMENTLAR).length, 9, '9 alignment olmalı');
assert.equal(SORULAR.length, 10, '10 senaryo sorusu olmalı');

for (const s of Object.values(SINIFLAR)) {
  assert.equal(s.altSiniflar.length, 2, `${s.id} için 2 alt sınıf olmalı`);
  assert.ok(s.guclu.length >= 2 && s.kor.length >= 2, `${s.id} güçlü ve kör noktalar`);
}
for (const q of SORULAR) {
  assert.equal(q.secenekler.length, 4, `${q.id} 4 seçenek içermeli`);
}

// Tüm 0. seçenekler / tüm 3. seçenekler deterministik geçerli sonuç üretmeli
const r0 = sonucHesapla(Array(10).fill(0));
const r3 = sonucHesapla(Array(10).fill(3));
assert.ok(r0.sinif && r0.altSinif && r0.alignment);
assert.ok(r3.sinif && r3.altSinif && r3.alignment);
assert.notEqual(r0.kod, r3.kod, 'farklı cevaplar farklı profil üretmeli');

// Kod çözme ve arkadaş uyumu
const cozulen = kodCoz(r0.kod);
assert.ok(cozulen && cozulen.sinif.id === r0.sinif.id && cozulen.alignment.kod === r0.alignment.kod);
assert.equal(kodCoz('gecersiz-9-xx'), null);

const uyum = uyumHesapla(r0, r3);
assert.ok(uyum && uyum.etiket && uyum.anlasma && uyum.tamamlama && uyum.surtusme);

// Paylaşım metni ve AI prompt
assert.ok(paylasimMetni(r0, 'https://rpgcommunity.live/araclar/kisilik-testi/?k=' + r0.kod).includes(r0.sinif.ad));
assert.ok(aiPromptUret(r0).includes(r0.altSinif.ad) && aiPromptUret(r0).includes(r0.alignment.en));

console.log('kisilik-testi testleri geçti (12 sınıf, 24 alt sınıf, 9 alignment, 10 senaryo)');
