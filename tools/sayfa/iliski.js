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

// d100 Karakter & Parti Bağları (Oturum 0)
const BAGLAR = [
  'Biriniz diğerinin hayatını eski bir pusuda kurtardı; bu borç hâlâ ödenmedi.',
  'İkiniz aynı başarısız soygundan son anda kaçtınız ve ganimeti birlikte sakladınız.',
  'Aynı ustanın veya loncanın çırağıydınız ama farklı nedenlerle ayrıldınız.',
  'Birinizin cebinde diğerinin kaybettiğini sandığı bir yadigâr duruyor.',
  'Çocuklukta aynı köyde büyüdünüz; köyün başına gelen felaketi yalnızca ikiniz biliyorsunuz.',
  'Biriniz diğerine yüklü bir kumar veya kervan borcu ödüyor.',
  'Aynı kişiye (veya düşmana) karşı gizli bir yemin ettiniz.',
  'Biriniz diğerinin gerçek kimliğini veya sakladığı sırrı yanlışlıkla öğrendi.',
  'Geçmişte rakip iki hanedanın/loncanın tarafındaydınız, şimdi zorunlu müttefiksiniz.',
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
  'Biriniz diğerinin bir canavara veya tuzağa yakalanmasına istemeden sebep oldu.',
  'İkiniz de aynı yerel yöneticinin arananlar listesinde yan yana yer alıyorsunuz.',
  'Biriniz diğerinin iyileşmesi için nadir bir iksire tüm birikimini harcadı.',
  'Eski bir mezardan çıkardığınız mühür ikinizi birbirine bağladı.',
  'Biriniz diğerinin sessiz koruyucusu olarak tutuldu ama henüz bunu söylemedi.',
  'Aynı sahte kimlikle farklı şehirlerde iş çevirmişsiniz — şimdi fatura ikinize kesiliyor.',
  'İkiniz de aynı gizli tarikatın eski bir işaretini tanıyorsunuz.',
  'Biriniz diğerinin elindeki silahı veya zırhı kendi elleriyle dövdü/onardı.',
  'Bir kış fırtınasında aynı mağaraya sığınıp son erzağınızı paylaştınız.',
  'İkiniz de aynı mektubu — farklı imzalarla — aynı sabah aldınız.',
  'Biriniz diğerine bir sır emanet etti; açılması gereken gün neredeyse geldi.',
];
let sonBaglar = [];
function bagCiz(adet) {
  const havuz = [...BAGLAR].sort(() => Math.random() - 0.5).slice(0, adet);
  sonBaglar = havuz.map((b) => ({ no: 1 + Math.floor(Math.random() * 100), metin: b }));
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
