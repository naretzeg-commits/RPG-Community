// Kullanım: node build-araclar.mjs  →  araclar/npc/index.html'in kabuğundan (head, menü, alt bilgi) araclar/ ve araclar/hazine/ üretir.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { generateDnd5eNpc } from './assets/tools/npc.js';
import { generateBalanced5eChestLoot, COIN_NAMES } from './assets/tools/loot.js';
import { terimle } from './assets/tools/terimler.js';
import { SINIFLAR as SRD_SINIFLAR } from './assets/tools/siniflar.js';
import { BUYULER as SRD_BUYULER } from './assets/tools/buyuler.js';
import { SENARYOLAR as HAZIR_SENARYOLAR } from './assets/tools/senaryolar.js';

const daAtif = new Map(JSON.parse(readFileSync('data/foto-atiflar.json', 'utf8')).map((f) => [f.dosya, f]));
const ARAC_BASLIK_ES = [
  ['Ambiyans mikseri', 'ambiyans'],
  ['Sitede ara', 'ara'],
  ['Atasözü çek', 'atasozu'],
  ['5 odalı zindan', 'bes-oda'],
  ['Text RP bölge ve harita', 'bolge-defteri'],
  ['SRD büyü hızlı başvuru', 'buyuler'],
  ['Cairn 10 saniyelik', 'cairn'],
  ['Tek ekranda GM çalışma masası', 'calisma-masasi'],
  ['Masa Çantam', 'canta'],
  ['Etkinlik defteri', 'defter'],
  ['Discord FRP ve Text RP', 'discord-sablon'],
  ['Dükkân, han ve tüccar', 'dukkan'],
  ['SRD 14 durum', 'durumlar'],
  ['Etkinlik duyurusu', 'duyuru'],
  ['SRD ekipman', 'ekipman'],
  ['SRD 36 büyülü eşya', 'esyalar'],
  ['Text RP evren', 'evren'],
  ['Fate Condensed', 'fate'],
  ['FRP nedir', 'frp-nedir'],
  ['Karakter geçmişi', 'gecmis'],
  ['Soruşturma, İpucu Ağı', 'gizem'],
  ['İlk Oyun GM Çantası', 'gm-cantasi'],
  ['GM ekranı', 'gm-ekrani'],
  ['İlk kez GM olacaklara', 'gm-rehberi'],
  ['Oyuncu Güvenlik Destesi', 'guvenlik'],
  ['Han Menüsü', 'han'],
  ['hazine üretici', 'hazine'],
  ['Üniversite standı', 'hosgeldin'],
  ['Text RP ilişki', 'iliski'],
  ['Savaş ve İnisiyatif', 'inisiyatif'],
  ['Türkçe isim', 'isim'],
  ['Kamp, Nöbet Vardiyası', 'kamp'],
  ['Kampanya görev', 'kampanya'],
  ['Tek oturumluk macera', 'kanca'],
  ['karakter oluşturucu', 'karakter'],
  ['karşılaşma zorluğu', 'karsilasma'],
  ['Sıfırdan kasaba', 'kasaba'],
  ['Kritik Vuruş', 'kritik'],
  ['Ülke RP turluk kriz', 'kriz'],
  ['FRP kulübü kur', 'kulup-kurma'],
  ['Masa günlüğü', 'masa-gunlugu'],
  ['Kulüp masa dağılım', 'masa-plani'],
  ['NPC üretici', 'npc'],
  ['GM oturum hazırlık', 'oturum'],
  ['Oyuncu oturum notu', 'oyuncu-notu'],
  ['Oyuncular için masa başı', 'oyuncu-rehberi'],
  ['hazır tema başlangıç paketi', 'paket'],
  ['Han ilan panosu', 'pano'],
  ['Pathfinder 2e', 'pf2e'],
  ['RP Masası', 'rp-masasi'],
  ['Senaryonu gönder', 'senaryo-gonder'],
  ['Hazır Türkçe macera', 'senaryolar'],
  ['seviye atlama', 'seviye'],
  ['12 temel sınıf', 'siniflar'],
  ['Açık kaynak ve ücretsiz FRP', 'sistemler'],
  ['Solo FRP rehberi', 'solo'],
  ['soy ağacı', 'soyagaci'],
  ['terimler sözlüğü', 'sozluk'],
  ['GTA 5 ve FiveM', 'sunucu-rp'],
  ['Kurgusal takvim', 'takvim'],
  ['5 duyu sahne tasvir', 'tasvir'],
  ['Zindan Tuzağı', 'tuzak'],
  ['homebrew yaratık', 'yaratik-yap'],
  ['Yazdırılabilir A4', 'yazdir'],
  ['Text RP şablon', 'yazili-rp'],
  ['Merkezi veri yedekleme', 'yedek'],
  ['Anadolu ve bozkır yolculuk', 'yolculuk'],
  ['Zar atıcı', 'zar'],
];
const SAYFA_DA_HAVUZ = [
  'img/sahne/kayip-muhur.jpg',
  'img/sahne/fate-galata.jpg',
  'img/sahne/kis-hani.jpg',
  'img/sahne/kizkalesi.jpg',
  'img/sahne/bozkir.jpg',
  'img/sahne/pf2e-kopru.jpg',
  'img/sahne/cthulhu-fener.jpg',
  'img/sahne/vampire-beyoglu.jpg',
];
function kapakSec(baslik) {
  for (const [anahtar, slug] of ARAC_BASLIK_ES) {
    if (baslik.toLocaleLowerCase('tr').includes(anahtar.toLocaleLowerCase('tr'))) {
      const d = `img/arac/${slug}.jpg`;
      if (existsSync(d) && daAtif.has(d)) return d;
    }
  }
  let h = 0;
  for (let i = 0; i < baslik.length; i++) h = (h * 31 + baslik.charCodeAt(i)) >>> 0;
  for (let k = 0; k < SAYFA_DA_HAVUZ.length; k++) {
    const d = SAYFA_DA_HAVUZ[(h + k) % SAYFA_DA_HAVUZ.length];
    if (existsSync(d) && daAtif.has(d)) return d;
  }
  return SAYFA_DA_HAVUZ[0];
}
function gorselBannerEkle(govde, baslik, yol) {
  if (/<img\b/i.test(govde)) return govde;
  const d = kapakSec(baslik);
  const f = daAtif.get(d);
  if (!f) return govde;
  const prefix = yol || '../../';
  const temizAd = baslik.replace(/ — .*$/, '').replace(/["<>]/g, '');
  const fig = `\n      <figure class="detay-foto" style="margin:0 0 var(--s-4);"><img src="${prefix}${d}" alt="${temizAd}" width="960" height="200" loading="eager"><figcaption class="t-small muted">${f.yazar}${f.lisans ? ` (${f.lisans})` : ''} · <a class="link" href="${f.kaynak}" target="_blank" rel="noopener">Kaynak</a></figcaption></figure>`;
  return govde.replace(/<div class="wrap">/, `<div class="wrap">${fig}`);
}

const npc = readFileSync('araclar/npc/index.html', 'utf8');
const bas = npc.slice(0, npc.indexOf('<main id="top">'));
const alt = npc.slice(npc.indexOf('</main>'), npc.indexOf('<script type="module">'));
const son = npc.slice(npc.indexOf('<script type="module" src="../../assets/system.js">'));

const kabuk = ({ baslik, aciklama, og, govde, script = '', yol, banner = true }) => {
  const g = banner ? gorselBannerEkle(govde, baslik, yol) : govde;
  let b = bas
    .replace(/<title>.*?<\/title>/, `<title>${baslik}</title>`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${aciklama}">`)
    .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${og}">`)
    .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${aciklama}">`);
  let a = alt;
  let s = son;
  if (yol === '../') { // araclar/ düzeyi: bir seviye yukarı
    const k = (x) => x.replaceAll('../../', '../');
    b = k(b); a = k(a); s = k(s);
  } else if (yol === '../../../') { // araclar/siniflar/<slug>/ düzeyi: üç seviye yukarı
    const k = (x) => x.replaceAll('../../', '../../../');
    b = k(b); a = k(a); s = k(s);
  }
  return `${b}<main id="top">\n${g}\n${a}${script}${s}`;
};

// menüdeki Araçlar bağlantısı her sayfada araclar/ dizinine gider
const menuDuzelt = (h, dizinSayfasi) => h
  .replace(/<a class="nav__link" href="[^"]*"(?: aria-current="page")?>Araçlar<\/a>/, dizinSayfasi
    ? '<a class="nav__link" href="./" aria-current="page">Araçlar</a>' : '<a class="nav__link" href="../">Araçlar</a>')
  .replace(/<li><a href="[^"]*">Araçlar<\/a><\/li>/, dizinSayfasi ? '<li><a href="./">Araçlar</a></li>' : '<li><a href="../">Araçlar</a></li>');

// ---- Hazine üretici (Donjon tarzı çok satırlı yığın oluşturucu, 5e zar tabanlı sikke/mücevher/sanat/eşya motoru)
const hazineGovde = `  <style>
    .hz-svg{width:100%;height:auto;display:block;margin:10px 0 12px}
    .hz-rozet{display:inline-flex;align-items:center;padding:1px 8px;border-radius:999px;font-size:.72rem;font-weight:700;border:1px solid currentColor;margin-left:6px;vertical-align:middle}
    .hz-meta{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 10px}
    .hz-chip-meta{display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;font-size:.76rem;font-weight:700;border:1px solid rgba(148,163,184,.45)}
    @media print{
      @page{size:A4;margin:14mm}
      header.nav,footer.footer,.detay-foto,.span-6:first-child,.hazine-gorsel,.rapor-araclar,#h-durum,button{display:none!important}
      .grid{display:block!important}
      .span-6.start-7{width:100%!important;max-width:100%!important}
      .statblock,.ui-panel{box-shadow:none!important;border:1px solid #333!important;background:#fff!important;color:#111!important}
    }
  </style>
  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 prose">
          <h1 id="h">D&amp;D 5e hazine &amp; yığın üretici</h1>
          <p class="t-lead">Seviye/ZD 1–20 zar tabanlı D&amp;D 5e hazinesi: çok satırlı yığın birleştirme, değerli taşlar, sanat eserleri, takas malı çevirimi ve eşya filtresi.</p>
          <form id="hazine-form" class="form" novalidate>
            <div class="field"><label for="f-mod">Hazine türü</label>
              <select id="f-mod" name="mode"><option value="hoard">Zindan Hazinesi (Yığın)</option><option value="individual">Düşman Ganimeti (Bireysel)</option></select></div>
            <div class="field"><label for="f-lvl">Seviye / ZD (1–20)</label>
              <input id="f-lvl" name="lvl" type="number" min="1" max="20" value="4"></div>
            <div class="field"><label for="f-adet">Yığın adedi</label>
              <select id="f-adet" name="adet">
                <option value="1" selected>1 yığın</option>
                <option value="2">2 yığın</option>
                <option value="3">3 yığın</option>
                <option value="5">5 yığın (Ejderha)</option>
              </select></div>
            <div class="field"><label for="f-sikke">Sikke çarpanı</label>
              <select id="f-sikke" name="sikke">
                <option value="0">Yok</option>
                <option value="0.5">Yarım (×0.5)</option>
                <option value="1" selected>Standart (×1)</option>
                <option value="2">Çift (×2)</option>
                <option value="3">Üç katı (×3)</option>
              </select></div>
            <div class="field"><label for="f-degerli">Taş &amp; Sanat çarpanı</label>
              <select id="f-degerli" name="degerli">
                <option value="0">Yok</option>
                <option value="0.5">Yarım (×0.5)</option>
                <option value="1" selected>Standart (×1)</option>
                <option value="2">Çift (×2)</option>
              </select></div>
            <div class="field"><label for="f-kat">Büyülü eşya filtresi</label>
              <select id="f-kat" name="kat">
                <option value="hepsi" selected>Tüm eşyalar</option>
                <option value="potion">İksirler</option>
                <option value="scroll">Büyü parşömenleri</option>
                <option value="item">Silah, zırh ve harika eşya</option>
                <option value="trinket">Mücevher ve yadigâr</option>
              </select></div>
            <div class="field"><label for="f-takas">Sikke → Takas malı (%)</label>
              <select id="f-takas" name="takas">
                <option value="0" selected>Çevirme (%0)</option>
                <option value="0.25">%25 kervan malına çevir</option>
                <option value="0.5">%50 kervan malına çevir</option>
              </select></div>
            <div class="field"><label for="f-maxgp">Eşya değer sınırı (AP)</label>
              <input id="f-maxgp" name="maxgp" type="number" min="0" step="50" value="0" placeholder="0 = sınırsız"></div>
            <div class="btn-row rapor-araclar">
              <button class="btn btn--primary" type="submit">Hazine üret</button>
              <button class="btn btn--secondary" type="button" id="h-kopya">Kopyala</button>
              <button class="btn btn--secondary" type="button" id="h-yazdir">A4 Yazdır</button>
            </div>
          </form>
          <p class="form__status" role="status" id="h-durum"></p>
          <p class="t-small muted">0 girilen eşya sınırı limitsiz kabul edilir. Değerli taş, sanat eseri ve sikke toplamı altın (AP) cinsinden otomatik hesaplanır.</p>
        </div>
        <div class="span-6 start-7"><div id="hazine-kart" aria-live="polite"></div></div>
      </div>
    </div>
  </section>`;
const hazineScript = `<script type="module">
import { generateDonjonHoard, COIN_NAMES, RARITY_COLORS } from '../../assets/tools/loot.js';
import { terimle } from '../../assets/tools/terimler.js';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let sonMetin = '';
function dagilimSvg(h) {
  const tot = Math.max(1, h.totalGp);
  const w1 = (h.coinGp / tot) * 360;
  const w2 = (h.valGp / tot) * 360;
  const w3 = Math.max(0, 360 - w1 - w2);
  return \`<svg class="hz-svg" viewBox="0 0 360 52" role="img" aria-label="Hazine değer dağılımı grafiği">
    <text x="0" y="12" fill="currentColor" font-size="9.5" font-weight="700">DEĞER DAĞILIMI (Sikke · Taş/Sanat · Büyülü Eşya)</text>
    <rect x="0" y="18" width="\${w1.toFixed(1)}" height="12" rx="3" fill="#f59e0b"/>
    <rect x="\${w1.toFixed(1)}" y="18" width="\${w2.toFixed(1)}" height="12" fill="#38bdf8"/>
    <rect x="\${(w1 + w2).toFixed(1)}" y="18" width="\${w3.toFixed(1)}" height="12" rx="3" fill="#a855f7"/>
    <text x="0" y="45" fill="#f59e0b" font-size="9" font-weight="700">● Sikke: \${h.coinGp.toLocaleString('tr-TR')} AP</text>
    <text x="125" y="45" fill="#38bdf8" font-size="9" font-weight="700">● Değerli: \${h.valGp.toLocaleString('tr-TR')} AP</text>
    <text x="250" y="45" fill="#a855f7" font-size="9" font-weight="700">● Eşya: \${h.itemGp.toLocaleString('tr-TR')} AP</text>
  </svg>\`;
}
function ciz(h, baslik, mod) {
  const paralar = Object.entries(h.coins).filter(([, n]) => n > 0);
  const gorsel = mod === 'hoard' ? '../../img/hazine-sandik.jpg' : '../../img/hazine-ganimet.jpg';
  const gorselAlt = mod === 'hoard'
    ? 'Arthur Rackham kamu malı fantezi illüstrasyonu: hazine koruyucusu sahnesi'
    : 'Pieter van der Heyden (1558) kamu malı gravürü: para keseleri ve sandıklar mücadelesi';
  const listeSatir = (arr) => arr.map((x) => (x.count > 1 ? x.count + '× ' : '') + x.name + ' (' + x.gp.toLocaleString('tr-TR') + ' AP)');
  sonMetin = [
    '**' + baslik + '** (' + (h.tierLabel || '') + ' · Toplam: ' + h.totalGp.toLocaleString('tr-TR') + ' AP · Sikke Ağırlığı: ' + h.coinWeightKg + ' kg)',
    paralar.length ? 'Paralar: ' + paralar.map(([k, n]) => n.toLocaleString('tr-TR') + ' ' + COIN_NAMES[k]).join(', ') : 'Para yok',
    ...(h.gems.length ? ['Değerli Taşlar: ' + listeSatir(h.gems).join(', ')] : []),
    ...(h.art.length ? ['Sanat Eserleri: ' + listeSatir(h.art).join(', ')] : []),
    ...(h.trade.length ? ['Takas Malları: ' + listeSatir(h.trade).join(', ')] : []),
    ...(h.items.length ? ['Eşyalar:', ...h.items.map((i) => '- ' + i.name + ' [' + i.rarityLabel + ']: ' + i.description)] : []),
  ].join('\\n');
  $('hazine-kart').innerHTML = \`<div class="ui ui-panel statblock">
<img class="hazine-gorsel" src="\${gorsel}" alt="\${gorselAlt}" width="800" height="450">
<p class="statblock__name">\${esc(baslik)}</p>
<p class="statblock__type">Tahmini Toplam Değer: <b>\${h.totalGp.toLocaleString('tr-TR')} Altın (AP)</b></p>
<div class="hz-meta">
  <span class="hz-chip-meta">\${esc(h.tierLabel || '')}</span>
  <span class="hz-chip-meta">Sikke Ağırlığı: \${h.coinWeightKg} kg</span>
  <span class="hz-chip-meta">\${h.items.length} büyülü/özel eşya</span>
</div>
\${dagilimSvg(h)}
<h3>Paralar</h3>
\${paralar.length ? \`<dl class="statblock__coins">\${paralar.map(([k, n]) => \`<div><dt>\${esc(COIN_NAMES[k])}</dt><dd>\${n.toLocaleString('tr-TR')}</dd></div>\`).join('')}</dl>\` : '<p>Para yok.</p>'}
\${h.gems.length ? \`<h3>Değerli Taşlar</h3><p>\${listeSatir(h.gems).map(esc).join(' · ')}</p>\` : ''}
\${h.art.length ? \`<h3>Sanat Eserleri</h3><p>\${listeSatir(h.art).map(esc).join(' · ')}</p>\` : ''}
\${h.trade.length ? \`<h3>Kervan &amp; Takas Malları</h3><p>\${listeSatir(h.trade).map(esc).join(' · ')}</p>\` : ''}
<h3>Eşyalar (CR Nadirlik Dağılımlı)</h3>
\${h.items.length ? h.items.map((i) => \`<p><b>\${esc(i.name)}</b><span class="hz-rozet" style="color:\${RARITY_COLORS[i.rarity] || '#94a3b8'};">\${esc(i.rarityLabel)}</span> — \${esc(i.description)}</p>\`).join('') : '<p>Eşya yok.</p>'}
</div>\`;
}
function uretVeCiz() {
  const mod = $('f-mod').value;
  const lvl = Math.max(1, Math.min(20, Number($('f-lvl').value) || 4));
  const adet = Math.max(1, Number($('f-adet').value) || 1);
  const h = terimle(generateDonjonHoard({
    level: lvl,
    count: adet,
    mode: mod,
    coinsMult: Number($('f-sikke').value),
    valuablesMult: Number($('f-degerli').value),
    itemsMult: 1,
    tradeRatio: Number($('f-takas').value),
    magicCategory: $('f-kat').value,
    maxItemGp: Number($('f-maxgp').value) || 0,
  }));
  const baslik = (adet > 1 ? adet + '× ' : '') + (mod === 'hoard' ? 'Zindan Hazinesi' : 'Düşman Ganimeti') + ' · ZD ' + lvl;
  ciz(h, baslik, mod);
}
$('hazine-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uretVeCiz(); });
$('h-kopya')?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(sonMetin); $('h-durum').textContent = 'Hazine panoya kopyalandı.'; }
  catch { $('h-durum').textContent = 'Kopyalanamadı.'; }
});
$('h-yazdir')?.addEventListener('click', () => window.print());
uretVeCiz();
</script>
`;
mkdirSync('araclar/hazine', { recursive: true });
let hazine = kabuk({
  baslik: 'D&amp;D hazine üretici: sandık ve düşman ganimeti | RPG Community',
  aciklama: 'D&amp;D 5e için rastgele hazine üret: bozuk paralar ve eşyalar, zindan sandığı ya da düşman ganimeti. Ücretsiz, kayıt gerekmez.',
  og: 'D&amp;D hazine üretici', govde: hazineGovde, script: hazineScript,
});
writeFileSync('araclar/hazine/index.html', menuDuzelt(hazine, false));

// ---- Kartografi Atölyesi (Watabou Procgen Arcana Tarzı Çerçeveli Galeri + 7 Ayrı Sayfa)
const KART_KARTLAR = [
  { slug: 'kita', mod: 'bolge', ad: 'Kıta & Bölge', alt: 'fBM kıyı şeridi, takımada, dağ sırtları, birleşik ormanlar ve yerleşimler.' },
  { slug: 'sehir', mod: 'sehir', ad: 'Orta Çağ Şehri', alt: 'Voronoi mahalleleri, surlar, kıvrımlı sokaklar, nehir ve liman planı.' },
  { slug: 'koy', mod: 'koy', ad: 'Kırsal Köy', alt: 'Kıvrımlı yollar, dere, organik tarla parselleri ve seyrek çiftlik evleri.' },
  { slug: 'magara', mod: 'magara', ad: 'Mağara & Orman', alt: 'Organik yeraltı mağarası veya tek tıkla gölgeli orman açıklığı.' },
  { slug: 'zindan', mod: 'zindan', ad: 'El Çizimi Zindan', alt: 'Dyson taramalı tek sayfalık zindanlar, tapınaklar, rotundalar ve labirentler.' },
  { slug: 'bina', mod: 'bina', ad: 'Bina & Konak', alt: 'Çok katlı malikhane, han ve kule iç planları, açılır kapılar ve eşyalar.' },
  { slug: 'savas', mod: 'vtt', ad: 'Savaş Haritası (Mini-VTT)', alt: 'Prosedürel + 12 boyalı savaş haritası, sürükle-bırak token ve Savaş Sisi.' },
];

const haritaHubGovde = `  <style>
    .arc-baslik{text-align:center;margin:0 0 28px}
    .arc-baslik h1{font-family:Georgia,serif;font-size:clamp(28px,3.4vw,40px);color:#e8dfc8;letter-spacing:.02em;margin:0 0 6px}
    .arc-baslik p{margin:0;color:var(--p-muted);font-size:14px}
    .arc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,245px));justify-content:center;gap:24px}
    .arc-kart{position:relative;display:flex;flex-direction:column;text-decoration:none;background:radial-gradient(ellipse at 28% 18%,rgba(255,248,228,.55) 0%,rgba(218,196,154,.2) 55%,rgba(130,92,48,.32) 100%),linear-gradient(155deg,#e5d5b5 0%,#d4be94 52%,#c4a878 100%);color:#2a1c0f;border-radius:12px;padding:12px 12px 13px;border:1px solid #8a6c43;box-shadow:0 14px 30px rgba(0,0,0,.62),inset 0 0 26px rgba(74,46,18,.34),inset 0 0 4px rgba(48,28,10,.45);transition:transform .2s ease,box-shadow .2s ease,filter .2s ease}
    .arc-kart::before{content:'';position:absolute;inset:5px;border-radius:8px;border:1px solid rgba(74,48,22,.38);pointer-events:none}
    .arc-kart::after{content:'';position:absolute;inset:0;border-radius:12px;pointer-events:none;opacity:.14;background-image:radial-gradient(rgba(58,36,14,.55) .6px,transparent .6px),radial-gradient(rgba(92,58,24,.4) .6px,transparent .6px);background-size:11px 11px,17px 17px;background-position:0 0,5px 7px}
    .arc-kart:hover{transform:translateY(-8px) scale(1.02);box-shadow:0 22px 42px rgba(0,0,0,.74),inset 0 0 22px rgba(74,46,18,.28),0 0 0 2px var(--p-accent)}
    .arc-cerceve{position:relative;aspect-ratio:2/3;border-radius:6px;overflow:hidden;background:#efe2c4;border:1.8px solid #3a2614;box-shadow:inset 0 0 24px rgba(58,36,14,.32),0 1px 0 rgba(255,244,218,.45)}
    .arc-cerceve svg,.arc-cerceve img{display:block;width:100%;height:100%;object-fit:cover;filter:sepia(.16) contrast(1.03)}
    .arc-cerceve svg > g:nth-last-of-type(1),.arc-cerceve svg > g:nth-last-of-type(2),.arc-cerceve svg > rect[fill="none"],.arc-cerceve svg text{display:none}
    .arc-ad{position:relative;text-align:center;font-family:Georgia,serif;font-size:15.5px;font-weight:700;color:#2b1c0e;padding-top:10px;letter-spacing:.03em;text-shadow:0 1px 0 rgba(255,246,224,.45)}
    .arc-alt-bar{text-align:center;margin-top:26px}
  </style>
  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="arc-baslik">
        <h1 id="h">Harita Üret</h1>
        <p>Her harita türü kendi tam ekran kartografi stüdyosunda açılır.</p>
      </div>
      <div class="arc-grid">
        ${KART_KARTLAR.map((k) => `<a class="arc-kart" href="./${k.slug}/" title="${k.alt}">
          <div class="arc-cerceve" data-onizleme="${k.mod}"></div>
          <span class="arc-ad">${k.ad}</span>
        </a>`).join('\n        ')}
      </div>
      <div class="arc-alt-bar">
        <button type="button" class="btn btn--secondary" id="arc-yenile">Önizlemeleri Yenile</button>
      </div>
    </div>
  </section>`;

const haritaHubScript = `<script type="module">
import { kartografiUret } from '../../assets/tools/kartografi.js?v=6';
import { generateTopDownMap } from '../../assets/tools/map.js';
const qp = new URLSearchParams(location.search);
const eskiMod = qp.get('mod');
const YON = { bolge: 'kita', sehir: 'sehir', koy: 'koy', magara: 'magara', zindan: 'zindan', bina: 'bina', vtt: 'savas' };
if (eskiMod && YON[eskiMod]) location.replace('./' + YON[eskiMod] + '/');

function onizle() {
  document.querySelectorAll('[data-onizleme]').forEach((el) => {
    const mod = el.dataset.onizleme;
    const seed = Math.floor(Math.random() * 899999 + 100000);
    if (mod === 'vtt') {
      const r = generateTopDownMap('dungeon', 'medium', 'close', 'torch', true, true, 'ground');
      el.innerHTML = '<img src="' + r.dataUrl + '" alt="Savaş Haritası kartı" loading="lazy">';
    } else {
      const r = kartografiUret({ mod, seed, stil: 'parsomen', boyut: 'orta' });
      el.innerHTML = r.svg.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
    }
  });
}
onizle();
document.getElementById('arc-yenile')?.addEventListener('click', onizle);
</script>
`;
mkdirSync('araclar/harita', { recursive: true });
writeFileSync('araclar/harita/index.html', menuDuzelt(kabuk({
  baslik: 'Kartografi Atölyesi: Kıta, Şehir, Köy, Zindan, Bina, Savaş | RPG Community',
  aciklama: 'Watabou Procgen Arcana tarzı çerçeveli kartografi galerisi: Kıta, Şehir, Köy, Mağara/Orman, Zindan, Çok Katlı Bina ve Mini-VTT Savaş Haritası.',
  og: 'Kartografi Atölyesi', govde: haritaHubGovde, script: haritaHubScript, banner: false,
}), false));

// ---- 6 Ayrı Prosedürel Kartografi Sayfası (/araclar/harita/<slug>/)
const ktgOrtakStil = `  <style>
    .hr-ust{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
    .hr-ust-sol{display:flex;flex-wrap:wrap;align-items:center;gap:12px}
    .hr-ust h1{font-size:clamp(21px,2.3vw,27px);margin:0;line-height:1.15}
    .hr-geri{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:var(--r-md);border:1px solid var(--p-line);background:var(--p-surface);color:var(--p-ink);text-decoration:none;font:600 13px/1 var(--f-sans)}
    .hr-geri:hover{border-color:var(--p-accent);color:var(--p-accent)}
    .hr-kapsam{background:var(--p-surface);border:1px solid var(--p-line);border-radius:var(--r-lg);overflow:hidden}
    .hr-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--p-line);background:rgba(0,0,0,.18)}
    .hr-bar select,.hr-bar input[type="text"]{height:34px;padding:0 10px;font-size:13px;border-radius:var(--r-sm);border:1px solid var(--p-line);background:var(--p-bg);color:var(--p-ink);min-width:0}
    .hr-bar input[type="text"]{width:104px}
    .hr-bar label.hr-chk{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--p-muted);cursor:pointer;padding:0 4px}
    .hr-bar .hr-bos{flex:1 1 auto}
    .hr-bar .btn{min-height:34px;padding:6px 12px;font-size:13px}
    .hr-duzenle{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;background:rgba(228,0,43,.10);border-bottom:1px solid var(--p-accent)}
    .hr-duzenle[hidden]{display:none}
    .hr-duzenle input{flex:1 1 220px;height:32px;padding:0 10px;font-size:13.5px;border-radius:var(--r-sm);border:1px solid var(--p-accent);background:var(--p-bg);color:var(--p-ink)}
    .hr-duzenle .btn{min-height:32px;padding:5px 12px;font-size:13px}
    .hr-tuval{position:relative;background:#0e0d10;line-height:0}
    .hr-tuval svg,.hr-tuval img.harita-img{display:block;width:100%;height:auto;max-height:78vh;object-fit:contain;margin:0 auto}
    .hr-tuval svg text{cursor:pointer;transition:opacity .12s}
    .hr-tuval svg text:hover{opacity:.72;text-decoration:underline}
    .hr-alt{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px;border-top:1px solid var(--p-line);font-size:12px;color:var(--p-muted)}
    .hr-notlar{margin-top:16px;padding:16px;background:var(--p-surface);border:1px solid var(--p-line);border-radius:var(--r-lg)}
    .hr-notlar h2{font-size:16px;margin:0 0 12px}
    .hr-not-liste{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px 16px}
    .hr-not-liste li{font-size:13.5px;line-height:1.45;color:var(--p-ink);padding:6px 10px;border-left:2px solid var(--p-accent);background:rgba(255,255,255,.02)}
    .hr-not-liste li:focus{outline:1px solid var(--p-accent);background:rgba(255,255,255,.05)}
    .hr-not-no{font-weight:700;color:var(--p-accent);margin-right:6px}
    @media print{
      .site-header,.site-footer,.hr-ust,.hr-bar,.hr-duzenle,.hr-alt{display:none!important}
      body{background:#fff!important;color:#111!important}
      .hr-kapsam,.hr-notlar{border:none!important;background:#fff!important;padding:0!important}
      .hr-tuval{background:#fff!important}
      .hr-tuval svg,.hr-tuval img{max-height:none!important}
      .hr-not-liste li{color:#111!important;background:none!important;border-left-color:#333!important;font-size:11pt}
      .hr-not-no{color:#000!important}
    }
  </style>`;

for (const k of KART_KARTLAR.filter((x) => x.mod !== 'vtt')) {
  const boyutVar = ['zindan', 'sehir', 'koy', 'bina'].includes(k.mod);
  const magaraMi = k.mod === 'magara';
  const binaMi = k.mod === 'bina';
  const sayfaGovde = `${ktgOrtakStil}
  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="hr-ust">
        <div class="hr-ust-sol">
          <a class="hr-geri" href="../">← Galeri</a>
          <h1 id="h">${k.ad}</h1>
        </div>
      </div>
      <div class="hr-kapsam">
        <div class="hr-bar">
          <button type="button" class="btn btn--primary" id="ktg-yeni">Yeni</button>
          <label class="sr-only" for="ktg-kategori">Kategori</label><select id="ktg-kategori"></select>
          <label class="sr-only" for="ktg-stil">Çizim stili</label><select id="ktg-stil">
            <option value="parsomen" selected>Parşömen</option>
            <option value="blueprint">Blueprint</option>
            <option value="karanlik">Karanlık</option>
          </select>
          ${boyutVar ? `<label class="sr-only" for="ktg-boyut">Boyut</label><select id="ktg-boyut">
            <option value="kucuk">Küçük</option><option value="orta" selected>Orta</option><option value="buyuk">Büyük</option>
          </select>` : ''}
          ${magaraMi ? `<label class="sr-only" for="ktg-gorunum">Görünüm</label><select id="ktg-gorunum">
            <option value="magara" selected>Mağara</option><option value="orman">Orman Açıklığı</option>
          </select>` : ''}
          ${binaMi ? `<label class="sr-only" for="ktg-kat">Kat</label><select id="ktg-kat">
            <option value="zemin" selected>Zemin Kat</option><option value="ust">Üst Kat</option><option value="bodrum">Bodrum</option>
          </select>
          <label class="hr-chk" for="ktg-esya"><input type="checkbox" id="ktg-esya" checked> Eşyalar</label>` : ''}
          <label class="hr-chk" for="ktg-izgara"><input type="checkbox" id="ktg-izgara"${['zindan', 'bina', 'magara'].includes(k.mod) ? ' checked' : ''}> Izgara</label>
          <label class="sr-only" for="ktg-izgara-boyut">Izgara boyutu</label><select id="ktg-izgara-boyut" title="Izgara kare boyutu">
            <option value="28">Sık kare</option>
            <option value="44" selected>Orta kare</option>
            <option value="64">Geniş kare</option>
            <option value="88">Büyük kare</option>
          </select>
          <label class="sr-only" for="ktg-seed">Tohum</label><input type="text" id="ktg-seed" placeholder="#Tohum">
          <span class="hr-bos"></span>
          <button type="button" class="btn btn--secondary" id="ktg-vtt">VTT'de Oyna</button>
          <button type="button" class="btn btn--secondary" id="ktg-png">PNG</button>
          <button type="button" class="btn btn--secondary" id="ktg-svg">SVG</button>
          <button type="button" class="btn btn--secondary" id="ktg-yazdir">Yazdır</button>
        </div>
        <form class="hr-duzenle" id="ktg-duzenle-bar" hidden>
          <label class="sr-only" for="ktg-duzenle-inp">Harita yazısını düzenle</label>
          <input type="text" id="ktg-duzenle-inp" placeholder="Yeni metin...">
          <button type="submit" class="btn btn--primary">Kaydet</button>
          <button type="button" class="btn btn--secondary" id="ktg-duzenle-iptal">İptal</button>
        </form>
        <div class="hr-tuval" id="ktg-svg-alan" aria-live="polite"></div>
        <div class="hr-alt">
          <span id="ktg-durum" role="status"></span>
          <span>Haritadaki herhangi bir yazıya tıklayarak değiştirebilirsin · Boşluk: yeni harita</span>
        </div>
      </div>
      <div class="hr-notlar" id="ktg-notlar-kutu" hidden>
        <h2 id="ktg-notlar-baslik" contenteditable="true">GM Notları</h2>
        <ol class="hr-not-liste" id="ktg-notlar"></ol>
      </div>
    </div>
  </section>`;

  const sayfaScript = `<script type="module">
import { kartografiUret, MOD_KATEGORILER } from '../../../assets/tools/kartografi.js?v=6';
const MOD = '${k.mod}';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const kats = MOD_KATEGORILER[MOD] || [['rastgele', 'Rastgele']];
$('ktg-kategori').innerHTML = kats.map(([v, ad]) => \`<option value="\${v}">\${esc(ad)}</option>\`).join('');

let sonKtg = null;
let aktifTextEl = null;

function metinBagla() {
  $('ktg-svg-alan').querySelectorAll('svg text').forEach((t) => {
    t.setAttribute('title', 'Düzenlemek için tıkla');
    t.addEventListener('click', (e) => {
      e.stopPropagation();
      aktifTextEl = t;
      $('ktg-duzenle-inp').value = t.textContent || '';
      $('ktg-duzenle-bar').hidden = false;
      $('ktg-duzenle-inp').focus();
      $('ktg-duzenle-inp').select();
    });
  });
}

$('ktg-duzenle-bar').addEventListener('submit', (e) => {
  e.preventDefault();
  if (aktifTextEl) {
    aktifTextEl.textContent = $('ktg-duzenle-inp').value;
    if (sonKtg) sonKtg.svg = $('ktg-svg-alan').innerHTML;
  }
  $('ktg-duzenle-bar').hidden = true;
  aktifTextEl = null;
});
$('ktg-duzenle-iptal').addEventListener('click', () => { $('ktg-duzenle-bar').hidden = true; aktifTextEl = null; });

function ciz(yeniSeed) {
  $('ktg-duzenle-bar').hidden = true;
  aktifTextEl = null;
  const seedGirdi = $('ktg-seed');
  const seed = yeniSeed ? Math.floor(Math.random() * 899999 + 100000) : (seedGirdi.value.trim() || Math.floor(Math.random() * 899999 + 100000));
  seedGirdi.value = String(seed);
  const t0 = performance.now();
  const r = kartografiUret({
    mod: MOD,
    seed,
    stil: $('ktg-stil').value,
    boyut: $('ktg-boyut')?.value || 'orta',
    kategori: $('ktg-kategori').value || 'rastgele',
    gorunum: $('ktg-gorunum')?.value || 'magara',
    kat: $('ktg-kat')?.value || 'zemin',
    esya: $('ktg-esya') ? $('ktg-esya').checked : true,
  });
  sonKtg = r;
  $('ktg-svg-alan').innerHTML = r.svg;
  izgaraUygula();
  metinBagla();
  if (r.notlar && r.notlar.length) {
    $('ktg-notlar-baslik').textContent = r.baslik + ' — GM Notları (tıklayıp düzenleyebilirsin)';
    $('ktg-notlar').innerHTML = r.notlar.map((n) => \`<li contenteditable="true"><span class="hr-not-no">\${esc(n.no)}.</span>\${esc(n.metin)}</li>\`).join('');
    $('ktg-notlar-kutu').hidden = false;
  } else {
    $('ktg-notlar-kutu').hidden = true;
  }
  $('ktg-durum').textContent = r.baslik + ' · #' + r.seed + ' · ' + Math.round(performance.now() - t0) + ' ms';
}

function izgaraUygula() {
  const svg = $('ktg-svg-alan').querySelector('svg');
  const acik = $('ktg-izgara')?.checked ?? false;
  const boyutSel = $('ktg-izgara-boyut');
  if (boyutSel) boyutSel.disabled = !acik;
  if (!svg) return;
  svg.querySelectorAll('.ktg-ic-izgara').forEach((el) => { el.style.display = 'none'; });
  svg.querySelector('#ktg-izgara-katman')?.remove();
  if (acik) {
    const vb = (svg.getAttribute('viewBox') || '0 0 960 640').trim().split(/\s+/).map(Number);
    const W = vb[2] || 960, H = vb[3] || 640;
    const adim = Number(boyutSel?.value || 44);
    const stil = $('ktg-stil')?.value || 'parsomen';
    const renk = stil === 'parsomen' ? 'rgba(36,28,21,0.22)' : 'rgba(255,255,255,0.20)';
    const ns = 'http://www.w3.org/2000/svg';
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('id', 'ktg-izgara-katman');
    g.setAttribute('pointer-events', 'none');
    g.setAttribute('stroke', renk);
    g.setAttribute('stroke-width', '0.9');
    let d = '';
    for (let x = 18 + adim; x < W - 18; x += adim) d += \`M\${x} 18V\${H - 18}\`;
    for (let y = 18 + adim; y < H - 18; y += adim) d += \`M18 \${y}H\${W - 18}\`;
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', 'none');
    g.appendChild(p);
    svg.appendChild(g);
  }
  if (sonKtg) sonKtg.svg = $('ktg-svg-alan').innerHTML;
}

$('ktg-yeni').addEventListener('click', () => ciz(true));
['ktg-kategori', 'ktg-stil', 'ktg-boyut', 'ktg-gorunum', 'ktg-kat', 'ktg-esya'].forEach((id) => {
  $(id)?.addEventListener('change', () => ciz(false));
});
['ktg-izgara', 'ktg-izgara-boyut'].forEach((id) => {
  $(id)?.addEventListener('change', izgaraUygula);
});
$('ktg-seed').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); ciz(false); } });
$('ktg-yazdir').addEventListener('click', () => window.print());
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement?.tagName || '') && !document.activeElement?.isContentEditable) {
    e.preventDefault(); ciz(true);
  }
});
$('ktg-svg').addEventListener('click', () => {
  if (!sonKtg) return;
  const blob = new Blob([sonKtg.svg], { type: 'image/svg+xml;charset=utf-8' });
  const u = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = u; a.download = 'harita-' + MOD + '-' + sonKtg.seed + '.svg'; a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
});
function svgToPng(cb) {
  if (!sonKtg) return;
  const blob = new Blob([sonKtg.svg], { type: 'image/svg+xml;charset=utf-8' });
  const u = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = 1600; c.height = 1056;
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(u);
    cb(c.toDataURL('image/png'));
  };
  img.onerror = () => URL.revokeObjectURL(u);
  img.src = u;
}
$('ktg-png').addEventListener('click', () => svgToPng((url) => {
  const a = document.createElement('a'); a.href = url; a.download = 'harita-' + MOD + '-' + sonKtg.seed + '.png'; a.click();
}));
$('ktg-vtt').addEventListener('click', () => svgToPng((url) => {
  try { sessionStorage.setItem('vtt_harita', JSON.stringify({ url, ad: sonKtg.baslik })); } catch {}
  location.href = '../savas/?vtt=1';
}));
ciz(true);
</script>
`;
  mkdirSync(`araclar/harita/${k.slug}`, { recursive: true });
  writeFileSync(`araclar/harita/${k.slug}/index.html`, menuDuzelt(kabuk({
    baslik: `${k.ad} Üretici | RPG Community`,
    aciklama: `${k.alt} Üzerindeki tüm yazıları düzenle, PNG/SVG indir veya Mini-VTT sahnesinde oyna.`,
    og: `${k.ad} Üretici`, govde: sayfaGovde, script: sayfaScript, yol: '../../../', banner: false,
  }), false));
}

// ---- 7. Sayfa: Savaş Haritası & Mini-VTT (/araclar/harita/savas/)
const savasGovde = `${ktgOrtakStil}
  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="hr-ust">
        <div class="hr-ust-sol">
          <a class="hr-geri" href="../">← Galeri</a>
          <h1 id="h" contenteditable="true" title="Başlığı düzenlemek için tıkla">Savaş Haritası (Mini-VTT)</h1>
        </div>
      </div>
      <div class="hr-kapsam">
        <form id="harita-form" class="hr-bar" novalidate>
          <label class="sr-only" for="f-tema">Mekân</label><select id="f-tema" name="theme"></select>
          <label class="sr-only" for="f-hava">Ortam</label><select id="f-hava" name="atmosphere">
            <option value="original">Gündüz</option><option value="night">Gece</option><option value="torch">Meşale</option><option value="cursed">Lanetli</option><option value="mist">Sis</option>
          </select>
          <label class="sr-only" for="f-yogunluk">Yoğunluk</label><select id="f-yogunluk" name="density">
            <option value="low">Seyrek</option><option value="medium" selected>Orta</option><option value="high">Yoğun</option>
          </select>
          <label class="sr-only" for="f-olcek">Ölçek</label><select id="f-olcek" name="scale">
            <option value="close">5 ft</option><option value="medium">10 ft</option><option value="far">30 ft</option>
          </select>
          <label class="sr-only" for="f-boyut">Harita boyutu</label><select id="f-boyut" name="size" title="Harita boyutu">
            <option value="kucuk">Küçük</option><option value="orta" selected>Orta</option><option value="buyuk">Büyük</option>
          </select>
          <label class="sr-only" for="f-kat">Kat</label><select id="f-kat" name="floor" hidden>
            <option value="ground">Zemin</option><option value="upper">Üst kat</option><option value="basement">Bodrum</option>
          </select>
          <label class="hr-chk" for="f-izgara"><input type="checkbox" id="f-izgara" name="grid" checked> Izgara</label>
          <label class="sr-only" for="f-izgara-boyut">Izgara kare boyutu</label><select id="f-izgara-boyut" name="gridSize" title="Izgara kare boyutu">
            <option value="35">40×26 (Sık)</option>
            <option value="50" selected>28×18 (Orta)</option>
            <option value="70">20×13 (Geniş)</option>
            <option value="100">14×9 (Büyük)</option>
          </select>
          <span class="hr-bos"></span>
          <button type="button" class="btn btn--secondary" id="vtt-ekle-oyuncu">+Oyuncu</button>
          <button type="button" class="btn btn--secondary" id="vtt-ekle-dusman">+Düşman</button>
          <button type="button" class="btn btn--secondary" id="vtt-sis">Sis</button>
          <button type="button" class="btn btn--secondary" id="vtt-temizle">Temizle</button>
          <button class="btn btn--primary" type="submit">Yeni</button>
          <a class="btn btn--secondary" id="indir" href="#" download="harita.png" hidden>PNG</a>
        </form>
        <div id="vtt-sahne" class="hr-tuval" style="user-select:none;touch-action:none;">
          <div id="harita-kart" aria-live="polite"></div>
          <div id="vtt-sis-katman" hidden style="position:absolute;inset:0 0 0 50%;background:rgba(10,10,12,.88);backdrop-filter:blur(6px);pointer-events:none;border-left:2px dashed var(--p-accent);"></div>
          <div id="vtt-tokenler" style="position:absolute;inset:0;pointer-events:none;"></div>
        </div>
        <div class="hr-alt">
          <span id="durum" role="status"></span>
          <span>Tokenları sürükle, sağ tıkla sil · Başlığa tıklayıp adını değiştirebilirsin · Boşluk: yeni harita</span>
        </div>
      </div>
    </div>
  </section>`;

const savasScript = `<script type="module">
import { generateTopDownMap, INDOOR_THEMES } from '../../../assets/tools/map.js';
import { kartografiUret } from '../../../assets/tools/kartografi.js?v=6';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const PROS_TEMALAR = [
  ['proc:zindan', 'Prosedürel Zindan (Her Tıkta Yeni)'],
  ['proc:magara', 'Prosedürel Mağara'],
  ['proc:orman', 'Prosedürel Orman Açıklığı'],
  ['proc:bina', 'Prosedürel Bina / Konak'],
];
const BOYALI_TEMALAR = [['dungeon', 'Zindan (Boyalı)'], ['cave', 'Mağara (Boyalı)'], ['castle', 'Kale'], ['tavern', 'Han / Taverna'], ['forest', 'Orman'], ['canyon', 'Kanyon'], ['ruins', 'Harabeler'], ['mountain', 'Dağ Geçidi'], ['coast', 'Sahil Koyu'], ['swamp', 'Bataklık'], ['town', 'Şehir Meydanı'], ['ship', 'Korsan Gemisi']];
$('f-tema').innerHTML = '<optgroup label="Prosedürel (Her Tıkta Farklı Plan)">' + PROS_TEMALAR.map(([k, ad]) => \`<option value="\${k}">\${esc(ad)}</option>\`).join('') + '</optgroup><optgroup label="Boyalı Savaş Haritaları">' + BOYALI_TEMALAR.map(([k, ad]) => \`<option value="\${k}">\${esc(ad)}</option>\`).join('') + '</optgroup>';

const katGoster = () => {
  const v = $('f-tema').value;
  const proc = v.startsWith('proc:');
  $('f-boyut').hidden = !proc;
  $('f-kat').hidden = proc || !INDOOR_THEMES.includes(v);
  $('f-hava').hidden = proc;
  $('f-yogunluk').hidden = proc;
  $('f-olcek').hidden = proc;
};
katGoster();

let sonHam = null;
function izgaraVeVaryasyon(dataUrl, izgara, aynala, kare) {
  return new Promise((coz) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = 1400; c.height = 900;
      const x = c.getContext('2d');
      x.save();
      if (aynala === 1) { x.translate(c.width, 0); x.scale(-1, 1); }
      else if (aynala === 2) { x.translate(0, c.height); x.scale(1, -1); }
      else if (aynala === 3) { x.translate(c.width, c.height); x.scale(-1, -1); }
      x.drawImage(img, 0, 0, c.width, c.height);
      x.restore();
      if (izgara) {
        const adim = Math.max(20, Number(kare) || 50);
        for (let p = adim; p < c.width; p += adim) { x.fillStyle = 'rgba(0,0,0,0.28)'; x.fillRect(p - 1, 0, 1, c.height); x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(p, 0, 1, c.height); }
        for (let p = adim; p < c.height; p += adim) { x.fillStyle = 'rgba(0,0,0,0.28)'; x.fillRect(0, p - 1, c.width, 1); x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, p, c.width, 1); }
      }
      coz(c.toDataURL('image/png'));
    };
    img.onerror = () => coz(dataUrl);
    img.src = dataUrl;
  });
}

async function izgaraYenile() {
  const izgara = $('f-izgara').checked;
  const kare = Number($('f-izgara-boyut')?.value || 50);
  if ($('f-izgara-boyut')) $('f-izgara-boyut').disabled = !izgara;
  if (!sonHam) return;
  const url = await izgaraVeVaryasyon(sonHam.dataUrl, izgara, sonHam.aynala, kare);
  $('harita-kart').innerHTML = \`<img class="harita-img" src="\${url}" alt="\${esc(sonHam.baslik)}" width="1400" height="900">\`;
  $('indir').href = url; $('indir').download = sonHam.dosyaAd; $('indir').hidden = false;
  const sutun = Math.round(1400 / kare), satir = Math.round(900 / kare);
  $('durum').textContent = sonHam.durumBaz + (izgara ? \` · \${sutun}×\${satir} kare\` : ' · Izgara kapalı');
}

async function uret() {
  const v = $('f-tema').value;
  const t0 = performance.now();
  if (v.startsWith('proc:')) {
    const tur = v.slice(5);
    const seed = Math.floor(Math.random() * 899999 + 100000);
    const boyut = $('f-boyut')?.value || 'orta';
    const r = kartografiUret({ mod: tur === 'orman' ? 'magara' : tur, gorunum: tur === 'orman' ? 'orman' : 'magara', seed, stil: 'karanlik', boyut });
    const dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(r.svg);
    sonHam = {
      dataUrl,
      aynala: 0,
      baslik: r.baslik,
      dosyaAd: 'savas-' + tur + '-' + seed + '.png',
      durumBaz: r.baslik + ' · #' + seed + ' · ' + Math.round(performance.now() - t0) + ' ms',
    };
    await izgaraYenile();
    return;
  }
  const f = new FormData($('harita-form'));
  const kat = INDOOR_THEMES.includes(v) ? f.get('floor') : 'ground';
  const r = generateTopDownMap(v, f.get('density'), f.get('scale'), f.get('atmosphere'), true, true, kat);
  const aynala = Math.floor(Math.random() * 4);
  sonHam = {
    dataUrl: r.dataUrl,
    aynala,
    baslik: r.mapName,
    dosyaAd: 'savas-' + v + '.png',
    durumBaz: r.mapName + ' · ' + Math.round(performance.now() - t0) + ' ms',
  };
  await izgaraYenile();
}

$('harita-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
['f-tema', 'f-boyut', 'f-hava', 'f-yogunluk', 'f-olcek', 'f-kat'].forEach((id) => {
  $(id)?.addEventListener('change', () => { if (id === 'f-tema') katGoster(); uret(); });
});
['f-izgara', 'f-izgara-boyut'].forEach((id) => {
  $(id)?.addEventListener('change', () => { izgaraYenile(); });
});
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement?.tagName || '') && !document.activeElement?.isContentEditable) {
    e.preventDefault(); uret();
  }
});

// VTT'de Oyna ile gelen harita varsa doğrudan yükle
const qp = new URLSearchParams(location.search);
let aktarildi = false;
if (qp.get('vtt') === '1') {
  try {
    const d = JSON.parse(sessionStorage.getItem('vtt_harita') || 'null');
    if (d && d.url) {
      $('h').textContent = d.ad || 'Savaş Haritası (Mini-VTT)';
      sonHam = {
        dataUrl: d.url,
        aynala: 0,
        baslik: d.ad || 'VTT Haritası',
        dosyaAd: 'vtt-harita.png',
        durumBaz: (d.ad || 'Harita') + ' · Mini-VTT sahnesine aktarıldı',
      };
      $('f-izgara').checked = false;
      izgaraYenile();
      aktarildi = true;
    }
  } catch {}
}
if (!aktarildi) uret();

// Mini-VTT Token (sol tık sürükle, sağ tık / çift tık sil) & Savaş Sisi
let vttSayac = 0;
const vttKutu = $('vtt-tokenler');
const vttSahne = $('vtt-sahne');
function tokenEkle(tur) {
  vttSayac++;
  const el = document.createElement('div');
  const renk = tur === 'oyuncu' ? '#2563eb' : '#e4002b';
  el.textContent = (tur === 'oyuncu' ? 'O' : 'D') + vttSayac;
  el.style.cssText = 'position:absolute;left:' + (18 + (vttSayac * 7) % 60) + '%;top:' + (22 + (vttSayac * 9) % 50) + '%;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:12px;color:#fff;background:' + renk + ';border:2px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.6);cursor:grab;pointer-events:auto;transform:translate(-50%,-50%);';
  el.setAttribute('title', 'Sürükle · Sağ tıkla: sil');
  el.addEventListener('contextmenu', (ev) => { ev.preventDefault(); el.remove(); });
  el.addEventListener('dblclick', () => el.remove());
  el.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0) return;
    el.setPointerCapture(ev.pointerId);
    el.style.cursor = 'grabbing';
    const move = (m) => {
      const r = vttSahne.getBoundingClientRect();
      el.style.left = Math.min(96, Math.max(4, ((m.clientX - r.left) / r.width) * 100)) + '%';
      el.style.top = Math.min(96, Math.max(4, ((m.clientY - r.top) / r.height) * 100)) + '%';
    };
    const up = () => { el.style.cursor = 'grab'; el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
  });
  vttKutu.appendChild(el);
}
$('vtt-ekle-oyuncu')?.addEventListener('click', () => tokenEkle('oyuncu'));
$('vtt-ekle-dusman')?.addEventListener('click', () => tokenEkle('dusman'));
$('vtt-temizle')?.addEventListener('click', () => { vttKutu.innerHTML = ''; vttSayac = 0; const kat = $('vtt-sis-katman'); if (kat) { kat.hidden = true; $('vtt-sis').textContent = 'Sis'; } });
$('vtt-sis')?.addEventListener('click', () => {
  const kat = $('vtt-sis-katman'); kat.hidden = !kat.hidden;
  $('vtt-sis').textContent = kat.hidden ? 'Sis' : 'Sis: Açık';
});
</script>
`;
mkdirSync('araclar/harita/savas', { recursive: true });
writeFileSync('araclar/harita/savas/index.html', menuDuzelt(kabuk({
  baslik: 'Savaş Haritası & Mini-VTT | RPG Community',
  aciklama: 'Prosedürel ve boyalı D&D 5e savaş haritaları, sürükle-bırak / sağ tıkla silinebilen tokenlar ve Savaş Sisi.',
  og: 'Savaş Haritası & Mini-VTT', govde: savasGovde, script: savasScript, yol: '../../../', banner: false,
}), false));

// ---- Duyuru ve afiş üretici (gövde: tools/sayfa/duyuru.html, betik: tools/sayfa/duyuru.js)
mkdirSync('araclar/duyuru', { recursive: true });
writeFileSync('araclar/duyuru/index.html', menuDuzelt(kabuk({
  baslik: 'Etkinlik duyurusu ve afiş üretici: Instagram, Discord, WhatsApp | RPG Community',
  aciklama: 'FRP kulüpleri için ücretsiz duyuru üretici: etkinlik bilgisini gir, afiş, Instagram, Discord ve WhatsApp metni ve takvim dosyası hazır. Kayıt gerekmez.',
  og: 'Etkinlik duyurusu ve afiş üretici',
  govde: readFileSync('tools/sayfa/duyuru.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/duyuru.js', 'utf8')}</script>\n`,
}), false));

// ---- Etkinlik defteri ve faaliyet raporu (gövde: tools/sayfa/defter.html, betik: tools/sayfa/defter.js)
mkdirSync('araclar/defter', { recursive: true });
writeFileSync('araclar/defter/index.html', menuDuzelt(kabuk({
  baslik: 'Etkinlik defteri ve faaliyet raporu taslağı: kulüpler için | RPG Community',
  aciklama: 'FRP kulüpleri için ücretsiz etkinlik defteri: etkinliklerini kaydet, dönem sonunda faaliyet raporu taslağını yazdır, Word ya da Excel olarak indir. Veriler tarayıcında kalır.',
  og: 'Etkinlik defteri ve faaliyet raporu',
  govde: readFileSync('tools/sayfa/defter.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/defter.js', 'utf8')}</script>\n`,
}), false));

// ---- İlk oyun başlangıç kiti ve güvenlik araçları (gövde: tools/sayfa/baslangic.html, betik: tools/sayfa/baslangic.js)
mkdirSync('araclar/baslangic', { recursive: true });
writeFileSync('araclar/baslangic/index.html', menuDuzelt(kabuk({
  baslik: 'İlk oyun başlangıç kiti ve Türkçe güvenlik araçları | RPG Community',
  aciklama: 'Yeni FRP oyuncuları ve ilk kez masa açanlar için ücretsiz başlangıç kiti: Türkçe X-Kartı, Çizgiler ve Perdeler sözleşmesi, 0. oturum kontrol listesi ve SRD temel kurallar.',
  og: 'İlk oyun başlangıç kiti ve güvenlik araçları',
  govde: readFileSync('tools/sayfa/baslangic.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/baslangic.js', 'utf8')}</script>\n`,
}), false));

// ---- İngilizce-Türkçe SRD terimler sözlüğü (gövde: tools/sayfa/sozluk.html, betik: tools/sayfa/sozluk.js)
mkdirSync('araclar/sozluk', { recursive: true });
writeFileSync('araclar/sozluk/index.html', menuDuzelt(kabuk({
  baslik: 'İngilizce–Türkçe D&amp;D (SRD) terimler sözlüğü | RPG Community',
  aciklama: 'D&amp;D 5e SRD kural terimlerinin aranabilir İngilizce–Türkçe sözlüğü: yetenekler, 18 beceri, savaş durumları, büyü ve birim dönüşümleri.',
  og: 'İngilizce–Türkçe D&amp;D terimler sözlüğü',
  govde: readFileSync('tools/sayfa/sozluk.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/sozluk.js', 'utf8')}</script>\n`,
}), false));

// ---- RP Masası: Text RP (Text RP) kolu (tanıtım: tools/sayfa/rp-masasi.html, uygulama: tools/sayfa/rp-masasi-uygulama.html)
mkdirSync('araclar/rp-masasi', { recursive: true });
writeFileSync('araclar/rp-masasi/index.html', menuDuzelt(kabuk({
  baslik: 'RP Masası: Text RP (Text RP) ve ülke yönetimi aracı | RPG Community',
  aciklama: 'Discord, Telegram ve Facebook Text RP (ülke yönetimi, simülasyon ve edebi karakter RP) oyunları için ücretsiz tarayıcı tabanlı GM masası. Hazırlayan: Abdullah Zübeyr Akyüz (Tullag).',
  og: 'RP Masası: Text RP yönetim aracı',
  govde: readFileSync('tools/sayfa/rp-masasi.html', 'utf8').trimEnd(),
}), false));
writeFileSync('araclar/rp-masasi/uygulama.html', readFileSync('tools/sayfa/rp-masasi-uygulama.html', 'utf8'));

// ---- Açık kaynak ve ücretsiz FRP sistemleri rehberi (gövde: tools/sayfa/sistemler.html)
mkdirSync('araclar/sistemler', { recursive: true });
writeFileSync('araclar/sistemler/index.html', menuDuzelt(kabuk({
  baslik: 'Açık kaynak ve ücretsiz FRP sistemleri: Pathfinder 2e, D&amp;D SRD, Fate, Cairn | RPG Community',
  aciklama: 'Kuralları yasal olarak ücretsiz ve açık lisanslı FRP sistemleri rehberi: Pathfinder 2e (ORC), D&amp;D 5e SRD, Fate, Cairn, Ironsworn ve Blades in the Dark.',
  og: 'Açık kaynak FRP sistemleri',
  govde: readFileSync('tools/sayfa/sistemler.html', 'utf8').trimEnd(),
}), false));

// ---- FRP nedir & nasıl oynanır rehberi (gövde: tools/sayfa/frp-nedir.html)
mkdirSync('araclar/frp-nedir', { recursive: true });
writeFileSync('araclar/frp-nedir/index.html', menuDuzelt(kabuk({
  baslik: 'FRP nedir, nasıl oynanır? Yeni başlayanlar için rehber | RPG Community',
  aciklama: 'FRP (masaüstü rol yapma oyunu) nedir, nasıl oynanır, İngilizce gerekir mi? 30 saniyelik oyun örneği, başlangıç yolları ve sık sorulan sorular.',
  og: 'FRP nedir, nasıl oynanır?',
  govde: readFileSync('tools/sayfa/frp-nedir.html', 'utf8').trimEnd(),
}), false));

// ---- Türkçe isim, han ve mekân üretici (gövde: tools/sayfa/isim.html, betik: tools/sayfa/isim.js)
mkdirSync('araclar/isim', { recursive: true });
writeFileSync('araclar/isim/index.html', menuDuzelt(kabuk({
  baslik: 'Türkçe isim, han ve mekân üretici: FRP ve Text RP | RPG Community',
  aciklama: 'Göktürk, Anadolu, Klasik Fantezi ve Bilimkurgu evrenleri için karakter adı, han atmosferi ve yerleşim söylentisi üretici. Ücretsiz, kayıt gerekmez.',
  og: 'Türkçe isim, han ve mekân üretici',
  govde: readFileSync('tools/sayfa/isim.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/isim.js', 'utf8')}</script>\n`,
}), false));

// ---- SRD karşılaşma zorluğu hesaplayıcı (bestiyer varlıklarıyla bağlı)
{
  const varliklar = JSON.parse(readFileSync('data/varliklar.json', 'utf8'))
    .map((v) => ({ slug: v.slug, ad: v.ad, cr: (v.istatistik.satirlar.find(([a]) => a === 'Zorluk')?.[1] ?? '1').split(' ')[0].replace(',', '.') }));
  mkdirSync('araclar/karsilasma', { recursive: true });
  writeFileSync('araclar/karsilasma/index.html', menuDuzelt(kabuk({
    baslik: 'D&amp;D 5e SRD karşılaşma zorluğu hesaplayıcı | RPG Community',
    aciklama: 'Grup seviyesi ve oyuncu sayısına göre D&amp;D 5e SRD karşılaşma zorluğunu (Kolay, Orta, Zor, Ölümcül) ve TP ödülünü hesapla; Türk mitolojisi bestiyerinden tek tıkla varlık ekle.',
    og: 'SRD karşılaşma zorluğu hesaplayıcı',
    govde: readFileSync('tools/sayfa/karsilasma.html', 'utf8').trimEnd(),
    script: `<script type="application/json" id="bestiyer-veri">${JSON.stringify(varliklar).replace(/</g, '\\u003c')}</script>\n<script type="module">\n${readFileSync('tools/sayfa/karsilasma.js', 'utf8')}</script>\n`,
  }), false));
}

// ---- Text RP (Discord, Telegram, Facebook) şablon ve biçimlendirici
mkdirSync('araclar/yazili-rp', { recursive: true });
writeFileSync('araclar/yazili-rp/index.html', menuDuzelt(kabuk({
  baslik: 'Text RP şablon ve biçimlendirici: Discord, Telegram, Facebook | RPG Community',
  aciklama: 'Discord, Telegram ve Facebook Text RP\'leri için karakter biyografi kartı, ülke RP tur hamlesi ve RP sunucu ilanı şablonları.',
  og: 'Text RP şablon ve biçimlendirici',
  govde: readFileSync('tools/sayfa/yazili-rp.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/yazili-rp.js', 'utf8')}</script>\n`,
}), false));

// ---- GM oturum hazırlık kâğıdı
mkdirSync('araclar/oturum', { recursive: true });
writeFileSync('araclar/oturum/index.html', menuDuzelt(kabuk({
  baslik: 'GM oturum hazırlık kâğıdı: ücretsiz Türkçe şablon | RPG Community',
  aciklama: 'FRP oyun yöneticileri için 6 bloklu oturum hazırlık kâğıdı: güçlü başlangıç, sahneler, sırlar, NPC\'ler, mekânlar ve karşılaşmalar. Tarayıcıda saklanır, yazdırılır.',
  og: 'GM oturum hazırlık kâğıdı',
  govde: readFileSync('tools/sayfa/oturum.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/oturum.js', 'utf8')}</script>\n`,
}), false));

// ---- D&D 5e SRD büyü hızlı başvuru
mkdirSync('araclar/buyuler', { recursive: true });
writeFileSync('araclar/buyuler/index.html', menuDuzelt(kabuk({
  baslik: 'D&amp;D 5e SRD büyü hızlı başvuru: 144 temel büyü | RPG Community',
  aciklama: 'D&amp;D 5e SRD 5.1 (CC BY 4.0) temel büyüleri (seviye 0–3): sınıfa, seviyeye, odaklanma ve ritüele göre anında süz.',
  og: 'D&amp;D 5e SRD büyü hızlı başvuru',
  govde: readFileSync('tools/sayfa/buyuler.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/buyuler.js', 'utf8')}</script>\n`,
}), false));

// ---- Text RP evren ve kural kitapçığı üretici
mkdirSync('araclar/evren', { recursive: true });
writeFileSync('araclar/evren/index.html', menuDuzelt(kabuk({
  baslik: 'Text RP evren ve kural kitapçığı üretici | RPG Community',
  aciklama: 'Discord, Telegram ve Facebook ülke RP veya edebi RP\'leri için evren tanıtım dosyası ve kural kitapçığı hazırlayıcı. Ücretsiz, kayıt gerekmez.',
  og: 'Text RP evren ve kural kitapçığı üretici',
  govde: readFileSync('tools/sayfa/evren.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/evren.js', 'utf8')}</script>\n`,
}), false));

// ---- Site geneli hızlı arama
mkdirSync('araclar/ara', { recursive: true });
writeFileSync('araclar/ara/index.html', menuDuzelt(kabuk({
  baslik: 'Sitede ara: bestiyer, büyü, sözlük, kulüp ve araçlar | RPG Community',
  aciklama: 'RPG Community içinde anında ara: 178 mitoloji varlığı, 144 SRD büyüsü, 127 sözlük terimi, kulüpler ve tüm ücretsiz araçlar.',
  og: 'Sitede ara',
  govde: readFileSync('tools/sayfa/ara.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/ara.js', 'utf8')}</script>\n`,
}), false));

// ---- D&D 5e SRD 12 temel sınıf rehberi
mkdirSync('araclar/siniflar', { recursive: true });
writeFileSync('araclar/siniflar/index.html', menuDuzelt(kabuk({
  baslik: 'D&amp;D 5e SRD 12 temel sınıf Türkçe rehberi | RPG Community',
  aciklama: 'Barbar\'dan Büyücü\'ye D&amp;D 5e SRD 5.1 (CC BY 4.0) 12 temel sınıfın rolü, can zarı, kurtarma atışları ve oyun tarzı.',
  og: 'D&D 5e SRD 12 temel sınıf rehberi',
  govde: readFileSync('tools/sayfa/siniflar.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/siniflar.js', 'utf8')}</script>\n`,
}), false));

// ---- Kulüpler için A4 yazdırılabilir masa materyalleri
mkdirSync('araclar/yazdir', { recursive: true });
writeFileSync('araclar/yazdir/index.html', menuDuzelt(kabuk({
  baslik: 'Yazdırılabilir A4 masa materyalleri: X-Kartı, hızlı başvuru, karakterler | RPG Community',
  aciklama: 'FRP kulüpleri ve ilk oyun masaları için A4 yazdırılabilir X-Kartı, D&amp;D 5e SRD masa kartı, 4 hazır karakter ve özelleştirilebilir kulüp masa tabelası.',
  og: 'Yazdırılabilir A4 masa materyalleri',
  govde: readFileSync('tools/sayfa/yazdir.html', 'utf8').trimEnd(),
  script: `<script type="module">\n${readFileSync('tools/sayfa/yazdir.js', 'utf8')}</script>\n`,
}), false));

// ---- Yeni hazırlık, çoklu sistem, Text RP, kulüp ve yedekleme araçları (18 araç)
const YENI_ARACLAR = [
  { slug: 'ekipman', baslik: 'D&amp;D 5e SRD ekipman, silah ve zırh rehberi | RPG Community', aciklama: '50 temel SRD silahı, zırhı ve macera eşyası: fiyat, ağırlık ve özelliklere göre anında ara.', og: 'D&amp;D 5e SRD ekipman rehberi', js: true },
  { slug: 'durumlar', baslik: 'D&amp;D 5e SRD 14 durum ve yorgunluk kartları | RPG Community', aciklama: 'D&amp;D 5e SRD 14 savaş durumu ve 6 yorgunluk seviyesi: masa başı hızlı arama ve A4 yazdırma.', og: 'SRD 14 durum ve yorgunluk kartları', js: true },
  { slug: 'pf2e', baslik: 'Pathfinder 2e Türkçe başlangıç rehberi ve 30 terim | RPG Community', aciklama: 'ORC lisanslı Pathfinder 2e (Remaster) üç eylem ekonomisi, dört başarı derecesi ve 30 temel terim.', og: 'Pathfinder 2e Türkçe rehberi', js: true },
  { slug: 'bolge-defteri', baslik: 'Text RP bölge ve harita defteri | RPG Community', aciklama: 'Ülke RP ve Text RP oyunları için bölge, sınır, başkent ve kaynak defteri; Discord/Telegram özeti ve JSON yedek.', og: 'Text RP bölge defteri', js: true },
  { slug: 'yolculuk', baslik: 'Anadolu ve bozkır yolculuk olayları üretici | RPG Community', aciklama: '4 arazi ve 4 mevsime göre savaş dışı yolculuk sahnesi, hava koşulu ve oyuncu seçeneği üret.', og: 'Yolculuk olayları üretici', js: true },
  { slug: 'kanca', baslik: 'Tek oturumluk macera iskeleti üretici | RPG Community', aciklama: '15 dakikada tek oturumluk FRP macerası kur: kanca, mekân, bestiyerden merkez varlık, dönüm noktası ve ödül.', og: 'Tek oturumluk macera iskeleti', js: true },
  { slug: 'fate', baslik: 'Fate Condensed yön ve karakter hazırlayıcı | RPG Community', aciklama: 'Fate Condensed (CC BY 3.0) için Ana Kavram, Sorun, İlişki yönleri, beceri piramidi ve A4 yazdırma.', og: 'Fate Condensed karakter hazırlayıcı', js: true },
  { slug: 'cairn', baslik: 'Cairn 10 saniyelik karakter üretici | RPG Community', aciklama: 'Sınıfsız ve ücretsiz OSR sistemi Cairn (CC BY-SA 4.0) için tek tıkla karakter ve 10 yuvalık çanta üret.', og: 'Cairn karakter üretici', js: true },
  { slug: 'solo', baslik: 'Solo FRP rehberi ve Ironsworn yemin defteri | RPG Community', aciklama: 'Tek başına oynanan Ironsworn (CC BY 4.0) başlangıç döngüsü ve tarayıcıda saklanan 10 kutuluk Demir Yemin defteri.', og: 'Solo FRP ve Ironsworn yemin defteri', js: true },
  { slug: 'iliski', baslik: 'Text RP ilişki ve fraksiyon matrisi | RPG Community', aciklama: 'Devletler ve loncalar arasındaki ittifak, ticaret, gerginlik ve savaş ilişkilerini tek listede tut ve kopyala.', og: 'Text RP ilişki matrisi', js: true },
  { slug: 'takvim', baslik: 'Kurgusal takvim ve kronoloji üretici | RPG Community', aciklama: 'Oyun evrenin için 12 aylık takvim, bayram günleri ve tarihsel kronoloji belgesi çıkar; A4 yazdır.', og: 'Kurgusal takvim üretici', js: true },
  { slug: 'masa-plani', baslik: 'Kulüp masa dağılım planlayıcı ve kapı listesi | RPG Community', aciklama: 'FRP kulübü etkinlik gecesi için A4 kapı listesi yazdır ve anonim geri bildirim şablonunu kopyala.', og: 'Kulüp masa dağılım planlayıcı', js: true },
  { slug: 'hosgeldin', baslik: 'Üniversite standı A4 katlanır hoş geldin broşürü | RPG Community', aciklama: 'Kulüp tanıtım günleri için özelleştirilebilir, A4 yazdırılabilir FRP hoş geldin broşürü.', og: 'Kulüp A4 hoş geldin broşürü', js: true },
  { slug: 'gm-ekrani', baslik: '3 panelli yatay A4 Türkçe GM ekranı (SRD 5.1) | RPG Community', aciklama: 'D&amp;D 5e SRD 5.1 temel tabloları (ZD, siper, eylemler, durumlar, dinlenme, ışık) tek yatay A4 sayfasında.', og: 'Yatay A4 Türkçe GM ekranı', js: false },
  { slug: 'esyalar', baslik: 'D&amp;D 5e SRD 36 büyülü eşya rehberi | RPG Community', aciklama: 'Enderliğe ve uyum (attunement) gereksinimine göre 36 temel D&amp;D 5e SRD 5.1 büyülü eşyasını hızla süz.', og: 'SRD 36 büyülü eşya rehberi', js: true },
  { slug: 'yedek', baslik: 'Merkezi veri yedekleme ve geri yükleme | RPG Community', aciklama: 'Bu tarayıcıdaki tüm RPG Community araç verilerini ve RP Masası kayıtlarını tek JSON dosyasına yedekle.', og: 'Merkezi veri yedekleme', js: true },
  { slug: 'dukkan', baslik: 'Dükkân, han ve tüccar üretici (SRD) | RPG Community', aciklama: 'Demirci, simyacı, han ve genel kervan dükkânı üret: işletmeci kişiliği, pazarlık ZD\'si, sır ve SRD fiyatlı stok.', og: 'Dükkân ve tüccar üretici', js: true },
  { slug: 'kasaba', baslik: 'Sıfırdan kasaba ve yerleşim üretici | RPG Community', aciklama: 'Köy, kasaba, sınır kalesi veya liman kenti kur: yönetim, ekonomi, 3 kilit yapı, yerel gerilim ve 2 macera kancası.', og: 'Kasaba ve yerleşim üretici', js: true },
  { slug: 'kriz', baslik: 'Ülke RP turluk kriz ve olay üretici | RPG Community', aciklama: 'Text RP ve ülke RP turları için kıtlık, sınır çatışması, saray entrikası ve salgın krizlerini A/B/C seçenekleriyle üret.', og: 'Ülke RP kriz üretici', js: true },
  { slug: 'soyagaci', baslik: 'Hanedan ve karakter soy ağacı şablonu (SVG / PNG) | RPG Community', aciklama: 'Ülke RP ve edebi RP\'ler için 3 kuşaklık hanedan soy ağacı kur, canlı SVG şemayı PNG olarak indir.', og: 'Hanedan soy ağacı şablonu', js: true },
  { slug: 'bes-oda', baslik: '5 odalı zindan ve harabe tasarımcısı | RPG Community', aciklama: 'Tek oturumluk zindan veya harabeyi klasik 5 oda yapısıyla planla, A4 yazdır veya Obsidian (.md) indir.', og: '5 odalı zindan tasarımcısı', js: true },
  { slug: 'canta', baslik: 'Masa Çantam: varlık ve efsane topla, A4 yazdır | RPG Community', aciklama: 'Bestiyerden varlık, efsane haritasından efsane topla; tek A4 kitapçığı olarak yazdır ya da .md indir. Çantan yalnızca tarayıcında durur.', og: 'Masa Çantam', js: true },
  { slug: 'ambiyans', baslik: 'Ambiyans mikseri: yağmur, rüzgâr, ateş, han sesi | RPG Community', aciklama: 'Masana ortam sesi kur: yağmur, rüzgâr, ateş çıtırtısı, han uğultusu, dere ve gök gürültüsü katmanlarını karıştır. Sesler tarayıcıda üretilir, dosya gerekmez.', og: 'Ambiyans mikseri', js: true },
  { slug: 'atasozu', baslik: 'Atasözü çek: masana bir söz | RPG Community', aciklama: 'Bir atasözü çek, anlamını oku, masada yorumlatan bir soruyla sahneye taşı. Halk malı sözler, hazır kanca yok.', og: 'Atasözü çek', js: true },
  { slug: 'senaryo-gonder', baslik: 'Senaryonu gönder: topluluk senaryo rafı | RPG Community', aciklama: 'Oynattığın bir macerayı yazarının adıyla ve CC BY 4.0 lisansıyla yayınlat. Taslak hazırla, e-postayla gönder, topluluk rafında yer al.', og: 'Senaryonu gönder', js: true },
  { slug: 'masa-gunlugu', baslik: 'Masa günlüğü: oynadığın oturumu anlat | RPG Community', aciklama: 'Gerçek bir oturumu kısaca yaz: ne oynandı, ne işe yaradı, ne yaramadı. Yeni GM\'ler için topluluk günlüğü, CC BY 4.0.', og: 'Masa günlüğü', js: true },
  { slug: 'sunucu-rp', baslik: 'GTA 5 ve FiveM sunucu RP rehberi: yeni başlayanlar | RPG Community', aciklama: 'Sunucu rol yapma nedir, nasıl başlanır? İlk hafta adımları, RDM, VDM, metagaming gibi terimler ve dikkat edilecekler. Bir sunucuyu önermez.', og: 'GTA 5 ve FiveM sunucu RP rehberi', js: false },
  { slug: 'karakter', baslik: 'D&amp;D 5e karakter oluşturucu (1–20. seviye) | RPG Community', aciklama: 'Standart dizi, 27 puanlık Point Buy veya 4d6 ile 1–20. seviye D&amp;D 5e (2014/2024) parşömen karakter kâğıdı; canlı CP, zar ve A4 PDF.', og: 'D&amp;D 5e karakter oluşturucu', js: true, banner: false },
  { slug: 'zar', baslik: 'Zar atıcı: d20, avantaj, dezavantaj ve 4d6 | RPG Community', aciklama: 'Zar ifadesi yaz (2d6+3, d20 avantaj, 4d6k3), at ve sonucu Discord için kopyala. Kayıt yok, tarayıcıda çalışır.', og: 'Zar atıcı', js: true },
  { slug: 'yaratik-yap', baslik: 'Özel homebrew yaratık ve SRD statblock oluşturucu | RPG Community', aciklama: 'Kendi özgün yaratığını D&amp;D 5e SRD biçiminde oluştur; bestiyer stilinde A4 yazdır, PNG kart veya .md indir.', og: 'Homebrew statblock oluşturucu', js: true },
  { slug: 'pano', baslik: 'Han ilan panosu ve söylenti üretici | RPG Community', aciklama: 'Oyunculara elden verilecek (A4) veya Discord\'a atılacak (PNG) iş ilanları, kayıp duyuruları ve söylentiler.', og: 'Han ilan panosu üretici', js: true },
  { slug: 'kampanya', baslik: 'Kampanya görev ve SVG tehdit saatleri defteri | RPG Community', aciklama: 'Uzun kampanyalar için 4, 6 ve 8 dilimli görsel SVG tehdit ve görev saatleri; tarayıcıda kayıtlı.', og: 'Kampanya tehdit saatleri', js: true },
  { slug: 'gecmis', baslik: 'Karakter geçmişi ve 10 soruluk röportaj | RPG Community', aciklama: 'Oyuncular için 10 soruda karakter arka planı: Discord/Obsidian biyografisi ve A4 yazdırılabilir sayfa.', og: 'Karakter geçmişi röportajı', js: true },
  { slug: 'seviye', baslik: 'D&amp;D 5e SRD seviye atlama ve çoklu sınıf rehberi | RPG Community', aciklama: '12 SRD sınıfında 1–20. seviye uzmanlık bonusu, can zarı, Yetenek Artışı ve çoklu sınıf önkoşulları.', og: 'SRD seviye atlama rehberi', js: true },
  { slug: 'oyuncu-notu', baslik: 'Oyuncu oturum notu ve ganimet bölüştürücü | RPG Community', aciklama: 'Grup hazinesini (altın, gümüş, bakır) oyuncu sayısına otomatik böl; çanta ve oturum notlarını sakla.', og: 'Ganimet bölüştürücü ve oyuncu notu', js: true },
  { slug: 'gm-cantasi', baslik: 'Tek tıkla A4 İlk Oyun GM Çantası (4 sayfa baskı paketi) | RPG Community', aciklama: 'X-Kartı, Kış Gecesi Hanı 1. seviye macerası, 4 hazır karakter ve 14 SRD durum özeti tek A4 yazdırma paketinde.', og: 'A4 İlk Oyun GM Çantası', js: true },
  { slug: 'gm-rehberi', baslik: 'İlk kez GM olacaklara 7 altın kural | RPG Community', aciklama: 'Masaüstü FRP oyun yöneticiliğine yeni başlayanlar için hazırlık, ritim, doğaçlama ve masa güvenliği rehberi.', og: 'İlk kez GM olacaklara 7 kural', js: false },
  { slug: 'discord-sablon', baslik: 'Discord FRP ve Text RP sunucusu kurma şablonu | RPG Community', aciklama: 'Masaüstü FRP ve Text RP için hazır Discord kanal listesi, roller ve kopyalanabilir sunucu kuralları.', og: 'Discord FRP sunucu şablonu', js: true },
  { slug: 'oyuncu-rehberi', baslik: 'Oyuncular için masa başı rol yapma ipuçları | RPG Community', aciklama: 'FRP masasında ekip uyumu, sahne paylaşımı ve rol yapma derinliği için 6 pratik oyuncu alışkanlığı.', og: 'Oyuncular için rol yapma ipuçları', js: false },
  { slug: 'calisma-masasi', baslik: 'Tek ekranda GM çalışma masası | RPG Community', aciklama: 'NPC, dükkân, kasaba, yolculuk, ilan panosu ve macera kancasını tek ekranda üretip tek A4/Obsidian dosyasında topla.', og: 'GM Çalışma Masası', js: true },
  { slug: 'tasvir', baslik: '5 duyu sahne tasvir üretici ve atmosfer rehberi | RPG Community', aciklama: '8 farklı mekân için masada doğrudan okunabilecek görme, ses ve koku odaklı Türkçe sahne tasvirleri ve atmosfer önerileri.', og: '5 Duyu Sahne Tasvir Üretici', js: true },
  { slug: 'senaryolar', baslik: 'Hazır Türkçe macera ve senaryo kütüphanesi (Cairn CAS-2) | RPG Community', aciklama: 'Açık lisanslı (CC BY-SA 4.0) Cairn macerası Kan Olm&#39;larının Yükselişi&#39;nin Türkçe çevirisi ve 6 doğrulanmış açık kaynak macera arşivi. A4 yazdır, oturuma aktar veya .md indir.', og: 'Hazır Türkçe Macera Kütüphanesi', js: true },
  { slug: 'kulup-kurma', baslik: 'Üniversitede veya şehrinde FRP kulübü kurma rehberi | RPG Community', aciklama: 'Sıfır bütçeyle üniversite FRP kulübü kurma adımları, ilk tanışma etkinliği akışı ve ücretsiz A4 başlangıç araçları.', og: 'FRP Kulübü Kurma Rehberi', js: false },
  { slug: 'ilk-oyun', baslik: 'FRP Dene: 5 Sistemli Oynanabilir Masaüstü RPG | RPG Community', aciklama: 'Beş sistemde sekiz kısa FRP macerasından birini seç. Karakterini belirle, zar at ve kararlarının hikâyeyi nasıl değiştirdiğini gör.', og: '10 Dakikalık İlk FRP Deneyimi', js: true },
  { slug: 'kisilik-testi', baslik: 'D&amp;D Sınıf, Alt Sınıf ve Alignment Kişilik Testi | RPG Community', aciklama: '18 sahnede karar ver, D&amp;D sınıfını ve yönelimini keşfet. Tek bir seçimin sonucu nasıl değiştirebildiğini gör ve arkadaşınla parti uyumunu karşılaştır.', og: 'D&amp;D Kişilik ve Alignment Testi', js: true },
  { slug: 'guvenlik', baslik: 'Oyuncu Güvenlik Destesi (Anonim Oturum 0 ve X-Kartı) | RPG Community', aciklama: '3 dakikada anonim Çizgiler ve Perdeler belirle, özel konu kartı ekle, canlı X-Kartı kullan ve A4 masa güvenlik özeti yazdır.', og: 'Oyuncu Güvenlik Destesi', js: true },
  { slug: 'inisiyatif', baslik: 'Savaş ve İnisiyatif Takipçisi (A4 &amp; A5 Yazdırılabilir) | RPG Community', aciklama: 'D&amp;D 5e ve FRP savaşları için canlı inisiyatif sırası, ZS, CP, konsantrasyon ve durum takipçisi; tam sayfa A4 ve yarım sayfa A5 baskı.', og: 'Savaş ve İnisiyatif Takipçisi', js: true },
  { slug: 'han', baslik: 'Han Menüsü, Oda ve Müdavim Üretici | RPG Community', aciklama: 'Bölge ve kaliteye göre han menüsü, konaklama fiyatları, üç müdavim ve anlık han olayı üret; A4 yazdır veya oturuma aktar.', og: 'Han Menüsü ve Müdavim Üretici', js: true },
  { slug: 'tuzak', baslik: 'Zindan Tuzağı, Bilmece ve Kilit Üretici | RPG Community', aciklama: 'Parti seviyesine göre mekanik tuzak, büyülü rün ve Türkçe kapı bilmeceleri üret; Algı ZD, etki ve çözüm tek kartta.', og: 'Zindan Tuzağı ve Bilmece Üretici', js: true },
  { slug: 'kamp', baslik: 'Kamp, Nöbet Vardiyası ve Dinlenme Yöneticisi | RPG Community', aciklama: '8 saatlik uzun dinlenmeyi 2 saatlik nöbetlere böl, bölge riskine göre gece olaylarını zarla ve kumanya/su hesabını gör.', og: 'Kamp ve Nöbet Yöneticisi', js: true },
  { slug: 'kritik', baslik: 'Kritik Vuruş, Iskalama ve Yaban Büyü Masası | RPG Community', aciklama: 'Doğal 20, Doğal 1 ve Yaban Büyü anları için dengeli, oyunun hızını kesmeyen sonuçlar çek.', og: 'Kritik Vuruş ve Yaban Büyü Masası', js: true },
  { slug: 'gizem', baslik: 'Soruşturma, İpucu Ağı ve Suç Mahalli Üretici | RPG Community', aciklama: 'Üç İpucu Kuralına göre vaka, üç şüpheli, üç bağımsız ipucu ve bir yanıltıcı iz kur; dedektiflik oturumunu hazırla.', og: 'Soruşturma ve İpucu Ağı Üretici', js: true },
];

for (const a of YENI_ARACLAR) {
  mkdirSync(`araclar/${a.slug}`, { recursive: true });
  writeFileSync(`araclar/${a.slug}/index.html`, menuDuzelt(kabuk({
    baslik: a.baslik,
    aciklama: a.aciklama,
    og: a.og,
    govde: readFileSync(`tools/sayfa/${a.slug}.html`, 'utf8').trimEnd(),
    banner: a.banner !== false,
    script: a.js ? `<script type="module">\n${readFileSync(`tools/sayfa/${a.slug}.js`, 'utf8')}</script>\n` : '',
  }), false));
}

// ---- 12 SRD Sınıfı Detay Sayfaları: araclar/siniflar/<slug>/index.html
const ucNav = (s) => s
  .replace(/<a class="nav__link" href="[^"]*">Araçlar<\/a>/, '<a class="nav__link" href="../../" aria-current="page">Araçlar</a>')
  .replace(/<li><a href="[^"]*">Araçlar<\/a><\/li>/, '<li><a href="../../">Araçlar</a></li>');
const snEsc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
for (let i = 0; i < SRD_SINIFLAR.length; i++) {
  const s = SRD_SINIFLAR[i];
  const onceki = SRD_SINIFLAR[(i - 1 + SRD_SINIFLAR.length) % SRD_SINIFLAR.length];
  const sonraki = SRD_SINIFLAR[(i + 1) % SRD_SINIFLAR.length];
  const sinifBuyuleri = SRD_BUYULER.filter((b) => b.sev <= 1 && Array.isArray(b.sinif) && b.sinif.includes(s.tr)).slice(0, 6);
  const buyuVeyaEkipmanHtml = sinifBuyuleri.length
    ? `<h2>Önerilen başlangıç büyüleri (SRD)</h2>
          <ul>${sinifBuyuleri.map((b) => `<li><b>${snEsc(b.tr)}</b> <span class="muted">(${b.sev === 0 ? 'Küçük büyü' : `${b.sev}. seviye`})</span> — ${snEsc(b.ozet)}</li>`).join('')}</ul>
          <p class="t-small"><a class="link" href="../../buyuler/?sinif=${encodeURIComponent(s.tr)}">Tüm ${snEsc(s.tr)} büyülerini gör (144 SRD büyüsü içinde)</a></p>`
    : `<h2>Başlangıç ekipmanı ve karakter kâğıdı</h2>
          <p>${snEsc(s.tr)} büyü yerine silah, zırh ve fiziksel yetenekleriyle öne çıkar. Başlangıç donanımını <a class="link" href="../../ekipman/">50 SRD silah &amp; zırh rehberinden</a> inceleyebilir, tek tıkla <a class="link" href="../../karakter/?sinif=${snEsc(s.karakterId)}">A4 ${snEsc(s.tr)} karakter kâğıdı</a> oluşturabilirsin.</p>`;
  const ozgunAltHtml = s.ozgunAltSinif
    ? `<div class="ui ui-panel" style="margin:var(--s-5) 0;padding:18px 20px;border:1px solid rgba(212,163,75,.45);border-left:4px solid #d4a34b;border-radius:12px;background:rgba(212,163,75,.06);">
            <p class="t-small" style="margin:0 0 4px;color:#d4a34b;font-weight:700;letter-spacing:.04em;text-transform:uppercase;">★ RPG Community Özgün Alt-Sınıf (Homebrew · CC BY 4.0)</p>
            <h2 style="margin:0 0 6px;">${snEsc(s.ozgunAltSinif.ad)}</h2>
            <p style="margin:0 0 10px;">${snEsc(s.ozgunAltSinif.ozet)}</p>
            <ul>${s.ozgunAltSinif.ozellikler.map(([sv, m]) => `<li><b>${sv}. Seviye —</b> ${snEsc(m)}</li>`).join('')}</ul>
            <p style="margin:12px 0 0;"><a class="btn btn--primary" href="../../karakter/?sinif=${snEsc(s.karakterId)}&amp;altsinif=${snEsc(s.ozgunAltSinif.id)}">Bu alt-sınıf ile karakter oluştur</a></p>
          </div>`
    : '';
  const govdeSinif = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-7 prose">
          <p><a class="link" href="../../">Tüm araçlar</a> · <a class="link" href="../">12 SRD sınıfı</a></p>
          <h1 id="h">${snEsc(s.tr)} (${snEsc(s.en)}) — D&amp;D 5e SRD Sınıf Rehberi</h1>
          <p class="t-lead">${snEsc(s.ozet)}</p>
          <div class="btn-row" style="margin-top: var(--s-4);">
            <a class="btn btn--primary" href="../../karakter/?sinif=${snEsc(s.karakterId)}">${snEsc(s.tr)} karakteri oluştur</a>
            <a class="btn btn--secondary" href="../../buyuler/">SRD büyü listesi</a>
            <a class="btn btn--secondary" href="../../seviye/?sinif=${encodeURIComponent(s.tr)}">1–20. seviye tablosu</a>
          </div>
          <h2>1–3. seviye temel özellikleri</h2>
          <ul>${(s.ozellikler || []).map((m) => `<li>${snEsc(m)}</li>`).join('')}</ul>
          ${ozgunAltHtml}
          ${buyuVeyaEkipmanHtml}
          <h2>İlk kez oynayacaklara ipuçları</h2>
          <ul>${(s.ipuclari || []).map((m) => `<li>${snEsc(m)}</li>`).join('')}</ul>
          <p class="t-small muted"><b>Kime uygun?</b> ${snEsc(s.kime)}</p>
          <nav class="btn-row" aria-label="Diğer sınıflar" style="margin-top: var(--s-5);">
            <a class="btn btn--secondary" href="../${snEsc(onceki.slug)}/">Önceki: ${snEsc(onceki.tr)}</a>
            <a class="btn btn--secondary" href="../${snEsc(sonraki.slug)}/">Sonraki: ${snEsc(sonraki.tr)}</a>
          </nav>
        </div>
        <div class="span-5 start-8">
          <div class="ui ui-panel statblock">
            <img class="sinif-gorsel sinif-gorsel--detay" src="../../../img/pd/${snEsc(s.gorsel)}" alt="${snEsc(s.tr)} (${snEsc(s.en)}) klasik kamu malı illüstrasyonu" width="520" height="320">
            <h2 class="statblock__name">${snEsc(s.tr)}</h2>
            <p class="statblock__type">${snEsc(s.rol)} · Can zarı: ${snEsc(s.canZari)}</p>
            <dl class="statblock__core">
              <div><dt>Birincil Yetenek</dt><dd>${snEsc(s.ana)}</dd></div>
              <div><dt>Kurtarma Atışları</dt><dd>${snEsc(s.kurtarma)}</dd></div>
              <div><dt>Zırh Yeterliliği</dt><dd>${snEsc(s.zirh)}</dd></div>
            </dl>
            <p class="t-small muted">Kaynak: D&amp;D 5e SRD 5.1 (CC BY 4.0). Görsel: Wikimedia Commons Kamu Malı.</p>
          </div>
        </div>
      </div>
    </div>
  </section>`;
  mkdirSync(`araclar/siniflar/${s.slug}`, { recursive: true });
  writeFileSync(`araclar/siniflar/${s.slug}/index.html`, ucNav(kabuk({
    baslik: `${snEsc(s.tr)} (${snEsc(s.en)}) — D&amp;D 5e SRD Sınıf Rehberi | RPG Community`,
    aciklama: `${snEsc(s.tr)} (${snEsc(s.en)}): ${snEsc(s.ozet)} Can zarı ${snEsc(s.canZari)}, birincil yetenek ${snEsc(s.ana)}.`,
    og: `${snEsc(s.tr)} — D&amp;D 5e SRD Sınıf Rehberi`,
    govde: govdeSinif,
    yol: '../../../',
  })));
}

// ---- Hazır Türkçe senaryolar için ayrı okuma sayfaları (araclar/senaryolar/<id>/)
for (let i = 0; i < HAZIR_SENARYOLAR.length; i++) {
  const s = HAZIR_SENARYOLAR[i];
  const onceki = HAZIR_SENARYOLAR[(i + HAZIR_SENARYOLAR.length - 1) % HAZIR_SENARYOLAR.length];
  const sonraki = HAZIR_SENARYOLAR[(i + 1) % HAZIR_SENARYOLAR.length];
  const govdeSenaryo = `  <style>
    .sn-ust-kart{padding:22px 24px;border:1px solid var(--line,rgba(255,255,255,.13));border-radius:14px;background:var(--surface,rgba(255,255,255,.03));margin-bottom:var(--s-5)}
    .sn-rozetler{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
    .sn-hap{display:inline-flex;align-items:center;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:600;border:1px solid var(--line,rgba(255,255,255,.16));color:var(--muted,#b4b0aa)}
    .sn-hap--ana{border-color:rgba(228,0,43,.55);background:rgba(228,0,43,.16);color:var(--ink,#f6f4f0)}
    .sn-okuma{max-width:860px}
  </style>
  <section class="section page-top" aria-labelledby="h">
    <div class="wrap sn-okuma">
      <p style="margin-bottom: var(--s-3);"><a class="link" href="../">← Tüm senaryolar</a> · <a class="link" href="../../">Tüm araçlar</a></p>
      <div class="sn-ust-kart">
        <div class="sn-rozetler">
          <span class="sn-hap sn-hap--ana">${snEsc(s.sistem)}</span>
          <span class="sn-hap">${snEsc(s.tur)}</span>
          <span class="sn-hap">${snEsc(s.lisans)}</span>
        </div>
        <h1 id="h" style="margin:0 0 10px;">${snEsc(s.ad)}</h1>
        <p class="t-lead" style="margin:0 0 14px;">${snEsc(s.ozet)}</p>
        <div class="btn-row">
          <button type="button" class="btn btn--primary" id="sn-yazdir">A4 GM Kitapçığı yazdır</button>
          <button type="button" class="btn btn--secondary" id="sn-oturum">Oturum kâğıdına aktar</button>
          <button type="button" class="btn btn--secondary" id="sn-md">Obsidian (.md) indir</button>
          <button type="button" class="btn btn--secondary" id="sn-kopyala">Markdown kopyala</button>
          <button type="button" class="btn btn--secondary" id="sn-canta">Çantaya ekle</button>
        </div>
        <p class="form__status" role="status" id="sn-durum" style="margin-top:10px;"></p>
      </div>
      <div id="sn-cikti" aria-live="polite"></div>
      <nav class="btn-row" aria-label="Diğer senaryolar" style="margin-top: var(--s-6);">
        <a class="btn btn--secondary" href="../${snEsc(onceki.id)}/">← Önceki: ${snEsc(onceki.ad)}</a>
        <a class="btn btn--secondary" href="../${snEsc(sonraki.id)}/">Sonraki: ${snEsc(sonraki.ad)} →</a>
        <a class="btn btn--secondary" href="../">Tüm senaryolara dön</a>
      </nav>
    </div>
  </section>`;
  const scriptSenaryo = `<script type="module">
import { SENARYOLAR, senaryoMarkdown, senaryoHtml } from '../../../assets/tools/senaryolar.js';
import { mdIndir, oturumaAktar } from '../../../assets/tools/disa-aktar.js';
import { ekle, sil, varMi } from '../../../assets/tools/canta.js';
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const secili = SENARYOLAR.find((x) => x.id === ${JSON.stringify(s.id)}) || SENARYOLAR[0];
$('sn-cikti').innerHTML = senaryoHtml(secili, '../../');
function cantaDurum() {
  const icinde = varMi('Senaryo', secili.id);
  $('sn-canta').textContent = icinde ? 'Çantada ✓' : 'Çantaya ekle';
  $('sn-canta').classList.toggle('btn--primary', icinde);
  $('sn-canta').classList.toggle('btn--secondary', !icinde);
}
cantaDurum();
$('sn-yazdir').addEventListener('click', () => window.print());
$('sn-oturum').addEventListener('click', () => {
  oturumaAktar({ kaynak: secili.ad, baslik: secili.ad, kanca: secili.sahneler[0]?.metin || secili.ozet, notlar: senaryoMarkdown(secili) });
  $('sn-durum').innerHTML = esc(secili.ad) + ' oturum kâğıdına aktarıldı. <a class="link" href="../../oturum/">Oturum kâğıdını aç</a>';
});
$('sn-md').addEventListener('click', () => {
  mdIndir(secili.id + '.md', senaryoMarkdown(secili));
  $('sn-durum').textContent = secili.id + '.md indirildi.';
});
$('sn-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(senaryoMarkdown(secili)); $('sn-durum').textContent = 'Senaryo Markdown olarak kopyalandı.'; }
  catch { $('sn-durum').textContent = 'Kopyalama başarısız; .md indir düğmesini kullanabilirsin.'; }
});
$('sn-canta').addEventListener('click', () => {
  if (varMi('Senaryo', secili.id)) sil('Senaryo', secili.id);
  else ekle({ tur: 'Senaryo', id: secili.id, ad: secili.ad, url: 'araclar/senaryolar/' + secili.id + '/', yer: secili.sistem + ', ' + secili.tur, satirlar: secili.sahneler.slice(0, 8).map((x) => x.ad + ' (' + x.yer + ')'), ozet: secili.ipucu });
  dispatchEvent(new Event('storage'));
  cantaDurum();
});
</script>\n`;
  mkdirSync(`araclar/senaryolar/${s.id}`, { recursive: true });
  writeFileSync(`araclar/senaryolar/${s.id}/index.html`, ucNav(kabuk({
    baslik: `${snEsc(s.ad)} — Hazır Türkçe Macera | RPG Community`,
    aciklama: `${snEsc(s.ad)} (${snEsc(s.sistem)}, ${snEsc(s.lisans)}): ${snEsc(s.ozet)}`,
    og: snEsc(s.ad),
    govde: govdeSenaryo,
    script: scriptSenaryo,
    yol: '../../../',
  })));
}

// ---- Tek tıkla Hazır Tema Paketi (100 varlıklı bestiyerle bağlı)
{
  const bestiyerOzet = JSON.parse(readFileSync('data/varliklar.json', 'utf8')).map((v) => ({
    slug: v.slug, ad: v.ad, mitoloji: v.mitoloji || 'Türk ve Anadolu', ozet: v.ozet,
    cr: (v.istatistik.satirlar.find(([a]) => a === 'Zorluk')?.[1] || '1').split(' ')[0],
  }));
  mkdirSync('araclar/paket', { recursive: true });
  writeFileSync('araclar/paket/index.html', menuDuzelt(kabuk({
    baslik: 'Tek tıkla hazır tema başlangıç paketi | RPG Community',
    aciklama: '5 evren teması için tek tıkla 1 kasaba, 1 han, 1 yolculuk olayı, 1 sahne tasviri ve o mitolojiden 3 bestiyer varlığı (A4 ve .md).',
    og: 'Hazır Tema Başlangıç Paketi',
    govde: readFileSync('tools/sayfa/paket.html', 'utf8').trimEnd(),
    script: `<script type="application/json" id="paket-bestiyer-veri">${JSON.stringify(bestiyerOzet).replace(/</g, '\\u003c')}</script>\n<script type="module">\n${readFileSync('tools/sayfa/paket.js', 'utf8')}</script>\n`,
  }), false));
}

// ---- Araçlar dizini
// Dizin sayfasındaki örnek kartlar, gerçek üreticilerden her derlemede bir kez alınır.
const kacis = (x) => String(x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const AD = { STR: 'GÜÇ', DEX: 'ÇEV', CON: 'DAY', INT: 'ZEK', WIS: 'BİL', CHA: 'KAR' };
const npcMini = (n) => `<div class="ui ui-panel statblock" role="img" aria-label="Örnek NPC: ${kacis(n.name)}, zırh sınıfı ${n.ac}, can puanı ${n.hpMax}">
<p class="statblock__name">${kacis(n.name)}</p>
<p class="statblock__type">${kacis(n.roleLabel)}, ${kacis(n.race)}</p>
<dl class="statblock__core"><div><dt>Zırh sınıfı</dt><dd>${n.ac}</dd></div><div><dt>Can puanı</dt><dd>${n.hpMax}</dd></div><div><dt>Hız</dt><dd>${kacis(n.speed)}</dd></div></dl>
<dl class="statblock__abil">${Object.entries(AD).map(([k, ad]) => `<div><dt>${ad}</dt><dd>${n.stats[k]}</dd></div>`).join('')}</dl>
</div>`;
const hazineMini = (h) => `<div class="ui ui-panel statblock" role="img" aria-label="Örnek zindan sandığı">
<p class="statblock__name">Zindan sandığı</p>
<dl class="statblock__coins">${Object.entries(h.coins).filter(([, k]) => k > 0).map(([c, k]) => `<div><dt>${kacis(COIN_NAMES[c])}</dt><dd>${k}</dd></div>`).join('')}</dl>
${h.items.slice(0, 2).map((i) => `<p><b>${kacis(i.name)}.</b></p>`).join('')}
</div>`;
const ornekNpc = terimle(generateDnd5eNpc({ role: 'innkeeper', cr: '1', nameStyle: 'gokturk' }));
const ornekHazine = terimle(generateBalanced5eChestLoot());
const ok = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const dizinGovde = `  <section class="hero hero--split" data-enter aria-labelledby="h">
    <div class="wrap">
      <div class="hero-text grid hero-split">
        <div class="hero-copy span-6">
          <h1 id="h">Ücretsiz D&amp;D ve Text RP araçları</h1>
          <p class="t-lead">NPC, hazine ve harita üret; kulübün için duyuru, faaliyet raporu, başlangıç kiti, SRD sözlüğü, Text RP masası ve açık kaynak sistem rehberini kullan. Kayıt gerekmez.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="https://discord.gg/W9HGQgy" rel="noopener">Discord'a katıl${ok}</a>
            <a class="btn btn--secondary" href="#populer">Araçlara göz at</a>
          </div>
        </div>
        <div class="hero-visual frame frame--photo span-6 start-7">
          <img class="frame__img" src="../img/harita-zindan.jpg" alt="Harita üreticinin ürettiği örnek zindan haritası: beş oda, koridorlar ve meşaleler" width="1400" height="900" fetchpriority="high" data-source="shoot" data-subject="harita">
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="populer" aria-labelledby="populer-h">
    <div class="wrap">
      <div class="section-head"><h2 id="populer-h">En çok kullanılan araçlar.</h2></div>
      <ul class="secenek-izgara" style="grid-template-columns:repeat(auto-fit,minmax(270px,1fr));">
        <li><a class="secenek secenek--foto" href="kisilik-testi/"><img class="dal-foto" src="../img/arac/kisilik-testi.jpg" alt="D&amp;D Kişilik ve Yönelim Testi — Yol Ayrımındaki Şövalye" width="800" height="420" loading="lazy"><b>D&amp;D Kişilik Testi</b><span>Sınıf, alt sınıf, yönelim &amp; uyum</span></a></li>
        <li><a class="secenek secenek--foto" href="ilk-oyun/"><img class="dal-foto" src="../img/arac/ilk-oyun.jpg" alt="FRP Dene interaktif oyun — Üç Kahraman fantezi tablosu" width="800" height="420" loading="lazy"><b>İlk FRP Deneyimi</b><span>5 sistem, 8 senaryo + AI GM</span></a></li>
        <li><a class="secenek secenek--foto" href="karakter/"><img class="dal-foto" src="../img/arac/karakter.jpg" alt="Karakter oluşturucu — fantezi şövalye illüstrasyonu" width="800" height="420" loading="lazy" style="object-position:center 20%;"><b>Karakter Oluşturucu</b><span>1–20. seviye, 12 sınıf &amp; Anadolu alt sınıfları</span></a></li>
        <li><a class="secenek secenek--foto" href="zar/"><img class="dal-foto" src="../img/foto/dal-masaustu-k.jpg" alt="Çokgen zar atıcı" width="640" height="360" loading="lazy"><b>Zar Atıcı</b><span>d4–d100, çoklu zar &amp; 3D görünüm</span></a></li>
        <li><a class="secenek secenek--foto" href="harita/"><img class="dal-foto" src="../img/harita-zindan.jpg" alt="Zindan harita üretici" width="640" height="360" loading="lazy"><b>Harita Üretici &amp; Mini-VTT</b><span>7 harita türü, ızgara &amp; token</span></a></li>
        <li><a class="secenek secenek--foto" href="npc/"><img class="dal-foto" src="../img/portre/hanci.jpg" alt="NPC üretici portresi" width="640" height="360" loading="lazy" style="object-position:center 18%;"><b>NPC Üretici</b><span>Portre, statblock, sır &amp; kanca</span></a></li>
        <li><a class="secenek secenek--foto" href="hazine/"><img class="dal-foto" src="../img/hazine-sandik.jpg" alt="Hazine üretici illüstrasyonu" width="640" height="360" loading="lazy"><b>Hazine Üretici</b><span>Sandık ve düşman ganimeti</span></a></li>
        <li><a class="secenek secenek--foto" href="senaryolar/"><img class="dal-foto" src="../img/arac/senaryolar.jpg" alt="Hazır açık lisanslı macera senaryoları" width="800" height="420" loading="lazy"><b>Hazır Senaryolar</b><span>Türkçe açık lisanslı maceralar</span></a></li>
        <li><a class="secenek secenek--foto" href="rp-masasi/"><img class="dal-foto" src="../img/arac/rp-masasi.jpg" alt="Text RP Masası çalışma ortamı" width="800" height="420" loading="lazy"><b>RP Masası</b><span>Discord / Telegram Text RP</span></a></li>
        <li><a class="secenek secenek--foto" href="karsilasma/"><img class="dal-foto" src="../img/arac/karsilasma.jpg" alt="D&amp;D 5e karşılaşma ve zorluk dengeleyici" width="800" height="420" loading="lazy"><b>Karşılaşma Hesaplayıcı</b><span>CR/XP bütçe &amp; aksiyon ekonomisi</span></a></li>
        <li><a class="secenek secenek--foto" href="bes-oda/"><img class="dal-foto" src="../img/arac/bes-oda.jpg" alt="5 Odalı Zindan harita ve düğüm grafı üretici" width="800" height="420" loading="lazy"><b>5 Odalı Zindan Tasarımcısı</b><span>Düğüm grafı &amp; SVG harita</span></a></li>
        <li><a class="secenek secenek--foto" href="solo/"><img class="dal-foto" src="../img/arac/solo.jpg" alt="Solo FRP kâhin ve macera defteri" width="800" height="420" loading="lazy"><b>Solo FRP Kâhini</b><span>Ironsworn kâhin &amp; macera defteri</span></a></li>
      </ul>
    </div>
  </section>
  <section class="section arac-katalog" id="katalog" aria-labelledby="katalog-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="katalog-h">Tüm araçlar.</h2>
      </div>
      <div class="kat-bar">
        <div class="btn-row" id="kat-sekmeler" role="tablist" aria-label="Araç kategorileri">
          <button type="button" class="btn btn--primary" data-kat-sec="oyuncu" role="tab" aria-selected="true">Oyuncu (D&amp;D 5e)</button>
          <button type="button" class="btn btn--secondary" data-kat-sec="gm" role="tab" aria-selected="false">GM &amp; Masa Hazırlığı</button>
          <button type="button" class="btn btn--secondary" data-kat-sec="baslangic" role="tab" aria-selected="false">Başlangıç &amp; Diğer Sistemler</button>
          <button type="button" class="btn btn--secondary" data-kat-sec="yazili" role="tab" aria-selected="false">Text RP</button>
          <button type="button" class="btn btn--secondary" data-kat-sec="kulup" role="tab" aria-selected="false">Kulüp &amp; Yedekleme</button>
          <button type="button" class="btn btn--secondary" data-kat-sec="tumu" role="tab" aria-selected="false">Tümü</button>
        </div>
        <form id="katalog-suz-form" class="kat-bar__ara" novalidate>
          <label for="kat-ara" class="sr-only">Araç ara</label>
          <input id="kat-ara" type="search" autocomplete="off" placeholder="Araç ara (büyü, harita, npc...)">
        </form>
      </div>
      <div id="favori-araclar" style="margin-bottom: var(--s-4);" hidden>
        <p class="t-small muted" style="margin-bottom: var(--s-2);">Sabitlediğin favori araçlar:</p>
        <div class="btn-row" id="favori-araclar-liste"></div>
      </div>
      <style>
        .kat-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border: 1px solid var(--line, rgba(255,255,255,.12)); border-radius: 14px; background: var(--surface, rgba(255,255,255,.03)); margin-bottom: var(--s-4); }
        .kat-bar .btn-row { gap: 8px; }
        .kat-bar__ara { flex: 1 1 240px; max-width: 320px; }
        .kat-bar__ara input { width: 100%; padding: 9px 14px; border-radius: 999px; border: 1px solid var(--line, rgba(255,255,255,.18)); background: var(--paper, #121212); color: inherit; font: inherit; font-size: 14px; }
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0; }
                .arac-vitrin { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: var(--s-5); }
        @media (max-width: 900px) { .arac-vitrin { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 560px) { .arac-vitrin { grid-template-columns: 1fr; } }
        .arac-vitrin__kart { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px; border-radius: 14px; text-decoration: none; border: 1px solid color-mix(in srgb, var(--v-renk, #e4002b) 42%, rgba(255,255,255,.12)); background: linear-gradient(145deg, color-mix(in srgb, var(--v-renk, #e4002b) 14%, var(--p-surface, #1a1a1a)), var(--p-surface, #1a1a1a)); color: var(--p-ink, #f1efec); transition: transform .15s ease, border-color .15s ease; }
        .arac-vitrin__kart:hover { transform: translateY(-2px); border-color: var(--v-renk, #e4002b); }
        .arac-vitrin__etiket { font-size: 11px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--v-renk, #e4002b); }
        .arac-vitrin__kart b { font-size: 16px; line-height: 1.25; }
        .arac-vitrin__kart span:last-child { font-size: 13px; color: var(--p-muted, #a6a29d); }
        .kat-daha-btn { margin-top: 14px; }
        #katalog .rows { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
        @media (max-width: 980px) { #katalog .rows { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 620px) { #katalog .rows { grid-template-columns: 1fr; } }
        #katalog .rows > li { position: relative; display: flex; flex-direction: column; gap: 8px; padding: 16px 16px 14px; border-radius: 12px; border: 1px solid var(--line, rgba(255,255,255,.10)); background: color-mix(in srgb, var(--p-surface, #1a1a1a) 92%, transparent); transition: border-color .16s ease, background .16s ease; }
        #katalog .rows > li:hover { border-color: rgba(228,0,43,.55); background: color-mix(in srgb, var(--p-surface, #1a1a1a) 98%, #fff 2%); }
        #katalog .rows__ikon { width: 30px; height: 30px; border-radius: 8px; display: grid; place-items: center; flex: 0 0 auto; background: rgba(255,255,255,.06); color: var(--p-ink, #f1efec); }
        #katalog .rows > li:hover .rows__ikon { background: rgba(228,0,43,.16); color: #e4002b; }
        #katalog .rows__value { order: -1; align-self: flex-start; font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px; border: 1px solid rgba(255,255,255,.12); background: transparent; color: var(--p-muted, #a6a29d); }
        #katalog .rows__name { display: flex; align-items: flex-start; gap: 10px; font-size: 16px; line-height: 1.3; font-weight: 600; padding-right: 28px; }
        #katalog .rows__name a { color: var(--p-ink, #f1efec); text-decoration: none; }
        #katalog .rows__name a:hover { color: #e4002b; }
        #katalog .rows > li > p { margin: 0; font-size: 13.5px; line-height: 1.48; color: var(--p-muted, #a6a29d); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        #katalog .fav-btn { position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; padding: 0; border-radius: 8px; border: 1px solid transparent; background: transparent; color: var(--p-muted, #a6a29d); display: grid; place-items: center; cursor: pointer; opacity: .45; transition: opacity .15s, background .15s, color .15s; }
        #katalog .rows > li:hover .fav-btn, #katalog .fav-btn:focus-visible, #katalog .fav-btn--aktif { opacity: 1; }
        #katalog .fav-btn:hover { background: rgba(255,255,255,.08); color: var(--p-ink, #f1efec); }
        #katalog .fav-btn--aktif { color: #e4002b; background: rgba(228,0,43,.14); border-color: rgba(228,0,43,.45); }
      </style>
      <div class="kat-paneller">
        <div data-kat-panel="gm" hidden>
          <h3>Masa hazırlığı (GM)</h3>
          <ul class="rows">
            <li><span class="rows__name"><a href="harita/">Harita üretici ve Mini-VTT</a></span><p>Zindan, han, kale, orman ve 12 mekânda kare ızgaralı savaş haritası üret; sürükle-bırak piyon ve savaş sisi, PNG indir.</p><span class="rows__value">Harita</span></li>
            <li><span class="rows__name"><a href="npc/">D&amp;D 5e NPC üretici</a></span><p>11 meslek, portre, istatistik bloğu, sır ve macera kancasıyla anında oyuncu olmayan karakter üret.</p><span class="rows__value">NPC</span></li>
            <li><span class="rows__name"><a href="hazine/">Hazine ve düşman ganimeti üretici</a></span><p>Zindan sandığı ya da can puanına göre dengeli düşman ganimeti, para ve eşya üret.</p><span class="rows__value">Hazine</span></li>
            <li><span class="rows__name"><a href="oturum/">Tek sayfalık oturum hazırlık kâğıdı</a></span><p>Başlangıç sahnesi, Tembel GM 8 adım, 10 sır/ipucu, NPC ve karşılaşma; tek A4.</p><span class="rows__value">Oturum</span></li>
            <li><span class="rows__name"><a href="inisiyatif/">Savaş ve inisiyatif takipçisi</a></span><p>İnisiyatif sırası, ZS, CP, konsantrasyon ve durum takibi; A4 ve A5 baskı.</p><span class="rows__value">Savaş</span></li>
            <li><span class="rows__name"><a href="guvenlik/">Oyuncu Güvenlik Destesi (Oturum 0)</a></span><p>Anonim Çizgiler ve Perdeler, 30 konu kartı, X-Kartı ve paylaşılabilir özet.</p><span class="rows__value">Oturum 0</span></li>
            <li><span class="rows__name"><a href="han/">Han menüsü, oda ve müdavim üretici</a></span><p>Bölgesel menü, oda fiyatları, üç müdavim ve anlık han olayı.</p><span class="rows__value">Han</span></li>
            <li><span class="rows__name"><a href="tuzak/">Zindan tuzağı, bilmece ve kilit üretici</a></span><p>Seviyeye göre mekanik/büyülü tuzaklar ve Türkçe kapı bilmeceleri.</p><span class="rows__value">Zindan</span></li>
            <li><span class="rows__name"><a href="kamp/">Kamp, nöbet vardiyası ve dinlenme yöneticisi</a></span><p>2 saatlik nöbet dağılımı, bölge riskine göre gece olayı ve erzak hesabı.</p><span class="rows__value">Kamp</span></li>
            <li><span class="rows__name"><a href="kritik/">Kritik vuruş, iskalama ve yaban büyü masası</a></span><p>Doğal 20, Doğal 1 ve Yaban Büyü anları için hızlı sonuç tabloları.</p><span class="rows__value">Savaş</span></li>
            <li><span class="rows__name"><a href="gizem/">Soruşturma, ipucu ağı ve suç mahalli üretici</a></span><p>Üç İpucu Kuralına göre vaka, şüpheliler, üç ipucu ve yanıltıcı iz.</p><span class="rows__value">Gizem</span></li>
            <li><span class="rows__name"><a href="senaryolar/">Hazır Türkçe macera ve senaryo kütüphanesi</a></span><p>Cairn için açık lisanslı dört macera (İkiz Göller&#39;de Dert, Kan Olm&#39;larının Yükselişi, Tegny Ormanı Şöleni, Lockwood Konağı) Türkçe çeviriyle; A4 ve .md.</p><span class="rows__value">4 macera</span></li>
            <li><span class="rows__name"><a href="senaryo-gonder/">Senaryo ve içerik paylaşımı</a></span><p>Senaryo, homebrew, efsane veya önerini tek tıkla doğrudan e-postayla gönder.</p><span class="rows__value">Topluluk</span></li>
            <li><span class="rows__name"><a href="karsilasma/">Karşılaşma Hesaplayıcı</a></span><p>D&amp;D 5e CR/XP eşikleri, aksiyon ekonomisi ve 239 varlıklık Bestiyer tabanlı akıllı önerici.</p><span class="rows__value">D&amp;D 5e</span></li>
            <li><span class="rows__name"><a href="calisma-masasi/">Tek ekranda GM çalışma masası</a></span><p>NPC, dükkân, kasaba, kanca ve yolculuğu tek A4/.md dosyasında topla.</p><span class="rows__value">Kokpit</span></li>
            <li><span class="rows__name"><a href="canta/">Masa Çantam</a></span><p>Varlık ve efsane topla, tek A4 kitapçığı yazdır.</p><span class="rows__value">Çanta</span></li>
            <li><span class="rows__name"><a href="ambiyans/">Ambiyans mikseri</a></span><p>Yağmur, rüzgâr, ateş ve han sesi; tarayıcıda üretilir.</p><span class="rows__value">Ses</span></li>
            <li><span class="rows__name"><a href="kanca/">Tek oturumluk macera iskeleti</a></span><p>Kanca, mekân, bestiyer varlığı, dönüm noktası ve ödül.</p><span class="rows__value">One-Shot</span></li>
            <li><span class="rows__name"><a href="bes-oda/">5 odalı zindan ve harabe tasarımcısı</a></span><p>Klasik 5 oda yapısıyla tek oturumluk zindan planla; .md ve A4.</p><span class="rows__value">Zindan</span></li>
            <li><span class="rows__name"><a href="yaratik-yap/">Özel homebrew statblock oluşturucu</a></span><p>Kendi SRD yaratığını tasarla; PNG kart, .md ve A4 baskı.</p><span class="rows__value">Homebrew</span></li>
            <li><span class="rows__name"><a href="pano/">Han ilan panosu ve söylenti üretici</a></span><p>Oyunculara elden verilecek A4/PNG iş ilanları ve söylentiler.</p><span class="rows__value">Handout</span></li>
            <li><span class="rows__name"><a href="kampanya/">Kampanya görev ve SVG tehdit saatleri</a></span><p>4, 6 ve 8 dilimli görsel tehdit saatleriyle kampanya takibi.</p><span class="rows__value">Kampanya</span></li>
            <li><span class="rows__name"><a href="dukkan/">Dükkân, han ve tüccar üretici</a></span><p>Demirci, simyacı, han; pazarlık ZD\'si, sır ve SRD fiyatları.</p><span class="rows__value">Üretici</span></li>
            <li><span class="rows__name"><a href="kasaba/">Sıfırdan kasaba ve yerleşim üretici</a></span><p>Köy, kasaba, kale veya liman kenti: 3 yapı, gerilim ve 2 kanca.</p><span class="rows__value">Yerleşim</span></li>
            <li><span class="rows__name"><a href="isim/">Türkçe isim, han ve mekân üretici</a></span><p>4 evren için karakter adı, han atmosferi ve söylenti.</p><span class="rows__value">İsimler</span></li>
            <li><span class="rows__name"><a href="buyuler/">SRD büyü hızlı başvuru</a></span><p>144 temel SRD 5.1 büyüsü (0–9. seviye), kişisel büyü kitabı ve A4 baskı.</p><span class="rows__value">0–9. sev.</span></li>
            <li><span class="rows__name"><a href="ekipman/">SRD ekipman, silah ve zırh rehberi</a></span><p>50 temel SRD silahı, zırhı ve macera eşyası; anında arama.</p><span class="rows__value">50 eşya</span></li>
            <li><span class="rows__name"><a href="esyalar/">SRD 36 büyülü eşya rehberi</a></span><p>Enderlik ve uyum (attunement) filtresiyle büyülü eşyalar.</p><span class="rows__value">36 eşya</span></li>
            <li><span class="rows__name"><a href="durumlar/">SRD 14 durum ve yorgunluk kartları</a></span><p>Savaş durumları ve 6 yorgunluk seviyesi; A4 masa kartı.</p><span class="rows__value">14 durum</span></li>
            <li><span class="rows__name"><a href="gm-ekrani/">3 panelli yatay A4 Türkçe GM ekranı</a></span><p>ZD, siper, eylemler, durumlar ve dinlenme tek yatay A4\'te.</p><span class="rows__value">A4 Yatay</span></li>
            <li><span class="rows__name"><a href="gm-cantasi/">İlk Oyun A4 GM Çantası</a></span><p>X-Kartı, Kış Gecesi Hanı 1. seviye macerası, 4 hazır karakter ve 14 SRD durum özeti tek A4 pakette.</p><span class="rows__value">A4 Çanta</span></li>
            <li><span class="rows__name"><a href="gm-rehberi/">İlk kez GM olacaklara 7 altın kural</a></span><p>Hazırlık, doğaçlama, ritim ve masa yönetimi özeti.</p><span class="rows__value">GM Rehberi</span></li>
            <li><span class="rows__name"><a href="paket/">Hazır Tema Başlangıç Paketi</a></span><p>5 evren teması için tek tıkla 1 kasaba, 1 han, 1 yolculuk olayı, 1 sahne tasviri ve 3 mitoloji varlığı.</p><span class="rows__value">5 tema</span></li>
            <li><span class="rows__name"><a href="tasvir/">5 duyu sahne tasvir üretici</a></span><p>8 farklı mekân için masada doğrudan okunabilecek görme, ses ve koku odaklı Türkçe tasvirler.</p><span class="rows__value">8 mekân</span></li>
            <li><span class="rows__name"><a href="yolculuk/">Anadolu ve bozkır yolculuk olayları</a></span><p>4 arazi ve 4 mevsime göre savaş dışı yolculuk sahnesi, hava koşulu ve oyuncu seçimi.</p><span class="rows__value">Yolculuk</span></li>
            <li><span class="rows__name"><a href="atasozu/">Atasözü Üretici</a></span><p>30 halk atasözünden birini çek, anlamını oku ve masada yorumlatan soruyla sahneye taşı.</p><span class="rows__value">30 söz</span></li>
            <li><span class="rows__name"><a href="masa-gunlugu/">Masa Günlüğü</a></span><p>Gerçek bir oturumu kısaca yaz ve paylaşılabilir oturum kartı (PNG) üret.</p><span class="rows__value">Günlük</span></li>
          </ul>
        </div>
        <div data-kat-panel="oyuncu">
          <h3>Oyuncu araçları (D&amp;D 5e)</h3>
          <div class="arac-vitrin" aria-label="Oyuncu 3 adımlı başlangıç akışı">
            <a class="arac-vitrin__kart" href="siniflar/" style="--v-renk:#e4002b;"><span class="arac-vitrin__etiket">Adım 1 · Sınıfını seç</span><b>12 Temel Sınıf Rehberi</b><span>Rol, can zarı ve oyun tarzı karşılaştırması</span></a>
            <a class="arac-vitrin__kart" href="karakter/" style="--v-renk:#d4a34b;"><span class="arac-vitrin__etiket">Adım 2 · Kâğıdını kur</span><b>Karakter Oluşturucu (1–20. sv)</b><span>Parşömen kâğıt, 10 geçmiş, Point Buy ve A4 PDF</span></a>
            <a class="arac-vitrin__kart" href="buyuler/" style="--v-renk:#38bdf8;"><span class="arac-vitrin__etiket">Adım 3 · Masaya hazırlan</span><b>144 Büyü &amp; Ekipman</b><span>Büyü kitabı, silahlar, zırhlar ve 14 savaş durumu</span></a>
          </div>
          <ul class="rows">
            <li><span class="rows__name"><a href="karakter/">D&amp;D 5e karakter oluşturucu</a></span><p>9 SRD ırkı, 12 sınıf, 10 hazır geçmiş; ZS, CP, kurtarma, canlı zar ve A4 PDF.</p><span class="rows__value">1–20. sv</span></li>
            <li><span class="rows__name"><a href="siniflar/">D&amp;D 5e SRD 12 temel sınıf</a></span><p>Barbar\'dan Büyücü\'ye tüm temel sınıflar, rol filtresi ve başlangıç ipuçları.</p><span class="rows__value">12 sınıf</span></li>
            <li><span class="rows__name"><a href="buyuler/">SRD büyü hızlı başvuru</a></span><p>144 temel SRD 5.1 büyüsü (0–9. seviye), kişisel büyü kitabı ve A4 baskı.</p><span class="rows__value">144 büyü</span></li>
            <li><span class="rows__name"><a href="ekipman/">SRD ekipman, silah ve zırh rehberi</a></span><p>50 temel SRD silahı, zırhı ve macera eşyası; anında arama.</p><span class="rows__value">50 eşya</span></li>
            <li><span class="rows__name"><a href="esyalar/">SRD 36 büyülü eşya rehberi</a></span><p>Enderlik ve uyum (attunement) filtresiyle büyülü eşyalar.</p><span class="rows__value">36 eşya</span></li>
            <li><span class="rows__name"><a href="durumlar/">SRD 14 durum ve yorgunluk kartları</a></span><p>Savaş durumları ve 6 yorgunluk seviyesi; A4 masa kartı.</p><span class="rows__value">14 durum</span></li>
            <li><span class="rows__name"><a href="seviye/">SRD seviye atlama ve çoklu sınıf rehberi</a></span><p>1–20. seviye uzmanlık, ASI, can zarı ve çoklu sınıf şartları.</p><span class="rows__value">1–20. sv</span></li>
            <li><span class="rows__name"><a href="gecmis/">Karakter geçmişi ve 10 soruluk röportaj</a></span><p>10 soruda karakter arka planı: Discord/Obsidian biyografisi ve A4 çıktı.</p><span class="rows__value">10 soru</span></li>
            <li><span class="rows__name"><a href="oyuncu-notu/">Oyuncu notu ve ganimet bölüştürücü</a></span><p>Altın/gümüş/bakırı oyuncu sayısına böl; çanta ve notlarını tut.</p><span class="rows__value">Ganimet</span></li>
            <li><span class="rows__name"><a href="zar/">Zar atıcı</a></span><p>2d6+3, d20 avantaj ve 4d6k3 gibi ifadeleri at; sonucu Discord için kopyala.</p><span class="rows__value">Zar</span></li>
            <li><span class="rows__name"><a href="oyuncu-rehberi/">Oyuncular için rol yapma ipuçları</a></span><p>Ekip uyumu, sahne paylaşımı ve not tutma alışkanlıkları.</p><span class="rows__value">Rehber</span></li>
          </ul>
        </div>
        <div data-kat-panel="baslangic" hidden>
          <h3>Yeni başlayanlar ve diğer sistemler</h3>
          <ul class="rows">
            <li><span class="rows__name"><a href="kisilik-testi/">D&amp;D Sınıf, Alt Sınıf &amp; Alignment Kişilik Testi</a></span><p>10 gerçekçi ikilemle D&amp;D sınıfını, alt sınıfını ve alignment\'ını öğren; linkini paylaşıp arkadaşınla uyumunu karşılaştır.</p><span class="rows__value">Kişilik Testi</span></li>
            <li><span class="rows__name"><a href="ilk-oyun/">10 dakikalık İlk FRP Deneyimi (simülasyon)</a></span><p>Oynayarak d20, ZD ve rol yapma mantığını öğren + isteğe bağlı AI GM.</p><span class="rows__value">İnteraktif</span></li>
            <li><span class="rows__name"><a href="frp-nedir/">FRP nedir, nasıl oynanır?</a></span><p>30 saniyelik oyun örneği, başlangıç yolları ve SSS.</p><span class="rows__value">Rehber</span></li>
            <li><span class="rows__name"><a href="baslangic/">İlk oyun başlangıç kiti</a></span><p>Güvenlik araçları, 4 hazır karakter ve 5 one-shot (Sv 1–4).</p><span class="rows__value">Başlangıç</span></li>
            <li><span class="rows__name"><a href="sozluk/">İngilizce–Türkçe terimler sözlüğü</a></span><p>127 SRD, masa jargonu, Text RP ve çoklu sistem terimi.</p><span class="rows__value">127 terim</span></li>
            <li><span class="rows__name"><a href="sistemler/">Açık kaynak FRP sistemleri</a></span><p>Pathfinder 2e, D&amp;D SRD, Fate, Cairn, Ironsworn, Blades.</p><span class="rows__value">6 sistem</span></li>
            <li><span class="rows__name"><a href="pf2e/">Pathfinder 2e Türkçe başlangıç rehberi</a></span><p>Üç eylem ekonomisi, ±10 kritik ve 30 PF2e terimi (ORC).</p><span class="rows__value">PF2e</span></li>
            <li><span class="rows__name"><a href="fate/">Fate Condensed yön ve karakter hazırlayıcı</a></span><p>Yönler, beceri piramidi ve A4 yazdırma (CC BY 3.0).</p><span class="rows__value">Fate</span></li>
            <li><span class="rows__name"><a href="cairn/">Cairn 10 saniyelik karakter üretici</a></span><p>Sınıfsız OSR sistemi için tek tıkla karakter ve 10 yuvalık çanta.</p><span class="rows__value">Cairn</span></li>
            <li><span class="rows__name"><a href="solo/">Solo FRP rehberi ve Ironsworn yemin defteri</a></span><p>Tek kişilik FRP döngüsü ve yerel kayıtlı Demir Yemin defteri.</p><span class="rows__value">Solo FRP</span></li>
            <li><span class="rows__name"><a href="sunucu-rp/">GTA 5 ve FiveM sunucu RP rehberi</a></span><p>Sunucu rol yapma nedir, ilk hafta, RDM ve metagaming gibi terimler.</p><span class="rows__value">Sunucu RP</span></li>
            <li><span class="rows__name"><a href="ara/">Site İçi Arama</a></span><p>239 mitoloji varlığı, 144 büyü, 106 kulüp, 67 külliyat ve tüm araçlar içinde bulanık arama.</p><span class="rows__value">900+ kayıt</span></li>
          </ul>
        </div>
        <div data-kat-panel="yazili" hidden>
          <h3>Text RP (Discord, Telegram, Facebook)</h3>
          <ul class="rows">
            <li><span class="rows__name"><a href="rp-masasi/">RP Masası (Ülke &amp; Karakter RP + Kurulum Seti)</a></span><p>GM masası + Kriz Üretici, İlişki Matrisi, Soy Ağacı, Bölge Defteri, Takvim, Evren Kitapçığı ve Discord Şablonu.</p><span class="rows__value">RP Merkezi</span></li>
            <li><span class="rows__name"><a href="yazili-rp/">Text RP şablon ve biçimlendirici</a></span><p>Tur hamlesi, karakter kartı, ferman, bölüm özeti ve RP ilanı.</p><span class="rows__value">5 şablon</span></li>
            <li><span class="rows__name"><a href="evren/">Yazılı RP evren ve kural kitapçığı üretici</a></span><p>Ülke RP veya edebi RP için evren tanıtım dosyası ve kural kitapçığı oluştur.</p><span class="rows__value">Kitapçık</span></li>
            <li><span class="rows__name"><a href="bolge-defteri/">Yazılı RP bölge ve harita defteri</a></span><p>Ülke RP ve Text RP oyunları için bölge, sınır, başkent ve kaynak defteri.</p><span class="rows__value">Bölgeler</span></li>
            <li><span class="rows__name"><a href="iliski/">Yazılı RP ilişki ve fraksiyon matrisi</a></span><p>Devletler ve loncalar arasındaki ittifak, ticaret, gerginlik ve savaş ilişkileri; SVG/PNG.</p><span class="rows__value">Matris</span></li>
            <li><span class="rows__name"><a href="kriz/">Ülke RP turluk kriz ve olay üretici</a></span><p>Kıtlık, sınır çatışması, saray entrikası ve salgın gibi turluk krizler üret.</p><span class="rows__value">Krizler</span></li>
            <li><span class="rows__name"><a href="soyagaci/">Hanedan ve karakter soy ağacı şablonu</a></span><p>3 kuşaklık hanedan soy ağacı kur, canlı SVG/PNG şemayı indir.</p><span class="rows__value">3 kuşak</span></li>
            <li><span class="rows__name"><a href="takvim/">Kurgusal takvim ve kronoloji üretici</a></span><p>Oyun evrenin için 12 aylık takvim, bayram günleri ve tarihsel kronoloji belgesi.</p><span class="rows__value">Takvim</span></li>
            <li><span class="rows__name"><a href="discord-sablon/">Discord'da FRP ve Yazılı RP sunucusu şablonu</a></span><p>Hazır kanal listesi, roller ve kopyalanabilir kurallar şablonu.</p><span class="rows__value">Discord</span></li>
          </ul>
        </div>
        <div data-kat-panel="kulup" hidden>
          <h3>Kulüp yönetimi ve yedekleme</h3>
          <ul class="rows">
            <li><span class="rows__name"><a href="duyuru/">Etkinlik duyurusu ve afiş üretici</a></span><p>Tek girişle PNG afiş, sosyal medya metinleri ve .ics takvim.</p><span class="rows__value">Afiş</span></li>
            <li><span class="rows__name"><a href="defter/">Etkinlik defteri ve faaliyet raporu</a></span><p>Dönem kayıtları, Word (.doc), Excel (.csv) ve yazdırma.</p><span class="rows__value">Rapor</span></li>
            <li><span class="rows__name"><a href="masa-plani/">Kulüp masa dağılım planlayıcı</a></span><p>A4 kapı listesi yazdırma ve anonim geri bildirim anketi.</p><span class="rows__value">Masa Planı</span></li>
            <li><span class="rows__name"><a href="yazdir/">Yazdırılabilir A4 masa materyalleri</a></span><p>X-Kartı, SRD masa kartı, 4 karakter ve kulüp masa tabelası.</p><span class="rows__value">A4 Baskı</span></li>
            <li><span class="rows__name"><a href="hosgeldin/">Üniversite standı A4 katlanır broşür</a></span><p>Tanıtım günleri için özelleştirilebilir hoş geldin broşürü.</p><span class="rows__value">Broşür</span></li>
            <li><span class="rows__name"><a href="kulup-kurma/">Üniversitede / şehirde FRP kulübü kurma rehberi</a></span><p>SKS başvurusu, ilk tanışma etkinliği akışı ve sıfır bütçeli A4 çantası.</p><span class="rows__value">Rehber</span></li>
            <li><span class="rows__name"><a href="yedek/">Merkezi veri yedekleme (JSON)</a></span><p>Tüm yerel araç kayıtlarını ve RP Masası verilerini tek dosyada indir/yükle.</p><span class="rows__value">Yedekleme</span></li>
          </ul>
        </div>
      </div>
      <p id="kat-bos" class="t-small muted" role="status" hidden style="padding:18px;border:1px dashed var(--line,rgba(255,255,255,.18));border-radius:12px;text-align:center;margin-top:var(--s-3);">Aradığın terimle eşleşen araç bulunamadı. Başka bir anahtar kelime dene veya "Tümü" sekmesine geç.</p>
    </div>
  </section>`;
let dizin = kabuk({
  baslik: 'D&amp;D ve Text RP araçları: ücretsiz Türkçe araçlar ve rehberler | RPG Community',
  aciklama: 'D&amp;D 5e SRD, Pathfinder 2e, Fate, Cairn, Solo FRP, Text RP ve kulüp yönetimi için ücretsiz Türkçe araçlar. Kayıt gerekmez.',
  og: 'Ücretsiz FRP ve Text RP araçları', govde: dizinGovde, yol: '../',
  script: `<script type="module">
const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
try {
  const son = JSON.parse(localStorage.getItem('rpgcommunity-son-araclar-v1') || '[]');
  if (Array.isArray(son) && son.length) {
    const kutu = document.getElementById('son-araclar');
    const liste = document.getElementById('son-araclar-liste');
    liste.innerHTML = son.slice(0, 6).map((x) => '<a class="btn btn--secondary" href="' + encodeURIComponent(x.slug) + '/">' + esc(x.baslik) + '</a>').join('');
    kutu.hidden = false;
  }
} catch {}

// Favori araç sabitleme (tarayıcı yerel belleği)
const FAV_DEPO = 'rpgcommunity-favori-araclar-v1';
let favlar = [];
try { const k = JSON.parse(localStorage.getItem(FAV_DEPO) || '[]'); if (Array.isArray(k)) favlar = k; } catch {}
const favKutu = document.getElementById('favori-araclar');
const favListe = document.getElementById('favori-araclar-liste');

function kaydetFav() { try { localStorage.setItem(FAV_DEPO, JSON.stringify(favlar)); } catch {} }
const PIN_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>';
const ARAC_IKON = (href) => {
  if (/zar/.test(href)) return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="12"/><line x1="22" y1="8.5" x2="12" y2="12"/><line x1="2" y1="8.5" x2="12" y2="12"/></svg>';
  if (/harita|bolge|kasaba|yolculuk/.test(href)) return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>';
  if (/ambiyans/.test(href)) return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
  if (/karakter|siniflar|npc|gecmis|seviye/.test(href)) return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>';
  if (/buyu|esyalar|hazine|ekipman/.test(href)) return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z"/></svg>';
  if (/ilk-oyun|pf2e|fate|cairn|solo|sistemler/.test(href)) return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
  return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
};
function cizFav() {
  const set = new Set(favlar.map((x) => x.href));
  for (const b of document.querySelectorAll('#katalog button[data-fav-href]')) {
    const varMi = set.has(b.dataset.favHref);
    b.setAttribute('aria-pressed', varMi ? 'true' : 'false');
    b.title = varMi ? 'Sabitlendi (kaldırmak için tıkla)' : 'Favorilere sabitle';
    b.className = 'fav-btn' + (varMi ? ' fav-btn--aktif' : '');
  }
  if (!favlar.length) { favKutu.hidden = true; favListe.innerHTML = ''; return; }
  favKutu.hidden = false;
  favListe.innerHTML = favlar.map((x) => '<a class="btn btn--primary" href="' + esc(x.href) + '">' + esc(x.ad) + '</a>').join('');
}

for (const li of document.querySelectorAll('#katalog .rows > li')) {
  const a = li.querySelector('.rows__name a');
  if (!a) continue;
  const href = a.getAttribute('href') || '';
  const ad = a.textContent.trim();
  const ikon = document.createElement('span');
  ikon.className = 'rows__ikon';
  ikon.setAttribute('aria-hidden', 'true');
  ikon.innerHTML = ARAC_IKON(href);
  li.querySelector('.rows__name')?.prepend(ikon);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'fav-btn';
  btn.dataset.favHref = href;
  btn.dataset.favAd = ad;
  btn.setAttribute('aria-label', ad + ' aracını favorilere sabitle');
  btn.innerHTML = PIN_SVG;
  li.appendChild(btn);
}

document.getElementById('katalog')?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-fav-href]');
  if (!btn) return;
  const href = btn.dataset.favHref;
  const ad = btn.dataset.favAd;
  const i = favlar.findIndex((x) => x.href === href);
  if (i >= 0) favlar.splice(i, 1);
  else favlar.unshift({ href, ad });
  favlar = favlar.slice(0, 12);
  kaydetFav();
  cizFav();
});
cizFav();

// 2 soruluk "Hangi aracı açayım?" hızlı seçici
const ONERILER = {
  'gm:hizli': [['senaryolar/', 'Hazır Senaryolar'], ['calisma-masasi/', 'GM Çalışma Masası'], ['karsilasma/', 'Karşılaşma Hesaplayıcı']],
  'gm:baslangic': [['gm-rehberi/', 'İlk Kez GM Rehberi'], ['gm-cantasi/', 'İlk Oyun A4 Çantası'], ['baslangic/', 'Başlangıç Kiti']],
  'gm:cikti': [['gm-ekrani/', 'Yatay A4 GM Ekranı'], ['harita/', 'Harita Üretici (PNG)'], ['pano/', 'Han İlan Panosu']],
  'gm:evren': [['paket/', 'Hazır Tema Paketi'], ['kasaba/', 'Kasaba Üretici'], ['kampanya/', 'Tehdit Saatleri']],
  'oyuncu:hizli': [['oyuncu-notu/', 'Ganimet & Notlar'], ['buyuler/', '144 SRD Büyü'], ['durumlar/', '14 SRD Durum']],
  'oyuncu:baslangic': [['frp-nedir/', 'FRP Nedir?'], ['siniflar/', '12 SRD Sınıf'], ['oyuncu-rehberi/', 'Rol Yapma İpuçları']],
  'oyuncu:cikti': [['gecmis/', 'Karakter Geçmişi (A4)'], ['baslangic/', '4 Hazır Karakter'], ['cairn/', 'Cairn Karakter']],
  'oyuncu:evren': [['gecmis/', '10 Soruluk Röportaj'], ['seviye/', 'Seviye Atlama'], ['solo/', 'Solo FRP Defteri']],
  'yazili:hizli': [['rp-masasi/', 'RP Masası'], ['kriz/', 'Turluk Kriz Üretici'], ['yazili-rp/', '5 Text RP Şablonu']],
  'yazili:baslangic': [['evren/', 'Evren & Kural Kitapçığı'], ['discord-sablon/', 'Discord Sunucu Şablonu'], ['sozluk/', '127 Terim Sözlüğü']],
  'yazili:cikti': [['iliski/', 'İlişki Ağı (SVG/PNG)'], ['soyagaci/', 'Soy Ağacı (SVG/PNG)'], ['takvim/', 'Kurgusal Takvim']],
  'yazili:evren': [['bolge-defteri/', 'Bölge & Harita Defteri'], ['takvim/', 'Takvim & Kronoloji'], ['iliski/', 'Fraksiyon Matrisi']],
  'kulup:hizli': [['duyuru/', 'Afiş & Duyuru Üretici'], ['masa-plani/', 'Masa Dağılım Planı'], ['senaryolar/', 'Hazır Senaryolar']],
  'kulup:baslangic': [['kulup-kurma/', 'Kulüp Kurma Rehberi'], ['hosgeldin/', 'Tanıtım Broşürü'], ['gm-cantasi/', 'İlk Oyun A4 Çantası']],
  'kulup:cikti': [['duyuru/', 'PNG Etkinlik Afişi'], ['yazdir/', 'A4 Masa Materyalleri'], ['hosgeldin/', 'Katlanır Broşür']],
  'kulup:evren': [['defter/', 'Etkinlik Defteri & Rapor'], ['yedek/', 'Veri Yedekleme & PWA'], ['discord-sablon/', 'Discord Şablonu']],
};
const scRol = document.getElementById('sc-rol');
const scHedef = document.getElementById('sc-hedef');
const scSonuc = document.getElementById('sc-sonuc');
function cizSecici() {
  if (!scRol || !scHedef || !scSonuc) return;
  const liste = ONERILER[scRol.value + ':' + scHedef.value] || ONERILER['gm:hizli'];
  scSonuc.innerHTML = liste.map(([u, ad], i) => '<a class="btn ' + (i === 0 ? 'btn--primary' : 'btn--secondary') + '" href="' + u + '">' + esc(ad) + '</a>').join('');
}
document.getElementById('secici-form')?.addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
scRol?.addEventListener('change', cizSecici);
scHedef?.addEventListener('change', cizSecici);
cizSecici();

const katAra = document.getElementById('kat-ara');
const katForm = document.getElementById('katalog-suz-form');
const katla = (s) => String(s || '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı:'i', İ:'i', ş:'s', Ş:'s', ğ:'g', Ğ:'g', ü:'u', Ü:'u', ö:'o', Ö:'o', ç:'c', Ç:'c' }[c])).toLowerCase().trim();
let aktifKat = 'oyuncu';
const katAcik = new Set();
const ILK_LIMIT = 12;

function uygulaKat() {
  const q = katla(katAra?.value || '');
  for (const b of document.querySelectorAll('#kat-sekmeler button[data-kat-sec]')) {
    const sec = b.dataset.katSec === aktifKat;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
  let toplamEslesen = 0;
  for (const p of document.querySelectorAll('[data-kat-panel]')) {
    const k = p.dataset.katPanel;
    const gorunur = !!q || aktifKat === 'tumu' || k === aktifKat;
    p.hidden = !gorunur;
    const lis = [...p.querySelectorAll('.rows > li')];
    let eslesen = 0;
    const tamGoster = !!q || aktifKat === 'tumu' || katAcik.has(k);
    for (const li of lis) {
      const ok = !q || katla(li.textContent).includes(q);
      if (ok) {
        eslesen++;
        toplamEslesen++;
        li.hidden = !tamGoster && eslesen > ILK_LIMIT;
      } else {
        li.hidden = true;
      }
    }
    let dahaBtn = p.querySelector('.kat-daha-btn');
    const gizli = Math.max(0, eslesen - ILK_LIMIT);
    if (!tamGoster && gizli > 0 && gorunur) {
      if (!dahaBtn) {
        dahaBtn = document.createElement('button');
        dahaBtn.type = 'button';
        dahaBtn.className = 'btn btn--secondary kat-daha-btn';
        dahaBtn.addEventListener('click', () => { katAcik.add(k); uygulaKat(); });
        p.appendChild(dahaBtn);
      }
      dahaBtn.hidden = false;
      dahaBtn.textContent = 'Bu kategorideki diğer ' + gizli + ' aracı göster';
    } else if (dahaBtn) {
      dahaBtn.hidden = true;
    }
    if (q && eslesen === 0) p.hidden = true;
  }
  const bosEl = document.getElementById('kat-bos');
  if (bosEl) bosEl.hidden = !(q && toplamEslesen === 0);
}

document.getElementById('kat-sekmeler')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-kat-sec]');
  if (!b) return;
  aktifKat = b.dataset.katSec;
  if (katAra) katAra.value = '';
  uygulaKat();
});
katForm?.addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
katAra?.addEventListener('input', uygulaKat);
uygulaKat();
</script>\n`,
});
// dizin sayfasındaki ../ yolları bir seviye kısaldı; kendi menü bağlantıları yeniden düzeltilir
dizin = dizin.replace('href="../index.html#topluluk"', 'href="../index.html#topluluk"');
writeFileSync('araclar/index.html', menuDuzelt(dizin, true));
console.log('araclar/index.html, araclar/hazine/index.html');
