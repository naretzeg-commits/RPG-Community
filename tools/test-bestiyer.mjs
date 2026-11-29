// Kullanım: node tools/test-bestiyer.mjs  →  data/varliklar.json bütünlüğünü denetler.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const varliklar = JSON.parse(readFileSync('data/varliklar.json', 'utf8'));
assert.ok(varliklar.length >= 100, `en az 100 varlık olmalı, şu an ${varliklar.length}`);
const mitolojiler = new Set(varliklar.map((v) => v.mitoloji));
assert.ok(mitolojiler.size >= 11, 'en az 11 mitoloji kökeni olmalı');
const cevreler = new Set(varliklar.map((v) => v.cevre).filter(Boolean));
assert.ok(cevreler.size >= 6, 'en az 6 çevre kategorisi olmalı');

const sluglar = new Set();
const YET = ['guc', 'cev', 'day', 'zek', 'bil', 'kar'];

for (const v of varliklar) {
  assert.match(v.slug, /^[a-z0-9-]+$/, `${v.slug}: geçersiz slug`);
  assert.ok(!sluglar.has(v.slug), `${v.slug}: yinelenen slug`);
  sluglar.add(v.slug);
  assert.ok(v.ad.trim().length > 0 && v.ozet.trim().length > 10, `${v.slug}: ad/özet eksik`);
  assert.ok(Array.isArray(v.hikaye) && v.hikaye.length >= 1, `${v.slug}: hikâye eksik`);
  assert.ok(Array.isArray(v.kancalar) && v.kancalar.length >= 2, `${v.slug}: en az 2 kanca olmalı`);
  assert.ok(v.kaynak && v.kaynak.trim().length > 2, `${v.slug}: kaynak eksik`);
  if (v.kaynakUrl) assert.match(v.kaynakUrl, /^https?:\/\//, `${v.slug}: geçersiz kaynakUrl`);

  const i = v.istatistik;
  assert.ok(i && i.tur && i.zs && i.cp && i.hiz, `${v.slug}: temel istatistik eksik`);
  for (const y of YET) {
    const val = Number(String(i.yetenek[y]).split(' ')[0]);
    assert.ok(Number.isFinite(val) && val >= 1 && val <= 30, `${v.slug}: yetenek ${y} geçersiz (${i.yetenek[y]})`);
  }
  const z = i.satirlar.find(([a]) => a === 'Zorluk');
  assert.ok(z && z[1], `${v.slug}: Zorluk satırı eksik`);
}

console.log(`${varliklar.length} bestiyer varlığı doğrulandı`);
