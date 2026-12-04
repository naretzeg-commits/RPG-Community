import assert from 'node:assert/strict';
import { kartografiUret, MOD_KATEGORILER, STILLER, seedSayi } from '../assets/tools/kartografi.js';

assert.ok(Object.keys(STILLER).length >= 3, 'En az 3 çizim stili olmalı');
assert.equal(seedSayi('12345'), 12345);
assert.equal(seedSayi('kizil-kule'), seedSayi('kizil-kule'));

for (const [mod, kats] of Object.entries(MOD_KATEGORILER)) {
  assert.ok(Array.isArray(kats) && kats.length >= 4, `${mod} en az 4 kategori sunmalı`);
  for (const [kat] of kats) {
    const a = kartografiUret({ mod, seed: 4242, stil: 'parsomen', boyut: 'orta', kategori: kat });
    const b = kartografiUret({ mod, seed: 4242, stil: 'parsomen', boyut: 'orta', kategori: kat });
    assert.equal(a.svg, b.svg, `${mod}/${kat} deterministik olmalı`);
    assert.ok(a.svg.startsWith('<svg') && a.svg.endsWith('</svg>'), `${mod}/${kat} geçerli SVG dönmeli`);
    assert.ok(!a.svg.includes('<script'), `${mod}/${kat} SVG güvenli olmalı`);
    assert.ok(a.notlar.length >= 3, `${mod}/${kat} en az 3 GM notu üretmeli`);
  }
}

const orman = kartografiUret({ mod: 'magara', seed: 777, gorunum: 'orman' });
assert.ok(orman.svg.startsWith('<svg') && orman.notlar.length >= 3);
const ustKat = kartografiUret({ mod: 'bina', seed: 777, kat: 'ust', esya: false });
const zeminKat = kartografiUret({ mod: 'bina', seed: 777, kat: 'zemin', esya: true });
assert.notEqual(ustKat.svg, zeminKat.svg);

// Marching Squares kapalı kontur bütünlüğü (çapraz kesen kırık poligon olmamalı)
for (const seed of [477684, 101, 202, 303, 999]) {
  const r = kartografiUret({ mod: 'bolge', seed });
  const paths = [...r.svg.matchAll(/d="(M[^"]+Z)"/g)].map((x) => x[1]);
  for (const d of paths) {
    const sub = d.split('Z').filter((s) => s.trim().startsWith('M'));
    for (const s of sub) {
      const pts = s.replace(/M/g, '').trim().split(/[ L]+/).filter(Boolean).map((p) => p.split(',').map(Number));
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        const dist = Math.hypot(a[0] - b[0], a[1] - b[1]);
        assert.ok(dist < 40, `seed ${seed} konturu kırık (atlama: ${Math.round(dist)}px)`);
      }
    }
  }
}

console.log('test-kartografi: OK (6 modüler üretici + tüm kategoriler + kapalı kontur doğrulandı)');
