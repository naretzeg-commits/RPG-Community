import assert from 'node:assert/strict';
import { TASVIR_MEKANLARI, tasvirUret, tasvirHtml } from '../assets/tools/tasvir.js';

assert.equal(TASVIR_MEKANLARI.length, 8);
const t = tasvirUret({ mekan: TASVIR_MEKANLARI[0], rng: () => 0.1 });
assert.ok(t.paragraf.length > 40 && t.atmosfer.length > 10);
assert.ok(tasvirHtml(t).includes('Han ve Kervansaray'));
console.log('Sahne tasvir üretici testi geçti (8 mekân)');
