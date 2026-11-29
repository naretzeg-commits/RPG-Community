// İsteğe bağlı dış bağlantı sağlık denetçisi (hepsi.mjs dışında elle çalıştırılır: node tools/dis-baglanti-kontrol.mjs).
import { readFileSync } from 'node:fs';

const kulupler = JSON.parse(readFileSync('data/kulupler.json', 'utf8'));
const varliklar = JSON.parse(readFileSync('data/varliklar.json', 'utf8'));

const urller = new Set();
for (const k of kulupler) {
  if (k.iletisim?.startsWith('http')) urller.add(k.iletisim);
  if (k.kaynak?.startsWith('http')) urller.add(k.kaynak);
}
for (const v of varliklar) {
  if (v.kaynakUrl?.startsWith('http')) urller.add(v.kaynakUrl);
}

let ok = 0, uyari = 0;
for (const u of urller) {
  try {
    const r = await fetch(u, { method: 'HEAD', signal: AbortSignal.timeout(8000) });
    if (r.ok || r.status === 405 || r.status === 403) ok++;
    else { uyari++; console.log(`UYARI (${r.status}): ${u}`); }
  } catch (e) {
    uyari++;
    console.log(`HATA: ${u} (${e.message})`);
  }
}
console.log(`Dış bağlantı taraması bitti: ${ok} erişilebilir, ${uyari} uyarı/hata (${urller.size} benzersiz URL).`);
