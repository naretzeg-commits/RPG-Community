// Kullanım:
//   Seçenek A (Önerilen - Webhook): DISCORD_BULTEN_WEBHOOK=... node tools/bulten-discord-yayinla.mjs
//   Seçenek B (Mevcut Bot Token):   DISCORD_BOT_TOKEN=... DISCORD_BULTEN_CHANNEL_ID=... node tools/bulten-discord-yayinla.mjs
// Haftalık gazete PNG'sini üretir ve Discord kanalına görsel ek olarak yayınlar.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { gazetePngUret } from './bulten-gazete-png.mjs';

const VARSAYILAN_ROL_ID = '893572110285414531'; // Bülten Okuru 📰

function mesajMetniUret(bulten, roleId, secilenManset, etkinlikSayisi = 0) {
  const manset = secilenManset || (bulten?.haberler || [])[0];
  const videoSayisi = Array.isArray(bulten?.videolar) ? bulten.videolar.length : 0;
  const etiket = roleId ? `<@&${roleId}> ` : '';
  const etkParca = etkinlikSayisi > 0 ? `, ${etkinlikSayisi} kulüp etkinliği` : '';
  const satirlar = [
    `${etiket}**RPG Community Haftalık Bülteni yayında!**`,
    manset ? `> Manşet: **${manset.baslik}** (${manset.kaynak})` : '',
    `Bu hafta ${videoSayisi} yeni Türkçe FRP videosu${etkParca} ve güncel haberler tek sayfada.`,
    'Tüm tıklanabilir bağlantılar: https://rpgcommunity.live/bulten/',
  ].filter(Boolean);
  return satirlar.join('\n');
}

async function discordaGonder({ pngYol, bulten, manset, etkinlikSayisi }) {
  const webhook = process.env.DISCORD_BULTEN_WEBHOOK?.trim();
  const botToken = process.env.DISCORD_BOT_TOKEN?.trim();
  const channelId = process.env.DISCORD_BULTEN_CHANNEL_ID?.trim();
  const roleEnv = process.env.DISCORD_BULTEN_ROLE_ID?.trim();
  const roleId = roleEnv === 'none' ? '' : (roleEnv || VARSAYILAN_ROL_ID);

  if (!webhook && !(botToken && channelId)) {
    console.log(
      'DISCORD_BULTEN_WEBHOOK veya (DISCORD_BOT_TOKEN + DISCORD_BULTEN_CHANNEL_ID) tanımlı değil; Discord gönderimi atlandı.',
    );
    return false;
  }

  const tarihDamgasi = new Date().toISOString().slice(0, 10);
  const dosyaAdi = `rpg-community-bulten-${tarihDamgasi}.png`;
  const pngBuffer = readFileSync(pngYol);
  const icerik = mesajMetniUret(bulten, roleId, manset, etkinlikSayisi);

  const form = new FormData();
  const allowedMentions = roleId ? { parse: [], roles: [roleId] } : { parse: [] };
  const payload = webhook
    ? { content: icerik, username: 'RPG Community Bülteni', allowed_mentions: allowedMentions }
    : { content: icerik, allowed_mentions: allowedMentions };
  form.append('payload_json', JSON.stringify(payload));
  form.append('files[0]', new Blob([pngBuffer], { type: 'image/png' }), dosyaAdi);

  const url = webhook || `https://discord.com/api/v10/channels/${encodeURIComponent(channelId)}/messages`;
  const headers = webhook
    ? { 'User-Agent': 'RPGCommunityBultenBot/1.0' }
    : { Authorization: `Bot ${botToken}`, 'User-Agent': 'RPGCommunityBultenBot/1.0' };

  const res = await fetch(url, { method: 'POST', headers, body: form });
  if (!res.ok) {
    const detay = await res.text().catch(() => '');
    throw new Error(`Discord gönderim hatası: HTTP ${res.status} ${res.statusText} ${detay.slice(0, 240)}`);
  }

  console.log(`Haftalık gazete PNG Discord'a gönderildi (${dosyaAdi}, ${(pngBuffer.length / 1024).toFixed(0)} KB).`);
  return true;
}

async function calistir() {
  const { outPath, bulten, manset, etkinlikSayisi } = gazetePngUret();
  await discordaGonder({ pngYol: outPath, bulten, manset, etkinlikSayisi });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  calistir().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
