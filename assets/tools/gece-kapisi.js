// Gece Kapısı — ayrıştırılmış oyun istemcisi
import { GECE_KAPISI_INK, GECE_KAPISI_BELGELER, GECE_KAPISI_CAPRAZ, GECE_KAPISI_BEKLEME, KARAKTER_META, rastgeleGeceSec } from './gece-kapisi-ink.js?v=23';
import {
  GECMISLER,
  BECERI_ADLARI,
  KANAL_BECERI,
  ZORLUK_ADLARI,
  SELIM_P1_SAHNE,
  akislariOlustur,
  etkinOlasilik,
  gecmisBul,
  islemIdUret,
  kayitliIslemCoz,
  seviyeEtiketi,
  genelBasarisizMetni,
  riskliTekrarUygunMu,
  metanetKontrolu,
  HANCI_SIRRI_KAYNAKLAR,
  gerilimOlayiUygunMu,
  ogrenenTaklitciKontrol,
  gecelerArasiBagKontrol,
} from './gece-kapisi-motor.js?v=6';
import {
  KADRO_P3,
  KARAKTER_SOHBET,
  KARAKTER_SINAMA_TEPKI,
  OCAK_SOHBET,
  HAN_KAYIT_DEFTERI,
  KUSATMA_GECELERI,
  OCAK_IKILI_SOHBET,
  UN_TEPKILERI,
  GECMIS_IZLERI,
  canliTanikliklariAl,
  ifadeleriEslestir,
} from './gece-kapisi-kadro.js?v=21';
import { inkOykusuBaslat } from './oyun-ink.js';
import { pixiSahneKur } from './oyun-pixi.js?v=4';
import { vizorDenetleyiciKur } from './gece-kapisi-vizor.js?v=12';
import { pencereMotoruKur, ocakAtesiKur } from './gece-kapisi-pencere.js?v=5';
import { zarlar, zarAlani, zarCizici, zarYuvarla } from './oyun-zari.js';
import { ortamAyarla, ortamDurdur, ortamSessizlik, icSesStereoTon, miriltiKonus, miriltiDurdur, gerilimAyarla, klostrofobiAyarla, kulakCinlamasiCal, buzKazimaCal, tebesirSesiCal, tuzSerpmeCal, aynaCatlamaCal, kandilParlamaCal, kibritSurtmeCal, analogStatikCal, bantTakilmaCal, yanlisFrekansCal, gecikmeliYankiCal, donukSessizlikVurgusuCal, kozmikUcurumCal, bakirTasCal, cepSaatiCal, yankiSesCal, kapiRitmiCal, surguSesiCal, kibritSesiCal, foleyCal, sinemaSars, kalpAtisiCal, fisiltiCal, kapiKirilmaCal, sesPaketiYukle, sesPaketiHazirMi, geceDarkAmbientAyarla, kapiBasinciAyarla } from './oyun-sinema.js?v=18';

const $ = (id) => document.getElementById(id);
const haptik = (p) => { try { navigator.vibrate?.(p); } catch {} };
const SES_RENK = { 'ŞÜPHE': '#8aa4b8', 'İÇGÜDÜ': '#c26b5c', 'VİCDAN': '#8fa88b', 'ESKİ BİLGİ': '#c8a872' };
const SES_PAN = { 'ŞÜPHE': -0.55, 'İÇGÜDÜ': 0.55, 'VİCDAN': -0.35, 'ESKİ BİLGİ': 0.35 };
const SONLAR_DEPO = 'rpgcommunity-gece-kapisi-sonlar-v1';
const ALBUM_DEPO = 'rpgcommunity-gece-kapisi-album-v1';
const TALIMAT_DEPO = 'rpgcommunity-gece-kapisi-talimat-v1';
const BASARIM_DEPO = 'rpgcommunity-gece-kapisi-basarim-v1';
const BASARIMLAR = [
  { id: 'ilk_safak', ad: 'İlk Şafak', aciklama: 'İlk kez şafağa sağ ulaş.' },
  { id: 'kusursuz_nobet', ad: 'Kusursuz Nöbet', aciklama: 'Hiç masum kovmadan ve taklitçi almadan geceyi bitir.' },
  { id: 'onyargiyi_kirdin', ad: 'Önyargıyı Kırdın', aciklama: 'Ocak Başı’nda Ebe Zübeyde’yi savun.' },
  { id: 'buzun_altina_baktin', ad: 'Buzun Altına Baktın', aciklama: 'Deli Bekir’in külahını çıkarmasına izin ver.' },
  { id: 'sirene_direndin', ad: 'Sirene Direndin', aciklama: 'Gelin Leyla taklitçiyken onu kapıda kilitle.' },
  { id: 'kor_yildiz', ad: 'Kör Yıldızın Uyanışı', aciklama: '6. Gizli Kozmik Son’u keşfet.' },
  { id: 'bos_ocak', ad: 'Yalnızlık Öldürür', aciklama: 'Kimseyi içeri almadan geceyi bitirmeyi dene.' },
  { id: 'tekrar_yakaladin', ad: 'Ezber Bozuldu', aciklama: 'Doğal sıkıştırmayla bir taklitçinin ezberini yakala.' },
  { id: 'dervis_dostu', ad: 'Asanın Sesi', aciklama: 'Kör Derviş’i içeri alıp eşik uyarısını duy.' },
  { id: 'uc_gece', ad: 'Geçidin Efendisi', aciklama: '3. Gece Kış Kuşatması’nı zaferle bitir.' },
];
const TUM_SONLAR_META = [
  { ad: 'Geçidin Yeni Hancısı', ipucu: '2. veya 3. gecede gerçek hancıyı içeri alıp şafağa ulaş.' },
  { ad: 'Şafak Tanığı', ipucu: 'İnsanları kurtarıp taklitçileri dışarıda tutarak şafağı gör.' },
  { ad: 'Kanlı Eşik', ipucu: 'Uyanık bir yolcunun içerideki taklitçiyi durdurduğu geceyi yaşa.' },
  { ad: 'Kör Yıldızın Uyanışı', ipucu: 'En az 2 derin kozmik iz (lore veya Deli Bekir vizyonu) toplayıp şafağa ulaş.' },
  { ad: 'Boş Ocak', ipucu: 'Gece boyunca hiç kimseyi içeri almadan yalnız kalmayı dene.' },
  { ad: 'İçerideki Ses', ipucu: 'Bir taklitçiyi içeri alıp sabaha kadar durduramadan nöbeti bitir.' },
];
const SON_GECE_DEPO = 'rpgcommunity-gece-kapisi-son-gece-v1';
const REKOR_DEPO = 'rpgcommunity-gece-kapisi-rekor-v1';
const NOBET_DEPO = 'rpgcommunity-gece-kapisi-nobet-v1';
const GECELER_DEPO = 'rpgcommunity-gece-kapisi-geceler-v1';
const NOBET_SURUM = 1;

function gecitKaydiOlustur(sonAd, vars) {
  const liste = aktifZiyaretciler();
  const kurtarilan = liste.filter((z) => Boolean(vars?.[`${z.key}_iceride`]) && !Boolean(vars?.[`${z.key}_taklit`])).length;
  const gecmisAd = aktifGecmis?.ad || 'Gece Bekçisi';
  const geceNo = geceDagilim?.geceNo || (geceDagilim?.ikinciGece ? 2 : 1);
  const gunEtiket = `${14 + geceNo}. Kış Sabahı · ${geceNo}/3 Gece`;
  if (sonAd === 'Boş Ocak') {
    return `${gunEtiket}: Hanın kapısı dışarıdan parçalanmış bulundu. Ocak buz tutmuştu; ${gecmisAd.toLowerCase()} geceyi tek başına geçirmeye kalkışmış.`;
  }
  if (sonAd === 'İçerideki Ses') {
    return `${gunEtiket}: Sabah kervanı handan duman tüttüğünü gördü ama içeride kimseyi bulamadı. Sürgü sağlamdı; ne olduysa içeride olmuş.`;
  }
  if (sonAd === 'Kanlı Eşik') {
    return `${gunEtiket}: Eşikte barut isi ve kurumuş izler vardı. ${gecmisAd} ile içerideki silahlı yolcu şafağı zor çıkardı; ${kurtarilan} yolcu hayatta kaldı.`;
  }
  if (sonAd === 'Nöbeti devret') {
    return `${gunEtiket}: Nöbet defteri yarıda bırakılmış, kandil masada sönmüştü. ${gecmisAd} sabah kervanıyla geçitten indi.`;
  }
  if (geceNo === 3) {
    const hafiza = geceHafizaOku();
    const toplamKurtarilan = Number(hafiza?.toplamKurtarilan || 0);
    return `${gunEtiket} · Kış Kuşatması Bitti: Üç gecenin ardından tipi dindi, geçit açıldı. ${gecmisAd} kuşatma boyunca ${Math.max(kurtarilan, toplamKurtarilan)} yolcuyu sağ çıkardı.`;
  }
  return `${gunEtiket}: Tipi dindiğinde hanın kapısı sağlamdı. ${gecmisAd} şafağa ${kurtarilan} sağ yolcuyla çıktı; geçit halkı o geceyi uzun süre konuştu.`;
}
const azHareket = () => document.documentElement.classList.contains('az-hareket') || matchMedia('(prefers-reduced-motion: reduce)').matches;

let oyun = null;
let pixiOrnek = null;
const vizor = vizorDenetleyiciKur({
  kapEl: $('gk-vizor-kap'),
  canvasEl: $('gk-vizor-canvas'),
  videoEl: $('gk-vizor-video'),
  etiketEl: $('gk-vizor-etiket'),
  portreImgEl: $('gk-portre'),
  azHareketFn: azHareket,
});
$('gk-vizor-kapat')?.addEventListener('click', () => vizor.durdur());

let delikAcikMi = false;
let ocakKriziGecildi = false;
let ocakHarlandi = false;
let aktifSekme = 'konus';
let kapiModuAktif = false;
const beklemeNotuVakitler = new Set();
const pencereBakilanVakitler = new Set();

// 4 Özgün Anadolu-Lovecraftian Eşik Sınaması
const ESIK_SINAMALARI = {
  el: {
    ad: 'Kaynar Bakır Tas',
    kisa: 'Bakır Tas',
    replik: '“Al şu kaynar tası, elini biraz ısıt.”',
    ses: () => bakirTasCal(sesAcik),
    insan: 'Tası tutar tutmaz elini çekti. Parmağı kızarmış, sıcak buhar yüzünü ıslattı. İçindeki tuz dibe çöktü.',
    taklit: 'Kaynar bakırı avuçladı. Hiç kıpırdamadı. Parmaklarının değdiği yerde ince bir kırağı yürüdü, tuz yüzeyde burkulup toplandı.',
    yaniltici: 'Eli donmuş gibi kımıldamadı. Ayazdan mı hissizleşti yoksa başka bir şey mi, belli olmuyor.',
    basarisiz: 'Buhar bir an önünü kapattı. Parmakları tasa nasıl değdi göremedin.',
  },
  goz: {
    ad: 'Kurmalı Cep Saati',
    kisa: 'Cep Saati',
    replik: '“Gözünü kapa. Saate bakmadan on saniye say.”',
    ses: () => cepSaatiCal(sesAcik),
    insan: 'Sesi titriyor. Altıda nefes aldı, yediyle sekizi karıştırdı. Çabuk sayıp bitirdi.',
    taklit: 'Aralıklar hiç şaşmadı, sanki bir çark dönüyor. Yedi, sekiz, iki dedi. O an elindeki saatin yelkovanı bir diş geri attı.',
    yaniltici: 'Rüzgâr uğultusu saatin sesini yuttu. Doğru mu saydı şaştı mı anlayamadın.',
    basarisiz: 'Kandil kadrana vurdu, yelkovanı kaçırdın.',
  },
  nefes: {
    ad: 'Yarım Ağıt & Yankı',
    kisa: 'Yarım Ağıt',
    replik: '“Geçit ağıdının yarısını okuyacağım, gerisini sen getir.”',
    ses: () => yankiSesCal(sesAcik),
    insan: 'Bir duraksadı. Sonra kısık, kırık bir sesle mırıldandı, son mısrada sesi çatladı.',
    taklit: 'Gerisini getirmedi. Senin okuduğun satırı yarım saniye sonra birebir senin sesinle tekrarladı. Boğazının dibinden daha kalın ikinci bir ses karıştı.',
    yaniltici: 'Kapı aralığından rüzgâr ıslık çaldı. Ses ona mı ait, geçitten mi dönüyor seçemedin.',
    basarisiz: 'Tipi sesi dağıttı, tonu yakalayamadın.',
  },
  golge: {
    ad: 'Kandil & Ters Gölge',
    kisa: 'Ters Gölge',
    replik: '“Kıpırdama. Kandili sola alıyorum.”',
    ses: () => kandilParlamaCal(sesAcik),
    insan: 'Kandili çevirince gölgesi de karşı duvara doğru döndü. Çizmelerinin dibinde erimiş kar var.',
    taklit: 'Kandil sola gitti ama gölgesi sağa yatmaya devam etti. Omzunun arkasında fazla bir eklem kıvrıldı, sonra düzeldi.',
    yaniltici: 'Alev rüzgârda iki yana yattı, gölgesi duvarda dağıldı. Net bir şey görünmüyor.',
    basarisiz: 'Rüzgâr fitili az daha söndürüyordu, gölgeyi seçemedin.',
  },
};

const SINAMA_TERCIH_DEPO = 'gk_en_cok_sinama_v1';
function sinamaTercihKaydet(kanal) {
  if (!kanal) return;
  try {
    const ham = JSON.parse(localStorage.getItem(SINAMA_TERCIH_DEPO) || '{}');
    ham[kanal] = (Number(ham[kanal]) || 0) + 1;
    localStorage.setItem(SINAMA_TERCIH_DEPO, JSON.stringify(ham));
  } catch {}
}
function ogrenilenSinamaAl() {
  try {
    const ham = JSON.parse(localStorage.getItem(SINAMA_TERCIH_DEPO) || '{}');
    let en = '', max = 0;
    for (const [k, v] of Object.entries(ham)) {
      if (Number(v) > max) { max = Number(v); en = k; }
    }
    return max >= 2 ? en : '';
  } catch { return ''; }
}
const OGRENEN_TAKLIT_METIN = {
  el: 'Kaynar bakır tasa parmağını uzattı, ilk an yanmış gibi elini geri çekti — ama acı sesi yarım saniye geç çıktı. Sanki bu sınamayı geçen geceden ezberlemiş gibi.',
  goz: 'Cep saatine bakıp saniyeleri düzgün saymaya başladı; tam üçüncü tikte dudakları kıpırdamadan bir diş geriden tekrar etti. Taklit ediyor ama ritmi kaçırıyor.',
  nefes: 'Ağıdın ikinci yarısını ezbere, neredeyse kusursuz okudu — ama son kelimede boğazının altından senin sesin sızdı.',
  golge: 'Kandili çevirince gölgesi ilk an doğru yöne düştü; yarım saniye sonra omuz çizgisi duvarda kıpırdamadan kaldı. Işığa uymaya çalışıyor.',
};

function sinamaMetniAl(karakter, kanal, { taklitMi = false, yanilticiMi = false, vakit = 0 } = {}) {
  const sinama = ESIK_SINAMALARI[kanal];
  if (!sinama) return '';
  if (yanilticiMi) return sinama.yaniltici;
  /* V4 Paket D: 2. ve 3. Gecede "Öğrenen Taklitçi" — oyuncunun 1. gecede en çok güvendiği sınamayı taklit etmeye çalışır */
  const gNo = geceDagilim?.geceNo || 1;
  if (gNo >= 2 && taklitMi && vakit === 3 && kanal === ogrenilenSinamaAl() && OGRENEN_TAKLIT_METIN[kanal]) {
    return OGRENEN_TAKLIT_METIN[kanal];
  }
  const ozel = KARAKTER_SINAMA_TEPKI[karakter]?.[kanal];
  if (ozel) return taklitMi ? ozel.taklit : ozel.insan;
  return taklitMi ? sinama.taklit : sinama.insan;
}
const ocakKonusulanlar = new Set();

const PENCERE_GOZLEMLERI = [
  'Dağ sırtının gerisinde hiçbir haritada olmayan kara, açısız bir kule yükseliyor. Kar tanelerinin bir kısmı göğe doğru süzülüyor.',
  '2800 metrede pencere kenarında ıslak deniz tuzu birikmiş. Çamların ardından insan boyunun iki katı bir gölge üç soluk ışıkla süzüldü.',
  'Gökyüzündeki yıldızlar yanlış sırada — yedi köşeli soluk yeşil bir yarık geçidin üstünde yavaşça nefes alıyor.',
  'Taş duvarın dış yüzünde karda olması imkânsız ayak izleri dikine çatıya tırmanmış. Odunluktan derin, ıslak bir uğultu geliyor.',
  'Geçit taşının dibinde karın üstünde bir deniz kabuğu ve kırık cep saati duruyor; yelkovan geriye doğru atıyor.',
];

const pencereMotor = pencereMotoruKur({
  sahneCanvas: $('gk-pencere-sahne'),
  buzCanvas: $('gk-pencere-buz-canvas'),
  azHareketFn: azHareket,
  temizlendiCb: () => {
    const gor = $('gk-pencere-goruntu');
    const vakit = sonsuzDurum ? sonsuzDurum.vakit : (Number(oyun?.story?.variablesState?.['vakit']) || 1);
    if (pencereBakilanVakitler.has(vakit)) return;
    pencereBakilanVakitler.add(vakit);
    const metin = PENCERE_GOZLEMLERI[(vakit - 1) % PENCERE_GOZLEMLERI.length];
    if (gor) gor.textContent = metin;
    pencereSiluetiGecir();
    kozmikUcurumCal(sesAcik);
    cepNotEkle(`${vakit}. Vakit (Pencere): ${metin}`);
  },
});

const ocakAtesi = ocakAtesiKur({
  canvasEl: $('gk-ocak-ates'),
  azHareketFn: azHareket,
});

function hanOdaAyarla(oda = 'kapi') {
  const nav = $('gk-han-odalar');
  if (nav) {
    for (const b of nav.querySelectorAll('.gk-oda-btn')) {
      b.classList.toggle('aktif', b.dataset.oda === oda);
    }
  }
  const pencereEl = $('gk-pencere-oda');
  if (oda === 'ocak') {
    if (sonsuzDurum) return;
    if (pencereEl) pencereEl.hidden = true;
    pencereMotor.durdur();
    ocakOdasiAcKapa(true);
  } else if (oda === 'pencere') {
    ocakOdasiAcKapa(false);
  albumAcKapa(false);
    delikAc(false);
    if (pencereEl) {
      pencereEl.hidden = false;
      const gor = $('gk-pencere-goruntu');
      const vakit = sonsuzDurum ? sonsuzDurum.vakit : (Number(oyun?.story?.variablesState?.['vakit']) || 1);
      const bakildi = pencereBakilanVakitler.has(vakit);
      if (gor) {
        gor.textContent = bakildi
          ? PENCERE_GOZLEMLERI[(vakit - 1) % PENCERE_GOZLEMLERI.length]
          : 'Cam kırağı tutmuş — parmağınla ya da fareyle kazıyıp dışarı bak.';
      }
      pencereMotor.sifirla(bakildi);
      pencereMotor.baslat();
    }
    foleyCal('gicirti', sesAcik, '../../../');
  } else {
    if (pencereEl) pencereEl.hidden = true;
    pencereMotor.durdur();
    ocakOdasiAcKapa(false);
  albumAcKapa(false);
  }
}

function sekmeAyarla(sekme = 'konus') {
  aktifSekme = sekme;
  const bar = $('gk-sekme-bar');
  if (bar) {
    for (const b of bar.querySelectorAll('.gk-sekme-btn')) {
      const secili = b.dataset.sekme === aktifSekme;
      b.classList.toggle('aktif', secili);
      b.setAttribute('aria-selected', secili ? 'true' : 'false');
    }
  }
  if (!kapiModuAktif) return;
  if ($('gk-sekme-konus')) $('gk-sekme-konus').hidden = aktifSekme !== 'konus';
  if ($('gk-sekme-incele')) $('gk-sekme-incele').hidden = aktifSekme !== 'incele';
  if ($('gk-sekme-belge')) $('gk-sekme-belge').hidden = aktifSekme !== 'belge';
  if (aktifSekme === 'konus' && $('gk-nokta-konus')) $('gk-nokta-konus').hidden = true;
  for (const panelId of ['gk-sekme-incele', 'gk-sekme-belge']) {
    const panel = $(panelId);
    if (!panel) continue;
    let donBtn = panel.querySelector('.gk-konusma-don');
    if (!donBtn) {
      donBtn = document.createElement('button');
      donBtn.type = 'button';
      donBtn.className = 'gk-konusma-don';
      donBtn.textContent = '← Konuşmaya dön';
      donBtn.onclick = () => {
        foleyCal('secim', sesAcik, '../../../');
        sekmeAyarla('konus');
      };
      panel.prepend(donBtn);
    }
    donBtn.hidden = !kapiModuAktif;
  }
}

function sekmeModuAyarla(kapiAktif, sifirla = false) {
  kapiModuAktif = Boolean(kapiAktif);
  const kapsam = document.querySelector('.gk-kapsam');
  if (kapsam) kapsam.dataset.kapiAktif = kapiModuAktif ? '1' : '0';
  const arkaImg = $('gk-arka');
  if (arkaImg) {
    const hedefArka = kapiModuAktif
      ? '../../../img/sahne/gece-kapisi/kapi-dis-esik.webp?v=2'
      : '../../../img/sahne/gece-kapisi/han-giris.webp?v=2';
    if (!arkaImg.getAttribute('src')?.endsWith(hedefArka.replace('../../../', ''))) {
      arkaImg.src = hedefArka;
    }
  }
  const bar = $('gk-sekme-bar');
  if (bar) bar.hidden = !kapiModuAktif;
  const odaNav = $('gk-han-odalar');
  if (odaNav) {
    odaNav.hidden = !kapiModuAktif;
    const ocakOdaBtn = odaNav.querySelector('.gk-oda-btn[data-oda="ocak"]');
    if (ocakOdaBtn) ocakOdaBtn.hidden = Boolean(sonsuzDurum);
  }
  if (!kapiModuAktif && $('gk-pencere-oda')) {
    $('gk-pencere-oda').hidden = true;
    pencereMotor.durdur();
  }
  if (kapiModuAktif) {
    if (sifirla) {
      if ($('gk-pencere-oda')) {
        $('gk-pencere-oda').hidden = true;
        pencereMotor.durdur();
      }
      for (const b of document.querySelectorAll('#gk-han-odalar .gk-oda-btn')) {
        b.classList.toggle('aktif', b.dataset.oda === 'kapi');
      }
      if ($('gk-nokta-konus')) $('gk-nokta-konus').hidden = true;
      sekmeAyarla('konus');
    } else {
      sekmeAyarla(aktifSekme);
    }
  } else {
    if ($('gk-sekme-konus')) $('gk-sekme-konus').hidden = true;
    if ($('gk-sekme-belge')) $('gk-sekme-belge').hidden = true;
    if ($('gk-sekme-incele')) $('gk-sekme-incele').hidden = false;
    document.querySelectorAll('.gk-konusma-don').forEach((b) => { b.hidden = true; });
  }
}

function ilkKonusmaYapildiMi(vakit) {
  if (!vakit) return false;
  for (const x of sorulmusSohbetler) {
    if (x.startsWith(`${vakit}:`)) return true;
  }
  return false;
}

function kararAsamaGuncelle(vakit) {
  const kutu = document.querySelector('#gk-surgu-alan .gk-karar-diyalog');
  if (!kutu) return;
  const ilkSoruldu = ilkKonusmaYapildiMi(vakit) || konusmaKesildi.has(vakit);
  if (!kapiModuAktif || !vakit || !ilkSoruldu) {
    kutu.hidden = true;
    return;
  }
  kutu.hidden = false;
  const belge = vakitBelgesiAl(vakit);
  const sorular = belge ? KARAKTER_SOHBET[belge.karakter] : null;
  const tumSorularBitti = !sorular || sorular.every((s) => sorulmusSohbetler.has(`${vakit}:${s.id}`));
  const kararGorunur = tumSorularBitti || konusmaKesildi.has(vakit) || kararAcikVakitler.has(vakit);
  const hazirBtn = kutu.querySelector('.gk-karar-hazir');
  const alBtn = kutu.querySelector('.gk-karar-al');
  const kilitleBtn = kutu.querySelector('.gk-karar-kilitle');
  if (hazirBtn) hazirBtn.hidden = kararGorunur;
  if (alBtn) alBtn.hidden = !kararGorunur;
  if (kilitleBtn) kilitleBtn.hidden = !kararGorunur;
}

function konusmaAsamaGuncelle(vakit) {
  const kapsam = document.querySelector('.gk-kapsam');
  const konustu = ilkKonusmaYapildiMi(vakit) || konusmaKesildi.has(vakit);
  const kilitli = Boolean(kapiModuAktif && vakit > 0 && !konustu);
  if (kapsam) kapsam.dataset.konusmaAsama = kilitli ? '1' : '0';
  const bar = $('gk-sekme-bar');
  if (bar) bar.hidden = !kapiModuAktif || kilitli;
  if (kilitli && aktifSekme !== 'konus') sekmeAyarla('konus');
  kararAsamaGuncelle(vakit);
}

function sorguAcikMi(vakit) {
  // Önce en az bir konuşma sorusu sorulmadan Üstüne Git / Alamet açılmaz
  if (!ilkKonusmaYapildiMi(vakit)) return false;
  if (sorulmusCapraz.has(vakit) || sorulmusAlamet.has(vakit) || acilmisBelgeler.has(vakit)) return true;
  return true;
}

document.querySelectorAll('#gk-sekme-bar .gk-sekme-btn').forEach((b) => {
  b.addEventListener('click', () => {
    if (zarKilidi || bekleyenRisk) return;
    foleyCal('secim', sesAcik, '../../../');
    sekmeAyarla(b.dataset.sekme || 'konus');
  });
});

function korkuSeviyesiGuncelle() {
  const kapsam = document.querySelector('.gk-kapsam');
  if (!kapsam) return;
  const vakit = sonsuzDurum ? sonsuzDurum.vakit : (Number(oyun?.story?.variablesState?.['vakit']) || 1);
  // Gizli kimlik bayrağına bağlı değil; yalnızca vakit ilerleyişi ve metanet durumuna göre gerilim artar.
  const seviye = (mevcutMetanet <= 35 || vakit >= 4) ? '3' : (mevcutMetanet <= 52 || vakit >= 2) ? '2' : '1';
  kapsam.dataset.korku = seviye;
  const basMetanet = aktifGecmis?.beceriler?.metanet || 65;
  const kayipMetanet = Math.max(0, basMetanet - mevcutMetanet);
  const vakitBaski = Math.min(0.68, Math.max(0, vakit - 1) * 0.17);
  const metanetBaski = Math.min(0.85, kayipMetanet * 0.045);
  const baski = Math.max(0, Math.min(1, vakitBaski + metanetBaski));
  pixiOrnek?.metanetAyarla?.(1 - baski);
  klostrofobiAyarla(Math.max(delikAcikMi ? 0.58 : 0, baski * 0.72), sesAcik);
}

function korkuGlitchOynat() {
  if (azHareket()) return;
  const sol = $('gk-sol');
  if (!sol) return;
  sol.classList.add('gk-glitch');
  setTimeout(() => sol.classList.remove('gk-glitch'), 190);
}

let aktifPortreKarakter = null;
let konusmaIfadeTimer = 0;
let ifadeGeriDonTimer = 0;
const onYuklenenIfadeler = new Set();

function portreYoluBul(karVeyaId, ifade = 'normal') {
  let meta = null;
  if (karVeyaId && typeof karVeyaId === 'object') {
    meta = karVeyaId;
  } else if (karVeyaId && KARAKTER_META[karVeyaId]) {
    meta = KARAKTER_META[karVeyaId];
  } else if (karVeyaId) {
    meta = Object.values(KARAKTER_META).find((m) => String(m.portre) === String(karVeyaId)) || null;
  }
  const ozel = meta?.ifadeler?.[ifade] || meta?.ifadeler?.normal;
  if (ozel) return `../../../img/sahne/${ozel}.webp?v=22`;
  const id = meta?.portre || karVeyaId || '85';
  return `../../../img/sahne/konusma/${id}.webp`;
}

function karakterKimlikPortreden(karVeyaId) {
  if (karVeyaId && KARAKTER_META[karVeyaId]) return karVeyaId;
  for (const [k, m] of Object.entries(KARAKTER_META)) {
    if (String(m.portre) === String(karVeyaId)) return k;
  }
  return null;
}

function ifadeleriOnYukle(karId) {
  const ifadeler = KARAKTER_META[karId]?.ifadeler;
  if (!ifadeler || onYuklenenIfadeler.has(karId)) return;
  onYuklenenIfadeler.add(karId);
  for (const yol of Object.values(ifadeler)) {
    const img = new Image();
    img.src = `../../../img/sahne/${yol}.webp?v=22`;
  }
}

function portreIfadeAyarla(karId, ifade = 'normal', sureMs = 0) {
  const hedef = karId || aktifPortreKarakter;
  if (!hedef || !KARAKTER_META[hedef]?.ifadeler) return;
  const img = $('gk-portre');
  if (!img) return;
  clearTimeout(ifadeGeriDonTimer);
  ifadeGeriDonTimer = 0;
  img.src = portreYoluBul(hedef, ifade);
  if (sureMs > 0 && ifade !== 'normal') {
    ifadeGeriDonTimer = setTimeout(() => {
      if (aktifPortreKarakter === hedef) img.src = portreYoluBul(hedef, 'normal');
    }, sureMs);
  }
}

const ARSIV_VAKALARI = [
  { vakit: 1, no: 'VAKA #04 · KIŞ 1891', metin: '2800 metredeki geçitte kapıya gelen ulak: kuru çizmesinden tuzlu deniz suyu sızıyordu, gölgesi kandile ters oynadı.' },
  { vakit: 2, no: 'VAKA #09 · KIŞ 1893', metin: 'Boş bulunan eski hancı defteri: son sayfada yalnız "dağın altındaki kara denizde yüzümüzü ezberlemişler" yazılıydı.' },
  { vakit: 3, no: 'VAKA #12 · GEÇEN KIŞ', metin: 'Yıldızların yer değiştirdiği gece gelen yolcu: kâğıdındaki mühür ıslaktı, cep saati geriye doğru tıkırdıyordu.' },
];
const kullanilanUnTepkileri = new Set();
const gorulenGecmisIzleri = new Set();

function portreMaskeDusur(sureMs = 2600) {
  if (sesAcik) ortamSessizlik(1150);
  analogStatikCal(190, sesAcik);
  gecikmeliYankiCal(sesAcik);
  fisiltiCal(sesAcik);
  kalpAtisiCal(0.95, sesAcik);
  kulakCinlamasiCal(0.65, sesAcik);
  pixiOrnek?.korkuDarbesi(1.25, 290);
  const sol = $('gk-sol');
  if (sol && !azHareket()) {
    sol.classList.add('gk-tape-splice');
    setTimeout(() => {
      sol.classList.remove('gk-tape-splice');
      portreIfadeAyarla(aktifPortreKarakter, 'bozuk', sureMs);
    }, 145);
  } else {
    portreIfadeAyarla(aktifPortreKarakter, 'bozuk', sureMs);
  }
  if (azHareket()) return;
  const kap = $('gk-portre-kap');
  if (!kap) return;
  kap.classList.add('gk-maske-dustu');
  if (sol) {
    sol.classList.remove('gk-film-yanik');
    void sol.offsetWidth;
    sol.classList.add('gk-film-yanik');
    setTimeout(() => sol.classList.remove('gk-film-yanik'), 450);
  }
  setTimeout(() => kap.classList.remove('gk-maske-dustu'), sureMs);
}

function pencereSiluetiGecir() {
  fisiltiCal(sesAcik);
  foleyCal('gicirti', sesAcik, '../../../');
  if (azHareket()) return;
  const s = $('gk-pencere-siluet');
  if (!s) return;
  s.classList.remove('geciyor');
  void s.offsetWidth;
  s.classList.add('geciyor');
  setTimeout(() => s.classList.remove('geciyor'), 3700);
}

function korkuSekansiOynat(ustMetin, anaMetin, kirilmaMi = false) {
  if (kirilmaMi) kapiKirilmaCal(sesAcik);
  else fisiltiCal(sesAcik);
  kalpAtisiCal(1, sesAcik);
  if (azHareket()) return;
  const k = $('gk-korku-sekans');
  if (!k) return;
  $('gk-korku-sekans-ust').textContent = ustMetin;
  $('gk-korku-sekans-bas').textContent = anaMetin;
  k.hidden = false;
  const kapat = () => { k.hidden = true; };
  k.onclick = kapat;
  setTimeout(kapat, 1650);
}

function adimRehberiGuncelle() {
  // Oyuncuya spoiler veya yapay "Adım 1/3" talimatı vermez; yalnız risk anında sessizce uyarır.
  const el = $('gk-adim-serit');
  if (!el) return;
  el.classList.remove('karar', 'risk');
  if (bekleyenRisk) {
    el.hidden = false;
    el.classList.add('risk');
    el.textContent = 'Yaklaşacak mısın, vaz mı geçeceksin?';
    return;
  }
  el.hidden = true;
}

function konusmaDurumuAyarla(acik, karakter = 'anlatici') {
  clearTimeout(desyncSusTimer);
  desyncSusTimer = 0;
  const kap = $('gk-portre-kap');
  const etiket = $('gk-konusan-etiket');
  const aktifMi = Boolean(acik && karakter && karakter !== 'anlatici');
  if (kap) kap.classList.toggle('gk-konusuyor', aktifMi);
  clearInterval(konusmaIfadeTimer);
  konusmaIfadeTimer = 0;
  /* V4 Paket A: 155ms mekanik aç-kapa animasyonu kaldırıldı; konuşma vurgusunda organik ifade geçişi */
  if (aktifMi && KARAKTER_META[karakter]?.ifadeler?.konus && !ifadeGeriDonTimer) {
    const img = $('gk-portre');
    if (img) img.src = portreYoluBul(karakter, 'konus');
  } else if (aktifPortreKarakter && KARAKTER_META[aktifPortreKarakter]?.ifadeler && !ifadeGeriDonTimer) {
    const img = $('gk-portre');
    if (img) img.src = portreYoluBul(aktifPortreKarakter, 'normal');
  }
  if (etiket) {
    etiket.hidden = !aktifMi;
    if (aktifMi) {
      const aktifV = sonsuzDurum ? sonsuzDurum.vakit : (Number(oyun?.story?.variablesState?.['vakit']) || 0);
      const tanindi = karakter === 'hanci' || (aktifV > 0 && ilkKonusmaYapildiMi(aktifV));
      const ad = tanindi ? (KARAKTER_META[karakter]?.ad || 'Yolcu') : 'Yabancı';
      etiket.textContent = `${ad} konuşuyor`;
    }
  }
}
let sesAcik = true;
let sonAtmosfer = 'mesale';
let aktifYazici = null;
let retroOtoTimer = 0;
let retroSiradaki = null;
let aktifKarakter = 'anlatici';
let donukBakisTimer = 0;
let desyncSusTimer = 0;
let subliminalTimer = 0;
let subliminalGeriTimer = 0;
let baskiGeriDonTimer = 0;
let yaziciTimerId = 0;
let ocakKriziTimer = 0;

function retroAkisDurdur() {
  clearTimeout(retroOtoTimer);
  retroOtoTimer = 0;
  retroSiradaki = null;
  if ($('gk-diyalog-alt')) $('gk-diyalog-alt').hidden = true;
  if ($('gk-sayfa-bilgi')) $('gk-sayfa-bilgi').hidden = true;
}

function sadeceSonTuruGoster(defter) {
  if (!defter) return;
  const turlar = [...defter.querySelectorAll(':scope > .gk-tur')];
  turlar.forEach((el, idx) => {
    el.classList.toggle('retro-gizli', idx < turlar.length - 1);
    el.classList.remove('eski');
  });
  defter.scrollTop = 0;
}

// Birden fazla satırı retro oyunlardaki gibi parça parça, otomatik akan (ve tıklamayla hızlanan) sayfalar halinde oynatır.
function retroSatirlariOynat(turEl, satirlar, { karakter = 'anlatici', ekBloklar = [] } = {}) {
  retroAkisDurdur();
  const sayfalar = [];
  // V4 Paket A: Gereksiz Devam kesintilerini bitirmek için 4 satıra kadar akıcı tek sayfa
  for (let i = 0; i < satirlar.length; i += 4) {
    sayfalar.push({ tip: 'metin', satirlar: satirlar.slice(i, i + 4) });
  }
  if (ekBloklar.length) {
    sayfalar.push({ tip: 'ek', bloklar: ekBloklar });
  }
  if (!sayfalar.length) return;

  let idx = 0;
  const bilgiEl = $('gk-sayfa-bilgi');
  const altEl = $('gk-diyalog-alt');

  const gosterSayfa = (n) => {
    clearTimeout(retroOtoTimer);
    retroOtoTimer = 0;
    idx = n;
    turEl.replaceChildren();
    if (bilgiEl) {
      bilgiEl.hidden = sayfalar.length <= 1;
      bilgiEl.textContent = `${idx + 1} / ${sayfalar.length}`;
    }
    const sayfa = sayfalar[idx];
    const sonSayfaMi = idx >= sayfalar.length - 1;
    if (altEl) altEl.hidden = sonSayfaMi;

    const sonrakiHazirla = () => {
      if (sonSayfaMi) {
        retroSiradaki = null;
        if (altEl) altEl.hidden = true;
        return;
      }
      // Oyuncu okumadan konuşma kendiliğinden kaybolmaz; yalnız Devam / tıklama ile ilerler
      retroSiradaki = () => gosterSayfa(idx + 1);
      if (altEl) altEl.hidden = false;
    };

    if (sayfa.tip === 'metin') {
      sayfa.satirlar.forEach((s, si) => {
        const diyalog = s.trim().startsWith('"') || s.trim().startsWith('“') || s.includes('~~');
        const p = document.createElement('p');
        if (diyalog && karakter !== 'anlatici') p.className = `tip-${karakter}`;
        turEl.append(p);
        if (si === sayfa.satirlar.length - 1) {
          ritimliYaz(p, s, diyalog ? karakter : 'anlatici', false, sonrakiHazirla);
        } else {
          const node = metinNode(s);
          if (p.className) node.className = p.className;
          p.replaceWith(node);
        }
      });
    } else {
      for (const b of sayfa.bloklar) turEl.append(b);
      sonrakiHazirla();
    }
  };

  gosterSayfa(0);
}
let sonGerilim = 0.15;
let sonGeceIdx = -1;
let geceDagilim = null;
let sonBaslik = '';
let kozmikIz = 0;
let bekirVizyonOldu = false;
let zubeydeKrizOldu = false;
let dervisUyariVakit = 0;
let elciOlayOldu = false;
let ikizOlayOldu = false;
let aktifIkizHedef = null;
let basarimToastTimer = 0;
let delikZamanlayici = 0;
let beklemeZamanlayici = 0;
let karartmaZamanlayici = 0;
let kandilOlayZamanlayici = 0;
let kandilOlayiOldu = false;
let kapidaTaklitVar = false;
let sonsuzDurum = null;
let aktifGecmis = null;
let nobetId = 'n1';
let rngAkis = akislariOlustur(Date.now());
let zarKilidi = false;
let aktifZarBitir = null;
let zarGizleZamanlayici = 0;
let mevcutMetanet = 65;
let bekleyenRisk = null;
let bekleyenZar = null;
let nobetBittiBilgi = null;
let kayitUyariGosterildi = false;
let ilkIncelemeYapildi = false;
let vakitKorkuOlayiSayisi = 0;
let sonKorkuOlayiMs = 0;
const korkuIzleri = [];
const uygulananBaglar = new Set();
const hanciSirriBulunan = new Set();
const islemDefteri = new Map();
const gorulenBulgular = new Map();
const vakitIfadeleri = new Map();
const seciliIfadeIdler = new Set();
const sorulmusEslesmeler = new Set();
const sorulmusSohbetler = new Set();
const metanetOlaylari = new Set();
const tekrarKullanildi = new Set();
const konusmaKesildi = new Set();
const kararAcikVakitler = new Set();
const sorulmusAlamet = new Set();
const belgeZarAtildi = new Set();
const cozulmusBelgeler = new Set();
const acilmisBelgeler = new Set();
const sorulmusCapraz = new Set();
const cepNotlari = [];
const oyuncuEtiketleri = {};
const emanetler = { tuz: true, ayna: true, yag: true };

// Defter, zar, risk kararı veya arka plan sekmesinde kalan süreyi koruyarak duraklatır.
function duraklatilabilirZamanlayiciOlustur() {
  let id = 0;
  let kalan = 0;
  let baslangic = 0;
  let gorev = null;
  let duraklatildi = false;
  return {
    baslat(ms, cb) {
      this.iptal();
      kalan = ms;
      gorev = cb;
      duraklatildi = false;
      if (zamanlayiciDuraklatilmaliMi()) {
        duraklatildi = true;
        return;
      }
      baslangic = Date.now();
      id = setTimeout(() => {
        id = 0;
        kalan = 0;
        const fn = gorev;
        gorev = null;
        fn?.();
      }, kalan);
    },
    duraklat() {
      if (!gorev || duraklatildi) return;
      if (id) {
        clearTimeout(id);
        id = 0;
        kalan = Math.max(0, kalan - (Date.now() - baslangic));
      }
      duraklatildi = true;
    },
    surdur() {
      if (!gorev || !duraklatildi || zamanlayiciDuraklatilmaliMi()) return;
      duraklatildi = false;
      if (kalan <= 0) {
        const fn = gorev;
        gorev = null;
        fn?.();
        return;
      }
      baslangic = Date.now();
      id = setTimeout(() => {
        id = 0;
        kalan = 0;
        const fn = gorev;
        gorev = null;
        fn?.();
      }, kalan);
    },
    iptal() {
      clearTimeout(id);
      id = 0;
      kalan = 0;
      gorev = null;
      duraklatildi = false;
    },
  };
}

const beklemeTimer = duraklatilabilirZamanlayiciOlustur();
const kandilTimer = duraklatilabilirZamanlayiciOlustur();

function zamanlayiciDuraklatilmaliMi() {
  return Boolean(
    document.hidden ||
    zarKilidi ||
    bekleyenRisk ||
    ($('gk-cep-panel') && !$('gk-cep-panel').hidden) ||
    ($('gk-ocak-oda') && !$('gk-ocak-oda').hidden) ||
    ($('gk-album-modal') && !$('gk-album-modal').hidden) ||
    ($('gk-baslik-ekran') && !$('gk-baslik-ekran').hidden) ||
    ($('gk-talimat-kart') && !$('gk-talimat-kart').hidden) ||
    ($('gk-elci-modal') && !$('gk-elci-modal').hidden)
  );
}

function zamanlayicilariSenkronla() {
  if (zamanlayiciDuraklatilmaliMi()) {
    beklemeTimer.duraklat();
    kandilTimer.duraklat();
  } else {
    beklemeTimer.surdur();
    kandilTimer.surdur();
  }
}

function kayitUyarisiGoster() {
  if (kayitUyariGosterildi) return;
  kayitUyariGosterildi = true;
  const el = $('gk-kayit-uyari');
  if (el) {
    el.textContent = 'Tarayıcı kaydı kapalı — nöbet bellekte sürer, sayfa yenilenirse ilerleme kaybolabilir.';
    el.hidden = false;
  }
}

function nobetTemizle() {
  try { localStorage.removeItem(NOBET_DEPO); } catch {}
}

function nobetKaydet() {
  if (!geceDagilim && !sonsuzDurum) return;
  const paket = {
    surum: NOBET_SURUM,
    nobetId,
    mod: sonsuzDurum ? 'sonsuz' : 'hikaye',
    gecmisId: aktifGecmis?.id || null,
    metanet: mevcutMetanet,
    geceDagilim,
    sonBaslik,
    inkJson: (!sonsuzDurum && oyun?.story) ? oyun.story.state.ToJson() : null,
    sonsuzDurum: sonsuzDurum ? {
      ...sonsuzDurum,
      bakilan: [...sonsuzDurum.bakilan],
    } : null,
    islemDefteri: [...islemDefteri.entries()],
    gorulenBulgular: [...gorulenBulgular.entries()],
    vakitIfadeleri: [...vakitIfadeleri.entries()],
    sorulmusEslesmeler: [...sorulmusEslesmeler],
    sorulmusSohbetler: [...sorulmusSohbetler],
    metanetOlaylari: [...metanetOlaylari],
    uygulananBaglar: [...uygulananBaglar],
    hanciSirriBulunan: [...hanciSirriBulunan],
    korkuIzleri: [...korkuIzleri],
    ilkIncelemeYapildi,
    ocakKriziGecildi,
    ocakHarlandi,
    tekrarKullanildi: [...tekrarKullanildi],
    konusmaKesildi: [...konusmaKesildi],
    kararAcikVakitler: [...kararAcikVakitler],
    sorulmusAlamet: [...sorulmusAlamet],
    belgeZarAtildi: [...belgeZarAtildi],
    cozulmusBelgeler: [...cozulmusBelgeler],
    acilmisBelgeler: [...acilmisBelgeler],
    sorulmusCapraz: [...sorulmusCapraz],
    cepNotlari: [...cepNotlari],
    oyuncuEtiketleri: { ...oyuncuEtiketleri },
    emanetler: { ...emanetler },
    bekleyenRisk,
    bekleyenZar,
    nobetBittiBilgi,
  };
  try {
    localStorage.setItem(NOBET_DEPO, JSON.stringify(paket));
  } catch {
    kayitUyarisiGoster();
  }
}

function gecmisAl() {
  return aktifGecmis || GECMISLER[0];
}

function beceriDegeri(beceriId) {
  return gecmisAl().beceriler[beceriId] ?? 50;
}

function secimKanaliBul(metin) {
  const m = (metin || '').toLowerCase();
  if (m.includes('gözlerine')) return 'goz';
  if (m.includes('ellerine')) return 'el';
  if (m.includes('nefesini')) return 'nefes';
  if (m.includes('gölgesine')) return 'golge';
  return null;
}

function bulguEkle(vakit, metin) {
  if (!metin) return;
  const liste = gorulenBulgular.get(vakit) || [];
  if (!liste.includes(metin)) {
    liste.push(metin);
    gorulenBulgular.set(vakit, liste);
  }
  const belge = vakitBelgesiAl(vakit);
  if (belge?.karakter) {
    ifadeEkle(vakit, belge.karakter, 'bulgu', metin);
    caprazAlaniCiz(vakit, true);
    alametAlaniCiz(vakit, true);
  }
}

function ifadeEkle(vakit, karakter, tur, metin) {
  if (!vakit || !karakter || !metin) return;
  const liste = vakitIfadeleri.get(vakit) || [];
  if (liste.some((x) => x.tur === tur && x.metin === metin)) return;
  liste.push({
    id: `${vakit}:${tur}:${liste.length + 1}`,
    vakit,
    karakter,
    tur,
    metin,
  });
  vakitIfadeleri.set(vakit, liste);
}

function icerideCanliKarakterlerAl(vakit) {
  const vars = oyun?.story?.variablesState;
  if (!vars || sonsuzDurum || !geceDagilim?.vakitKarakter) return [];
  const erkenTaklitVar = Boolean((vars['selim_iceride'] && vars['selim_taklit']) || (vars['zubeyde_iceride'] && vars['zubeyde_taklit']));
  const canlilar = [];
  for (const z of aktifZiyaretciler()) {
    if (!vars[`${z.key}_iceride`]) continue;
    const kayip = vakit >= 3 && erkenTaklitVar && !vars[`${z.key}_taklit`] && z.vakit <= 2;
    if (kayip) continue;
    const karId = geceDagilim.vakitKarakter[z.vakit];
    if (karId) canlilar.push(karId);
  }
  return canlilar;
}

function zarSeridiOlustur(kayit, beceriAd) {
  const z = kayit.zar;
  const div = document.createElement('div');
  div.className = `gk-zar-serit ${z.basarili ? 'basari' : 'fail'}`;
  const sonucMetin = String(z.sonuc).padStart(2, '0');
  const etiket = seviyeEtiketi(z.seviye, z.basarili);
  div.textContent = `${beceriAd} · Zar ${sonucMetin} / ≤ ${z.hedef} (%${z.olasilikYuzde}) · ${etiket}`;
  return div;
}

function zarKatmaniKapat() {
  clearTimeout(zarGizleZamanlayici);
  const k = $('gk-zar-katman');
  if (k) { k.hidden = true; k.replaceChildren(); }
}

function zarAnimasyonuOynat(kayit, baslikMetin, bittiCb) {
  const katman = $('gk-zar-katman');
  const z = kayit.zar;
  if (!katman) {
    bittiCb();
    return;
  }
  clearTimeout(zarGizleZamanlayici);
  beklemeDurdur();
  zarKilidi = true;

  const liste = zarlar('d100', { d20: z.sonuc });
  const sonucMetin = String(z.sonuc).padStart(2, '0');
  const etiket = seviyeEtiketi(z.seviye, z.basarili);
  katman.innerHTML =
    `<div class="gk-zar-baslik">${baslikMetin} · ${ZORLUK_ADLARI[z.zorluk] || 'Normal'} (≤ ${z.hedef})</div>` +
    zarAlani(liste, false) +
    `<div class="gk-zar-sonuc">Zar dönüyor...</div>` +
    `<div class="gk-zar-ipucu">Hızlandırmak için dokun veya Enter</div>`;
  katman.hidden = false;

  const sonucEl = katman.querySelector('.gk-zar-sonuc');
  const ipucuEl = katman.querySelector('.gk-zar-ipucu');
  let tamamlandi = false;
  let durdurAnim = null;

  const bitir = () => {
    if (tamamlandi) return;
    tamamlandi = true;
    aktifZarBitir = null;
    if (durdurAnim) { durdurAnim(); durdurAnim = null; }
    ciz();
    sonucEl.textContent = `Zar ${sonucMetin} · ${etiket}`;
    sonucEl.classList.add(z.basarili ? 'basari' : 'fail');
    ipucuEl.textContent = 'Kapatmak için dokun';
    zarKilidi = false;
    bekleyenZar = null;
    bittiCb();
    zamanlayicilariSenkronla();
    nobetKaydet();
    zarGizleZamanlayici = setTimeout(zarKatmaniKapat, 1600);
  };

  const ciz = zarCizici(katman, liste);
  aktifZarBitir = bitir;
  katman.onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!tamamlandi) bitir();
    else zarKatmaniKapat();
  };

  if (azHareket()) {
    bitir();
    return;
  }
  durdurAnim = zarYuvarla(
    ciz,
    { dx: 18, dy: -6 },
    () => foleyCal('secim', sesAcik, '../../../'),
    bitir,
    azHareket
  );
}

function rekorAl() {
  try { return Number(localStorage.getItem(REKOR_DEPO)) || 0; } catch { return 0; }
}
function rekorKaydet(v) {
  const eski = rekorAl();
  const yeni = Math.max(eski, v);
  try { localStorage.setItem(REKOR_DEPO, String(yeni)); } catch {}
  return yeni;
}
function gercekSelimIceride() {
  return Boolean(!sonsuzDurum && oyun?.story?.variablesState?.['selim_iceride'] && !oyun?.story?.variablesState?.['selim_taklit']);
}
function gercekSezgiIceride() {
  return Boolean(!sonsuzDurum && oyun?.story?.variablesState?.['zubeyde_iceride'] && !oyun?.story?.variablesState?.['zubeyde_taklit']);
}
function gercekKorumaIceride() {
  return Boolean(!sonsuzDurum && oyun?.story?.variablesState?.['bekir_iceride'] && !oyun?.story?.variablesState?.['bekir_taklit']);
}

function vakitKarartmaGoster(baslikMetin) {
  if (azHareket()) return;
  const k = $('gk-karartma');
  if (!k) return;
  clearTimeout(karartmaZamanlayici);
  const kisa = (baslikMetin || '').split('—')[0].trim() || baslikMetin;
  $('gk-karartma-ust').textContent = sonsuzDurum ? 'GECE KAPISI · SONSUZ' : 'GECE KAPISI';
  $('gk-karartma-bas').textContent = kisa;
  k.hidden = false;
  karartmaZamanlayici = setTimeout(() => { k.hidden = true; }, 1150);
}

function geceHafizaOku() {
  try {
    const ham = localStorage.getItem(GECELER_DEPO);
    return ham ? JSON.parse(ham) : null;
  } catch { return null; }
}

function albumOku() {
  try {
    return JSON.parse(localStorage.getItem(ALBUM_DEPO) || '{}') || {};
  } catch { return {}; }
}

function albumGuncelle(vars, basariliMi) {
  if (!vars) return;
  const alb = albumOku();
  for (const z of aktifZiyaretciler()) {
    const karId = geceDagilim?.vakitKarakter?.[z.vakit] || z.key;
    const iceride = Boolean(vars[`${z.key}_iceride`]);
    const taklit = Boolean(vars[`${z.key}_taklit`]);
    const k = alb[karId] || { goruldu: 0, kurtarildi: 0, kandirdi: 0 };
    k.goruldu += 1;
    if (iceride && !taklit && basariliMi) k.kurtarildi += 1;
    if (iceride && taklit) k.kandirdi += 1;
    alb[karId] = k;
  }
  try { localStorage.setItem(ALBUM_DEPO, JSON.stringify(alb)); } catch {}
}

function basarimOku() {
  try { return new Set(JSON.parse(localStorage.getItem(BASARIM_DEPO) || '[]')); } catch { return new Set(); }
}

function basarimAc(id) {
  const b = BASARIMLAR.find((x) => x.id === id);
  if (!b) return;
  const kume = basarimOku();
  if (kume.has(id)) return;
  kume.add(id);
  try { localStorage.setItem(BASARIM_DEPO, JSON.stringify([...kume])); } catch {}
  const toast = $('gk-basarim-toast');
  if (toast) {
    clearTimeout(basarimToastTimer);
    toast.innerHTML = `<b>Başarım Açıldı · ${kume.size}/${BASARIMLAR.length}</b><strong>${b.ad}</strong><br><span style="opacity:.82;">${b.aciklama}</span>`;
    toast.hidden = false;
    basarimToastTimer = setTimeout(() => { toast.hidden = true; }, 3800);
  }
}

function albumCiz() {
  const icerik = $('gk-album-icerik');
  if (!icerik) return;
  let acikSonlar = [];
  try { acikSonlar = JSON.parse(localStorage.getItem(SONLAR_DEPO) || '[]'); } catch {}
  const sonSet = new Set(acikSonlar);
  const alb = albumOku();
  const gorulenKar = Object.keys(KARAKTER_META).filter((k) => (alb[k]?.goruldu || 0) > 0).length;

  const sonHtml = TUM_SONLAR_META.map((s) => {
    const acik = sonSet.has(s.ad);
    return `<div class="gk-album-son${acik ? '' : ' kilitli'}"><strong>${acik ? s.ad : '??? · Kilitli Son'}</strong><small>${acik ? 'Keşfedildi ✓' : s.ipucu}</small></div>`;
  }).join('');

  const karHtml = Object.entries(KARAKTER_META).map(([id, meta]) => {
    const st = alb[id] || { goruldu: 0, kurtarildi: 0, kandirdi: 0 };
    const acik = st.goruldu > 0;
    const yol = portreYoluBul(id, 'normal');
    return `<div class="gk-album-kar${acik ? '' : ' kilitli'}"><img src="${yol}" alt="${acik ? meta.ad : 'Bilinmeyen yolcu'}" loading="lazy"><div class="gk-album-kar-bilgi"><b>${acik ? meta.ad : '???'}</b>${acik ? `Görüldü: ${st.goruldu} · Kurtarıldı: ${st.kurtarildi}${st.kandirdi ? ` · Kandırdı: ${st.kandirdi}` : ''}` : 'Henüz kapına gelmedi.'}</div></div>`;
  }).join('');

  const basSet = basarimOku();
  const basHtml = BASARIMLAR.map((b) => {
    const acik = basSet.has(b.id);
    return `<div class="gk-album-son${acik ? '' : ' kilitli'}"><strong>${acik ? '✦ ' + b.ad : '??? · Kilitli'}</strong><small>${b.aciklama}</small></div>`;
  }).join('');

  icerik.innerHTML =
    `<div class="gk-album-bolum"><div class="gk-album-bas">Keşfedilen Sonlar (${sonSet.size} / ${TUM_SONLAR_META.length})</div><div class="gk-album-sonlar">${sonHtml}</div></div>` +
    `<div class="gk-album-bolum"><div class="gk-album-bas">Başarımlar (${basSet.size} / ${BASARIMLAR.length})</div><div class="gk-album-sonlar">${basHtml}</div></div>` +
    `<div class="gk-album-bolum"><div class="gk-album-bas">Karşılaşılan Yolcular (${gorulenKar} / ${Object.keys(KARAKTER_META).length})</div><div class="gk-album-kar-grid">${karHtml}</div></div>`;
}

function albumAcKapa(ac) {
  const modal = $('gk-album-modal');
  if (!modal) return;
  const durum = typeof ac === 'boolean' ? ac : modal.hidden;
  modal.hidden = !durum;
  $('gk-album-btn')?.setAttribute('aria-expanded', durum ? 'true' : 'false');
  if (durum) albumCiz();
  zamanlayicilariSenkronla();
}

function geceHafizaKaydet(basariliMi = false) {
  const vars = oyun?.story?.variablesState;
  if (!vars || sonsuzDurum) return;
  albumGuncelle(vars, basariliMi);
  const onceki = geceHafizaOku() || {};
  const kurtarilanlar = [];
  const kurtarilanIdler = [];
  const kovulanMasumIdler = [];
  let kapidaKalanMasum = null;
  for (const z of aktifZiyaretciler()) {
    const karId = geceDagilim?.vakitKarakter?.[z.vakit] || z.key;
    const iceride = Boolean(vars[`${z.key}_iceride`]);
    const taklit = Boolean(vars[`${z.key}_taklit`]);
    if (iceride && !taklit) {
      kurtarilanlar.push(z.key);
      kurtarilanIdler.push(karId);
    }
    if (!iceride && !taklit) {
      kovulanMasumIdler.push(karId);
      if (!kapidaKalanMasum) kapidaKalanMasum = z.ad;
    }
  }
  const geceNo = geceDagilim?.geceNo || (geceDagilim?.ikinciGece ? 2 : 1);
  const tamamlananGeceler = basariliMi
    ? Math.max(Number(onceki.tamamlananGeceler || 0), geceNo)
    : Number(onceki.tamamlananGeceler || 0);
  const geceKurtarilan = { ...(onceki.geceKurtarilan || {}) };
  if (basariliMi) {
    geceKurtarilan[geceNo] = kurtarilanlar.length;
  }
  const toplamKurtarilan = Object.values(geceKurtarilan).reduce((t, n) => t + Number(n || 0), 0);
  try {
    localStorage.setItem(GECELER_DEPO, JSON.stringify({
      surum: 3,
      kurtarilanlar,
      kurtarilanIdler,
      kovulanMasumIdler,
      sonYenilgi: !basariliMi,
      geceKurtarilan,
      kapidaKalanMasum,
      tamamlananGeceler,
      toplamKurtarilan,
      hanciSirriBulunan: [...hanciSirriBulunan],
    }));
  } catch {}
}

function geceYankisiUygula() {
  const haf = geceHafizaOku();
  if (!haf) return;
  const kurt = new Set(haf.kurtarilanIdler || []);
  const kov = new Set(haf.kovulanMasumIdler || []);
  const yankilar = [];
  if (kov.has('zubeyde')) {
    yankilar.push('Önceki Geceden İz: Kapının eşiğine sıkışmış kırağılı bir şal parçası duruyor. Ebe Zübeyde sabaha çıkamamış.');
  } else if (kurt.has('zubeyde')) {
    mevcutMetanet = Math.min(95, mevcutMetanet + 3);
    yankilar.push('Önceki Geceden İz: Ebe Zübeyde ocağın kenarına kuru adaçayı bırakmış (+3 Metanet).');
  }
  if (kurt.has('bekir')) {
    kozmikIz += 1;
    yankilar.push('Önceki Geceden İz: Deli Bekir masaya köşesiz, akla sığmayan bir şekil çizip bırakmış (+1 Kozmik İz).');
  }
  if (kurt.has('leyla')) {
    yankilar.push('Önceki Geceden İz: Pencere pervazında kuru bir kızılcık dalı duruyor.');
  }
  if (haf.sonYenilgi) {
    yankilar.push('Önceki Geceden İz: Kapının iç yüzünde tırnakla kazınmış taze bir çizik var: "YİNE AÇACAKSIN."');
  }
  for (const y of yankilar.slice(0, 2)) cepNotEkle(y);
}

function hanciSirriEkle(id) {
  const kaynak = HANCI_SIRRI_KAYNAKLAR.find((x) => x.id === id);
  if (!kaynak || hanciSirriBulunan.has(id)) return;
  hanciSirriBulunan.add(id);
  cepNotEkle(`Hancının Sırrı (${hanciSirriBulunan.size}/3 · ${kaynak.ad}): ${kaynak.metin}`);
  nobetKaydet();
}

function kandilSondurPlanla(vakit) {
  kandilTimer.iptal();
  if (azHareket()) return;
  const olay = gerilimOlayiUygunMu({
    vakit,
    ilkIncelemeYapildi,
    vakitOlaySayisi: vakitKorkuOlayiSayisi,
    sonOlayMs: sonKorkuOlayiMs,
    simdiMs: Date.now(),
    kandilOldu: kandilOlayiOldu,
    rng: rngAkis.kozmetik,
  });
  if (!olay) return;
  kandilTimer.baslat(olay.gecikmeMs, () => {
    if (zamanlayiciDuraklatilmaliMi() || $('gk-delik-btn').hidden || vakitKorkuOlayiSayisi >= 1) return;
    vakitKorkuOlayiSayisi += 1;
    sonKorkuOlayiMs = Date.now();
    // Atmosfer kaydı doğrulanmış kanıtlardan ayrı tutulur; kimlik sızdırmaz.
    korkuIzleri.push(`${vakit}. Vakit (${olay.id}): ${olay.metin}`);
    if (olay.id === 'kandil_sondu') {
      kandilOlayiOldu = true;
      $('gk-kibrit-katman').hidden = false;
      if (sesAcik) ortamSessizlik(1800);
      kapiRitmiCal('zubeyde', false, sesAcik);
      fisiltiCal(sesAcik);
      kalpAtisiCal(0.85, sesAcik);
      korkuGlitchOynat();
      haptik([30, 50, 30]);
    } else if (olay.id === 'pencere_siluet') {
      pencereSiluetiGecir();
      cepNotEkle(`${vakit}. Vakit (Pencere): ${olay.metin}`);
    } else {
      foleyCal('gicirti', sesAcik, '../../../');
      fisiltiCal(sesAcik);
      korkuGlitchOynat();
      cepNotEkle(`${vakit}. Vakit (Atmosfer): ${olay.metin}`);
    }
    nobetKaydet();
  });
}

function emanetSahneEfektiOynat(tur, taklitMi = false) {
  const el = $('gk-emanet-efekt');
  if (!el || azHareket()) return;
  el.classList.remove('efekt-tuz', 'efekt-ayna-insan', 'efekt-ayna-taklit', 'efekt-yag');
  void el.offsetWidth;
  const sinif = tur === 'tuz'
    ? 'efekt-tuz'
    : tur === 'yag'
      ? 'efekt-yag'
      : (taklitMi ? 'efekt-ayna-taklit' : 'efekt-ayna-insan');
  el.classList.add(sinif);
  setTimeout(() => el.classList.remove(sinif), 1600);
}

function kibritCak() {
  const k = $('gk-kibrit-katman');
  if (!k || k.hidden) return;
  const serit = $('gk-kibrit-serit');
  if (serit) {
    serit.classList.remove('yandi');
    serit.style.setProperty('--kibrit-x', '0px');
  }
  k.hidden = true;
  kibritSesiCal(sesAcik);
  pixiOrnek?.korkuDarbesi(0.5, 160);
}

function cepNotEkle(metin) {
  if (!metin || cepNotlari.includes(metin)) return;
  cepNotlari.push(metin);
  cepDefterCiz();
}

function cepDefterCiz() {
  const panel = $('gk-cep-panel');
  if (!panel) return;
  $('gk-cep-kural').textContent = geceDagilim?.yaniltici?.not || '';
  const beceriKutu = $('gk-cep-beceriler');
  if (beceriKutu) {
    if (aktifGecmis) {
      const b = aktifGecmis.beceriler;
      beceriKutu.hidden = false;
      beceriKutu.innerHTML =
        `<div class="gk-cep-beceri-bas">Geçmiş: ${aktifGecmis.ad}</div>` +
        `<div class="gk-cep-beceri-grid">` +
        Object.keys(BECERI_ADLARI).map((k) => `<span>${BECERI_ADLARI[k]}: %${b[k]}</span>`).join('') +
        `</div>`;
    } else {
      beceriKutu.hidden = true;
    }
  }
  const liste = $('gk-cep-liste');
  liste.replaceChildren();
  const etiketSirasi = ['belirsiz', 'insan', 'taklit'];
  const etiketMetni = { belirsiz: '?', insan: 'İnsan', taklit: 'Taklitçi' };
  for (const z of aktifZiyaretciler()) {
    const durum = oyuncuEtiketleri[z.key] || 'belirsiz';
    const row = document.createElement('div');
    row.className = 'gk-cep-satir';
    const adSpan = document.createElement('span');
    adSpan.textContent = `${z.vakit}. ${z.ad}`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gk-cep-tag';
    btn.dataset.durum = durum;
    btn.textContent = etiketMetni[durum];
    btn.onclick = () => {
      const sonraki = etiketSirasi[(etiketSirasi.indexOf(durum) + 1) % etiketSirasi.length];
      oyuncuEtiketleri[z.key] = sonraki;
      cepDefterCiz();
    };
    row.append(adSpan, btn);
    liste.append(row);
  }
  const eslesmeKutu = $('gk-cep-eslesme');
  if (eslesmeKutu) {
    const aktifVakit = sonsuzDurum ? sonsuzDurum.vakit : (Number(oyun?.story?.variablesState?.['vakit']) || 1);
    const aktifBelge = vakitBelgesiAl(aktifVakit);
    const ifadeler = vakitIfadeleri.get(aktifVakit) || [];
    if (!aktifBelge || ifadeler.length < 2 || !kapiModuAktif) {
      eslesmeKutu.hidden = true;
      eslesmeKutu.replaceChildren();
    } else {
      eslesmeKutu.hidden = false;
      eslesmeKutu.replaceChildren();
      const bas = document.createElement('div');
      bas.className = 'gk-cep-eslesme-bas';
      bas.textContent = sorulmusEslesmeler.has(aktifVakit)
        ? `İfade Karşılaştırma · ${aktifBelge.ad} (Sorgulandı)`
        : `İki İfadeyi Eşleştir · ${aktifBelge.ad}`;
      eslesmeKutu.append(bas);

      const turAd = { iddia: 'İddia', bulgu: 'Bulgu', tanik: 'Tanık' };
      for (const inf of ifadeler) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `gk-ifade-btn${seciliIfadeIdler.has(inf.id) ? ' secili' : ''}`;
        b.innerHTML = `<span class="gk-ifade-tur">${turAd[inf.tur] || inf.tur}</span>${inf.metin}`;
        b.onclick = () => {
          if (seciliIfadeIdler.has(inf.id)) {
            seciliIfadeIdler.delete(inf.id);
          } else {
            if (seciliIfadeIdler.size >= 2) {
              const ilk = seciliIfadeIdler.values().next().value;
              seciliIfadeIdler.delete(ilk);
            }
            seciliIfadeIdler.add(inf.id);
          }
          cepDefterCiz();
        };
        eslesmeKutu.append(b);
      }

      if (seciliIfadeIdler.size === 2 && !sorulmusEslesmeler.has(aktifVakit) && !konusmaKesildi.has(aktifVakit)) {
        const [idA, idB] = [...seciliIfadeIdler];
        const infA = ifadeler.find((x) => x.id === idA);
        const infB = ifadeler.find((x) => x.id === idB);
        const es = ifadeleriEslestir(infA, infB, aktifVakit, aktifBelge.karakter);
        if (es) {
          const ikna = beceriDegeri('ikna');
          const olasilik = etkinOlasilik(ikna, 'normal', es.tanikBonusu);
          const sBtn = document.createElement('button');
          sBtn.type = 'button';
          sBtn.className = 'gk-eslesme-soru-btn';
          sBtn.textContent = `${es.soru} · İkna %${olasilik.yuzde}${es.tanikBonusu ? ' (+1 tanık bonusu)' : ''}`;
          sBtn.onclick = () => {
            if (zarKilidi || bekleyenRisk || sorulmusEslesmeler.has(aktifVakit)) return;
            cepAcKapa(false);
            seciliIfadeIdler.clear();
            const { kayit } = kayitliIslemCoz(islemDefteri, {
              nobetId,
              vakit: aktifVakit,
              karakter: aktifBelge.karakter,
              eylem: 'eslesme',
              beceriId: 'ikna',
              beceri: ikna,
              zorluk: 'normal',
              bonus: es.tanikBonusu,
              maliyet: 0,
              dikkat: sonsuzDurum ? sonsuzDurum.dikkat : Number(oyun?.story?.variablesState?.['dikkat'] ?? 0),
              rng: rngAkis.zar,
            });
            if (!kayit) return;
            sorulmusEslesmeler.add(aktifVakit);
            nobetKaydet();
            foleyCal('secim', sesAcik, '../../../');
            zarAnimasyonuOynat(kayit, `İfade eşleştirme · İkna${es.tanikBonusu ? ' (Bonus)' : ''}`, () => {
              const z = kayit.zar;
              const defter = $('gk-defter');
              const tur = document.createElement('div');
              tur.className = 'gk-tur';
              tur.append(zarSeridiOlustur(kayit, es.tanikBonusu ? 'İkna (+1 Bonus)' : 'İkna'));
              const p = document.createElement('p');
              p.className = `tip-${aktifBelge.karakter}`;
              const cevap = z.basarili
                ? (aktifBelge.taklitMi ? es.taklitCevap : es.insanCevap)
                : genelBasarisizMetni('capraz', z.seviye === 'agir_basarisiz');
              tur.append(p);
              defter.append(tur);
              ritimliYaz(p, cevap, aktifBelge.karakter, false);
              if (z.basarili) {
                const notM = aktifBelge.taklitMi ? es.taklitDefter : es.insanDefter;
                cepNotEkle(`${aktifVakit}. Vakit (${notM})`);
                bulguEkle(aktifVakit, notM);
                portreIfadeAyarla(aktifBelge.karakter, 'korku', 2200);
              }
              sadeceSonTuruGoster(defter);
              beklemeKur(aktifVakit, aktifBelge);
            });
          };
          eslesmeKutu.append(sBtn);
        }
      }
    }
  }
  const hanciEl = $('gk-cep-hanci');
  if (hanciEl) {
    if (hanciSirriBulunan.size > 0) {
      hanciEl.hidden = false;
      const maddeler = HANCI_SIRRI_KAYNAKLAR.map((k) => {
        const acik = hanciSirriBulunan.has(k.id);
        return `<p class="gk-cep-hanci-madde${acik ? '' : ' kapali'}">${acik ? `✓ ${k.ad}: ${k.metin}` : `· ${k.ad}: Henüz doğrulanmadı.`}</p>`;
      }).join('');
      const sonNot = hanciSirriBulunan.size >= 3
        ? '<p class="gk-cep-hanci-madde" style="color:#f0c47a;font-style:italic;">Tüm izler birleşti: Eski hancı odunluğa kaçmadı; kapıdakilerin dışarıdan değil, önce içeriden isim çaldığını çözünce sürgüyü dışarıdan kilitledi.</p>'
        : '';
      hanciEl.innerHTML = `<div class="gk-cep-hanci-bas">Kayıp Hancının İzleri (${hanciSirriBulunan.size} / 3)</div>${maddeler}${sonNot}`;
    } else {
      hanciEl.hidden = true;
      hanciEl.replaceChildren();
    }
  }
  const arsivEl = $('gk-cep-arsiv');
  if (arsivEl) {
    const aktifVakit = sonsuzDurum ? sonsuzDurum.vakit : (Number(oyun?.story?.variablesState?.['vakit']) || 1);
    const acikVakalar = ARSIV_VAKALARI.filter((v) => aktifVakit >= v.vakit);
    arsivEl.innerHTML =
      '<div class="gk-cep-arsiv-bas">Eski Hancı Arşiv Notu · Yüz Çalan Sınıfları</div>' +
      '<p class="gk-cep-arsiv-satir"><b>Tip I (Kusurlu Benzer):</b> Kaynar bakır tasta kırağı tutar, cep saatinde ritim şaşar veya ağıtta ikinci oktav sızar.</p>' +
      '<p class="gk-cep-arsiv-satir"><b>Tip II (Gölge Gecikmesi):</b> Kandil sallanınca gölge yarım nefes geç kıpırdar veya monolit yönüne ters uzar.</p>' +
      '<p class="gk-cep-arsiv-satir"><b>Tip III (Eksiksiz Kopya):</b> Sınamalarda bir kanal yanıltıcı olabilir; kâğıdı, tarihi ya da tanığın sözü çelişir.</p>' +
      acikVakalar.map((v) => `<div class="gk-cep-vaka"><span class="gk-cep-vaka-no">${v.no}</span><p class="gk-cep-arsiv-satir">${v.metin}</p></div>`).join('');
  }
  const notEl = $('gk-cep-notlar');
  notEl.innerHTML = cepNotlari.length
    ? cepNotlari.map((n) => `<div>${n}</div>`).join('')
    : '<div style="opacity:.6;">Henüz kayıtlı kanıt yok. İnceleme, belge, emanet veya çapraz sorgu notları buraya düşer.</div>';

  // 5 Şafak Sonu koleksiyonu
  let acilanlar = [];
  try { acilanlar = JSON.parse(localStorage.getItem(SONLAR_DEPO) || '[]'); } catch {}
  if (!Array.isArray(acilanlar)) acilanlar = [];
  const tumSonlar = [
    { ad: 'Şafak Tanığı', ipucu: 'Yalnızca insanları içeri al' },
    { ad: 'Boş Ocak', ipucu: 'Kimseyi içeri alma' },
    { ad: 'Kanlı Eşik', ipucu: 'Bir taklitçi ve gerçek avcı' },
    { ad: 'İçerideki Ses', ipucu: 'Yanlış kapıyı aç' },
    { ad: 'Geçidin Yeni Hancısı', ipucu: '2. Geceyi kusursuz bitir' },
  ];
  let sonKutu = panel.querySelector('.gk-cep-sonlar');
  if (!sonKutu) {
    sonKutu = document.createElement('div');
    sonKutu.className = 'gk-cep-sonlar';
    panel.append(sonKutu);
  }
  sonKutu.innerHTML = `<div class="gk-cep-sonlar-bas">Şafak Sonları (${acilanlar.length} / 5)</div>` +
    tumSonlar.map((s) => {
      const varMi = acilanlar.includes(s.ad);
      return `<div class="gk-cep-son${varMi ? ' acik' : ''}">${varMi ? '✓ ' + s.ad : '· ??? — ' + s.ipucu}</div>`;
    }).join('') +
    `<button type="button" class="gk-cep-mod-btn" id="gk-sonsuz-baslat">❄ Bitmeyen Tipi (Sonsuz Mod · Rekor: ${rekorAl()} Vakit)</button>`;
  sonKutu.querySelector('#gk-sonsuz-baslat').onclick = () => {
    cepAcKapa(false);
    sonsuzModBaslat();
  };
}

function kapiBaskiGoster(metin = '', krizMi = false) {
  const el = $('gk-kapi-baski');
  if (!el) return;
  if (!metin) {
    el.hidden = true;
    el.classList.remove('kriz');
    el.textContent = '';
    return;
  }
  el.textContent = metin;
  el.classList.toggle('kriz', Boolean(krizMi));
  el.hidden = false;
}

function beklemeDurdur() {
  beklemeTimer.iptal();
  kandilTimer.iptal();
  clearTimeout(donukBakisTimer);
  donukBakisTimer = 0;
  clearTimeout(desyncSusTimer);
  desyncSusTimer = 0;
  clearTimeout(subliminalTimer);
  subliminalTimer = 0;
  clearTimeout(subliminalGeriTimer);
  subliminalGeriTimer = 0;
  clearTimeout(baskiGeriDonTimer);
  baskiGeriDonTimer = 0;
  clearTimeout(ocakKriziTimer);
  ocakKriziTimer = 0;
  $('gk-portre-kap')?.classList.remove('gk-donuk-bakis');
  kapiBaskiGoster('');
}

// Subliminal 95 ms yüz kayması (kimlikten tamamen bağımsız — oyuncuya "az önce yüzü mü kaydı?" şüphesi verir)
function subliminalKaymaPlanla(vakit, belgeVeri) {
  clearTimeout(subliminalTimer);
  clearTimeout(subliminalGeriTimer);
  subliminalTimer = 0;
  subliminalGeriTimer = 0;
  if (!belgeVeri || vakit < 2 || azHareket()) return;
  const kar = belgeVeri.karakter;
  const ifadeler = KARAKTER_META[kar]?.ifadeler;
  const hedefIfade = ifadeler?.bozuk ? 'bozuk' : (ifadeler?.korku ? 'korku' : null);
  if (!hedefIfade) return;
  const bekleMs = 12400 + (vakit % 3) * 1400;
  subliminalTimer = setTimeout(() => {
    subliminalTimer = 0;
    if (zamanlayiciDuraklatilmaliMi() || !kapiModuAktif) return;
    if (aktifPortreKarakter !== kar || ifadeGeriDonTimer || konusmaIfadeTimer) return;
    const img = $('gk-portre');
    if (!img) return;
    img.src = portreYoluBul(kar, hedefIfade);
    subliminalGeriTimer = setTimeout(() => {
      subliminalGeriTimer = 0;
      if (aktifPortreKarakter === kar && !ifadeGeriDonTimer && !konusmaIfadeTimer) {
        img.src = portreYoluBul(kar, 'normal');
      }
    }, 95);
  }, bekleMs);
}

// İnce atmosferik kapı bekleme ritmi (konuşmayı asla silmez, kimliği bedava ele vermez)
function beklemeKur(vakit, belgeVeri) {
  beklemeDurdur();
  if (!belgeVeri) return;
  subliminalKaymaPlanla(vakit, belgeVeri);

  const geceMeta = KUSATMA_GECELERI[geceDagilim?.geceNo || 1] || KUSATMA_GECELERI[1];
  beklemeTimer.baslat(geceMeta.beklemeMs, () => {
    if (zamanlayiciDuraklatilmaliMi() || !kapiModuAktif) return;
    kapiRitmiCal(belgeVeri.karakter, false, sesAcik);

    beklemeTimer.baslat(22000, () => {
      if (zamanlayiciDuraklatilmaliMi() || !kapiModuAktif) return;
      sinemaSars($('gk-sol'));
      kalpAtisiCal(0.85, sesAcik);
      foleyCal('darbe', sesAcik, '../../../');
    });
  });
}

function riskKilitUygula(kilitli) {
  const sag = document.querySelector('.gk-sag');
  if (sag) sag.classList.toggle('gk-risk-kilitli', Boolean(kilitli));
  const kutu = $('gk-hotspots');
  if (kutu && kilitli) {
    for (const btn of kutu.querySelectorAll('.gk-hotspot')) btn.disabled = true;
  }
  zamanlayicilariSenkronla();
}

function metanetTetikle(tetikId, vakit) {
  if (!aktifGecmis) return null;
  const olayId = `${nobetId}:${vakit}:${tetikId}`;
  const sonuc = metanetKontrolu({
    olayId,
    tetikId,
    mevcutMetanet,
    islenmisOlaylar: metanetOlaylari,
    rng: rngAkis.zar,
  });
  if (!sonuc.tetiklendi) return sonuc;
  mevcutMetanet = sonuc.yeniMetanet;
  diegeticHudCiz();
  cepNotEkle(`${vakit}. Vakit (Metanet): ${sonuc.tetik.ad} (${sonuc.kayip > 0 ? `−${sonuc.kayip}` : '0'} metanet).`);
  if (sonuc.kayip > 0) {
    pixiOrnek?.korkuDarbesi(0.95, 220);
    bantTakilmaCal(sesAcik);
    kalpAtisiCal(1.0, sesAcik);
    korkuGlitchOynat();
    haptik([25, 40, 25]);
  }
  korkuSeviyesiGuncelle();
  nobetKaydet();
  return sonuc;
}

function nobetiDevret(sebep = 'Metanetin tükendi. Sürgüyü bir sonraki bekçiye bırakıp ocaktan çekildin.') {
  beklemeDurdur();
  kandilTimer.iptal();
  zarKatmaniKapat();
  bekleyenRisk = null;
  riskKilitUygula(false);
  $('gk-risk-kutu').hidden = true;
  if (sonsuzDurum) {
    sonsuzBitir(`Nöbeti devret — ${sebep}`);
    return;
  }
  sonBaslik = 'Nöbeti devret';
  nobetBittiBilgi = { sonAd: 'Nöbeti devret', sebep };
  delikAcikMi = false;
  $('gk-delik-btn').hidden = true;
  sekmeModuAyarla(false);
  korkuSeviyesiGuncelle();
  $('gk-belge-alan').hidden = true;
  $('gk-emanet-kap').hidden = true;
  $('gk-capraz-btn').hidden = true;
  if ($('gk-alamet-btn')) $('gk-alamet-btn').hidden = true;
  $('gk-surgu-alan').replaceChildren();
  const defter = $('gk-defter');
  defter.classList.add('safak-mod');
  const tur = document.createElement('div');
  tur.className = 'gk-tur';
  tur.innerHTML = `<span class="gk-son-rozet">SON · Nöbeti devret</span><p>${sebep}</p>`;
  defter.append(tur);
  sadeceSonTuruGoster(defter);
  const secEl = $('gk-secimler');
  secEl.replaceChildren();
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'gk-sec';
  b.innerHTML = '<span>↺</span><span>Yeni Gece Başlat</span>';
  b.onclick = () => baslat(false);
  secEl.append(b);
  nobetKaydet();
}

function riskKutusunuCiz() {
  const kutu = $('gk-risk-kutu');
  if (!kutu) return;
  if (!bekleyenRisk) {
    kutu.hidden = true;
    kutu.replaceChildren();
    riskKilitUygula(false);
    return;
  }
  const r = bekleyenRisk;
  const beceri = beceriDegeri(r.beceriId);
  const olasilik = etkinOlasilik(beceri, 'normal', 0);
  kutu.innerHTML =
    `<div class="gk-risk-bas">Riskli Tekrar · ${BECERI_ADLARI[r.beceriId]} %${olasilik.yuzde} · 0 dikkat</div>` +
    `<p class="gk-risk-metin">${r.teklif}</p>` +
    `<div class="gk-risk-aksiyonlar">` +
      `<button type="button" class="gk-risk-yaklas" id="gk-risk-yaklas">Yaklaş</button>` +
      `<button type="button" class="gk-risk-vazgec" id="gk-risk-vazgec">Vazgeç</button>` +
    `</div>`;
  kutu.hidden = false;
  riskKilitUygula(true);
  kalpAtisiCal(0.75, sesAcik);
  adimRehberiGuncelle();

  kutu.querySelector('#gk-risk-vazgec').onclick = () => {
    if (zarKilidi) return;
    bekleyenRisk = null;
    riskKutusunuCiz();
    if (sonsuzDurum) sonsuzSecimleriCiz();
    else secimleriYenile(r.vakit);
    nobetKaydet();
  };

  kutu.querySelector('#gk-risk-yaklas').onclick = () => {
    if (zarKilidi || !bekleyenRisk) return;
    const secilen = bekleyenRisk;
    tekrarKullanildi.add(secilen.vakit);
    bekleyenRisk = null;
    riskKutusunuCiz();

    const { kayit } = kayitliIslemCoz(islemDefteri, {
      nobetId,
      vakit: secilen.vakit,
      karakter: secilen.karakter,
      eylem: secilen.eylem,
      beceriId: secilen.beceriId,
      beceri,
      zorluk: 'normal',
      maliyet: 0,
      deneme: 2,
      dikkat: sonsuzDurum ? sonsuzDurum.dikkat : Number(oyun?.story?.variablesState?.['dikkat'] ?? 0),
      rng: rngAkis.zar,
    });
    if (!kayit) return;
    bekleyenZar = {
      tip: 'risk',
      kayit,
      vakit: secilen.vakit,
      karakter: secilen.karakter,
      eylem: secilen.eylem,
      bedelTipi: secilen.bedelTipi,
      bedelMetni: secilen.bedelMetni,
      basariMetni: secilen.basariMetni || '',
      basariDefter: secilen.basariDefter || '',
      taklitMi: secilen.taklitMi,
      yanilticiMi: Boolean(secilen.yanilticiMi),
    };
    nobetKaydet();
    foleyCal('secim', sesAcik, '../../../');
    zarAnimasyonuOynat(kayit, `Riskli tekrar · ${BECERI_ADLARI[secilen.beceriId]}`, () => {
      riskSonucunuUygula(kayit, secilen);
    });
  };
}

function riskSonucunuUygula(kayit, secilen) {
  const z = kayit.zar;
  const defter = $('gk-defter');
  const tur = document.createElement('div');
  tur.className = 'gk-tur';
  tur.append(zarSeridiOlustur(kayit, `${BECERI_ADLARI[secilen.beceriId]} (Tekrar)`));
  const p = document.createElement('p');
  if (z.basarili) {
    let metin = secilen.basariMetni;
    let notMetin = secilen.basariDefter;
    const yanilticiMi = Boolean(secilen.yanilticiMi);
    if (!metin && ESIK_SINAMALARI[secilen.eylem]) {
      const s = ESIK_SINAMALARI[secilen.eylem];
      metin = sinamaMetniAl(secilen.karakter, secilen.eylem, { taklitMi: secilen.taklitMi, yanilticiMi });
      notMetin = `${s.ad}: ${metin.slice(0, 90)}`;
    } else if (!metin && secilen.vakit === 1 && secilen.karakter === 'selim' && SELIM_P1_SAHNE.kanallar[secilen.eylem]) {
      const dal = secilen.taklitMi ? SELIM_P1_SAHNE.kanallar[secilen.eylem].taklit : SELIM_P1_SAHNE.kanallar[secilen.eylem].insan;
      metin = dal[z.seviye] || dal.normal;
      notMetin = dal.defter;
    }
    metin = metin || 'İkinci girişimde aralıktaki ayrıntıyı net biçimde yakaladın.';
    tur.append(p);
    defter.append(tur);
    ritimliYaz(p, metin, 'anlatici', false);
    if (notMetin) {
      cepNotEkle(`${secilen.vakit}. Vakit (Tekrar): ${notMetin}`);
      bulguEkle(secilen.vakit, notMetin);
    }
    if (secilen.eylem === 'golge' && secilen.taklitMi && !yanilticiMi) {
      metanetTetikle('ayri_golge', secilen.vakit);
    }
    if (['goz', 'el', 'nefes', 'golge'].includes(secilen.eylem)) {
      vizor.ac({ karakter: secilen.karakter, kanal: secilen.eylem, mod: yanilticiMi ? 'belirsiz' : (secilen.taklitMi ? 'taklit' : 'insan') });
    }
  } else {
    // İkinci başarısızlık: açıklanan bedeli bir kez uygula.
    tur.append(p);
    defter.append(tur);
    ritimliYaz(p, secilen.bedelMetni, 'anlatici', false);
    cepNotEkle(`${secilen.vakit}. Vakit (Risk bedeli): ${secilen.bedelMetni}`);
    if (secilen.bedelTipi === 'sustur') {
      konusmaKesildi.add(secilen.vakit);
      sorulmusCapraz.add(secilen.vakit);
    } else if (secilen.bedelTipi === 'belge_cek') {
      cozulmusBelgeler.add(secilen.vakit);
    } else if (secilen.bedelTipi === 'metanet_sarsinti') {
      pixiOrnek?.korkuDarbesi(0.9, 220);
    }
  }
  turuGoster(defter);
  diegeticHudCiz();
  if (sonsuzDurum) {
    belgeAlaniCiz(secilen.vakit, true);
    sonsuzSecimleriCiz();
  } else {
    secimleriYenile(secilen.vakit);
  }
  beklemeKur(secilen.vakit, vakitBelgesiAl(secilen.vakit));
  nobetKaydet();
}

function riskTeklifiKontrolEt({ kayit, vakit, karakter, basariMetni = '', basariDefter = '', taklitMi = false, yanilticiMi = false }) {
  const uygun = riskliTekrarUygunMu({
    kayit,
    tekrarKullanildi: tekrarKullanildi.has(vakit),
    konusmaKesildi: konusmaKesildi.has(vakit),
    belgeCekildi: cozulmusBelgeler.has(vakit),
  });
  if (!uygun) return false;
  bekleyenRisk = {
    ...uygun,
    vakit,
    karakter,
    basariMetni,
    basariDefter,
    taklitMi,
    yanilticiMi: Boolean(yanilticiMi),
  };
  riskKutusunuCiz();
  nobetKaydet();
  return true;
}

function sohbetAlaniCiz(vakit, goster) {
  const kap = $('gk-diyalog-cevaplar');
  if (!kap) return;
  let liste = kap.querySelector('.gk-sohbet-liste');
  const belge = goster ? vakitBelgesiAl(vakit) : null;
  const sorular = belge ? KARAKTER_SOHBET[belge.karakter] : null;
  if (!sorular || !belge) {
    if (liste) liste.remove();
    konusmaAsamaGuncelle(0);
    return;
  }
  konusmaAsamaGuncelle(vakit);
  if (!liste) {
    liste = document.createElement('div');
    liste.className = 'gk-sohbet-liste';
    kap.prepend(liste);
  }
  liste.replaceChildren();
  const sustu = konusmaKesildi.has(vakit);
  const ilkAnahtar = `${vakit}:${sorular[0].id}`;
  const ilkSoruldu = sorulmusSohbetler.has(ilkAnahtar);

  const eylemSatirlariEkle = () => {
    if (!ilkSoruldu && !sustu) return;
    const kalanDikkat = Math.max(0, Number($('gk-sekme-dikkat')?.textContent || 0));
    const inceleBtn = document.createElement('button');
    inceleBtn.type = 'button';
    inceleBtn.className = 'gk-sohbet-btn gk-sohbet-eylem';
    inceleBtn.textContent = kalanDikkat > 0
      ? `“İçeri girmeden önce eşik sınamasından geçeceksin.” (${kalanDikkat})`
      : '“İçeri girmeden önce eşik sınamasından geçeceksin.”';
    inceleBtn.onclick = (e) => {
      e.stopPropagation();
      if (zarKilidi || bekleyenRisk) return;
      foleyCal('secim', sesAcik, '../../../');
      sekmeAyarla('incele');
    };
    const belgeBtn = document.createElement('button');
    belgeBtn.type = 'button';
    belgeBtn.className = 'gk-sohbet-btn gk-sohbet-eylem';
    belgeBtn.textContent = '“Eşik emanetlerinden birini kullan.”';
    belgeBtn.onclick = (e) => {
      e.stopPropagation();
      if (zarKilidi || bekleyenRisk) return;
      foleyCal('secim', sesAcik, '../../../');
      sekmeAyarla('belge');
    };
    liste.append(inceleBtn, belgeBtn);
  };

  if (sustu) {
    const not = document.createElement('p');
    not.className = 'gk-sohbet-bitti';
    not.textContent = 'Karşındaki ağzını kapattı — artık cevap vermiyor.';
    liste.append(not);
    eylemSatirlariEkle();
    return;
  }

  // Dallanan 2 katmanlı RPG diyaloğu: önce tanışma (Q1), sonra takip soruları, ardından derin lore & doğal sıkıştırma (sikistir: true)
  const takipSoruldu = sorular.slice(1).some((s) => !s.derin && !s.sikistir && sorulmusSohbetler.has(`${vakit}:${s.id}`));
  const gorunenler = !ilkSoruldu
    ? [sorular[0]]
    : sorular.slice(1).filter((s) => !sorulmusSohbetler.has(`${vakit}:${s.id}`) && ((!s.derin && !s.sikistir) || takipSoruldu));

  for (const s of gorunenler) {
    const anahtar = `${vakit}:${s.id}`;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-sohbet-btn';
    b.textContent = s.soru;
    b.onclick = (e) => {
      e.stopPropagation();
      if (zarKilidi || bekleyenRisk || sorulmusSohbetler.has(anahtar) || konusmaKesildi.has(vakit)) return;
      sorulmusSohbetler.add(anahtar);
      if (sorulmusSohbetler.size === 1 || !vakitIfadeleri.get(vakit)?.some((x) => x.tur === 'iddia')) {
        const kMeta = KADRO_P3[belge.karakter];
        const iddiaMetin = (vakit === 1 && belge.karakter === 'selim' && !sonsuzDurum) ? SELIM_P1_SAHNE.iddia : kMeta?.iddia;
        if (iddiaMetin) ifadeEkle(vakit, belge.karakter, 'iddia', iddiaMetin);
      }
      // İlk soruyla birlikte yabancı kendini tanıttığı için başlıkta gerçek adı açılır
      const basEl = $('gk-baslik');
      if (basEl && basEl.textContent.includes('Kapıdaki Yabancı')) {
        basEl.textContent = basEl.textContent.replace('Kapıdaki Yabancı', belge.ad);
      }
      // V2: Derin lore soruları kozmik iz biriktirir (6. Gizli Son: Kör Yıldızın Uyanışı)
      if (s.derin && !belge.taklitMi) kozmikIz += 1;
      // V2.2: Doğal konuşma içi "Tekrar anlat" sıkıştırması — taklitçi ezberden tekrarlar + 1.6s stratejik sessizlik!
      if (s.sikistir && belge.taklitMi) {
        if (sesAcik) ortamSessizlik(1600);
        fisiltiCal(sesAcik, 0.55);
        basarimAc('tekrar_yakaladin');
        cepNotEkle(`${vakit}. Vakit (Tekrar Sorma): Aynı cümleyi neredeyse kelime kelime ezberden tekrarladı.`);
      } else if (s.sikistir && !belge.taklitMi) {
        portreIfadeAyarla(belge.karakter, 'korku', 2600);
        cepNotEkle(`${vakit}. Vakit (Tekrar Sorma): Sıkıştırılınca sinirlenip yeni insani ayrıntı verdi.`);
      }
      // V2 İmza Olay 1 — Gelin Leyla Siren UI Manipülasyonu: 2+ soruda reddetme butonu titrer
      if (belge.karakter === 'leyla') {
        const leylaSoruSayi = [...sorulmusSohbetler].filter((x) => x.startsWith(`${vakit}:`)).length;
        if (leylaSoruSayi >= 2) {
          fisiltiCal(sesAcik);
          setTimeout(() => {
            for (const btn of document.querySelectorAll('.gk-karar-kilitle, #gk-secimler .gk-sec')) {
              if (/açmıyorum|uzaklaş|kilitle/i.test(btn.textContent || '')) {
                btn.classList.remove('gk-siren-titreme');
                void btn.offsetWidth;
                btn.classList.add('gk-siren-titreme');
              }
            }
          }, 180);
        }
      }
      sohbetAlaniCiz(vakit, true);
      adimIpucuGuncelle(vakit);
      caprazAlaniCiz(vakit, true);
      alametAlaniCiz(vakit, true);
      foleyCal('secim', sesAcik, '../../../');
      if (aktifYazici) { aktifYazici(); aktifYazici = null; }
      retroAkisDurdur();
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';
      const soruP = document.createElement('p');
      soruP.className = 'gk-soru-etiket';
      soruP.textContent = `Sen: ${s.soru}`;
      const cevapP = document.createElement('p');
      cevapP.className = `tip-${belge.karakter}`;
      const cevapMetin = belge.taklitMi ? s.taklit : s.insan;
      tur.append(soruP, cevapP);
      defter.append(tur);
      sadeceSonTuruGoster(defter);
      clearTimeout(donukBakisTimer);
      donukBakisTimer = 0;
      const kap = $('gk-portre-kap');
      const durakMs = azHareket() ? 0 : (vakit >= 2 ? 110 : 70);
      if (durakMs > 0) {
        kap?.classList.add('gk-donuk-bakis');
        donukBakisTimer = setTimeout(() => {
          donukBakisTimer = 0;
          kap?.classList.remove('gk-donuk-bakis');
          ritimliYaz(cevapP, cevapMetin, belge.karakter, false);
        }, durakMs);
      } else {
        ritimliYaz(cevapP, cevapMetin, belge.karakter, false);
      }
      cepNotEkle(`${vakit}. Vakit (Konuşma): ${cevapMetin.slice(0, 96)}${cevapMetin.length > 96 ? '…' : ''}`);
      nobetKaydet();
    };
    liste.append(b);
  }
  eylemSatirlariEkle();
}

function caprazAlaniCiz() {
  // Tasarım kararı: "Üstüne git" çapraz sorgu butonu kaldırıldı (sade doğal konuşma akışı).
  const btn = $('gk-capraz-btn');
  if (btn) btn.hidden = true;
  return;
}

function _eskiCaprazAlaniCiz(vakit, goster) {
  const btn = $('gk-capraz-btn');
  if (sonsuzDurum) {
    btn.hidden = true;
    return;
  }
  const belge = goster ? vakitBelgesiAl(vakit) : null;
  const p1SelimMi = Boolean(!sonsuzDurum && vakit === 1 && belge?.karakter === 'selim');
  const veri = p1SelimMi ? SELIM_P1_SAHNE.kanallar.capraz : (belge ? GECE_KAPISI_CAPRAZ[belge.karakter] : null);
  if (!veri || !belge || !sorguAcikMi(vakit)) {
    btn.hidden = true;
    return;
  }
  if (aktifSekme !== 'konus' && !sorulmusCapraz.has(vakit) && $('gk-nokta-konus')) {
    $('gk-nokta-konus').hidden = false;
  }
  const soruldu = sorulmusCapraz.has(vakit);
  const sustu = konusmaKesildi.has(vakit);
  const beceri = beceriDegeri('ikna');
  const olasilik = etkinOlasilik(beceri, 'normal', 0);
  btn.hidden = false;
  btn.disabled = soruldu || sustu;
  const kisaSoru = veri.soru.replace(/^Sorgula:\s*/i, '');
  btn.innerHTML = soruldu
    ? `<span class="gk-rozet-etiket">Soruldu</span>${kisaSoru}`
    : sustu
      ? `<span class="gk-rozet-etiket">Sustu</span>Karşındaki artık konuşmuyor`
      : `<span class="gk-rozet-etiket ucretsiz">Üstüne git</span>${kisaSoru} · İkna %${olasilik.yuzde}`;
  btn.title = `İkna · Normal · ${beceri} veya altı · 0 dikkat`;
  btn.onclick = (e) => {
    e.stopPropagation();
    if (zarKilidi || bekleyenRisk || sorulmusCapraz.has(vakit) || konusmaKesildi.has(vakit)) return;
    const { kayit } = kayitliIslemCoz(islemDefteri, {
      nobetId,
      vakit,
      karakter: belge.karakter,
      eylem: 'capraz',
      beceriId: 'ikna',
      beceri,
      zorluk: 'normal',
      maliyet: 0,
      dikkat: sonsuzDurum ? sonsuzDurum.dikkat : Number(oyun?.story?.variablesState?.['dikkat'] ?? 0),
      rng: rngAkis.zar,
    });
    if (!kayit) return;
    sorulmusCapraz.add(vakit);
    caprazAlaniCiz(vakit, true);
    foleyCal('secim', sesAcik, '../../../');
    zarAnimasyonuOynat(kayit, 'Çapraz sorgu · İkna', () => {
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';
      tur.append(zarSeridiOlustur(kayit, 'İkna'));
      const p = document.createElement('p');
      p.className = `tip-${belge.karakter}`;
      const z = kayit.zar;
      if (p1SelimMi) {
        const dal = belge.taklitMi ? veri.taklit : veri.insan;
        const cevap = z.basarili ? dal[z.seviye] : (z.seviye === 'agir_basarisiz' ? dal.agir_basarisiz : dal.basarisiz);
        tur.append(p);
        defter.append(tur);
        ritimliYaz(p, cevap, belge.karakter, false);
        if (z.basarili) {
          cepNotEkle(`1. Vakit (${dal.defter})`);
          bulguEkle(vakit, dal.defter);
          portreIfadeAyarla(belge.karakter, 'korku', 2400);
        }
      } else {
        const cevap = z.basarili
          ? (belge.taklitMi ? veri.taklit : veri.insan)
          : genelBasarisizMetni('capraz', z.seviye === 'agir_basarisiz');
        tur.append(p);
        if (z.basarili && belge.taklitMi) {
          tur.append(icSesKutusu(`ŞÜPHE [Çapraz Sorgu]: ${veri.taklitIpucu}`));
          pixiOrnek?.korkuDarbesi(0.75, 200);
          portreIfadeAyarla(belge.karakter, 'korku', 2400);
          cepNotEkle(`${vakit}. Vakit (Sorgu): ${veri.taklitIpucu}`);
          bulguEkle(vakit, veri.taklitIpucu);
        } else if (z.basarili) {
          cepNotEkle(`${vakit}. Vakit (Sorgu): Önceki ziyaretçi hakkında tutarlı cevap verdi.`);
          bulguEkle(vakit, 'Sorguda önceki ziyaretçi hakkında tutarlı yanıt verdi.');
        }
        defter.append(tur);
        ritimliYaz(p, cevap, belge.karakter, false);
      }
      sadeceSonTuruGoster(defter);
      if (!z.basarili && z.seviye === 'basarisiz') {
        const basariMetni = p1SelimMi
          ? (belge.taklitMi ? veri.taklit.normal : veri.insan.normal)
          : (belge.taklitMi ? veri.taklit : veri.insan);
        const basariDefter = p1SelimMi
          ? (belge.taklitMi ? veri.taklit.defter : veri.insan.defter)
          : (belge.taklitMi ? veri.taklitIpucu : 'Önceki ziyaretçi hakkında tutarlı cevap verdi.');
        riskTeklifiKontrolEt({ kayit, vakit, karakter: belge.karakter, basariMetni, basariDefter, taklitMi: belge.taklitMi });
      }
      beklemeKur(vakit, belge);
    });
  };
}

function alametAlaniCiz(vakit, goster) {
  const btn = $('gk-alamet-btn');
  if (!btn) return;
  const belge = goster ? vakitBelgesiAl(vakit) : null;
  const p1SelimMi = Boolean(!sonsuzDurum && vakit === 1 && belge?.karakter === 'selim');
  if (!p1SelimMi || !sorguAcikMi(vakit)) {
    btn.hidden = true;
    return;
  }
  const soruldu = sorulmusAlamet.has(vakit);
  const veri = SELIM_P1_SAHNE.kanallar.alamet;
  const beceri = beceriDegeri('halkInanislari');
  const olasilik = etkinOlasilik(beceri, 'normal', 0);
  btn.hidden = false;
  btn.disabled = soruldu;
  btn.innerHTML = soruldu
    ? `<span class="gk-rozet-etiket">Tartıldı</span>${veri.etiket}`
    : `<span class="gk-rozet-etiket ucretsiz">Alamet</span>${veri.etiket} · Halk inanışları %${olasilik.yuzde}`;
  btn.title = `Halk inanışları · Normal · ${beceri} veya altı · 0 dikkat`;
  btn.onclick = (e) => {
    e.stopPropagation();
    if (zarKilidi || bekleyenRisk || sorulmusAlamet.has(vakit)) return;
    const { kayit } = kayitliIslemCoz(islemDefteri, {
      nobetId,
      vakit,
      karakter: belge.karakter,
      eylem: 'alamet',
      beceriId: 'halkInanislari',
      beceri,
      zorluk: 'normal',
      maliyet: 0,
      dikkat: Number(oyun?.story?.variablesState?.['dikkat'] ?? 0),
      rng: rngAkis.zar,
    });
    if (!kayit) return;
    sorulmusAlamet.add(vakit);
    alametAlaniCiz(vakit, true);
    foleyCal('secim', sesAcik, '../../../');
    zarAnimasyonuOynat(kayit, 'Eşik alameti · Halk inanışları', () => {
      const dal = belge.taklitMi ? veri.taklit : veri.insan;
      const z = kayit.zar;
      const metin = z.basarili ? dal[z.seviye] : (z.seviye === 'agir_basarisiz' ? dal.agir_basarisiz : dal.basarisiz);
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';
      tur.append(zarSeridiOlustur(kayit, 'Halk inanışları'));
      const p = document.createElement('p');
      tur.append(p);
      defter.append(tur);
      ritimliYaz(p, metin, 'anlatici', false);
      if (z.basarili) {
        cepNotEkle(`1. Vakit (${dal.defter})`);
        bulguEkle(vakit, dal.defter);
        hanciSirriEkle('hanci_sir_1');
      } else if (z.seviye === 'basarisiz') {
        riskTeklifiKontrolEt({ kayit, vakit, karakter: belge.karakter, taklitMi: belge.taklitMi });
      }
      sadeceSonTuruGoster(defter);
      beklemeKur(vakit, belge);
    });
  };
}

function aktifZiyaretciler() {
  if (sonsuzDurum && geceDagilim?.vakitKarakter) {
    const k = geceDagilim.vakitKarakter[sonsuzDurum.vakit];
    return k && KARAKTER_META[k] ? [{ ...KARAKTER_META[k], vakit: sonsuzDurum.vakit }] : [];
  }
  if (!geceDagilim?.vakitKarakter) {
    return [KARAKTER_META.selim, KARAKTER_META.zubeyde, KARAKTER_META.bekir, KARAKTER_META.yusuf];
  }
  const vakitler = geceDagilim.ikinciGece ? [1, 2, 3, 4, 5] : [1, 2, 3, 4];
  return vakitler.map((v) => KARAKTER_META[geceDagilim.vakitKarakter[v]]).filter(Boolean);
}

function ikinciGeceAcikMi() {
  try {
    const k = JSON.parse(localStorage.getItem(SONLAR_DEPO) || '[]');
    const h = geceHafizaOku();
    return (Array.isArray(k) && (k.includes('Şafak Tanığı') || k.includes('Kanlı Eşik') || k.includes('Geçidin Yeni Hancısı')))
      || Number(h?.tamamlananGeceler || 0) >= 1;
  } catch { return false; }
}

function ucuncuGeceAcikMi() {
  return Number(geceHafizaOku()?.tamamlananGeceler || 0) >= 2;
}

function vakitBelgesiAl(vakit) {
  if (!geceDagilim?.vakitKarakter) return null;
  const karId = geceDagilim.vakitKarakter[vakit];
  const kok = GECE_KAPISI_BELGELER[karId];
  const meta = KARAKTER_META[karId];
  if (!kok || !meta) return null;
  const taklitMi = Boolean(geceDagilim[meta.key]);
  const varyant = taklitMi ? kok.taklit : kok.insan;
  return {
    karakter: kok.karakter,
    ad: kok.ad,
    taklitMi,
    gerilim: taklitMi ? kok.gerilim.taklit : kok.gerilim.insan,
    ...varyant,
  };
}

function inkIncelemeCalistir(secim) {
  if (zarKilidi || bekleyenRisk || !oyun?.story) return;
  const kanal = secimKanaliBul(secim.metin);
  if (!kanal) {
    foleyCal('secim', sesAcik, '../../../');
    odakUygula(secim.metin);
    sahneCiz(oyun.sec(secim.index));
    return;
  }
  const vakit = Number(oyun.story.variablesState['vakit']) || 1;
  const dikkat = Number(oyun.story.variablesState['dikkat'] ?? 0);
  if (dikkat <= 0) return;
  const belge = vakitBelgesiAl(vakit);
  const karakter = belge?.karakter || 'selim';

  // V3.1: d100 RNG zar duvarı kaldırıldı — 1 Dikkat harcayan oyuncu sınama sonucunu net görür (yalnız gecenin yanıltıcı kanalı belirsizdir).
  ilkIncelemeYapildi = true;
  if (ESIK_SINAMALARI[kanal]?.ses) ESIK_SINAMALARI[kanal].ses();
  else foleyCal('secim', sesAcik, '../../../');
  odakUygula(secim.metin);
  const adim = oyun.sec(secim.index);
  diegeticHudCiz();

  const yanilticiEslesiyor = geceDagilim?.yaniltici?.id === kanal;
  const sinamaVeri = ESIK_SINAMALARI[kanal];
  const defter = $('gk-defter');
  for (const el of defter.querySelectorAll('.gk-tur')) el.classList.add('eski');
  const turEl = document.createElement('div');
  turEl.className = 'gk-tur';

  if (sinamaVeri) {
    sinamaTercihKaydet(kanal);
    const metin = sinamaMetniAl(karakter, kanal, { taklitMi: Boolean(belge?.taklitMi), yanilticiMi: yanilticiEslesiyor, vakit });
    const p = document.createElement('p');
    turEl.append(p);
    defter.append(turEl);
    ritimliYaz(p, metin, 'anlatici', false);
    cepNotEkle(`${vakit}. Vakit (${sinamaVeri.ad}): ${metin.slice(0, 96)}${metin.length > 96 ? '…' : ''}`);
    bulguEkle(vakit, `${sinamaVeri.ad}: ${metin}`);
    if (belge?.taklitMi && !yanilticiEslesiyor) {
      if (kanal === 'golge') kozmikUcurumCal(sesAcik);
      if (kanal === 'nefes') gecikmeliYankiCal(sesAcik);
    }
  } else {
    adim.satirlar.forEach((s, idx) => {
      const p = document.createElement('p');
      turEl.append(p);
      if (idx === adim.satirlar.length - 1) ritimliYaz(p, s, 'anlatici', false);
      else p.replaceWith(metinNode(s));
    });
    defter.append(turEl);
  }

  if (kanal === 'golge' && belge?.taklitMi && !yanilticiEslesiyor) {
    metanetTetikle('ayri_golge', vakit);
  }

  vizor.ac({
    karakter,
    kanal,
    mod: !yanilticiEslesiyor ? (belge?.taklitMi ? 'taklit' : 'insan') : 'belirsiz',
  });

  turuGoster(defter);
  diegeticHudCiz();
  ocakIziCiz();
  adimIpucuGuncelle(vakit);
  secimleriListele(adim, vakit);
  beklemeKur(vakit, belge);
  nobetKaydet();
}

function secimleriListele(adim, vakit, { belgeYenile = true } = {}) {
  const secEl = $('gk-secimler');
  secEl.replaceChildren();
  const alSecim = adim.secimler.find((c) => c.metin.includes('Sürgüyü çek'));
  const kilitleSecim = adim.secimler.find((c) => c.metin.includes('Sürgüyü it'));
  const kapiMod = Boolean(alSecim && kilitleSecim);
  if ($('gk-grup-incele')) $('gk-grup-incele').hidden = !kapiMod;
  if ($('gk-grup-sorgu')) $('gk-grup-sorgu').hidden = !kapiMod;
  if (belgeYenile) belgeAlaniCiz(vakit, kapiMod);
  aletTepsisiCiz(adim, vakit, kapiMod);
  emanetBarCiz(vakit, kapiMod);
  sohbetAlaniCiz(vakit, kapiMod);
  caprazAlaniCiz(vakit, kapiMod);
  alametAlaniCiz(vakit, kapiMod);
  const normalSecimler = kapiMod
    ? adim.secimler.filter((c) => c !== alSecim && c !== kilitleSecim)
    : adim.secimler;
  normalSecimler.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-sec';
    b.innerHTML = `<span>${i + 1}.</span><span></span>`;
    incelemeEtiketi(b, c.metin);
    b.onclick = () => inkIncelemeCalistir(c);
    secEl.append(b);
  });
  hotspotlariGuncelle(normalSecimler);
  if (alSecim && kilitleSecim) surguKur(alSecim, kilitleSecim);
}

function hotspotlariGuncelle(secimler = []) {
  const kutu = $('gk-hotspots');
  if (!kutu) return;
  const KISA_AD = { 'gözlerine': 'Cep Saati', 'nefesini': 'Yarım Ağıt', 'ellerine': 'Bakır Tas', 'gölgesine': 'Ters Gölge' };
  for (const btn of kutu.querySelectorAll('.gk-hotspot')) {
    const anahtar = btn.dataset.incele;
    const kisaAd = KISA_AD[anahtar] || btn.textContent.split('·')[0].trim();
    const eslesen = secimler.find((c) => c.metin.toLowerCase().includes(anahtar));
    btn.disabled = !eslesen;
    if (eslesen) {
      const kanal = secimKanaliBul(eslesen.metin);
      const beceriId = kanal ? KANAL_BECERI[kanal] : null;
      const beceri = beceriId ? beceriDegeri(beceriId) : null;
      const yuzde = beceri != null ? etkinOlasilik(beceri, 'normal', 0).yuzde : null;
      const ad = (kanal && ESIK_SINAMALARI[kanal]?.ad) || eslesen.metin.replace(/\s*\(\d+ Dikkat\)$/, '');
      if (yuzde != null) {
        const bilgi = `${ad} · ${BECERI_ADLARI[beceriId]} %${yuzde} · −1 dikkat (Normal · ${beceri} veya altı)`;
        btn.textContent = `${kisaAd} · %${yuzde}`;
        btn.title = bilgi;
        btn.setAttribute('aria-label', bilgi);
      } else {
        btn.textContent = kisaAd;
      }
    } else {
      btn.textContent = kisaAd;
    }
    btn.onclick = eslesen ? () => inkIncelemeCalistir(eslesen) : null;
  }
}

// Kandil Yağı (+1 Dikkat) veya Belge İncele (-1 Dikkat) sonrası Ink seçim listesini ve hotspot'ları senkronlar
function secimleriYenile(vakit, secenekler = {}) {
  if (!oyun?.story || !vakit) return;
  try {
    oyun.story.ChoosePathString(`kapi_${vakit}_secim`);
    const adim = oyun.ilerle();
    secimleriListele(adim, vakit, secenekler);
  } catch {}
}

function ocakOdasiAcKapa(ac, ozelMesajHtml = '') {
  const modal = $('gk-ocak-oda');
  if (!modal) return;
  if (sonsuzDurum && ac === true) return;
  const durum = typeof ac === 'boolean' ? ac : modal.hidden;
  modal.hidden = !durum;
  const harlaBtn = $('gk-ocak-harla');
  if (harlaBtn) {
    harlaBtn.disabled = ocakHarlandi;
    harlaBtn.textContent = ocakHarlandi ? 'Ocak Harlandı' : 'Ocağı Harla (+4 Metanet)';
  }
  if (!durum) {
    ocakAtesi.durdur();
    const arkaImg = $('gk-arka');
    if (arkaImg) {
      arkaImg.src = kapiModuAktif
        ? '../../../img/sahne/gece-kapisi/kapi-dis-esik.webp?v=2'
        : '../../../img/sahne/gece-kapisi/han-giris.webp?v=2';
    }
    for (const b of document.querySelectorAll('#gk-han-odalar .gk-oda-btn')) {
      b.classList.toggle('aktif', b.dataset.oda === 'kapi');
    }
  }
  if (durum) {
    const arkaImg = $('gk-arka');
    if (arkaImg) arkaImg.src = '../../../img/sahne/gece-kapisi/ocak-odasi.webp?v=2';
    ocakOdasiCiz(ozelMesajHtml);
    ocakAtesi.baslat();
  }
  zamanlayicilariSenkronla();
}

// 7. Gecede en fazla 1 kısa Ocak Odası krizi: 2+ canlı misafir içerideyken (vakit >= 3) kısa yüzleşme açılır.
function ocakKriziKontrolEt(vakit) {
  if (sonsuzDurum || ocakKriziGecildi || vakit < 3) return;
  const vars = oyun?.story?.variablesState;
  if (!vars) return;
  const erkenTaklitVar = Boolean((vars['selim_iceride'] && vars['selim_taklit']) || (vars['zubeyde_iceride'] && vars['zubeyde_taklit']));
  const canlilar = aktifZiyaretciler().filter((z) => {
    if (!vars[`${z.key}_iceride`]) return false;
    const kayip = vakit >= 3 && erkenTaklitVar && !vars[`${z.key}_taklit`] && z.vakit <= 2;
    return !kayip;
  });
  if (canlilar.length < 2) return;
  ocakKriziGecildi = true;
  // Kimlik bayrağına bakmadan rastgele iki konuk seç (masumlar da birbirinden şüphelenebilir)
  const ilkInd = Math.floor(rngAkis.ziyaretci() * canlilar.length);
  const suclayan = canlilar[ilkInd];
  const kalanlar = canlilar.filter((z) => z.key !== suclayan.key);
  const hedef = kalanlar[Math.floor(rngAkis.ziyaretci() * kalanlar.length)];
  if (!suclayan || !hedef) return;
  const suclayanId = geceDagilim?.vakitKarakter?.[suclayan.vakit] || suclayan.key;
  const sohbet = OCAK_SOHBET[suclayanId] || OCAK_SOHBET.selim;
  clearTimeout(ocakKriziTimer);
  ocakKriziTimer = setTimeout(() => {
    ocakKriziTimer = 0;
    if (sonsuzDurum || !kapiModuAktif) return;
    // Ziyaretçinin konuşmasını zorla modal ile kesme; Ocak Odası butonunda sessizce bildir
    cepNotEkle(`Ocak (${suclayan.ad}, ${hedef.ad} hakkında): ${sohbet.suclama.slice(0, 90)}…`);
    const btn = $('gk-ocak-btn');
    if (btn && !btn.hidden && !btn.textContent.includes('· !')) {
      btn.textContent += ' · !';
    }
    nobetKaydet();
  }, 1150);
}

function ocakOdasiCiz(mesajHtml = '') {
  const grid = $('gk-ocak-grid');
  const diyalog = $('gk-ocak-diyalog');
  const vars = oyun?.story?.variablesState;
  if (!grid || !vars) return;
  grid.replaceChildren();
  if (mesajHtml && diyalog) {
    diyalog.innerHTML = mesajHtml;
    diyalog.hidden = false;
  } else if (diyalog && !mesajHtml) {
    diyalog.hidden = true;
  }

  const vakit = Number(vars['vakit']) || 1;
  const iceridekiler = aktifZiyaretciler().filter((z) => Boolean(vars[`${z.key}_iceride`]));
  if (!iceridekiler.length) {
    grid.innerHTML = '<p class="gk-ocak-kart-not">Ocak başında kimse yok. Yalnızca ateş çıtırdıyor...</p>';
    return;
  }
  // 4. Duvar / Ortam kayması: 3. vakitten sonra ocak odasında ince atmosferik huzursuzluk (kanıt metnini değiştirmez).
  if (vakit >= 3) {
    const kaymalar = [
      'Ocak taşının kenarında yeni erimiş kar suyu birikmiş.',
      'Duvar çıtasında daha önce olmayan taze tırnak izleri seçiliyor.',
      'Kandilin duvardaki gölgesi içerideki kişi sayısından bir fazla gibi oynuyor.',
    ];
    const notP = document.createElement('p');
    notP.className = 'gk-ocak-kart-not';
    notP.style.gridColumn = '1 / -1';
    notP.style.fontStyle = 'italic';
    notP.style.color = '#b8a48c';
    notP.textContent = kaymalar[(vakit + iceridekiler.length) % kaymalar.length];
    grid.append(notP);
  }
  const icerideKarSet = new Set(iceridekiler.map((z) => geceDagilim?.vakitKarakter?.[z.vakit] || z.key));
  const ikili = OCAK_IKILI_SOHBET.find((x) => icerideKarSet.has(x.cift[0]) && icerideKarSet.has(x.cift[1]));
  if (ikili) {
    const pIkili = document.createElement('p');
    pIkili.className = 'gk-ocak-ikili';
    pIkili.textContent = ikili.metin;
    grid.append(pIkili);
  }
  // V2 İmza Olay 2 — Ebe Zübeyde Ocak Başı Ahlaki Ültimatomu
  if (icerideKarSet.has('zubeyde') && iceridekiler.length >= 2 && !zubeydeKrizOldu) {
    const diger = iceridekiler.find((x) => (geceDagilim?.vakitKarakter?.[x.vakit] || x.key) !== 'zubeyde');
    if (diger) {
      const krizKutu = document.createElement('div');
      krizKutu.className = 'gk-ocak-ikili';
      krizKutu.innerHTML = `<strong>${diger.ad}:</strong> “Şu kadının yüzüne bak, miskin illeti var! Bize de bulaşacak, ya onu dışarı at ya ben giderim.”`;
      const savunBtn = document.createElement('button');
      savunBtn.type = 'button';
      savunBtn.className = 'gk-ocak-ozel-btn';
      savunBtn.textContent = '“Ebe Zübeyde kalacak. Korkundan masum bir kadını ayaza atmam.” (+4 Metanet)';
      savunBtn.onclick = () => {
        zubeydeKrizOldu = true;
        basarimAc('onyargiyi_kirdin');
        mevcutMetanet = Math.min(95, mevcutMetanet + 4);
        diegeticHudCiz();
        foleyCal('secim', sesAcik, '../../../');
        cepNotEkle('Ocak (Ahlaki Karar): Önyargıya karşı Ebe Zübeyde’yi savundun (+4 Metanet).');
        ocakOdasiCiz('<b>Ebe Zübeyde</b><div>Gözleri doldu, başını eğdi: “Allah senden razı olsun evladım... Yıllardır ilk kez biri kapıda arkamda durdu.”</div>');
      };
      krizKutu.append(savunBtn);
      grid.append(krizKutu);
    }
  }
  // V2 İmza Olay 3 — Deli Bekir Külahı Çıkarma & Kozmik Göl Vizyonu
  if (icerideKarSet.has('bekir') && !bekirVizyonOldu && !vars['bekir_taklit']) {
    const bekirBtn = document.createElement('button');
    bekirBtn.type = 'button';
    bekirBtn.className = 'gk-ocak-ozel-btn';
    bekirBtn.style.gridColumn = '1 / -1';
    bekirBtn.textContent = 'Deli Bekir fısıldıyor: “Külahı çıkarayım mı bekçi? Buzun altındakini sana da göstereyim...” (−6 Metanet · Kozmik İz)';
    bekirBtn.onclick = () => {
      bekirVizyonOldu = true;
      basarimAc('buzun_altina_baktin');
      kozmikIz += 1;
      mevcutMetanet = Math.max(10, mevcutMetanet - 6);
      diegeticHudCiz();
      kozmikUcurumCal(sesAcik);
      pixiOrnek?.korkuDarbesi(1.1, 340);
      sinemaSars($('gk-sol'));
      const arkaImg = $('gk-arka');
      if (arkaImg) {
        const onceki = arkaImg.src;
        arkaImg.src = '../../../img/sahne/gece-kapisi/son-kozmik.webp';
        setTimeout(() => { if (!$('gk-ocak-oda')?.hidden) arkaImg.src = onceki; }, 2600);
      }
      cepNotEkle('Ocak (Deli Bekir Vizyonu): Külahı çıkardı — bir anlığına donmuş gölün altındaki köşesiz kuleleri gördün.');
      ocakOdasiCiz('<b>Deli Bekir · Kozmik Vizyon</b><div>Kâğıt külahı kaldırdığı an odanın sesi kesildi. İki saniyeliğine donmuş bir gölün altında yatan devasa taş kuleler ve soluk bir yıldız gözünün önünden geçti. Bekir külahı hızla geri taktı: “Gördün mü? Artık sen de biliyorsun...”</div>');
    };
    grid.append(bekirBtn);
  }
  const erkenTaklitVar = Boolean((vars['selim_iceride'] && vars['selim_taklit']) || (vars['zubeyde_iceride'] && vars['zubeyde_taklit']));
  /* V4 Paket C: Canlı Ocak Isısı (içeride taklitçi varsa ateş maviye çalıp soğur — diegetic alarm) */
  const icerideTaklitSayisi = iceridekiler.filter((z) => Boolean(vars[`${z.key}_taklit`])).length;
  const ocakModalEl = $('gk-ocak-oda');
  if (ocakModalEl) {
    ocakModalEl.classList.toggle('gk-ocak-soguk', icerideTaklitSayisi > 0);
    ocakModalEl.classList.toggle('gk-ocak-sicak', icerideTaklitSayisi === 0 && iceridekiler.length > 0);
  }
  const isiSerit = document.createElement('div');
  isiSerit.className = `gk-ocak-isi-serit ${icerideTaklitSayisi > 0 ? 'soguk' : 'sicak'}`;
  isiSerit.textContent = icerideTaklitSayisi > 0
    ? 'Ocak Ateşi · Soğuk ve Soluk — Odun yanmasına rağmen alev maviye çalıyor; odada ters bir serinlik var.'
    : 'Ocak Ateşi · Harlı ve Sıcak — İçerideki nefesler ocağı canlı tutuyor.';
  grid.prepend(isiSerit);

  for (const z of iceridekiler) {
    const karId = geceDagilim?.vakitKarakter?.[z.vakit] || z.key;
    const taklit = Boolean(vars[`${z.key}_taklit`]);
    const kayip = vakit >= 3 && erkenTaklitVar && !taklit && z.vakit <= 2;
    const sohbet = OCAK_SOHBET[karId] || OCAK_SOHBET.selim;

    const kart = document.createElement('div');
    kart.className = `gk-ocak-kart${kayip ? ' kayip' : ''}`;
    kart.innerHTML =
      `<div class="gk-ocak-kart-ust">` +
        `<img src="${portreYoluBul(z, 'normal')}" alt="${z.ad}">` +
        `<div><div class="gk-ocak-kart-ad">${z.ad}</div><p class="gk-ocak-kart-not">${kayip ? 'Taburesi devrilmiş — ortada yok.' : sohbet.oturus}</p></div>` +
      `</div>`;

    if (!kayip) {
      const aks = document.createElement('div');
      aks.className = 'gk-ocak-aksiyon';
      const konusBtn = document.createElement('button');
      konusBtn.type = 'button';
      konusBtn.className = 'gk-ocak-konus-btn';
      konusBtn.textContent = ocakKonusulanlar.has(karId) ? 'Tekrar Konuş' : 'Konuş';
      konusBtn.onclick = () => {
        foleyCal('secim', sesAcik, '../../../');
        const ikinciMi = ocakKonusulanlar.has(karId);
        ocakKonusulanlar.add(karId);
        const anaSoz = ikinciMi
          ? (taklit ? (sohbet.taklitSoz2 || sohbet.taklitSoz) : (sohbet.insanSoz2 || sohbet.insanSoz))
          : (taklit ? sohbet.taklitSoz : sohbet.insanSoz);
        const paranoya = iceridekiler.length >= 2 ? `<p style="margin:0;color:#e6c9b8;font-style:italic;">${sohbet.suclama}</p>` : '';
        miriltiKonus(karId, anaSoz, sesAcik, false);
        ocakOdasiCiz(`<b>${z.ad}</b><div>${anaSoz}</div>${paranoya}`);
        cepNotEkle(`Ocak (${z.ad}): ${anaSoz.slice(0, 90)}…`);
      };

      const kovBtn = document.createElement('button');
      kovBtn.type = 'button';
      kovBtn.className = 'gk-ocak-kov-btn';
      kovBtn.textContent = 'Kapı Dışarı Et';
      kovBtn.onclick = () => {
        vars[`${z.key}_iceride`] = false;
        let catismaNot = '';
        if (taklit) {
          vars['taklitci_sayisi'] = Math.max(0, Number(vars['taklitci_sayisi'] || 0) - 1);
          mevcutMetanet = Math.max(5, mevcutMetanet - 8);
          if (sesAcik) ortamSessizlik(1400);
          kapiKirilmaCal(sesAcik);
          fisiltiCal(sesAcik);
          kalpAtisiCal(1.0, sesAcik);
          sinemaSars($('gk-sol'));
          catismaNot = ' <em style="color:#d98a7c;">(Kapı eşiğinde direndi; kandil bir an sönüp parladı, sürgüyü güçlükle bastırdın · −8 Metanet)</em>';
        } else {
          vars['insan_sayisi'] = Math.max(0, Number(vars['insan_sayisi'] || 0) - 1);
          mevcutMetanet = Math.max(5, mevcutMetanet - 12);
          foleyCal('kapiKapat', sesAcik, '../../../');
          kalpAtisiCal(0.8, sesAcik);
          catismaNot = ' <em style="color:#d9a67c;">(İçeridekiler birbirine baktı; gözlerinde korku ve güvensizlik belirdi · −12 Metanet)</em>';
        }
        diegeticHudCiz();
        korkuSeviyesiGuncelle();
        const tepki = taklit ? sohbet.taklitKov : sohbet.insanKov;
        cepNotEkle(`Ocak (Kovuldu · ${z.ad}): ${tepki.slice(0, 90)}…`);
        ocakIziCiz();
        ocakOdasiCiz(`<b>${z.ad} · Kapı Dışarı Edildi</b><div>${tepki}${catismaNot}</div>`);
        nobetKaydet();
      };
      aks.append(konusBtn, kovBtn);
      kart.append(aks);
    }
    grid.append(kart);
  }
}

function ocakIziCiz() {
  const alan = $('gk-ocak-iz');
  const btn = $('gk-ocak-btn');
  const vars = oyun?.story?.variablesState;
  if (!alan || !vars) return;
  const vakit = Number(vars['vakit']) || 1;
  const iceridekiler = aktifZiyaretciler().filter((z) => Boolean(vars[`${z.key}_iceride`]));
  if (btn) {
    btn.hidden = Boolean(sonsuzDurum || !iceridekiler.length);
    btn.textContent = `Ocak Odası (${iceridekiler.length})`;
  }
  if (!iceridekiler.length) { alan.hidden = true; return; }
  const erkenTaklitVar = Boolean((vars['selim_iceride'] && vars['selim_taklit']) || (vars['zubeyde_iceride'] && vars['zubeyde_taklit']));
  alan.hidden = false;
  let kayipVar = false;
  alan.innerHTML = iceridekiler.map((z) => {
    const kayip = vakit >= 3 && erkenTaklitVar && !vars[`${z.key}_taklit`] && z.vakit <= 2;
    if (kayip) kayipVar = true;
    const koruma = z.key === 'bekir';
    return `<span class="gk-ocak-tag${kayip ? ' kayip' : ''}${koruma ? ' koruma' : ''}">${z.ad}${koruma ? ' · Tetikte' : ''}</span>`;
  }).join('');
  alan.style.cursor = 'pointer';
  alan.onclick = () => ocakOdasiAcKapa(true);
  if (kayipVar) metanetTetikle('kayip_yuz', vakit);
}

function sonKaydet(sonAd) {
  let kume = [];
  try { kume = JSON.parse(localStorage.getItem(SONLAR_DEPO) || '[]'); } catch {}
  if (!Array.isArray(kume)) kume = [];
  if (sonAd && !kume.includes(sonAd)) kume.push(sonAd);
  try { localStorage.setItem(SONLAR_DEPO, JSON.stringify(kume)); } catch {}
  try { if (sonAd) localStorage.setItem(SON_GECE_DEPO, sonAd); } catch {}
  return kume.length;
}

function sonMuhruIndir(sonAd) {
  const vars = oyun?.story?.variablesState;
  const c = document.createElement('canvas');
  c.width = 960; c.height = 540;
  const ctx = c.getContext('2d');
  if (!ctx) return;

  // Koyu parşömen zemin + ince pirinç çerçeve
  const gr = ctx.createLinearGradient(0, 0, 0, 540);
  gr.addColorStop(0, '#161210');
  gr.addColorStop(1, '#0b090b');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 960, 540);

  ctx.strokeStyle = 'rgba(200,168,114,0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 912, 492);
  ctx.strokeStyle = 'rgba(200,168,114,0.18)';
  ctx.lineWidth = 1;
  ctx.strokeRect(32, 32, 896, 476);

  ctx.fillStyle = '#c8a872';
  ctx.font = '600 14px monospace';
  ctx.fillText(`RPG COMMUNITY · GECE KAPISI · ${aktifGecmis?.ad?.toUpperCase() || 'GECE BEKÇİSİ'} · METANET ${mevcutMetanet}`, 56, 72);

  ctx.fillStyle = '#ede3d2';
  ctx.font = '600 40px Georgia, serif';
  ctx.fillText(sonAd || 'Şafak', 56, 122);

  ctx.strokeStyle = 'rgba(200,168,114,0.28)';
  ctx.beginPath(); ctx.moveTo(56, 144); ctx.lineTo(904, 144); ctx.stroke();

  let y = 182;
  const liste = aktifZiyaretciler();
  const adimY = liste.length > 4 ? 42 : 48;
  for (const z of liste) {
    const iceride = Boolean(vars?.[`${z.key}_iceride`]);
    const taklit = Boolean(vars?.[`${z.key}_taklit`]);
    ctx.fillStyle = '#ede3d2';
    ctx.font = '600 19px Georgia, serif';
    ctx.fillText(`${z.vakit}. Vakit · ${z.ad}`, 56, y);

    ctx.fillStyle = taklit ? '#d47070' : '#9ab896';
    ctx.font = '600 14px monospace';
    ctx.fillText(taklit ? 'GERÇEK: TAKLİTÇİ' : 'GERÇEK: İNSAN', 470, y);

    ctx.fillStyle = '#c8a872';
    ctx.fillText(iceride ? 'KARAR: İÇERİ ALDIN' : 'KARAR: KİLİTLEDİN', 690, y);
    y += adimY;
  }

  // Sabah Geçit Kaydı özeti (2 satır)
  const kayit = gecitKaydiOlustur(sonAd, vars);
  ctx.strokeStyle = 'rgba(200,168,114,0.2)';
  ctx.beginPath(); ctx.moveTo(56, 404); ctx.lineTo(904, 404); ctx.stroke();
  ctx.fillStyle = '#d4c6ae';
  ctx.font = 'italic 15px Georgia, serif';
  const kelimeler = kayit.split(' ');
  let satir1 = '', satir2 = '';
  for (const k of kelimeler) {
    if ((satir1 + ' ' + k).length <= 92) satir1 = (satir1 + ' ' + k).trim();
    else satir2 = (satir2 + ' ' + k).trim();
  }
  ctx.fillText(satir1, 56, 430);
  if (satir2) ctx.fillText(satir2.slice(0, 96), 56, 452);

  // Balmumu mühür
  ctx.fillStyle = '#7a2226';
  ctx.beginPath(); ctx.arc(846, 94, 34, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c8a872'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(846, 94, 28, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#f3d9a8';
  ctx.font = '700 11px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ŞAFAK', 846, 98);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#9d907e';
  ctx.font = '400 13px monospace';
  ctx.fillText('rpgcommunity.live/araclar/ilk-oyun/gece-kapisi/', 56, 492);

  const a = document.createElement('a');
  a.download = `gece-kapisi-${(sonAd || 'safak').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
  a.href = c.toDataURL('image/png');
  a.click();
}

function odakSifirla() {
  clearTimeout(delikZamanlayici);
  vizor.durdur();
  konusmaDurumuAyarla(false);
  $('gk-sol').classList.remove('gk-odak');
  $('gk-portre-kap').classList.remove('zoom-goz', 'zoom-nefes', 'zoom-el', 'zoom-golge', 'gk-goz-dayadi');
  $('gk-odak-etiket').hidden = true;
}

function delikAc(acik) {
  const kap = $('gk-portre-kap');
  const btn = $('gk-delik-btn');
  if (btn.hidden) return;
  delikAcikMi = Boolean(acik);
  korkuSeviyesiGuncelle();
  clearTimeout(delikZamanlayici);
  kap.classList.toggle('gk-aralik-acik', acik);
  kap.classList.toggle('gk-aralik-kapali', !acik);
  btn.classList.toggle('aktif', acik);
  // Mobilde buton metnini açık/kapalı göster
  const dokunmatik = matchMedia('(pointer: coarse)').matches;
  kap.style.setProperty('--kapak', acik ? '1' : '0');
  btn.style.setProperty('--kapak', acik ? '1' : '0');
  btn.textContent = acik
    ? (dokunmatik ? 'Kapağı Kapat' : 'Gözetleme Açık (Kandili Gezdir)')
    : (dokunmatik ? 'Kapağı Kaydır / Dokun' : 'Kapağı Kaydır (Sürükle / Space)');
  if (acik) {
    // Kimlikten bağımsız gerilim: deliğe uzun bakınca dışarıdaki de içeri yaklaşır (kimliği bedava ele vermez).
    delikZamanlayici = setTimeout(() => {
      if (!btn.classList.contains('aktif')) return;
      kap.classList.add('gk-goz-dayadi');
      foleyCal('darbe', sesAcik, '../../../');
      fisiltiCal(sesAcik);
      kalpAtisiCal(0.9, sesAcik);
      kulakCinlamasiCal(0.75, sesAcik);
      korkuGlitchOynat();
      if (sesAcik) ortamSessizlik(900);
      pixiOrnek?.korkuDarbesi(1.15, 260);
      sinemaSars($('gk-sol'));
      haptik([25, 35, 30]);
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';
      tur.append(icSesKutusu('İÇGÜDÜ [Uyarı]: Aralığa uzun baktın, karşıdaki yüzünü tahtaya yaklaştırıp içeri göz attı.'));
      defter.append(tur);
      sadeceSonTuruGoster(defter);
    }, 2600);
  } else {
    kap.classList.remove('gk-goz-dayadi');
  }
}

function emanetBarCiz(vakit, goster) {
  const kap = $('gk-emanet-kap');
  const bar = $('gk-emanet-bar');
  bar.replaceChildren();
  const belge = goster ? vakitBelgesiAl(vakit) : null;
  if (!belge) { kap.hidden = true; bar.hidden = true; return; }
  kap.hidden = false;
  bar.hidden = false;
  const kalanAdet = Object.values(emanetler).filter(Boolean).length;
  $('gk-emanet-sayi').textContent = `${kalanAdet} / 3`;

  const tanimlar = [
    { id: 'tuz', ad: 'Kaya Tuzu', alt: 'Eşiğe serp (1 hak)' },
    { id: 'ayna', ad: 'Kırık Ayna', alt: 'Yansımaya bak (1 hak)' },
    { id: 'yag', ad: 'Kandil Yağı', alt: '+1 Dikkat (1 hak)' },
  ];
  for (const e of tanimlar) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-emanet';
    b.disabled = !emanetler[e.id];
    b.innerHTML = `${e.ad}<small>${emanetler[e.id] ? e.alt : 'Tükendi'}</small>`;
    b.onclick = () => {
      if (!emanetler[e.id]) return;
      clearTimeout(donukBakisTimer);
      donukBakisTimer = 0;
      $('gk-portre-kap')?.classList.remove('gk-donuk-bakis');
      emanetler[e.id] = false;
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';

      if (e.id === 'yag') {
        if (sonsuzDurum) {
          sonsuzDurum.dikkat += 1;
        } else {
          const mevcut = Number(oyun.story.variablesState['dikkat'] ?? 0);
          oyun.story.variablesState['dikkat'] = mevcut + 1;
        }
        kandilParlamaCal(sesAcik);
        emanetSahneEfektiOynat('yag', false);
        vizor.ac({ karakter: belge.karakter, kanal: 'yag', mod: belge.taklitMi ? 'taklit' : 'insan' });
        pixiOrnek?.korkuDarbesi(0.42, 220);
        tur.append(icSesKutusu('ESKİ BİLGİ [Kandil Yağı]: Fitile taze yağ döktün — alev yeniden canlandı (+1 Dikkat).'));
        defter.append(tur);
        diegeticHudCiz();
        belgeAlaniCiz(vakit, true);
        if (sonsuzDurum) {
          sonsuzSecimleriCiz();
          sohbetAlaniCiz(vakit, true);
        } else secimleriYenile(vakit);
      } else if (e.id === 'tuz') {
        tuzSerpmeCal(sesAcik);
        emanetSahneEfektiOynat('tuz', belge.taklitMi);
        vizor.ac({ karakter: belge.karakter, kanal: 'tuz', mod: belge.taklitMi ? 'taklit' : 'insan' });
        mevcutMetanet = Math.max(5, mevcutMetanet - 6);
        if (belge.taklitMi) {
          if (sesAcik) ortamSessizlik(1200);
          portreMaskeDusur();
          sinemaSars($('gk-sol'));
          tur.append(metinNode('Eşiğin altına bir avuç kaya tuzu serptin. Karşındaki ateş görmüş gibi bir adım geri sıçradı, ağzından kuru bir hırıltı döküldü.'));
          cepNotEkle(`${vakit}. Vakit (Kaya Tuzu): Tuz çizgisinden geri sıçradı.`);
        } else {
          mevcutMetanet = Math.max(5, mevcutMetanet - 6);
          portreIfadeAyarla(belge.karakter, 'korku', 1600);
          tur.append(metinNode('Eşiğin altına kaya tuzu serptin. Yüzü kireç gibi oldu: "Beni o şeylerden mi sandın?! Bu ayazda bana tuz mu serpiyorsun?" diye çıkıştı ama ayağını eşikten çekmedi.'));
          cepNotEkle(`${vakit}. Vakit (Kaya Tuzu): Öfkelendi ama yerinden kıpırdamadı.`);
        }
        diegeticHudCiz();
        korkuSeviyesiGuncelle();
        defter.append(tur);
      } else if (e.id === 'ayna') {
        aynaCatlamaCal(belge.taklitMi, sesAcik);
        emanetSahneEfektiOynat('ayna', belge.taklitMi);
        vizor.ac({ karakter: belge.karakter, kanal: 'ayna', mod: belge.taklitMi ? 'taklit' : 'insan' });
        mevcutMetanet = Math.max(5, mevcutMetanet - 8);
        if (belge.taklitMi) {
          if (sesAcik) ortamSessizlik(1100);
          portreMaskeDusur();
          tur.append(metinNode('Kırık aynayı kapı aralığından uzattın. Yüzü camda bir nefes geç belirdi, gözleri kırpmadan aynaya baktı; ardından sır ince bir çıtırtıyla çatladı.'));
          cepNotEkle(`${vakit}. Vakit (Kırık Ayna): Yansıması bir nefes geç geldi, cam çatladı.`);
        } else {
          portreIfadeAyarla(belge.karakter, 'korku', 1400);
          tur.append(metinNode('Kırık aynayı aralığa tuttun. Donmuş yüzü buğunun arkasında titreyerek belirdi; nefesinin buharı soğuk camı anında kapladı, yüzünü kaçırdı.'));
          cepNotEkle(`${vakit}. Vakit (Kırık Ayna): Buğu camı kapladı, yansıma gecikmeden geldi.`);
        }
        diegeticHudCiz();
        korkuSeviyesiGuncelle();
        defter.append(tur);
      }
      sadeceSonTuruGoster(defter);
      emanetBarCiz(vakit, true);
      nobetKaydet();
    };
    bar.append(b);
  }
}

function aletTepsisiCiz(adim, vakit, kapiMod) {
  const tepsi = $('gk-alet-tepsi');
  if (!tepsi) return;
  if (!kapiMod || adim?.bitti || sonsuzDurum || !vakit) {
    tepsi.hidden = true;
    tepsi.replaceChildren();
    return;
  }
  const dikkat = Number(oyun?.story?.variablesState?.['dikkat'] ?? 0);
  tepsi.replaceChildren();
  const ESYA_KOK = '../../../img/sahne/gece-kapisi/esya/';
  /* V5: Sıfır emoji — tüm nesneler Cleveland Museum CC0 gerçek 1890'lar müze fotoğrafları */
  const sinamaMap = [
    { anahtar: 'gözlerine', foto: 'saat.webp', etiket: 'Saat', ipucu: 'Kurmalı Cep Saati (1 Dikkat)' },
    { anahtar: 'ellerine', foto: 'tas.webp', etiket: 'Bakır Tas', ipucu: 'Kaynar Bakır Tas (1 Dikkat)' },
    { anahtar: 'nefesini', foto: 'defter.webp', etiket: 'Ağıt', ipucu: 'Yarım Ağıt & Yankı (1 Dikkat)' },
    { anahtar: 'gölgesine', foto: 'kandil.webp', etiket: 'Kandil', ipucu: 'Kandil & Gerçek Silüet Gölgesi (1 Dikkat)' },
  ];
  for (const s of sinamaMap) {
    const secim = (adim?.secimler || []).find((c) => c.metin.toLowerCase().includes(s.anahtar));
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-alet-btn';
    b.title = s.ipucu;
    b.disabled = !secim || dikkat <= 0;
    b.innerHTML = `<img class="gk-alet-foto" src="${ESYA_KOK}${s.foto}" alt="" draggable="false"><span class="gk-alet-ad">${s.etiket}</span>`;
    if (secim) b.onclick = () => incelemeSecimYap(secim);
    tepsi.append(b);
  }
  const ayir = document.createElement('span');
  ayir.className = 'gk-alet-ayir';
  ayir.setAttribute('aria-hidden', 'true');
  tepsi.append(ayir);
  const emanetMap = [
    { id: 'tuz', foto: 'tuz.webp', etiket: 'Tuz', ipucu: 'Kaya Tuzu (−6 Metanet)' },
    { id: 'ayna', foto: 'ayna.webp', etiket: 'Ayna', ipucu: 'Kırık Ayna (−8 Metanet)' },
    { id: 'yag', foto: 'yag.webp', etiket: 'Yağ', ipucu: 'Kandil Yağı (+1 Dikkat)' },
  ];
  for (const e of emanetMap) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-alet-btn emanet';
    b.title = e.ipucu;
    b.disabled = !emanetler[e.id];
    b.innerHTML = `<img class="gk-alet-foto" src="${ESYA_KOK}${e.foto}" alt="" draggable="false"><span class="gk-alet-ad">${e.etiket}</span>`;
    b.onclick = () => {
      const gercekBtn = [...document.querySelectorAll('#gk-emanet-bar button')].find((el) => el.dataset.emanet === e.id || el.textContent.toLowerCase().includes(e.id === 'yag' ? 'yağ' : e.id));
      if (gercekBtn && !gercekBtn.disabled) gercekBtn.click();
    };
    tepsi.append(b);
  }
  tepsi.hidden = false;
}

function odakUygula(metin) {
  const m = metin.toLowerCase();
  odakSifirla();
  let cls = '', label = '';
  if (m.includes('gözlerine')) { cls = 'zoom-goz'; label = 'Eşik Sınaması · Kurmalı Cep Saati'; }
  else if (m.includes('nefesini')) { cls = 'zoom-nefes'; label = 'Eşik Sınaması · Yarım Ağıt & Yankı'; }
  else if (m.includes('ellerine')) { cls = 'zoom-el'; label = 'Eşik Sınaması · Kaynar Bakır Tas'; }
  else if (m.includes('gölgesine')) { cls = 'zoom-golge'; label = 'Eşik Sınaması · Kandil & Ters Gölge'; }
  if (cls) {
    $('gk-sol').classList.add('gk-odak');
    $('gk-portre-kap').classList.add(cls);
    $('gk-odak-etiket').textContent = label;
    $('gk-odak-etiket').hidden = false;
    if (sesAcik) ortamSessizlik(900);
  }
}

// Seçimler yerleşince yeni turun başını göster. Eski satırlar yukarı kaydırılabilir.
function turuGoster(defter) {
  sadeceSonTuruGoster(defter);
}

function incelemeEtiketi(b, metin) {
  // Kararlı kanal kimliği üzerinden beceri ve olasılık bağlanır; bedel sabit 1 dikkattir.
  const ad = metin.replace(/\s*\(\d+ Dikkat\)$/, '');
  const kanal = secimKanaliBul(metin);
  if (!kanal) {
    b.lastChild.textContent = ad;
    return;
  }
  const sinama = ESIK_SINAMALARI[kanal];
  const beceriId = KANAL_BECERI[kanal];
  const beceri = beceriDegeri(beceriId);
  const olasilik = etkinOlasilik(beceri, 'normal', 0);
  const beceriAd = BECERI_ADLARI[beceriId];
  b.lastChild.textContent = sinama ? sinama.replik : ad;
  const kisa = document.createElement('span');
  kisa.className = 'gk-kisa';
  const kisaAd = sinama ? sinama.kisa : (kanal === 'goz' ? 'Cep Saati' : kanal === 'el' ? 'Bakır Tas' : kanal === 'nefes' ? 'Yarım Ağıt' : 'Ters Gölge');
  kisa.textContent = `${kisaAd} %${olasilik.yuzde}`;
  b.append(kisa);
  const bedel = document.createElement('span');
  bedel.className = 'gk-bedel';
  bedel.textContent = `${sinama ? sinama.ad : beceriAd} · %${olasilik.yuzde}`;
  b.append(bedel);
  b.title = `${sinama ? sinama.ad : beceriAd} · %${olasilik.yuzde} · 1 dikkat harcar`;
  b.setAttribute('aria-label', `${sinama ? sinama.replik : ad}, yüzde ${olasilik.yuzde}`);
}

function diegeticHudCiz() {
  const hak = sonsuzDurum?.dikkat ?? oyun?.story?.variablesState?.['dikkat'] ?? 2;
  $('gk-kalan').textContent = 'Kalan dikkat ' + hak;
  if ($('gk-sekme-dikkat')) $('gk-sekme-dikkat').textContent = String(hak);
  if ($('gk-metanet')) $('gk-metanet').textContent = 'Metanet ' + mevcutMetanet;
  const solVinyet = $('gk-sol');
  if (solVinyet) {
    solVinyet.classList.toggle('gk-metanet-dusuk', mevcutMetanet < 45 && mevcutMetanet >= 25);
    solVinyet.classList.toggle('gk-metanet-kritik', mevcutMetanet < 25);
  }
  korkuSeviyesiGuncelle();
  adimRehberiGuncelle();
  if (sonsuzDurum) {
    const d = sonsuzDurum.dikkat;
    $('gk-mumlar').innerHTML = `<span style="color:#e4cfa6;font-weight:700;">${sonsuzDurum.vakit}. Vakit</span>`;
    $('gk-alevler').innerHTML = Array.from({ length: Math.max(2, d) }, (_, i) => i + 1).map((x) =>
      `<span class="gk-kandil${x > d ? ' sondu' : ''}"></span>`
    ).join('');
    return;
  }
  const vakit = Number(oyun?.story?.variablesState?.['vakit']) || 1;
  const dikkat = Number(oyun?.story?.variablesState?.['dikkat'] ?? 2);
  const mumlar = geceDagilim?.ikinciGece ? [1, 2, 3, 4, 5] : [1, 2, 3, 4];
  const mumBoy = [18, 16, 13, 11, 9];
  $('gk-mumlar').innerHTML = mumlar.map((v, i) =>
    `<span class="gk-mum${v < vakit ? ' sondu' : ''}" style="height:${mumBoy[i]}px"></span>`
  ).join('');
  const maxDikkat = Math.max(2, dikkat);
  $('gk-alevler').innerHTML = Array.from({ length: maxDikkat }, (_, i) => i + 1).map((d) =>
    `<span class="gk-kandil${d > dikkat ? ' sondu' : ''}"></span>`
  ).join('');
}

function metinNode(satir) {
  const p = document.createElement('p');
  const parcalar = satir.split(/(~~[^~]+~~)/g);
  for (const parca of parcalar) {
    if (parca.startsWith('~~') && parca.endsWith('~~')) {
      const del = document.createElement('del');
      del.className = 'gk-surcme';
      del.textContent = parca.slice(2, -2);
      p.append(del);
    } else if (parca) {
      p.append(document.createTextNode(parca));
    }
  }
  return p;
}

function ritimliYaz(p, tamMetin, karakter = 'anlatici', bozuk = false, bittiCb = null) {
  if (aktifYazici) { aktifYazici(); aktifYazici = null; }
  clearTimeout(yaziciTimerId);
  yaziciTimerId = 0;
  const konusuyorMu = tamMetin.trim().startsWith('"') || tamMetin.trim().startsWith('“') || karakter !== 'anlatici';
  if (konusuyorMu) {
    miriltiKonus(karakter, tamMetin, sesAcik, bozuk);
    konusmaDurumuAyarla(true, karakter);
  }
  if (azHareket() || tamMetin.includes('~~')) {
    const node = metinNode(tamMetin);
    if (p.className) node.className = p.className;
    p.replaceWith(node);
    yaziciTimerId = setTimeout(() => { yaziciTimerId = 0; konusmaDurumuAyarla(false); bittiCb?.(); }, 180);
    return;
  }
  let i = 0;
  let bitti = false;
  const kap = $('gk-portre-kap');
  const tamamla = () => {
    if (bitti) return;
    bitti = true;
    clearTimeout(yaziciTimerId);
    yaziciTimerId = 0;
    p.textContent = tamMetin;
    miriltiDurdur();
    konusmaDurumuAyarla(false);
    bittiCb?.();
  };
  aktifYazici = tamamla;
  const adim = () => {
    if (bitti) return;
    i += 2;
    if (i >= tamMetin.length) {
      bitti = true;
      yaziciTimerId = 0;
      if (aktifYazici === tamamla) aktifYazici = null;
      p.textContent = tamMetin;
      miriltiDurdur();
      // Ses-ağız desenkronizasyonu (Uncanny Valley prediction error): ses kesilir, ağız 340 ms daha sessiz kıpırdar
      if (konusuyorMu && !azHareket() && karakter !== 'anlatici') {
        clearTimeout(desyncSusTimer);
        desyncSusTimer = setTimeout(() => {
          desyncSusTimer = 0;
          konusmaDurumuAyarla(false);
        }, 340);
      } else {
        konusmaDurumuAyarla(false);
      }
      bittiCb?.();
      return;
    }
    p.textContent = tamMetin.slice(0, i);
    if (konusuyorMu && kap) {
      const salinim = -1.5 - (i % 5) * 0.55;
      kap.style.setProperty('--konus-y', `${salinim.toFixed(1)}px`);
      kap.style.setProperty('--konus-s', (1.012 + (i % 4) * 0.005).toFixed(3));
    }
    const sonKarakter = tamMetin[i - 1];
    const gecikme = (sonKarakter === '.' || sonKarakter === '—' || sonKarakter === '…') ? 190 : 28;
    yaziciTimerId = setTimeout(adim, gecikme);
  };
  adim();
}

function icSesKutusu(govde) {
  const m = govde.match(/^([^:]+):(.*)$/);
  const ad = m ? m[1].trim() : '';
  const anahtar = Object.keys(SES_RENK).find((k) => ad.startsWith(k));
  const metin = m ? m[2].trim() : govde.trim();
  const p = document.createElement('p');
  p.className = 'gk-ic-fisilti';
  p.textContent = metin;
  icSesStereoTon(SES_PAN[anahtar] ?? 0, sesAcik);
  return p;
}

function belgeAlaniCiz() {
  // Belge masası kaldırıldı; oyun konuşma, 4 eşik sınaması ve 3 eşik emaneti üstünde akar.
  const alan = $('gk-belge-alan');
  if (alan) {
    alan.replaceChildren();
    alan.hidden = true;
  }
  return;
  alan.hidden = false;
  const acildiMi = acilmisBelgeler.has(vakit);
  const bedavaSelim = gercekSelimIceride();
  const belgeBeceri = beceriDegeri('belge');
  const belgeOlasilik = etkinOlasilik(belgeBeceri, 'normal', 0);
  const acBtn = document.createElement('button');
  acBtn.type = 'button';
  acBtn.className = 'gk-belge-btn';
  acBtn.title = `Belge · Normal · ${belgeBeceri} veya altı`;
  acBtn.innerHTML = `<span><span class="gk-rozet-etiket">Belge</span>${belge.baslik}</span><span>${acildiMi ? 'Tekrar aç · ücretsiz ▾' : bedavaSelim ? 'Selim · ücretsiz ▾' : `Belge %${belgeOlasilik.yuzde} · −1 dikkat ▾`}</span>`;

  const kutu = document.createElement('div');
  kutu.className = 'gk-belge-kutu';
  kutu.hidden = true;

  const ustSatir = document.createElement('div');
  ustSatir.className = 'gk-belge-ust';
  const bas = document.createElement('div');
  bas.className = 'gk-belge-baslik';
  bas.textContent = belge.baslik;
  const hanKayit = HAN_KAYIT_DEFTERI[belge.karakter];
  const cevirBtn = document.createElement('button');
  cevirBtn.type = 'button';
  cevirBtn.className = 'gk-belge-cevir-btn';
  cevirBtn.textContent = 'Arka Yüzü Çevir ↻';
  ustSatir.append(bas);
  if (hanKayit?.arkaYuz) ustSatir.append(cevirBtn);
  const alt = document.createElement('div');
  alt.className = 'gk-belge-alt';
  alt.textContent = belge.alt;
  const not = document.createElement('div');
  not.className = 'gk-celiski-not';
  not.textContent = 'Kâğıttan 1 satır + Han Defterinden 1 kayıt seçip kırmızı mühürle eşleştir.';
  kutu.append(ustSatir, alt);

  // Belge satırları (sol: ön/arka yüz) + Han Kayıt Defteri (sağ: tıklanabilir kırmızı tebeşir eşleştirme)
  const karsilastir = document.createElement('div');
  karsilastir.className = 'gk-belge-karsilastir';
  const solSutun = document.createElement('div');
  solSutun.className = 'gk-belge-yuz-kap';
  const onYuz = document.createElement('div');
  onYuz.className = 'gk-belge-on';
  const arkaYuzEl = document.createElement('div');
  arkaYuzEl.className = 'gk-belge-arka';
  arkaYuzEl.hidden = true;
  if (hanKayit?.arkaYuz) {
    arkaYuzEl.textContent = belge.taklitMi ? hanKayit.arkaYuz.taklit : hanKayit.arkaYuz.insan;
  }
  cevirBtn.onclick = () => {
    foleyCal('secim', sesAcik, '../../../');
    solSutun.classList.add('cevriliyor');
    setTimeout(() => solSutun.classList.remove('cevriliyor'), 220);
    const arkaAcik = arkaYuzEl.hidden;
    onYuz.hidden = arkaAcik;
    arkaYuzEl.hidden = !arkaAcik;
    cevirBtn.textContent = arkaAcik ? 'Ön Yüze Dön ↺' : 'Arka Yüzü Çevir ↻';
    if (arkaAcik && hanKayit?.arkaYuz) {
      const m = belge.taklitMi ? hanKayit.arkaYuz.taklit : hanKayit.arkaYuz.insan;
      cepNotEkle(`${vakit}. Vakit (Belge Arka Yüz): ${m}`);
    }
  };

  const tebesirSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  tebesirSvg.setAttribute('class', 'gk-tebesir-svg');
  tebesirSvg.setAttribute('aria-hidden', 'true');
  const tebesirCizgiCiz = (elA, elB) => {
    const rKap = karsilastir.getBoundingClientRect();
    const rA = elA.getBoundingClientRect();
    const rB = elB.getBoundingClientRect();
    if (!rKap.width || !rKap.height) return;
    const x1 = rA.right - rKap.left - 4;
    const y1 = rA.top + rA.height * 0.5 - rKap.top;
    const x2 = rB.left - rKap.left + 4;
    const y2 = rB.top + rB.height * 0.5 - rKap.top;
    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5 - 10;
    tebesirSvg.innerHTML =
      `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#d4584a" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round"/>` +
      `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4" fill="#d4584a"/>` +
      `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4" fill="#d4584a"/>`;
  };

  const karisikSatirlar = [...belge.satirlar].sort(() => Math.random() - 0.5);
  let celiskiBtn = null;
  let seciliBelge = null;
  let seciliKayit = null;

  const eslestirmeKontrol = () => {
    if (!seciliBelge || !seciliKayit) return;
    if (seciliBelge.veri.celiski) {
      seciliBelge.el.classList.remove('secili');
      seciliKayit.classList.remove('secili');
      seciliBelge.el.classList.add('yakalandi', 'eslesti');
      seciliKayit.classList.add('eslesti');
      if (seciliBelge.el !== seciliKayit) tebesirCizgiCiz(seciliBelge.el, seciliKayit);
      tebesirSesiCal(sesAcik);
      foleyCal('darbe', sesAcik, '../../../');
      not.innerHTML = '<span class="gk-kirmizi-damga">EŞLEŞTİRİLDİ</span> Kâğıt ile Han Defteri arasındaki iz işaretlendi.';
      if (!celiskiBtn) {
        celiskiBtn = document.createElement('button');
        celiskiBtn.type = 'button';
        celiskiBtn.className = 'gk-celiski-btn';
        celiskiBtn.textContent = belge.celiskiButon;
        celiskiBtn.onclick = () => {
          cozulmusBelgeler.add(vakit);
          alan.hidden = true;
          foleyCal(belge.korku ? 'darbe' : 'secim', sesAcik, '../../../');
          if (belge.korku) {
            if (sesAcik) ortamSessizlik(1300);
            portreMaskeDusur();
            sinemaSars($('gk-sol'));
            sonGerilim = 0.96;
            gerilimAyarla(sonGerilim, sesAcik);
          }
          const defter = $('gk-defter');
          const tur = document.createElement('div');
          tur.className = 'gk-tur';
          const p = document.createElement('p');
          p.className = `tip-${belge.karakter}`;
          tur.append(p);
          tur.append(icSesKutusu(belge.icSes));
          defter.append(tur);
          ritimliYaz(p, belge.celiskiSonuc, belge.karakter, belge.korku);
          cepNotEkle(`${vakit}. Vakit (Belge): ${belge.korku ? 'Kâğıttaki tutarsızlık yüzüne vuruldu.' : 'Belgedeki kayıt sözüyle örtüştü.'}`);
          sadeceSonTuruGoster(defter);
        };
        kutu.append(celiskiBtn);
      }
      seciliBelge = null;
      seciliKayit = null;
    } else {
      seciliBelge.el.classList.remove('secili');
      seciliBelge.el.classList.add('temiz');
      seciliKayit.classList.remove('secili');
      not.textContent = 'Bu iki satır doğrudan örtüşmüyor — kâğıttan başka bir satır seç.';
      seciliBelge = null;
      seciliKayit = null;
    }
  };

  for (const s of karisikSatirlar) {
    const sb = document.createElement('button');
    sb.type = 'button';
    sb.className = 'gk-belge-satir';
    sb.textContent = s.metin;
    sb.onclick = () => {
      foleyCal('secim', sesAcik, '../../../');
      for (const x of onYuz.querySelectorAll('.gk-belge-satir')) x.classList.remove('secili');
      sb.classList.add('secili');
      seciliBelge = { el: sb, veri: s };
      if (!hanKayit) {
        seciliKayit = sb;
        eslestirmeKontrol();
      } else if (seciliKayit) {
        eslestirmeKontrol();
      } else {
        not.textContent = 'Şimdi sağdaki Han Defterinden ilgili kayda dokun.';
      }
    };
    onYuz.append(sb);
  }
  solSutun.append(onYuz, arkaYuzEl);
  karsilastir.append(solSutun);

  if (hanKayit) {
    const sagKayit = document.createElement('aside');
    sagKayit.className = 'gk-han-kayit';
    sagKayit.setAttribute('aria-label', hanKayit.baslik);
    const kayitBas = document.createElement('div');
    kayitBas.className = 'gk-han-kayit-bas';
    kayitBas.textContent = hanKayit.baslik;
    const liste = document.createElement('div');
    liste.className = 'gk-kayit-liste';
    for (const satir of hanKayit.kayitlar) {
      const kb = document.createElement('button');
      kb.type = 'button';
      kb.className = 'gk-kayit-satir';
      kb.textContent = satir;
      kb.onclick = () => {
        foleyCal('secim', sesAcik, '../../../');
        for (const x of liste.querySelectorAll('.gk-kayit-satir')) x.classList.remove('secili');
        kb.classList.add('secili');
        seciliKayit = kb;
        if (seciliBelge) eslestirmeKontrol();
        else not.textContent = 'Şimdi soldaki kâğıttan karşılaştıracağın satıra dokun.';
      };
      liste.append(kb);
    }
    sagKayit.append(kayitBas, liste);
    karsilastir.append(sagKayit);
  }
  karsilastir.append(tebesirSvg);
  kutu.append(karsilastir);

  // Kandille kâğıt tarama = Belge d100 zarının görsel karşılığı (tek mekanik, bedava kesin cevap yok).
  const belgeZariYapildi = belgeZarAtildi.has(vakit);
  const izMetni = hanKayit?.kandilIz
    ? (belge.taklitMi ? hanKayit.kandilIz.taklit : hanKayit.kandilIz.insan)
    : (belge.satirlar.find((x) => x.celiski)?.metin || '');
  const kandilBtn = document.createElement('button');
  kandilBtn.type = 'button';
  kandilBtn.className = 'gk-kandil-iz';
  kandilBtn.disabled = belgeZariYapildi;
  kandilBtn.title = `Belge · Normal · ${belgeBeceri} veya altı`;
  const oncekiKayit = islemDefteri.get(islemIdUret({ nobetId, vakit, karakter: belge.karakter, eylem: 'belge', deneme: 1 }));
  if (belgeZariYapildi && oncekiKayit?.zar?.basarili) {
    kandilBtn.classList.add('gorundu');
    kandilBtn.innerHTML = `<span class="gk-kandil-iz-bas">Kandil ışığında seçilen iz</span><span class="gk-kandil-iz-metin">${izMetni}</span>`;
  } else if (belgeZariYapildi) {
    kandilBtn.innerHTML = `<span class="gk-kandil-iz-bas">Kâğıt ışığa tutuldu</span><span class="gk-kandil-iz-metin">Kandil alevi titredi, mürekkebin ayrıntısı seçilemedi.</span>`;
  } else {
    kandilBtn.innerHTML = `<span class="gk-kandil-iz-bas">Kâğıdı ışığa tut · Belge %${belgeOlasilik.yuzde}</span><span class="gk-kandil-iz-metin">Kâğıdı kandil alevine yaklaştırıp mühür ve dokuyu yokla...</span>`;
  }
  kandilBtn.addEventListener('pointermove', (e) => {
    const r = kandilBtn.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
    kandilBtn.style.setProperty('--kx', `${x.toFixed(1)}%`);
    kandilBtn.style.setProperty('--ky', `${y.toFixed(1)}%`);
    kandilBtn.classList.add('taraniyor');
  });
  kandilBtn.addEventListener('pointerleave', () => kandilBtn.classList.remove('taraniyor'));
  kandilBtn.onclick = () => {
    if (zarKilidi || bekleyenRisk || belgeZarAtildi.has(vakit)) return;
    const { kayit } = kayitliIslemCoz(islemDefteri, {
      nobetId,
      vakit,
      karakter: belge.karakter,
      eylem: 'belge',
      beceriId: 'belge',
      beceri: belgeBeceri,
      zorluk: 'normal',
      maliyet: 0,
      dikkat: sonsuzDurum ? sonsuzDurum.dikkat : Number(oyun?.story?.variablesState?.['dikkat'] ?? 0),
      rng: rngAkis.zar,
    });
    if (!kayit) return;
    belgeZarAtildi.add(vakit);
    kandilBtn.disabled = true;
    foleyCal('secim', sesAcik, '../../../');
    zarAnimasyonuOynat(kayit, 'Kâğıdı ışığa tut · Belge', () => {
      const z = kayit.zar;
      const p1SelimMi = Boolean(!sonsuzDurum && vakit === 1 && belge.karakter === 'selim');
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';
      tur.append(zarSeridiOlustur(kayit, 'Belge'));
      const p = document.createElement('p');
      if (z.basarili) {
        kandilBtn.classList.add('gorundu');
        kandilBtn.querySelector('.gk-kandil-iz-bas').textContent = 'Kandil ışığında seçilen iz';
        kandilBtn.querySelector('.gk-kandil-iz-metin').textContent = izMetni;
      } else {
        kandilBtn.querySelector('.gk-kandil-iz-bas').textContent = 'Kâğıt ışığa tutuldu';
        kandilBtn.querySelector('.gk-kandil-iz-metin').textContent = 'Kandil alevi titredi, ayrıntı seçilemedi.';
      }
      if (p1SelimMi) {
        const dal = belge.taklitMi ? SELIM_P1_SAHNE.kanallar.belge.taklit : SELIM_P1_SAHNE.kanallar.belge.insan;
        const metin = z.basarili ? dal[z.seviye] : (z.seviye === 'agir_basarisiz' ? dal.agir_basarisiz : dal.basarisiz);
        tur.append(p);
        defter.append(tur);
        ritimliYaz(p, metin, 'anlatici', false);
        if (z.basarili) {
          cepNotEkle(`1. Vakit (${dal.defter})`);
          bulguEkle(vakit, dal.defter);
          portreIfadeAyarla(belge.karakter, 'korku', 2400);
        } else if (z.seviye === 'basarisiz') {
          riskTeklifiKontrolEt({ kayit, vakit, karakter: belge.karakter, taklitMi: belge.taklitMi });
        }
      } else {
        const metin = z.basarili
          ? izMetni
          : genelBasarisizMetni('belge', z.seviye === 'agir_basarisiz');
        tur.append(p);
        defter.append(tur);
        ritimliYaz(p, metin, 'anlatici', false);
        if (z.basarili && izMetni) {
          cepNotEkle(`${vakit}. Vakit (Belge): ${izMetni}`);
          bulguEkle(vakit, `Belge: ${izMetni}`);
          if (vakit === 2 || vakit === 3) hanciSirriEkle('hanci_sir_2');
          if (vakit >= 4) hanciSirriEkle('hanci_sir_3');
        } else if (!z.basarili && z.seviye === 'basarisiz') {
          riskTeklifiKontrolEt({ kayit, vakit, karakter: belge.karakter, basariMetni: izMetni, basariDefter: `Belge: ${izMetni}`, taklitMi: belge.taklitMi });
        }
      }
      sadeceSonTuruGoster(defter);
      nobetKaydet();
    });
  };
  kutu.append(kandilBtn, not);

  acBtn.onclick = () => {
    if (zarKilidi || bekleyenRisk) return;
    if (!acilmisBelgeler.has(vakit)) {
      if (!gercekSelimIceride()) {
        const kalan = sonsuzDurum ? sonsuzDurum.dikkat : Number(oyun?.story?.variablesState?.['dikkat'] ?? 0);
        if (kalan <= 0) {
          acBtn.lastElementChild.textContent = '1 dikkat gerekli';
          return;
        }
        if (sonsuzDurum) sonsuzDurum.dikkat = kalan - 1;
        else oyun.story.variablesState['dikkat'] = kalan - 1;
      }
      acilmisBelgeler.add(vakit);
      diegeticHudCiz();
      caprazAlaniCiz(vakit, true);
      alametAlaniCiz(vakit, true);
      if (sonsuzDurum) {
        sonsuzSecimleriCiz();
        sohbetAlaniCiz(vakit, true);
      } else secimleriYenile(vakit, { belgeYenile: false });
    }
    kutu.hidden = !kutu.hidden;
    if (!kutu.hidden) {
      const panel = alan.closest('.gk-panel');
      if (panel.clientHeight) panel.scrollTop += alan.getBoundingClientRect().top - panel.getBoundingClientRect().top;
    }
    acBtn.lastElementChild.textContent = kutu.hidden ? 'Tekrar aç · ücretsiz ▾' : 'Kapat ▴';
    foleyCal('secim', sesAcik, '../../../');
  };
  alan.append(acBtn, kutu);
}

async function atmosferYenile(tur) {
  sonAtmosfer = tur || 'kar';
  /* V3.1: Ölü/görünmez PixiJS WebGL katmanı GPU/fan yükü üretmemesi için kapatıldı; saf CSS/rAF atmosfer aktif */
  pixiOrnek?.temizle();
  pixiOrnek = null;
  $('gk-motor').textContent = 'inkjs · Saf CSS Atmosfer · CC0';
  if (sesAcik) {
    ortamAyarla(true, sonAtmosfer);
    gerilimAyarla(sonGerilim, true);
    geceDarkAmbientAyarla(geceDagilim?.geceNo || 1, true);
  }
  korkuSeviyesiGuncelle();
}

function surguKur(alSecim, kilitleSecim) {
  const alan = $('gk-surgu-alan');
  alan.replaceChildren();
  const baskiEl = document.createElement('div');
  baskiEl.id = 'gk-kapi-baski';
  baskiEl.className = 'gk-kapi-baski';
  baskiEl.setAttribute('aria-live', 'polite');
  baskiEl.hidden = true;
  const kutu = document.createElement('div');
  kutu.className = 'gk-surgu-kutu gk-karar-diyalog';
  kutu.innerHTML = `
    <button type="button" class="gk-karar-satir gk-karar-hazir">“Yeter, kararımı verdim.”</button>
    <button type="button" class="gk-karar-satir gk-karar-al" hidden>“İçeri gir. Ocağın başına geç.”</button>
    <button type="button" class="gk-karar-satir gk-karar-kilitle" hidden>“Sana kapıyı açmıyorum. Uzaklaş.”</button>`;
  alan.append(baskiEl, kutu);

  const vakitAl = () => (sonsuzDurum ? sonsuzDurum.vakit : (Number(oyun?.story?.variablesState?.['vakit']) || 0));
  kutu.querySelector('.gk-karar-hazir').onclick = () => {
    const v = vakitAl();
    if (v) kararAcikVakitler.add(v);
    foleyCal('secim', sesAcik, '../../../');
    kararAsamaGuncelle(v);
  };
  let surguKilidi = false;
  const sec = (secim, alMi) => {
    if (zarKilidi || bekleyenRisk || surguKilidi) return;
    surguKilidi = true;
    surguSesiCal(alMi ? 0.85 : -0.85, sesAcik);
    sinemaSars($('gk-sol'));
    const ov = $('gk-surgu-overlay');
    const yazi = $('gk-surgu-yazi');
    const bitir = () => {
      if (ov) { ov.hidden = true; ov.classList.remove('ac', 'kilitle', 'kaydi'); }
      surguKilidi = false;
      zarKatmaniKapat();
      odakSifirla();
      const sonraki = oyun.sec(secim.index);
      nobetKaydet();
      if (mevcutMetanet <= 0 && !sonraki.bitti) {
        nobetiDevret();
        return;
      }
      sahneCiz(sonraki);
    };
    if (!ov || azHareket()) {
      setTimeout(bitir, 140);
      return;
    }
    ov.classList.remove('ac', 'kilitle', 'kaydi');
    ov.classList.add(alMi ? 'ac' : 'kilitle');
    if (yazi) yazi.textContent = alMi ? 'Demir sürgü çekiliyor…' : 'Kapı sürgüleniyor…';
    ov.hidden = false;
    void ov.offsetWidth;
    ov.classList.add('kaydi');
    setTimeout(bitir, 650);
  };
  kutu.querySelector('.gk-karar-al').onclick = () => sec(alSecim, true);
  kutu.querySelector('.gk-karar-kilitle').onclick = () => sec(kilitleSecim, false);
  kararAsamaGuncelle(vakitAl());
}

const HANCI_GIRIS_SOHBET = [
  {
    id: 'neden_gidiyor',
    soru: '“Bu havada odunluğa niye sen iniyorsun? Beni burada niye bırakıyorsun?”',
    cevap: '“Odun bitti. Ocak sönerse sabaha kalmayız. Yusuf iki gündür kasabadan gelmedi, başka kimi yollayayım? Sen geçidi bilirsin. İki kucak çam alıp geleceğim. Gelmezsem de kapıya ben diye biri vurursa bakmadan açma.”',
  },
  {
    id: 'esik_sinamalari',
    soru: '“Eşikteki şu tas, saat, ağıt, kandil işi ne? Ne bakacağım ben bunlara?”',
    cevap: '“Ne bileyim ben, hoca değilim. Yıllardır burada gördüğümü diyorum. Kimi kaynar bakıra elini vurunca yanmıyor. Kimi saate bakmadan sayarken hiç şaşmıyor. Eski ağıdı sorunca kendi sesinle geri veren de çıktı, kandilde gölgesi ters düşen de. Kendin bakarsın.”',
  },
  {
    id: 'emanetler',
    soru: '“Raftaki tuzla kırık ayna ne işe yarıyor?”',
    cevap: '“Eski hancıdan kalma. İyice arada kalırsan tuzu eşiğe dök, aynayı da yüzüne tut. Ne olduğunu görürsün zaten. Ama birer kez kullanılır, yağ da son şişe.”',
  },
];
const sorulmusHanciGiris = new Set();

function hanciGirisSohbetCiz(secEl) {
  const onceki = secEl.parentElement?.querySelector('.gk-hanci-giris-liste');
  if (onceki) onceki.remove();
  const kalan = HANCI_GIRIS_SOHBET.filter((s) => !sorulmusHanciGiris.has(s.id));
  if (!kalan.length) return;
  const liste = document.createElement('div');
  liste.className = 'gk-sohbet-liste gk-hanci-giris-liste';
  for (const s of kalan) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-sohbet-btn';
    b.textContent = s.soru;
    b.onclick = () => {
      sorulmusHanciGiris.add(s.id);
      foleyCal('secim', sesAcik, '../../../');
      if (aktifYazici) { aktifYazici(); aktifYazici = null; }
      retroAkisDurdur();
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';
      const soruP = document.createElement('p');
      soruP.className = 'gk-soru-etiket';
      soruP.textContent = `Sen: ${s.soru}`;
      const cevapP = document.createElement('p');
      cevapP.className = 'tip-hanci';
      tur.append(soruP, cevapP);
      defter.append(tur);
      sadeceSonTuruGoster(defter);
      ritimliYaz(cevapP, s.cevap, 'hanci', false);
      cepNotEkle(`Hancı: ${s.cevap.slice(0, 96)}…`);
      hanciGirisSohbetCiz(secEl);
    };
    liste.append(b);
  }
  secEl.parentElement.insertBefore(liste, secEl);
}

function sahneCiz(adim) {
  if (aktifYazici) { aktifYazici(); aktifYazici = null; }
  retroAkisDurdur();
  document.querySelectorAll('.gk-gecmis-kart, .gk-hanci-giris-liste, .gk-kisa-ipucu, .gk-amac-kart').forEach((el) => el.remove());
  const defter = $('gk-defter');
  const secEl = $('gk-secimler');
  $('gk-surgu-alan').replaceChildren();
  secEl.replaceChildren();

  // Önceki turları soluklaştır (Disco Elysium akan defter)
  for (const el of defter.querySelectorAll('.gk-tur')) el.classList.add('eski');

  const turEl = document.createElement('div');
  turEl.className = 'gk-tur';

  let yeniAtmosfer = null;
  let yeniKapi = false;
  for (const tag of adim.etiketler) {
    if (tag.startsWith('BASLIK:')) { $('gk-baslik').textContent = tag.slice(7).trim(); yeniKapi = true; }
    else if (tag.startsWith('PORTRE:')) {
      const id = tag.slice(7).trim();
      aktifPortreKarakter = karakterKimlikPortreden(id);
      if (aktifPortreKarakter) ifadeleriOnYukle(aktifPortreKarakter);
      clearTimeout(ifadeGeriDonTimer);
      ifadeGeriDonTimer = 0;
      const cutoutVar = Boolean(aktifPortreKarakter && KARAKTER_META[aktifPortreKarakter]?.ifadeler);
      $('gk-portre').src = cutoutVar
        ? portreYoluBul(aktifPortreKarakter, 'normal')
        : `../../../img/sahne/konusma/${id}.webp`;
      const pKap = $('gk-portre-kap');
      pKap.classList.toggle('gk-cutout', cutoutVar);
      pKap.classList.remove('gk-hotspots-acik', 'gk-yaklasma', 'gk-portre-belir');
      pKap.hidden = false;
      void pKap.offsetWidth;
      pKap.classList.add('gk-yaklasma', 'gk-portre-belir');
      setTimeout(() => pKap.classList.remove('gk-yaklasma', 'gk-portre-belir'), 580);
      odakSifirla();
    } else if (tag.startsWith('ATMOSFER:')) yeniAtmosfer = tag.slice(9).trim();
    else if (tag.startsWith('FOLEY:')) {
      const f = tag.slice(6).trim();
      foleyCal(f, sesAcik, '../../../');
      if (f === 'darbe' || f === 'kapiKapat') sinemaSars($('gk-sol'));
    } else if (tag.startsWith('SON:')) {
      sonBaslik = tag.slice(4).trim();
      const rozet = document.createElement('span');
      rozet.className = 'gk-son-rozet';
      rozet.textContent = 'SON · ' + sonBaslik;
      turEl.append(rozet);
    }
  }
  if (yeniKapi) {
    // Yeni kapıda defteri sade tut, en çok son 2 tur kalsın; eski eşleştirme seçimini temizle.
    seciliIfadeIdler.clear();
    vakitKorkuOlayiSayisi = 0;
    while (defter.children.length > 1) defter.firstElementChild.remove();
  }

  const vakit = Number(oyun?.story?.variablesState?.['vakit']) || 1;
  const belgeVeri = vakitBelgesiAl(vakit);
  const kapiSahnesiMi = Boolean(adim.secimler.find((c) => c.metin.includes('Sürgüyü çek')));
  kapidaTaklitVar = Boolean(kapiSahnesiMi && belgeVeri?.taklitMi && !adim.bitti);
  if (yeniKapi && belgeVeri && !adim.bitti && kapiSahnesiMi) {
    vakitKarartmaGoster($('gk-baslik').textContent);
    if (vakit >= 3 && gercekSezgiIceride()) {
      oyun.story.variablesState['dikkat'] = Number(oyun.story.variablesState['dikkat'] ?? 2) + 1;
      cepNotEkle(`${vakit}. Vakit (Ocak Desteği): İçerideki yolcu kandilin fitilini tazeledi (+1 Dikkat).`);
    }
    aktifKarakter = belgeVeri.karakter;
    // Kimlikten tamamen bağımsız atmosferik gerilim (taklitMi sesle sızdırılmaz)
    const geceNoGerilim = geceDagilim?.geceNo || 1;
    sonGerilim = Math.min(0.88, 0.24 + vakit * 0.1 + (geceNoGerilim - 1) * 0.08 + Math.max(0, 65 - mevcutMetanet) * 0.004);
    gerilimAyarla(sonGerilim, sesAcik);
    // Giriş ritmi, üşüme ve buğu iki kimlikte ortaktır; kimliği ücretsiz ele vermez.
    kapiRitmiCal(belgeVeri.karakter, false, sesAcik);
    const kap = $('gk-portre-kap');
    kap.classList.add('gk-aralik-kapali');
    kap.classList.remove('gk-aralik-acik', 'gk-goz-dayadi', 'gk-usume');
    delikAcikMi = false;
    $('gk-bugu').classList.remove('aktif');
    $('gk-delik-btn').hidden = false;
    sekmeModuAyarla(true, true);
    korkuSeviyesiGuncelle();
    beklemeKur(vakit, belgeVeri);
    kandilSondurPlanla(vakit);
    ocakKriziKontrolEt(vakit);
  } else if (adim.bitti || !kapiSahnesiMi) {
    beklemeDurdur();
    delikAcikMi = false;
    $('gk-delik-btn').hidden = true;
    sekmeModuAyarla(false);
    korkuSeviyesiGuncelle();
    $('gk-bugu').classList.remove('aktif');
    $('gk-portre-kap').classList.remove('gk-aralik-kapali', 'gk-aralik-acik', 'gk-goz-dayadi', 'gk-usume');
    if (adim.bitti) {
      aktifKarakter = 'anlatici';
      sonGerilim = 0.08;
      gerilimAyarla(sonGerilim, sesAcik);
    }
  }

  const p1SelimGirisiMi = Boolean(yeniKapi && kapiSahnesiMi && vakit === 1 && belgeVeri?.karakter === 'selim' && !adim.bitti);
  const gosterilecekSatirlar = p1SelimGirisiMi
    ? [SELIM_P1_SAHNE.girisAnlati, SELIM_P1_SAHNE.girisSoz]
    : adim.satirlar;

  let yalanVar = gosterilecekSatirlar.some((s) => s.includes('~~'));
  const ekBloklar = [];
  if (p1SelimGirisiMi) {
    // Ücretsiz gözlem / iddia meta kartı gösterilmez — kapıda yalnız karakterin sözü kalır; oyuncu konuşup belgeyi inceleyerek öğrenir.
  } else if (yeniKapi && kapiSahnesiMi && belgeVeri && !adim.bitti) {
    const canlilar = icerideCanliKarakterlerAl(vakit);
    const tanikliklar = canliTanikliklariAl({ vakit, hedefKarakter: belgeVeri.karakter, icerideCanliKarakterler: canlilar });
    for (const t of tanikliklar) {
      const tDiv = document.createElement('div');
      tDiv.className = 'gk-tanik-kutu';
      tDiv.innerHTML = `<b>Ocak Tanıklığı (${t.celisenIddia}):</b> ${t.metin}`;
      ekBloklar.push(tDiv);
      cepNotEkle(`${vakit}. Vakit (Tanıklık): ${t.metin}`);
      ifadeEkle(vakit, belgeVeri.karakter, 'tanik', t.metin);
      if (vakit === 2 || vakit === 3) hanciSirriEkle('hanci_sir_2');
    }
    const baglar = gecelerArasiBagKontrol({
      geceHafiza: geceHafizaOku(),
      ikinciGece: Boolean(geceDagilim?.ikinciGece),
      vakit,
      uygulananBaglar,
    });
    for (const bag of baglar) {
      uygulananBaglar.add(bag.id);
      const bDiv = document.createElement('div');
      bDiv.className = 'gk-tanik-kutu';
      bDiv.innerHTML = `<b>Önceki Geceden İz:</b> ${bag.metin}`;
      ekBloklar.push(bDiv);
      cepNotEkle(`${vakit}. Vakit (Önceki Gece): ${bag.metin}`);
    }
  }
  if (yalanVar) {
    if (sesAcik) ortamSessizlik(1200);
    pixiOrnek?.korkuDarbesi(0.9, 240);
  }

  // Sahne girişindeki SES: etiketleri konuşmayı ezmez; karakterin kendi sözü ekranda kalır.

  // Şafak ekranında tüm satırlar + kimlik kartı doğrudan gösterilir; oyun içinde retro otomatik akış oynar.
  if (adim.bitti) {
    gosterilecekSatirlar.forEach((s) => turEl.append(metinNode(s)));
    for (const b of ekBloklar) turEl.append(b);
  } else {
    retroSatirlariOynat(turEl, gosterilecekSatirlar, { karakter: aktifKarakter, ekBloklar });
  }

  // Giriş ekranında rol formu yok — tek sabit Eski Geçit Bekçisi olarak Hancı'yla konuşup ilk kapıya geçilir.
  if (!aktifGecmis) aktifGecmis = GECMISLER[0];
  const girisEkraniMi = !adim.bitti && adim.secimler.some((c) => c.metin.includes('ilk kapıya yaklaş'));
  if (girisEkraniMi) hanciGirisSohbetCiz(secEl);

  // V5: Kapalı Kapı Ritüeli — her yeni yolcu önce kapalı ahşap kapı + 450 Hz boğuk dış sesle başlar
  const kapaliEl = $('gk-kapali-kapi');
  if (kapaliEl) {
    if (yeniKapi && !adim.bitti && !girisEkraniMi && !sonsuzDurum && vakit >= 1) {
      kapaliEl.classList.remove('aciliyor');
      kapaliEl.hidden = false;
      const kEtiket = $('gk-kapali-etiket');
      const kSes = $('gk-kapali-ses');
      if (kEtiket) kEtiket.textContent = `${vakit}. VAKİT · KAPI ÇALINIYOR`;
      if (kSes) kSes.textContent = vakit === 1
        ? 'Kapıya üç kez ağır, boğuk bir vuruş indi. Rüzgâr ahşabın aralığından ıslık çalıyor.'
        : 'Dışarıdan yeniden ayak sesleri ve donmuş bir elin tahtaya sürtünüşü duyuldu.';
      kapiBasinciAyarla(false, sesAcik);
    } else if (adim.bitti || girisEkraniMi) {
      kapaliEl.hidden = true;
      kapiBasinciAyarla(true, sesAcik);
    }
  }
  // V4 Paket A: Tam ekran sinematik final sınıfı + Imperceptible Creep & 75ms mikro-bozukluk
  const sahneGridEl = document.querySelector('.gk-sahne-grid');
  if (sahneGridEl) sahneGridEl.classList.toggle('gk-son-aktif', Boolean(adim.bitti));
  const portreKapEl = $('gk-portre-kap');
  if (portreKapEl) {
    portreKapEl.classList.remove('gk-insan-nefes', 'gk-taklit-yaklas');
    if (!adim.bitti && !girisEkraniMi && vakit >= 1) {
      const bCreep = vakitBelgesiAl(vakit);
      if (bCreep) {
        void portreKapEl.offsetWidth;
        portreKapEl.classList.add(bCreep.taklitMi ? 'gk-taklit-yaklas' : 'gk-insan-nefes');
        clearTimeout(subliminalTimer);
        if (bCreep.taklitMi && !azHareket()) {
          const gecikme = 9500 + Math.floor(Math.random() * 4500);
          subliminalTimer = setTimeout(() => {
            if (aktifPortreKarakter !== bCreep.karakter || ifadeGeriDonTimer) return;
            const img = $('gk-portre');
            if (!img) return;
            const oncekiSrc = img.src;
            img.src = portreYoluBul(bCreep.karakter, 'bozuk');
            subliminalGeriTimer = setTimeout(() => {
              if (aktifPortreKarakter === bCreep.karakter && !ifadeGeriDonTimer) img.src = oncekiSrc;
            }, 75);
          }, gecikme);
        }
      }
    }
  }
  defter.append(turEl);
  turuGoster(defter);
  diegeticHudCiz();
  // V3.1 — Kör Derviş Eşik Fısıltısı: bedava kesin ifşa yerine yalnız duyduğu tekinsiz ayrıntıyı fısıldar
  if (!adim.bitti && !girisEkraniMi && !sonsuzDurum && vakit >= 3 && dervisUyariVakit !== vakit) {
    const varsD = oyun?.story?.variablesState;
    if (varsD && geceDagilim?.kapi2 === 'dervis' && varsD['zubeyde_iceride'] && !varsD['zubeyde_taklit']) {
      dervisUyariVakit = vakit;
      const bMevcut = vakitBelgesiAl(vakit);
      if (bMevcut) {
        const uyariMetin = bMevcut.taklitMi
          ? 'Kör Derviş’in asası içeriden tahtaya iki kez vurdu. Alçak sesle: “Bekçi... kapı aralığından soğuk bir hava giriyor ama dışarıdakinin adımı tek sıra gelmiyor gibi.”'
          : 'Kör Derviş’in asası usulca yere değdi. Alçak sesle: “Soluk soluğa biri var dışarıda bekçi; ya uzun yol tepmiş ya da peşinden gelen bir şeyden kaçmış.”';
        turEl.append(icSesKutusu(uyariMetin));
        basarimAc('dervis_dostu');
      }
    }
  }
  // V2.3 Sprint 2 — Gece Ortası Varlığı (Kör Yıldız Elçisi · Pale Man tarzı yüksek gerilim olayı)
  if (!adim.bitti && !girisEkraniMi && !sonsuzDurum && (geceDagilim?.geceNo || 1) >= 2 && vakit === 3 && !elciOlayOldu) {
    elciOlayOldu = true;
    setTimeout(() => {
      const m = $('gk-elci-modal');
      if (!m || !m.hidden) return;
      if (sesAcik) ortamSessizlik(1800);
      buzKazimaCal(sesAcik);
      kozmikUcurumCal(sesAcik);
      $('gk-elci-secimler').hidden = false;
      $('gk-elci-sonuc').hidden = true;
      $('gk-elci-kapat').hidden = true;
      m.hidden = false;
      zamanlayicilariSenkronla();
    }, 900);
  }
  // V4 Paket D — 3. Gece Kural Kırma Doruğu: İkiz Kapı Paradoksu (içerideki konuğun aynısı kapıyı çalar!)
  if (!adim.bitti && !girisEkraniMi && !sonsuzDurum && (geceDagilim?.geceNo || 1) >= 3 && vakit === 4 && !ikizOlayOldu) {
    const varsI = oyun?.story?.variablesState;
    const adaylar = varsI ? aktifZiyaretciler().filter((z) => z.vakit < 4 && Boolean(varsI[`${z.key}_iceride`])) : [];
    if (adaylar.length) {
      ikizOlayOldu = true;
      aktifIkizHedef = adaylar[0];
      setTimeout(() => {
        const m = $('gk-ikiz-modal');
        if (!m || !m.hidden || !aktifIkizHedef) return;
        if (sesAcik) ortamSessizlik(1800);
        kapiKirilmaCal(sesAcik);
        kozmikUcurumCal(sesAcik);
        $('gk-ikiz-bas').textContent = `Kapıdaki İkinci ${aktifIkizHedef.ad}`;
        $('gk-ikiz-metin').innerHTML = `Kapıya panikle yumruk indi. Aralıktan baktığında kanın dondu: <b>şu an Ocak Odası’nda oturan ${aktifIkizHedef.ad}</b> dışarıda, karın içinde duruyor! <em>“Bekçi! Kapıyı aç, donuyorum! İçeride benim yerime oturan şey ben değilim — az önce geçitte yüzümü çaldı!”</em>`;
        $('gk-ikiz-secimler').hidden = false;
        $('gk-ikiz-sonuc').hidden = true;
        $('gk-ikiz-kapat').hidden = true;
        m.hidden = false;
        zamanlayicilariSenkronla();
      }, 950);
    }
  }
  ocakIziCiz();
  adimIpucuGuncelle(adim.bitti || girisEkraniMi ? 0 : vakit);

  if (adim.bitti) {
    defter.classList.add('safak-mod');
    const vars = oyun?.story?.variablesState;
    const kotuSonHam = sonBaslik === 'İçerideki Ses' || sonBaslik === 'Boş Ocak' || sonBaslik === 'Nöbeti devret';
    // V4 Paket D: 6. Gizli Kozmik Son artık iyi sonu istemsizce ezmez; 2+ kozmik iz toplayan oyuncu finalde bilinçli olarak mührü seçer.
    if (sonBaslik) $('gk-baslik').textContent = `Şafak · ${sonBaslik}`;
    const arkaImg = $('gk-arka');
    if (arkaImg) {
      arkaImg.src = sonBaslik === 'Kör Yıldızın Uyanışı'
        ? '../../../img/sahne/gece-kapisi/son-kozmik.webp'
        : kotuSonHam
          ? '../../../img/sahne/gece-kapisi/son-olum.webp'
          : '../../../img/sahne/gece-kapisi/son-safak.webp';
    }
    if ($('gk-grup-incele')) $('gk-grup-incele').hidden = true;
    if ($('gk-grup-sorgu')) $('gk-grup-sorgu').hidden = true;
    belgeAlaniCiz(vakit, false);
    emanetBarCiz(vakit, false);
    sohbetAlaniCiz(vakit, false);
    caprazAlaniCiz(vakit, false);
    alametAlaniCiz(vakit, false);
    const toplamSon = sonKaydet(sonBaslik);
    const kotuSonMu = kotuSonHam;
    geceHafizaKaydet(!kotuSonMu);
    // Sprint 2 Başarım Tetikleri
    if (sonBaslik === 'Boş Ocak') basarimAc('bos_ocak');
    if (sonBaslik === 'Kör Yıldızın Uyanışı') basarimAc('kor_yildiz');
    if (!kotuSonMu) {
      basarimAc('ilk_safak');
      if ((geceDagilim?.geceNo || 1) >= 3) basarimAc('uc_gece');
      const tumAktif = aktifZiyaretciler();
      const hataVar = tumAktif.some((z) => {
        const ic = Boolean(vars?.[`${z.key}_iceride`]);
        const tk = Boolean(vars?.[`${z.key}_taklit`]);
        return (ic && tk) || (!ic && !tk);
      });
      if (!hataVar) basarimAc('kusursuz_nobet');
    }
    if (geceDagilim?.kapi4 === 'leyla' && vars?.['yusuf_taklit'] && !vars?.['yusuf_iceride']) {
      basarimAc('sirene_direndin');
    }
    if (kotuSonMu) {
      pixiOrnek?.korkuDarbesi(1.3, 320);
      sinemaSars($('gk-sol'));
      if (sonBaslik === 'Boş Ocak') {
        korkuSekansiOynat('OCAKTA KİMSE KALMADI', 'DIŞARIDAKİ VARLIK KAPIYI PARÇALADI', true);
      } else if (sonBaslik === 'İçerideki Ses') {
        korkuSekansiOynat('KAPI İÇERİDEN KİLİTLİ', 'İÇERİDEN SENİN SESİN YÜKSELDİ', false);
      }
    }
    const kart = document.createElement('div');
    kart.className = 'gk-kimlik-kart';
    kart.innerHTML = `<div class="gk-kimlik-bas"><span>Bu Gecenin Gerçek Kimlikleri</span><span>Keşfedilen Sonlar: ${toplamSon} / 6</span></div>`;
    const liste = document.createElement('div');
    liste.className = 'gk-kimlik-liste';
    for (const z of aktifZiyaretciler()) {
      const taklit = Boolean(vars?.[`${z.key}_taklit`]);
      const iceride = Boolean(vars?.[`${z.key}_iceride`]);
      const satir = document.createElement('div');
      satir.className = 'gk-kimlik-satir';
      satir.innerHTML = `<span>${z.ad} <span style="opacity:.62;">(${iceride ? 'İçeri aldın' : 'Kilitledin'})</span></span><span class="gk-kimlik-etiket ${taklit ? 'taklit' : 'insan'}">${taklit ? 'Taklitçi' : 'İnsan'}</span>`;
      liste.append(satir);
      const bulgular = gorulenBulgular.get(z.vakit) || [];
      const karId = geceDagilim?.vakitKarakter?.[z.vakit] || z.key;
      const kMeta = KADRO_P3[karId];
      if (kMeta || bulgular.length) {
        const detay = document.createElement('div');
        detay.className = 'gk-kimlik-detay';
        const parcalar = [];
        if (bulgular.length) parcalar.push(`Görülen: ${bulgular.slice(0, 2).join(' · ')}`);
        if (kMeta) {
          parcalar.push(`Sabah açıklaması: ${taklit ? kMeta.sabahAciklama.taklit : kMeta.sabahAciklama.insan}`);
          if (bulgular.length < 3) {
            parcalar.push(`Kaçırılan iz: ${taklit ? kMeta.kacirilanIpucu.taklit : kMeta.kacirilanIpucu.insan}`);
          }
        }
        detay.textContent = parcalar.join(' — ');
        liste.append(detay);
      }
    }
    kart.append(liste);
    turEl.append(kart);
    defter.scrollTop = 0;

    // Sağ panelin en üstüne net sonuç özeti kartı (asla kesilmez)
    const ozetKart = document.createElement('div');
    ozetKart.className = `gk-son-ozet ${kotuSonMu ? 'kotu' : 'iyi'}`;
    const durumEtiket = sonBaslik === 'Boş Ocak'
      ? 'YENİLGİ · BOŞ OCAK'
      : sonBaslik === 'İçerideki Ses'
        ? 'YENİLGİ · İÇERİDEKİ SES'
        : `ZAFER · ${sonBaslik || 'ŞAFAK'}`;
    const ozetMetin = sonBaslik === 'Boş Ocak'
      ? 'Kimseyi içeri almadığın için evde yalnız kaldın — dışarıdaki varlık bunu fark edip kapıyı parçalayarak içeri daldı.'
      : sonBaslik === 'İçerideki Ses'
        ? 'İçeri aldığın bir taklitçi gece boyunca hanı içeriden ele geçirdi.'
        : sonBaslik === 'Kör Yıldızın Uyanışı'
          ? 'Şafağa sağ ulaştın ama artık geçidin sırrını biliyorsun: gökyüzündeki yeşil yarık kapanırken donmuş gölün altındaki kadim şehir bir kez daha nefes aldı. (Gizli Kozmik Son)'
          : sonBaslik === 'Kanlı Eşik'
            ? 'İçerideki uyanık yolcu son anda taklitçiyi durdurdu, şafağa sağ ulaştın.'
            : 'Taklitçileri dışarıda tutup insanları kurtararak şafağı gördün.';
    const kayitMetin = gecitKaydiOlustur(sonBaslik, vars);
    ozetKart.innerHTML = `<div class="gk-son-ozet-bas">${durumEtiket}</div><p class="gk-son-ozet-alt">${ozetMetin}</p><p class="gk-son-ozet-alt" style="margin-top:6px;font-style:italic;color:#c8b89f;">${kayitMetin}</p>`;
    secEl.append(ozetKart);

    const aksiyon = document.createElement('div');
    aksiyon.className = 'gk-son-aksiyonlar';
    if (!kotuSonMu && kozmikIz >= 2) {
      const bKozmik = document.createElement('button');
      bKozmik.type = 'button';
      bKozmik.className = 'gk-sec gk-sec-kozmik';
      bKozmik.innerHTML = '<span>✦</span><span>Kör Yıldızın Mührüne Bak (Gizli Kozmik Son)</span>';
      bKozmik.onclick = () => {
        bKozmik.remove();
        sonBaslik = 'Kör Yıldızın Uyanışı';
        $('gk-baslik').textContent = 'Şafak · Kör Yıldızın Uyanışı';
        const arkaImgK = $('gk-arka');
        if (arkaImgK) arkaImgK.src = '../../../img/sahne/gece-kapisi/son-kozmik.webp';
        kozmikUcurumCal(sesAcik);
        sinemaSars($('gk-sol'));
        sonKaydet('Kör Yıldızın Uyanışı');
        basarimAc('kor_yildiz');
        const kTur = document.createElement('div');
        kTur.className = 'gk-tur';
        kTur.innerHTML =
          '<span class="gk-son-rozet">GİZLİ KOZMİK SON · KÖR YILDIZIN UYANIŞI</span>' +
          '<p>Şafak söktü ama gökyüzü kızıla değil, donmuş gölün dibindeki o soluk yeşil renge boyandı. Topladığın izler zihninde birleşti: dağın altındaki kara deniz otuz yıllık uykusundan bir nefes daha aldı.</p>' +
          '<p>İçeridekiler sıcak çaylarını yudumlarken sen odunluğun altındaki taş kapağa kulağını dayadın. Aşağıdan ne rüzgâr ne su sesi geliyordu — yalnızca geçitte adını bilmediğin binlerce sesin tek bir ağızdan mırıldandığı eski bir ağıt.</p>' +
          '<p>Kapının sürgüsünü iki kez çevirdin. Bu gece hanı kurtardın; ama artık biliyorsun ki Kör Yıldız bir sonraki kış tekrar doğduğunda, eşikte bekleyecek olan yalnız taklitçiler değil.</p>';
        defter.prepend(kTur);
        defter.scrollTop = 0;
        ozetKart.innerHTML = '<div class="gk-son-ozet-bas">GİZLİ SON · KÖR YILDIZIN UYANIŞI</div><p class="gk-son-ozet-alt">Geçidin kadim sırrını çözdün ve 6. Gizli Kozmik Sonu Han Kayıt Albümü’ne mühürledin.</p>';
      };
      aksiyon.append(bKozmik);
    }
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-sec';
    b.innerHTML = '<span>↺</span><span>Yeni Gece Başlat (Taklitçiler Yeniden Dağılır)</span>';
    b.onclick = () => baslat(false);
    aksiyon.append(b);
    if (ikinciGeceAcikMi()) {
      const b2 = document.createElement('button');
      b2.type = 'button';
      b2.className = 'gk-sec';
      b2.innerHTML = '<span>☽</span><span>2. Gece: Kayıp Hancı (5 Kapı)</span>';
      b2.onclick = () => baslat(2);
      aksiyon.append(b2);
    }
    if (ucuncuGeceAcikMi()) {
      const b3 = document.createElement('button');
      b3.type = 'button';
      b3.className = 'gk-sec';
      b3.innerHTML = '<span>✦</span><span>3. Gece: Kış Kuşatması (Final · 5 Kapı)</span>';
      b3.onclick = () => baslat(3);
      aksiyon.append(b3);
    }
    const bSonsuz = document.createElement('button');
    bSonsuz.type = 'button';
    bSonsuz.className = 'gk-sec';
    bSonsuz.innerHTML = `<span>❄</span><span>Bitmeyen Tipi (Rekor: ${rekorAl()} Vakit)</span>`;
    bSonsuz.onclick = sonsuzModBaslat;
    aksiyon.append(bSonsuz);
    const pngBtn = document.createElement('button');
    pngBtn.type = 'button';
    pngBtn.className = 'gk-sec';
    pngBtn.innerHTML = '<span>⤓</span><span>Şafak Mührünü İndir (PNG)</span>';
    pngBtn.onclick = () => sonMuhruIndir(sonBaslik);
    aksiyon.append(pngBtn);

    const kopyaBtn = document.createElement('button');
    kopyaBtn.type = 'button';
    kopyaBtn.className = 'gk-sec';
    kopyaBtn.innerHTML = '<span>⧉</span><span>Nöbet Raporunu Kopyala (Paylaş)</span>';
    kopyaBtn.onclick = () => {
      const geceNo = geceDagilim?.geceNo || 1;
      const rapor = `GECE KAPISI · ${geceNo}. Gece Raporu\nSon: ${sonBaslik || 'Şafak'} (${kotuSonMu ? 'Yenilgi' : 'Zafer'})\nMetanet: ${mevcutMetanet} · Keşfedilen Sonlar: ${toplamSon} / 6\nhttps://rpgcommunity.live/araclar/ilk-oyun/gece-kapisi/`;
      navigator.clipboard?.writeText(rapor).then(() => {
        kopyaBtn.innerHTML = '<span>✓</span><span>Nöbet Raporu Panoya Kopyalandı</span>';
        setTimeout(() => { kopyaBtn.innerHTML = '<span>⧉</span><span>Nöbet Raporunu Kopyala (Paylaş)</span>'; }, 2200);
      }).catch(() => {});
    };
    aksiyon.append(kopyaBtn);

    const albBtn = document.createElement('button');
    albBtn.type = 'button';
    albBtn.className = 'gk-sec';
    albBtn.innerHTML = `<span>◈</span><span>Han Kayıt Albümü (${toplamSon} / 6 Son)</span>`;
    albBtn.onclick = () => albumAcKapa(true);
    aksiyon.append(albBtn);
    secEl.append(aksiyon);
  } else {
    defter.classList.remove('safak-mod');
    secimleriListele(adim, vakit);
  }

  if (yeniAtmosfer && yeniAtmosfer !== sonAtmosfer) atmosferYenile(yeniAtmosfer);
  nobetKaydet();
}

async function baslat(geceParam = 1) {
  const geceNo = geceParam === true ? 2 : (Number(geceParam) === 3 ? 3 : Number(geceParam) === 2 ? 2 : 1);
  const ikinciGece = geceNo >= 2;
  const kusatma = KUSATMA_GECELERI[geceNo] || KUSATMA_GECELERI[1];
  nobetTemizle();
  ocakKriziGecildi = false;
  ocakHarlandi = false;
  kullanilanUnTepkileri.clear();
  gorulenGecmisIzleri.clear();
  beklemeNotuVakitler.clear();
  pencereBakilanVakitler.clear();
  sonsuzDurum = null;
  aktifGecmis = GECMISLER[0];
  mevcutMetanet = aktifGecmis.beceriler.metanet;
  nobetId = 'n' + Date.now().toString(36);
  rngAkis = akislariOlustur(Date.now());
  zarKilidi = false;
  aktifZarBitir = null;
  bekleyenRisk = null;
  bekleyenZar = null;
  nobetBittiBilgi = null;
  zarKatmaniKapat();
  riskKutusunuCiz();
  ocakOdasiAcKapa(false);
  albumAcKapa(false);
  pencereMotor.durdur();
  if ($('gk-pencere-oda')) $('gk-pencere-oda').hidden = true;
  if ($('gk-ocak-btn')) $('gk-ocak-btn').hidden = true;
  islemDefteri.clear();
  gorulenBulgular.clear();
  vakitIfadeleri.clear();
  seciliIfadeIdler.clear();
  sorulmusEslesmeler.clear();
  sorulmusSohbetler.clear();
  sorulmusHanciGiris.clear();
  ocakKonusulanlar.clear();
  metanetOlaylari.clear();
  uygulananBaglar.clear();
  hanciSirriBulunan.clear();
  korkuIzleri.length = 0;
  ilkIncelemeYapildi = false;
  vakitKorkuOlayiSayisi = 0;
  sonKorkuOlayiMs = 0;
  const oncekiHafiza = geceHafizaOku();
  if (Array.isArray(oncekiHafiza?.hanciSirriBulunan)) {
    for (const x of oncekiHafiza.hanciSirriBulunan) hanciSirriBulunan.add(x);
  }
  tekrarKullanildi.clear();
  konusmaKesildi.clear();
  kararAcikVakitler.clear();
  sorulmusAlamet.clear();
  belgeZarAtildi.clear();
  kandilOlayiOldu = false;
  kandilTimer.iptal();
  $('gk-kibrit-katman').hidden = true;
  $('gk-baslik').textContent = kusatma.ad;
  $('gk-defter').innerHTML = '<div class="gk-tur"><p style="opacity:.7;">Ink anlatı motoru hazırlanıyor...</p></div>';
  odakSifirla();
  beklemeDurdur();
  cozulmusBelgeler.clear();
  acilmisBelgeler.clear();
  sorulmusCapraz.clear();
  cepNotlari.length = 0;
  for (const k of Object.keys(oyuncuEtiketleri)) delete oyuncuEtiketleri[k];
  kapidaTaklitVar = false;
  emanetler.tuz = true; emanetler.ayna = true; emanetler.yag = true;
  aktifKarakter = 'anlatici';
  sonGerilim = geceNo === 3 ? 0.34 : geceNo === 2 ? 0.22 : 0.15;
  sonBaslik = '';
  kozmikIz = 0;
  bekirVizyonOldu = false;
  zubeydeKrizOldu = false;
  dervisUyariVakit = 0;
  elciOlayOldu = false;
  ikizOlayOldu = false;
  aktifIkizHedef = null;
  let aday = rastgeleGeceSec(undefined, Boolean(ikinciGece));
  if (aday.indeks === sonGeceIdx) aday = rastgeleGeceSec(sonGeceIdx + 1, Boolean(ikinciGece));
  geceDagilim = { ...aday, geceNo };
  sonGeceIdx = aday.indeks;
  if (kusatma.metanetYorgunluk > 0) {
    mevcutMetanet = Math.max(50, mevcutMetanet - kusatma.metanetYorgunluk);
  }
  cepNotEkle(`${kusatma.ad}: ${kusatma.pusula}`);
  geceYankisiUygula();
  if (geceNo >= 2 && oncekiHafiza?.kurtarilanlar?.length) {
    cepNotEkle(`Önceki geceden sağ çıkanlar: ${oncekiHafiza.kurtarilanlar.length} yolcu.`);
  }

  const uyari = $('gk-uyari-serit');
  uyari.textContent = geceDagilim.yaniltici.not;
  uyari.hidden = false;
  cepDefterCiz();

  oyun = await inkOykusuBaslat(GECE_KAPISI_INK, '../../../');
  oyun.story.variablesState['gece_no'] = geceNo;
  oyun.story.variablesState['ikinci_gece'] = geceDagilim.ikinciGece;
  oyun.story.variablesState['yaniltici'] = geceDagilim.yaniltici.id;
  oyun.story.variablesState['kapi2_kim'] = geceDagilim.kapi2;
  oyun.story.variablesState['kapi3_kim'] = geceDagilim.kapi3;
  oyun.story.variablesState['kapi4_kim'] = geceDagilim.kapi4;
  oyun.story.variablesState['selim_taklit'] = geceDagilim.selim;
  oyun.story.variablesState['zubeyde_taklit'] = geceDagilim.zubeyde;
  oyun.story.variablesState['bekir_taklit'] = geceDagilim.bekir;
  oyun.story.variablesState['yusuf_taklit'] = geceDagilim.yusuf;
  oyun.story.variablesState['hanci_taklit'] = geceDagilim.hanci;

  $('gk-defter').replaceChildren();
  sahneCiz(oyun.ilerle());
  await atmosferYenile('mesale');
}

// 3. Mod: Bitmeyen Tipi — tekrar etmeyen zengin havuz (karakter bazlı giriş + 4'er inceleme varyantı)
const sonSecilenMetin = new Map();
function havuzdanSec(anahtar, liste) {
  if (!liste?.length) return '';
  const onceki = sonSecilenMetin.get(anahtar);
  const adaylar = liste.length > 1 ? liste.filter((x) => x !== onceki) : liste;
  const secilen = adaylar[Math.floor(Math.random() * adaylar.length)];
  sonSecilenMetin.set(anahtar, secilen);
  return secilen;
}

// Giriş replikleri insan ve taklitçi arasında ORTAKTIR — oyuncu giriş cümlesinden kimliği çözemez!
const SONSUZ_GIRISLER = {
  selim:   ['"Kervan geçitte dağıldı, defter donmadan içeri girmem gerek!"', '"Ellerim tutmuyor, lonca kesem buz kesti — aç şu sürgüyü!"', '"Beni tanımadın mı? Kâtip Selim... Ayaz dinmiyor, içeri al!"', '"Kapının önünde dondum, bir köşede soluklanayım yeter."'],
  zubeyde: ['"Evladım, benden ürkme, miskin illeti bulaşmaz dokunmazsan — köşede otururum..."', '"İki kapıdan yüzüme bakıp kovdular, dizlerim tutmuyor artık..."', '"Sadece hastayım evladım, yaratık değilim... Bir köşede soluklanayım yeter."', '"Üst yayladan geldim, ayazda donacağım — sürgüyü açar mısın?"'],
  dervis:  ['"Gözüm görmez bekçi, tipi yolu sildi — bir köşede ısınayım."', '"Asam buza saplandı, elimi hissetmiyorum. Allah rızası için aç."', '"Ocağın kokusunu duydum bekçi, sabaha kadar eşikte bile otururum."', '"Fırtına dağı kapattı, tek sığınak bu han kaldı..."'],
  bekir:   ['"Aç! Külahım ıslanmadan aç, gökyüzü yine katlandı!"', '"Gölün altındaki nefes aldı duymadın mı?! Tuzun var mı, tuz?"', '"Bana deli diyorlar ama suratları çamurdan! Sürgüyü çek!"', '"Yedi köşeli bir şey karın altından baktı! İçeri al da kulağımı tıkayayım!"'],
  kenan:   ['"Beylik postası! Atım uçuruma kaydı, donuyorum!"', '"Mektup elimden düşmeden içeri almazsan işimiz biter!"', '"Yaralıyım, kolumu hissetmiyorum — sürgüyü aç!"', '"İki saattir tipide koşuyorum, sadece bir ateş başı yeter."'],
  yusuf:   ['"Usta! Tuz çuvalıyla köprüde mahsur kaldım, parmaklarım morardı!"', '"Usta, üşüdüm... Sürgüyü açar mısın?"', '"Dışarıda tuhaf sesler var, ne olur içeri al!"', '"Üç notalı ıslığımı duydun, değil mi? İçeri girip ısınayım..."'],
  leyla:   ['"Bu dağda tek başına üşümüyor musun bekçi? Aç sürgüyü, sabaha kadar yanından ayrılmam..."', '"Düğün alayından kaçtım, incecik elbiseyle donuyorum — yüzüme bak, beni dışarıda bırakma."', '"Gözlerime bak bekçi, kimseye zararım yok... Sadece bir gece yanında ısınayım."', '"Fırtınada herkes dağıldı, tek başıma kaldım — sürgüyü aç, sana eski şarkılar söylerim..."'],
  hanci:   ['"Evlat, odunluk kirişi çöktü! Zor çıktım, aç da ocağa varayım!"', '"Kendi hanımın kapısında donacağım, sürgüyü çek evlat!"', '"Odunluğun kapısı üstüme kapandı, saatlerdir dışarıdayım!"', '"Beni tanıyamadın mı? Aç kapıyı, fırtına dinmiyor."'],
};

const SONSUZ_IPUCLARI = {
  goz: {
    insan: [
      'Göz bebekleri kandil alevinde hızla küçüldü; göz akları rüzgârdan kıpkırmızı ve yaşlı.',
      'Işığı yaklaştırınca gözlerini kısıp elini yüzüne siper etti, kirpiklerinde kırağı eriyor.',
      'Korkuyla arkasına dönüp karanlığı yokladı; göz kapakları soğuktan titriyor.',
      'Gözlerinin kenarında donmuş yaş izi var; bakışları telaşlı ama tamamen canlı.',
    ],
    taklit: [
      'Göz bebekleri ışığa hiç tepki vermedi — iki kara kuyu gibi sabit bakıyor, bir kez bile kırpmadı.',
      'Kandili sağa sola oynattın ama göz kapakları taş gibi hareketsiz kaldı.',
      'Gözünün akında soluk, donuk bir zar parladı; ışığı yansıtmak yerine içine çekiyor.',
      'Gülümsemeye çalışırken gözleri hiç değişmedi — iki cam bilye gibi boş bakıyor.',
    ],
  },
  el: {
    insan: [
      'Parmakları soğuktan morarmış, istemsizce titriyor; tırnak dipleri çatlak.',
      'Avuç içleri soğuktan şişmiş ve kızarmış, eldiveninin dikişleri kardan ıslanmış.',
      'Ellerini ağzına götürüp ısıtmaya çalışıyor; eklemleri kıpkırmızı.',
      'Parmak uçları ayazdan çatlamış, bileğinde taze çizik ve kan pıhtısı var.',
    ],
    taklit: [
      'Eldivensiz ama parmakları mermer gibi soluk, tek bir morarma ya da titreme yok.',
      'Parmak boğumları olması gerekenden hafifçe uzun; teni balmumu gibi pürüzsüz.',
      'Tırnakları tertemiz ve kuru — sanki fırtınanın içinden hiç geçmemiş.',
      'Eli kapı pervazında taş gibi sabit duruyor; ayazda tek bir damar bile büzüşmemiş.',
    ],
  },
  nefes: {
    insan: [
      'Her nefesinde ağzından yoğun beyaz buhar çıkıyor, dişleri birbirine vuruyor.',
      'Hırıltılı, kesik kesik soluyor; öksürürken sıcak buhar yüzüne çarpıyor.',
      'Körük gibi nefes alıp veriyor, soğuk havada kalın beyaz buğu bulutu yükseliyor.',
      'Burnunu çekip titrek bir nefes verdi; yakasının üstünde eriyen buhar izi var.',
    ],
    taklit: [
      'Kusursuz konuşuyor ama ayazda dudaklarından tek bir damla buğu çıkmıyor.',
      'Konuşurken göğsü hiç inip kalkmıyor — ses sanki boğazından değil, aralıktan geliyor.',
      'Sesi bir cümle içinde iki ayrı perdede kırıldı; nefesi tamamen soğuk ve sessiz.',
      'Kelimeleri pürüzsüz diziyor ama ciğerinden tek bir nefes hışırtısı duyulmuyor.',
    ],
  },
  golge: {
    insan: [
      'Kandil aleviyle birebir oynayan tek bir insan gölgesi; çizmelerinde eriyen kar var.',
      'Eşikte ıslak çizme izi ve arkasında karda uzanan düzensiz ayak izleri görünüyor.',
      'Paltosunun eteği dizine kadar donmuş karla ağırlaşmış; gölgesi normal düşüyor.',
      'Kandili kaydırdığında gölgesi anında aynı yöne döndü, eşikte eriyen kar suyu birikmiş.',
    ],
    taklit: [
      'Gölgesi kandile geç tepki verdi ve omuz hizası kendisinden bir karış uzun düştü.',
      'Çizmelerinin altı kupkuru; arkasındaki karda tek bir ayak izi bile uzanmıyor.',
      'Kandilin ışığında gölgesi eşikte ikiye bölünüyor — arkada tavanı aşan ince bir karaltı.',
      'Gölgesi pervaza doğru ters uzuyor — sanki ışık onun arkasından vuruyor.',
    ],
  },
};

function sonsuzSecimleriCiz() {
  if (!sonsuzDurum) return;
  const s = sonsuzDurum;
  const secEl = $('gk-secimler');
  secEl.replaceChildren();
  const maddeler = [
    { id: 'goz', etiket: 'Gözlerine bak', anahtar: 'gözlerine' },
    { id: 'el', etiket: 'Ellerine bak', anahtar: 'ellerine' },
    { id: 'nefes', etiket: 'Nefesini dinle', anahtar: 'nefesini' },
    { id: 'golge', etiket: 'Eşikteki gölgesine bak', anahtar: 'gölgesine' },
  ];
  const aktifSecimler = [];
  maddeler.forEach((m) => {
    if (s.dikkat <= 0 || s.bakilan.has(m.id)) return;
    const metin = `${m.etiket} (${s.dikkat} Dikkat)`;
    aktifSecimler.push({ metin, id: m.id });
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-sec';
    b.innerHTML = `<span>${aktifSecimler.length}.</span><span></span>`;
    incelemeEtiketi(b, metin);
    b.onclick = () => sonsuzIncele(m.id, metin);
    secEl.append(b);
  });
  const kutu = $('gk-hotspots');
  if (kutu) {
    for (const btn of kutu.querySelectorAll('.gk-hotspot')) {
      const m = maddeler.find((x) => x.anahtar === btn.dataset.incele);
      const uygun = m && s.dikkat > 0 && !s.bakilan.has(m.id);
      const sinama = m ? ESIK_SINAMALARI[m.id] : null;
      const beceriId = m ? KANAL_BECERI[m.id] : null;
      const beceri = beceriId ? beceriDegeri(beceriId) : null;
      const yuzde = beceri != null ? etkinOlasilik(beceri, 'normal', 0).yuzde : null;
      const kisaAd = sinama?.kisa || btn.textContent.split('·')[0].trim();
      btn.disabled = !uygun;
      if (uygun && yuzde != null) {
        const bilgi = `${sinama?.ad || kisaAd} · ${BECERI_ADLARI[beceriId]} %${yuzde} · −1 dikkat`;
        btn.textContent = `${kisaAd} · %${yuzde}`;
        btn.title = bilgi;
        btn.setAttribute('aria-label', bilgi);
      } else {
        btn.textContent = kisaAd;
      }
      btn.onclick = uygun ? () => sonsuzIncele(m.id, `${m.etiket} (${s.dikkat} Dikkat)`) : null;
    }
  }
}

function sonsuzIncele(id, metin) {
  if (zarKilidi || bekleyenRisk || !sonsuzDurum || sonsuzDurum.dikkat <= 0 || sonsuzDurum.bakilan.has(id)) return;
  const s = sonsuzDurum;
  const beceriId = KANAL_BECERI[id] || 'izSurme';
  const beceri = beceriDegeri(beceriId);
  const beceriAd = BECERI_ADLARI[beceriId];
  const { yetersizDikkat, kayit } = kayitliIslemCoz(islemDefteri, {
    nobetId,
    vakit: s.vakit,
    karakter: s.sonKar || 'selim',
    eylem: id,
    beceriId,
    beceri,
    zorluk: 'normal',
    maliyet: 1,
    dikkat: s.dikkat,
    rng: rngAkis.zar,
  });
  if (yetersizDikkat || !kayit) return;
  if (s.bakilan.size === 0) {
    s.sonIlkIncelemeler = [...(s.sonIlkIncelemeler || []), id].slice(-6);
  }
  s.dikkat -= 1;
  s.bakilan.add(id);
  ilkIncelemeYapildi = true;
  const sinama = ESIK_SINAMALARI[id];
  if (sinama?.ses) sinama.ses();
  else foleyCal('secim', sesAcik, '../../../');
  odakUygula(metin);
  diegeticHudCiz();
  const kisaAd = sinama ? sinama.ad : metin.replace(/\s*\(\d+ Dikkat\)$/, '');
  const uyarlamaYaniltici = Boolean(s.uyarlananKanal && s.uyarlananKanal === id);
  const basariAday = sinama
    ? sinamaMetniAl(s.sonKar || 'selim', id, { taklitMi: s.taklit, yanilticiMi: uyarlamaYaniltici })
    : (uyarlamaYaniltici
      ? 'Karşındaki bu belirtiyi şaşırtıcı biçimde iyi gizliyor — tek başına bu işaretten emin olamıyorsun, başka bir kanıtla doğrula.'
      : havuzdanSec(
        `${id}_${s.taklit ? 't' : 'i'}`,
        s.taklit ? SONSUZ_IPUCLARI[id].taklit : SONSUZ_IPUCLARI[id].insan
      ));
  bekleyenZar = { tip: 'sonsuz', kayit, vakit: s.vakit, karakter: s.sonKar || 'selim', id, kisaAd, beceriAd, basariAday, taklitMi: s.taklit, yanilticiMi: uyarlamaYaniltici };
  nobetKaydet();
  zarAnimasyonuOynat(kayit, `${kisaAd} · ${beceriAd}`, () => {
    if (!sonsuzDurum) return;
    const z = kayit.zar;
    const defter = $('gk-defter');
    const tur = document.createElement('div');
    tur.className = 'gk-tur';
    tur.append(zarSeridiOlustur(kayit, beceriAd));
    const p = document.createElement('p');
    const sonuc = z.basarili ? basariAday : (sinama ? sinama.basarisiz : genelBasarisizMetni(id, z.seviye === 'agir_basarisiz'));
    tur.append(p);
    defter.append(tur);
    ritimliYaz(p, sonuc, 'anlatici', false);
    if (z.basarili) {
      cepNotEkle(`${sonsuzDurum.vakit}. Vakit (${kisaAd}): ${sonuc.slice(0, 96)}${sonuc.length > 96 ? '…' : ''}`);
      if (sonsuzDurum.taklit && !uyarlamaYaniltici) {
        if (id === 'golge') { kozmikUcurumCal(sesAcik); metanetTetikle('ayri_golge', sonsuzDurum.vakit); }
        if (id === 'nefes') gecikmeliYankiCal(sesAcik);
      }
    } else if (z.seviye === 'basarisiz') {
      riskTeklifiKontrolEt({
        kayit,
        vakit: sonsuzDurum.vakit,
        karakter: sonsuzDurum.sonKar || 'selim',
        basariMetni: basariAday,
        basariDefter: `${kisaAd}: ${basariAday.slice(0, 90)}`,
        taklitMi: sonsuzDurum.taklit,
        yanilticiMi: uyarlamaYaniltici,
      });
    }
    vizor.ac({
      karakter: sonsuzDurum.sonKar || 'selim',
      kanal: id,
      mod: (z.basarili && !uyarlamaYaniltici) ? (sonsuzDurum.taklit ? 'taklit' : 'insan') : 'belirsiz',
    });
    turuGoster(defter);
    diegeticHudCiz();
    sonsuzSecimleriCiz();
    sohbetAlaniCiz(sonsuzDurum.vakit, true);
    beklemeKur(sonsuzDurum.vakit, vakitBelgesiAl(sonsuzDurum.vakit));
  });
}

function sonsuzKararAlaniKur() {
  if (!sonsuzDurum) return;
  const s = sonsuzDurum;
  const meta = KARAKTER_META[s.sonKar || 'selim'] || KARAKTER_META.selim;
  const kararVer = (al) => {
    if (zarKilidi || bekleyenRisk || !sonsuzDurum) return;
    zarKatmaniKapat();
    beklemeDurdur();
    odakSifirla();
    foleyCal(al ? 'kapiAc' : 'kapiKapat', sesAcik, '../../../');
    if (al && s.taklit) {
      sonsuzBitir(`Yanlış kapıyı açtın — ${meta.ad} bir taklitçiydi.`);
      return;
    }
    if (!al && !s.taklit) {
      s.ardisikMasum += 1;
      if (s.ardisikMasum >= 2) {
        sonsuzBitir(`İki masum insanı art arda ayazda bıraktın. Vicdan ve soğuk hanı yuttu.`);
        return;
      }
    } else {
      s.ardisikMasum = 0;
    }
    if (mevcutMetanet <= 0) {
      nobetiDevret('Metanetin tükendi, nöbeti devrettin.');
      return;
    }
    s.vakit += 1;
    rekorKaydet(s.vakit - 1);
    sonsuzTurAc();
  };
  const alan = $('gk-surgu-alan');
  alan.replaceChildren();
  const kutu = document.createElement('div');
  kutu.className = 'gk-surgu-kutu gk-karar-diyalog';
  kutu.innerHTML = `
    <button type="button" class="gk-karar-satir gk-karar-hazir">“Yeter, kararımı verdim.”</button>
    <button type="button" class="gk-karar-satir gk-karar-al" hidden>“İçeri gir. Ocağın başına geç.”</button>
    <button type="button" class="gk-karar-satir gk-karar-kilitle" hidden>“Sana kapıyı açmıyorum. Uzaklaş.”</button>`;
  alan.append(kutu);
  kutu.querySelector('.gk-karar-hazir').onclick = () => {
    if (sonsuzDurum?.vakit) kararAcikVakitler.add(sonsuzDurum.vakit);
    foleyCal('secim', sesAcik, '../../../');
    kararAsamaGuncelle(sonsuzDurum?.vakit || 0);
  };
  kutu.querySelector('.gk-karar-al').onclick = () => { surguSesiCal(0.85, sesAcik); kararVer(true); };
  kutu.querySelector('.gk-karar-kilitle').onclick = () => { surguSesiCal(-0.85, sesAcik); kararVer(false); };
  kararAsamaGuncelle(sonsuzDurum?.vakit || 0);
}

function sonsuzTurAc() {
  const s = sonsuzDurum;
  odakSifirla();
  beklemeDurdur();
  cozulmusBelgeler.clear();
  acilmisBelgeler.clear();
  sorulmusCapraz.clear();
  sorulmusAlamet.clear();
  belgeZarAtildi.clear();
  zarKatmaniKapat();
  s.dikkat = 2;
  s.bakilan = new Set();
  s.uyarlananKanal = null;
  vakitKorkuOlayiSayisi = 0;

  // P4 Öğrenen taklitçiler: ziyaretçi görünmeden önce kilitle, koşuda en fazla 1 uyarlama.
  const uyarlama = ogrenenTaklitciKontrol({
    sonIlkIncelemeler: s.sonIlkIncelemeler || [],
    uyarlamaSayisi: s.uyarlamaSayisi || 0,
  });
  if (uyarlama) {
    s.uyarlananKanal = uyarlama.kanal;
    s.uyarlamaSayisi = (s.uyarlamaSayisi || 0) + 1;
    cepNotEkle(`${s.vakit}. Vakit (${uyarlama.onIsaret})`);
  }

  // Her 3 vakitte bir tükenen emanet yenilenir
  if (s.vakit > 1 && (s.vakit - 1) % 3 === 0) {
    const tukenen = Object.keys(emanetler).find((k) => !emanetler[k]);
    if (tukenen) emanetler[tukenen] = true;
  }

  const havuz = Object.keys(KARAKTER_META);
  let kar = havuz[Math.floor(rngAkis.ziyaretci() * havuz.length)];
  if (kar === s.sonKar) kar = havuz[(havuz.indexOf(kar) + 1) % havuz.length];
  s.sonKar = kar;
  // Ebe Zübeyde cüzzam (miskin illeti) yüzünden şüphe uyandırır ama HER ZAMAN masum insandır
  s.taklit = kar === 'zubeyde' ? false : (rngAkis.ziyaretci() < 0.5);
  const meta = KARAKTER_META[kar];
  const belge = GECE_KAPISI_BELGELER[kar];

  geceDagilim = {
    indeks: 0,
    ikinciGece: false,
    vakitKarakter: { [s.vakit]: kar },
    [meta.key]: s.taklit,
    yaniltici: { id: 'yok', ad: 'Yok', not: `Bitmeyen Tipi · Rekorun: ${rekorAl()} Vakit · Arka arkaya 2 masumu çevirme, tek taklitçiyi içeri alma.` },
  };
  $('gk-uyari-serit').textContent = geceDagilim.yaniltici.not;
  $('gk-uyari-serit').hidden = false;

  const baslik = `${s.vakit}. Vakit · Bitmeyen Tipi — Kapıdaki Yabancı`;
  $('gk-baslik').textContent = baslik;
  vakitKarartmaGoster(baslik);
  aktifPortreKarakter = kar;
  ifadeleriOnYukle(kar);
  clearTimeout(ifadeGeriDonTimer);
  ifadeGeriDonTimer = 0;
  $('gk-portre').src = portreYoluBul(kar, 'normal');
  $('gk-portre-kap').classList.toggle('gk-cutout', Boolean(KARAKTER_META[kar]?.ifadeler));
  $('gk-portre-kap').hidden = false;
  $('gk-portre-kap').classList.add('gk-aralik-kapali');
  $('gk-portre-kap').classList.remove('gk-aralik-acik', 'gk-goz-dayadi', 'gk-usume');
  $('gk-bugu').classList.remove('aktif');
  $('gk-delik-btn').hidden = false;
  kapidaTaklitVar = s.taklit;
  sekmeModuAyarla(true, true);

  kapiRitmiCal(kar, false, sesAcik);
  sonGerilim = Math.min(0.95, 0.35 + s.vakit * 0.06);
  gerilimAyarla(sonGerilim, sesAcik);

  const defter = $('gk-defter');
  for (const el of defter.querySelectorAll('.gk-tur')) el.classList.add('eski');
  while (defter.children.length > 1) defter.firstElementChild.remove();
  const tur = document.createElement('div');
  tur.className = 'gk-tur';
  const p = document.createElement('p');
  p.className = `tip-${kar}`;
  const girisHavuz = SONSUZ_GIRISLER[kar] || ['"Sürgüyü aç..."'];
  const giris = havuzdanSec(`giris_${kar}`, girisHavuz);
  tur.append(p);
  if (uyarlama) {
    const uDiv = document.createElement('div');
    uDiv.className = 'gk-tanik-kutu';
    uDiv.textContent = uyarlama.onIsaret;
    tur.append(uDiv);
  }
  defter.append(tur);
  ritimliYaz(p, giris, kar, false);
  turuGoster(defter);

  diegeticHudCiz();
  emanetBarCiz(s.vakit, true);
  belgeAlaniCiz(s.vakit, true);
  sohbetAlaniCiz(s.vakit, true);
  caprazAlaniCiz(s.vakit, false);
  alametAlaniCiz(s.vakit, false);
  if ($('gk-grup-incele')) $('gk-grup-incele').hidden = false;
  if ($('gk-grup-sorgu')) $('gk-grup-sorgu').hidden = false;
  sonsuzSecimleriCiz();
  sonsuzKararAlaniKur();
  beklemeKur(s.vakit, vakitBelgesiAl(s.vakit));
  nobetKaydet();
}

function sonsuzBitir(sebep) {
  beklemeDurdur();
  pencereMotor.durdur();
  const skor = Math.max(0, (sonsuzDurum?.vakit || 1) - 1);
  const rekor = rekorKaydet(skor);
  sonsuzDurum = null;
  kapidaTaklitVar = false;
  delikAcikMi = false;
  $('gk-delik-btn').hidden = true;
  sekmeModuAyarla(false);
  korkuSeviyesiGuncelle();
  $('gk-emanet-kap').hidden = true;
  $('gk-belge-alan').hidden = true;
  if ($('gk-alamet-btn')) $('gk-alamet-btn').hidden = true;
  sohbetAlaniCiz(0, false);
  if ($('gk-grup-incele')) $('gk-grup-incele').hidden = true;
  if ($('gk-grup-sorgu')) $('gk-grup-sorgu').hidden = true;
  zarKatmaniKapat();
  $('gk-surgu-alan').replaceChildren();
  pixiOrnek?.korkuDarbesi(1.2, 300);
  sinemaSars($('gk-sol'));
  haptik([40, 50, 40]);

  const defter = $('gk-defter');
  defter.classList.add('safak-mod');
  const tur = document.createElement('div');
  tur.className = 'gk-tur';
  tur.innerHTML = `<span class="gk-son-rozet">BİTMEYEN TİPİ · ${skor} VAKİT (REKOR: ${rekor})</span><p>${sebep}</p>`;
  defter.append(tur);
  sadeceSonTuruGoster(defter);

  const secEl = $('gk-secimler');
  secEl.replaceChildren();
  const b1 = document.createElement('button');
  b1.type = 'button'; b1.className = 'gk-sec';
  b1.innerHTML = '<span>❄</span><span>Bitmeyen Tipi Tekrar Dene</span>';
  b1.onclick = sonsuzModBaslat;
  const b2 = document.createElement('button');
  b2.type = 'button'; b2.className = 'gk-sec';
  b2.innerHTML = '<span>↺</span><span>Hikâye Moduna Dön</span>';
  b2.onclick = () => baslat(false);
  secEl.append(b1, b2);
}

async function sonsuzModBaslat() {
  nobetTemizle();
  kandilOlayiOldu = false;
  kandilTimer.iptal();
  nobetId = 's' + Date.now().toString(36);
  rngAkis = akislariOlustur(Date.now());
  if (!aktifGecmis) aktifGecmis = GECMISLER[0];
  mevcutMetanet = aktifGecmis.beceriler.metanet;
  bekleyenRisk = null;
  bekleyenZar = null;
  nobetBittiBilgi = null;
  islemDefteri.clear();
  gorulenBulgular.clear();
  vakitIfadeleri.clear();
  seciliIfadeIdler.clear();
  sorulmusEslesmeler.clear();
  sorulmusSohbetler.clear();
  sorulmusHanciGiris.clear();
  ocakKonusulanlar.clear();
  metanetOlaylari.clear();
  uygulananBaglar.clear();
  hanciSirriBulunan.clear();
  korkuIzleri.length = 0;
  ilkIncelemeYapildi = false;
  vakitKorkuOlayiSayisi = 0;
  sonKorkuOlayiMs = 0;
  const oncekiHafiza = geceHafizaOku();
  if (Array.isArray(oncekiHafiza?.hanciSirriBulunan)) {
    for (const x of oncekiHafiza.hanciSirriBulunan) hanciSirriBulunan.add(x);
  }
  tekrarKullanildi.clear();
  konusmaKesildi.clear();
  kararAcikVakitler.clear();
  zarKilidi = false;
  aktifZarBitir = null;
  zarKatmaniKapat();
  riskKutusunuCiz();
  ocakOdasiAcKapa(false);
  albumAcKapa(false);
  pencereMotor.durdur();
  if ($('gk-pencere-oda')) $('gk-pencere-oda').hidden = true;
  if ($('gk-ocak-btn')) $('gk-ocak-btn').hidden = true;
  $('gk-kibrit-katman').hidden = true;
  ocakKriziGecildi = false;
  ocakHarlandi = false;
  kullanilanUnTepkileri.clear();
  gorulenGecmisIzleri.clear();
  beklemeNotuVakitler.clear();
  pencereBakilanVakitler.clear();
  for (const k of Object.keys(oyuncuEtiketleri)) delete oyuncuEtiketleri[k];
  emanetler.tuz = true; emanetler.ayna = true; emanetler.yag = true;
  cepNotlari.length = 0;
  sonsuzDurum = { vakit: 1, dikkat: 2, ardisikMasum: 0, sonKar: '', taklit: false, bakilan: new Set(), sonIlkIncelemeler: [], uyarlamaSayisi: 0, uyarlananKanal: null };
  $('gk-defter').classList.remove('safak-mod');
  $('gk-defter').replaceChildren();
  $('gk-ocak-iz').hidden = true;
  sonsuzTurAc();
  await atmosferYenile('kar');
}

$('gk-emanet-ac').addEventListener('click', () => {
  const bar = $('gk-emanet-bar');
  bar.hidden = !bar.hidden;
  $('gk-emanet-ac').setAttribute('aria-expanded', bar.hidden ? 'false' : 'true');
  const kalan = Object.values(emanetler).filter(Boolean).length;
  $('gk-emanet-sayi').textContent = `${kalan} / 3 ${bar.hidden ? '▾' : '▴'}`;
});
$('gk-kibrit-btn').addEventListener('click', kibritCak);

// Sürükleyerek kibrit çakma şeridi (dokunsal; tıklama ve Space yedek olarak korunur)
(function kibritSurukleKur() {
  const serit = $('gk-kibrit-serit');
  if (!serit) return;
  let surukle = false;
  let basX = 0;
  const guncelle = (e) => {
    if (!surukle) return;
    const r = serit.getBoundingClientRect();
    const maxDx = Math.max(40, r.width - 62);
    const dx = Math.max(0, Math.min(maxDx, e.clientX - basX));
    serit.style.setProperty('--kibrit-x', `${Math.round(dx)}px`);
    const oran = dx / maxDx;
    if (oran > 0.14) kibritSurtmeCal(oran, sesAcik);
    if (oran >= 0.72) {
      surukle = false;
      serit.classList.add('yandi');
      haptik([18, 24]);
      setTimeout(kibritCak, 140);
    }
  };
  serit.addEventListener('pointerdown', (e) => {
    surukle = true;
    basX = e.clientX;
    serit.setPointerCapture?.(e.pointerId);
  });
  serit.addEventListener('pointermove', guncelle);
  const bitir = () => {
    if (!surukle) return;
    surukle = false;
    serit.style.setProperty('--kibrit-x', '0px');
  };
  serit.addEventListener('pointerup', bitir);
  serit.addEventListener('pointercancel', bitir);
})();

const cepAcKapa = (ac) => {
  const p = $('gk-cep-panel');
  const durum = typeof ac === 'boolean' ? ac : p.hidden;
  p.hidden = !durum;
  $('gk-cep-btn').setAttribute('aria-expanded', durum ? 'true' : 'false');
  if (durum) cepDefterCiz();
  zamanlayicilariSenkronla();
};
$('gk-cep-btn').addEventListener('click', () => cepAcKapa());
$('gk-cep-kapat').addEventListener('click', () => cepAcKapa(false));
$('gk-ocak-btn')?.addEventListener('click', () => ocakOdasiAcKapa());
$('gk-ocak-kapat')?.addEventListener('click', () => ocakOdasiAcKapa(false));
$('gk-album-btn')?.addEventListener('click', () => albumAcKapa());
$('gk-album-kapat')?.addEventListener('click', () => albumAcKapa(false));
$('gk-ocak-harla')?.addEventListener('click', () => {
  if (ocakHarlandi) return;
  ocakHarlandi = true;
  const tavan = aktifGecmis?.beceriler?.metanet || 65;
  mevcutMetanet = Math.min(tavan, mevcutMetanet + 4);
  kibritSesiCal(sesAcik);
  diegeticHudCiz();
  const btn = $('gk-ocak-harla');
  if (btn) { btn.disabled = true; btn.textContent = 'Ocak Harlandı'; }
  $('gk-ocak-oda')?.classList.add('ocak-harli');
  ocakAtesi.harla();
  ocakOdasiCiz('<b>Ocak Başı</b><div>Kuru çam odunlarını korların üstüne attın. Alev yükseldi, soğuk biraz kırıldı (+4 Metanet).</div>');
  cepNotEkle('Ocak Başı: Ateş harlandı (+4 Metanet).');
  nobetKaydet();
});
document.querySelectorAll('#gk-han-odalar .gk-oda-btn').forEach((b) => {
  b.addEventListener('click', () => {
    if (zarKilidi || bekleyenRisk) return;
    hanOdaAyarla(b.dataset.oda || 'kapi');
  });
});
$('gk-pencere-don')?.addEventListener('click', () => hanOdaAyarla('kapi'));
{
  const cam = $('gk-pencere-cam');
  const kazimaYap = (e) => {
    if (!cam) return;
    const r = cam.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const nx = Math.max(0.04, Math.min(0.96, (e.clientX - r.left) / r.width));
    const ny = Math.max(0.04, Math.min(0.96, (e.clientY - r.top) / r.height));
    pencereMotor.buzSil(nx, ny, 30);
    buzKazimaCal(sesAcik);
  };
  cam?.addEventListener('pointermove', kazimaYap, { passive: true });
  cam?.addEventListener('pointerdown', (e) => {
    kazimaYap(e);
    surguSesiCal(0.22, sesAcik);
  }, { passive: true });
  cam?.addEventListener('click', () => {
    for (let i = 0; i < 10; i++) pencereMotor.buzSil(0.25 + (i % 5) * 0.13, 0.32 + Math.floor(i / 5) * 0.28, 36);
  });
  cam?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      for (let i = 0; i < 10; i++) pencereMotor.buzSil(0.25 + (i % 5) * 0.13, 0.32 + Math.floor(i / 5) * 0.28, 36);
    }
  });
}

document.addEventListener('visibilitychange', () => {
  zamanlayicilariSenkronla();
});

const delikBtn = $('gk-delik-btn');
const portreKap = $('gk-portre-kap');
$('gk-sol').addEventListener('contextmenu', (e) => e.preventDefault());

function kandilHotspotAydinlat(px, py) {
  const kutu = $('gk-hotspots');
  if (!kutu) return;
  const kapRect = portreKap.getBoundingClientRect();
  if (!kapRect.width || !kapRect.height) return;
  const cx = kapRect.left + (px / 100) * kapRect.width;
  const cy = kapRect.top + (py / 100) * kapRect.height;
  for (const h of kutu.querySelectorAll('.gk-hotspot')) {
    const hr = h.getBoundingClientRect();
    const hx = hr.left + hr.width * 0.5;
    const hy = hr.top + hr.height * 0.5;
    const mesafe = Math.hypot(cx - hx, cy - hy);
    h.classList.toggle('aydinlik', mesafe < Math.max(82, kapRect.width * 0.34));
  }
}

const portreKandilTasi = (e) => {
  const r = portreKap.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const x = Math.max(6, Math.min(94, ((e.clientX - r.left) / r.width) * 100));
  const y = Math.max(6, Math.min(94, ((e.clientY - r.top) / r.height) * 100));
  portreKap.style.setProperty('--lx', x.toFixed(1) + '%');
  portreKap.style.setProperty('--ly', y.toFixed(1) + '%');
  kandilHotspotAydinlat(x, y);
};
portreKap.addEventListener('pointermove', portreKandilTasi, { passive: true });
portreKap.addEventListener('pointerdown', (e) => {
  if (!e.target?.closest?.('.gk-hotspot') && kapiModuAktif) {
    portreKap.classList.toggle('gk-hotspots-acik');
  }
  if (!portreKap.classList.contains('gk-aralik-acik')) return;
  portreKandilTasi(e);
}, { passive: true });

// Sürüklenebilir metal gözetleme kapağı: sağa kaydırarak veya dokunarak aç/kapat
delikBtn.addEventListener('contextmenu', (e) => e.preventDefault());
let kapakSurukle = null;
delikBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  delikBtn.setPointerCapture?.(e.pointerId);
  kapakSurukle = { x0: e.clientX, suruklendi: false, acikBas: delikBtn.classList.contains('aktif') };
  if (e.pointerType !== 'touch') {
    surguSesiCal(0.35, sesAcik);
    delikAc(true);
  }
});
delikBtn.addEventListener('pointermove', (e) => {
  if (!kapakSurukle) return;
  const dx = e.clientX - kapakSurukle.x0;
  if (Math.abs(dx) > 8) kapakSurukle.suruklendi = true;
  if (!kapakSurukle.suruklendi) return;
  const oran = Math.max(0, Math.min(1, (kapakSurukle.acikBas ? 1 : 0) + dx / 90));
  portreKap.style.setProperty('--kapak', oran.toFixed(2));
  delikBtn.style.setProperty('--kapak', oran.toFixed(2));
  surguSesiCal(oran, sesAcik);
  if (oran >= 0.6 && !delikBtn.classList.contains('aktif')) delikAc(true);
  else if (oran <= 0.35 && delikBtn.classList.contains('aktif')) delikAc(false);
});
['pointerup', 'pointercancel'].forEach((ev) => delikBtn.addEventListener(ev, (e) => {
  if (!kapakSurukle) return;
  const bilgi = kapakSurukle;
  kapakSurukle = null;
  if (!bilgi.suruklendi) {
    if (e.pointerType === 'touch') {
      surguSesiCal(0.6, sesAcik);
      delikAc(!bilgi.acikBas);
    } else {
      delikAc(false);
    }
  } else {
    const aktif = delikBtn.classList.contains('aktif');
    portreKap.style.setProperty('--kapak', aktif ? '1' : '0');
    delikBtn.style.setProperty('--kapak', aktif ? '1' : '0');
  }
}));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && aktifZarBitir) {
    e.preventDefault();
    e.stopPropagation();
    aktifZarBitir();
    return;
  }
  if (e.code === 'Space' && !$('gk-kibrit-katman').hidden) {
    e.preventDefault();
    kibritCak();
  } else if (e.code === 'KeyD' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    cepAcKapa();
  } else if (e.key === 'Escape' && $('gk-menu-kutu') && !$('gk-menu-kutu').hidden) {
    menuAcKapa(false);
  } else if (e.key === 'Escape' && $('gk-talimat-kart') && !$('gk-talimat-kart').hidden) {
    talimatAcKapa(false);
  } else if (e.key === 'Escape' && $('gk-album-modal') && !$('gk-album-modal').hidden) {
    albumAcKapa(false);
  } else if (e.key === 'Escape' && $('gk-ocak-oda') && !$('gk-ocak-oda').hidden) {
    ocakOdasiAcKapa(false);
  albumAcKapa(false);
  } else if (e.key === 'Escape' && !$('gk-cep-panel').hidden) {
    cepAcKapa(false);
  }
});

const diyalogIlerlet = () => {
  if (aktifYazici) { aktifYazici(); aktifYazici = null; return; }
  if (retroSiradaki) { retroSiradaki(); }
};
$('gk-diyalog-kutu')?.addEventListener('click', diyalogIlerlet);
$('gk-retro-devam')?.addEventListener('click', (e) => { e.stopPropagation(); diyalogIlerlet(); });
$('gk-ses').addEventListener('click', () => {
  sesAcik = !sesAcik;
  $('gk-ses').setAttribute('aria-pressed', sesAcik ? 'true' : 'false');
  $('gk-ses').textContent = sesAcik ? 'Ses: Açık' : 'Ses: Kapalı';
  if (sesAcik) {
    ortamAyarla(true, sonAtmosfer);
    gerilimAyarla(sonGerilim, true);
    geceDarkAmbientAyarla(geceDagilim?.geceNo || 1, true);
  } else {
    ortamDurdur();
  }
  korkuSeviyesiGuncelle();
});
function sesPaketiBaslat() {
  const btn = $('gk-ses-paket');
  if (btn) {
    btn.textContent = sesPaketiHazirMi() ? 'Atmosfer ✓' : 'Atmosfer %0';
  }
  sesPaketiYukle({
    onIlerleme({ yuzde, hazir, onbellekten }) {
      if (!btn) return;
      if (hazir) {
        btn.textContent = 'Atmosfer ✓';
        btn.title = onbellekten
          ? 'Gerçek CC0 korku & dark-ambient paketi (4.2 MB) yerel önbellekten yüklendi'
          : 'Gerçek CC0 korku & dark-ambient paketi (4.2 MB) indirildi ve önbelleğe alındı';
      } else {
        btn.textContent = `Atmosfer %${yuzde}`;
      }
    },
  }).then((ok) => {
    if (ok && sesAcik) {
      geceDarkAmbientAyarla(geceDagilim?.geceNo || 1, true);
    } else if (!ok && btn) {
      btn.textContent = 'Atmosfer (Tekrar)';
    }
  });
}
$('gk-ses-paket')?.addEventListener('click', () => { sesPaketiBaslat(); });
sesPaketiBaslat();
$('gk-bastan').addEventListener('click', () => baslat(false));
document.addEventListener('keydown', (e) => {
  if (zarKilidi || bekleyenRisk || zamanlayiciDuraklatilmaliMi()) return;
  if ($('gk-sekme-incele')?.hidden) return;
  if (kapiModuAktif) {
    const aktifVakit = sonsuzDurum ? sonsuzDurum.vakit : (Number(oyun?.story?.variablesState?.['vakit']) || 0);
    if (aktifVakit > 0 && !ilkKonusmaYapildiMi(aktifVakit) && !konusmaKesildi.has(aktifVakit)) return;
  }
  if (/^[1-6]$/.test(e.key)) $('gk-secimler').children[Number(e.key) - 1]?.click();
});
window.addEventListener('pagehide', () => {
  nobetKaydet();
  pencereMotor.durdur();
  ocakAtesi.durdur();
  ortamDurdur();
  pixiOrnek?.temizle();
});

async function nobetYukle() {
  let ham = null;
  try { ham = localStorage.getItem(NOBET_DEPO); } catch { kayitUyarisiGoster(); return false; }
  if (!ham) return false;
  let veri;
  try {
    veri = JSON.parse(ham);
    if (!veri || veri.surum !== NOBET_SURUM || !veri.geceDagilim) throw new Error('geçersiz şema');
  } catch {
    // Bozuk kayıt: son koleksiyonuna dokunmadan temiz yeni nöbet başlat.
    nobetTemizle();
    return false;
  }
  try {
    nobetId = veri.nobetId || ('n' + Date.now().toString(36));
    rngAkis = akislariOlustur(Date.now());
    aktifGecmis = veri.gecmisId ? gecmisBul(veri.gecmisId) : null;
    mevcutMetanet = Number.isFinite(veri.metanet) ? Math.max(0, veri.metanet) : (aktifGecmis?.beceriler?.metanet ?? 65);
    geceDagilim = veri.geceDagilim;
    sonBaslik = veri.sonBaslik || '';
    nobetBittiBilgi = veri.nobetBittiBilgi || null;
    bekleyenRisk = veri.bekleyenRisk || null;
    bekleyenZar = veri.bekleyenZar || null;

    islemDefteri.clear();
    for (const [k, v] of (veri.islemDefteri || [])) islemDefteri.set(k, v);
    gorulenBulgular.clear();
    for (const [k, v] of (veri.gorulenBulgular || [])) gorulenBulgular.set(Number(k), v);
    vakitIfadeleri.clear();
    for (const [k, v] of (veri.vakitIfadeleri || [])) vakitIfadeleri.set(Number(k), v);
    seciliIfadeIdler.clear();
    sorulmusEslesmeler.clear();
    for (const x of (veri.sorulmusEslesmeler || [])) sorulmusEslesmeler.add(x);
    sorulmusSohbetler.clear();
  sorulmusHanciGiris.clear();
  ocakKonusulanlar.clear();
    for (const x of (veri.sorulmusSohbetler || [])) sorulmusSohbetler.add(x);
    metanetOlaylari.clear();
    for (const x of (veri.metanetOlaylari || [])) metanetOlaylari.add(x);
    uygulananBaglar.clear();
    for (const x of (veri.uygulananBaglar || [])) uygulananBaglar.add(x);
    hanciSirriBulunan.clear();
    for (const x of (veri.hanciSirriBulunan || [])) hanciSirriBulunan.add(x);
    korkuIzleri.length = 0;
    korkuIzleri.push(...(veri.korkuIzleri || []));
    ilkIncelemeYapildi = Boolean(veri.ilkIncelemeYapildi);
    ocakKriziGecildi = Boolean(veri.ocakKriziGecildi);
    ocakHarlandi = Boolean(veri.ocakHarlandi);
    tekrarKullanildi.clear();
    for (const x of (veri.tekrarKullanildi || [])) tekrarKullanildi.add(x);
    konusmaKesildi.clear();
    for (const x of (veri.konusmaKesildi || [])) konusmaKesildi.add(x);
    kararAcikVakitler.clear();
    for (const x of (veri.kararAcikVakitler || [])) kararAcikVakitler.add(x);
    sorulmusAlamet.clear();
    for (const x of (veri.sorulmusAlamet || [])) sorulmusAlamet.add(x);
    belgeZarAtildi.clear();
    for (const x of (veri.belgeZarAtildi || [])) belgeZarAtildi.add(x);
    cozulmusBelgeler.clear();
    for (const x of (veri.cozulmusBelgeler || [])) cozulmusBelgeler.add(x);
    acilmisBelgeler.clear();
    for (const x of (veri.acilmisBelgeler || [])) acilmisBelgeler.add(x);
    sorulmusCapraz.clear();
    for (const x of (veri.sorulmusCapraz || [])) sorulmusCapraz.add(x);
    cepNotlari.length = 0;
    cepNotlari.push(...(veri.cepNotlari || []));
    for (const k of Object.keys(oyuncuEtiketleri)) delete oyuncuEtiketleri[k];
    Object.assign(oyuncuEtiketleri, veri.oyuncuEtiketleri || {});
    Object.assign(emanetler, veri.emanetler || { tuz: true, ayna: true, yag: true });

    $('gk-uyari-serit').textContent = geceDagilim?.yaniltici?.not || '';
    $('gk-uyari-serit').hidden = !geceDagilim?.yaniltici?.not;
    $('gk-defter').replaceChildren();

    if (veri.mod === 'sonsuz' && veri.sonsuzDurum) {
      sonsuzDurum = { ...veri.sonsuzDurum, bakilan: new Set(veri.sonsuzDurum.bakilan || []) };
      const kar = sonsuzDurum.sonKar || 'selim';
      const meta = KARAKTER_META[kar] || KARAKTER_META.selim;
      $('gk-baslik').textContent = `${sonsuzDurum.vakit}. Vakit · Bitmeyen Tipi — ${ilkKonusmaYapildiMi(sonsuzDurum.vakit) ? meta.ad : 'Kapıdaki Yabancı'}`;
      aktifPortreKarakter = kar;
      ifadeleriOnYukle(kar);
      clearTimeout(ifadeGeriDonTimer);
      ifadeGeriDonTimer = 0;
      $('gk-portre').src = portreYoluBul(kar, 'normal');
      $('gk-portre-kap').classList.toggle('gk-cutout', Boolean(KARAKTER_META[kar]?.ifadeler));
      $('gk-portre-kap').hidden = false;
      $('gk-delik-btn').hidden = false;
      kapidaTaklitVar = Boolean(sonsuzDurum.taklit);
      sekmeModuAyarla(true, true);
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';
      const p = document.createElement('p');
      p.textContent = 'Bitmeyen Tipi kayıttan geri yüklendi.';
      tur.append(p);
      defter.append(tur);
      sadeceSonTuruGoster(defter);
      diegeticHudCiz();
      emanetBarCiz(sonsuzDurum.vakit, true);
      belgeAlaniCiz(sonsuzDurum.vakit, true);
      sohbetAlaniCiz(sonsuzDurum.vakit, true);
      caprazAlaniCiz(sonsuzDurum.vakit, false);
      alametAlaniCiz(sonsuzDurum.vakit, false);
      if ($('gk-grup-incele')) $('gk-grup-incele').hidden = false;
      if ($('gk-grup-sorgu')) $('gk-grup-sorgu').hidden = false;
      sonsuzSecimleriCiz();
      sonsuzKararAlaniKur();
      beklemeKur(sonsuzDurum.vakit, vakitBelgesiAl(sonsuzDurum.vakit));
      if (bekleyenZar?.kayit) {
        const bz = bekleyenZar;
        bekleyenZar = null;
        if (bz.tip === 'risk') {
          riskSonucunuUygula(bz.kayit, bz);
        } else if (!bz.kayit.zar.basarili && bz.kayit.zar.seviye === 'basarisiz') {
          riskTeklifiKontrolEt({
            kayit: bz.kayit,
            vakit: bz.vakit,
            karakter: bz.karakter,
            basariMetni: bz.basariAday || '',
            taklitMi: Boolean(bz.taklitMi),
            yanilticiMi: Boolean(bz.yanilticiMi),
          });
        }
        nobetKaydet();
      } else if (bekleyenRisk) {
        riskKutusunuCiz();
      }
      cepDefterCiz();
      await atmosferYenile('kar');
      return true;
    }

    if (!veri.inkJson) return false;
    oyun = await inkOykusuBaslat(GECE_KAPISI_INK, '../../../');
    oyun.story.state.LoadJson(veri.inkJson);
    const vakit = Number(oyun.story.variablesState['vakit']) || 1;
    const belge = vakitBelgesiAl(vakit);

    if (nobetBittiBilgi) {
      nobetiDevret(nobetBittiBilgi.sebep);
      await atmosferYenile('mesale');
      return true;
    }

    const bitti = !oyun.story.canContinue && oyun.story.currentChoices.length === 0;
    const secimler = oyun.story.currentChoices.map((c) => ({ index: c.index, metin: c.text }));
    const kapiSahnesiMi = Boolean(!bitti && secimler.find((c) => c.metin.includes('Sürgüyü çek')));
    const adim = {
      satirlar: bitti
        ? [`Kayıtlı şafak sonucu yüklendi (${sonBaslik || 'Şafak'}).`]
        : (kapiSahnesiMi
          ? ['Kaldığın kapıdan devam ediyorsun.']
          : ['“Tipi yolu kesti. Odunluğa inip biraz çam getirmem lazım, kapı sende.”', '“Soracağın varsa şimdi sor. Hava daha da bozmadan gidip geleyim.”']),
      etiketler: [
        ...(bitti && sonBaslik ? [`SON:${sonBaslik}`] : []),
        ...(kapiSahnesiMi && belge ? [`PORTRE:${KARAKTER_META[belge.karakter]?.portre || '68'}`] : ['PORTRE:85']),
      ],
      secimler,
      bitti,
    };
    $('gk-baslik').textContent = bitti
      ? `Şafak Söküyor`
      : (kapiSahnesiMi && belge ? `${vakit}. Vakit — ${ilkKonusmaYapildiMi(vakit) ? belge.ad : 'Kapıdaki Yabancı'}` : 'Gece Kapısı · Giriş');
    if (kapiSahnesiMi && belge) {
      kapidaTaklitVar = Boolean(belge.taklitMi);
      $('gk-delik-btn').hidden = false;
      sekmeModuAyarla(true, true);
    }
    sahneCiz(adim);
    if (kapiSahnesiMi && belge) {
      beklemeKur(vakit, belge);
    }

    // Zar dönerken yenilendiyse aynı zar sonucunu ikinci bedel kesmeden tamamla.
    if (bekleyenZar?.kayit) {
      const bz = bekleyenZar;
      bekleyenZar = null;
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';
      tur.append(zarSeridiOlustur(bz.kayit, bz.beceriAd || BECERI_ADLARI[bz.kayit.beceriId] || 'Beceri'));
      const p = document.createElement('p');
      p.textContent = bz.kayit.zar.basarili
        ? 'Önceki zar sonucu kayıttan tamamlandı (ek dikkat kesilmedi).'
        : 'Önceki zar başarısız sonuçlandı (ek dikkat kesilmedi).';
      tur.append(p);
      defter.append(tur);
      sadeceSonTuruGoster(defter);
      if (bz.tip === 'risk') {
        riskSonucunuUygula(bz.kayit, bz);
      } else if (!bz.kayit.zar.basarili && bz.kayit.zar.seviye === 'basarisiz') {
        const sinama = bz.kanal ? ESIK_SINAMALARI[bz.kanal] : null;
        const yaniltici = Boolean(bz.yanilticiEslesiyor || bz.yanilticiMi);
        const basariMetni = sinama
          ? sinamaMetniAl(bz.karakter, bz.kanal, { taklitMi: Boolean(bz.taklitMi), yanilticiMi: yaniltici })
          : (bz.inkSatirlar?.[0] || '');
        riskTeklifiKontrolEt({
          kayit: bz.kayit,
          vakit: bz.vakit,
          karakter: bz.karakter,
          basariMetni,
          basariDefter: sinama ? `${sinama.ad}: ${basariMetni.slice(0, 90)}` : '',
          taklitMi: Boolean(bz.taklitMi),
          yanilticiMi: yaniltici,
        });
      }
      nobetKaydet();
    } else if (bekleyenRisk) {
      riskKutusunuCiz();
    }

    cepDefterCiz();
    await atmosferYenile(bitti ? 'safak' : (kapiSahnesiMi ? 'kar' : 'mesale'));
    return true;
  } catch {
    nobetTemizle();
    return false;
  }
}

function menuAcKapa(ac) {
  const kutu = $('gk-menu-kutu');
  if (!kutu) return;
  const durum = typeof ac === 'boolean' ? ac : kutu.hidden;
  kutu.hidden = !durum;
  $('gk-menu-btn')?.setAttribute('aria-expanded', durum ? 'true' : 'false');
}

function talimatAcKapa(ac) {
  const kart = $('gk-talimat-kart');
  if (!kart) return;
  const durum = typeof ac === 'boolean' ? ac : kart.hidden;
  kart.hidden = !durum;
  if (!durum) {
    try { localStorage.setItem(TALIMAT_DEPO, '1'); } catch {}
  }
  zamanlayicilariSenkronla();
}

function adimIpucuGuncelle(vakit) {
  const el = $('gk-adim-serit');
  if (!el) return;
  if (sonsuzDurum || vakit !== 1 || !kapiModuAktif) {
    el.hidden = true;
    return;
  }
  const konustu = [...sorulmusSohbetler].some((x) => x.startsWith('1:'));
  const sinadi = Boolean(ilkIncelemeYapildi);
  el.hidden = false;
  if (!konustu) {
    el.textContent = 'Adım 1/3 · Önce kapıdakiyle konuş ve kim olduğunu öğren.';
  } else if (!sinadi) {
    el.textContent = 'Adım 2/3 · Şüphelenirsen bir eşik sınaması yap (her sınama 1 Dikkat harcar).';
  } else {
    el.textContent = 'Adım 3/3 · “Yeter, kararımı verdim” diyerek içeri al ya da kapıyı kilitle.';
  }
}

$('gk-menu-btn')?.addEventListener('click', (e) => { e.stopPropagation(); menuAcKapa(); });
$('gk-kurallar-btn')?.addEventListener('click', () => { menuAcKapa(false); talimatAcKapa(true); });
$('gk-talimat-kapat')?.addEventListener('click', () => talimatAcKapa(false));
document.addEventListener('click', (e) => {
  const kap = $('gk-menu-btn')?.parentElement;
  if (kap && !kap.contains(e.target)) menuAcKapa(false);
});
$('gk-album-btn')?.addEventListener('click', () => menuAcKapa(false));
$('gk-bastan')?.addEventListener('click', () => menuAcKapa(false));
$('gk-ses-paket')?.addEventListener('click', () => menuAcKapa(false));

function baslikEkranKapat(yeniOyun = false) {
  const b = $('gk-baslik-ekran');
  if (b) b.hidden = true;
  document.body.classList.add('gk-oyunda');
  if (sesAcik && !sesPaketiHazirMi()) {
    sesPaketiYukle().then(() => { if (sesAcik) geceDarkAmbientAyarla(geceDagilim?.geceNo || 1, true); }).catch(() => {});
  }
  if (yeniOyun) {
    let gordu = false;
    try { gordu = localStorage.getItem(TALIMAT_DEPO) === '1'; } catch {}
    if (!gordu) talimatAcKapa(true);
  }
  zamanlayicilariSenkronla();
}

$('gk-basla-btn')?.addEventListener('click', () => {
  baslat(false);
  baslikEkranKapat(true);
});
$('gk-devam-btn')?.addEventListener('click', () => {
  baslikEkranKapat(false);
});
$('gk-baslik-album-btn')?.addEventListener('click', () => {
  albumAcKapa(true);
});

// V2.3 Sprint 2: Gece Ortası Varlığı (Kör Yıldız Elçisi) cevapları
function elciCevapla(kalabalikDediMi) {
  const vars = oyun?.story?.variablesState;
  const icerideInsan = Number(vars?.['insan_sayisi'] || 0);
  const sonucEl = $('gk-elci-sonuc');
  $('gk-elci-secimler').hidden = true;
  if (kalabalikDediMi) {
    if (icerideInsan > 0) {
      mevcutMetanet = Math.min(95, mevcutMetanet + 3);
      sonucEl.textContent = 'Camın ardında uzun, ıslak bir nefes duraksadı. “Doğru... içeride sıcak kan kokuyor.” Tırnak sesi karanlıkta uzaklaştı (+3 Metanet).';
      cepNotEkle('Gece Ortası Varlığı: İçeride insanlar olduğunu anlayıp geri çekildi (+3 Metanet).');
    } else {
      mevcutMetanet = Math.max(10, mevcutMetanet - 10);
      kapiKirilmaCal(sesAcik);
      sinemaSars($('gk-sol'));
      sonucEl.textContent = '“Yalan söylüyorsun...” Kapıya ağır bir darbe indi, sürgü zangırdadı! “Ocak boş. Sabaha kadar buradayım.” (−10 Metanet).';
      cepNotEkle('Gece Ortası Varlığı: Yalnız olduğunu anladı, kapıyı sarstı (−10 Metanet).');
    }
  } else {
    mevcutMetanet = Math.max(10, mevcutMetanet - 4);
    kozmikIz += 1;
    sonucEl.textContent = 'Camın üstünde ince, yedi köşeli bir kırağı izi belirdi. “İyi... gözlerini açık tut.” Ses rüzgârla eridi (−4 Metanet · +1 Kozmik İz).';
    cepNotEkle('Gece Ortası Varlığı: Cama yedi köşeli kırağı izi bırakıp uzaklaştı (+1 Kozmik İz).');
  }
  diegeticHudCiz();
  sonucEl.hidden = false;
  $('gk-elci-kapat').hidden = false;
}
$('gk-elci-kalabalik')?.addEventListener('click', () => elciCevapla(true));
$('gk-elci-sus')?.addEventListener('click', () => elciCevapla(false));
$('gk-elci-kapat')?.addEventListener('click', () => {
  const m = $('gk-elci-modal');
  if (m) m.hidden = true;
  zamanlayicilariSenkronla();
});

// V4 Paket D: 3. Gece İkiz Kapı Paradoksu kararları
function ikizCevapla(iceridekineGuven) {
  const vars = oyun?.story?.variablesState;
  const h = aktifIkizHedef;
  const sonucEl = $('gk-ikiz-sonuc');
  $('gk-ikiz-secimler').hidden = true;
  if (!vars || !h) {
    $('gk-ikiz-kapat').hidden = false;
    return;
  }
  const iceridekiTaklit = Boolean(vars[`${h.key}_taklit`]);
  if (iceridekineGuven) {
    if (!iceridekiTaklit) {
      mevcutMetanet = Math.min(95, mevcutMetanet + 5);
      sonucEl.textContent = `Sürgüyü bastırdın. Dışarıdaki ikinci ${h.ad} bir an sustu, sonra tek bir kıkırtıyla karanlığa karıştı. İçerideki gerçekti (+5 Metanet).`;
      cepNotEkle(`İkiz Paradoksu: Dışarıdaki taklit ${h.ad} geri çevrildi (+5 Metanet).`);
    } else {
      mevcutMetanet = Math.max(5, mevcutMetanet - 10);
      sinemaSars($('gk-sol'));
      sonucEl.textContent = `Dışarıdaki ${h.ad} kapıya vurup feryat ederek tipide kayboldu. Arkana döndüğünde ocak başındaki ${h.ad} sana bakıp usulca gülümsedi — yanlış olanı içeride tuttun (−10 Metanet).`;
      cepNotEkle(`İkiz Paradoksu: Gerçek ${h.ad} dışarıda bırakıldı, taklit içeride kaldı (−10 Metanet).`);
    }
  } else {
    if (iceridekiTaklit) {
      vars[`${h.key}_taklit`] = false;
      vars['taklitci_sayisi'] = Math.max(0, Number(vars['taklitci_sayisi'] || 0) - 1);
      vars['insan_sayisi'] = Number(vars['insan_sayisi'] || 0) + 1;
      mevcutMetanet = Math.min(95, mevcutMetanet + 6);
      kapiKirilmaCal(sesAcik);
      sonucEl.textContent = `Ocaktaki ${h.ad} direnerek eşikten dışarı atıldı, karanlıkta şekli bozulup eridi! Dışarıdaki donmuş gerçek ${h.ad} titreyerek içeri sığındı (+6 Metanet · Han kurtarıldı!).`;
      cepNotEkle(`İkiz Paradoksu: İçerideki taklit ${h.ad} kovulup gerçek olan içeri alındı (+6 Metanet).`);
    } else {
      vars[`${h.key}_taklit`] = true;
      vars['insan_sayisi'] = Math.max(0, Number(vars['insan_sayisi'] || 0) - 1);
      vars['taklitci_sayisi'] = Number(vars['taklitci_sayisi'] || 0) + 1;
      mevcutMetanet = Math.max(5, mevcutMetanet - 12);
      sinemaSars($('gk-sol'));
      sonucEl.textContent = `İçerideki gerçek ${h.ad} yalvararak karların içine atıldı. İçeri aldığın ikiz ise ocağın başına geçer geçmez ateşi soğuttu (−12 Metanet).`;
      cepNotEkle(`İkiz Paradoksu: Gerçek ${h.ad} kovuldu, taklit içeri alındı (−12 Metanet).`);
    }
  }
  diegeticHudCiz();
  korkuSeviyesiGuncelle();
  ocakIziCiz();
  sonucEl.hidden = false;
  $('gk-ikiz-kapat').hidden = false;
  nobetKaydet();
}
$('gk-ikiz-iceride')?.addEventListener('click', () => ikizCevapla(true));
$('gk-ikiz-degistir')?.addEventListener('click', () => ikizCevapla(false));
$('gk-ikiz-kapat')?.addEventListener('click', () => {
  const m = $('gk-ikiz-modal');
  if (m) m.hidden = true;
  zamanlayicilariSenkronla();
});

// V5: Kapalı Kapı Ritüeli butonları & Fare Kandil Feneri (--gk-mx / --gk-my)
$('gk-aralik-ac-btn')?.addEventListener('click', () => {
  const k = $('gk-kapali-kapi');
  if (!k || k.hidden) return;
  surguSesiCal(0.65, sesAcik);
  kapiBasinciAyarla(true, sesAcik);
  k.classList.add('aciliyor');
  setTimeout(() => { k.hidden = true; k.classList.remove('aciliyor'); }, 420);
});
$('gk-kapali-pencere-btn')?.addEventListener('click', () => {
  const k = $('gk-kapali-kapi');
  if (k) k.hidden = true;
  kapiBasinciAyarla(true, sesAcik);
  const pBtn = document.querySelector('#gk-han-odalar [data-oda="pencere"]');
  if (pBtn) pBtn.click();
});
(() => {
  const sol = $('gk-sol');
  if (!sol) return;
  let bekleyen = false;
  let sx = '28%', sy = '46%';
  sol.addEventListener('pointermove', (e) => {
    if (azHareket()) return;
    const r = sol.getBoundingClientRect();
    if (!r.width || !r.height) return;
    sx = `${Math.max(4, Math.min(96, ((e.clientX - r.left) / r.width) * 100)).toFixed(1)}%`;
    sy = `${Math.max(4, Math.min(96, ((e.clientY - r.top) / r.height) * 100)).toFixed(1)}%`;
    if (bekleyen) return;
    bekleyen = true;
    requestAnimationFrame(() => {
      sol.style.setProperty('--gk-mx', sx);
      sol.style.setProperty('--gk-my', sy);
      bekleyen = false;
    });
  }, { passive: true });
})();

// V2.3 Sprint 2: Dinamik Kandil Paralaksı (rAF-throttled, 0% GPU/fan yükü)
(function paralaksKur() {
  const sol = $('gk-sol');
  if (!sol) return;
  let bekleyen = false;
  let sonX = 0;
  let sonY = 0;
  sol.addEventListener('pointermove', (e) => {
    if (azHareket() || e.pointerType === 'touch') return;
    const r = sol.getBoundingClientRect();
    if (!r.width || !r.height) return;
    sonX = ((e.clientX - r.left) / r.width) * 2 - 1;
    sonY = ((e.clientY - r.top) / r.height) * 2 - 1;
    if (bekleyen) return;
    bekleyen = true;
    requestAnimationFrame(() => {
      bekleyen = false;
      sol.style.setProperty('--gk-px', sonX.toFixed(3));
      sol.style.setProperty('--gk-py', sonY.toFixed(3));
    });
  }, { passive: true });
  sol.addEventListener('pointerleave', () => {
    sol.style.setProperty('--gk-px', '0');
    sol.style.setProperty('--gk-py', '0');
  });
})();

nobetYukle().then((yuklendi) => {
  if (yuklendi) {
    const dBtn = $('gk-devam-btn');
    if (dBtn) dBtn.hidden = false;
  } else {
    baslat();
  }
  zamanlayicilariSenkronla();
});
