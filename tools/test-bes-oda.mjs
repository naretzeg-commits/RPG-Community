import assert from 'node:assert/strict';
import { ZINDAN_TEMALARI, TOPOLOJILER, besOdaUret, besOdaHaritaSvg, besOdaHtml, besOdaMetin, kilitDogrula } from '../assets/tools/bes-oda.js';

assert.ok(ZINDAN_TEMALARI.length >= 6);

// Tüm topolojilerde kilit-anahtar döngüsü çözülebilir olmalı
for (const [id, topo] of Object.entries(TOPOLOJILER)) {
  const d = kilitDogrula(topo.baglantilar, topo.anahtarOda, topo.kilitOda);
  assert.equal(d.cozulebilir, true, `Topoloji çözülebilir değil: ${id}`);
  const z = besOdaUret(ZINDAN_TEMALARI[0], { topoloji: id, kademe: 2, tohum: 1 });
  assert.ok(z.oda1 && z.oda5);
  assert.equal(z.kilitDongusu.cozulebilir, true);
  assert.ok(besOdaHaritaSvg(z).includes('<svg'));
}

const z = besOdaUret(ZINDAN_TEMALARI[0]);
assert.ok(besOdaHtml(z).includes('5 Odalı Zindan'));
assert.ok(besOdaHtml(z).includes('Kilit &amp; Anahtar Döngüsü'));
assert.ok(besOdaMetin(z).includes('Zirve Çatışması'));
console.log('5 odalı zindan testi geçti');
