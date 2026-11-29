// Atasözleri: halk malı sözler, anlamları kısa ve yalındır. Masa için sahne kıvılcımı olarak kullanılır; kanca yazmak GM'e aittir.

export const ATASOZLERI = [
  { metin: 'Ak akçe kara gün içindir.', anlam: 'Birikim, zor günlerde işe yarar.', tema: 'Para' },
  { metin: 'Damlaya damlaya göl olur.', anlam: 'Küçük birikimler zamanla büyük sonuç verir.', tema: 'Sabır' },
  { metin: 'Sabreden derviş muradına ermiş.', anlam: 'Sabırla beklemek, istenene ulaştırır.', tema: 'Sabır' },
  { metin: 'Üzüm üzüme baka baka kararır.', anlam: 'İnsan, çevresindekilerden etkilenir.', tema: 'Çevre' },
  { metin: 'Bir elin nesi var, iki elin sesi var.', anlam: 'Birlikte yapılan iş daha güçlü olur.', tema: 'Birlik' },
  { metin: 'Komşu komşunun külüne muhtaçtır.', anlam: 'İnsanlar birbirine ihtiyaç duyar.', tema: 'Birlik' },
  { metin: 'Ayağını yorganına göre uzat.', anlam: 'Gücüne ve imkânına göre davran.', tema: 'Ölçü' },
  { metin: 'Akıl akıldan üstündür.', anlam: 'Başkalarının fikrine danışmak iyidir.', tema: 'Akıl' },
  { metin: 'Bin bilsen de bir bilene danış.', anlam: 'Bilgili olsan da işin ehline sor.', tema: 'Akıl' },
  { metin: 'Dost acı söyler.', anlam: 'Gerçek dost, yanlışı yüzüne söyler.', tema: 'Dostluk' },
  { metin: 'El elin eşeğini türkü çağırarak arar.', anlam: 'Başkasının derdini kimse sahibi kadar önemsemez.', tema: 'Dert' },
  { metin: 'Ateş düştüğü yeri yakar.', anlam: 'Acıyı en çok başına gelen çeker.', tema: 'Dert' },
  { metin: 'Gülü seven dikenine katlanır.', anlam: 'Sevdiğin şeyin zorluğuna da katlanmalısın.', tema: 'Bedel' },
  { metin: 'İyilik yap denize at, balık bilmezse Halik bilir.', anlam: 'İyiliği karşılık beklemeden yap.', tema: 'İyilik' },
  { metin: 'Her işte bir hayır vardır.', anlam: 'Kötü görünen durumun bir iyi yanı olabilir.', tema: 'Umut' },
  { metin: 'Atı alan Üsküdar\'ı geçti.', anlam: 'Fırsat kaçtıktan sonra yapılacak bir şey kalmaz.', tema: 'Fırsat' },
  { metin: 'Tatlı dil yılanı deliğinden çıkarır.', anlam: 'Yumuşak ve güzel konuşmak zor işleri bile başarır.', tema: 'Söz' },
  { metin: 'Sakla samanı, gelir zamanı.', anlam: 'Bugün gereksiz görünen şey ileride işe yarar.', tema: 'İhtiyat' },
  { metin: 'Sütten ağzı yanan yoğurdu üfleyerek yer.', anlam: 'Bir kez zarar gören, her şeyde temkinli davranır.', tema: 'İhtiyat' },
  { metin: 'Taşıma su ile değirmen dönmez.', anlam: 'Sürekli dışarıdan gelen yardımla iş yürümez.', tema: 'Bağımsızlık' },
  { metin: 'Bir musibet bin nasihatten yeğdir.', anlam: 'Başa gelen kötü olay, öğütten daha iyi öğretir.', tema: 'Ders' },
  { metin: 'Çok yaşayan bilmez, çok gezen bilir.', anlam: 'Bilgi, yaşla değil gezip görmeyle edinilir.', tema: 'Yolculuk' },
  { metin: 'Kervan yolda düzülür.', anlam: 'İşe başla, eksikler yürürken tamamlanır.', tema: 'Yolculuk' },
  { metin: 'Ağaç yaşken eğilir.', anlam: 'Eğitim küçük yaşta kolay olur.', tema: 'Eğitim' },
  { metin: 'Ne ekersen onu biçersin.', anlam: 'Yaptığının karşılığını görürsün.', tema: 'Sonuç' },
  { metin: 'Yalancının mumu yatsıya kadar yanar.', anlam: 'Yalan uzun süre saklanamaz.', tema: 'Yalan' },
  { metin: 'Misafir umduğunu değil, bulduğunu yer.', anlam: 'Konuk, ev sahibinin imkânıyla yetinir.', tema: 'Konukseverlik' },
  { metin: 'Tilkinin dönüp dolaşıp geleceği yer kürkçü dükkânıdır.', anlam: 'Hileyle yaşayan, sonunda kendi zararına varır.', tema: 'Hile' },
  { metin: 'Dağ dağa kavuşmaz, insan insana kavuşur.', anlam: 'Ayrı düşenler, bir gün yeniden buluşabilir.', tema: 'Kavuşma' },
  { metin: 'Kaz gelen yerden tavuk esirgenmez.', anlam: 'Büyük kazanç için küçük harcamadan kaçınılmaz.', tema: 'Para' },
];

export const TEMALAR = ['Tümü', ...[...new Set(ATASOZLERI.map((a) => a.tema))].sort((a, b) => a.localeCompare(b, 'tr'))];

// Masaya taşırken: sözün anlamını sahnede yorumlatan genel sorular (hikâye uydurmaz)
export const MASA_SORULARI = [
  'Bu söz sahnede hangi karakterin ağzından çıkar, kime söylenir?',
  'Bu söze karşı çıkan bir karakter ne der?',
  'Sözün tersi doğru çıksa ne olur?',
  'Bu söz bir tabela, bir türkü ya da bir lonca kuralı olarak karşınıza çıksa nerede olurdu?',
  'Bu sözü hangi karakter yanlış anlar ve bedelini öder?',
];

const KATLA = { ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' };
const duz = (s) => String(s ?? '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => KATLA[c]).toLowerCase();

export function suz(tema = 'Tümü', sorgu = '') {
  const q = duz(sorgu).trim();
  return ATASOZLERI.filter((a) => (tema === 'Tümü' || a.tema === tema) && (!q || duz(`${a.metin} ${a.anlam} ${a.tema}`).includes(q)));
}

export const rastgeleSoz = (liste = ATASOZLERI, rng = Math.random) => liste[Math.floor(rng() * liste.length)];
export const rastgeleSoru = (rng = Math.random) => MASA_SORULARI[Math.floor(rng() * MASA_SORULARI.length)];
