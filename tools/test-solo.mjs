import assert from 'node:assert/strict';
import { DERECELER, yeminEkle, yeminIlerlet, yeminSil, kutuCubugu } from '../assets/tools/solo.js';

assert.equal(DERECELER.length, 5);
let l = yeminEkle([], { baslik: 'Kayıp kervanı bul', derece: 'Tehlikeli' });
assert.equal(l.length, 1);
l = yeminIlerlet(l, l[0].id, 1);
assert.equal(l[0].tik, 8);
assert.equal(kutuCubugu(l[0].tik), '2/10 kutu');
l = yeminSil(l, l[0].id);
assert.equal(l.length, 0);
console.log('Solo FRP yemin defteri testi geçti');
