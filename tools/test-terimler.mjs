// Kullanım: node tools/test-terimler.mjs  →  sözlüğün beklenen çevirilerini kontrol eder, hata varsa 1 ile çıkar.
import assert from 'node:assert/strict';
import { trTerim, terimle } from '../assets/tools/terimler.js';

const beklenen = [
  ['İnce Kılıç (Rapier): +5 to hit, 1d8+3 delici hasar (5 ft)', 'İnce Kılıç (Rapier): isabet +5, 1d8+3 delici hasar (1,5 m)'],
  ['Hafif Arbalet: +4 to hit, 1d8+2 delici hasar (80/320 ft)', 'Hafif Arbalet: isabet +4, 1d8+2 delici hasar (24/96 m)'],
  ['Sacred Flame: DEX Save, 2d8 radiant hasar (60 ft)', 'Sacred Flame: ÇEV kurtarması, 2d8 ışıldayan hasar (18 m)'],
  ['Spell Save DC 13 • Büyü Saldırısı +5', 'Büyü kurtarma ZD 13 • Büyü Saldırısı +5'],
  ['Persuasion (İkna) +5', 'İkna +5'],
  ['Human (İnsan)', 'İnsan'],
  ['Lawful Good (Kuralcı İyi)', 'Kuralcı İyi'],
  ['Küçük (Small)', 'Küçük'],
  ['Kutsal Gürz (Mace): +5 to hit, 1d6+3 ezici + 1d4 radiant (5 ft)', 'Kutsal Gürz (Mace): isabet +5, 1d6+3 ezici + 1d4 ışıldayan hasar (1,5 m)'],
  ['CHA +5', 'KAR +5'],
  ['Darkvision 60 ft', 'Karanlık görüş 18 m'],
  ['Spell Scroll: Shield (Lv 1)', 'Büyü parşömeni: Shield (1. seviye)'],
  ['1. Seviye (4 slot): Shield, Mage Armor', '1. Seviye (4 yuva): Shield, Mage Armor'],
  ['DC 15 DEX Save atar', 'ZD 15 ÇEV kurtarması atar'],
  ['Potion of Healing', 'İyileştirme İksiri (Potion of Healing)'],
  ['Uzun Kılıç (Longsword): +5 to hit, 1d8+3 kesici hasar (5 ft) — Multiattack (2x)', 'Uzun Kılıç (Longsword): isabet +5, 1d8+3 kesici hasar (1,5 m) — Çoklu Saldırı (2x)'],
];
for (const [girdi, cikti] of beklenen) assert.equal(trTerim(girdi), cikti, girdi);
assert.equal(terimle({ id: 'npc-1 to hit', x: ['CHA +5'] }).id, 'npc-1 to hit'); // id'ye dokunulmaz
console.log(`${beklenen.length + 1} terim denetimi geçti`);
