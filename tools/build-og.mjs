// Kullanım: node tools/build-og.mjs  →  ana bölümler için img/og/*.svg paylaşım kartları üretir.
import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('img/og', { recursive: true });

const KARTLAR = [
  { ad: 'ana', ust: 'RPG COMMUNITY · TÜRKÇE FRP VE YAZILI RP', baslik: '100 Mitoloji, 60 RPG, 55 Ücretsiz Araç', alt: 'Türk ve dünya mitolojisi bestiyeri, RPG Külliyatı, hazır senaryolar, D&D 5e SRD araçları ve yazılı RP.' },
  { ad: 'bestiyer', ust: 'RPG COMMUNITY · BESTİYER', baslik: '100 Varlıklı Mitoloji Bestiyeri', alt: '50 Türk ve Anadolu + 50 Dünya mitolojisi (11 köken, 6 çevre, D&D 5e istatistikli).' },
  { ad: 'araclar', ust: 'RPG COMMUNITY · ÜCRETSİZ ARAÇLAR', baslik: '55 Ücretsiz FRP ve Yazılı RP Aracı', alt: '8 Hazır Senaryo, Tema Paketi, GM Çalışma Masası, sahne tasvir, SRD, PF2e, Fate, Cairn, Yazılı RP.' },
  { ad: 'kulupler', ust: 'RPG COMMUNITY · TÜRKİYE KULÜP HARİTASI', baslik: 'İl İl Türkiye FRP Kulüpleri', alt: 'Üniversite kulüpleri, masa kafeleri ve dernekler. Kulübünü ücretsiz haritaya ekle.' },
  { ad: 'kulliyat', ust: 'RPG COMMUNITY · RPG KÜLLİYATI', baslik: '60 Kült Masaüstü, Dijital ve Yazılı RPG', alt: 'Masaüstü FRP, CRPG, yazılı RP, solo oyunlar ve 1974–2025 RPG tarihi zaman çizelgesi.' },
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
