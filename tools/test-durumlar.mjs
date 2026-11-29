import assert from 'node:assert/strict';
import { DURUMLAR_SRD, YORGUNLUK, durumSuz, durumKartHtml } from '../assets/tools/durumlar.js';

assert.equal(DURUMLAR_SRD.length, 14, '14 SRD durumu olmalı');
assert.equal(YORGUNLUK.length, 6, '6 yorgunluk seviyesi olmalı');
assert.ok(durumSuz('felç').length >= 1);
assert.ok(durumKartHtml().includes('Yorgunluk'));
console.log('SRD durumlar testi geçti (14 durum + 6 yorgunluk)');
