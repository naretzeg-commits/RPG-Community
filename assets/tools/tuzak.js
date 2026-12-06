// Zindan Tuzağı, Bilmece & Kilit Üretici (D&D 5e SRD uyumlu)
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sec = (a, rng) => a[Math.floor(rng() * a.length)];

export const TUZAK_KADEME = {
  1: { ad: '1–4. Seviye (Başlangıç)', zd: 12, hasar: '2d10', sal: '+5' },
  2: { ad: '5–10. Seviye (Orta)', zd: 14, hasar: '4d10', sal: '+7' },
  3: { ad: '11–16. Seviye (Yüksek)', zd: 16, hasar: '8d10', sal: '+9' },
  4: { ad: '17–20. Seviye (Ölümcül)', zd: 18, hasar: '12d10', sal: '+11' },
};

export const TUZAK_TUR = {
  mekanik: 'Mekanik Tuzak',
  buyulu: 'Büyülü Mühür / Rün',
  bilmece: 'Bilmece & Kilitli Kapı',
};

const MEKANIK = [
  { ad: 'Çökme Çukur', tetik: 'Sahte döşeme taşına 25 kg üzeri ağırlık bindiğinde açılır.', kurtarma: 'ÇEV', tur: 'düşme/delici', cozum: 'Döşeme kenarındaki demir kama sıkıştırılır veya halatla aşılır.' },
  { ad: 'Sarkaç Bıçak', tetik: 'Koridor ortasındaki ince bakır tel koptuğunda duvardan iner.', kurtarma: 'ÇEV', tur: 'kesici', cozum: 'Hırsız Aletleri ile makara pimi çıkarılır; eğilerek geçmek dezavantajlıdır.' },
  { ad: 'Zehirli İğne Kilidi', tetik: 'Sandık kilidi yanlış çevrildiğinde anahtar deliğinden fırlar.', kurtarma: 'DAY', tur: 'zehir', cozum: 'Kilidin altındaki küçük mandal ince tel ile sabitlenir.' },
  { ad: 'Yuvarlanan Kaya', tetik: 'Eğimli geçitteki basınç plakasına basıldığında tavandan düşer.', kurtarma: 'ÇEV', tur: 'ezici', cozum: 'Yan duvardaki nişlere sığınılır veya kilit mekanizması durdurulur.' },
];

const BUYULU = [
  { ad: 'Alev Rünü', tetik: 'Mühürlü kapıya şifresiz dokunulduğunda 4,5 m yarıçapta patlar.', kurtarma: 'ÇEV', tur: 'ateş', cozum: 'Büyü Bozma (Dispel Magic) veya Arcana testiyle rün çizgisi bozulur.' },
  { ad: 'Dondurucu Sis Mührü', tetik: 'Oda kapısı kapanınca havalandırmadan soğuk buhar yayılır.', kurtarma: 'DAY', tur: 'soğuk', cozum: 'Köşedeki mavi kristal kırılır veya 10 dakika içinde kapı kilidi açılır.' },
  { ad: 'Yıldırım Sütunu', tetik: 'Metal zırhlı biri iki sütun arasından geçtiğinde boşalır.', kurtarma: 'ÇEV', tur: 'yıldırım', cozum: 'Sütun tabanındaki topraklama zinciri birleştirilir.' },
  { ad: 'Gölge Fısıltısı', tetik: 'Sunaktaki nesne yerinden oynatılınca zihne baskı kurar.', kurtarma: 'BİL', tur: 'psişik', cozum: 'Nesne yerine konur veya kulaklar tıkanıp rün silinir.' },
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
      algiZd: k.zd,
      etkisizZd: k.zd + 1,
      tetik: 'Yanlış cevap verildiğinde veya zorla kırılmaya çalışıldığında devreye girer.',
      etki: `${b.bedel} (ÇEV/BİL ZD ${k.zd}, başarısızlıkta ${k.hasar} hasar).`,
      cozum: `Doğru cevap: "${b.cevap}" (veya Hırsız Aletleri / Arcana ZD ${k.zd + 1}).`,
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
    algiZd: k.zd,
    etkisizZd: k.zd,
    tetik: t.tetik,
    etki: `${t.kurtarma} kurtarma zarı ZD ${k.zd} (başarısızlıkta ${k.hasar} ${t.tur} hasarı, başarıda yarısı).`,
    cozum: t.cozum,
    bilmece: '',
    cevap: '',
  };
}

export function tuzakHtml(t) {
  return `<article class="ui ui-panel statblock">
  <p class="statblock__name">${esc(t.ad)}</p>
  <p class="statblock__type">${esc(t.turAd)} · ${esc(t.kademeAd)}</p>
  <dl class="statblock__core">
    <div><dt>Fark Etme (Algı)</dt><dd>ZD ${t.algiZd}</dd></div>
    <div><dt>Etkisizleştirme</dt><dd>ZD ${t.etkisizZd}</dd></div>
    <div><dt>Tür</dt><dd>${esc(t.turAd.split(' ')[0])}</dd></div>
  </dl>
  ${t.bilmece ? `<p><b>Bilmece.</b> <i>"${esc(t.bilmece)}"</i></p><p><b>Cevap.</b> ${esc(t.cevap)}</p>` : ''}
  <p><b>Tetikleyici.</b> ${esc(t.tetik)}</p>
  <p><b>Etki.</b> ${esc(t.etki)}</p>
  <p><b>Çözüm / Etkisizleştirme.</b> ${esc(t.cozum)}</p>
</article>`;
}

export function tuzakMetin(t) {
  return [
    `# ${t.ad} (${t.turAd} · ${t.kademeAd})`,
    `Algı ZD ${t.algiZd} | Etkisizleştirme ZD ${t.etkisizZd}`,
    ...(t.bilmece ? [`Bilmece: "${t.bilmece}"`, `Cevap: ${t.cevap}`] : []),
    `Tetikleyici: ${t.tetik}`,
    `Etki: ${t.etki}`,
    `Çözüm: ${t.cozum}`,
  ].join('\n');
}
