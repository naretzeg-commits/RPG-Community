// Kullanım: node tools/test-arama.mjs  →  site geneli arama motorunu ve indeksini denetler.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { siteAra } from '../assets/tools/arama.js';

const indeks = JSON.parse(readFileSync('data/arama-indeks.json', 'utf8'));
assert.ok(indeks.length >= 150, `indeks en az 150 kayıt olmalı, şu an ${indeks.length}`);

assert.ok(siteAra(indeks, 'tepegoz').some((x) => x.tur === 'Bestiyer' && x.ad.includes('Tepegöz')));
assert.ok(siteAra(indeks, 'ates topu').some((x) => x.tur === 'Büyü' && x.ad.includes('Fireball')));
assert.ok(siteAra(indeks, 'istanbul', 'Kulüp').length >= 1);
assert.ok(siteAra(indeks, 'metagaming', 'Sözlük').length === 1);
assert.equal(siteAra(indeks, 'bulunmayan-xyz-999').length, 0);

console.log(`arama testleri geçti (${indeks.length} kayıt)`);
