import assert from 'node:assert/strict';
import { kartografiUret, STILLER, seedSayi } from '../assets/tools/kartografi.js';

assert.ok(Object.keys(STILLER).length >= 3, 'En az 3 çizim stili olmalı');
assert.equal(seedSayi('12345'), 12345);
assert.equal(seedSayi('kizil-kule'), seedSayi('kizil-kule'));

for (const mod of ['bolge', 'sehir', 'koy', 'magara', 'zindan', 'bina']) {
  const a = kartografiUret({ mod, seed: 4242, stil: 'parsomen', boyut: 'orta' });
  const b = kartografiUret({ mod, seed: 4242, stil: 'parsomen', boyut: 'orta' });
  assert.equal(a.svg, b.svg, `${mod} aynı seed ile deterministik olmalı`);
  assert.ok(a.svg.startsWith('<svg') && a.svg.endsWith('</svg>'), `${mod} geçerli SVG dönmeli`);
  assert.ok(!a.svg.includes('<script'), `${mod} SVG içinde script olmamalı`);
  assert.ok(a.baslik.length > 2, `${mod} başlığı dolu olmalı`);
  assert.ok(Array.isArray(a.notlar) && a.notlar.length >= 3, `${mod} en az 3 Türkçe GM notu üretmeli`);
}

// Orman Açıklığı (Glade) + Çok Katlı Bina (Dwellings)
const orman = kartografiUret({ mod: 'magara', seed: 777, gorunum: 'orman' });
assert.ok(orman.svg.startsWith('<svg') && orman.notlar.length >= 3, 'Orman açıklığı geçerli olmalı');
const ustKat = kartografiUret({ mod: 'bina', seed: 777, kat: 'ust', esya: false });
const zeminKat = kartografiUret({ mod: 'bina', seed: 777, kat: 'zemin', esya: true });
assert.notEqual(ustKat.svg, zeminKat.svg, 'Bina katları farklı iç plan üretmeli');

console.log('test-kartografi: OK (6 mod: bolge, sehir, koy, magara/orman, zindan, bina)');
