// Kullanım: node tools/build-yayin.mjs  →  gizlilik/index.html, 404.html, robots.txt ve sitemap.xml üretir.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_URL } from './site-config.mjs';

const npc = readFileSync('araclar/npc/index.html', 'utf8');
const bas = npc.slice(0, npc.indexOf('<main id="top">'));
const alt = npc.slice(npc.indexOf('</main>'), npc.indexOf('<script type="module">'));
const son = npc.slice(npc.indexOf('<script type="module" src="../../assets/system.js">'));

function kabuk({ baslik, aciklama, og, govde, kok }) {
  const cevir = (s) => s.replaceAll('../../', kok);
  let b = cevir(bas)
    .replace(/<title>.*?<\/title>/, `<title>${baslik}</title>`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${aciklama}">`)
    .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${og}">`)
    .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${aciklama}">`)
    .replace(/ aria-current="page"/g, '');
  let a = cevir(alt);
  let s = cevir(son);
  // Menüdeki Araçlar bağlantısını kok + 'araclar/' yap
  b = b.replace(/<a class="nav__link" href="[^"]*">Araçlar<\/a>/, `<a class="nav__link" href="${kok}araclar/">Araçlar</a>`);
  a = a.replace(/<li><a href="[^"]*">Araçlar<\/a><\/li>/, `<li><a href="${kok}araclar/">Araçlar</a></li>`);
  return `${b}<main id="top">\n${govde}\n${a}${s}`;
}

// 1. gizlilik/index.html (Gizlilik notu + Lisanslar ve Atıflar)
const fotoAtiflari = [...new Map(JSON.parse(readFileSync('data/foto-atiflar.json', 'utf8')).map((f) => [f.kaynak, f])).values()];
mkdirSync('gizlilik', { recursive: true });
const gizlilikGovde = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 prose">
          <h1 id="h">Gizlilik ve lisanslar</h1>
          <p class="t-lead">Bu site tamamen statiktir: hesap sistemi, izleme çerezi ve sunucu tarafında veri tabanı yoktur.</p>
          <h2>Veri ve gizlilik notu</h2>
          <ul>
            <li><b>Veriler tarayıcıda kalır:</b> Etkinlik defteri, duyuru formu ve güvenlik sözleşmesine yazdığın bilgiler yalnızca kendi tarayıcının yerel belleğinde (<code>localStorage</code>) saklanır; hiçbir sunucuya gönderilmez.</li>
            <li><b>Kişisel veri toplanmaz:</b> Kulüp haritasında yalnızca kulüplerin herkese açık iletişim bağlantıları, il ve ilçe bilgisi yer alır. Üye adı ya da ev adresi tutulmaz.</li>
            <li><b>Üçüncü taraf yazı tipleri:</b> Sayfalarda Google Fonts (Archivo ve Martian Mono) bağlantısı kullanılır.</li>
            <li><b>Düzeltme ve silme:</b> Haritadaki bir kulüp kaydının düzeltilmesi veya kaldırılması için <a class="link" href="../kulupler/#ekle">kulüp formunu</a> kullanabilirsin.</li>
          </ul>
          <p class="t-small muted">Bu metin bilgilendirme taslağıdır; yayına geçmeden önce güncel KVKK değerlendirmesi yapılacaktır.</p>
        </div>
        <div class="span-6 start-7 prose">
          <h2>Lisanslar ve kaynak atıfları</h2>
          <ul>
            <li><b>D&amp;D 5e SRD (CC BY 4.0):</b> Bu sitedeki kurallı içerikler, Wizards of the Coast LLC'nin System Reference Document 5.1 / 5.2 belgelerinden Creative Commons Attribution 4.0 International lisansı ile alınmıştır.</li>
            <li><b>Pathfinder 2e (ORC):</b> Pathfinder 2e Remaster başlangıç özeti ve terimler Paizo'nun Open RPG Creative (ORC) açık lisansına dayanır.</li>
            <li><b>Fate Condensed (CC BY 3.0):</b> Evil Hat Productions tarafından yayımlanan Fate Condensed açık kurallarına dayanır.</li>
            <li><b>Cairn (CC BY-SA 4.0):</b> Yochai Gal tarafından yayımlanan Cairn OSR açık kurallarına dayanır.</li>
            <li><b>Ironsworn (CC BY 4.0):</b> Shawn Tomkin tarafından yayımlanan Ironsworn solo FRP açık kurallarına dayanır.</li>
            <li><b>Türkiye il haritası:</b> Harita geometrisi Natural Earth (kamu malı) verisinden üretilmiştir.</li>
            <li><b>X-Kartı (CC BY-SA 3.0):</b> John Stavropoulos tarafından geliştirilen X-Card güvenlik aracının Türkçe özeti kullanılmıştır.</li>
            <li><b>Çizgiler ve Perdeler:</b> Ron Edwards'ın Lines and Veils kavramının Türkçe özetidir.</li>
            <li><b>RP Masası (Text RP aracı):</b> Abdullah Zübeyr Akyüz (Tullag) tarafından geliştirilmiştir; açık izniyle siteye eklenmiştir.</li>
            <li><b>Dünya ve Türk mitolojisi bestiyeri:</b> Tüm varlıkların hikâye ve macera kancaları site için özgün olarak yazılmıştır; oyun istatistikleri SRD uyumlu homebrew olup oyun testinden geçmemiştir.</li>
            <li style="overflow-wrap:anywhere;"><b>Fotoğraflar (Wikimedia Commons, serbest lisans):</b> ${fotoAtiflari.map((f) => `${f.ad.replace(/&/g, '&amp;').replace(/\[([^\]]+)\]/g, '($1)')} (${f.yazar.replace(/&/g, '&amp;').replace(/\[([^\]]+)\]/g, '($1)')}, <a class="link" href="${f.kaynak}" rel="noopener">${f.lisans}</a>)`).join('; ')}.</li>
            <li><b>Klasik gravür ve illüstrasyonlar (Kamu Malı / CC0):</b> 12 sınıf kartı, NPC portreleri, hazine ve vitrin görsellerinde Howard Pyle, Arthur Rackham, Gustave Doré, Ivan Bilibin, Albrecht Dürer ve Pieter van der Heyden'in Wikimedia Commons kamu malı eserleri kullanılmıştır (tam liste: <code>data/pd-atiflar.json</code>).</li>
          </ul>
        </div>
      </div>
    </div>
  </section>`;

writeFileSync('gizlilik/index.html', kabuk({
  baslik: 'Gizlilik ve lisanslar | RPG Community',
  aciklama: 'RPG Community gizlilik notu (yalnızca yerel tarayıcı belleği, izleme yok) ve SRD CC BY 4.0, Natural Earth, X-Kartı lisans atıfları.',
  og: 'Gizlilik ve lisanslar',
  govde: gizlilikGovde,
  kok: '../',
}));

// 1b. hakkinda/index.html (site kimin, neden var, nasıl çalışır, nasıl ulaşılır)
mkdirSync('hakkinda', { recursive: true });
const bestiyerVeri = JSON.parse(readFileSync('data/varliklar.json', 'utf8'));
const bestiyerBaglantili = bestiyerVeri.filter((x) => x.kaynakUrl).length;
const bestiyerVikipedi = bestiyerVeri.filter((x) => /wikipedia.org/.test(x.kaynakUrl ?? '')).length;
const bestiyerUyarili = bestiyerVeri.filter((x) => x.kaynakUyari).length;
const hakkindaGovde = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="detay-hero" style="margin-bottom: var(--s-5);">
        <img class="detay-hero__img" src="../img/foto/hakkinda-kamp.jpg" alt="Nemrut Dağı günbatımı, RPG Community hakkında" width="640" height="480" loading="eager">
        <div class="detay-hero__ic">
          <h1 id="h">RPG Community hakkında</h1>
          <p class="t-lead">25 Eylül 2020'de Discord'da kurulan Türkçe FRP, masaüstü ve yazılı RP topluluğu.</p>
          <div class="btn-row rapor-araclar" style="margin-top: var(--s-3);">
            <a class="btn btn--primary" href="https://discord.gg/W9HGQgy" rel="noopener">Discord'a katıl</a>
            <a class="btn btn--secondary" href="../araclar/baslangic/">İlk oyun başlangıç kiti</a>
          </div>
        </div>
      </div>
      <div class="grid grid--top">
        <div class="span-6 prose">
          <p>RPG Community, <b>25 Eylül 2020</b>'de Discord'da kuruldu. Masaüstü FRP, dijital RPG ve yazılı RP oynayan oyuncuların masa bulmak, senaryo paylaşmak ve sohbet etmek için toplandığı sunucuda bugün 2.400'ün üzerinde üye var.</p>
          <p>Bu siteyi sunucuda sık sorulan kuralları, masa hazırlığı araçlarını ve Türkçe mitoloji kaynaklarını bir arada tutmak için hazırladık. Reklam yok, hesap açma zorunluluğu yok; araçlara yazdığın notlar ve karakterler yalnızca kendi tarayıcında saklanır.</p>
        </div>
        <div class="span-6 start-7">
          <div class="ui ui-panel statblock">
            <p class="statblock__name">25 Eylül 2020'den beri</p>
            <p class="statblock__type">Discord'da başladı, toplulukla büyüdü</p>
            <p><b>Kuruluş.</b> 25 Eylül 2020 · Discord üzerinden bağımsız Türkçe RPG topluluğu olarak açıldı.</p>
            <p><b>Emek verenler.</b> Yusuf Açar (çizimler), Abdullah Zübeyr Akyüz, Efe, Vexmoor ve öneri, senaryo ya da hata bildirimiyle katkı sunan tüm üyeler.</p>
            <p><b>Lisans.</b> Oyun kuralları açık lisanslı SRD ve CC kaynaklarından gelir; tüm araçlar ücretsizdir.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="icerik-ilkeleri" aria-labelledby="ilke-h">
    <div class="wrap">
      <details class="rehber-detay">
        <summary id="ilke-h">Kaynaklar ve açık lisans notları</summary>
        <div class="rehber-detay__ic">
          <ul class="rows">
            <li><span class="rows__name">Kaynaklar</span><p>Kulüp ve efsane kayıtlarında açık kaynak bağlantıları yer alır. Bestiyerdeki ${bestiyerVeri.length} varlıktan ${bestiyerBaglantili} tanesinde doğrudan kaynak bağlantısı var (${bestiyerVikipedi} tanesi genel tanım için Vikipedi maddesine gider; ${bestiyerUyarili} varlıkta kaynak notu bulunur).</p><span class="rows__value">Kaynak</span></li>
            <li><span class="rows__name">Açık lisans</span><p>Kural metinleri yalnızca açık lisanslı SRD ve benzeri belgelerden derlendi. Ayrıntılar <a href="../gizlilik/">Gizlilik ve lisanslar</a> sayfasında.</p><span class="rows__value">Lisans</span></li>
            <li><span class="rows__name">Kişisel veri</span><p>Kulüp haritasında yalnızca kulüplerin herkese açık bağlantıları bulunur. Üye adı, telefon veya özel bilgi tutulmaz.</p><span class="rows__value">Gizlilik</span></li>
          </ul>
        </div>
      </details>
    </div>
  </section>
  <section class="section" id="ulasin" aria-labelledby="ulas-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 prose">
          <h2 id="ulas-h">Bir eksik ya da hata mı gördün?</h2>
          <p>Yanlış bir bilgi, çalışmayan bir bağlantı veya haritada eksik bir kulüp fark edersen bize yazabilirsin.</p>
          <ul>
            <li>E-posta: <a class="link" href="mailto:rpgcommunitytr@gmail.com">rpgcommunitytr@gmail.com</a></li>
            <li>Kulüp eklemek için: <a class="link" href="../kulupler/#ekle">kulüp formu</a></li>
            <li>Sohbet ve oyun ilanı: <a class="link" href="https://discord.gg/W9HGQgy" rel="noopener">Discord sunucusu</a></li>
          </ul>
        </div>
        <div class="span-6 start-7 prose">
          <h2>Sitede neler var?</h2>
          <ul>
            <li><a class="link" href="../bestiyer/">Mitoloji bestiyeri</a>: ${bestiyerVeri.length} varlık, D&amp;D 5e istatistikleriyle</li>
            <li><a class="link" href="../araclar/">Araçlar</a>: karakter, zar, harita, hazine, NPC, inisiyatif ve güvenlik destesi</li>
            <li><a class="link" href="../kulliyat/">Külliyat</a>: masaüstü ve dijital RPG rehberleri</li>
            <li><a class="link" href="../kulupler/">Kulüpler</a>: Türkiye FRP kulüpleri haritası</li>
            <li><a class="link" href="../duyurular/">Duyurular</a> ve <a class="link" href="../rp-arsivi/">RP Arşivi</a></li>
          </ul>
        </div>
      </div>
    </div>
  </section>`;

writeFileSync('hakkinda/index.html', kabuk({
  baslik: 'Hakkında | RPG Community',
  aciklama: '25 Eylül 2020\'de Discord\'da kurulan Türkçe FRP, masaüstü ve yazılı RP topluluğu RPG Community hakkında.',
  og: 'RPG Community hakkında',
  govde: hakkindaGovde,
  kok: '../',
}));

// 2. 404.html
const notFoundGovde = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-7 prose">
          <h1 id="h">Aradığın sayfa bulunamadı (404)</h1>
          <p class="t-lead">Bağlantı taşınmış ya da yanlış yazılmış olabilir. Aşağıdaki bölümlerden devam edebilirsin.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="index.html">Ana sayfaya dön</a>
            <a class="btn btn--secondary" href="bestiyer/">Bestiyeri aç</a>
            <a class="btn btn--secondary" href="kulupler/">Kulüp haritası</a>
            <a class="btn btn--secondary" href="araclar/">Araçlar</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;

writeFileSync('404.html', kabuk({
  baslik: 'Sayfa bulunamadı (404) | RPG Community',
  aciklama: 'Aradığın sayfa bulunamadı. RPG Community ana sayfasına, bestiyere, kulüplere ya da araçlara dön.',
  og: 'Sayfa bulunamadı',
  govde: notFoundGovde,
  kok: '',
}));

// 2b. site-haritasi/index.html (İnsanlar için tüm site dizini)
mkdirSync('site-haritasi', { recursive: true });
const siteHaritasiGovde = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="section-head">
        <h1 id="h">Site haritası ve tam dizin</h1>
        <p class="t-lead">${bestiyerVeri.length} mitoloji varlığı (15 kategori), 61 RPG Külliyatı yapımı (4 dal + tarihçe), 65+ ücretsiz araç ve Türkiye FRP kulüpleri tek sayfada.</p>
      </div>
      <div class="grid grid--top">
        <div class="span-6 prose">
          <h2>Ana Bölümler</h2>
          <ul>
            <li><a class="link" href="../index.html">Ana sayfa</a></li>
            <li><a class="link" href="../duyurular/">Canlı Discord Oyun Duyuruları (#oyun-duyurusu)</a></li>
            <li><a class="link" href="../rp-arsivi/">Text RP Arşivi ve Vitrini (Discord / Telegram / Facebook)</a></li>
            <li><a class="link" href="../homebrew/">Topluluk Homebrew Vitrini (Kategorili)</a></li>
            <li><a class="link" href="../bestiyer/">Dünya ve Türk Mitolojisi Bestiyeri (${bestiyerVeri.length} varlık)</a></li>
            <li><a class="link" href="../kulliyat/">RPG Külliyatı (61 yapım + 4 dal)</a></li>
            <li><a class="link" href="../kulliyat/tarihce/">RPG Tarihi Zaman Çizelgesi (1974–2025)</a></li>
            <li><a class="link" href="../kulupler/">Türkiye FRP Kulüpleri Haritası</a></li>
            <li><a class="link" href="../araclar/">65+ Ücretsiz FRP ve Text RP Aracı</a></li>
            <li><a class="link" href="../araclar/ara/">Sitede Ara (750+ kayıt)</a></li>
            <li><a class="link" href="../hakkinda/">Hakkında</a></li>
            <li><a class="link" href="../efsaneler/">Anadolu efsane haritası</a></li>
<li><a class="link" href="../misir-mitleri/">Mısır mitleri</a></li>
            <li><a class="link" href="../gizlilik/">Gizlilik ve Açık Lisanslar</a></li>
          </ul>
          <h2>15 Mitoloji Kategorisi (178 Varlık)</h2>
          <ul>
            <li><a class="link" href="../bestiyer/mitoloji/turk/">Türk Mitolojisi</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/anadolu/">Anadolu</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/mezopotamya/">Mezopotamya</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/kenan/">Kenan</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/yunan/">Yunan Mitolojisi</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/iskandinav/">İskandinav</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/slav/">Slav</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/misir/">Mısır</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/japon-yokai/">Japon / Yokai</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/kelt/">Kelt</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/pers/">Pers Mitolojisi</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/afrika/">Afrika Mitolojisi</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/maya/">Maya Mitolojisi</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/aztek/">Aztek Mitolojisi</a></li>
            <li><a class="link" href="../bestiyer/mitoloji/klasik-fantastik/">Klasik Fantastik</a></li>
          </ul>
        </div>
        <div class="span-6 start-7 prose">
          <h2>RPG Külliyatı Dalları</h2>
          <ul>
            <li><a class="link" href="../kulliyat/masaustu/">Masaüstü FRP</a></li>
            <li><a class="link" href="../kulliyat/dijital/">Bilgisayar ve Konsol RPG</a></li>
            <li><a class="link" href="../kulliyat/yazili-rp/">Text RP</a></li>
            <li><a class="link" href="../kulliyat/solo-larp/">Solo RPG ve LARP</a></li>
          </ul>
          <h2>Öne Çıkan Hızlı Araçlar</h2>
          <ul>
            <li><a class="link" href="../araclar/senaryolar/">Hazır Türkçe Macera ve Senaryo Kütüphanesi</a></li>
            <li><a class="link" href="../araclar/guvenlik/">Oyuncu Güvenlik Destesi (Anonim Oturum 0 &amp; X-Kartı)</a></li>
            <li><a class="link" href="../araclar/inisiyatif/">Savaş ve İnisiyatif Takipçisi (A4 / A5)</a></li>
            <li><a class="link" href="../araclar/han/">Han Menüsü, Oda ve Müdavim Üretici</a></li>
            <li><a class="link" href="../araclar/tuzak/">Zindan Tuzağı, Bilmece ve Kilit Üretici</a></li>
            <li><a class="link" href="../araclar/kamp/">Kamp, Nöbet Vardiyası ve Dinlenme Yöneticisi</a></li>
            <li><a class="link" href="../araclar/kritik/">Kritik Vuruş, Iskalama ve Yaban Büyü Masası</a></li>
            <li><a class="link" href="../araclar/gizem/">Soruşturma, İpucu Ağı ve Suç Mahalli Üretici</a></li>
            <li><a class="link" href="../araclar/paket/">Tek tıkla Hazır Tema Paketi</a></li>
            <li><a class="link" href="../araclar/calisma-masasi/">Tek Ekranda GM Çalışma Masası</a></li>
            <li><a class="link" href="../araclar/gm-cantasi/">İlk Oyun 4 Sayfalık A4 GM Çantası</a></li>
            <li><a class="link" href="../araclar/rp-masasi/">RP Masası (Ülke &amp; Karakter RP)</a></li>
            <li><a class="link" href="../araclar/karsilasma/">Karşılaşma Zorluğu Hesaplayıcı</a></li>
            <li><a class="link" href="../araclar/buyuler/">144 SRD Büyü Rehberi (0–9. sv)</a></li>
            <li><a class="link" href="../araclar/sozluk/">127 Terimli FRP ve Text RP Sözlüğü</a></li>
            <li><a class="link" href="../araclar/yedek/">Merkezi Veri Yedekleme (JSON)</a></li>
          </ul>
          <h2>Klavye Kısayolları</h2>
          <p class="t-small muted"><code>Ctrl+K</code> Hızlı arama · <code>g</code> sonra <code>b</code> Bestiyer · <code>g</code> sonra <code>k</code> Külliyat · <code>g</code> sonra <code>a</code> Araçlar · <code>g</code> sonra <code>h</code> Ana sayfa.</p>
        </div>
      </div>
    </div>
  </section>`;

writeFileSync('site-haritasi/index.html', kabuk({
  baslik: 'Site haritası ve tam dizin | RPG Community',
  aciklama: 'RPG Community tam dizini: 15 mitoloji kategorisinde 178 varlık, 4 RPG Külliyatı dalı, 65+ ücretsiz araç, kulüpler ve klavye kısayolları.',
  og: 'Site haritası',
  govde: siteHaritasiGovde,
  kok: '../',
}));

// 2c. duyurular/index.html (Canlı Discord #oyun-duyurusu ilan akışı)
mkdirSync('duyurular', { recursive: true });
const duyurularGovde = `  <style>
    html.acik-tema .dc{background:#fff;border-color:rgba(20,20,20,.14);color:#18181b}
    html.acik-tema .dc__bas{background:#f3f0e8;border-color:rgba(20,20,20,.1)}
    html.acik-tema .dc__mesaj{border-color:rgba(20,20,20,.08)}
    html.acik-tema .dc__govde a{color:#b91c1c}
    .dc__alt-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}
    .dc__mesaj .dc__dugme{margin-top:0;font-size:12px;padding:5px 12px;min-height:32px}
    #dy-haplar{min-height:96px;align-content:flex-start}
    #dy-liste{min-height:460px}
    @media(min-width:720px){#dy-haplar{min-height:52px}}
  </style>
  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="detay-hero" style="margin-bottom: var(--s-4);">
        <img class="detay-hero__img" src="../img/foto/duyuru-masa.jpg" alt="Masaüstü FRP zarları, canlı oyun duyuruları" width="640" height="360" loading="eager">
        <div class="detay-hero__ic">
          <p class="t-small"><a class="link" href="../index.html">Ana sayfa</a></p>
          <h1 id="h">Canlı Discord oyun duyuruları</h1>
          <p class="t-lead">Sunucudaki <code>#oyun-duyurusu</code> kanalından otomatik çekilen güncel masa ve one-shot ilanları.</p>
          <div class="btn-row" style="margin-top: var(--s-3);">
            <a class="btn btn--primary btn--discord" href="https://discord.gg/W9HGQgy" rel="noopener">Discord'a katıl ve başvur</a>
            <a class="btn btn--secondary" href="#ilan-ekle">Oyun duyurusu gönder</a>
            <a class="btn btn--secondary" href="../araclar/senaryolar/">Hazır Senaryo</a>
          </div>
        </div>
      </div>
      <div class="btn-row" id="dy-haplar" role="group" aria-label="Sistem hızlı filtresi" style="margin-bottom: var(--s-3);"></div>
      <form id="dy-form" class="form" style="margin-bottom: var(--s-4);" novalidate>
        <div class="field" hidden><label for="dy-sistem">Sistem</label>
          <select id="dy-sistem"><option value="Tümü">Tümü</option></select></div>
        <div class="field field--full"><label for="dy-ara">İlanlarda ara</label>
          <input id="dy-ara" type="search" autocomplete="off" placeholder="Örn. D&amp;D, Shadowdark, one-shot, text rp"></div>
      </form>
      <p class="t-small muted" id="dy-durum" style="margin-bottom: var(--s-3);" aria-live="polite">İlanlar yükleniyor...</p>
      <div class="dc" role="region" aria-label="Discord #oyun-duyurusu kanalı"><div class="dc__bas"><span class="dc__hash" aria-hidden="true">#</span><b>oyun-duyurusu</b><span class="dc__alt">Açık masalar ve one-shot ilanları</span></div><ul class="dc__liste" id="dy-liste" aria-live="polite"></ul></div>
    </div>
  </section>
  <section class="section" id="ilan-ekle" aria-labelledby="ilan-ekle-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 prose">
          <h2 id="ilan-ekle-h">Oyun duyurusu gönder</h2>
          <p class="t-lead">Masa açıyorsan veya oyuncu arıyorsan ilanını buradan doğrudan gönderebilir ya da Discord <code>#oyun-duyurusu</code> biçiminde kopyalayıp paylaşabilirsin.</p>
          <p class="t-small muted">Gönderilen ilanlar incelendikten sonra yayınlanır. Kişisel telefon numarası yerine Discord rumuzu, sunucu bağlantısı veya herkese açık bir iletişim yolu yaz.</p>
        </div>
        <div class="span-6 start-7">
          <form id="ilan-form" class="form" novalidate>
            <input type="text" id="il-honey" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;">
            <div class="field field--full"><label for="il-baslik">Oyun / masa başlığı</label>
              <input id="il-baslik" type="text" autocomplete="off" required placeholder="Örn. Kayıp Mühür — 1. Seviye One-Shot" aria-describedby="il-baslik-h">
              <p class="field__error" id="il-baslik-h" hidden>Kısa bir oyun veya masa başlığı yaz.</p></div>
            <div class="field"><label for="il-sistem">Oyun sistemi</label>
              <select id="il-sistem" required>
                <option value="D&amp;D 5e">D&amp;D 5e</option>
                <option value="Pathfinder 2e">Pathfinder 2e</option>
                <option value="Call of Cthulhu">Call of Cthulhu</option>
                <option value="Vampire / WoD">Vampire / WoD</option>
                <option value="Fate Condensed">Fate Condensed</option>
                <option value="Cairn / OSR">Cairn / OSR</option>
                <option value="Shadowdark">Shadowdark</option>
                <option value="Cyberpunk">Cyberpunk</option>
                <option value="Yazılı RP">Yazılı RP</option>
                <option value="Diğer">Diğer</option>
              </select></div>
            <div class="field"><label for="il-format">Format</label>
              <select id="il-format" required>
                <option value="One-Shot">One-Shot</option>
                <option value="Kampanya">Kampanya</option>
                <option value="Yazılı RP">Yazılı RP</option>
                <option value="Yüz Yüze Masa">Yüz Yüze Masa</option>
              </select></div>
            <div class="field"><label for="il-kontenjan">Oyuncu sayısı / boş yer</label>
              <input id="il-kontenjan" type="text" autocomplete="off" placeholder="Örn. 4 oyuncu (2 boş yer)"></div>
            <div class="field"><label for="il-zaman">Gün ve saat</label>
              <input id="il-zaman" type="text" autocomplete="off" placeholder="Örn. Cumartesi 20:00 (UTC+3)"></div>
            <div class="field"><label for="il-yer">Platform / şehir</label>
              <input id="il-yer" type="text" autocomplete="off" placeholder="Örn. Discord + Roll20 veya İstanbul / Kadıköy"></div>
            <div class="field"><label for="il-gm">GM adı / rumuzu</label>
              <input id="il-gm" type="text" autocomplete="off" required placeholder="Örn. @rumuz" aria-describedby="il-gm-h">
              <p class="field__error" id="il-gm-h" hidden>GM adını veya Discord rumuzunu yaz.</p></div>
            <div class="field field--full"><label for="il-iletisim">Başvuru / iletişim bağlantısı</label>
              <input id="il-iletisim" type="text" autocomplete="off" required placeholder="Discord rumuzu, davet bağlantısı veya e-posta" aria-describedby="il-iletisim-h">
              <p class="field__error" id="il-iletisim-h" hidden>Oyuncuların sana ulaşabileceği bir iletişim bilgisi yaz.</p></div>
            <div class="field field--full"><label for="il-ozet">Oyun özeti ve beklentiler</label>
              <textarea id="il-ozet" rows="4" required placeholder="Tema, seviye, güvenlik kuralları ve oyunun tonu..." aria-describedby="il-ozet-h"></textarea>
              <p class="field__error" id="il-ozet-h" hidden>En az birkaç cümlelik oyun özeti yaz.</p></div>
            <div class="field field--full"><label for="il-yeni"><input type="checkbox" id="il-yeni" checked> Yeni başlayanlara açık</label></div>
            <div class="btn-row">
              <button class="btn btn--primary" type="submit" id="il-gonder-btn">Oyun duyurusunu gönder</button>
              <button class="btn btn--secondary" type="button" id="il-kopyala">Discord için kopyala</button>
            </div>
            <p class="form__status" role="status" id="il-durum" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </div>
  </section>`;
const duyurularScript = `<script type="module">
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const katla = (s) => String(s ?? '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı:'i', İ:'i', ş:'s', Ş:'s', ğ:'g', Ğ:'g', ü:'u', Ü:'u', ö:'o', Ö:'o', ç:'c', Ç:'c' }[c])).toLowerCase().trim();
const fmt = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeStyle: 'short' });
let mesajlar = [];
let guncelleme = '';

function ciz() {
  const sis = $('dy-sistem').value;
  const q = katla($('dy-ara').value);
  const sonuc = mesajlar.filter((m) => {
    if (sis !== 'Tümü' && (m.sistem || 'Genel FRP') !== sis) return false;
    if (!q) return true;
    return katla([m.baslik, m.ozet, m.sistem, m.format, m.yazar].join(' ')).includes(q);
  });
  $('dy-durum').textContent = sonuc.length + ' ilan gösteriliyor.' + (guncelleme ? ' Son senkronizasyon: ' + guncelleme : '');
  $('dy-liste').innerHTML = sonuc.length
    ? sonuc.map((m) => {
        let t = '';
        try { t = fmt.format(new Date(m.tarih)); } catch {}
        const url = /^https:\\/\\/discord\\.(com|gg)\\//.test(m.url || '') ? m.url : 'https://discord.gg/W9HGQgy';
        const rozet = [m.sistem, m.format].filter(Boolean).join(' · ');
        const ad = String(m.yazar || 'Üye');
        return '<li class="dc__mesaj"><span class="dc__avatar" aria-hidden="true">' + esc(ad.trim().charAt(0).toUpperCase() || '?') + '</span><div class="dc__govde"><p class="dc__ust"><b>' + esc(ad) + '</b><time>' + esc(t) + '</time></p><p><a href="' + esc(url) + '" rel="noopener"><b>' + esc(m.baslik) + '</b></a></p><p>' + esc(m.ozet) + '</p><div class="dc__alt-bar">' + (rozet ? '<span class="dc__etiket">' + esc(rozet) + '</span>' : '<span></span>') + '<a class="dc__dugme" href="' + esc(url) + '" rel="noopener">Discord\\'da Başvur</a></div></div></li>';
      }).join('')
    : '<li class="dc__mesaj"><span class="dc__avatar" aria-hidden="true">R</span><div class="dc__govde"><p class="dc__ust"><b>RPG Community</b><span class="dc__bot">SUNUCU</span></p><p>Eşleşen ilan yok. Filtreyi temizle ya da Discord sunucusuna göz at.</p><a class="dc__dugme" href="https://discord.gg/W9HGQgy" rel="noopener">Kanalı Discord üzerinde aç</a></div></li>';
}

fetch('../data/duyurular.json').then((r) => r.ok ? r.json() : null).then((d) => {
  mesajlar = Array.isArray(d?.mesajlar) ? d.mesajlar : [];
  if (d?.guncelleme) { try { guncelleme = fmt.format(new Date(d.guncelleme)); } catch {} }
  const sistemler = ['Tümü', ...new Set(mesajlar.map((m) => m.sistem || 'Genel FRP'))];
  $('dy-sistem').innerHTML = sistemler.map((s) => '<option value="' + esc(s) + '">' + esc(s) + '</option>').join('');
  if ($('dy-haplar')) {
    const say = (s) => s === 'Tümü' ? mesajlar.length : mesajlar.filter((m) => (m.sistem || 'Genel FRP') === s).length;
    $('dy-haplar').innerHTML = sistemler.map((s, i) => '<button type="button" class="btn ' + (i === 0 ? 'btn--primary' : 'btn--secondary') + '" data-dy-sis="' + esc(s) + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + esc(s) + ' (' + say(s) + ')</button>').join('');
  }
  ciz();
}).catch(() => { $('dy-durum').textContent = 'İlanlar şu an okunamadı; doğrudan Discord sunucumuza göz atabilirsin.'; });

function dyHapGuncelle() {
  const v = $('dy-sistem').value;
  for (const b of document.querySelectorAll('#dy-haplar button[data-dy-sis]')) {
    const sec = b.dataset.dySis === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
$('dy-haplar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-dy-sis]');
  if (!b) return;
  $('dy-sistem').value = b.dataset.dySis;
  dyHapGuncelle();
  ciz();
});
$('dy-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
$('dy-sistem').addEventListener('change', () => { dyHapGuncelle(); ciz(); });
$('dy-ara').addEventListener('input', ciz);

const EPOSTA_ILAN = 'rpgcommunitytr@gmail.com';
function ilanOku() {
  return {
    baslik: ($('il-baslik')?.value || '').trim(),
    sistem: ($('il-sistem')?.value || '').trim(),
    format: ($('il-format')?.value || '').trim(),
    kontenjan: ($('il-kontenjan')?.value || '').trim(),
    zaman: ($('il-zaman')?.value || '').trim(),
    yer: ($('il-yer')?.value || '').trim(),
    gm: ($('il-gm')?.value || '').trim(),
    iletisim: ($('il-iletisim')?.value || '').trim(),
    ozet: ($('il-ozet')?.value || '').trim(),
    yeni: !!$('il-yeni')?.checked,
  };
}
function ilanDiscordMetni(v) {
  return [
    '**[' + v.sistem + ' · ' + v.format + '] ' + (v.baslik || 'Yeni Oyun İlanı') + '**',
    v.gm ? '**GM:** ' + v.gm : '',
    v.kontenjan ? '**Kontenjan:** ' + v.kontenjan : '',
    v.zaman ? '**Gün / Saat:** ' + v.zaman : '',
    v.yer ? '**Platform / Yer:** ' + v.yer : '',
    '**Yeni başlayanlara açık:** ' + (v.yeni ? 'Evet' : 'Hayır'),
    v.iletisim ? '**Başvuru / İletişim:** ' + v.iletisim : '',
    v.ozet ? '\\n' + v.ozet : '',
  ].filter(Boolean).join('\\n');
}
function ilanDogrula() {
  const kurallar = [
    ['il-baslik', 'il-baslik-h', 3],
    ['il-gm', 'il-gm-h', 2],
    ['il-iletisim', 'il-iletisim-h', 3],
    ['il-ozet', 'il-ozet-h', 10],
  ];
  let ilk = null;
  for (const [id, hid, min] of kurallar) {
    const el = $(id), h = $(hid);
    const hata = (el?.value || '').trim().length < min;
    if (h) h.hidden = !hata;
    if (el) {
      if (hata) { el.setAttribute('aria-invalid', 'true'); if (!ilk) ilk = el; }
      else el.removeAttribute('aria-invalid');
    }
  }
  return ilk;
}
$('ilan-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  if ($('il-honey')?.value) return;
  const ilk = ilanDogrula();
  if (ilk) { ilk.focus(); $('il-durum').textContent = 'Zorunlu alanları doldurup tekrar dene.'; return; }
  const v = ilanOku();
  const btn = $('il-gonder-btn');
  btn.disabled = true;
  btn.textContent = 'Gönderiliyor...';
  $('il-durum').textContent = '';
  try {
    const res = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(EPOSTA_ILAN), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: '[RPG Community · Oyun Duyurusu] ' + v.baslik + ' (' + v.sistem + ')',
        _template: 'table',
        _captcha: 'false',
        Baslik: v.baslik,
        Sistem: v.sistem,
        Format: v.format,
        Kontenjan: v.kontenjan || '-',
        Zaman: v.zaman || '-',
        Platform: v.yer || '-',
        GM: v.gm,
        Iletisim: v.iletisim,
        YeniBaslayan: v.yeni ? 'Evet' : 'Hayır',
        Ozet: v.ozet,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === 'false') throw new Error(data.message || 'Sunucu yanıt vermedi.');
    $('ilan-form').reset();
    if ($('il-yeni')) $('il-yeni').checked = true;
    $('il-durum').textContent = '✓ Oyun duyurun iletildi! İncelendikten sonra paylaşılacak.';
  } catch (err) {
    const konu = 'Oyun duyurusu: ' + v.baslik + ' (' + v.sistem + ')';
    const govde = ilanDiscordMetni(v).replace(/\\*\\*/g, '');
    $('il-durum').innerHTML = 'Doğrudan gönderilemedi (' + esc(err.message || 'bağlantı hatası') + '). <a class="link" href="mailto:' + EPOSTA_ILAN + '?subject=' + encodeURIComponent(konu) + '&body=' + encodeURIComponent(govde) + '">E-posta taslağıyla gönder</a> ya da "Discord için kopyala" düğmesini kullan.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Oyun duyurusunu gönder';
  }
});
$('il-kopyala')?.addEventListener('click', async () => {
  const v = ilanOku();
  if (!v.baslik && !v.ozet) { $('il-durum').textContent = 'Önce en azından başlık ve özet alanlarını doldur.'; return; }
  try {
    await navigator.clipboard.writeText(ilanDiscordMetni(v));
    $('il-durum').textContent = '✓ Duyuru Discord #oyun-duyurusu biçiminde panoya kopyalandı.';
  } catch {
    $('il-durum').textContent = 'Pano izni yok; formu doğrudan gönderebilirsin.';
  }
});
</script>\n`;

const dyHtml = kabuk({
  baslik: 'Canlı Discord oyun duyuruları (#oyun-duyurusu) | RPG Community',
  aciklama: 'RPG Community Discord sunucusundaki #oyun-duyurusu kanalından güncel masaüstü FRP, one-shot ve Text RP ilanları.',
  og: 'Canlı Discord Oyun Duyuruları',
  govde: duyurularGovde,
  kok: '../',
}).replace('<script type="module" src="../assets/system.js">', `${duyurularScript}<script type="module" src="../assets/system.js">`);
writeFileSync('duyurular/index.html', dyHtml);

// 2e. efsaneler/index.html (Anadolu efsane haritası: her kayıt kaynaklı)
{
  mkdirSync('efsaneler', { recursive: true });
  const E = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const harita = JSON.parse(readFileSync('data/turkiye-iller.json', 'utf8'));
  const veri = JSON.parse(readFileSync('data/efsaneler.json', 'utf8')).efsaneler;
  const fotolar = new Map(JSON.parse(readFileSync('data/foto-atiflar.json', 'utf8')).map((f) => [f.dosya.replace(/^img\/foto\/|\.jpg$/g, ''), f]));
  const fotoHtml = (e) => { const f = e.foto && fotolar.get(e.foto); return f ? `<figure class="efsane__foto"><img src="../${E(f.dosya.replace(/\.jpg$/, '-k.jpg'))}" alt="${E(e.yer)}" width="640" height="480" loading="lazy"><figcaption class="t-small muted">Fotoğraf: ${E(f.yazar)}, <a class="link" href="${E(f.kaynak)}" rel="noopener">${E(f.lisans)}</a></figcaption></figure>` : ''; };
  const ilAd = new Map(harita.iller.map((i) => [i.plaka, i.ad]));
  const kulupSay = new Map();
  for (const kl of JSON.parse(readFileSync('data/kulupler.json', 'utf8'))) kulupSay.set(kl.il, (kulupSay.get(kl.il) ?? 0) + 1);
  const ilSlug = (s) => s.toLocaleLowerCase('tr').replace(/[ıİ]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const kulupBag = (p) => kulupSay.get(p) ? `<p class="t-small"><a class="link" href="../kulupler/${ilSlug(ilAd.get(p))}/">Bu ilde ${kulupSay.get(p)} FRP kulübü var</a></p>` : '';
  const gruplu = new Map();
  for (const e of veri) {
    if (!ilAd.has(e.il)) throw new Error('Geçersiz il plakası: ' + e.id);
    if (!/^https:\/\/(www\.)?kulturportali\.gov\.tr\//.test(e.kaynak) && !/^https:\/\/tr\.wikipedia\.org\//.test(e.kaynak)) throw new Error('Kaynak herkese açık ve güvenilir olmalı: ' + e.id);
    gruplu.set(e.il, [...(gruplu.get(e.il) ?? []), e]);
  }
  const kart = (e) => `<article class="efsane" id="e-${E(e.id)}">${fotoHtml(e)}${e.saygi ? '<p class="efsane__saygi">İnanç geleneğine ait bir anlatı. Oyunda ya da masada kullanırken inanç sahiplerine saygılı ol.</p>' : ''}<h3>${E(e.baslik)}</h3><p class="t-small muted">${E(ilAd.get(e.il))}, ${E(e.yer)}</p><p>${E(e.ozet)}</p>${e.not ? `<p class="t-small muted"><b>Not.</b> ${E(e.not)}</p>` : ''}${e.bestiyer ? `<p><a class="link" href="../bestiyer/${E(e.bestiyer)}/">Bestiyerde bu varlık: istatistik ve macera kancaları</a></p>` : ''}<details class="efsane__kullan"><summary>Masada nasıl kullanırsın?</summary><ul><li><b>Mekân olarak.</b> ${E(e.yer)} oyunda bir durak olsun: grup oraya neden uğramak zorunda?</li><li><b>Söylenti olarak.</b> Köylüler ${E(e.baslik)} anlatısını üç ayrı şekilde anlatsın; masa hangisine inanacağına kendisi karar versin.</li><li><b>Bedel olarak.</b> Efsanenin gerçek olduğunu varsay ve grubun oradan geçerken ödeyeceği küçük bir bedel belirle.</li></ul><p class="t-small muted">Bunlar yalnızca masa önerisi. Efsanenin kendisini kaynaktan oku, kaynakta olmayan ayrıntıyı gerçekmiş gibi anlatma.</p></details><p class="t-small muted">Kaynak: <a class="link" href="${E(e.kaynak)}" rel="noopener">${E(e.kaynakAd)}</a>. Metin özetlenip yeniden yazılmıştır.</p><p><button type="button" class="btn btn--secondary" data-canta="${E(JSON.stringify({ tur: 'Efsane', id: e.id, ad: e.baslik, url: `efsaneler/#e-${e.id}`, yer: `${ilAd.get(e.il)}, ${e.yer}`, ozet: e.ozet, kaynak: e.kaynak, kaynakAd: e.kaynakAd }))}">Çantaya ekle</button></p></article>`;
  const iller = [...gruplu.keys()].sort((a, b) => ilAd.get(a).localeCompare(ilAd.get(b), 'tr'));
  const yollar = harita.iller.map((i) => gruplu.has(i.plaka) ? `<a href="#il-${i.plaka}" aria-label="${E(i.ad)}: ${gruplu.get(i.plaka).length} efsane"><path class="var" d="${i.d}"><title>${E(i.ad)}: ${gruplu.get(i.plaka).length} efsane</title></path></a>` : `<path d="${i.d}"/>`).join('');
  const govde = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 prose">
          <nav class="btn-row" aria-label="Türkiye haritaları" style="margin-bottom: var(--s-3);">
            <a class="btn btn--secondary" href="../kulupler/">FRP Kulüpleri Haritası</a>
            <a class="btn btn--primary" href="#liste" aria-current="page">Anadolu Efsane Haritası</a>
            <a class="btn btn--secondary" href="yol/">Anadolu Yolu (Rota)</a>
          </nav>
          <h1 id="h">Anadolu efsane haritası</h1>
          <p class="t-lead">Her ilin kendi anlatıları var. Bu haritada yalnızca herkese açık bir kaynağı olan efsaneler yer alıyor: ${veri.length} efsane, ${iller.length} ilde. Metinleri özetledik, kaynağını her kartta verdik.</p>
          <p>Burada hikâyeye oyun kancası ya da istatistik uydurmuyoruz. Efsaneyi olduğu gibi, kaynaklar ayrışıyorsa ayrışmasıyla gösteriyoruz. Masana taşıyacaksan kendi yorumunu sen katarsın. Bir inanç geleneğine ait anlatıların üstünde bunu belirten bir saygı notu var.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="#liste">Efsanelere git</a>
            <a class="btn btn--secondary" href="yol/">Efsanelerle rota çiz</a>
            <a class="btn btn--secondary" href="#gonder">İlinden bir efsane öner</a>
          </div>
        </div>
        <div class="span-6 start-7"><svg class="tr-harita" viewBox="${harita.viewBox}" role="group" aria-label="Efsanesi olan iller vurgulu Türkiye haritası">${yollar}</svg></div>
      </div>
    </div>
  </section>
  <section class="section" id="liste" aria-labelledby="liste-h">
    <div class="wrap">
      <div class="section-head"><h2 id="liste-h">İl il efsaneler. <span class="muted">Haritadan ya da listeden bir il aç.</span></h2></div>
      <details class="rehber-detay" style="margin-bottom: var(--s-4);"><summary>FRP masasında efsane nasıl kullanılır? (5 kısa ipucu)</summary><div class="rehber-detay__ic prose"><ol><li>Kaynaktaki özeti oku, sonra kendi sözlerinle masaya anlat. Ayrıntı uydurma.</li><li>Efsaneyi <b>mekân</b> (grubun uğraması gereken yer), <b>söylenti</b> (köylülerin farklı anlatımları) ya da <b>bedel</b> (geçmek için ödenen küçük bir şey) olarak kullan.</li><li>İnanç geleneğine ait anlatılarda (kartta uyarısı olanlar) inanç sahiplerine saygılı kal.</li><li>Birden fazla il bir kampanyada birleşsin istersen <a class="link" href="yol/">Anadolu Yolu</a> iki il arasındaki efsanelerden masa soruları olan bir rota çıkarır.</li><li>Bir efsanenin varlık gibi oynanabilen hâli varsa kartta <b>Bestiyer</b> bağlantısı var: istatistiği orada.</li></ol></div></details>
      <div class="efsane-duzen">
        <div class="rehber-akordeon">${iller.map((p, idx) => `<details class="rehber-detay il-blok" id="il-${p}"${idx === 0 ? ' open' : ''}><summary><span>${E(ilAd.get(p))} <span class="muted">(${gruplu.get(p).length} efsane)</span></span></summary><div class="rehber-detay__ic">${kulupBag(p)}${gruplu.get(p).map(kart).join('')}</div></details>`).join('')}</div>
        <aside class="efsane-yan" aria-hidden="true"><svg class="tr-harita" id="efsane-yan-harita" viewBox="${harita.viewBox}">${harita.iller.map((i) => `<path data-p="${i.plaka}" class="${gruplu.has(i.plaka) ? 'var' : ''}" d="${i.d}"/>`).join('')}</svg></aside>
      </div>
    </div>
  </section>
  <section class="section" id="gonder" aria-labelledby="gonder-h">
    <div class="wrap">
      <details class="rehber-detay"><summary>İlinden bir efsane mi var? Haritaya öner</summary><div class="rehber-detay__ic prose"><p>Bildiğin bir yerel efsaneyi, herkese açık bir kaynağıyla birlikte öner: kültür portalı, müze ya da belediye sayfası, yayımlanmış bir derleme. Gerekenler: il, yer, kısa özet ve kaynak bağlantısı.</p><p><a class="btn btn--primary" href="mailto:rpgcommunitytr@gmail.com?subject=Efsane%20%C3%B6nerisi&body=%C4%B0l%3A%0AYer%3A%0AEfsane%20(k%C4%B1saca)%3A%0AKaynak%20ba%C4%9Flant%C4%B1s%C4%B1%3A">E-postayla öner</a></p></div></details>
    </div>
  </section>`;
  const efsaneBetik = `<script type="module">
const yollar = new Map([...document.querySelectorAll('#efsane-yan-harita path')].map((p) => [p.dataset.p, p]));
const gozlem = new IntersectionObserver((kayitlar) => {
  for (const k of kayitlar) if (k.isIntersecting) {
    yollar.forEach((p) => p.classList.remove('secili'));
    yollar.get(k.target.id.replace('il-', ''))?.classList.add('secili');
  }
}, { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('.il-blok').forEach((b) => gozlem.observe(b));
function acHedef() {
  const id = location.hash.slice(1);
  if (!id) return;
  const el = document.getElementById(id);
  const det = el?.closest('details.il-blok') || (el?.matches('details.il-blok') ? el : null);
  if (det) { det.open = true; setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); }
}
window.addEventListener('hashchange', acHedef);
document.querySelectorAll('.tr-harita a[href^="#il-"]').forEach((a) => a.addEventListener('click', () => {
  const det = document.getElementById(a.getAttribute('href').slice(1));
  if (det) det.open = true;
}));
acHedef();
</script>\n`;
  writeFileSync('efsaneler/index.html', kabuk({
    baslik: 'Anadolu efsane haritası: il il kaynaklı efsaneler | RPG Community',
    aciklama: 'Türkiye haritasında il il Anadolu efsaneleri: Şahmeran, Kızkalesi, Akdamar, Ferhat ile Şirin ve daha fazlası. Her kayıt herkese açık bir kaynakla.',
    og: 'Anadolu efsane haritası',
    govde,
    kok: '../',
  }).replace('<script type="module" src="../assets/system.js">', `${efsaneBetik}<script type="module" src="../assets/tools/canta.js"></script>\n<script type="module" src="../assets/system.js">`));
}

// 2f. efsaneler/yol/index.html (Anadolu Yolu: efsane rotası üretici; gövde ve betik tools/sayfa/ altında)
{
  mkdirSync('efsaneler/yol', { recursive: true });
  const govde = readFileSync('tools/sayfa/anadolu-yolu.html', 'utf8').trimEnd();
  const betik = `<script type="module">\n${readFileSync('tools/sayfa/anadolu-yolu.js', 'utf8')}</script>\n`;
  writeFileSync('efsaneler/yol/index.html', kabuk({
    baslik: 'Anadolu Yolu: efsanelerle kampanya rotası | RPG Community',
    aciklama: 'İki il seç, aradaki yolda efsanesi olan durakları rota olarak çıkar: her durak kaynaklı bir efsane ve bir masa sorusu. GM\'ler için kampanya iskeleti.',
    og: 'Anadolu Yolu: efsane rotası',
    govde,
    kok: '../../',
  }).replace('<script type="module" src="../../assets/system.js">', `${betik}<script type="module" src="../../assets/system.js">`));
}

// 2d. rp-arsivi/index.html (Discord / Telegram / Facebook Text RP Arşivi ve Vitrini)
mkdirSync('rp-arsivi', { recursive: true });
const rpArsivGovde = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="detay-hero" style="margin-bottom: var(--s-4);">
        <img class="detay-hero__img" src="../img/foto/rp-arsiv.jpg" alt="Tarihi kütüphane, Text RP Arşivi" width="640" height="360" loading="eager">
        <div class="detay-hero__ic">
          <p class="t-small"><a class="link" href="../index.html">Ana sayfa</a> · <a class="link" href="../araclar/rp-masasi/">RP Masası</a></p>
          <h1 id="h">Text RP Arşivi ve Vitrini</h1>
          <p class="t-lead">Discord, Telegram ve Facebook'ta oynanmış veya süren Türkçe Text RP evrenleri.</p>
          <div class="btn-row" style="margin-top: var(--s-3);">
            <a class="btn btn--primary" href="https://github.com/naretzeg-commits/RPG-Community/issues/new?template=rp-arsiv-ekle.yml" rel="noopener">Oynanmış RP'ni Ekle</a>
            <a class="btn btn--secondary" href="../araclar/rp-masasi/">RP Masası</a>
            <a class="btn btn--secondary" href="../araclar/evren/">Evren Kitapçığı</a>
          </div>
        </div>
      </div>
      <div class="btn-row" id="rpa-haplar" role="group" aria-label="Platform filtresi" style="margin-bottom: var(--s-3);">
        <button type="button" class="btn btn--primary" data-rpa-plat="Tümü" aria-pressed="true">Tümü</button>
        <button type="button" class="btn btn--secondary" data-rpa-plat="Discord" aria-pressed="false">Discord</button>
        <button type="button" class="btn btn--secondary" data-rpa-plat="Telegram" aria-pressed="false">Telegram</button>
        <button type="button" class="btn btn--secondary" data-rpa-plat="Facebook" aria-pressed="false">Facebook</button>
      </div>
      <form id="rpa-form" class="form" style="margin-bottom: var(--s-4);" novalidate>
        <div class="field" hidden><label for="rpa-plat">Platform</label>
          <select id="rpa-plat"><option value="Tümü">Tümü</option><option value="Discord">Discord</option><option value="Telegram">Telegram</option><option value="Facebook">Facebook</option></select></div>
        <div class="field"><label for="rpa-ara">Arşivde ara</label>
          <input id="rpa-ara" type="search" autocomplete="off" placeholder="Örn. Osmanlı, Forgotten Realms, Discord"></div>
        <div class="field"><label for="rpa-tur">RP Türü</label>
          <select id="rpa-tur"><option value="Tümü">Tümü</option><option value="Ülke RP">Ülke RP</option><option value="Edebi Karakter RP">Edebi Karakter RP</option><option value="Sandbox &amp; Evren RP">Sandbox &amp; Evren RP</option></select></div>
      </form>
      <p class="t-small muted" id="rpa-durum" style="margin-bottom: var(--s-3);" aria-live="polite"></p>
      <ul class="varlik-grid" id="rpa-liste" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr));" aria-live="polite"></ul>
    </div>
  </section>`;
const rpArsivScript = `<script type="module">
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const katla = (s) => String(s ?? '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı:'i', İ:'i', ş:'s', Ş:'s', ğ:'g', Ğ:'g', ü:'u', Ü:'u', ö:'o', Ö:'o', ç:'c', Ç:'c' }[c])).toLowerCase().trim();
let liste = [];

function ciz() {
  const plat = $('rpa-plat').value;
  const tur = $('rpa-tur').value;
  const q = katla($('rpa-ara').value);
  const sonuc = liste.filter((x) => {
    if (plat !== 'Tümü' && x.platform !== plat) return false;
    if (tur !== 'Tümü' && x.tur !== tur) return false;
    if (q && !katla([x.ad, x.ozet, x.platform, x.tur, x.yonetici, x.donem].join(' ')).includes(q)) return false;
    return true;
  });
  $('rpa-durum').textContent = sonuc.length + ' arşiv kaydı gösteriliyor.';
  const ekleKart = '<li><a class="varlik-kart" style="border-style:dashed;opacity:.88;" href="https://github.com/naretzeg-commits/RPG-Community/issues/new?template=rp-arsiv-ekle.yml" rel="noopener"><span class="varlik-kart__ust"><b>+ Kendi Text RP’ni Arşive Ekle</b><span class="varlik-kart__rozet">Açık Çağrı</span></span><span class="t-small muted">Discord · Telegram · Facebook</span><span class="t-small" style="opacity:.85;">Süren ya da tamamlanmış Türkçe Text RP evrenini topluluk arşivine ekle, yeni oyuncular seni bulsun.</span></a></li>';
  $('rpa-liste').innerHTML = (sonuc.length
    ? sonuc.map((x) => {
        const tag = x.url && /^https?:\\/\\//.test(x.url)
          ? '<a class="varlik-kart" href="' + esc(x.url) + '" rel="noopener">'
          : '<div class="varlik-kart">';
        const end = x.url && /^https?:\\/\\//.test(x.url) ? '</a>' : '</div>';
        const aktif = x.durum === 'Aktif';
        return '<li>' + tag + '<span class="varlik-kart__ust"><b>' + esc(x.ad) + '</b><span class="varlik-kart__rozet" style="' + (aktif ? 'background:rgba(34,197,94,.2);color:#86efac;' : '') + '">' + esc(x.durum || 'Arşiv') + '</span></span><span class="t-small muted">' + esc(x.platform) + ' · ' + esc(x.tur) + ' · ' + esc(x.donem) + (x.yonetici ? ' · GM: ' + esc(x.yonetici) : '') + '</span><span class="t-small" style="opacity:.88;">' + esc(x.ozet) + '</span>' + end + '</li>';
      }).join('')
    : '<li><div class="varlik-kart"><b>Bu filtrede henüz kayıt yok</b><span class="t-small muted">Farklı bir platform seç ya da kendi RP kaydını ekle.</span></div></li>') + (sonuc.length < 3 ? ekleKart : '');
}

fetch('../data/rp-arsivi.json').then((r) => r.ok ? r.json() : []).then((d) => { liste = Array.isArray(d) ? d : []; ciz(); }).catch(() => ciz());
function rpaHapGuncelle() {
  const v = $('rpa-plat').value;
  for (const b of document.querySelectorAll('#rpa-haplar button[data-rpa-plat]')) {
    const sec = b.dataset.rpaPlat === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
$('rpa-haplar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-rpa-plat]');
  if (!b) return;
  $('rpa-plat').value = b.dataset.rpaPlat;
  rpaHapGuncelle();
  ciz();
});
$('rpa-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
$('rpa-plat').addEventListener('change', () => { rpaHapGuncelle(); ciz(); });
$('rpa-tur').addEventListener('change', ciz);
$('rpa-ara').addEventListener('input', ciz);
</script>\n`;

const rpaHtml = kabuk({
  baslik: 'Text RP Arşivi ve Vitrini (Discord, Telegram, Facebook) | RPG Community',
  aciklama: 'Discord, Telegram ve Facebook üzerinde oynanmış ve devam eden Türkçe Text RP evrenlerinin sergilenme arşivi.',
  og: 'Text RP Arşivi ve Vitrini',
  govde: rpArsivGovde,
  kok: '../',
}).replace('<script type="module" src="../assets/system.js">', `${rpArsivScript}<script type="module" src="../assets/system.js">`);
writeFileSync('rp-arsivi/index.html', rpaHtml);


// 2h. profil/index.html (Tam Sayfa RPG Oyuncu Profili & Bulut Paneli)
mkdirSync('profil', { recursive: true });
const profilGovde = `  <style>
    .pr-hero { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px; padding: 24px; border-radius: 18px; border: 1px solid rgba(228,0,43,.35); background: linear-gradient(135deg, rgba(228,0,43,.14), color-mix(in srgb, var(--p-surface, #1a1a1a) 92%, transparent)); margin-bottom: var(--s-5); }
    .pr-kimlik { display: flex; align-items: center; gap: 16px; flex: 1 1 280px; }
    .pr-avatar { width: 72px; height: 72px; border-radius: 999px; border: 2px solid var(--p-accent, #e4002b); object-fit: cover; display: grid; place-items: center; background: rgba(255,255,255,.06); font-size: 28px; font-weight: 800; flex: 0 0 auto; }
    .pr-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: var(--s-5); }
    @media (max-width: 820px) { .pr-grid { grid-template-columns: 1fr; } }
    .pr-kart { padding: 18px 20px; border-radius: 14px; border: 1px solid var(--line, rgba(255,255,255,.12)); background: color-mix(in srgb, var(--p-surface, #1a1a1a) 90%, transparent); display: flex; flex-direction: column; gap: 10px; }
    .pr-kart h2 { margin: 0; font-size: 17px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .pr-chipler { display: flex; flex-wrap: wrap; gap: 6px; }
    .pr-chip { padding: 4px 10px; border-radius: 999px; font-size: 12.5px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.04); text-decoration: none; color: inherit; }
    .pr-chip:hover { border-color: var(--p-accent, #e4002b); }
  </style>
  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <div class="pr-hero" id="pr-hero">
        <div class="pr-kimlik">
          <div class="pr-avatar" id="pr-avatar" aria-hidden="true">R</div>
          <div style="flex:1;min-width:0;">
            <p class="t-small" style="margin:0;color:var(--p-accent,#e4002b);font-weight:700;" id="pr-seviye-ust">SEVİYE 1 · HAN YOLCUSU</p>
            <h1 id="h" style="margin:2px 0 4px;font-size:clamp(24px,3vw,34px);">Oyuncu Profilim</h1>
            <p class="t-small muted" id="pr-alt" style="margin:0;">Yerel tarayıcı profili · İsteğe bağlı Discord/Google girişiyle buluta eşitle.</p>
            <div class="bh-xp-bar" style="max-width:360px;margin-top:8px;"><div class="bh-xp-dolgu" id="pr-xp-dolgu" style="width:0%;"></div></div>
          </div>
        </div>
        <div class="btn-row" id="pr-hero-aksiyon">
          <button type="button" class="btn btn--primary" id="pr-giris-btn">Discord / Google ile Bağla</button>
          <button type="button" class="btn btn--secondary" id="pr-png-btn">Oyuncu Kartı PNG</button>
          <button type="button" class="btn btn--secondary" id="pr-discord-kopya">Discord'a Kopyala</button>
        </div>
      </div>
      <p class="form__status" role="status" id="pr-durum"></p>
      <div class="bh-statlar" id="pr-statlar" style="grid-template-columns:repeat(auto-fit,minmax(135px,1fr));"></div>
      <div class="pr-kart" style="margin-top:var(--s-4);">
        <h2>Discord Sunucu Kimliği &amp; Roller <a class="link t-small" href="https://arcane.bot/leaderboard/758990269684121631" target="_blank" rel="noopener">Arcane XP Sıralaması →</a></h2>
        <div id="pr-discord-kutu"><p class="t-small muted" style="margin:0;">Discord ile giriş yaptığında sunucu üyeliğin, takma adın, katılım tarihin ve özel sunucu rollerin otomatik eşitlenir.</p></div>
      </div>
      <div class="pr-kart" style="margin-top:var(--s-4);">
        <h2>Kazanılan Rozetler <span class="t-small muted" id="pr-rozet-say"></span></h2>
        <div class="bh-rozetler" id="pr-rozetler"></div>
      </div>
      <div class="pr-grid">
        <div class="pr-kart">
          <h2>Kayıtlı Karakterlerim <a class="link t-small" href="../araclar/karakter/">Karakter kur →</a></h2>
          <div class="pr-chipler" id="pr-karakterler"></div>
        </div>
        <div class="pr-kart">
          <h2>Büyü Kitabım <a class="link t-small" href="../araclar/buyuler/">144 Büyü →</a></h2>
          <div class="pr-chipler" id="pr-buyuler"></div>
        </div>
        <div class="pr-kart">
          <h2>Masa Çantam &amp; Bestiyer Destem <a class="link t-small" href="../araclar/canta/">Çantayı aç →</a></h2>
          <div class="pr-chipler" id="pr-canta"></div>
        </div>
        <div class="pr-kart">
          <h2>Oyuncu Kimliği &amp; Bulut Ayarları</h2>
          <form class="bh-form" id="pr-ayar-form">
            <label>Masa Rolün<select id="pr-rol"></select></label>
            <label>Favori Sistemin<select id="pr-sistem"></select></label>
            <label class="tam">Kısa Motto / Masa Notu<input id="pr-not" type="text" maxlength="120" placeholder="Örn. Cuma akşamları D&amp;D 5e one-shot oynatıyorum"></label>
          </form>
          <div class="btn-row" style="margin-top:6px;">
            <button type="button" class="btn btn--primary" id="pr-kaydet">Kaydet &amp; Eşitle</button>
            <button type="button" class="btn btn--secondary" id="pr-indir" hidden>Buluttan İndir</button>
            <button type="button" class="btn btn--secondary" id="pr-sil" hidden>Bulut Verimi Sil</button>
          </div>
        </div>
        <div class="pr-kart" style="grid-column:1 / -1;">
          <h2>Hesapsız Build &amp; Yedek Kodu <span class="t-small muted">Hesap açmadan taşı / paylaş</span></h2>
          <p class="t-small muted" style="margin:0;">Tarayıcı önbelleğin silinse bile karakterlerini, Masa Çantam'ı, Büyü Kitabı'nı ve Bestiyer desteni tek bir <code>RPGC1-...</code> koduyla geri getirebilir ya da arkadaşına paylaşabilirsin.</p>
          <div class="btn-row">
            <button type="button" class="btn btn--primary" id="pr-kod-uret">Build Kodu Üret &amp; Kopyala</button>
            <button type="button" class="btn btn--secondary" id="pr-kod-link">Paylaşım Linki Kopyala</button>
            <button type="button" class="btn btn--secondary" id="pr-kod-yukle">Yapıştırılan Kodu Yükle</button>
          </div>
          <label class="t-small muted" for="pr-kod-alan">Build / Yedek Kodu</label>
          <textarea id="pr-kod-alan" rows="2" placeholder="RPGC1-... kodunu buraya yapıştır veya yukarıdan üret" style="width:100%;font-family:var(--font-mono,monospace);font-size:12px;padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.3);color:var(--p-ink,#f1efec);"></textarea>
        </div>
      </div>
    </div>
  </section>`;
const profilScript = `<script type="module" src="../assets/tools/profil-sayfa.js"></script>\n`;
const profilHtml = kabuk({
  baslik: 'RPG Oyuncu Profilim: Karakterler, Rozetler ve Bulut Eşitleme | RPG Community',
  aciklama: 'Kayıtlı D&D karakterlerin, Büyü Kitabın, Masa Çantam, RPG seviyen, rozetlerin ve isteğe bağlı Discord/Google bulut senkronizasyonu.',
  og: 'RPG Oyuncu Profilim',
  govde: profilGovde,
  kok: '../',
}).replace('<script type="module" src="../assets/system.js">', `${profilScript}<script type="module" src="../assets/system.js">`);
writeFileSync('profil/index.html', profilHtml);

// 2g. homebrew/index.html (Kategorili Topluluk Homebrew Vitrini)
mkdirSync('homebrew', { recursive: true });
const hbGovde = `  <section class="section page-top" aria-labelledby="h">
    <div class="wrap">
      <figure class="detay-foto" style="margin:0 0 var(--s-4);"><img src="../img/sahne/kayip-muhur.jpg" alt="Topluluk Homebrew Vitrini illüstrasyonu" width="960" height="200" loading="eager"><figcaption class="t-small muted">Art by <a class="link" href="https://www.deviantart.com/linuxwelcomehome/art/Castle-of-Shadows-%7C-Dark-Fantasy-Wallpaper-1353126511" target="_blank" rel="noopener">Linuxwelcomehome</a></figcaption></figure>
      <div class="section-head">
        <p><a class="link" href="../index.html">Ana sayfa</a> · <a class="link" href="../araclar/yaratik-yap/">Homebrew yaratık tasarla</a></p>
        <h1 id="h">Topluluk Homebrew Vitrini</h1>
        <p class="t-lead">Oyuncuların ve GM'lerin kendi özgün yaratık, büyülü eşya, büyü, alt sınıf, kural ve mekân tasarımlarını CC BY 4.0 açık lisansıyla paylaştığı kategorili vitrin.</p>
        <div class="btn-row" style="margin-top: var(--s-3);">
          <a class="btn btn--primary" href="https://github.com/naretzeg-commits/RPG-Community/issues/new?template=homebrew-ekle.yml" rel="noopener">Kendi Homebrew'ını Gönder</a>
          <a class="btn btn--secondary" href="../araclar/yaratik-yap/">Statblock oluşturucu</a>
          <a class="btn btn--secondary" href="../araclar/senaryo-gonder/">Macera / senaryo gönder</a>
        </div>
      </div>
      <div class="btn-row" id="hb-haplar" role="group" aria-label="Kategori filtresi" style="margin-bottom: var(--s-3);">
        <button type="button" class="btn btn--primary" data-hb-kat="Tümü" aria-pressed="true">Tümü</button>
        <button type="button" class="btn btn--secondary" data-hb-kat="Yaratık / Canavar" aria-pressed="false">Yaratık</button>
        <button type="button" class="btn btn--secondary" data-hb-kat="Büyülü Eşya" aria-pressed="false">Büyülü Eşya</button>
        <button type="button" class="btn btn--secondary" data-hb-kat="Büyü" aria-pressed="false">Büyü</button>
        <button type="button" class="btn btn--secondary" data-hb-kat="Alt Sınıf / Tür" aria-pressed="false">Alt Sınıf</button>
        <button type="button" class="btn btn--secondary" data-hb-kat="Kural / Mekanik" aria-pressed="false">Kural</button>
        <button type="button" class="btn btn--secondary" data-hb-kat="Macera / Mekân" aria-pressed="false">Macera</button>
      </div>
      <form id="hb-form" class="form" style="margin-bottom: var(--s-4);" novalidate>
        <div class="field" hidden><label for="hb-kat">Kategori</label>
          <select id="hb-kat">
            <option value="Tümü">Tümü</option>
            <option value="Yaratık / Canavar">Yaratık / Canavar</option>
            <option value="Büyülü Eşya">Büyülü Eşya</option>
            <option value="Büyü">Büyü</option>
            <option value="Alt Sınıf / Tür">Alt Sınıf / Tür</option>
            <option value="Kural / Mekanik">Kural / Mekanik</option>
            <option value="Macera / Mekân">Macera / Mekân</option>
          </select></div>
        <div class="field field--full"><label for="hb-ara">Homebrew içinde ara</label>
          <input id="hb-ara" type="search" autocomplete="off" placeholder="Örn. yaratık, kılıç, büyü, yolculuk, Cairn"></div>
      </form>
      <p class="t-small muted" id="hb-durum" style="margin-bottom: var(--s-3);" aria-live="polite"></p>
      <ul class="rows" id="hb-liste" aria-live="polite"></ul>
    </div>
  </section>`;
const hbScript = `<script type="module">
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const katla = (s) => String(s ?? '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı:'i', İ:'i', ş:'s', Ş:'s', ğ:'g', Ğ:'g', ü:'u', Ü:'u', ö:'o', Ö:'o', ç:'c', Ç:'c' }[c])).toLowerCase().trim();
let liste = [];
function ciz() {
  const kat = $('hb-kat').value;
  const q = katla($('hb-ara').value);
  const sonuc = liste.filter((x) => {
    if (kat !== 'Tümü' && x.kategori !== kat) return false;
    if (q && !katla([x.ad, x.ozet, x.kategori, x.sistem, x.yazar].join(' ')).includes(q)) return false;
    return true;
  });
  $('hb-durum').textContent = sonuc.length + ' homebrew kaydı gösteriliyor.';
  $('hb-liste').innerHTML = sonuc.length
    ? sonuc.map((x) => {
        const adHtml = x.url ? '<a href="' + esc(x.url) + '">' + esc(x.ad) + '</a>' : esc(x.ad);
        return '<li><span class="rows__name">' + adHtml + '</span><p>' + esc(x.ozet) + '<br><span class="muted">' + esc(x.sistem) + ' · Yazar: ' + esc(x.yazar) + ' · ' + esc(x.lisans) + '</span></p><span class="rows__value">' + esc(x.kategori) + '</span></li>';
      }).join('')
    : '<li><span class="rows__name">Bu kategoride henüz kayıt yok</span><p>İlk homebrew içeriğini yukarıdaki düğmeden göndererek bu kategoriyi açabilirsin.</p><span class="rows__value">0</span></li>';
}
fetch('../data/homebrew.json').then((r) => r.ok ? r.json() : []).then((d) => { liste = Array.isArray(d) ? d : []; ciz(); }).catch(() => ciz());
function hbHapGuncelle() {
  const v = $('hb-kat').value;
  for (const b of document.querySelectorAll('#hb-haplar button[data-hb-kat]')) {
    const sec = b.dataset.hbKat === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
$('hb-haplar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-hb-kat]');
  if (!b) return;
  $('hb-kat').value = b.dataset.hbKat;
  hbHapGuncelle();
  ciz();
});
$('hb-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(); });
$('hb-kat').addEventListener('change', () => { hbHapGuncelle(); ciz(); });
$('hb-ara').addEventListener('input', ciz);
</script>\n`;
const hbHtml = kabuk({
  baslik: 'Topluluk Homebrew Vitrini (Yaratık, Eşya, Büyü, Kural) | RPG Community',
  aciklama: 'Türkçe FRP topluluğunun CC BY 4.0 açık lisanslı homebrew yaratık, büyülü eşya, büyü, alt sınıf ve kural tasarımları.',
  og: 'Topluluk Homebrew Vitrini',
  govde: hbGovde,
  kok: '../',
}).replace('<script type="module" src="../assets/system.js">', `${hbScript}<script type="module" src="../assets/system.js">`);
writeFileSync('homebrew/index.html', hbHtml);

// 2g. misir-mitleri/index.html (Mısır mitleri: kaynaklı, doğrulama etiketli)
{
  mkdirSync('misir-mitleri', { recursive: true });
  const M = JSON.parse(readFileSync('data/misir-mitleri.json', 'utf8'));
  const X = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const renk = { dogru: '#4ade80', nuans: '#fbbf24', duzeltme: '#f87171', yorum: '#a6a29d' };
  const madde = (m) => `<details class="rehber-detay"><summary>${X(m.baslik)} <span class="t-small" style="color:${renk[m.durum]};font-weight:700;">· ${X(M.durumlar[m.durum])}</span></summary><div class="rehber-detay__ic prose"><p>${X(m.metin)}</p><p class="t-small muted">Kaynak: ${X(m.kaynak)}</p></div></details>`;
  const bolum = (b) => `<section class="section" id="${X(b.id)}" aria-labelledby="${X(b.id)}-h"><div class="wrap"><div class="section-head"><h2 id="${X(b.id)}-h">${X(b.baslik)}</h2></div><p class="t-lead">${X(b.ozet)}</p><div class="rehber-akordeon">${b.maddeler.map(madde).join('')}</div></div></section>`;
  const say = (d) => M.bolumler.flatMap((b) => b.maddeler).filter((m) => m.durum === d).length;
  const govde = `  <section class="section page-top" aria-labelledby="h"><div class="wrap prose">
    <h1 id="h">Mısır mitleri</h1>
    <p class="t-lead">${X(M.aciklama)}</p>
    <p class="t-small muted">${M.bolumler.flatMap((b) => b.maddeler).length} madde: ${say('dogru')} doğrulandı, ${say('nuans')} nüanslı, ${say('duzeltme')} düzeltme, ${say('yorum')} yorum. Antik metinlerin tarihleri ve çevirileri tartışmalıdır; ayrıntılı alıntı için Mısırbilim kaynaklarına bakın.</p>
    <div class="btn-row"><a class="btn btn--primary" href="#nomlar">Kültler</a><a class="btn btn--secondary" href="#ra-hathor">Ra ve Hathor</a><a class="btn btn--secondary" href="#bilgelik">Antik bilgelik</a><a class="btn btn--secondary" href="../bestiyer/mitoloji/misir/">Mısır bestiyeri</a></div>
  </div></section>
  ${M.bolumler.map(bolum).join('\n  ')}
  <section class="section" aria-labelledby="masa-h"><div class="wrap prose"><h2 id="masa-h">Masada kullanmak için fikirler</h2><p class="t-small muted">Bunlar tarihsel kayıt değil, bu mitlerden türetilmiş oyun önerileridir.</p><ul>${M.masaOnerileri.map((s) => `<li>${X(s)}</li>`).join('')}</ul></div></section>`;
  writeFileSync('misir-mitleri/index.html', kabuk({
    baslik: 'Mısır mitleri: kültler, Ra ve Hathor, antik bilgelik | RPG Community',
    aciklama: 'Eski Mısır mitleri: Heliopolis ve Hermopolis yaratılışı, Min kültü, Ra\'nın Gözü, Hathor ve Sekhmet, kırmızı bira, Uzak Tanrıça. Her madde kaynak ve doğrulama etiketli.',
    og: 'Mısır mitleri',
    govde,
    kok: '../',
  }));
}

// 3. robots.txt
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// 4. sitemap.xml
const KOKLER = ['index.html', 'araclar', 'bestiyer', 'duyurular', 'homebrew', 'rp-arsivi', 'kulliyat', 'kulupler', 'gizlilik', 'hakkinda', 'efsaneler', 'misir-mitleri', 'site-haritasi'];
function topla(yol, sonuc = []) {
  const st = statSync(yol);
  if (st.isFile() && yol.endsWith('.html')) sonuc.push(yol);
  else if (st.isDirectory()) {
    for (const ad of readdirSync(yol)) topla(join(yol, ad), sonuc);
  }
  return sonuc;
}
const yollar = KOKLER.flatMap((k) => topla(k))
  .map((p) => p.replaceAll('\\', '/'))
  .map((p) => (p === 'index.html' ? '/' : '/' + p.replace(/index\.html$/, '')))
  .sort();

const bugun = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${yollar.map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${bugun}</lastmod></url>`).join('\n')}\n</urlset>\n`;
writeFileSync('sitemap.xml', sitemap);

// 5. manifest.webmanifest (PWA — göreceli yollar hem kök alan adında hem GitHub Pages alt klasöründe çalışır)
const manifest = {
  name: 'RPG Community — Türkçe FRP ve Text RP',
  short_name: 'RPG Community',
  description: 'Türkçe FRP topluluğu: Türk mitolojisi bestiyeri, D&D 5e SRD araçları, kulüp haritası ve Text RP araçları.',
  lang: 'tr',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#101010',
  theme_color: '#101010',
  icons: [
    { src: './img/logo-96.png', sizes: '96x96', type: 'image/png' },
    { src: './img/favicon.png', sizes: '64x64', type: 'image/png' },
  ],
};
writeFileSync('manifest.webmanifest', JSON.stringify(manifest, null, 2) + '\n');

// 6. sw.js (Ağ öncelikli + otomatik tarihli önbellek sürümleme + göreceli yollar)
const swSurum = `rpg-community-${bugun.replaceAll('-', '')}`;
const sw = `// RPG Community çevrimdışı önbellek servisi (otomatik sürümlü: ${swSurum}).
const CACHE = '${swSurum}';
const ONBELLEK = ['./', './page.css', './araclar/', './bestiyer/', './kulupler/', './duyurular/', './data/arama-indeks.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ONBELLEK)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === 'basic') {
          const kopya = res.clone();
          caches.open(CACHE).then((c) => c.put(req, kopya)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
`;
writeFileSync('sw.js', sw);

console.log(`gizlilik/, 404.html, robots.txt, manifest.webmanifest, sw.js, sitemap.xml (${yollar.length} URL)`);
