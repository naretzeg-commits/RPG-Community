// Kullanım: node tools/test-baslangic.mjs  →  ilk oyun güvenlik sözleşmesi mantığını denetler.
import assert from 'node:assert/strict';
import { KONULAR, VARSAYILAN_SECIMLER, HAZIR_KARAKTERLER, ORNEK_MACERA, ORNEK_MACERA_2, ayir, sozlesmeMetin, sozlesmeHtml, karakterHtml, karakterMetin, maceraMetin } from '../assets/tools/baslangic.js';

assert.ok(KONULAR.length >= 6, 'en az 6 güvenlik konusu olmalı');

const a = ayir(VARSAYILAN_SECIMLER);
assert.ok(a.cizgiler.includes('Çocuklara veya hayvanlara zarar'));
assert.ok(a.perdeler.includes('Ayrıntılı kan ve şiddet tasviri'));

const metin = sozlesmeMetin({ masa: 'Kadıköy Masası', xKart: true, acikKapi: true, secimler: VARSAYILAN_SECIMLER, notlar: '22:00 bitiş' });
assert.ok(metin.startsWith('Kadıköy Masası — Masa Güvenlik Özeti'));
assert.ok(metin.includes('X-Kartı'));
assert.ok(metin.includes('Açık Kapı'));
assert.ok(metin.includes('22:00 bitiş'));

const bos = sozlesmeMetin({ xKart: false, acikKapi: false, secimler: {} });
assert.ok(bos.includes('Aktif güvenlik araçları: Seçilmedi.'));
assert.ok(bos.includes('- Belirtilmedi'));

// HTML kaçışı: kullanıcı metni betik çalıştıramamalı
const html = sozlesmeHtml({
  masa: '<script>alert(1)</script>',
  secimler: { kan: 'cizgi' },
  notlar: '"><img src=x onerror=alert(2)>',
});
assert.ok(!html.includes('<script>') && !html.includes('<img'), 'html kaçışı');
assert.ok(html.includes('&lt;script&gt;'));

// hazır 1. seviye SRD karakterler
assert.equal(HAZIR_KARAKTERLER.length, 4, '4 hazır karakter olmalı');
for (const k of HAZIR_KARAKTERLER) {
  const km = karakterMetin(k);
  const kh = karakterHtml(k);
  assert.ok(km.includes(k.ad) && km.includes('Uzmanlık: +2'), `${k.id} metin`);
  assert.ok(kh.includes(`data-karakter="${k.id}"`), `${k.id} html`);
}

// örnek one-shot maceralar
assert.equal(ORNEK_MACERA.sahneler.length, 3, '3 sahne olmalı');
const mm = maceraMetin();
assert.ok(mm.includes('Kış Gecesi Hanı') && mm.includes('Umacı') && mm.includes('Karakoncolos'));
assert.equal(ORNEK_MACERA_2.sahneler.length, 3, '2. macerada 3 sahne olmalı');
const mm2 = maceraMetin(ORNEK_MACERA_2);
assert.ok(mm2.includes('Kuru Çeşme') && mm2.includes('Su İyesi'));

console.log('baslangic testleri geçti');
