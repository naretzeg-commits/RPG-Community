import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { metinTemizle, mesajTemizle } from './discord-duyuru-cek.mjs';

const temiz = metinTemizle('## **Cuma Akşamı D&D 5e One-Shot** <@&123456> <#987654>\nSeviye 1 · 4 oyuncu · <:zar:111222> Discord sesli oda.');
assert.ok(!temiz.includes('<@&'), 'rol etiketi temizlenmeli');
assert.ok(!temiz.includes('<:zar:'), 'özel emoji etiketi temizlenmeli');
assert.ok(temiz.includes('Cuma Akşamı D&D 5e One-Shot'));

const m = mesajTemizle({
  id: '1234567890',
  content: '**Cumartesi Cairn Masası**\n20:00\'de Tuzlu Mağaranın Çanı oynuyoruz, 3 kişilik yer var.',
  author: { global_name: 'Oyun Yöneticisi' },
  timestamp: '2026-11-29T18:00:00.000Z',
}, { guildId: '111', channelId: '222' });

assert.equal(m.baslik, 'Cumartesi Cairn Masası');
assert.ok(m.ozet.includes('Tuzlu Mağaranın Çanı'));
assert.equal(m.yazar, 'Oyun Yöneticisi');
assert.equal(m.url, 'https://discord.com/channels/111/222/1234567890');

assert.equal(mesajTemizle({ id: '1', content: '   ' }), null, 'boş mesaj elenmeli');

const veri = JSON.parse(readFileSync('data/duyurular.json', 'utf8'));
assert.ok(Array.isArray(veri.mesajlar), 'data/duyurular.json mesajlar dizisi içermeli');

console.log('test-discord-duyuru: OK');
