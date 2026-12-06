// Kullanım: node tools/build-og.mjs  →  ana bölümler için img/og/*.svg paylaşım kartları üretir.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

mkdirSync('img/og', { recursive: true });
const varliklar = JSON.parse(readFileSync('data/varliklar.json', 'utf8'));
const mitSayi = new Set(varliklar.map((v) => v.mitoloji || 'Türk')).size;
const kulliyatSayi = JSON.parse(readFileSync('data/kulliyat.json', 'utf8')).length;

const KARTLAR = [
  { ad: 'ana', ust: 'RPG COMMUNITY · TÜRKÇE FRP VE TEXT RP', baslik: `${varliklar.length} Varlık, ${kulliyatSayi} RPG, 65+ Araç`, alt: 'Türk ve dünya mitolojisi bestiyeri, RPG Külliyatı, hazır senaryolar, D&D 5e SRD araçları ve Text RP.' },
  { ad: 'bestiyer', ust: 'RPG COMMUNITY · BESTİYER', baslik: `${varliklar.length} Varlıklı Mitoloji Bestiyeri`, alt: `${mitSayi} mitoloji kategorisi, 7 çevre ve D&D 5e istatistik blokları.` },
  { ad: 'araclar', ust: 'RPG COMMUNITY · ÜCRETSİZ ARAÇLAR', baslik: '65+ Ücretsiz FRP ve Text RP Aracı', alt: 'Karakter, harita, hazine, inisiyatif, güvenlik destesi, han, tuzak ve Text RP.' },
  { ad: 'kulupler', ust: 'RPG COMMUNITY · TÜRKİYE KULÜP HARİTASI', baslik: 'İl İl Türkiye FRP Kulüpleri', alt: 'Üniversite kulüpleri, masa kafeleri ve dernekler. Kulübünü ücretsiz haritaya ekle.' },
  { ad: 'kulliyat', ust: 'RPG COMMUNITY · RPG KÜLLİYATI', baslik: `${kulliyatSayi} Kült Masaüstü, Dijital ve Text RPG`, alt: 'Masaüstü FRP, CRPG, Text RP, solo oyunlar ve 1974–2025 RPG tarihi zaman çizelgesi.' },
];

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

for (const k of KARTLAR) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="#101010"/>
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#2f2f2f" stroke-width="2"/>
  <rect x="36" y="36" width="1128" height="8" fill="#d96b38"/>
  <text x="84" y="130" fill="#d96b38" font-family="system-ui,sans-serif" font-size="24" font-weight="700" letter-spacing="2">${esc(k.ust)}</text>
  <text x="84" y="270" fill="#f1efec" font-family="system-ui,sans-serif" font-size="60" font-weight="800">${esc(k.baslik)}</text>
  <text x="84" y="350" fill="#b4afa8" font-family="system-ui,sans-serif" font-size="28">${esc(k.alt)}</text>
  <text x="84" y="540" fill="#8f8a83" font-family="ui-monospace,monospace" font-size="22">Ücretsiz · Kayıt gerekmez · Yalnızca açık lisans (SRD / ORC / CC)</text>
</svg>
`;
  writeFileSync(`img/og/${k.ad}.svg`, svg);
}

console.log(`img/og/ → ${KARTLAR.length} paylaşım kartı`);
