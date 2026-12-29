// Kullanım: DISCORD_BOT_TOKEN=... DISCORD_CHANNEL_ID=... [DISCORD_GUILD_ID=...] node tools/discord-duyuru-cek.mjs
// Discord'daki #oyun-duyurusu kanalından son duyuruları salt-okunur çeker ve data/duyurular.json dosyasına yazar.
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const DAVET = 'https://discord.gg/W9HGQgy';

// Moderatör hatırlatma / sohbet mesajlarını gerçek açık masa ilanlarından ayırır
export const MOD_NOT_RE = /(?:tag(?:ı|i)n(?:ı|i)|rol(?:ü|u)n(?:ü|u))\s+etiketlemeyi\s+unutmay(?:ı|i)n|oyun\s+payla(?:ş|s)t(?:ı|i)(?:ğ|g)(?:ı|i)n(?:ı|i)zda\s+l(?:ü|u)tfen|daha\s+a(?:ç|c)(?:ı|i)klay(?:ı|i)c(?:ı|i)\s+olursan(?:ı|i)z|hikayeden\s+biraz\s+daha\s+bahsedersen/i;

export function metinTemizle(ham) {
  return String(ham ?? '')
    .replace(/<a?:([a-zA-Z0-9_]+):\d+>/g, '') // özel Discord emojileri
    .replace(/<@!?\d+>/g, '')                 // kullanıcı etiketleri
    .replace(/<@&\d+>/g, '')                  // rol etiketleri
    .replace(/<#\d+>/g, '#kanal')             // kanal etiketleri
    .replace(/\*\*(.+?)\*\*/g, '$1')          // kalın markdown
    .replace(/__(.+?)__/g, '$1')
    .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?]|$)/g, '$1$2') // tek yıldız italik
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^#+\s*/gm, '')                  // başlık # işaretleri
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

export function etiketBul(metin) {
  const k = String(metin ?? '').toLocaleLowerCase('tr');
  let sistem = 'Genel FRP';
  if (/shadowdark/.test(k)) sistem = 'Shadowdark';
  else if (/pathfinder|pf2e|pf1e/.test(k)) sistem = 'Pathfinder';
  else if (/cthulhu|coc\b/.test(k)) sistem = 'Call of Cthulhu';
  else if (/vampire|vtm|v5|world of darkness|wod\b/.test(k)) sistem = 'Vampire / WoD';
  else if (/cairn|osr\b|mörk borg|mork borg/.test(k)) sistem = 'OSR / Cairn';
  else if (/\bfate\b/.test(k)) sistem = 'Fate';
  else if (/cyberpunk/.test(k)) sistem = 'Cyberpunk';
  else if (/d&d|dnd|5e|2014|2024|forgotten realms/.test(k)) sistem = 'D&D 5e';
  else if (/text rp|yazılı rp|yazili rp|ülke rp|pbp/.test(k)) sistem = 'Yazılı RP';

  let format = 'Oyun İlanı';
  if (/text rp|yazılı\s*\(|yazılı rp|play[- ]by[- ]post/.test(k)) format = 'Yazılı RP';
  else if (/one[- ]?shot|tek oturum/.test(k)) format = 'One-Shot';
  else if (/kampanya|campaign|seans|her hafta|her cumartesi|her pazar|her cuma/.test(k)) format = 'Kampanya';

  return { sistem, format };
}

export function mesajTemizle(m, { guildId = '', channelId = '' } = {}) {
  const ham = metinTemizle(m?.content || m?.embeds?.[0]?.description || '');
  const baslikEmbed = metinTemizle(m?.embeds?.[0]?.title || '');
  if (!ham && !baslikEmbed) return null;
  // "İlan hala aktif" / "up" gibi 40 karakterden kısa bump mesajlarını ve moderatör hatırlatmalarını ele
  if (!baslikEmbed && ham.length < 40) return null;
  if (MOD_NOT_RE.test(`${baslikEmbed} ${ham}`)) return null;

  const satirlar = ham.split('\n').map((s) => s.trim()).filter(Boolean);
  const hamBaslik = baslikEmbed || satirlar[0] || 'Oyun duyurusu';
  const baslik = hamBaslik.length > 90 ? `${hamBaslik.slice(0, 87).trimEnd()}...` : hamBaslik;
  const govdeSatirlar = baslikEmbed ? satirlar : satirlar.slice(1);
  const govdeHam = govdeSatirlar.join(' · ') || ham;
  const ozet = govdeHam.length > 220 ? `${govdeHam.slice(0, 217).trimEnd()}...` : govdeHam;
  const { sistem, format } = etiketBul(`${baslik} ${govdeHam}`);

  const yazar = String(m?.author?.global_name || m?.author?.username || 'RPG Community').slice(0, 48);
  const tarih = typeof m?.timestamp === 'string' ? m.timestamp : new Date().toISOString();
  const url = guildId && channelId && m?.id
    ? `https://discord.com/channels/${guildId}/${channelId}/${m.id}`
    : DAVET;

  return { id: String(m?.id || ''), baslik, ozet, sistem, format, yazar, tarih, url };
}

async function calistir() {
  const token = process.env.DISCORD_BOT_TOKEN?.trim();
  const channelId = process.env.DISCORD_CHANNEL_ID?.trim();
  const guildId = process.env.DISCORD_GUILD_ID?.trim() || '';

  if (!token || !channelId) {
    console.log('DISCORD_BOT_TOKEN veya DISCORD_CHANNEL_ID tanımlı değil; data/duyurular.json güncellenmedi.');
    return;
  }

  const res = await fetch(`https://discord.com/api/v10/channels/${encodeURIComponent(channelId)}/messages?limit=30`, {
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
    .slice(0, 20);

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
