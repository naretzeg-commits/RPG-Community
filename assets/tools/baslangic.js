// İlk oyun başlangıç kiti: masa güvenlik sözleşmesi (X-Kartı, Çizgiler ve Perdeler) mantığı.

export const KONULAR = [
  { id: 'kan', ad: 'Ayrıntılı kan ve şiddet tasviri' },
  { id: 'orumcek', ad: 'Örümcek, böcek ve sürüngenler' },
  { id: 'kapali', ad: 'Kapalı alan ve boğulma' },
  { id: 'cocuk', ad: 'Çocuklara veya hayvanlara zarar' },
  { id: 'pvp', ad: 'Oyuncu karakterleri arası ihanet (PvP)' },
  { id: 'romantik', ad: 'Romantik veya duygusal sahneler' },
  { id: 'akil', ad: 'Akıl kontrolü ve çaresizlik' },
  { id: 'gercek', ad: 'Gerçek dünya siyaseti ve ayrımcılık' },
];

export const DURUMLAR = {
  serbest: 'Serbest',
  perde: 'Perde (detaysız geç)',
  cizgi: 'Çizgi (oyunda yok)',
};

export const VARSAYILAN_SECIMLER = {
  kan: 'perde',
  orumcek: 'serbest',
  kapali: 'serbest',
  cocuk: 'cizgi',
  pvp: 'cizgi',
  romantik: 'perde',
  akil: 'serbest',
  gercek: 'cizgi',
};

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function ayir(secimler = {}) {
  const cizgiler = [];
  const perdeler = [];
  for (const k of KONULAR) {
    const d = secimler[k.id];
    if (d === 'cizgi') cizgiler.push(k.ad);
    else if (d === 'perde') perdeler.push(k.ad);
  }
  return { cizgiler, perdeler };
}

export function sozlesmeMetin({ masa = '', xKart = true, acikKapi = true, secimler = {}, notlar = '' } = {}) {
  const baslik = masa.trim() ? `${masa.trim()} — Masa Güvenlik Özeti` : 'Masa Güvenlik Özeti';
  const { cizgiler, perdeler } = ayir(secimler);
  const araclar = [];
  if (xKart) araclar.push('X-Kartı (açıklama yapmadan sahneyi durdurma veya değiştirme)');
  if (acikKapi) araclar.push('Açık Kapı (isteyen istediği an mola verebilir)');

  const satirlar = [baslik, ''];
  satirlar.push(`Aktif güvenlik araçları: ${araclar.length ? araclar.join('; ') : 'Seçilmedi'}.`);
  satirlar.push('');
  satirlar.push('Çizgiler (oyunda hiç yer almaz):');
  satirlar.push(cizgiler.length ? cizgiler.map((x) => `- ${x}`).join('\n') : '- Belirtilmedi');
  satirlar.push('');
  satirlar.push('Perdeler (perde arkasında, detaylandırılmadan geçilir):');
  satirlar.push(perdeler.length ? perdeler.map((x) => `- ${x}`).join('\n') : '- Belirtilmedi');
  if (notlar.trim()) {
    satirlar.push('', 'Ek notlar:', notlar.trim());
  }
  satirlar.push('', 'Not: Bu kurallar oyun sırasında da her zaman güncellenebilir.');
  return satirlar.join('\n');
}

export const HAZIR_KARAKTERLER = [
  {
    id: 'savasci',
    ad: 'Savaşçı',
    alt: 'İnsan · Seviye 1 · Ön saf',
    zs: '18 (zincir zırh, kalkan)',
    cp: '12 (1d10)',
    hiz: '9 m',
    yetenek: { guc: '16 (+3)', cev: '14 (+2)', day: '15 (+2)', zek: '9 (-1)', bil: '13 (+1)', kar: '11 (+0)' },
    kurtarma: 'Güç +5, Dayanıklılık +4',
    saldiri: 'Uzun kılıç +5 (1d8+5 kesici); Cirit +5 (1d6+3 delici, 9/36 m)',
    ozellik: 'Düello (+2 tek el hasarı), İkinci Nefes (ek eylemle 1d10+1 can, kısa dinlenmede yenilenir).',
  },
  {
    id: 'rahip',
    ad: 'Rahip',
    alt: 'Tepe Cücesi · Seviye 1 · Destek ve iyileştirme',
    zs: '18 (zincir zırh, kalkan)',
    cp: '11 (1d8)',
    hiz: '7,5 m',
    yetenek: { guc: '14 (+2)', cev: '10 (+0)', day: '15 (+2)', zek: '8 (-1)', bil: '16 (+3)', kar: '12 (+1)' },
    kurtarma: 'Bilgelik +5, Karizma +3',
    saldiri: 'Topuz +4 (1d6+2 ezici); Büyü saldırısı +5, Büyü ZD 13',
    ozellik: 'Yaşam Alanı (2 adet 1. seviye yuva). Büyüler: Kutsal Alev, Işık, Yara İyileştir (1d8+6), Kutsama, Kılavuz Işın.',
  },
  {
    id: 'buyucu',
    ad: 'Büyücü',
    alt: 'Yüksek Elf · Seviye 1 · Menzilli büyü',
    zs: '13 (Büyücü Zırhı ile 16)',
    cp: '7 (1d6)',
    hiz: '9 m',
    yetenek: { guc: '8 (-1)', cev: '16 (+3)', day: '13 (+1)', zek: '16 (+3)', bil: '12 (+1)', kar: '10 (+0)' },
    kurtarma: 'Zekâ +5, Bilgelik +3',
    saldiri: 'Ateş Oku +5 (1d10 ateş); Büyü ZD 13',
    ozellik: 'Gizemli Yenilenme (kısa dinlenmede 1 yuva). 2 adet 1. seviye yuva: Büyülü Ok, Büyücü Zırhı, Kalkan, Uyku.',
  },
  {
    id: 'duzenbaz',
    ad: 'Düzenbaz',
    alt: 'Hafifayak Buçukluk · Seviye 1 · Keşif ve gizlilik',
    zs: '14 (deri zırh)',
    cp: '10 (1d8)',
    hiz: '7,5 m',
    yetenek: { guc: '8 (-1)', cev: '17 (+3)', day: '14 (+2)', zek: '12 (+1)', bil: '10 (+0)', kar: '14 (+2)' },
    kurtarma: 'Çeviklik +5, Zekâ +3',
    saldiri: 'Kısa kılıç +5 (1d6+3 delici); Kısa yay +5 (1d6+3 delici, 24/96 m)',
    ozellik: 'Sinsi Saldırı (+1d6 ek hasar), Buçukluk Şansı (d20\'de 1 gelirse tekrar at), Hırsız Argosu.',
  },
];

const Y_AD = { guc: 'GÜÇ', cev: 'ÇEV', day: 'DAY', zek: 'ZEK', bil: 'BİL', kar: 'KAR' };

export function karakterHtml(k) {
  return `<div class="ui ui-panel statblock">
<p class="statblock__name">${esc(k.ad)}</p>
<p class="statblock__type">${esc(k.alt)}</p>
<dl class="statblock__core"><div><dt>Zırh sınıfı</dt><dd>${esc(k.zs)}</dd></div><div><dt>Can puanı</dt><dd>${esc(k.cp)}</dd></div><div><dt>Hız</dt><dd>${esc(k.hiz)}</dd></div></dl>
<dl class="statblock__abil">${Object.entries(Y_AD).map(([a, ad]) => `<div><dt>${ad}</dt><dd>${esc(k.yetenek[a])}</dd></div>`).join('')}</dl>
<p><b>Kurtarma atışları.</b> ${esc(k.kurtarma)}.</p>
<p><b>Saldırı.</b> ${esc(k.saldiri)}.</p>
<p><b>Özellikler.</b> ${esc(k.ozellik)}</p>
<div class="btn-row"><a class="btn btn--primary" href="../../assets/pdf/hazir-${esc(k.id)}.pdf" target="_blank" rel="noopener">Resmî 5e PDF İndir</a><a class="btn btn--secondary" href="../karakter/?hazir=${esc(k.id)}">Düzenle</a><button class="btn btn--secondary" type="button" data-karakter="${esc(k.id)}">Kopyala</button></div>
</div>`;
}

export function karakterMetin(k) {
  const yet = Object.entries(Y_AD).map(([a, ad]) => `${ad} ${k.yetenek[a]}`).join(' | ');
  return [
    `${k.ad} (${k.alt})`,
    `ZS: ${k.zs} · CP: ${k.cp} · Hız: ${k.hiz} · Uzmanlık: +2`,
    yet,
    `Kurtarma: ${k.kurtarma}`,
    `Saldırı: ${k.saldiri}`,
    `Özellikler: ${k.ozellik}`,
  ].join('\n');
}

export const ORNEK_MACERA = {
  ad: 'Kış Gecesi Hanı',
  ozet: '1. seviye · 3–4 oyuncu · 2–3 saat · SRD + Türk mitolojisi bestiyeri',
  sahneler: [
    {
      ad: '1. Kar Altındaki Han (30 dk)',
      yer: 'Yol hanı',
      metin: 'Tipide yol kenarındaki hana sığınan karakterler, hancının çırağının odunluktan dönmediğini öğrenir. Eşikte kül rengi izler ve soğuk bir hışırtı vardır (ZD 11 Araştırma veya Hayatta Kalma ile izler kilere gider).',
    },
    {
      ad: '2. Karanlık Kiler (45 dk)',
      yer: 'Han kileri',
      metin: 'Kilerde bir Umacı (Zorluk 1) çırağı köşeye sıkıştırmıştır. Oyuncular doğrudan savaşabilir ya da güçlü ışık, ateş ve ZD 12 İkna/Gözdağı ile yaratığı kaçırıp çırağı kurtarabilir.',
    },
    {
      ad: '3. Köprü Başındaki Ses (60 dk)',
      yer: 'Eski değirmen',
      metin: 'Çırak, köprü başındaki değirmende bir sesin onu adıyla çağırdığını söyler. Orada bir Karakoncolos (Zorluk 2) pusudadır; oyuncular savaşarak ya da ZD 12 Aldatma/Bilmece ile onu gün ışığına kadar oyalayarak yolu açar.',
    },
  ],
  ipucu: 'Zaman daralırsa 2. sahneyi tek turda çöz; yeni oyuncuların ilk 15 dakikada en az bir d20 zarı atmasını sağla.',
};

export const ORNEK_MACERA_2 = {
  ad: 'Kuru Çeşme\'nin Sırrı',
  ozet: '1. seviye · 3–4 oyuncu · 2–3 saat · Şehir / Gizem · SRD + Türk mitolojisi bestiyeri',
  sahneler: [
    {
      ad: '1. Kuruyan Meydan Çeşmesi (30 dk)',
      yer: 'Kasaba meydanı',
      metin: 'Kasabanın tek tatlı su çeşmesi bir gecede kurur. Mahalleli eski bir taş ustasını suçlar ama çeşme taşında nemli yosun izleri ve yeni kazınmış bir kuyu damgası vardır (ZD 11 Araştırma veya Sezgi ile eski sarnıca yönlenir).',
    },
    {
      ad: '2. Yeraltı Sarnıcı (45 dk)',
      yer: 'Eski su kemeri',
      metin: 'Sarnıçta bir tüccarın gizlice suyu kendi değirmenine yönlendirmek için bent kurduğu ortaya çıkar. Suyun başında bir Su İyesi (Zorluk 5, ancak düşman değil) beklemektedir; oyuncular kavgaya girmeden ZD 12 İkna veya Doğa testiyle onu dinleyebilir.',
    },
    {
      ad: '3. Pazarlık ve Çözüm (60 dk)',
      yer: 'Sarnıç / Konak',
      metin: 'Su İyesi saygıya saygıyla karşılık verir: bent yıkılır ve kaynak temizlenirse suyu geri salacaktır. Oyuncular tüccarın 2–3 paralı bekçisini (SRD Muhafız, Zorluk 1/8) atlatır ya da kasaba meclisine kanıt sunarak (ZD 12 İkna/Aldatma) krizi çözer.',
    },
  ],
  ipucu: 'Bu macera savaş yerine ipucu ve diplomasi ağırlıklıdır. Su İyesi 1. seviye grup için çok güçlüdür; onunla konuşmanın doğru yol olduğunu hissettir.',
};

export const ORNEK_MACERA_3 = {
  ad: 'Bozkırın Altındaki Kurgan',
  ozet: '3. seviye · 4 oyuncu · 3 saat · Zindan / Keşif · SRD + Türk mitolojisi bestiyeri',
  sahneler: [
    {
      ad: '1. Çöken Höyük (40 dk)',
      yer: 'Tuzlu bozkır sınırı',
      metin: 'Kervan yolu üzerindeki eski bir kurgan gece yağmuruyla çöker ve içinden soğuk bir rüzgârla yanık bakır kokusu yayılır. Çobanlar koyunların höyüğe yaklaşmadığını söyler (ZD 13 Doğa veya Tarih ile bunun mühürlü bir bey mezarı olduğu anlaşılır).',
    },
    {
      ad: '2. Bekçi Odası (60 dk)',
      yer: 'Kurgan giriş koridoru',
      metin: 'Taş kapıyı aşan grup, mezar hırsızlarının kırdığı mührü ve karanlıkta nöbet tutan iki İtbarak (Zorluk 2) keşfeder. Oyuncular gürültü çıkarmadan yan geçitten sızabilir (ZD 13 Gizlilik) ya da dar koridorda cephe tutarak savaşabilir.',
    },
    {
      ad: '3. Mühürlü Lahit (75 dk)',
      yer: 'Merkez mezar odası',
      metin: 'Kırık mühürden uyanan bir Körmös (Zorluk 4), hırsızların çaldığı demir kemeri geri istemektedir. Grup kemeri hırsızların bıraktığı yan odadan bulup lahde koyarak (ZD 14 Din veya İkna) ruhu yatıştırabilir ya da soğuk gölgeler arasında son savaşa girer.',
    },
  ],
  ipucu: '3. seviye oyuncular sınıf alt uzmanlıklarını yeni açmıştır; dar koridor ve kırık mühür bulmacası her oyuncuya kendi özelliğini kullanma alanı verir.',
};

export const ORNEK_MACERA_4 = {
  ad: 'Sisli Kıyının Feneri',
  ozet: '2. seviye · 4 oyuncu · 2,5 saat · Kıyı / Keşif · SRD + Kelt & Anadolu bestiyeri',
  sahneler: [
    {
      ad: '1. Sönen Deniz Feneri (30 dk)',
      yer: 'Kayalık liman',
      metin: 'Üç gecedir liman feneri sönüktür ve balıkçılar kayalıklardan hüzünlü bir ezgi duyduklarını anlatır. Fener bekçisinin teknesi boş dönmüştür (ZD 12 Araştırma ile bekçinin defterinde "fok postu" notu bulunur).',
    },
    {
      ad: '2. Gelgit Mağarası (50 dk)',
      yer: 'Fener altı koy',
      metin: 'Koyda bir Selkie (Zorluk 2) fener bekçisinin bulduğu postunu geri istemektedir; ancak karanlık sığlıkta bir Kelpie (Zorluk 4, pusuda) yolcuları ayırmaya çalışır.',
    },
    {
      ad: '3. Fenerin Yeniden Yakılması (60 dk)',
      yer: 'Fener kulesi',
      metin: 'Grup postu iade edip Selkie\'nin güvenini kazanırsa fırtına diner ve fenerin yakıtı güvenle taşınır; ya da Kelpie ile sığ sularda yüzleşerek limanı kurtarır.',
    },
  ],
  ipucu: 'Sular 2 saat içinde yükselir; zaman baskısını hissettir ama diplomasinin savaştan daha güvenli bir yol olduğunu vurgula.',
};

export const ORNEK_MACERA_5 = {
  ad: 'Taş Köprünün Altındaki Yemin',
  ozet: '4. seviye · 4 oyuncu · 3 saat · Dağ Geçidi / Diplomasi · SRD + Dünya Mitolojisi',
  sahneler: [
    {
      ad: '1. Kervanların Durduğu Geçit (40 dk)',
      yer: 'Yüksek dağ geçidi',
      metin: 'İki şehir arasındaki tek taş köprüde kervanlar durmuştur; gökyüzünde bir Mantikor (Zorluk 3) nöbet tutar ama saldırmak yerine geçiş için tuhaf bir haraç ister.',
    },
    {
      ad: '2. Köprü Altındaki Tapınak (60 dk)',
      yer: 'Kanyon tabanı',
      metin: 'Köprünün ayağındaki unutulmuş pınarda bir Gopatşah (Zorluk 5) beklemektedir; kaçakçılar pınarın suyunu kirlettiği için geçidi mühürlemiştir.',
    },
    {
      ad: '3. İki Ateş Arasında Çözüm (70 dk)',
      yer: 'Taş köprü',
      metin: 'Oyuncular kaçakçıların kampını temizleyip Gopatşah\'ın güvenini kazanabilir (ZD 14 İkna/Doğa) ve birlikte Mantikor\'u geçitten uzaklaştırabilir.',
    },
  ],
  ipucu: '4. seviye karakterler ilk Yetenek Artışı/Hünerini almıştır; yüksek kanyon ve taş köprü dikey taktikler için idealdir.',
};

export function maceraMetin(m = ORNEK_MACERA) {
  return [
    `${m.ad} (${m.ozet})`,
    '',
    ...m.sahneler.flatMap((s) => [`${s.ad} [${s.yer}]`, s.metin, '']),
    `GM notu: ${m.ipucu}`,
  ].join('\n');
}

export function sozlesmeHtml({ masa = '', xKart = true, acikKapi = true, secimler = {}, notlar = '' } = {}) {
  const baslik = masa.trim() ? `${esc(masa.trim())} — Masa Güvenlik Özeti` : 'Masa Güvenlik Özeti';
  const { cizgiler, perdeler } = ayir(secimler);
  const araclar = [];
  if (xKart) araclar.push('X-Kartı (açıklama yapmadan sahneyi durdurma veya değiştirme)');
  if (acikKapi) araclar.push('Açık Kapı (isteyen istediği an mola verebilir)');

  const liste = (ogeler) => ogeler.length
    ? `<ul>${ogeler.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
    : '<p>Belirtilmedi.</p>';

  return `<article class="rapor" id="baslangic-ozet">
<h1>${baslik}</h1>
<p><b>Aktif güvenlik araçları:</b> ${araclar.length ? esc(araclar.join('; ')) : 'Seçilmedi'}.</p>
<h2>Çizgiler (oyunda hiç yer almaz)</h2>
${liste(cizgiler)}
<h2>Perdeler (detaylandırılmadan geçilir)</h2>
${liste(perdeler)}
${notlar.trim() ? `<h2>Ek notlar</h2><p>${esc(notlar.trim()).replaceAll('\n', '<br>')}</p>` : ''}
<p><small>Bu kurallar oyun sırasında da her zaman güncellenebilir.</small></p>
</article>`;
}
