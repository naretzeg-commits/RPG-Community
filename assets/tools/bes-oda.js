// 5 Odalı Zindan ve Harabe Tasarımcısı (Five-Room Dungeon — SRD ve bestiyer uyumlu).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ZINDAN_TEMALARI = ['Mühürlü Kurgan', 'Batık Sarnıç', 'Eski Dağ Madeni', 'Terk Edilmiş Kale'];

const SABLONLAR = {
  'Mühürlü Kurgan': {
    oda1: 'Giriş ve Muhafız: Çökmüş taş kapının ardında iki İtbarak (Zorluk 2) nöbettedir; yan havalandırma yarığından gizlice (ZD 13 Gizlilik) sızılabilir.',
    oda2: 'Bulmaca / Rol: Dört rüzgâr yönünü gösteren dönen taş sütunlar; doğru sıralama (ZD 12 Tarih/Doğa) mührü açar, yanlış deneme soğuk hava akımı tetikler.',
    oda3: 'Dönüm Noktası: İç koridor aslında daha önce giren mezar hırsızlarının kurduğu alarm teliyle doludur; hırsızlardan biri hâlâ yaralı halde saklanmaktadır.',
    oda4: 'Zirve Çatışması: Merkez lahitte uyanmış bir Körmös (Zorluk 4), çalınan demir kemeri geri ister (savaş veya kemeri iade ederek ZD 14 İkna).',
    oda5: 'Ödül ve Sır: +1 Gümüş Hançer, 180 altın değerinde eski sikkeler ve bölgedeki ikinci kurganı gösteren kazınmış bronz harita.',
  },
  'Batık Sarnıç': {
    oda1: 'Giriş ve Muhafız: Kaygan taş merdivenlerin dibinde su seviyesini tutan eski kapak ve pusuda bir Ahuizotl (Zorluk 3).',
    oda2: 'Bulmaca / Rol: Üç bronz vana su seviyesini ayarlar; doğru iki vana açılırsa batık geçit yürünür hale gelir (ZD 12 Araştırma).',
    oda3: 'Dönüm Noktası: Sular çekilince duvarlardaki eski yazıtlardan sarnıcın aslında kasaba altındaki gizli bir kaçış tüneli olduğu anlaşılır.',
    oda4: 'Zirve Çatışması: Ana kemerde bölgenin koruyucusu bir Su İyesi (Zorluk 5) veya 2 dev su yaratığı yolu keser.',
    oda5: 'Ödül ve Sır: Suda Nefes İksiri, 220 altın ve kasaba meclisinde gizli bir rüşveti kanıtlayan mühürlü kutu.',
  },
  'Eski Dağ Madeni': {
    oda1: 'Giriş ve Muhafız: Raylı vagon girişinde taş döküntüsü ve karanlıkta bekleyen bir Umacı (Zorluk 1) ile iki mağara kurdu.',
    oda2: 'Bulmaca / Rol: Çürük ahşap köprü ve eski makara sistemi; ağır zırhlı karakterler için halat/ağırlık dengelemesi gerekir (ZD 12 Atletizm).',
    oda3: 'Dönüm Noktası: Maden galerisi aniden doğal bir kristal mağaraya açılır; yankı yüzünden yüksek ses tavandan taş düşürür.',
    oda4: 'Zirve Çatışması: Derin damarda bir Camazotz (Zorluk 5) meşaleleri söndürerek karanlıkta saldırır.',
    oda5: 'Ödül ve Sır: 300 altın değerinde ham gümüş cevheri, Kapaklı Fener ve antik bir maden ruhsatı.',
  },
  'Terk Edilmiş Kale': {
    oda1: 'Giriş ve Muhafız: Paslı asma köprü ve kule mazgalından gözetleyen iki haydut gözcüsü (SRD İzci, Zorluk 1/2).',
    oda2: 'Bulmaca / Rol: Avludaki güneş saati ve üç arma kalkanı; eski hanedan sırasına göre dizilince mahzen kapağı açılır (ZD 13 Tarih).',
    oda3: 'Dönüm Noktası: Haydutların rehin tuttuğu kervan kâtibi, kalede geceleri gerçek bir ruhun dolaştığını fısıldar.',
    oda4: 'Zirve Çatışması: Kule tepesinde bir Dullahan (Zorluk 6) veya Karakoncolos (Zorluk 2) fırtına altında grubu sınar.',
    oda5: 'Ödül ve Sır: Koruma Pelerini (+1 ZS/kurtarma), 250 altın ve komşu beyliğin gizli antlaşma belgesi.',
  },
};

export function besOdaUret(tema = ZINDAN_TEMALARI[0]) {
  const s = SABLONLAR[tema] || SABLONLAR[ZINDAN_TEMALARI[0]];
  return { ad: tema, tema, ...s };
}

export function besOdaMetin(z) {
  return [
    `# 5 Odalı Zindan — ${z.ad}`,
    '',
    `## 1. Giriş ve Muhafız\n${z.oda1}`,
    `## 2. Bulmaca veya Rol Yapma\n${z.oda2}`,
    `## 3. Dönüm Noktası / Yanılsama\n${z.oda3}`,
    `## 4. Zirve Çatışması\n${z.oda4}`,
    `## 5. Ödül ve Yeni Sır\n${z.oda5}`,
  ].join('\n\n');
}

export function besOdaHtml(z) {
  return `<article class="rapor">
<h1>${esc(z.ad)} <small>(5 Odalı Zindan)</small></h1>
<h2>1. Giriş ve Muhafız</h2><p>${esc(z.oda1)}</p>
<h2>2. Bulmaca veya Rol Yapma</h2><p>${esc(z.oda2)}</p>
<h2>3. Dönüm Noktası / Yanılsama</h2><p>${esc(z.oda3)}</p>
<h2>4. Zirve Çatışması</h2><p>${esc(z.oda4)}</p>
<h2>5. Ödül ve Yeni Sır</h2><p>${esc(z.oda5)}</p>
</article>`;
}
