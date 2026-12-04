import assert from 'node:assert/strict';
import { STILLER, kartografiUret } from '../assets/tools/kartografi.js';

assert.ok(STILLER.parsomen && STILLER.blueprint && STILLER.karanlik);
for (const mod of ['zindan', 'sehir', 'bolge', 'magara']) {
  const r1 = kartografiUret({ mod, seed: 4242, stil: 'parsomen', boyut: 'orta' });
  const r2 = kartografiUret({ mod, seed: 4242, stil: 'parsomen', boyut: 'orta' });
  assert.ok(r1.svg.startsWith('<svg') && r1.svg.includes('</svg>'), `${mod} geçerli SVG üretmeli`);
  assert.equal(r1.baslik, r2.baslik, `${mod} deterministik tohumla aynı başlığı üretmeli`);
  assert.ok(r1.notlar.length >= 3, `${mod} oda/yerleşim notları üretmeli`);
  assert.ok(!/<script|javascript:/i.test(r1.svg), `${mod} güvenli SVG`);
}
console.log('test-kartografi: OK (4 mod: zindan, sehir, bolge, magara)');
