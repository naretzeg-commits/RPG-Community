// Kullanım: node tools/test-sozluk.mjs  →  İngilizce-Türkçe SRD terimler sözlüğünü denetler.
import assert from 'node:assert/strict';
import { KATEGORILER, SOZLUK, ara, satirHtml } from '../assets/tools/sozluk.js';

assert.ok(SOZLUK.length >= 50, 'en az 50 SRD terimi olmalı');

// yinelenen İngilizce terim olmamalı
const enler = new Set(SOZLUK.map((x) => x.en));
assert.equal(enler.size, SOZLUK.length, 'yinelenen İngilizce terim olmamalı');

// tüm kategoriler geçerli olmalı
for (const x of SOZLUK) assert.ok(KATEGORILER.includes(x.kat), `geçersiz kategori: ${x.kat}`);

// Türkçe harf katlama ve İngilizce arama
assert.ok(ara('zirh').some((x) => x.en.includes('Armor Class')), 'zirh → Armor Class');
assert.ok(ara('stealth').some((x) => x.tr === 'Gizlilik'), 'stealth → Gizlilik');
assert.ok(ara('ZD').some((x) => x.en.includes('Difficulty Class')), 'ZD → Difficulty Class');
assert.equal(ara('', 'Yetenekler').length, 6, '6 yetenek olmalı');
assert.equal(ara('', 'Beceriler').length, 18, '18 SRD becerisi olmalı');
assert.ok(ara('', 'Masa Jargonu').length >= 12, 'Masa Jargonu terimleri olmalı');
assert.ok(ara('metagaming').some((x) => x.kat === 'Masa Jargonu'));
assert.ok(ara('session 0').some((x) => x.tr === '0. Oturum'));
assert.equal(ara('olmayan-terim-xyz').length, 0);

// HTML kaçışı
const h = satirHtml({ en: '<script>', tr: '<b>T</b>', kat: 'Temel', aciklama: '"a"' });
assert.ok(!h.includes('<script>') && !h.includes('<b>T</b>'));

console.log('sozluk testleri geçti');
