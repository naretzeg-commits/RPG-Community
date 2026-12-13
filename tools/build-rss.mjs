// Kullanım: node tools/build-rss.mjs
// bulten/feed.xml (haftalık tek baskı — IFTTT/Reddit spam korumalı)
// ve duyurular/feed.xml (Discord #oyun-duyurusu açık masa ilanları) RSS 2.0 akışlarını üretir.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://rpgcommunity.live';

const escXml = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

function isoHafta(d = new Date()) {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const gun = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - gun);
  const yilBasi = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const hafta = Math.ceil((((t - yilBasi) / 86400000) + 1) / 7);
  return { yil: t.getUTCFullYear(), hafta, kod: `${t.getUTCFullYear()}-W${String(hafta).padStart(2, '0')}` };
}

function rfc822(iso) {
  const d = iso ? new Date(iso) : new Date();
  return Number.isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
}

function tarihTr(d = new Date()) {
  return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}

// Moderatör hatırlatma / sohbet mesajlarını gerçek açık masa ilanlarından ayırır
const MOD_NOT_RE = /(tagını etiketlemeyi unutmayın|daha açıklayıcı olursanız|hikayeden biraz daha bahsedersen)/i;

function duyurularRssUret() {
  const yol = 'data/duyurular.json';
  if (!existsSync(yol)) return 0;
  const veri = JSON.parse(readFileSync(yol, 'utf8'));
  const mesajlar = (Array.isArray(veri.mesajlar) ? veri.mesajlar : [])
    .filter((m) => m && m.id && m.baslik && !MOD_NOT_RE.test(`${m.baslik} ${m.ozet || ''}`))
    .slice(0, 20);

  const items = mesajlar
    .map((m) => {
      const sistem = m.sistem || 'FRP';
      const format = m.format && m.format !== 'Oyun İlanı' ? ` · ${m.format}` : '';
      const baslik = `[Oyun İlanı · ${sistem}${format}] ${m.baslik}`;
      const link = `${SITE}/duyurular/#d-${encodeURIComponent(m.id)}`;
      const aciklama = [
        m.ozet || '',
        m.yazar ? `Oyun Yöneticisi / İlan Sahibi: ${m.yazar}` : '',
        `Tüm açık masalar ve başvuru: ${SITE}/duyurular/`,
        `Discord sunucusu: https://discord.gg/W9HGQgy`,
      ]
        .filter(Boolean)
        .join('\n\n');

      return `    <item>
      <title>${escXml(baslik)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="false">rpgcommunity-duyuru-${escXml(m.id)}</guid>
      <pubDate>${escXml(rfc822(m.tarih))}</pubDate>
      <category>${escXml(sistem)}</category>
      <description>${escXml(aciklama)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>RPG Community — Açık Masa &amp; Oyun İlanları</title>
    <link>${SITE}/duyurular/</link>
    <atom:link href="${SITE}/duyurular/feed.xml" rel="self" type="application/rss+xml" />
    <description>RPG Community Discord sunucusunda açılan güncel Türkçe FRP / D&amp;D / TTRPG oyun ilanları.</description>
    <language>tr</language>
    <lastBuildDate>${escXml(rfc822(veri.guncelleme))}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  mkdirSync('duyurular', { recursive: true });
  writeFileSync('duyurular/feed.xml', xml, 'utf8');
  return mesajlar.length;
}

function bultenRssUret() {
  const bultenYol = 'data/bulten.json';
  if (!existsSync(bultenYol)) return 0;
  const bulten = JSON.parse(readFileSync(bultenYol, 'utf8'));
  const etkinlikler = existsSync('data/bulten-etkinlikler.json')
    ? JSON.parse(readFileSync('data/bulten-etkinlikler.json', 'utf8'))
    : [];

  const simdi = new Date();
  const h = isoHafta(simdi);
  const baslik = `RPG Community Haftalık FRP Bülteni — Sayı #${h.hafta} (${tarihTr(simdi)})`;
  const link = `${SITE}/bulten/?sayi=${h.kod}`;

  const haberSatir = (bulten.haberler || [])
    .slice(0, 5)
    .map((x) => `• [${x.kaynak}] ${x.baslik}`);
  const etkSatir = (Array.isArray(etkinlikler) ? etkinlikler : [])
    .slice(0, 3)
    .map((e) => `• [${e.sehir}] ${e.kurum}: ${e.baslik}`);
  const ytSatir = (bulten.videolar || [])
    .slice(0, 2)
    .map((v) => `• [${v.kanal}] ${v.baslik}`);

  const aciklama = [
    'Bu haftanın Türkiye FRP, masaüstü RPG ve kulüp etkinlikleri özeti:',
    haberSatir.length ? `ÖNE ÇIKAN HABERLER:\n${haberSatir.join('\n')}` : '',
    etkSatir.length ? `KULÜP & DERNEK ETKİNLİKLERİ:\n${etkSatir.join('\n')}` : '',
    ytSatir.length ? `BAĞIMSIZ TÜRKÇE FRP YOUTUBE:\n${ytSatir.join('\n')}` : '',
    `Tam bülten, şehir filtreli etkinlikler ve tüm linkler: ${SITE}/bulten/`,
  ]
    .filter(Boolean)
    .join('\n\n');

  // Hafta başı sabit pubDate (Pazar 16:00 UTC'ye yakın) ki haftada tek GUID/tek tetikleme olsun
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>RPG Community Haftalık FRP Bülteni</title>
    <link>${SITE}/bulten/</link>
    <atom:link href="${SITE}/bulten/feed.xml" rel="self" type="application/rss+xml" />
    <description>Haftalık Türkiye RPG/FRP haberleri, kulüp etkinlikleri ve bağımsız Türkçe FRP YouTube seçkisi.</description>
    <language>tr</language>
    <lastBuildDate>${escXml(rfc822(bulten.guncelleme))}</lastBuildDate>
    <item>
      <title>${escXml(baslik)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="false">rpgcommunity-bulten-${escXml(h.kod)}</guid>
      <pubDate>${escXml(rfc822(bulten.guncelleme))}</pubDate>
      <category>Bülten</category>
      <description>${escXml(aciklama)}</description>
    </item>
  </channel>
</rss>
`;
  mkdirSync('bulten', { recursive: true });
  writeFileSync('bulten/feed.xml', xml, 'utf8');
  return 1;
}

const dSayi = duyurularRssUret();
const bSayi = bultenRssUret();
console.log(`RSS üretildi: duyurular/feed.xml (${dSayi} ilan), bulten/feed.xml (${bSayi} haftalık sayı)`);
