// Discord sunucusundaki tüm rolleri (ID, ad, renk, sıra) otomatik çekip data/discord-roller.json'a yazar.
// Kullanım (yerel veya GitHub Actions): DISCORD_BOT_TOKEN=... node tools/discord-rolleri-cek.mjs
import { writeFileSync } from 'node:fs';

const TOKEN = process.env.DISCORD_BOT_TOKEN || '';
const GUILD_ID = process.env.DISCORD_GUILD_ID || '758990269684121631';

if (!TOKEN) {
  console.log('DISCORD_BOT_TOKEN yok; rol senkronizasyonu atlandı.');
  process.exit(0);
}

const r = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}/roles`, {
  headers: { Authorization: `Bot ${TOKEN}`, 'User-Agent': 'RPGCommunity/1.0' },
});
if (!r.ok) {
  console.error('Discord rolleri alınamadı: HTTP', r.status);
  process.exit(0);
}

const ham = await r.json();
const roller = {};
const sirali = ham
  .filter((x) => x.id !== GUILD_ID && !x.managed && x.name && x.name !== '@everyone')
  .sort((a, b) => (b.position || 0) - (a.position || 0));

for (const x of sirali) {
  const renk = x.color ? '#' + x.color.toString(16).padStart(6, '0') : '#94a3b8';
  roller[x.id] = { ad: x.name, renk, sira: x.position || 0 };
}

const cikti = {
  guildId: GUILD_ID,
  sunucuAdi: 'RPG Community',
  arcaneUrl: `https://arcane.bot/leaderboard/${GUILD_ID}`,
  guncelleme: new Date().toISOString(),
  toplamRol: Object.keys(roller).length,
  roller,
};

writeFileSync('data/discord-roller.json', JSON.stringify(cikti, null, 2) + '\n', 'utf8');
console.log(`${cikti.toplamRol} Discord rolü data/discord-roller.json dosyasına yazıldı.`);
