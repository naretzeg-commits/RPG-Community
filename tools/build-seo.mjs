// Kullanım:
//   node tools/build-seo.mjs                   → tüm HTML sayfalarına canonical, og:url ve JSON-LD yapısal veri ekler.
//   node tools/build-seo.mjs --only=a,b        → yalnızca belirtilen dosya/klasörleri işler.
//   node tools/build-seo.mjs --check           → salt-okunur denetim; canonical/og:url/JSON-LD uyumsuzluğunda hata döner.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { SITE_URL, SITE_AD, DISCORD_URL } from './site-config.mjs';

export const KOKLER = ['index.html', 'araclar', 'bestiyer', 'duyurular', 'homebrew', 'misir-mitleri', 'profil', 'rp-arsivi', 'kulliyat', 'kulupler', 'gizlilik', 'hakkinda', 'efsaneler', 'site-haritasi'];
const BUGUN = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());

export function topla(yol, sonuc = []) {
  const st = statSync(yol);
  if (st.isFile() && yol.endsWith('.html')) sonuc.push(yol);
  else if (st.isDirectory()) {
    for (const ad of readdirSync(yol)) topla(join(yol, ad), sonuc);
  }
  return sonuc;
}

const temizMetin = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const unesc = (s) => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>');

export function yolUrl(dosya) {
  const norm = dosya.replaceAll('\\', '/').replace(/^\.\//, '');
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

export function semalar(dosya, html, url) {
  const tamUrl = `${SITE_URL}${url}`;
  const baslik = unesc(html.match(/<title>(.*?)<\/title>/i)?.[1] || SITE_AD).split('|')[0].trim();
  const aciklama = unesc(html.match(/<meta name="description" content="(.*?)">/i)?.[1] || '');
  const h1 = unesc(temizMetin(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || baslik));
  const norm = dosya.replaceAll('\\', '/').replace(/^\.\//, '');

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

  if (norm.startsWith('efsaneler/') && norm !== 'efsaneler/index.html') {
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
      ekmekKirintisi([['Ana sayfa', '/'], ['Anadolu Efsaneleri', '/efsaneler/'], [h1, url]]),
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

export function seoUygula(dosya, hamHtml, bugun = BUGUN) {
  const eol = hamHtml.includes('\r\n') ? '\r\n' : '\n';
  const norm = dosya.replaceAll('\\', '/').replace(/^\.\//, '');
  let html = hamHtml;

  // Önceki seo bloğunu (CRLF ve tekil CR dahil) ve öncesinde birikmiş boş satırları temizle (idempotent)
  html = html.replace(/(?:[ \t]*(?:\r\n|\r|\n))*<!-- seo:start -->[\s\S]*?<!-- seo:end -->(?:[ \t]*(?:\r\n|\r|\n))*/g, eol);
  // Blok dışına taşmış kopya canonical / og:url etiketlerini temizle
  html = html.replace(/^[ \t]*<link\b[^>]*\brel="canonical"[^>]*>\r?\n?/gim, '');
  html = html.replace(/^[ \t]*<meta\b[^>]*\bproperty="og:url"[^>]*>\r?\n?/gim, '');
  // </head> hemen öncesindeki aşırı boş satırları (tekil CR dahil) tek satıra indir
  html = html.replace(/(?:[ \t]*(?:\r\n|\r|\n)){2,}(?=<\/head>)/i, eol);

  const url = yolUrl(norm);
  const tamUrl = `${SITE_URL}${url}`;
  const derinlik = norm.split('/').length - 1;
  const kok = '../'.repeat(derinlik);
  const ogKart = norm.startsWith('bestiyer/') ? 'bestiyer'
    : norm.startsWith('araclar/') ? 'araclar'
      : norm.startsWith('kulliyat/') ? 'kulliyat'
        : norm.startsWith('kulupler/') ? 'kulupler'
          : 'ana';
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': semalar(norm, html, url) }).replace(/</g, '\\u003c');
  const satirlar = [
    '<!-- seo:start -->',
    `<link rel="canonical" href="${tamUrl}">`,
    `<link rel="manifest" href="${kok}manifest.webmanifest">`,
    `<meta property="og:url" content="${tamUrl}">`,
    `<meta property="og:image" content="${SITE_URL}/img/og/${ogKart}.svg">`,
    `<script type="application/ld+json">${jsonLd}</script>`,
    `<script>if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('${kok}sw.js').catch(()=>{});</script>`,
    `<script type="module" src="${kok}assets/tools/hizli-ara.js" data-hizli-ara data-kok="${kok}"></script>`,
    '<!-- seo:end -->',
  ];
  const blok = satirlar.join(eol);
  html = html.replace(/<\/head>/i, `${blok}${eol}</head>`);

  // Alt bilgi: son güncelleme damgası (her derlemede bugünün tarihi)
  html = html.replace(/<span>&copy; (\d{4}) RPG Community[^<]*<\/span>/, `<span>&copy; $1 RPG Community · Son güncelleme: ${bugun}</span>`);
  return html;
}

export function seoDogrula(dosya, html) {
  const hatalar = [];
  const norm = dosya.replaceAll('\\', '/').replace(/^\.\//, '');
  const beklenenUrl = `${SITE_URL}${yolUrl(norm)}`;

  const canonlar = [...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/gi)].map((m) => m[1]);
  if (canonlar.length !== 1) hatalar.push(`${norm}: tam 1 canonical beklenir, ${canonlar.length} bulundu`);
  else if (canonlar[0] !== beklenenUrl) hatalar.push(`${norm}: canonical uyumsuz (${canonlar[0]} !== ${beklenenUrl})`);

  const oglar = [...html.matchAll(/<meta\b[^>]*\bproperty="og:url"[^>]*\bcontent="([^"]+)"/gi)].map((m) => m[1]);
  if (oglar.length !== 1) hatalar.push(`${norm}: tam 1 og:url beklenir, ${oglar.length} bulundu`);
  else if (oglar[0] !== beklenenUrl) hatalar.push(`${norm}: og:url uyumsuz (${oglar[0]} !== ${beklenenUrl})`);

  const jldler = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const jldObjeler = [];
  for (const raw of jldler) {
    try { jldObjeler.push(JSON.parse(raw)); } catch { hatalar.push(`${norm}: geçersiz JSON-LD`); }
  }
  const graphObjeler = jldObjeler.filter((o) => Array.isArray(o['@graph']));
  const digerObjeler = jldObjeler.filter((o) => !Array.isArray(o['@graph']));
  const yalnizItemList = digerObjeler.every((o) => o['@type'] === 'ItemList');
  if (graphObjeler.length !== 1 || !yalnizItemList) {
    hatalar.push(`${norm}: tam 1 SEO JSON-LD (@graph) beklenir, ${jldler.length} bulundu`);
  } else {
    const graph = graphObjeler[0]['@graph'];
    const ilkUrl = graph[0]?.url;
    if (ilkUrl && ilkUrl !== beklenenUrl) {
      hatalar.push(`${norm}: JSON-LD url uyumsuz (${ilkUrl} !== ${beklenenUrl})`);
    }
    const ekmek = graph.find((g) => g['@type'] === 'BreadcrumbList');
    const sonAdim = ekmek?.itemListElement?.[ekmek.itemListElement.length - 1]?.item;
    if (sonAdim && sonAdim !== beklenenUrl) {
      hatalar.push(`${norm}: Breadcrumb son adım uyumsuz (${sonAdim} !== ${beklenenUrl})`);
    }
  }

  return hatalar;
}

function cli() {
  const args = process.argv.slice(2);
  const checkMod = args.includes('--check');
  const onlyArg = args.find((a) => a.startsWith('--only='));
  const hedefler = onlyArg
    ? onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean)
    : KOKLER;

  const dosyalar = hedefler.flatMap((k) => topla(k)).filter((d) => !d.endsWith('uygulama.html'));

  if (checkMod) {
    const hatalar = [];
    for (const dosya of dosyalar) {
      const html = readFileSync(dosya, 'utf8');
      hatalar.push(...seoDogrula(dosya, html));
    }
    if (hatalar.length) {
      for (const h of hatalar) console.error('SEO HATA:', h);
      console.error(`SEO denetimi başarısız: ${hatalar.length} sorun (${dosyalar.length} sayfa)`);
      process.exit(1);
    }
    console.log(`SEO denetimi geçti → ${dosyalar.length} sayfa, 0 hata`);
    return;
  }

  let islenen = 0;
  for (const dosya of dosyalar) {
    const html = readFileSync(dosya, 'utf8');
    const yeni = seoUygula(dosya, html);
    writeFileSync(dosya, yeni);
    islenen++;
  }
  console.log(`SEO (canonical + JSON-LD) → ${islenen} sayfa`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  cli();
}
