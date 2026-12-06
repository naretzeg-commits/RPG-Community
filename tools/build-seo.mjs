// Kullanım: node tools/build-seo.mjs  →  tüm HTML sayfalarına canonical, og:url ve JSON-LD yapısal veri ekler.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_URL, SITE_AD, DISCORD_URL } from './site-config.mjs';

const KOKLER = ['index.html', 'araclar', 'bestiyer', 'duyurular', 'homebrew', 'misir-mitleri', 'profil', 'rp-arsivi', 'kulliyat', 'kulupler', 'gizlilik', 'hakkinda', 'efsaneler', 'site-haritasi'];
const BUGUN = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());

function topla(yol, sonuc = []) {
  const st = statSync(yol);
  if (st.isFile() && yol.endsWith('.html')) sonuc.push(yol);
  else if (st.isDirectory()) {
    for (const ad of readdirSync(yol)) topla(join(yol, ad), sonuc);
  }
  return sonuc;
}

const temizMetin = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const unesc = (s) => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>');

function yolUrl(dosya) {
  const norm = dosya.replaceAll('\\', '/');
  if (norm === 'index.html') return '/';
  return '/' + norm.replace(/index\.html$/, '');
}

function ekmekKirintisi(adimlar) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: adimlar.map(([ad, yol], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: ad,
      item: `${SITE_URL}${yol}`,
    })),
  };
}

function semalar(dosya, html, url) {
  const tamUrl = `${SITE_URL}${url}`;
  const baslik = unesc(html.match(/<title>(.*?)<\/title>/i)?.[1] || SITE_AD).split('|')[0].trim();
  const aciklama = unesc(html.match(/<meta name="description" content="(.*?)">/i)?.[1] || '');
  const h1 = unesc(temizMetin(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || baslik));
  const norm = dosya.replaceAll('\\', '/');

  if (norm === 'index.html') {
    return [
      {
        '@type': 'Organization',
        name: SITE_AD,
        url: `${SITE_URL}/`,
        sameAs: [DISCORD_URL],
      },
      {
        '@type': 'WebSite',
        name: SITE_AD,
        url: `${SITE_URL}/`,
        inLanguage: 'tr',
        description: aciklama,
      },
    ];
  }

  if (norm.startsWith('bestiyer/') && norm !== 'bestiyer/index.html') {
    return [
      {
        '@type': 'Article',
        headline: h1,
        description: aciklama,
        inLanguage: 'tr',
        url: tamUrl,
        publisher: { '@type': 'Organization', name: SITE_AD },
      },
      ekmekKirintisi([['Ana sayfa', '/'], ['Bestiyer', '/bestiyer/'], [h1, url]]),
    ];
  }

  if (norm.startsWith('kulupler/') && norm !== 'kulupler/index.html') {
    return [
      {
        '@type': 'CollectionPage',
        name: h1,
        description: aciklama,
        inLanguage: 'tr',
        url: tamUrl,
      },
      ekmekKirintisi([['Ana sayfa', '/'], ['Kulüpler', '/kulupler/'], [h1, url]]),
    ];
  }

  if (norm === 'araclar/frp-nedir/index.html') {
    const sorular = [...html.matchAll(/<div class="faq__item"><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/gi)]
      .map((m) => ({
        '@type': 'Question',
        name: unesc(temizMetin(m[1])),
        acceptedAnswer: { '@type': 'Answer', text: unesc(temizMetin(m[2])) },
      }));
    const list = [
      {
        '@type': 'Article',
        headline: h1,
        description: aciklama,
        inLanguage: 'tr',
        url: tamUrl,
        publisher: { '@type': 'Organization', name: SITE_AD },
      },
      ekmekKirintisi([['Ana sayfa', '/'], ['Araçlar', '/araclar/'], [h1, url]]),
    ];
    if (sorular.length) list.push({ '@type': 'FAQPage', mainEntity: sorular });
    list.push({
      '@type': 'HowTo',
      name: 'İlk FRP oyununa 3 adımda başlama',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Bir masa veya grup bul', text: 'Türkiye FRP kulüpleri haritasından ilini seç ya da Discord sunucumuza katıl.' },
        { '@type': 'HowToStep', position: 2, name: 'Hazır karakter seç', text: 'Başlangıç kitindeki 4 hazır 1. seviye karakterden birini seç.' },
        { '@type': 'HowToStep', position: 3, name: 'İlk sahneyi oyna', text: 'Sadece karakterinin ne yapmak istediğini söyle; zar ve kuralları Oyun Yöneticisi yönlendirir.' },
      ],
    });
    return list;
  }

  if (norm === 'kulupler/index.html') {
    return [
      {
        '@type': 'CollectionPage',
        name: h1,
        description: aciklama,
        inLanguage: 'tr',
        url: tamUrl,
      },
      {
        '@type': 'HowTo',
        name: 'Şehrinde veya kampüste FRP kulübü kurma (5 adım)',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'İlk masayı topla', text: '3–4 meraklı kişi ve halka açık sakin bir mekân ilk buluşma için yeterli.' },
          { '@type': 'HowToStep', position: 2, name: 'Hazır karakterle başla', text: 'İlk akşamı 2–3 saatlik kısa bir maceraya ayır ve başlangıç kitini kullan.' },
          { '@type': 'HowToStep', position: 3, name: 'Düzenli duyuru çıkar', text: 'Buluşmaları en az bir hafta önceden duyuru ve afiş üreticiyle paylaş.' },
          { '@type': 'HowToStep', position: 4, name: 'Etkinlikleri kaydet', text: 'Etkinlik defteriyle dönem sonu faaliyet raporunu hazır tut.' },
          { '@type': 'HowToStep', position: 5, name: 'Haritaya ekle', text: 'Kulüp başvuru formuyla haritaya eklet, şehrindeki oyuncular seni bulsun.' },
        ],
      },
      ekmekKirintisi([['Ana sayfa', '/'], ['Kulüpler', url]]),
    ];
  }

  if (norm.startsWith('araclar/') && norm !== 'araclar/index.html') {
    return [
      {
        '@type': 'WebApplication',
        name: h1,
        description: aciklama,
        url: tamUrl,
        inLanguage: 'tr',
        applicationCategory: 'GameApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
      },
      ekmekKirintisi([['Ana sayfa', '/'], ['Araçlar', '/araclar/'], [h1, url]]),
    ];
  }

  const bolumAd = norm.startsWith('bestiyer/') ? 'Bestiyer'
    : norm.startsWith('araclar/') ? 'Araçlar'
      : norm.startsWith('kulliyat/') ? 'RPG Külliyatı'
        : norm.startsWith('kulupler/') ? 'Kulüpler'
          : norm.startsWith('duyurular/') ? 'Duyurular'
            : norm.startsWith('homebrew/') ? 'Homebrew'
              : norm.startsWith('misir-mitleri/') ? 'Mısır Mitleri'
                : norm.startsWith('profil/') ? 'Oyuncu Profili'
                  : norm.startsWith('rp-arsivi/') ? 'RP Arşivi'
                    : norm.startsWith('efsaneler/') ? 'Anadolu Efsaneleri'
                      : norm.startsWith('hakkinda/') ? 'Hakkında'
                        : norm.startsWith('site-haritasi/') ? 'Site Haritası'
                          : 'Gizlilik ve lisanslar';
  return [
    {
      '@type': 'CollectionPage',
      name: h1,
      description: aciklama,
      inLanguage: 'tr',
      url: tamUrl,
    },
    ekmekKirintisi([['Ana sayfa', '/'], [bolumAd, url]]),
  ];
}

let islenen = 0;
for (const dosya of KOKLER.flatMap((k) => topla(k))) {
  if (dosya.endsWith('uygulama.html')) continue;
  let html = readFileSync(dosya, 'utf8');
  // Önceki seo bloğunu temizle (idempotent)
  html = html.replace(/\n?<!-- seo:start -->[\s\S]*?<!-- seo:end -->/g, '');
  const url = yolUrl(dosya);
  const tamUrl = `${SITE_URL}${url}`;
  const derinlik = dosya.replaceAll('\\', '/').split('/').length - 1;
  const kok = '../'.repeat(derinlik);
  const norm = dosya.replaceAll('\\', '/');
  const ogKart = norm.startsWith('bestiyer/') ? 'bestiyer'
    : norm.startsWith('araclar/') ? 'araclar'
      : norm.startsWith('kulliyat/') ? 'kulliyat'
        : norm.startsWith('kulupler/') ? 'kulupler'
          : 'ana';
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': semalar(dosya, html, url) }).replace(/</g, '\\u003c');
  const blok = `\n<!-- seo:start -->\n<link rel="canonical" href="${tamUrl}">\n<link rel="manifest" href="${kok}manifest.webmanifest">\n<meta property="og:url" content="${tamUrl}">\n<meta property="og:image" content="${SITE_URL}/img/og/${ogKart}.svg">\n<script type="application/ld+json">${jsonLd}</script>\n<script>if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('${kok}sw.js').catch(()=>{});</script>\n<script type="module" src="${kok}assets/tools/hizli-ara.js" data-hizli-ara data-kok="${kok}"></script>\n<!-- seo:end -->`;
  html = html.replace('</head>', `${blok}\n</head>`);
  // Alt bilgi: son güncelleme damgası (her derlemede bugünün tarihi)
  html = html.replace(/<span>&copy; (\d{4}) RPG Community[^<]*<\/span>/, `<span>&copy; $1 RPG Community · Son güncelleme: ${BUGUN}</span>`);
  writeFileSync(dosya, html);
  islenen++;
}

console.log(`SEO (canonical + JSON-LD) → ${islenen} sayfa`);
