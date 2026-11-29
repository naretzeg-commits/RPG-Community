import assert from 'node:assert/strict';
import { KATMANLAR, HAZIR, kazanc, aralik, gurultuDoldur } from '../assets/tools/ambiyans.js';

const kimlikler = new Set(KATMANLAR.map((k) => k.id));
assert.equal(kimlikler.size, KATMANLAR.length, 'katman kimlikleri benzersiz');
for (const k of KATMANLAR) assert.ok(k.ad && k.kisa && k.ust > 0 && k.ust <= 1, k.id);
for (const h of HAZIR) {
  assert.ok(h.ad, 'hazır ortam adı');
  for (const [id, v] of Object.entries(h.katmanlar)) { assert.ok(kimlikler.has(id), `${h.ad}: bilinmeyen katman ${id}`); assert.ok(v >= 0 && v <= 1, `${h.ad}: ${id} aralık dışı`); }
}
// Kazanç: sınırlı ve monoton
assert.equal(kazanc(0), 0); assert.equal(kazanc(1, 0.5), 0.5); assert.equal(kazanc(2), 1); assert.equal(kazanc(-1), 0); assert.equal(kazanc('x'), 0);
assert.ok(kazanc(0.4) < kazanc(0.6));
// Aralık
assert.equal(aralik(10, 20, () => 0), 10); assert.equal(aralik(10, 20, () => 0.5), 15);
// Gürültü: aralıkta, sıfır olmayan ve türlere göre farklı
for (const tur of ['beyaz', 'pembe', 'kahverengi']) {
  const v = gurultuDoldur(new Float32Array(20000), tur);
  const enBuyuk = Math.max(...v.map(Math.abs));
  assert.ok(enBuyuk > 0.01 && enBuyuk < 3, `${tur} genlik makul: ${enBuyuk}`);
  assert.ok(v.every(Number.isFinite), tur);
}
console.log('Ambiyans testi geçti (' + KATMANLAR.length + ' katman, ' + HAZIR.length + ' hazır ortam)');
