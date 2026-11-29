// Kullanım: node tools/test-oturum.mjs  →  GM oturum hazırlık kâğıdı mantığını denetler.
import assert from 'node:assert/strict';
import { oturumMetin, oturumHtml } from '../assets/tools/oturum.js';

const o = {
  ad: '3. Oturum: Kiler',
  tarih: '2026-10-20',
  baslangic: 'Hanın kapısı savrularak açılır.',
  sahneler: 'Kapıdaki izler\nKilerdeki karşılaşma',
  sirlar: 'Çırak anahtarı sakladı',
  npcler: 'Hancı Orhan',
  mekanlar: 'Yol Hanı',
  karsilasma: '1 Umacı (Zorluk 1)',
};

const m = oturumMetin(o);
assert.ok(m.startsWith('# 3. Oturum: Kiler (2026-10-20)'));
assert.ok(m.includes('- Kapıdaki izler') && m.includes('- 1 Umacı (Zorluk 1)'));

// HTML kaçışı
const h = oturumHtml({ ad: '<script>x</script>', sirlar: '"><img src=x>' });
assert.ok(!h.includes('<script>') && !h.includes('<img'));

console.log('oturum testleri geçti');
