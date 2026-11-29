// Pathfinder 2e (ORC lisanslı Remaster) Türkçe başlangıç rehberi ve 30 temel terim sözlüğü.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const PF2E_TERIMLER = [
  { tr: 'Üç Eylem Ekonomisi', en: 'Three-Action Economy', aciklama: 'Her karakter kendi turunda 3 eylem ve 1 tepki alır; hareket, saldırı, büyü ve kalkan kaldırma bu 3 eylemden harcanır.' },
  { tr: 'Çoklu Saldırı Cezası', en: 'Multiple Attack Penalty (MAP)', aciklama: 'Aynı turdaki 2. saldırı -5 (-4 çevik silahla), 3. ve sonraki saldırılar -10 (-8 çevik silahla) ceza alır.' },
  { tr: 'Başarı Dereceleri', en: 'Four Degrees of Success', aciklama: 'Kritik Başarı (ZD+10), Başarı (ZD ve üstü), Başarısızlık (ZD altı), Kritik Başarısızlık (ZD-10).' },
  { tr: 'Doğal 20 / Doğal 1', en: 'Natural 20 / Natural 1', aciklama: 'Doğal 20 başarı derecesini bir basamak yukarı, Doğal 1 bir basamak aşağı kaydırır.' },
  { tr: 'Uzmanlık Basamakları', en: 'Proficiency Ranks (TEML)', aciklama: 'Eğitimsiz (+0), Eğitimli (Seviye+2), Uzman (Seviye+4), Usta (Seviye+6), Efsanevi (Seviye+8).' },
  { tr: 'Soy', en: 'Ancestry', aciklama: 'Karakterin türü (İnsan, Elf, Cüce, Goblin vb.); başlangıç canı, hız ve soy hünerlerini belirler.' },
  { tr: 'Miras', en: 'Heritage', aciklama: 'Soyun alt kolu (ör. Mağara Cücesi); 1. seviyede ek bir doğal özellik verir.' },
  { tr: 'Geçmiş', en: 'Background', aciklama: 'Karakterin maceradan önceki mesleği; iki nitelik artışı, bir beceri ve bir beceri hüneri kazandırır.' },
  { tr: 'Hüner', en: 'Feat', aciklama: 'Karakteri özelleştiren seçilebilir yetenekler: Soy, Sınıf, Beceri ve Genel hünerler olarak ayrılır.' },
  { tr: 'Etiket', en: 'Trait', aciklama: 'Kuralın nasıl çalıştığını belirleyen anahtar sözcük (Saldırı, Konsantrasyon, Büyü, Zihinsel vb.).' },
  { tr: 'Tepki', en: 'Reaction', aciklama: 'Başkasının turunda tetikleyici bir olay olduğunda kullanılan özel eylem (tur başına 1 adet).' },
  { tr: 'Serbest Eylem', en: 'Free Action', aciklama: 'Üç eylem havuzundan harcamadan yapılan, genelde tetikleyiciye bağlı eylem.' },
  { tr: 'Etkinlik', en: 'Activity', aciklama: 'İki veya üç eylemi birden harcayan bileşik hareket (ör. çoğu büyü 2 eylemlik etkinliktir).' },
  { tr: 'Kalkan Kaldırma', en: 'Raise a Shield', aciklama: '1 eylemle kalkanın Zırh Sınıfı bonusunu bir sonraki turuna kadar etkinleştirme.' },
  { tr: 'Kalkan Bloğu', en: 'Shield Block', aciklama: 'Kalkan kalkıkken tepki harcayarak gelen hasarın bir kısmını kalkanın sertliğiyle karşılama.' },
  { tr: 'Hazırlıksız', en: 'Off-Guard', aciklama: 'Hedefin Zırh Sınıfına -2 durum cezası veren koşul (kuşatma, yere düşme vb. ile oluşur).' },
  { tr: 'Kuşatma', en: 'Flanking', aciklama: 'İki müttefikin düşmanın karşılıklı iki yanında durarak onu Hazırlıksız bırakması.' },
  { tr: 'Korkmuş', en: 'Frightened (X)', aciklama: 'Tüm zarlara ve ZD\'lere -X durum cezası; her turun sonunda değer 1 azalır.' },
  { tr: 'Hasta', en: 'Sickened (X)', aciklama: 'Tüm zarlara ve ZD\'lere -X ceza; iyileşmek için 1 eylemle Dayanıklılık testi gerekir.' },
  { tr: 'Yavaşlamış', en: 'Slowed (X)', aciklama: 'Tur başında alınan 3 eylemden X tanesini kaybetme.' },
  { tr: 'Hızlanmış', en: 'Quickened', aciklama: 'Tur başında belirtilen amaç için kullanılabilecek +1 ek eylem kazanma.' },
  { tr: 'Odak Büyüsü', en: 'Focus Spell', aciklama: 'Sınıfa özgü özel büyü; Odak Puanı harcar ve 10 dakikalık Odaklanma (Refocus) ile yenilenir.' },
  { tr: 'Keşif Modu', en: 'Exploration Mode', aciklama: 'Savaş dışı dakikalık akış; her oyuncu Kalkan Kaldır, İz Sür, Büyü Ara gibi bir etkinlik seçer.' },
  { tr: 'Yaraları Sar', en: 'Treat Wounds', aciklama: 'Tıp becerisiyle savaş dışında 10 dakikada can iyileştirme; PF2e\'de temel iyileşme yöntemidir.' },
  { tr: 'Ölmekte', en: 'Dying (1–4)', aciklama: 'Can 0\'a inince başlar; her tur toparlanma testi atılır, 4\'e ulaşınca karakter ölür.' },
  { tr: 'Yaralı', en: 'Wounded (X)', aciklama: 'Ölmekte durumundan kurtulunca 1 artar; tekrar 0 cana düşersen Ölmekte değeri Yaralı kadar yüksek başlar.' },
  { tr: 'Kahramanlık Puanı', en: 'Hero Point', aciklama: 'Oturum başında 1 verilir; zar tekrarlamak veya ölümü engellemek için harcanır.' },
  { tr: 'Karşılaşma Bütçesi', en: 'Encounter Budget', aciklama: '4 kişilik grupta Düşük (60 XP), Orta (80 XP), Zor (120 XP), Aşırı (160 XP) hedefleriyle kesin denge sağlar.' },
  { tr: 'Nitelik Düzenleyicisi', en: 'Attribute Modifier', aciklama: 'Remaster sürümünde 10–18 ham puan yerine doğrudan +0, +1, +2, +3, +4 düzenleyicisi yazılır.' },
  { tr: 'ORC Lisansı', en: 'Open RPG Creative License', aciklama: 'Paizo ve birçok yayıncının desteklediği, Pathfinder 2e Remaster kurallarını açık erişimli kılan lisans.' },
];

export function pf2eSuz(ara = '') {
  const q = ara.trim().toLocaleLowerCase('tr');
  if (!q) return PF2E_TERIMLER;
  return PF2E_TERIMLER.filter((t) => `${t.tr} ${t.en} ${t.aciklama}`.toLocaleLowerCase('tr').includes(q));
}

export function pf2eSatirHtml(t) {
  return `<li><span class="rows__name">${esc(t.tr)}</span><p>${esc(t.aciklama)}</p><span class="rows__value">${esc(t.en)}</span></li>`;
}
