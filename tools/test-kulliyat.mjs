import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { kulliyatSuz, rpgOner, kulliyatKartHtml, kiyaslaHtml } from '../assets/tools/kulliyat.js';

const veri = JSON.parse(readFileSync('data/kulliyat.json', 'utf8'));
assert.ok(veri.length >= 60, `En az 60 RPG külliyat kaydı olmalı, şu an ${veri.length}`);
for (const g of veri) {
  for (const [, u] of g.araclar || []) {
    const temiz = u.split('#')[0].split('?')[0];
    const hedef = join('kulliyat', temiz, temiz.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync(hedef), `${g.id}: kırık araç bağlantısı -> ${u} (${hedef})`);
  }
}
assert.ok(kulliyatSuz(veri, { dal: 'Masaüstü FRP' }).length >= 15);
assert.ok(kulliyatSuz(veri, { dal: 'Bilgisayar ve Konsol RPG' }).length >= 18);
assert.ok(kulliyatSuz(veri, { ara: 'baldur' }).some((x) => x.id === 'baldurs-gate-3'));
const oneri = rpgOner(veri, { ortam: 'Masaüstü FRP', tema: 'Fantezi', zorluk: 'Başlangıç', ucretsiz: 'evet' });
assert.equal(oneri.length, 3);
assert.ok(kulliyatKartHtml(oneri[0]).includes('kul-kart'));
assert.ok(kulliyatKartHtml(oneri[0]).includes('kul-kapak'));
assert.ok(kiyaslaHtml(veri[0], veri[1]).includes('<table>'));
console.log(`RPG Külliyatı testi geçti (${veri.length} yapım)`);
