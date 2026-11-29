// Kullanım: node tools/test-defter.mjs  →  etkinlik defteri hesaplarını denetler.
import assert from 'node:assert/strict';
import { akademikYil, donemdekiler, ozet, raporMetin, raporHtml, csv, basvuruBlogu, dogrula, wordBelgesi } from '../assets/tools/defter.js';

// akademik yıl sınırları
assert.deepEqual(akademikYil(new Date(2026, 10, 29)), { bas: '2026-09-01', bit: '2027-08-31', ad: '2026-2027' });
assert.equal(akademikYil(new Date(2026, 7, 31)).ad, '2025-2026', '31 Ağustos önceki akademik yıl');
assert.equal(akademikYil(new Date(2026, 8, 1)).ad, '2026-2027', '1 Eylül yeni akademik yıl');
assert.equal(akademikYil(new Date(2027, 0, 15)).ad, '2026-2027', 'Ocak aynı akademik yıl');

const e = (id, baslik, tarih, tur, katilimci, ozetMetni = '', yer = 'Kampüs') => ({ id, baslik, tarih, tur, katilimci, ozet: ozetMetni, yer });
const liste = [
  e('b', 'Kutu oyunları gecesi', '2026-10-10', 'Kutu oyunları gecesi', 14, 'Beş masa kuruldu.'),
  e('a', 'İlk Oyunum', '2026-09-20', 'One-shot', 8),
  e('c', 'Dönem dışı', '2027-09-01', 'One-shot', 5),
  e('d', 'Sayısız etkinlik', '2026-12-01', 'Tanışma buluşması', null),
  e('f', 'Sınır günü', '2027-08-31', 'One-shot', 10),
  e('g', 'Önceki yıl', '2026-08-31', 'One-shot', 99),
];
const d = donemdekiler(liste, '2026-09-01', '2027-08-31');
assert.deepEqual(d.map((x) => x.id), ['a', 'b', 'd', 'f'], 'dönem sınırları dahil, tarihe göre sıralı');

const o = ozet(d);
assert.equal(o.toplam, 4);
assert.equal(o.katilim, 8 + 14 + 10);
assert.equal(o.sayiliEtkinlik, 3, 'sayısı girilmeyen ortalamaya katılmaz');
assert.equal(o.ortalama, 11);
assert.equal(o.enKalabalik.id, 'b');
assert.deepEqual(o.turler[0], ['One-shot', 2]);
assert.equal(ozet([]).toplam, 0);
assert.equal(ozet([]).ortalama, 0);

const m = raporMetin('Örnek Kulübü', '2026-09-01', '2027-08-31', d);
assert.ok(m.startsWith('Örnek Kulübü Faaliyet Raporu') && m.includes('4 etkinlik düzenlendi') && m.includes('ortalama 11 kişi') && m.includes('taslaktır'));
assert.ok(raporMetin('', '2026-09-01', '2027-08-31', []).includes('kayıtlı etkinlik yok'));

// kaçış: etkinlik adına yazılan kod çalışmamalı
const kotu = [e('x', '<script>alert(1)</script>', '2026-10-01', 'One-shot', 3, '"><img src=x onerror=alert(2)>')];
const h = raporHtml('<b>Kulüp</b>', '2026-09-01', '2027-08-31', kotu);
assert.ok(!h.includes('<script>') && !h.includes('<img') && !h.includes('<b>Kulüp'), 'html kaçışı');
assert.ok(wordBelgesi('K', '2026-09-01', '2027-08-31', kotu).includes('<html'), 'word belgesi');

// csv: tırnak kaçışı, BOM, noktalı virgül
const c = csv([e('y', 'Ad "tırnaklı"; noktalı', '2026-10-01', 'One-shot', 3, 'a\nb')]);
assert.ok(c.startsWith('﻿"Tarih";"Etkinlik"') && c.includes('"Ad ""tırnaklı""; noktalı"'), 'csv biçimi');

assert.ok(basvuruBlogu(d[1], 'Örnek Kulübü').includes('Tahmini katılımcı sayısı: 14'));

// doğrulama
assert.equal(dogrula(null), null);
assert.equal(dogrula({ etkinlikler: 'x' }), null);
const temiz = dogrula({ kulup: ' K ', etkinlikler: [
  { id: 'a', baslik: 'Geçerli', tarih: '2026-10-01', tur: 'Bilinmeyen tür', katilimci: '12', yer: 'Y' },
  { id: 'a', baslik: 'Aynı kimlik', tarih: '2026-10-02', tur: 'One-shot', katilimci: -5 },
  { baslik: 'Tarihsiz', tarih: 'dün' }, { baslik: '', tarih: '2026-10-03' }, 'metin', null,
  { baslik: 'Geçersiz gün', tarih: '2026-02-31' },
] });
assert.equal(temiz.kulup, 'K');
assert.equal(temiz.etkinlikler.length, 2, 'geçersizler atılır');
assert.equal(temiz.etkinlikler[0].tur, 'Diğer');
assert.equal(temiz.etkinlikler[0].katilimci, 12);
assert.equal(temiz.etkinlikler[1].katilimci, null, 'negatif sayı geçersiz');
assert.notEqual(temiz.etkinlikler[0].id, temiz.etkinlikler[1].id, 'kimlikler benzersiz');
console.log('defter testleri geçti');
