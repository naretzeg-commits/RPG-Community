// Tek seferlik: seçilen Wikimedia Commons fotoğraflarını 1280 px genişlikte indirir, atıf bilgisini data/foto-atiflar.json'a yazar.
import { mkdirSync, writeFileSync } from 'node:fs';

const UA = 'site-image-research/1.0 (free-licence image download)';
const SECIM = [
  ['kapadokya', 'File:Fairy Chimneys, Cappadocia region, Turkey.jpg'],
  ['sumela', 'File:Sumela Monastery as seen from a distance.jpg'],
  ['akdamar', 'File:Akdamar Island on Lake Van with the Armenian Church of the Holy Cross and Mount Artos in the background.jpg'],
  ['kizkalesi', 'File:Kızkalesi - Korykos, Mersin 2016-11-20 01-2.jpg'],
  ['pamukkale', 'File:Pamukkale Travertines - 2014.10 - panoramio.jpg'],
];
mkdirSync('img/foto', { recursive: true });
const temiz = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const atiflar = [];
for (const [ad, baslik] of SECIM) {
  const url = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', titles: baslik, prop: 'imageinfo', iiprop: 'url|extmetadata|size', iiurlwidth: '1280' });
  const j = await (await fetch(url, { headers: { 'User-Agent': UA } })).json();
  const ii = Object.values(j.query.pages)[0].imageinfo[0];
  const m = ii.extmetadata;
  const lisans = m.LicenseShortName?.value ?? '';
  if (!/public domain|cc0|cc by/i.test(lisans)) throw new Error('Lisans uygun değil: ' + baslik + ' ' + lisans);
  const r = await fetch(ii.thumburl, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error('İndirilemedi: ' + baslik + ' ' + r.status);
  const buf = Buffer.from(await r.arrayBuffer());
  writeFileSync(`img/foto/${ad}.jpg`, buf);
  atiflar.push({ dosya: `img/foto/${ad}.jpg`, ad: temiz(m.ObjectName?.value) || baslik.replace('File:', ''), yazar: temiz(m.Artist?.value).slice(0, 80), lisans, lisansUrl: m.LicenseUrl?.value ?? '', kaynak: ii.descriptionurl, boyut: buf.length });
  console.log(ad, lisans, Math.round(buf.length / 1024) + ' KB');
  await new Promise((r) => setTimeout(r, 1500));
}
writeFileSync('data/foto-atiflar.json', JSON.stringify(atiflar, null, 2) + '\n');
