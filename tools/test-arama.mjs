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
// Ek ve yazım hatası toleransı
assert.ok(siteAra(indeks, 'tepegozun').some((x) => x.ad.includes('Tepegöz')), 'ek toleransı');
assert.ok(siteAra(indeks, 'sahmaran').some((x) => x.tur === 'Efsane' || x.ad.includes('Şahmeran')), 'yazım hatası toleransı');
assert.ok(siteAra(indeks, 'kulupleri', 'Kulüp').length >= 1, 'kulüpleri -> kulüp');
assert.ok(siteAra(indeks, 'kizkalesi', 'Efsane').length >= 1, 'efsane aranabilir');
assert.ok(siteAra(indeks, 'akdamar').some((x) => x.tur === 'Efsane'));
// Tam eşleşme, toleranslı eşleşmenin önünde gelir
assert.equal(siteAra(indeks, 'tepegoz')[0].ad.includes('Tepegöz'), true);
// Damerau-Levenshtein (bitişik harf yer değiştirme) & BM25 sıralaması
assert.ok(siteAra(indeks, 'albasit').some((x) => x.ad.includes('Albastı')), 'transposition toleransı (albasit -> Albastı)');
assert.ok(siteAra(indeks, 'firebal').some((x) => x.ad.includes('Fireball')), 'eksik harf toleransı (firebal -> Fireball)');
assert.ok(siteAra(indeks, 'vtt').some((x) => x.tur === 'Araç'), 'eş anlamlı/kısaltma (vtt)');

console.log(`arama testleri geçti (${indeks.length} kayıt)`);
