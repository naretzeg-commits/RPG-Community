// D&D 5e SRD 5.1 (CC BY 4.0) 14 durum ve 6 yorgunluk seviyesi kartları.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const DURUMLAR_SRD = [
  { ad: 'Körleşmiş (Blinded)', etki: 'Görme gerektiren tüm yetenek testlerinde otomatik başarısız olur. Saldırı atışları dezavantajlıdır; ona karşı yapılan saldırılar avantajlıdır.' },
  { ad: 'Büyülenmiş (Charmed)', etki: 'Kendisini büyüleyene saldıramaz veya zararlı büyü/etki hedefleyemez. Büyüleyen kişi ona karşı sosyal yetenek testlerinde avantajlıdır.' },
  { ad: 'Sağırlaşmış (Deafened)', etki: 'Duyamaz ve işitme gerektiren tüm yetenek testlerinde otomatik başarısız olur.' },
  { ad: 'Korkmuş (Frightened)', etki: 'Korku kaynağı görüş alanındayken yetenek testleri ve saldırı atışları dezavantajlıdır. Kendi isteğiyle korku kaynağına yaklaşamaz.' },
  { ad: 'Yakalanmış (Grappled)', etki: 'Hızı 0 olur ve hız artıran bonuslardan yararlanamaz. Yakalayan iş göremez kalırsa veya yaratık menzilden uzaklaştırılırsa durum biter.' },
  { ad: 'İş Göremez (Incapacitated)', etki: 'Eylem veya tepki alamaz.' },
  { ad: 'Görünmez (Invisible)', etki: 'Büyü veya özel duyu olmadan görülmesi imkânsızdır; gizlenmek için tamamen örtülü sayılır. Saldırıları avantajlı, ona karşı saldırılar dezavantajlıdır.' },
  { ad: 'Felçli (Paralyzed)', etki: 'İş göremez, hareket edemez ve konuşamaz. Güç ve Çeviklik kurtarma atışlarında otomatik başarısız olur. Ona karşı saldırılar avantajlıdır; 1,5 m içinden isabet eden saldırı kritik sayılır.' },
  { ad: 'Taşlaşmış (Petrified)', etki: 'Taşıdığı cansız eşyalarla birlikte katı maddeye dönüşür; ağırlığı 10 katına çıkar, yaşlanmaz. İş göremez, tüm hasarlara dirençlidir, zehir ve hastalığa bağışıktır. Güç/Çeviklik kurtarmaları otomatik başarısız.' },
  { ad: 'Zehirlenmiş (Poisoned)', etki: 'Saldırı atışlarında ve yetenek testlerinde dezavantajlıdır.' },
  { ad: 'Yere Serilmiş (Prone)', etki: 'Yalnızca sürünerek hareket edebilir (kalkmak hızın yarısını harcar). Kendi saldırıları dezavantajlıdır. 1,5 m içindeki saldırganlar ona avantajlı, daha uzaktakiler dezavantajlı saldırır.' },
  { ad: 'Kısıtlanmış (Restrained)', etki: 'Hızı 0 olur. Saldırı atışları ve Çeviklik kurtarmaları dezavantajlıdır; ona karşı yapılan saldırılar avantajlıdır.' },
  { ad: 'Sersemlemiş (Stunned)', etki: 'İş göremez, hareket edemez ve yalnızca kekeleyerek konuşabilir. Güç ve Çeviklik kurtarmalarında otomatik başarısız olur; ona karşı saldırılar avantajlıdır.' },
  { ad: 'Bilinçsiz (Unconscious)', etki: 'İş göremez, hareket edemez, konuşamaz, çevresinin farkında değildir. Elindekini bırakır ve yere serilir. Güç/Çeviklik kurtarmaları otomatik başarısız; ona karşı saldırılar avantajlı ve 1,5 m içinden isabet edenler kritiktir.' },
];

export const YORGUNLUK = [
  { seviye: 1, etki: 'Yetenek testlerinde dezavantaj' },
  { seviye: 2, etki: 'Hız yarıya iner' },
  { seviye: 3, etki: 'Saldırı atışlarında ve kurtarma atışlarında dezavantaj' },
  { seviye: 4, etki: 'Azami can puanı yarıya iner' },
  { seviye: 5, etki: 'Hız 0 olur' },
  { seviye: 6, etki: 'Ölüm' },
];

export function durumSuz(ara = '') {
  const q = ara.trim().toLocaleLowerCase('tr');
  if (!q) return DURUMLAR_SRD;
  return DURUMLAR_SRD.filter((d) => `${d.ad} ${d.etki}`.toLocaleLowerCase('tr').includes(q));
}

export function durumKartHtml(liste = DURUMLAR_SRD) {
  return `<article class="rapor">
<h1>D&amp;D 5e SRD Durum ve Yorgunluk Kartı</h1>
<p>Masa başı hızlı başvuru (SRD 5.1, CC BY 4.0). Her durum etkisini doğrudan uygulanacak biçimde özetler.</p>
<h2>14 temel durum</h2>
<ul>${liste.map((d) => `<li><b>${esc(d.ad)}:</b> ${esc(d.etki)}</li>`).join('')}</ul>
<h2>Yorgunluk seviyeleri (kümülatif)</h2>
<ul>${YORGUNLUK.map((y) => `<li><b>Seviye ${y.seviye}:</b> ${esc(y.etki)}.</li>`).join('')}</ul>
<p><small>Uzun dinlenme, yeterli yiyecek ve su varsa yorgunluğu 1 seviye azaltır.</small></p>
</article>`;
}
