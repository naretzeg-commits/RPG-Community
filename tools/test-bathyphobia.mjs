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

// 8. Yeni eklenen metinlerde AI-slop yok.
const SLOP_RE = /fısıl|gölge|yankılan|kadim|gizemli|esrarengiz|\baura\b/i;
const newBlocks = [
  html.slice(html.indexOf('d_shallow_valve:{id:"d_shallow_valve"'), html.indexOf('d_thermocline_drift:{')),
  html.slice(html.indexOf('<dt>I &nbsp;·&nbsp; Görevli Kartı</dt>'), html.indexOf('<dt>U &nbsp;·&nbsp; Ekipman')),
];
for (const block of newBlocks) {
  assert.ok(block.length > 20, 'Kontrol bloğu bulunamadı');
  assert.equal(SLOP_RE.test(block), false, 'Yeni eklenen metinde AI-slop ifadesi tespit edildi');
}

console.log(`test-bathyphobia: OK (${scripts.length} scripts, 3 roles x 7 stats, ${requiredIds.length} DOM IDs, ${rangeMatches.length} depth ranges)`);
