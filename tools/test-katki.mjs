import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { senaryoDogrula, senaryoMetni, gunlukDogrula, gunlukMetni, mailtoUret, yayinlananSenaryolar, yayinlananGunlukler, EPOSTA } from '../assets/tools/katki.js';

const iyi = { baslik: 'Köprü Başında', yazar: 'Mert', sistem: 'D&D 5e', seviye: '2', sure: '3 saat', oyuncu: '4', oynanma: 2,
  ozet: 'Bir köprünün iki yakasındaki köylüler birbirine küstü. Oyuncular arada kalır.', sahneler: 'Köprü başı\nİki köy\nGece pazarlığı', ipucu: 'Oyuncular köprüde bekletilince iyi oldu.', onayYazar: true, onayLisans: true };
assert.deepEqual(senaryoDogrula(iyi), []);
// Her zorunlu alan eksik olunca hata verir
for (const [alan, deger] of [['baslik', ''], ['yazar', ''], ['sistem', ''], ['ozet', 'kısa'], ['sahneler', 'bir\niki'], ['oynanma', 0], ['onayYazar', false], ['onayLisans', false]]) {
  assert.ok(senaryoDogrula({ ...iyi, [alan]: deger }).length >= 1, alan);
}
const md = senaryoMetni(iyi);
assert.ok(md.startsWith('# Köprü Başında'));
assert.ok(md.includes('1. Köprü başı') && md.includes('3. Gece pazarlığı'));
assert.ok(md.includes('CC BY 4.0'));

const g = { yazar: 'Ece', sistem: 'Cairn', oyuncu: 3, sure: '2 saat', ozet: 'Üç oyuncu bir bataklık köyünde kayıp bir çocuğu aradı, iki saatte bitti.',
  isledi: 'Kısa karakter üretimi hızlıydı.', tutmadi: 'Harita yoktu, herkes yönünü kaybetti.', tavsiye: 'Mutlaka bir harita çiz.', onay: true };
assert.deepEqual(gunlukDogrula(g), []);
assert.ok(gunlukDogrula({ ...g, tutmadi: '' }).length === 1, 'işe yaramayan zorunlu');
assert.ok(gunlukDogrula({ ...g, oyuncu: 99 }).length === 1);
assert.ok(gunlukMetni(g).includes('## İşe yaramayan'));
assert.ok(!gunlukMetni({ ...g, tavsiye: '' }).includes('tavsiye'));

// mailto: kısa gövde tam gider, uzun gövde yalnızca konu ve yapıştırma notu
const kisa = mailtoUret('Konu', 'kısa');
assert.ok(kisa.tam && kisa.href.startsWith(`mailto:${EPOSTA}?subject=`));
const uzun = mailtoUret('Konu', 'x'.repeat(3000));
assert.ok(!uzun.tam && uzun.href.length < 400);

// Boş raflar dürüst boş durum gösterir; dolu raf kaçışlı
assert.ok(yayinlananSenaryolar([]).includes('İlk senaryo senin olsun'));
assert.ok(yayinlananGunlukler(undefined).includes('İlk günlük senin olsun'));
assert.ok(yayinlananSenaryolar([{ ad: '<b>x</b>', yazar: 'A', sistem: 'S', ozet: 'o' }]).includes('&lt;b&gt;'));

// Veri dosyaları var ve şemaya uygun
for (const [dosya, alan] of [['data/topluluk-senaryolari.json', 'senaryolar'], ['data/masa-gunlukleri.json', 'gunlukler']]) {
  const d = JSON.parse(readFileSync(dosya, 'utf8'));
  assert.ok(Array.isArray(d[alan]), dosya);
}
console.log('Topluluk katkı araçları testi geçti');
