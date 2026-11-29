// D&D 5e SRD 5.1 (CC BY 4.0) 36 Büyülü Eşya Rehberi.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const ENDERLIKLER = ['Tümü', 'Yaygın', 'Sıradışı', 'Nadir', 'Çok Nadir', 'Efsanevi'];

export const ESYALAR_SRD = [
  { ad: 'İyileştirme İksiri', en: 'Potion of Healing', enderlik: 'Yaygın', tur: 'İksir', uyum: false, etki: 'İçildiğinde 2d4 + 2 can puanı iyileştirir.' },
  { ad: 'Tırmanma İksiri', en: 'Potion of Climbing', enderlik: 'Yaygın', tur: 'İksir', uyum: false, etki: '1 saat boyunca yürüme hızına eşit tırmanma hızı ve tırmanma testlerinde avantaj verir.' },
  { ad: 'Büyülü Cephane (+1)', en: 'Ammunition +1', enderlik: 'Sıradışı', tur: 'Silah', uyum: false, etki: 'Saldırı ve hasar atışlarına +1 bonus verir; isabet ettiğinde büyüsünü yitirir.' },
  { ad: 'Saklama Çantası', en: 'Bag of Holding', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: false, etki: 'Dışı 7 kg ağırlığındadır; içi 225 kg\'a kadar eşya alır. Çıkarma 1 eylem sürer.' },
  { ad: 'Elven Çizmeleri', en: 'Boots of Elvenkind', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: false, etki: 'Adımların ses çıkarmaz; sessiz hareket için Gizlilik testlerinde avantaj alırsın.' },
  { ad: 'Sıçrama Çizmeleri', en: 'Boots of Striding and Springing', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: true, etki: 'Yürüme hızın 9 m\'den azsa 9 m olur; zıplama mesafen üç katına çıkar.' },
  { ad: 'Süpürge (Uçan)', en: 'Broom of Flying', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: false, etki: 'Komut sözüyle 15 m uçma hızı kazanır (90 kg üzeri yükte 9 m).' },
  { ad: 'Koruma Pelerini', en: 'Cloak of Protection', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: true, etki: 'Zırh Sınıfına ve tüm kurtarma atışlarına +1 bonus verir.' },
  { ad: 'Elven Pelerini', en: 'Cloak of Elvenkind', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: true, etki: 'Başlık takılıyken seni görmeye çalışanların Algı testleri dezavantajlı, senin Gizlilik testlerin avantajlıdır.' },
  { ad: 'Ogre Gücü Eldivenleri', en: 'Gauntlets of Ogre Power', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: true, etki: 'Güç puanın 19\'dan düşükse 19 olur.' },
  { ad: 'Gece Gözlüğü', en: 'Goggles of Night', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: false, etki: '18 m Karanlık Görüş verir (zaten varsa +18 m ekler).' },
  { ad: 'Büyük İyileştirme İksiri', en: 'Potion of Greater Healing', enderlik: 'Sıradışı', tur: 'İksir', uyum: false, etki: 'İçildiğinde 4d4 + 4 can puanı iyileştirir.' },
  { ad: 'Suda Nefes İksiri', en: 'Potion of Water Breathing', enderlik: 'Sıradışı', tur: 'İksir', uyum: false, etki: '1 saat boyunca su altında nefes almanı sağlar.' },
  { ad: 'Halat (Tırmanma)', en: 'Rope of Climbing', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: false, etki: '18 m ipek halat; komutla hareket eder, düğümlenir ve 1.350 kg taşır.' },
  { ad: 'Sihirli Asa (+1)', en: 'Wand of the War Mage +1', enderlik: 'Sıradışı', tur: 'Asa', uyum: true, etki: 'Büyü saldırı atışlarına +1 bonus verir ve yarım siperi yok sayar.' },
  { ad: 'Büyülü Ok Asası', en: 'Wand of Magic Missiles', enderlik: 'Sıradışı', tur: 'Asa', uyum: false, etki: '7 yük; 1 veya daha fazla yük harcayarak Büyülü Ok büyüsü yapar. Şafakta 1d6+1 yük yeniler.' },
  { ad: 'Büyülü Silah (+1)', en: 'Weapon +1', enderlik: 'Sıradışı', tur: 'Silah', uyum: false, etki: 'Saldırı ve hasar atışlarına +1 bonus veren büyülü silah.' },
  { ad: 'Kanatlı Çizmeler', en: 'Winged Boots', enderlik: 'Sıradışı', tur: 'Harika Eşya', uyum: true, etki: 'Yürüme hızına eşit uçma hızı verir (toplam 4 saat; uzun dinlenmeyle yenilenir).' },
  { ad: 'Sağlık Tılsımı', en: 'Amulet of Health', enderlik: 'Nadir', tur: 'Harika Eşya', uyum: true, etki: 'Dayanıklılık puanın 19\'dan düşükse 19 olur.' },
  { ad: 'Dayanıklılık Zırhı', en: 'Armor of Resistance', enderlik: 'Nadir', tur: 'Zırh', uyum: true, etki: 'Seçili bir hasar türüne (ateş, soğuk, yıldırım vb.) karşı direnç verir.' },
  { ad: 'Tepe Devi Gücü Kemeri', en: 'Belt of Hill Giant Strength', enderlik: 'Nadir', tur: 'Harika Eşya', uyum: true, etki: 'Güç puanın 21\'den düşükse 21 olur.' },
  { ad: 'Yer Değiştirme Pelerini', en: 'Cloak of Displacement', enderlik: 'Nadir', tur: 'Harika Eşya', uyum: true, etki: 'Hasar alana kadar sana yapılan saldırı atışları dezavantajlı olur; tur başında yenilenir.' },
  { ad: 'Alev Dili', en: 'Flame Tongue', enderlik: 'Nadir', tur: 'Silah', uyum: true, etki: 'Ek eylemle alev alır: 12 m parlak ışık yayar ve isabet başına +2d6 ateş hasarı ekler.' },
  { ad: 'Üstün İyileştirme İksiri', en: 'Potion of Superior Healing', enderlik: 'Nadir', tur: 'İksir', uyum: false, etki: 'İçildiğinde 8d4 + 8 can puanı iyileştirir.' },
  { ad: 'Koruma Yüzüğü', en: 'Ring of Protection', enderlik: 'Nadir', tur: 'Yüzük', uyum: true, etki: 'Zırh Sınıfına ve tüm kurtarma atışlarına +1 bonus verir.' },
  { ad: 'Büyü Saklama Yüzüğü', en: 'Ring of Spell Storing', enderlik: 'Nadir', tur: 'Yüzük', uyum: true, etki: 'Toplam 5 seviyeye kadar büyü saklar; taşıyan kişi sonradan bu büyüleri yapabilir.' },
  { ad: 'Ateş Topu Asası', en: 'Wand of Fireballs', enderlik: 'Nadir', tur: 'Asa', uyum: true, etki: '7 yük; 1 yükle 3. seviye Ateş Topu (ZD 15) atar. Şafakta 1d6+1 yük yeniler.' },
  { ad: 'Büyülü Silah (+2)', en: 'Weapon +2', enderlik: 'Nadir', tur: 'Silah', uyum: false, etki: 'Saldırı ve hasar atışlarına +2 bonus veren büyülü silah.' },
  { ad: 'Uçan Halı', en: 'Carpet of Flying', enderlik: 'Çok Nadir', tur: 'Harika Eşya', uyum: false, etki: 'Komut sözüyle havalanır; boyuta göre 9–24 m uçma hızıyla 1–4 kişi taşır.' },
  { ad: 'Yenilenme Yüzüğü', en: 'Ring of Regeneration', enderlik: 'Çok Nadir', tur: 'Yüzük', uyum: true, etki: 'En az 1 can puanın varken her 10 dakikada 1d6 can yeniler.' },
  { ad: 'Güç Asası', en: 'Staff of Power', enderlik: 'Çok Nadir', tur: 'Değnek', uyum: true, etki: 'ZS, kurtarma ve büyü saldırılarına +2 bonus; 20 yük ile çeşitli yüksek seviye büyüler.' },
  { ad: 'Büyülü Zırh (+2)', en: 'Armor +2', enderlik: 'Çok Nadir', tur: 'Zırh', uyum: false, etki: 'Zırh Sınıfına +2 bonus veren büyülü zırh.' },
  { ad: 'Büyülü Silah (+3)', en: 'Weapon +3', enderlik: 'Çok Nadir', tur: 'Silah', uyum: false, etki: 'Saldırı ve hasar atışlarına +3 bonus veren büyülü silah.' },
  { ad: 'Görünmezlik Yüzüğü', en: 'Ring of Invisibility', enderlik: 'Efsanevi', tur: 'Yüzük', uyum: true, etki: 'Eylemle görünmez olursun; saldırı veya büyü yapana dek sürer.' },
  { ad: 'Kutsal İntikamcı', en: 'Holy Avenger', enderlik: 'Efsanevi', tur: 'Silah', uyum: true, etki: '+3 büyülü kılıç; iblis ve ölümsüzlere +2d10 ışınım hasarı, 3 m aura içinde büyülere karşı kurtarma avantajı.' },
  { ad: 'Üç Dilek Yüzüğü', en: 'Ring of Three Wishes', enderlik: 'Efsanevi', tur: 'Yüzük', uyum: false, etki: '3 yük taşır; 1 yük harcayarak Dilek (Wish) büyüsü yapmanı sağlar.' },
];

export function esyaSuz({ enderlik = 'Tümü', ara = '', sadeceUyumsuz = false } = {}) {
  const q = ara.trim().toLocaleLowerCase('tr');
  return ESYALAR_SRD.filter((e) => {
    if (enderlik && enderlik !== 'Tümü' && e.enderlik !== enderlik) return false;
    if (sadeceUyumsuz && e.uyum) return false;
    if (q) {
      const m = `${e.ad} ${e.en} ${e.tur} ${e.etki}`.toLocaleLowerCase('tr');
      if (!m.includes(q)) return false;
    }
    return true;
  });
}

export function esyaSatirHtml(e) {
  return `<li><span class="rows__name">${esc(e.ad)} <span class="muted">(${esc(e.en)})</span></span><p>${esc(e.etki)} <span class="muted">(${esc(e.tur)}${e.uyum ? ' · Uyum gerektirir' : ''})</span></p><span class="rows__value">${esc(e.enderlik)}</span></li>`;
}
