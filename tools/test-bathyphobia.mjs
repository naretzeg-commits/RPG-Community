import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const gameDir = join(root, 'araclar', 'ilk-oyun', 'bathyphobia');
const htmlPath = join(gameDir, 'uygulama.html');

// 1. Dosya mevcut ve boş değil.
assert.ok(existsSync(htmlPath), 'uygulama.html bulunamadı');
const html = readFileSync(htmlPath, 'utf8');
assert.ok(html.length > 100000, 'uygulama.html beklenenden kısa');

// 2. Tüm <script> blokları sözdizimi hatası vermeden ayrıştırılır.
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
assert.ok(scripts.length >= 2, 'En az 2 <script> bloğu bekleniyordu');
scripts.forEach((m, i) => {
  new vm.Script(m[1], { filename: `bathyphobia-script-${i}.js` });
});

// 3. 3 rol portresi diskte mevcut.
for (const file of ['erdem.jpg', 'karaca.jpg', 'yalcin.jpg']) {
  assert.ok(existsSync(join(gameDir, 'img', file)), `Eksik portre: img/${file}`);
}

// 4. 3 rolün her birinde 7 stat sayısal olarak tanımlı.
const statKeys = ['tek', 'sin', 'bun', 'guc', 'hiz', 'cat', 'kor'];
for (const role of ['hydrophone', 'machinist', 'observer']) {
  const idx = html.indexOf(`${role}:{id:"${role}"`);
  assert.ok(idx >= 0, `Rol tanımı eksik: ${role}`);
  const chunk = html.slice(idx, idx + 450);
  for (const k of statKeys) {
    assert.match(chunk, new RegExp(`\\b${k}:\\d+`), `${role} için ${k} statı eksik`);
  }
}

// 5. Kritik DOM ID'leri mevcut.
const requiredIds = [
  'roleModal',
  'archiveModal',
  'missionHud',
  'mhGoal',
  'mhGear',
  'mhCard',
  'guideBar',
  'rollStrip',
  'dilemmaTape',
  'help',
  'journal',
];
for (const id of requiredIds) {
  assert.ok(html.includes(`id="${id}"`), `Eksik DOM ID: #${id}`);
}

// 6. Dar ekran HUD çakışma koruması.
assert.ok(html.includes('@media(max-width:1280px){#guideBar{top:52px'), 'Dar ekran #guideBar kuralı eksik');

// 7. Erken ikilem (d_shallow_valve) ve tüm minD < maxD tutarlılığı.
assert.ok(html.includes('d_shallow_valve:{id:"d_shallow_valve",minD:720,maxD:1650'), 'd_shallow_valve erken ikilemi eksik');
const rangeMatches = [...html.matchAll(/minD:(\d+(?:e\d+)?),maxD:(\d+(?:e\d+)?)/g)];
assert.ok(rangeMatches.length >= 15, `Beklenenden az minD/maxD aralığı: ${rangeMatches.length}`);
for (const m of rangeMatches) {
  const minD = Number(m[1]);
  const maxD = Number(m[2]);
  assert.ok(minD < maxD, `Geçersiz derinlik aralığı: minD=${minD} >= maxD=${maxD}`);
}

// 8. V8 yeni derinlik olayları, son eşikleri ve Makinist kart/kod tutarlılığı.
const v8Events = ['t_thermocline_fog', 'o_hull_bolt_ping', 'm_abyssal_shear', 'm_hull_choir_hum'];
for (const ev of v8Events) {
  assert.ok(html.includes(`{id:"${ev}"`), `Eksik V8 derinlik olayı: ${ev}`);
}
assert.ok(html.includes('e.exposure>=.38') && html.includes('e.exposure>=.52'), 'V8 son eşikleri eksik');
assert.ok(html.includes('SAĞ DÖNÜŞ · YARIM KALAN SEFER'), 'V8 erken tahliye temiz başlığı eksik');
assert.ok(html.includes('Maruziyet baskısı +%15') && html.includes('o.exposure>.2?1.15:1'), 'Makinist +%15 kart/kod tutarlılığı eksik');

// 9. V9 Sefer Arşivi, 3 yükseliş olayı ve rol bazlı kabin tepkileri.
assert.ok(html.includes('data-archive') && html.includes('function openArchiveModal()'), 'V9 Sefer Arşivi UI/JS eksik');
assert.ok(html.includes('unlockedEndings') && html.includes('maxDepth'), 'V9 arşiv şeması (unlockedEndings/maxDepth) eksik');
const v9AscentEvents = ['a_decompression_groan', 'a_shadow_sonar', 'a_surface_static'];
for (const ev of v9AscentEvents) {
  assert.ok(html.includes(`{id:"${ev}"`), `Eksik V9 yükseliş olayı: ${ev}`);
}
const rvIdx = html.indexOf('var ROLE_VOICE={');
assert.ok(rvIdx >= 0, 'ROLE_VOICE tablosu eksik');
const rvBlock = html.slice(rvIdx, html.indexOf('function W(', rvIdx));
for (const role of ['hydrophone', 'machinist', 'observer']) {
  assert.ok(rvBlock.includes(`${role}:{`), `ROLE_VOICE içinde rol eksik: ${role}`);
}
for (const key of ['depth_10912', 'first_crack', 'first_fault', 'retreat_start']) {
  assert.ok((rvBlock.match(new RegExp(`\\b${key}:`, 'g')) || []).length === 3, `ROLE_VOICE ${key} 3 rol için tanımlı değil`);
}
assert.ok(html.includes('PANİK (d20)') && html.includes('t&&W(t,5.2)') && html.includes('#rollStrip{position:fixed;top:52px;right:14px;') && html.includes('#rollStrip{top:118px;right:12px;width:min(92vw,340px)}'), 'V9.1/V9.3 panik etiketi / roleSay / rollStrip konum düzeltmeleri eksik');
assert.ok(html.includes('Ae("guideFocus").onmousedown=e=>e.preventDefault()') && html.includes('Ae("guideFocus").blur();'), 'V9.3 #guideFocus odak koruması eksik');
assert.ok((html.match(/_rsKey="",/g) || []).length === 2, 'V9.3 Vs() ve Cp() içinde _rsKey sıfırlaması eksik');

// 10. V9.2 hata avı regresyon testleri (tüm 7 son, yükseliş olayı limiti, modal tuş kilidi, Yn kapanışı, CANLI SİCİL panik formatı, #mhCard blur).
assert.ok(html.includes('cause:l?n:"",endingId:n,'), 'rp() endingId döndürmüyor (sağ dönüş sonları arşive işlenmez)');
assert.ok(html.includes('n.eventCount>=(u.s.returning?20:16)'), 'Yükseliş olay limiti 16da takılıyor');
assert.ok(html.includes('if((Ae("archiveModal")&&!Ae("archiveModal").hidden)||(Ae("roleModal")&&!Ae("roleModal").hidden))return;'), 'Modal açıkken tuş sızıntısı koruması eksik');
assert.ok(html.includes('closeRoleModal(),closeArchiveModal(),'), 'Ekran değişiminde (Yn) modal kapanışı eksik');
assert.ok(html.includes('PANİK: ${r.label||""}'), 'CANLI SİCİL panik zarı formatı eksik');
assert.ok(html.includes('Ae("mhCard").blur();'), '#mhCard tıklama sonrası blur eksik');

// 11. Tüm save() stat anahtarları ve mh()/dp() çalışma zamanı testi (sağ dönüş + ölüm sonları dahil).
const validStats = new Set(statKeys);
for (const m of html.matchAll(/\.save\("([^"]+)"/g)) {
  assert.ok(validStats.has(m[1]), `Geçersiz save() stat anahtarı: ${m[1]}`);
}
{
  const s0 = html.indexOf('var fh="bathyphobia_cosmic_v4"');
  const s1 = html.indexOf('function fp(', s0);
  const store = new Map();
  const mockLS = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
  const sb = { module: { exports: {} }, window: { localStorage: mockLS } };
  vm.runInNewContext(html.slice(s0, s1) + '; module.exports = { fh, mh, dp };', sb);
  const { mh, dp } = sb.module.exports;
  dp({ role: 'machinist', name: 'A. Karaca', code: '07-M', outcome: 'SAĞ DÖNÜŞ', death: false, retreated: true, cause: '', endingId: 'retreat', depth: 11200, dilemmas: {}, scars: [] }, mockLS);
  dp({ role: 'observer', name: 'S. Yalçın', code: '07-G', outcome: 'KURTARMA TUTANAĞI', death: false, retreated: false, cause: '', endingId: 'up', depth: 15800, dilemmas: {}, scars: [] }, mockLS);
  dp({ role: 'hydrophone', name: 'N. Erdem', code: '07-B', outcome: 'GÖVDE ÇÖKÜŞÜ', death: true, retreated: false, cause: 'crush', endingId: 'crush', depth: 14100, dilemmas: {}, scars: [] }, mockLS);
  const mem = mh(mockLS);
  assert.strictEqual(mem.count, 3);
  assert.strictEqual(mem.maxDepth, 15800);
  assert.strictEqual(JSON.stringify(mem.unlockedEndings), '["retreat","up","crush"]');
}

// 12. Yeni eklenen metinlerde AI-slop yok.
const SLOP_RE = /fısıl|gölge|yankılan|kadim|gizemli|esrarengiz|\baura\b/i;
const newBlocks = [
  html.slice(html.indexOf('d_shallow_valve:{id:"d_shallow_valve"'), html.indexOf('d_thermocline_drift:{')),
  html.slice(html.indexOf('<dt>I &nbsp;·&nbsp; Görevli Kartı</dt>'), html.indexOf('<dt>U &nbsp;·&nbsp; Ekipman')),
  html.slice(html.indexOf('{id:"t_thermocline_fog"'), html.indexOf('{id:"b_deep_silence"')),
  rvBlock,
];
for (const block of newBlocks) {
  assert.ok(block.length > 20, 'Kontrol bloğu bulunamadı');
  assert.equal(SLOP_RE.test(block), false, 'Yeni eklenen metinde AI-slop ifadesi tespit edildi');
}

console.log(`test-bathyphobia: OK (${scripts.length} scripts, 3 roles x 7 stats, ${requiredIds.length} DOM IDs, ${rangeMatches.length} depth ranges)`);
