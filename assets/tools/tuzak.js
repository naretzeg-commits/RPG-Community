// Zindan Tuzağı, Bilmece & Kilit Üretici — D&D 5e SRD Kademeli Tehdit, İpucu ve Sıfırlama Motoru.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sec = (a, rng) => a[Math.floor(rng() * a.length)];

export const TUZAK_KADEME = {
  1: { ad: '1–4. Seviye (Başlangıç)', zd: 12, hasar: '2d10', ort: 11, sal: '+5', tp: 200, tehlike: 'Tehlikeli' },
  2: { ad: '5–10. Seviye (Orta)', zd: 14, hasar: '4d10', ort: 22, sal: '+7', tp: 700, tehlike: 'Tehlikeli' },
  3: { ad: '11–16. Seviye (Yüksek)', zd: 16, hasar: '8d10', ort: 44, sal: '+9', tp: 2900, tehlike: 'Ölümcül' },
  4: { ad: '17–20. Seviye (Ölümcül)', zd: 18, hasar: '12d10', ort: 66, sal: '+11', tp: 7200, tehlike: 'Ölümcül' },
};

export const TUZAK_TUR = {
  mekanik: 'Mekanik Tuzak',
  buyulu: 'Büyülü Mühür / Rün',
  bilmece: 'Bilmece & Kilitli Kapı',
};

const MEKANIK = [
  { ad: 'Çökme Çukur', tetik: 'Sahte döşeme taşına 25 kg üzeri ağırlık bindiğinde açılır.', ipucu: 'Döşeme derzlerinde harç eksiktir; çukurdan hafif soğuk hava sızar.', sifirlama: 'Elle (karşı ağırlık makarası 1 dakikada kurulur)', kurtarma: 'ÇEV', tur: 'düşme/delici', cozum: 'Döşeme kenarındaki demir kama sıkıştırılır veya halatla aşılır.' },
  { ad: 'Sarkaç Bıçak', tetik: 'Koridor ortasındaki ince bakır tel koptuğunda duvardan iner.', ipucu: 'Karşı duvarlarda taze yağ lekeleri ve yarık izleri görülür.', sifirlama: 'Otomatik (2 tur sonra yay yeniden gerilir)', kurtarma: 'ÇEV', tur: 'kesici', cozum: 'Hırsız Aletleri ile makara pimi çıkarılır; eğilerek geçmek dezavantajlıdır.' },
  { ad: 'Zehirli İğne Kilidi', tetik: 'Sandık kilidi yanlış çevrildiğinde anahtar deliğinden fırlar.', ipucu: 'Anahtar deliğinin üst kenarında yeşilimsi kurutulmuş reçine kalıntısı vardır.', sifirlama: 'Tek kullanımlık (zehir haznesi boşalır)', kurtarma: 'DAY', tur: 'zehir', cozum: 'Kilidin altındaki küçük mandal ince tel ile sabitlenir.' },
  { ad: 'Yuvarlanan Kaya', tetik: 'Eğimli geçitteki basınç plakasına basıldığında tavandan düşer.', ipucu: 'Zeminde yuvarlak aşınma olukları ve tavan kirişinde gergin zincir bulunur.', sifirlama: 'Tek kullanımlık (kaya yolu kapatır)', kurtarma: 'ÇEV', tur: 'ezici', cozum: 'Yan duvardaki nişlere sığınılır veya kilit mekanizması durdurulur.' },
  { ad: 'Alev Püskürten Izgara', tetik: 'Koridordaki üçüncü taş basamağa basılınca yağ boruları ateşlenir.', ipucu: 'Tavan taşları is karasıdır; hafif gazyağı kokusu alınır.', sifirlama: 'Otomatik (3 turda bir, toplam 4 atım)', kurtarma: 'ÇEV', tur: 'ateş', cozum: 'Duvar oyuğundaki pirinç vana kapatılır (Hırsız Aletleri / Araştırma).' },
];

const BUYULU = [
  { ad: 'Alev Rünü', tetik: 'Mühürlü kapıya şifresiz dokunulduğunda 4,5 m yarıçapta patlar.', ipucu: 'Kapı eşiğinde neredeyse silik kızıl tebeşir çizgileri parlar (Büyü Algılama ile belirgin).', sifirlama: 'Şafakta yenilenir (24 saat)', kurtarma: 'ÇEV', tur: 'ateş', cozum: 'Büyü Bozma (Dispel Magic) veya Arkana testiyle rün çizgisi bozulur.' },
  { ad: 'Dondurucu Sis Mührü', tetik: 'Oda kapısı kapanınca havalandırmadan soğuk buhar yayılır.', ipucu: 'Kapı menteşelerinde mevsimsiz kırağı birikmiştir.', sifirlama: 'Her tur aktif (kristal kırılana dek)', kurtarma: 'DAY', tur: 'soğuk', cozum: 'Köşedeki mavi kristal kırılır (ZS 13, 15 CP) veya kapı kilidi açılır.' },
  { ad: 'Yıldırım Sütunu', tetik: 'Metal zırhlı biri iki sütun arasından geçtiğinde boşalır.', ipucu: 'Sütun başlıklarında bakır teller ve havada ozon kokusu vardır.', sifirlama: 'Otomatik (1 tur şarj)', kurtarma: 'ÇEV', tur: 'yıldırım', cozum: 'Sütun tabanındaki topraklama zinciri birleştirilir veya metal çıkarılır.' },
  { ad: 'Gölge Fısıltısı', tetik: 'Sunaktaki nesne yerinden oynatılınca zihne baskı kurar.', ipucu: 'Odanın gölgeleri meşale yönünün tersine doğru uzar.', sifirlama: 'Sürekli (nesne geri konana dek)', kurtarma: 'BİL', tur: 'psişik', cozum: 'Nesne yerine konur veya kulaklar tıkanıp rün silinir.' },
];

const BILMECELER = [
  { soru: 'Ne kadar çok alırsan, o kadar büyürüm. Ben neyim?', cevap: 'Çukur (veya delik).', bedel: 'Kapı mührü şok verir' },
  { soru: 'Şehirlerim var ama evim yok; dağlarım var ama ağacım yok; suyum var ama balığım yok.', cevap: 'Harita.', bedel: 'Odadaki meşaleler söner ve zehirli gaz sızar' },
  { soru: 'Beni beslersen yaşarım, su verirsen ölürüm.', cevap: 'Ateş.', bedel: 'Kapı çerçevesinden alev dalgası yayılır' },
  { soru: 'Ağzım yok ama konuşurum, kulağım yok ama duyarım; rüzgârla hayat bulurum.', cevap: 'Yankı.', bedel: 'Oda yüksek bir çınlamayla sarsılır' },
  { soru: 'Her zaman önündeyim ama beni hiç göremezsin.', cevap: 'Gelecek.', bedel: 'Zaman yavaşlar, 1 tur eylem kaybı ve psişik hasar' },
];

export function tuzakUret({ kademe = 1, tur = 'mekanik', rng = Math.random } = {}) {
  const k = TUZAK_KADEME[kademe] || TUZAK_KADEME[1];
  if (tur === 'bilmece') {
    const b = sec(BILMECELER, rng);
    return {
      ad: 'Mühürlü Bilmece Kapısı',
      turAd: TUZAK_TUR.bilmece,
      kademeAd: k.ad,
      tehlike: k.tehlike,
      algiZd: k.zd,
      etkisizZd: k.zd + 1,
      saldiriBonusu: k.sal,
      ortalamaHasar: k.ort,
      tp: k.tp,
      ipucu: 'Kapı kemerindeki harfler dokunulduğunda soluk bir ışıkla titreşir.',
      sifirlama: 'Her yanlış cevapta yeniden tetiklenir (maks 3 kez)',
      tetik: 'Yanlış cevap verildiğinde veya zorla kırılmaya çalışıldığında devreye girer.',
      etki: `${b.bedel} (ÇEV/BİL ZD ${k.zd}, başarısızlıkta ${k.hasar}, ort. ${k.ort} hasar).`,
      cozum: `Doğru cevap: "${b.cevap}" (veya Hırsız Aletleri / Arkana ZD ${k.zd + 1}).`,
      bilmece: b.soru,
      cevap: b.cevap,
    };
  }
  const havuz = tur === 'buyulu' ? BUYULU : MEKANIK;
  const t = sec(havuz, rng);
  return {
    ad: t.ad,
    turAd: TUZAK_TUR[tur] || TUZAK_TUR.mekanik,
    kademeAd: k.ad,
    tehlike: k.tehlike,
    algiZd: k.zd,
    etkisizZd: k.zd,
    saldiriBonusu: k.sal,
    ortalamaHasar: k.ort,
    tp: k.tp,
    ipucu: t.ipucu,
    sifirlama: t.sifirlama,
    tetik: t.tetik,
    etki: `${t.kurtarma} kurtarma zarı ZD ${k.zd} (başarısızlıkta ${k.hasar}, ort. ${k.ort} ${t.tur} hasarı; başarıda yarısı).`,
    cozum: t.cozum,
    bilmece: '',
    cevap: '',
  };
}

export function tuzakHtml(t) {
  const pct = Math.min(100, Math.round(((t.algiZd - 8) / 12) * 100));
  const renk = t.algiZd >= 16 ? '#e4002b' : t.algiZd >= 14 ? '#f97316' : '#eab308';
  return `<article class="ui ui-panel statblock">
  <p class="statblock__name">${esc(t.ad)}</p>
  <p class="statblock__type">${esc(t.turAd)} · ${esc(t.kademeAd)} · <b>${esc(t.tehlike || 'Tehlikeli')}</b> (${t.tp || 200} TP)</p>
  <svg viewBox="0 0 360 32" role="img" aria-label="Tuzak tehlike göstergesi" style="width:100%;height:auto;display:block;margin:8px 0 10px;">
    <text x="0" y="10" fill="currentColor" font-size="9" font-weight="700">TEHLİKE &amp; ZD ÖLÇEĞİ (Ort. ${t.ortalamaHasar || 11} hasar · Saldırı ${esc(t.saldiriBonusu || '+5')})</text>
    <rect x="0" y="16" width="360" height="9" rx="4.5" fill="currentColor" opacity=".12"/>
    <rect x="0" y="16" width="${(pct * 3.6).toFixed(1)}" height="9" rx="4.5" fill="${renk}"/>
  </svg>
  <dl class="statblock__core">
    <div><dt>Fark Etme (Algı)</dt><dd>ZD ${t.algiZd}</dd></div>
    <div><dt>Etkisizleştirme</dt><dd>ZD ${t.etkisizZd}</dd></div>
    <div><dt>Ort. Hasar</dt><dd>${t.ortalamaHasar || 11} CP</dd></div>
  </dl>
  ${t.bilmece ? `<p><b>Bilmece.</b> <i>"${esc(t.bilmece)}"</i></p><p><b>Cevap.</b> ${esc(t.cevap)}</p>` : ''}
  ${t.ipucu ? `<p><b>Pasif Algı İpucu.</b> ${esc(t.ipucu)}</p>` : ''}
  <p><b>Tetikleyici.</b> ${esc(t.tetik)}</p>
  <p><b>Etki.</b> ${esc(t.etki)}</p>
  ${t.sifirlama ? `<p><b>Sıfırlama.</b> ${esc(t.sifirlama)}</p>` : ''}
  <p><b>Çözüm / Etkisizleştirme.</b> ${esc(t.cozum)}</p>
</article>`;
}

export function tuzakMetin(t) {
  return [
    `# ${t.ad} (${t.turAd} · ${t.kademeAd})`,
    `Algı ZD ${t.algiZd} | Etkisizleştirme ZD ${t.etkisizZd} | Ort. Hasar: ${t.ortalamaHasar || 11} | Ödül: ${t.tp || 200} TP`,
    ...(t.bilmece ? [`Bilmece: "${t.bilmece}"`, `Cevap: ${t.cevap}`] : []),
    ...(t.ipucu ? [`Pasif İpucu: ${t.ipucu}`] : []),
    `Tetikleyici: ${t.tetik}`,
    `Etki: ${t.etki}`,
    ...(t.sifirlama ? [`Sıfırlama: ${t.sifirlama}`] : []),
    `Çözüm: ${t.cozum}`,
  ].join('\n');
}
