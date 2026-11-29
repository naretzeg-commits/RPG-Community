// Kullanım: node tools/test-evren.mjs  →  yazılı RP evren ve kural kitapçığı üreticisini denetler.
import assert from 'node:assert/strict';
import { evrenMetin, evrenHtml } from '../assets/tools/evren.js';

const m = evrenMetin({ ad: 'Anadolu 1240', tur: 'Ülke RP', kurallar: ['meta', 'gm'], ekKural: 'Haftada 2 tur', platform: 'discord' });
assert.ok(m.includes('## Anadolu 1240') && m.includes('Metagaming') && m.includes('Haftada 2 tur'));

const fb = evrenMetin({ ad: 'Balkanlar', platform: 'facebook' });
assert.ok(fb.includes('=== BALKANLAR ==='));

const h = evrenHtml({ ad: '<script>x</script>', catisma: '"><img src=x>' });
assert.ok(!h.includes('<script>') && !h.includes('<img'));

console.log('evren testleri geçti');
