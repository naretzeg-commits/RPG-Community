import assert from 'node:assert/strict';
import { ORNEK_MASALAR, GERI_BILDIRIM_SABLONU, masaEkle, masaSil, masaKapiListesiHtml } from '../assets/tools/masa-plani.js';

let l = masaEkle([...ORNEK_MASALAR], { ad: 'Masa 3', sistem: 'Fate', gm: 'Ali', kontenjan: 4 });
assert.equal(l.length, 3);
assert.ok(masaKapiListesiHtml(l, 'Deneme Gecesi').includes('Masa 3'));
assert.ok(GERI_BILDIRIM_SABLONU.includes('X-Kartı'));
l = masaSil(l, l[2].id);
assert.equal(l.length, 2);
console.log('Masa dağılım planlayıcı testi geçti');
