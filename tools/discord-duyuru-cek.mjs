// Kullanım: DISCORD_BOT_TOKEN=... DISCORD_CHANNEL_ID=... [DISCORD_GUILD_ID=...] node tools/discord-duyuru-cek.mjs
// Discord'daki #oyun-duyurusu kanalından son duyuruları salt-okunur çeker ve data/duyurular.json dosyasına yazar.
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const DAVET = 'https://discord.gg/W9HGQgy';

export function metinTemizle(ham) {
  return String(ham ?? '')
    .replace(/<a?:([a-zA-Z0-9_]+):\d+>/g, '') // özel Discord emojileri
    .replace(/<@!?\d+>/g, '')                 // kullanıcı etiketleri
    .replace(/<@&\d+>/g, '')                  // rol etiketleri
    .replace(/<#\d+>/g, '#kanal')             // kanal etiketleri
    .replace(/\*\*(.+?)\*\*/g, '$1')          // kalın markdown
    .replace(/__(.+?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^#+\s*/gm, '')                  // başlık # işaretleri
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

export function mesajTemizle(m, { guildId = '', channelId = '' } = {}) {
  const ham = metinTemizle(m?.content || m?.embeds?.[0]?.description || '');
  const baslikEmbed = metinTemizle(m?.embeds?.[0]?.title || '');
  if (!ham && !baslikEmbed) return null;

  const satirlar = ham.split('\n').map((s) => s.trim()).filter(Boolean);
  const hamBaslik = baslikEmbed || satirlar[0] || 'Oyun duyurusu';
  const baslik = hamBaslik.length > 90 ? `${hamBaslik.slice(0, 87).trimEnd()}...` : hamBaslik;
  const govdeSatirlar = baslikEmbed ? satirlar : satirlar.slice(1);
  const govdeHam = govdeSatirlar.join(' · ') || ham;
  const ozet = govdeHam.length > 220 ? `${govdeHam.slice(0, 217).trimEnd()}...` : govdeHam;

  const yazar = String(m?.author?.global_name || m?.author?.username || 'RPG Community').slice(0, 48);
  const tarih = typeof m?.timestamp === 'string' ? m.timestamp : new Date().toISOString();
  const url = guildId && channelId && m?.id
    ? `https://discord.com/channels/${guildId}/${channelId}/${m.id}`
    : DAVET;

  return { id: String(m?.id || ''), baslik, ozet, yazar, tarih, url };
}

async function calistir() {
  const token = process.env.DISCORD_BOT_TOKEN?.trim();
  const channelId = process.env.DISCORD_CHANNEL_ID?.trim();
  const guildId = process.env.DISCORD_GUILD_ID?.trim() || '';

  if (!token || !channelId) {
    console.log('DISCORD_BOT_TOKEN veya DISCORD_CHANNEL_ID tanımlı değil; data/duyurular.json güncellenmedi.');
    return;
  }

  const res = await fetch(`https://discord.com/api/v10/channels/${encodeURIComponent(channelId)}/messages?limit=15`, {
    headers: {
      Authorization: `Bot ${token}`,
      'User-Agent': 'RPGCommunityStaticSync/1.0',
    },
  });
  if (!res.ok) {
    throw new Error(`Discord API hatası: HTTP ${res.status} ${res.statusText}`);
  }

  const hamListe = await res.json();
  const mesajlar = (Array.isArray(hamListe) ? hamListe : [])
    .filter((m) => m && (m.type === 0 || m.type === 19 || m.type === undefined))
    .map((m) => mesajTemizle(m, { guildId, channelId }))
    .filter(Boolean)
    .slice(0, 6);

  const cikti = {
    guncelleme: new Date().toISOString(),
    kaynak: 'Discord #oyun-duyurusu',
    mesajlar,
  };
  writeFileSync('data/duyurular.json', `${JSON.stringify(cikti, null, 2)}\n`, 'utf8');
  console.log(`data/duyurular.json güncellendi (${mesajlar.length} duyuru).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  calistir().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
