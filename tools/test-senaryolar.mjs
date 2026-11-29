import assert from 'node:assert/strict';
import { SENARYO_SISTEMLER, SENARYOLAR, ACIK_KAYNAK_SENARYOLAR, senaryoSuz, senaryoMarkdown, senaryoHtml } from '../assets/tools/senaryolar.js';

assert.equal(SENARYOLAR.length, 8, '8 hazır senaryo olmalı (5 D&D 5e SRD + Cairn + Fate + Yazılı RP)');
assert.ok(ACIK_KAYNAK_SENARYOLAR.length >= 6, 'en az 6 doğrulanmış açık kaynak one-shot arşivi olmalı');
for (const a of ACIK_KAYNAK_SENARYOLAR) {
  assert.ok(a.url.startsWith('https://'), `${a.ad} geçerli HTTPS URL olmalı`);
  assert.ok(a.lisans && a.yazar, `${a.ad} lisans ve yazar bilgisi taşımalı`);
}
assert.ok(SENARYO_SISTEMLER.includes('D&D 5e SRD'));
assert.ok(SENARYO_SISTEMLER.includes('Cairn'));
assert.ok(SENARYO_SISTEMLER.includes('Fate Condensed'));
assert.ok(SENARYO_SISTEMLER.includes('Yazılı RP'));

assert.equal(senaryoSuz(SENARYOLAR, { sistem: 'D&D 5e SRD' }).length, 5);
assert.equal(senaryoSuz(SENARYOLAR, { sistem: 'Cairn' }).length, 1);
assert.equal(senaryoSuz(SENARYOLAR, { sistem: 'Fate Condensed' }).length, 1);
assert.equal(senaryoSuz(SENARYOLAR, { sistem: 'Yazılı RP' }).length, 1);
assert.ok(senaryoSuz(SENARYOLAR, { ara: 'saatçi' }).some((x) => x.id === 'kayip-saatcinin-defteri'));
assert.ok(senaryoSuz(SENARYOLAR, { ara: 'kızılgeçit' }).some((x) => x.id === 'kizilgecit-baris-masasi'));

for (const s of SENARYOLAR) {
  assert.ok(s.sahneler.length >= 3, `${s.id} en az 3 sahne içermeli`);
  const md = senaryoMarkdown(s);
  assert.ok(md.includes(`# ${s.ad}`), `${s.id} Markdown başlığı`);
  assert.ok(md.includes('## GM Notu'), `${s.id} GM notu`);
  const html = senaryoHtml(s);
  assert.ok(!html.includes('<h1'), `${s.id} HTML çıktısında h1 olmamalı`);
  assert.ok(html.includes('<h2>'), `${s.id} HTML başlığı h2 olmalı`);
}

console.log('test-senaryolar: OK (8 senaryo, 4 sistem)');
