// Kullanım: node tools/build-rss.mjs
// bulten/feed.xml (haftalık tek baskı — IFTTT/Reddit spam korumalı)
// ve duyurular/feed.xml (Discord #oyun-duyurusu açık masa ilanları) RSS 2.0 akışlarını üretir.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://rpgcommunity.live';
const DISCORD_DAVET = 'https://discord.gg/W9HGQgy';

const escXml = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const escHtml = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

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
      const ozetHtml = escHtml(m.ozet || '').replace(/\r?\n/g, '<br/>');
      const paragraflar = [
        ozetHtml ? `<p>${ozetHtml}</p>` : '',
        m.yazar ? `<p><strong>Oyun Yöneticisi / İlan Sahibi:</strong> ${escHtml(m.yazar)}</p>` : '',
        `<p>🎲 <strong>Katılmak için Discord sunucumuz:</strong> ${DISCORD_DAVET}</p>`,
        `<p>📋 <strong>Tüm açık masalar:</strong> ${SITE}/duyurular/</p>`,
      ]
        .filter(Boolean)
        .join('\n');

      return `    <item>
      <title>${escXml(baslik)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="false">rpgcommunity-duyuru-${escXml(m.id)}</guid>
      <pubDate>${escXml(rfc822(m.tarih))}</pubDate>
      <category>${escXml(sistem)}</category>
      <description>${escXml(paragraflar)}</description>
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

function sonGazetePngBul() {
  const klasor = 'img/bulten';
  if (!existsSync(klasor)) return null;
  const dosyalar = readdirSync(klasor)
    .filter((f) => /^haftalik-\d{4}-W\d{2}\.png$/.test(f))
    .sort()
    .reverse();
  if (!dosyalar.length) return null;
  const dosya = dosyalar[0];
  const tamYol = join(klasor, dosya);
  const st = statSync(tamYol);
  const m = dosya.match(/^haftalik-(\d{4}-W(\d{2}))\.png$/);
  return {
    dosya,
    kod: m[1],
    hafta: Number(m[2]),
    url: `${SITE}/img/bulten/${dosya}`,
    boyut: st.size,
    tarih: st.mtime,
  };
}

function bultenRssUret() {
  const bultenYol = 'data/bulten.json';
  if (!existsSync(bultenYol)) return 0;
  const bulten = JSON.parse(readFileSync(bultenYol, 'utf8'));
  const etkinlikler = existsSync('data/bulten-etkinlikler.json')
    ? JSON.parse(readFileSync('data/bulten-etkinlikler.json', 'utf8'))
    : [];

  const png = sonGazetePngBul();
  const simdi = png ? png.tarih : new Date();
  const h = png ? { kod: png.kod, hafta: png.hafta } : isoHafta(simdi);
  const baslik = `RPG Community Haftalık FRP Bülteni — Sayı #${h.hafta} (${tarihTr(simdi)})`;
  const link = png ? png.url : `${SITE}/bulten/?sayi=${h.kod}`;
  const guid = png ? `rpgcommunity-bulten-png-${h.kod}` : `rpgcommunity-bulten-${h.kod}`;
  const pubDate = png ? rfc822(png.tarih.toISOString()) : rfc822(bulten.guncelleme);

  const haberSatir = (bulten.haberler || [])
    .slice(0, 5)
    .map((x) => `• [${x.kaynak}] ${x.baslik}`);
  const gorulenEtk = new Set();
  const etkSatir = (Array.isArray(etkinlikler) ? etkinlikler : [])
    .filter((e) => {
      const k = `${e.kurum}|${e.baslik}`;
      if (gorulenEtk.has(k)) return false;
      gorulenEtk.add(k);
      return true;
    })
    .slice(0, 3)
    .map((e) => `• [${e.sehir}] ${e.kurum}: ${e.baslik}`);
  const ytSatir = (bulten.videolar || [])
    .slice(0, 2)
    .map((v) => `• [${v.kanal}] ${v.baslik}`);

  const aciklama = [
    `<p>Bu haftanın Türkiye FRP, masaüstü RPG ve kulüp etkinlikleri özeti:</p>`,
    haberSatir.length ? `<p><strong>ÖNE ÇIKAN HABERLER:</strong><br/>${haberSatir.map(escHtml).join('<br/>')}</p>` : '',
    etkSatir.length ? `<p><strong>KULÜP &amp; DERNEK ETKİNLİKLERİ:</strong><br/>${etkSatir.map(escHtml).join('<br/>')}</p>` : '',
    ytSatir.length ? `<p><strong>BAĞIMSIZ TÜRKÇE FRP YOUTUBE:</strong><br/>${ytSatir.map(escHtml).join('<br/>')}</p>` : '',
    `<p>Tam bülten ve tüm linkler: ${SITE}/bulten/<br/>Discord: ${DISCORD_DAVET}</p>`,
  ]
    .filter(Boolean)
    .join('\n');

  const enclosureTag = png
    ? `\n      <enclosure url="${escXml(png.url)}" length="${png.boyut}" type="image/png" />`
    : '';

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>RPG Community Haftalık FRP Bülteni</title>
    <link>${SITE}/bulten/</link>
    <atom:link href="${SITE}/bulten/feed.xml" rel="self" type="application/rss+xml" />
    <description>Haftalık Türkiye RPG/FRP haberleri, kulüp etkinlikleri ve bağımsız Türkçe FRP YouTube seçkisi.</description>
    <language>tr</language>
    <lastBuildDate>${escXml(pubDate)}</lastBuildDate>
    <item>
      <title>${escXml(baslik)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="false">${escXml(guid)}</guid>
      <pubDate>${escXml(pubDate)}</pubDate>
      <category>Bülten</category>${enclosureTag}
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
