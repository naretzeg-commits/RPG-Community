import assert from 'node:assert/strict';
import { kampPlanla, kampHtml, kampMetin } from '../assets/tools/kamp.js';

const k = kampPlanla({ oyuncular: ['Torin', 'Elara', 'Kaya'], bolge: 'yaban', rng: () => 0.7 });
assert.equal(k.vardiyalar.length, 4);
assert.equal(k.kumanya, 3);
assert.equal(k.suLitre, 12);
assert.ok(!/\[[^\]]+\]/.test(kampHtml(k)), 'HTML köşeli parantez içermemeli');
assert.ok(kampMetin(k).includes('Torin'));
console.log('Kamp ve nöbet testi geçti');
