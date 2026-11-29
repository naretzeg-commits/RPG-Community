import assert from 'node:assert/strict';
import { ORNEK_SOY, uyeEkle, uyeSil, soyMarkdown, soySvg } from '../assets/tools/soyagaci.js';

let l = uyeEkle([...ORNEK_SOY], { ad: 'Yeni Varis', unvan: 'Şehzade', kusak: 3, durum: 'Yaşıyor' });
assert.equal(l.length, ORNEK_SOY.length + 1);
assert.ok(soyMarkdown(l, 'Test Hanedanı').includes('Yeni Varis'));
assert.ok(soySvg(l, 'Test Hanedanı').includes('<svg'));
l = uyeSil(l, l[l.length - 1].id);
assert.equal(l.length, ORNEK_SOY.length);
console.log('Soy ağacı testi geçti');
