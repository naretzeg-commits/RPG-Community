import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TEMA_PAKETLERI, paketUret, paketHtml, paketMarkdown } from '../assets/tools/paket.js';

const bestiyer = JSON.parse(readFileSync('data/varliklar.json', 'utf8')).map((v) => ({
  slug: v.slug, ad: v.ad, mitoloji: v.mitoloji, ozet: v.ozet,
  cr: (v.istatistik.satirlar.find(([a]) => a === 'Zorluk')?.[1] || '1').split(' ')[0],
}));

assert.equal(TEMA_PAKETLERI.length, 5);
const p = paketUret({ temaId: 'kuzey', bestiyer, rng: () => 0.2 });
assert.equal(p.varliklar.length, 3);
assert.ok(p.varliklar.every((v) => v.mitoloji === 'İskandinav'));
assert.ok(paketHtml(p).includes('Kuzey Fırtınası'));
assert.ok(paketMarkdown(p).includes(p.kasaba.ad));
console.log('Hazır tema paketi testi geçti (5 tema)');
