// Gece Kapısı — P5 12.000 koşuluk denge deneyi ve tüm sınırlı kadro taraması.
// Stratejiler yalnız oyuncunun görebildiği veriyi kullanır; gizli taklitçi bayrağını okumaz.
// Bu simülasyon mekanik dengeyi ölçer; korku, eğlence veya oyuncu memnuniyeti sonucu çıkarmaz.

import assert from 'node:assert/strict';
import { GECE_KOMBINASYONLARI, YANILTICI_ISARETLER, rastgeleGeceSec } from '../assets/tools/gece-kapisi-ink.js';
import {
  GECMISLER,
  KANAL_BECERI,
  akislariOlustur,
  d100At,
  riskliTekrarUygunMu,
  metanetKontrolu,
  ogrenenTaklitciKontrol,
} from '../assets/tools/gece-kapisi-motor.js';
import { KADRO_P3, canliTanikliklariAl } from '../assets/tools/gece-kapisi-kadro.js';

// 1. Tüm sınırlı 1. gece kadro/kimlik/yanıltıcı kombinasyonlarını tara (6 × 3 × 2 × 2 × 2 = 144)
let kadroKombinasyonSayisi = 0;
for (let gi = 0; gi < GECE_KOMBINASYONLARI.length; gi++) {
  for (let yi = 0; yi < YANILTICI_ISARETLER.length; yi++) {
    for (const k2 of ['zubeyde', 'dervis']) {
      for (const k3 of ['bekir', 'kenan']) {
        for (const k4 of ['yusuf', 'leyla']) {
          const dag = rastgeleGeceSec(gi, false, yi, { kapi2: k2, kapi3: k3, kapi4: k4 });
          for (const v of [1, 2, 3, 4]) {
            const kar = dag.vakitKarakter[v];
            const meta = KADRO_P3[kar];
            const saglam = meta.kanitYollari.filter((y) => y !== dag.yaniltici.id);
            assert.ok(saglam.length >= 2, `Yetersiz kanıt yolu: ${kar} / ${dag.yaniltici.id}`);
          }
          kadroKombinasyonSayisi += 1;
        }
      }
    }
  }
}
assert.equal(kadroKombinasyonSayisi, 144);

// 2. Sabit uzunlukta (10 vakit) Bitmeyen Tipi örneklemesi (öğrenen taklitçi dahil)
function sonsuzOrnekle(tohum = 9001, uzunluk = 10) {
  const akis = akislariOlustur(tohum);
  const sonIlk = [];
  let uyarlamaSayisi = 0;
  let tetiklenenVakit = null;
  for (let v = 1; v <= uzunluk; v++) {
    const uy = ogrenenTaklitciKontrol({ sonIlkIncelemeler: sonIlk, uyarlamaSayisi });
    if (uy) {
      uyarlamaSayisi += 1;
      tetiklenenVakit = v;
    }
    sonIlk.push('goz');
  }
  assert.equal(uyarlamaSayisi, 1, 'Bitmeyen Tipi 10 vakitte en fazla 1 uyarlama yapmalı');
  assert.equal(tetiklenenVakit, 5, '4 kez aynı ilk incelemeden sonra 5. vakitte uyarlama kilitlemeli');
}
sonsuzOrnekle();

// 3. 1.000 nöbet × 3 geçmiş × 4 strateji = 12.000 koşu
const NOBET_ADET = 1000;
const STRATEJILER = ['rastgele', 'tek_kanal', 'karsilastirma', 'riskli_tekrar'];

// Aynı 1.000 başlangıç dizisini üret (her geçmiş × strateji aynı nöbetlerle karşılaşır)
const baslangicDizileri = [];
const kurulumRng = akislariOlustur(20261214).ziyaretci;
for (let i = 0; i < NOBET_ADET; i++) {
  const gi = Math.floor(kurulumRng() * GECE_KOMBINASYONLARI.length);
  const yi = Math.floor(kurulumRng() * YANILTICI_ISARETLER.length);
  const k2 = kurulumRng() < 0.5 ? 'zubeyde' : 'dervis';
  const k3 = kurulumRng() < 0.5 ? 'bekir' : 'kenan';
  const k4 = kurulumRng() < 0.5 ? 'yusuf' : 'leyla';
  baslangicDizileri.push({
    tohum: 100000 + i * 37,
    dag: rastgeleGeceSec(gi, false, yi, { kapi2: k2, kapi3: k3, kapi4: k4 }),
  });
}

function gozlemSonucuUret({ kanal, yanilticiId, taklitMi, zarBasarili }) {
  if (!zarBasarili) return 'belirsiz';
  if (kanal === yanilticiId) return 'belirsiz';
  return taklitMi ? 'taklit_ipucu' : 'insan_ipucu';
}

function nobetSimuleEt(gecmis, strateji, { tohum, dag }) {
  const akis = akislariOlustur(tohum);
  let metanet = gecmis.beceriler.metanet;
  const metanetOlaylari = new Set();
  const icerideCanli = [];
  let harcananDikkat = 0;
  let tekrarSecimi = 0;
  let metanetKaybi = 0;
  let tp = 0; // Taklitçiyi doğru reddetme
  let tn = 0; // İnsanı doğru içeri alma
  let fp = 0; // Taklitçiyi yanlışlıkla içeri alma (taklitçi kabulü)
  let fn = 0; // Masumu yanlışlıkla reddetme (masum reddi)
  let insanIceride = 0;
  let taklitIceride = 0;
  let bekirGercekIceride = false;

  // Geçmişin en güçlü iki kanalı (oyuncunun bildiği veri)
  const tumKanallar = ['el', 'goz', 'nefes', 'golge', 'belge'];
  const siraliKanallar = [...tumKanallar].sort(
    (a, b) => (gecmis.beceriler[KANAL_BECERI[b]] || 0) - (gecmis.beceriler[KANAL_BECERI[a]] || 0)
  );

  for (const vakit of [1, 2, 3, 4]) {
    const kar = dag.vakitKarakter[vakit];
    const meta = KADRO_P3[kar];
    const taklitMi = Boolean(dag[meta.key]);
    let dikkat = 2;
    let tekrarKullanildi = false;
    let konusmaKesildi = false;
    const gozlemler = [];

    const incele = (kanal, maliyet = 1, bonus = 0) => {
      if (maliyet > 0 && dikkat < maliyet) return null;
      dikkat -= maliyet;
      harcananDikkat += maliyet;
      const beceriId = KANAL_BECERI[kanal];
      const zar = d100At({ beceri: gecmis.beceriler[beceriId], zorluk: 'normal', bonus, rng: akis.zar });
      const bulgu = gozlemSonucuUret({ kanal, yanilticiId: dag.yaniltici.id, taklitMi, zarBasarili: zar.basarili });
      if (bulgu !== 'belirsiz') gozlemler.push(bulgu);

      if (zar.basarili && kanal === 'golge' && taklitMi && dag.yaniltici.id !== 'golge') {
        const m = metanetKontrolu({
          olayId: `${tohum}:${vakit}:ayri_golge`,
          tetikId: 'ayri_golge',
          mevcutMetanet: metanet,
          islenmisOlaylar: metanetOlaylari,
          rng: akis.zar,
        });
        if (m.tetiklendi) {
          metanet = m.yeniMetanet;
          metanetKaybi += m.kayip;
        }
      }

      if (strateji === 'riskli_tekrar' && !zar.basarili) {
        const uy = riskliTekrarUygunMu({
          kayit: { eylem: kanal, beceriId, deneme: 1, zar },
          tekrarKullanildi,
          konusmaKesildi,
        });
        if (uy) {
          tekrarKullanildi = true;
          tekrarSecimi += 1;
          const zar2 = d100At({ beceri: gecmis.beceriler[beceriId], zorluk: 'normal', rng: akis.zar });
          const bulgu2 = gozlemSonucuUret({ kanal, yanilticiId: dag.yaniltici.id, taklitMi, zarBasarili: zar2.basarili });
          if (bulgu2 !== 'belirsiz') gozlemler.push(bulgu2);
          else if (uy.bedelTipi === 'sustur') konusmaKesildi = true;
        }
      }
      return bulgu;
    };

    if (strateji === 'tek_kanal') {
      incele('goz', 1);
    } else if (strateji === 'karsilastirma' || strateji === 'riskli_tekrar') {
      // Yanıltıcı işaretten kaçınarak en güçlü iki farklı kanalı seç
      const guvenli = siraliKanallar.filter((k) => k !== dag.yaniltici.id);
      incele(guvenli[0], 1);
      if (gozlemler.length === 0 || guvenli.length > 1) {
        incele(guvenli[1], 1);
      }
      // Canlı tanık veya elde bulgu varsa ücretsiz İkna eşleştirmesi
      if (gozlemler.length === 0 && !konusmaKesildi) {
        const taniklar = canliTanikliklariAl({ vakit, hedefKarakter: kar, icerideCanliKarakterler: icerideCanli });
        const bonus = taniklar.length > 0 ? 1 : 0;
        if (taniklar.length > 0 || gecmis.beceriler.ikna >= 55) {
          incele('capraz', 0, bonus);
        }
      }
    }

    // Karar (yalnız gözlemlere bakarak)
    let iceriAl;
    if (strateji === 'rastgele') {
      iceriAl = akis.zar() < 0.5;
    } else if (gozlemler.includes('taklit_ipucu')) {
      iceriAl = false;
    } else if (gozlemler.includes('insan_ipucu')) {
      iceriAl = true;
    } else {
      // Belirsizse yarı yarıya tahmin
      iceriAl = akis.zar() < 0.5;
    }

    if (taklitMi && !iceriAl) tp += 1;
    else if (!taklitMi && iceriAl) tn += 1;
    else if (taklitMi && iceriAl) fp += 1;
    else if (!taklitMi && !iceriAl) fn += 1;

    if (iceriAl) {
      if (taklitMi) taklitIceride += 1;
      else {
        insanIceride += 1;
        icerideCanli.push(kar);
        if (meta.key === 'bekir') bekirGercekIceride = true;
      }
    }
  }

  let son;
  if (metanet <= 0) son = 'Nöbeti devret';
  else if (taklitIceride === 0 && insanIceride >= 1) son = 'Şafak Tanığı';
  else if (taklitIceride === 0 && insanIceride === 0) son = 'Boş Ocak';
  else if (taklitIceride === 1 && bekirGercekIceride) son = 'Kanlı Eşik';
  else son = 'İçerideki Ses';

  return { tp, tn, fp, fn, harcananDikkat, tekrarSecimi, metanetKaybi, son };
}

const sonuclar = [];
const erisilenSonlar = new Set();

for (const strateji of STRATEJILER) {
  for (const gecmis of GECMISLER) {
    let tp = 0, tn = 0, fp = 0, fn = 0, dikkatTop = 0, tekrarTop = 0, metKayipTop = 0;
    for (const d of baslangicDizileri) {
      const r = nobetSimuleEt(gecmis, strateji, d);
      tp += r.tp; tn += r.tn; fp += r.fp; fn += r.fn;
      dikkatTop += r.harcananDikkat;
      tekrarTop += r.tekrarSecimi;
      metKayipTop += r.metanetKaybi;
      erisilenSonlar.add(r.son);
    }
    const tpr = tp / (tp + fp); // Taklitçiyi doğru reddetme
    const tnr = tn / (tn + fn); // İnsanı doğru alma
    const dengeli = ((tpr + tnr) / 2) * 100;
    const masumReddi = (fn / (tn + fn)) * 100;
    const taklitKabul = (fp / (tp + fp)) * 100;
    sonuclar.push({
      strateji,
      gecmis: gecmis.id,
      dengeli,
      tpr: tpr * 100,
      tnr: tnr * 100,
      masumReddi,
      taklitKabul,
      ortDikkat: dikkatTop / NOBET_ADET,
      ortTekrar: tekrarTop / NOBET_ADET,
      ortMetanetKayip: metKayipTop / NOBET_ADET,
    });
  }
}

console.log('=== GECE KAPISI P5 DENGE SIMULASYONU (12.000 KOSU) ===');
console.log('Strateji        | Gecmis   | Dengeli% | TPR%  | TNR%  | MasumRed% | TaklitKab% | OrtDik | OrtTek | OrtMetKay');
for (const s of sonuclar) {
  console.log(
    `${s.strateji.padEnd(15)} | ${s.gecmis.padEnd(8)} | ${s.dengeli.toFixed(1).padStart(7)}% | ${s.tpr.toFixed(1).padStart(4)}% | ${s.tnr.toFixed(1).padStart(4)}% | ${s.masumReddi.toFixed(1).padStart(8)}% | ${s.taklitKabul.toFixed(1).padStart(9)}% | ${s.ortDikkat.toFixed(2).padStart(6)} | ${s.ortTekrar.toFixed(2).padStart(6)} | ${s.ortMetanetKayip.toFixed(2).padStart(9)}`
  );
}
console.log('Erisilen sonlar:', [...erisilenSonlar].join(', '));

// Kabul kontrolleri
for (const gecmis of GECMISLER) {
  const rast = sonuclar.find((s) => s.strateji === 'rastgele' && s.gecmis === gecmis.id);
  const kars = sonuclar.find((s) => s.strateji === 'karsilastirma' && s.gecmis === gecmis.id);
  const risk = sonuclar.find((s) => s.strateji === 'riskli_tekrar' && s.gecmis === gecmis.id);
  assert.ok(kars.dengeli > rast.dengeli + 20, `${gecmis.id}: karşılaştırma stratejisi rastgeleden belirgin iyi olmalı`);
  assert.ok(risk.dengeli > rast.dengeli + 20, `${gecmis.id}: riskli tekrar stratejisi rastgeleden belirgin iyi olmalı`);
}

for (const strateji of ['karsilastirma', 'riskli_tekrar']) {
  const grup = sonuclar.filter((s) => s.strateji === strateji);
  const maxD = Math.max(...grup.map((g) => g.dengeli));
  const minD = Math.min(...grup.map((g) => g.dengeli));
  const fark = maxD - minD;
  console.log(`Gecmisler arasi fark (${strateji}): ${fark.toFixed(2)} yuzde puani (esik <= 10.0)`);
  assert.ok(fark <= 10, `${strateji} stratejisinde geçmişler arası fark 10 puanı aştı: ${fark.toFixed(2)}`);
}

for (const beklenenSon of ['Şafak Tanığı', 'Boş Ocak', 'Kanlı Eşik', 'İçerideki Ses']) {
  assert.ok(erisilenSonlar.has(beklenenSon), `Erişilemeyen 1. gece sonu: ${beklenenSon}`);
}

console.log('test-gece-kapisi-denge: OK (144 kadro kombinasyonu, 10 vakit Bitmeyen Tipi, 12.000 koşu, geçmiş farkı <= 10 puan)');
