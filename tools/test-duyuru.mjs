// Kullanım: node tools/test-duyuru.mjs  →  duyuru modülünün metin ve takvim çıktısını denetler (afiş canvas olduğu için tarayıcıda denenir).
import assert from 'node:assert/strict';
import { tarihMetni, metinler, icsUret } from '../assets/tools/duyuru.js';

const v = { baslik: 'İlk Oyunum: Zindan Macerası', tur: 'One-shot', kulup: 'Örnek FRP Kulübü', tarih: '2026-12-06', saat: '19:00', yer: 'Örnek Kafe, Kadıköy', aciklama: 'Kuralları bilmene gerek yok, karakterler hazır.', yeni: true, kontenjan: '6', iletisim: 'https://example.com/kayit' };

assert.equal(tarihMetni('2026-12-06', '19:00'), '6 Aralık 2026 Pazar, 19:00');
assert.equal(tarihMetni('', '19:00'), '');

const e = metinler(v, true), d = metinler(v, false);
for (const [ad, m] of Object.entries(e)) assert.ok(m.includes('Zindan Macerası'), `${ad}: başlık yok`);
assert.ok(e.discord.startsWith('**İlk Oyunum: Zindan Macerası**'), 'discord kalın başlık');
assert.ok(e.whatsapp.startsWith('*İlk Oyunum: Zindan Macerası*'), 'whatsapp kalın başlık');
assert.ok(e.instagram.includes('📍 Örnek Kafe, Kadıköy') && e.instagram.includes('#FRP'), 'instagram yer ve etiket');
assert.ok(!/[📅📍✅👥🔗]/u.test(Object.values(d).join('')), 'emoji kapalıyken emoji olmamalı');
assert.ok(d.instagram.includes('Yer: Örnek Kafe, Kadıköy'), 'emojisiz etiket');
assert.ok(e.kisa.length < 240, 'kısa metin 240 karakteri geçmemeli');
assert.ok(!metinler({ ...v, yeni: false, kontenjan: '', iletisim: '' }, false).instagram.includes('Kontenjan'), 'boş alanlar yazılmamalı');

const ics = icsUret(v);
assert.ok(ics.includes('DTSTART:20261206T160000Z'), '19:00 yerel = 16:00 UTC');
assert.ok(ics.includes('DTEND:20261206T190000Z'), 'varsayılan süre 3 saat');
assert.ok(ics.startsWith('BEGIN:VCALENDAR') && ics.trimEnd().endsWith('END:VCALENDAR'), 'takvim çerçevesi');
assert.ok(ics.includes('SUMMARY:İlk Oyunum: Zindan Macerası'), 'özet');
assert.ok(ics.split('\r\n').every((s) => s.length <= 75), 'satırlar 75 karakteri geçmemeli');
assert.ok(icsUret({ ...v, saat: '01:30' }).includes('DTSTART:20261205T223000Z'), 'gece yarısına yakın saat bir önceki güne düşebilir');
console.log('duyuru testleri geçti');
