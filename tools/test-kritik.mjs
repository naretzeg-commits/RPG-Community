import assert from 'node:assert/strict';
import { KRITIK_MOD, kritikCek, kritikHtml, kritikMetin } from '../assets/tools/kritik.js';

for (const mod of Object.keys(KRITIK_MOD)) {
  const k = kritikCek({ mod, rng: () => 0.4 });
  assert.ok(k.baslik.length > 3);
  assert.ok(!/\[[^\]]+\]/.test(kritikHtml(k)), 'HTML köşeli parantez içermemeli');
  assert.ok(kritikMetin(k).includes(k.baslik));
}
console.log('Kritik ve yaban büyü testi geçti');
