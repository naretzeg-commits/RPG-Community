import assert from 'node:assert/strict';
import { PF2E_TERIMLER, pf2eSuz, pf2eSatirHtml } from '../assets/tools/pf2e.js';

assert.equal(PF2E_TERIMLER.length, 30, '30 PF2e terimi olmalı');
assert.ok(pf2eSuz('üç eylem').length >= 1);
assert.ok(pf2eSuz('off-guard').length >= 1);
assert.ok(pf2eSatirHtml(PF2E_TERIMLER[0]).includes('rows__name'));
console.log('Pathfinder 2e rehberi testi geçti (30 terim)');
