// Kullanım: node tools/test-karsilasma.mjs  →  SRD karşılaşma zorluğu hesabını denetler.
import assert from 'node:assert/strict';
import { carpan, hesapla } from '../assets/tools/karsilasma.js';

assert.equal(carpan(1), 1);
assert.equal(carpan(2), 1.5);
assert.equal(carpan(4), 2);
assert.equal(carpan(8), 2.5);

// 4 tane 1. seviye oyuncu (eşikler: 100, 200, 300, 400) karşısında 1 adet CR 1 (200 TP) → Orta
const r1 = hesapla({ oyuncuSayisi: 4, seviye: 1, dusmanlar: [{ cr: '1', adet: 1 }] });
assert.equal(r1.derece, 'Orta');
assert.equal(r1.hamTp, 200);
assert.equal(r1.kisiBasiTp, 50);

// 2 adet CR 1 (400 ham * 1.5 = 600 >= 400) → Ölümcül
const r2 = hesapla({ oyuncuSayisi: 4, seviye: 1, dusmanlar: [{ cr: '1', adet: 2 }] });
assert.equal(r2.derece, 'Ölümcül');
assert.equal(r2.duzeltilmisTp, 600);

// Boş liste
assert.equal(hesapla({ oyuncuSayisi: 4, seviye: 5, dusmanlar: [] }).derece, 'Düşman eklenmedi');

console.log('karsilasma testleri geçti');
