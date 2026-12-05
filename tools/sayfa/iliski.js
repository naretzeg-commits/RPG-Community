import { ILISKI_DURUMLARI, ORNEK_ILISKILER, iliskiEkle, iliskiSil, iliskiMarkdown, iliskiListeHtml, iliskiSvg } from '../../assets/tools/iliski.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-iliski-v1';
$('il-durum').innerHTML = ILISKI_DURUMLARI.map((d) => `<option value="${d}">${d}</option>`).join('');

let liste = [];
try {
  const k = JSON.parse(localStorage.getItem(DEPO) || 'null');
  liste = Array.isArray(k) ? k : [...ORNEK_ILISKILER];
} catch { liste = [...ORNEK_ILISKILER]; }

function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(liste)); } catch {} }
function ciz() {
  $('il-liste').innerHTML = iliskiListeHtml(liste);
  if ($('il-svg')) $('il-svg').innerHTML = iliskiSvg(liste);
}

$('iliski-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const a = $('il-a').value.trim(), b = $('il-b').value.trim();
  if (!a || !b) { $('il-bilgi').textContent = 'İki taraf adını da yaz.'; return; }
  liste = iliskiEkle(liste, { tarafA: a, tarafB: b, durum: $('il-durum').value, not: $('il-not').value });
  kaydet();
  ciz();
  $('il-a').value = '';
  $('il-b').value = '';
  $('il-not').value = '';
  $('il-bilgi').textContent = 'İlişki kaydı eklendi.';
});

$('il-liste').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-sil]');
  if (!btn) return;
  liste = iliskiSil(liste, btn.dataset.sil);
  kaydet();
  ciz();
});

$('il-ornek').addEventListener('click', () => { liste = [...ORNEK_ILISKILER]; kaydet(); ciz(); $('il-bilgi').textContent = 'Örnek matris yüklendi.'; });
$('il-temizle').addEventListener('click', () => { liste = []; kaydet(); ciz(); $('il-bilgi').textContent = 'Matris temizlendi.'; });
$('il-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(iliskiMarkdown(liste)); $('il-bilgi').textContent = 'İlişki matrisi panoya kopyalandı.'; }
  catch { $('il-bilgi').textContent = 'Pano izni yok.'; }
});
$('il-png')?.addEventListener('click', () => {
  const svgMetin = iliskiSvg(liste);
  const blob = new Blob([svgMetin], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = 1360; c.height = 840;
    c.getContext('2d').drawImage(img, 0, 0, 1360, 840);
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = 'iliski-agi.png';
    a.click();
    URL.revokeObjectURL(url);
    $('il-bilgi').textContent = 'iliski-agi.png indirildi.';
  };
  img.src = url;
});

// Gerçek d100 Karakter & Parti Bağları Tablosu (100 özgün madde — Oturum 0)
const BAGLAR = [
  'Biriniz diğerinin hayatını eski bir pusuda kurtardı; bu borç hâlâ ödenmedi.',
  'İkiniz aynı başarısız soygundan son anda kaçtınız ve ganimeti birlikte sakladınız.',
  'Aynı ustanın veya loncanın çırağıydınız ama farklı nedenlerle ayrıldınız.',
  'Birinizin cebinde diğerinin kaybettiğini sandığı bir yadigâr duruyor.',
  'Çocuklukta aynı köyde büyüdünüz; köyün başına gelen felaketi yalnızca ikiniz biliyorsunuz.',
  'Biriniz diğerine yüklü bir kumar veya kervan borcu ödüyor.',
  'Aynı kişiye (veya düşmana) karşı gizli bir yemin ettiniz.',
  'Biriniz diğerinin gerçek kimliğini veya sakladığı sırrı yanlışlıkla öğrendi.',
  'Geçmişte rakip iki hanedanın tarafındaydınız, şimdi zorunlu müttefiksiniz.',
  'İkiniz de aynı kayıp akrabanın veya eski dostun izini sürüyorsunuz.',
  'Biriniz diğerini haksız bir suçlamadan aklayıp hapisten kurtardı.',
  'Bir handa çıkan kavgada sırt sırta dövüşüp şehirden birlikte sürüldünüz.',
  'Aynı kehanette veya lanette ikinizin de adı geçiyor.',
  'Biriniz diğerinin eski bir hatasını örtbas etti; ama izler yeniden ortaya çıkıyor.',
  'Aynı haritanın iki yarısına sahipsiniz ve tek başınıza okuyamıyorsunuz.',
  'Biriniz diğerine okuma-yazma, kılıç veya büyü temellerini öğretti.',
  'Birlikte bir tüccara eşlik ederken saldırıya uğradınız ve yalnızca ikiniz sağ çıktınız.',
  'Biriniz diğerinin kardeşi veya yakınıyla geçmişte gönül bağı kurdu.',
  'İkiniz de aynı gizemli rüyayı üç gecedir üst üste görüyorsunuz.',
  'Biriniz diğerinin bir tuzağa yakalanmasına istemeden sebep oldu.',
  'İkiniz de aynı yerel yöneticinin arananlar listesinde yan yana yer alıyorsunuz.',
  'Biriniz diğerinin iyileşmesi için nadir bir iksire tüm birikimini harcadı.',
  'Eski bir mezardan çıkardığınız mühür ikinizi birbirine bağladı.',
  'Biriniz diğerinin sessiz koruyucusu olarak tutuldu ama henüz bunu söylemedi.',
  'Aynı sahte kimlikle farklı şehirlerde iş çevirmişsiniz — şimdi fatura ikinize kesiliyor.',
  'İkiniz de aynı gizli tarikatın eski bir işaretini tanıyorsunuz.',
  'Biriniz diğerinin elindeki silahı veya zırhı kendi elleriyle onardı.',
  'Bir kış fırtınasında aynı mağaraya sığınıp son erzağınızı paylaştınız.',
  'İkiniz de aynı mektubu — farklı imzalarla — aynı sabah aldınız.',
  'Biriniz diğerine bir sır emanet etti; açılması gereken gün neredeyse geldi.',
  'Bir deniz kazasında aynı enkaz parçasına tutunarak kıyıya çıktınız.',
  'İkiniz de aynı dolandırıcı tarafından kandırıldınız ve şimdi peşindesiniz.',
  'Biriniz diğerinin ailesine ait eski bir borç senedini gizlice satın alıp yaktı.',
  'Aynı turnuvada finalde karşılaştınız; maç yarım kaldı ve rövanş hâlâ bekliyor.',
  'Biriniz diğerinin kaybolan atını veya yoldaş hayvanını bulup geri getirdi.',
  'İkiniz de aynı yasaklı kitaptan birer sayfa kopardınız.',
  'Bir salgın sırasında aynı karantina mahallesinde birlikte hayatta kaldınız.',
  'Biriniz diğerini bir düelloda yenip canını bağışladı.',
  'Aynı zengin hamiden maaş alıyorsunuz ama o ikinizi birbirinden habersiz tutmuş.',
  'Biriniz diğerinin adını bir mezar taşında gördü — bunun nedenini hâlâ çözemediniz.',
  'İkiniz de aynı eski kalenin haritasını çocukken çizmiştiniz.',
  'Biriniz diğerinin zehirli kadehini son anda devirdi.',
  'Aynı kervan baskınında farklı taraflardaydınız, sonra ateşkes yapıp kaçtınız.',
  'Biriniz diğerine ölene kadar saklaması gereken mühürlü bir zarf verdi.',
  'İkiniz de aynı gizemli yaratığın izini farklı sebeplerle sürüyorsunuz.',
  'Biriniz diğerinin sırrını satmak üzereyken son anda vazgeçti.',
  'Aynı handa üç gün mahsur kaldınız ve tüm geçmişinizi birbirinize anlattınız.',
  'Biriniz diğerinin kolundaki veya omzundaki yara izinin gerçek sebebini biliyor.',
  'İkiniz de aynı sürgün edilmiş soyluya sadakat yemini etmiştiniz.',
  'Biriniz diğerinin yerine geçip tehlikeli bir toplantıya katıldı.',
  'Aynı antik kalıntıda dokunduğunuz taş ikinizde de aynı işareti bıraktı.',
  'Biriniz diğerinin çalınan büyü kitabını veya alet çantasını geri aldı.',
  'İkiniz de aynı loncadan haksız yere kovuldunuz.',
  'Biriniz diğerinin en büyük korkusunu biliyor ama bunu hiç yüzüne vurmadı.',
  'Aynı paralı asker bölüğünün hayatta kalan son iki üyesisiniz.',
  'Biriniz diğerine çocukken bir söz verdi ve yıllar sonra bu sözü tutmaya geldi.',
  'İkiniz de aynı gizli geçidi şehrin muhafızlarından saklıyorsunuz.',
  'Biriniz diğerinin köyünü basan haydutların kimliğini yeni öğrendi.',
  'Aynı tüccar gemisinde kaçak yolcu olarak tanıştınız.',
  'Biriniz diğerinin yazdığı bir şarkıyı, şiiri veya günlüğü yanlışlıkla buldu.',
  'İkiniz de aynı büyülü eşyanın eski sahibine borçlusunuz.',
  'Biriniz diğerini bir bataklıkta veya çığ altında ölümden çekip çıkardı.',
  'Aynı yargıç tarafından aynı gün sürgüne gönderildiniz.',
  'Biriniz diğerinin sahte mühür yaptığını biliyor ve göz yumuyor.',
  'İkiniz de aynı gizemli falcının verdiği tuhaf uyarıyı ciddiye aldınız.',
  'Biriniz diğerinin kaybettiği bir kardeşine ürkütücü derecede benziyor.',
  'Aynı şenlikte birlikte büyük bir iddiayı kazanıp kasabayı terk etmek zorunda kaldınız.',
  'Biriniz diğerinin gizlice para gönderdiği yetimhaneyi veya aileyi keşfetti.',
  'İkiniz de aynı eski savaşta aynı köprüyü savundunuz.',
  'Biriniz diğerinin kılıcını veya tılsımını bir rehin dükkânından kurtardı.',
  'Aynı büyü deneyinin yan etkisinden kurtulan tek iki kişisiniz.',
  'Biriniz diğerinin düşmanıyla gizlice mektuplaşıyor — ama iyi bir niyetle.',
  'İkiniz de aynı dağ geçidinde donmaktan bir yabancının yardımıyla kurtuldunuz.',
  'Biriniz diğerinin gerçek soyadını bilen tek kişi.',
  'Aynı yeraltı mahzeninde kilitli kalıp birlikte bir çıkış kazdınız.',
  'Biriniz diğerine bir zamanlar yanlış bir bilgi verip büyük bir krize yol açtı.',
  'İkiniz de aynı kutsal emanetin sahte olduğunu fark ettiniz.',
  'Biriniz diğerinin elinden aldığı tek bir madeni parayı hâlâ uğur diye taşıyor.',
  'Aynı gece aynı hırsız tarafından soyuldunuz.',
  'Biriniz diğerini bir canavarın ininden sırtında taşıyarak çıkardı.',
  'İkiniz de aynı eski öğretmenin son vasiyetinde anılıyorsunuz.',
  'Biriniz diğerinin sırrını saklamak için kendi itibarını feda etti.',
  'Aynı kervansarayda çıkan yangında birbirinizin hayatını kurtardınız.',
  'Biriniz diğerinin aradığı kişinin nerede saklandığını biliyor ama söylemeye çekiniyor.',
  'İkiniz de aynı yasak bölgeden sağ çıkan nadir gezginlerdensiniz.',
  'Biriniz diğerinin bir zamanlar koruduğu kasabada doğdu.',
  'Aynı gizli açık artırmada aynı nesne için yarıştınız — sonra üçüncü bir kişi çaldı.',
  'Biriniz diğerinin omzundaki laneti geçici olarak bastırmayı başardı.',
  'İkiniz de aynı kâhinin kehanetindeki "iki yabancı" olduğunuzdan şüpheleniyorsunuz.',
  'Biriniz diğerinin borcunu ödemek için tehlikeli bir işe girdi.',
  'Aynı eski geminin haritasında işaretli adayı bulmaya çalışıyorsunuz.',
  'Biriniz diğerinin bir zamanlar bıraktığı silahı bulup yıllardır taşıyor.',
  'İkiniz de aynı soylu ailenin gözünden düşmüş eski danışmanlarısınız.',
  'Biriniz diğerinin gece nöbetinde uyuyakaldığını yakaladı ama kimseye söylemedi.',
  'Aynı yeraltı dövüş ringinde rakipken birlikte kaçıp ortak oldunuz.',
  'Biriniz diğerinin gizli bir mektubunu yanlışlıkla okuyup büyük bir tehlikeyi fark etti.',
  'İkiniz de aynı kayıp şehrin varlığına inanan tek iki kişisiniz.',
  'Biriniz diğerinin hayatını kurtarırken kendi en değerli eşyasını kaybetti.',
  'Aynı köprüde aynı fırtınada tanışıp yolun geri kalanını birlikte yürümeye karar verdiniz.',
  'İkiniz de aynı eski yeminin son tanıklarısınız — ve yemin bozulmak üzere.',
];
let sonBaglar = [];
function bagCiz(adet) {
  const indeksler = Array.from({ length: BAGLAR.length }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, adet);
  sonBaglar = indeksler.map((i) => ({ no: i + 1, metin: BAGLAR[i] }));
  const ul = $('il-bag-liste');
  if (ul) ul.innerHTML = sonBaglar.map((x) => `<li><span class="rows__name">d100 · #${x.no}</span><p>${x.metin}</p></li>`).join('');
}
$('il-bag-1')?.addEventListener('click', () => bagCiz(1));
$('il-bag-4')?.addEventListener('click', () => bagCiz(4));
$('il-bag-kopya')?.addEventListener('click', async () => {
  if (!sonBaglar.length) bagCiz(4);
  try { await navigator.clipboard.writeText(sonBaglar.map((x) => `- (#${x.no}) ${x.metin}`).join('\n')); $('il-bilgi').textContent = 'Karakter bağları kopyalandı.'; } catch {}
});
bagCiz(2);
ciz();
