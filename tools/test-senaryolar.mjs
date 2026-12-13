import assert from 'node:assert/strict';
import {
  SENARYO_SISTEMLER, SENARYOLAR, INTERAKTIF_SENARYOLAR,
  ACIK_KAYNAK_SENARYOLAR, senaryoSuz, senaryoMarkdown, senaryoHtml,
} from '../assets/tools/senaryolar.js';
import { durumBaslat, secenekUygula, geriAl, grafDogrula } from '../assets/tools/senaryo-motoru.js';

assert.ok(SENARYOLAR.length >= 1);
assert.ok(ACIK_KAYNAK_SENARYOLAR.length >= 6, 'en az 6 doğrulanmış açık kaynak one-shot arşivi olmalı');
for (const a of ACIK_KAYNAK_SENARYOLAR) {
  assert.ok(a.url.startsWith('https://'), `${a.ad} geçerli HTTPS URL olmalı`);
  assert.ok(a.lisans && a.yazar, `${a.ad} lisans ve yazar bilgisi taşımalı`);
}
assert.ok(SENARYO_SISTEMLER.includes('Cairn'));

// Her hazır masaüstü senaryo açık lisanslı, yazarı ve özgün kaynağı belli olmalı
for (const s of SENARYOLAR) {
  assert.match(s.lisans, /^CC BY/, `${s.id} açık lisanslı olmalı`);
  assert.ok(s.yazar && s.kaynakUrl?.startsWith('https://'), `${s.id} yazar ve özgün kaynak bağlantısı taşımalı`);
  assert.ok(SENARYO_SISTEMLER.includes(s.sistem), `${s.id} sistemi listede olmalı`);
  assert.ok(s.sahneler.length >= 3, `${s.id} en az 3 sahne içermeli (Çanta için)`);
  const md = senaryoMarkdown(s);
  assert.ok(md.includes(`# ${s.ad}`) && md.includes('## GM Notu') && md.includes('## Çeviri notu'), `${s.id} Markdown`);
  const html = senaryoHtml(s);
  assert.ok(!html.includes('<h1') && html.includes('<h2>'), `${s.id} başlık düzeni`);
  assert.ok(html.includes(s.kaynakUrl) && html.includes('yapay zekâ desteğiyle'), `${s.id} kaynak ve çeviri notu`);
  assert.ok(!/<script|javascript:/i.test(html), `${s.id} güvenli HTML`);
  const idler = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  for (const [, h] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(idler.has(h), `${s.id}: #${h} hedefi yok`);
}

// Oynanabilir interaktif senaryolar (Özgün CC BY + Kamu Malı / Public Domain uyarlamaları)
const SLOP_RE = /\b(fısıl\w*|kadim\w*|yankılan\w*|gizemli\s+aura|gölgelerin\s+dans)\b/i;
assert.ok(INTERAKTIF_SENARYOLAR.length >= 4, 'en az 4 oynanabilir interaktif senaryo olmalı');
for (const s of INTERAKTIF_SENARYOLAR) {
  assert.match(s.lisans, /Public Domain|CC BY/i, `${s.id} açık lisans veya kamu malı olmalı`);
  assert.ok(s.yazar && s.kaynakUrl?.startsWith('https://'), `${s.id} yazar ve kaynak URL taşımalı`);
  assert.ok(!/yusufacar/i.test(s.kapak || ''), `${s.id} Yusuf Açar kapağı kullanmamalı`);
  assert.ok(!SLOP_RE.test(JSON.stringify(s)), `${s.id} AI-slop klişesi içermemeli`);
  const rapor = grafDogrula(s);
  assert.equal(rapor.gecerli, true, `${s.id} graf hataları: ${rapor.hatalar.join('; ')}`);
  assert.ok(rapor.dallanmaSayisi >= 2, `${s.id} gerçek dallanma içermeli (bulunan: ${rapor.dallanmaSayisi})`);
  assert.ok(rapor.sonlar.length >= 6, `${s.id} en az 6 farklı son içermeli (bulunan: ${rapor.sonlar.join(', ')})`);
  const kararSahneleri = Object.values(s.sahneler).filter((x) => !x.bitis);
  for (const ks of kararSahneleri) {
    assert.ok((ks.secenekler || []).length >= 3, `${s.id}/${ks.id} en az 3 seçenek içermeli`);
  }
  const finalHatlari = kararSahneleri.filter((x) => x.adimNo === 3);
  assert.ok(finalHatlari.length >= 2, `${s.id} tek final darboğazına düşmemeli (>=2 final hattı)`);
}

// Uçtan uca oynanabilir senaryo testi: Tepegöz'ün Mağarası (Koç Postu -> Kurnazlık Sonu + Geri Al)
const dk = INTERAKTIF_SENARYOLAR.find((x) => x.id === 'tepegozun-magarasi');
let d = durumBaslat(dk, dk.rol);
d = secenekUygula(dk, d, 'dk-suru', 16).durum;
assert.equal(d.sahneId, 'arka_kovuk');
assert.ok(d.envanter.some((e) => e.id === 'koc-postu'));
const g = geriAl(d);
assert.equal(g.geriAlindi, true);
assert.equal(g.durum.sahneId, 'giris');
d = secenekUygula(dk, d, 'dk-kilic-incele', 15).durum;
assert.equal(d.sahneId, 'cikis_oyunu');
d = secenekUygula(dk, d, 'dk-post-kacis', 14).durum;
assert.equal(d.sahneId, 'son_kurnaz');
assert.equal(d.bitti, true);

const cas = SENARYOLAR.find((s) => s.id === 'kan-olmlarinin-yukselisi');
assert.equal(senaryoSuz(SENARYOLAR, { sistem: 'Cairn' }).length, SENARYOLAR.length);
assert.ok(senaryoSuz(SENARYOLAR, { ara: 'rusal' }).includes(cas), 'bölüm metni aranabilmeli');
assert.ok(senaryoSuz(SENARYOLAR, { ara: 'METAN' }).includes(cas));
assert.equal(senaryoSuz(SENARYOLAR, { ara: 'zzzyok' }).length, 0);
const html = senaryoHtml(cas);
assert.ok(html.includes('<table>') && html.includes('<b>'), 'tablo ve kalın biçim');
for (const kod of ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10a', 'C10b', 'C11']) assert.ok(html.includes(`>${kod}.`), `${kod} odası var`);

console.log(`test-senaryolar: OK (${SENARYOLAR.length} GM kitapçığı + ${INTERAKTIF_SENARYOLAR.length} oynanabilir dallanan macera)`);

const kuyu = INTERAKTIF_SENARYOLAR.find(s => s.id === 'tuz-kuyusunun-bekcisi');
const finaller = Object.values(kuyu.sahneler).filter(s => s.bitis);
assert.equal(finaller.length, 6);
assert.equal(new Set(finaller.map(s => s.kart[0])).size, finaller.length);
for (const son of finaller) {
  assert.equal(son.kart.length, 4);
  assert.ok(son.kart.every(x => x.trim().length));
}
