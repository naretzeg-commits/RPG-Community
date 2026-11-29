// Kullanım: node tools/test-yazili-rp.mjs  →  yazılı RP şablon biçimlendiricisini denetler.
import assert from 'node:assert/strict';
import { karakterKarti, turHamlesi, rpIlani, antlasma, turOzeti } from '../assets/tools/yazili-rp.js';

const h1 = turHamlesi({ taraf: 'Selçuklu', tur: '3', ekonomi: 'Kervansaray', gizli: 'Casus gönder', platform: 'discord' });
assert.ok(h1.includes('### Selçuklu — Tur 3 Hamlesi'));
assert.ok(h1.includes('||Casus gönder||'), 'Discord gizli hamlesi spoiler olmalı');

const h2 = turHamlesi({ taraf: 'Selçuklu', tur: '3', ekonomi: 'Kervansaray', platform: 'facebook' });
assert.ok(h2.includes('=== SELÇUKLU — TUR 3 HAMLESİ ==='));

const k = karakterKarti({ ad: 'Demir', unvan: 'Kılavuz', yas: '28', koken: 'Anadolu', platform: 'telegram' });
assert.ok(k.includes('**Demir — Kılavuz**') && k.includes('28 · Anadolu'));

const il = rpIlani({ ad: 'Anadolu 1240', donem: '13. yy', baglanti: 'https://discord.gg/ornek', platform: 'discord' });
assert.ok(il.includes('### Anadolu 1240') && il.includes('https://discord.gg/ornek'));

const an = antlasma({ baslikMetin: 'Barış Fermanı', taraflar: 'A & B', maddeler: 'Madde bir\nMadde iki', platform: 'discord' });
assert.ok(an.includes('### Barış Fermanı') && an.includes('1. Madde bir'));

const oz = turOzeti({ tur: '5', tarih: 'Kış 1242', olaylar: 'Kuşatma kalktı', platform: 'telegram' });
assert.ok(oz.includes('**Tur 5 Özeti — Kış 1242**') && oz.includes('- Kuşatma kalktı'));

console.log('yazili-rp testleri geçti');
