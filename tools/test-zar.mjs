import assert from 'node:assert/strict';
import { zarCoz, zarAt, sonucMetni, guvenliRng } from '../assets/tools/zar.js';

// Sıralı rng: yüz'e bakmadan verilen sırayla 0-tabanlı sonuç döndürür
const sirali = (...d) => { let i = 0; return () => d[i++ % d.length]; };

assert.equal(zarAt('2d6+3', sirali(3, 4)).toplam, 4 + 5 + 3);          // 0-tabanlı 3,4 → zarlar 4,5
assert.equal(zarAt('d20', sirali(19)).toplam, 20);
assert.equal(zarAt('d20', sirali(19)).kritik, 'kritik');
assert.equal(zarAt('d20', sirali(0)).kritik, 'felaket');
assert.equal(zarAt('1d8-2', sirali(7)).toplam, 6);
assert.equal(zarAt('2d4+1d6+2', sirali(0, 1, 5)).toplam, 1 + 2 + 6 + 2);
assert.equal(zarAt('4d6k3', sirali(0, 5, 5, 3)).toplam, 6 + 6 + 4);          // 1,6,6,4 → en yüksek 3 = 16
assert.equal(zarAt('4d6kl1', sirali(2, 5, 0, 3)).toplam, 1);                  // en düşük 1
assert.equal(zarAt('d20 avantaj', sirali(4, 14)).toplam, 15);
assert.equal(zarAt('d20 dezavantaj', sirali(4, 14)).toplam, 5);
assert.equal(zarAt(' 3 D 6 ', sirali(0)).toplam, 3);                           // boşluk ve büyük harf

for (const kotu of ['', 'abc', '0d6', '101d6', '1d1', '1d1001', 'd20+', '4d6k5', '2d6 avantaj', '2d6 3', '++3'])
  assert.throws(() => zarCoz(kotu), kotu);

assert.ok(sonucMetni(zarAt('2d6+3', sirali(0, 0))).includes('= 5'));

// Gerçek rng: aralık içinde ve tüm yüzler görülür
const rng = guvenliRng();
const gorulen = new Set();
for (let i = 0; i < 2000; i++) { const v = rng(6); assert.ok(v >= 0 && v < 6); gorulen.add(v); }
assert.equal(gorulen.size, 6);
for (let i = 0; i < 500; i++) { const t = zarAt('4d6k3').toplam; assert.ok(t >= 3 && t <= 18); }
console.log('Zar atıcı testi geçti');
