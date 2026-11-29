// Kullanım: node build-tools.mjs  →  tools/src/*.ts dosyalarının türlerini silip assets/tools/*.js üretir.
import { readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
for (const ad of ['npc', 'loot', 'map']) {
  const js = stripTypeScriptTypes(readFileSync(`tools/src/${ad}.ts`, 'utf8'), { mode: 'strip' });
  writeFileSync(`assets/tools/${ad}.js`, js);
  console.log(`assets/tools/${ad}.js (${js.length} bayt)`);
}
