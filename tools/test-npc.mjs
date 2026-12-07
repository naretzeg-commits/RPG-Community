// Kullanım: node tools/test-npc.mjs  →  NPC 5e statblock matematiği, zırh/beceri/pasif algı ve tutarlılık motorunu denetler.
import assert from 'node:assert/strict';
import { generateDnd5eNpc, rerollNpcTrait } from '../assets/tools/npc.js';

const mod = (s) => Math.floor((s - 10) / 2);

// 1. Heavy armor (guard_captain) DEX bonusu eklememeli, Pasif Algı doğru hesaplanmalı
const muhafiz = generateDnd5eNpc({ role: 'guard_captain', race: 'Elf (Orman/Yüce)', cr: '3' });
assert.equal(muhafiz.ac, 16, 'Ağır zırhta ÇEV bonusu ZS artırmamalı');
const beklenenPasif = 10 + mod(muhafiz.stats.WIS) + muhafiz.profBonus;
assert.equal(muhafiz.passivePerception, beklenenPasif);
assert.ok(muhafiz.senses.includes(`Pasif Algı ${beklenenPasif}`));

// 2. Beceri düzenleyicisi kendi yeteneğinden hesaplanmalı (Perception -> WIS, Athletics -> STR)
const percLine = muhafiz.skills.find((s) => s.startsWith('Perception'));
const beklenenPerc = mod(muhafiz.stats.WIS) + muhafiz.profBonus;
assert.ok(percLine.endsWith(beklenenPerc >= 0 ? `+${beklenenPerc}` : `${beklenenPerc}`), `Perception yanlış: ${percLine}`);

// 3. Küçük ırk can zarı d6 olmalı
const bucukluk = generateDnd5eNpc({ role: 'innkeeper', race: 'Halfling (Buçukluk)', cr: '1' });
assert.ok(bucukluk.hitDiceFormula.includes('d6'), `Buçukluk d6 kullanmalı: ${bucukluk.hitDiceFormula}`);

// 4. Motivasyon, bağ, kusur ve tutarlılık notu dolu gelmeli
assert.ok(muhafiz.motivation && muhafiz.bond && muhafiz.flaw && muhafiz.coherenceNote);
assert.ok(rerollNpcTrait('motivation', 'martial').length > 10);

console.log('npc testleri geçti');
