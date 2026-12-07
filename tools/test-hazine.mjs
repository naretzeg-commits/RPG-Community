// Kullanım: node tools/test-hazine.mjs  →  CR'ye göre ağırlıklı hazine ve nadirlik dağılımını denetler.
import assert from 'node:assert/strict';
import { generateDonjonHoard, RARITY_WEIGHTS_BY_TIER } from '../assets/tools/loot.js';

const h1 = generateDonjonHoard({ level: 2, count: 2, mode: 'hoard' });
assert.equal(h1.tier, 1);
assert.equal(h1.totalGp, h1.coinGp + h1.valGp + h1.itemGp);
assert.ok(h1.coinWeightKg >= 0);
assert.ok(h1.items.every((i) => i.rarity && i.rarityLabel));

const h4 = generateDonjonHoard({ level: 19, count: 2, mode: 'hoard' });
assert.equal(h4.tier, 4);
assert.ok(h4.totalGp > h1.totalGp, 'Kademe 4 hazinesi Kademe 1 hazinesinden büyük olmalı');
assert.ok(RARITY_WEIGHTS_BY_TIER[4].legendary > 0);
assert.equal(RARITY_WEIGHTS_BY_TIER[1].legendary, 0);

console.log('hazine testleri geçti');
