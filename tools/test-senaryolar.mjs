import assert from 'node:assert/strict';
import { SENARYO_SISTEMLER, SENARYOLAR, ACIK_KAYNAK_SENARYOLAR, senaryoSuz, senaryoMarkdown, senaryoHtml } from '../assets/tools/senaryolar.js';

assert.ok(SENARYOLAR.length >= 1);
assert.ok(ACIK_KAYNAK_SENARYOLAR.length >= 6, 'en az 6 doğrulanmış açık kaynak one-shot arşivi olmalı');
for (const a of ACIK_KAYNAK_SENARYOLAR) {
  assert.ok(a.url.startsWith('https://'), `${a.ad} geçerli HTTPS URL olmalı`);
  assert.ok(a.lisans && a.yazar, `${a.ad} lisans ve yazar bilgisi taşımalı`);
}
assert.ok(SENARYO_SISTEMLER.includes('Cairn'));

// Her hazır senaryo açık lisanslı, yazarı ve özgün kaynağı belli olmalı (yapay zekâ yazımı özgün senaryo yok)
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
  // sayfa içi bağlantılar gerçekten bir başlığa gitmeli
  const idler = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  for (const [, h] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(idler.has(h), `${s.id}: #${h} hedefi yok`);
}

const cas = SENARYOLAR.find((s) => s.id === 'kan-olmlarinin-yukselisi');
assert.equal(senaryoSuz(SENARYOLAR, { sistem: 'Cairn' }).length, SENARYOLAR.length);
assert.ok(senaryoSuz(SENARYOLAR, { ara: 'rusal' }).includes(cas), 'bölüm metni aranabilmeli');
assert.ok(senaryoSuz(SENARYOLAR, { ara: 'METAN' }).includes(cas));
assert.equal(senaryoSuz(SENARYOLAR, { ara: 'zzzyok' }).length, 0);
const html = senaryoHtml(cas);
assert.ok(html.includes('<table>') && html.includes('<b>'), 'tablo ve kalın biçim');
for (const kod of ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10a', 'C10b', 'C11']) assert.ok(html.includes(`>${kod}.`), `${kod} odası var`);

console.log(`test-senaryolar: OK (${SENARYOLAR.length} senaryo)`);
