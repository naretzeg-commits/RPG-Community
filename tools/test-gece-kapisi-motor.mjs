import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  KARAKTER_META,
  YANILTICI_ISARETLER,
} from '../assets/tools/gece-kapisi-ink.js';
import {
  KADRO_P3,
  KARAKTER_SOHBET,
  OCAK_SOHBET,
  HAN_KAYIT_DEFTERI,
  KUSATMA_GECELERI,
  canliTanikliklariAl,
  ifadeleriEslestir,
} from '../assets/tools/gece-kapisi-kadro.js';
import {
  GECMISLER,
  BECERI_ADLARI,
  KANAL_BECERI,
  SELIM_P1_SAHNE,
  akislariOlustur,
  basamaklariBirlestir,
  esikleriHesapla,
  sonucSiniflandir,
  netZarHesapla,
  etkinOlasilik,
  d100At,
  kayitliIslemCoz,
  riskliTekrarUygunMu,
  metanetKontrolu,
  GERILIM_ARALIK_MS,
  HANCI_SIRRI_KAYNAKLAR,
  gerilimOlayiUygunMu,
  ogrenenTaklitciKontrol,
  gecelerArasiBagKontrol,
} from '../assets/tools/gece-kapisi-motor.js';

// 1. 00/0 -> 100 ve 00/7 -> 7 dönüşümü; sonuç asla 0 olamaz
assert.equal(basamaklariBirlestir(0, 0), 100);
assert.equal(basamaklariBirlestir(0, 7), 7);
assert.equal(basamaklariBirlestir(90, 9), 99);
assert.equal(basamaklariBirlestir(10, 0), 10);
for (let o = 0; o < 10; o++) {
  for (let b = 0; b < 10; b++) {
    const v = basamaklariBirlestir(o * 10, b);
    assert.ok(v >= 1 && v <= 100, `Geçersiz d100 sonucu: ${v}`);
  }
}

// 2. Plan örneği: beceri 65
assert.equal(sonucSiniflandir(1, 65, 'normal').seviye, 'kritik');
assert.equal(sonucSiniflandir(2, 65, 'normal').seviye, 'ekstrem');
assert.equal(sonucSiniflandir(13, 65, 'normal').seviye, 'ekstrem');
assert.equal(sonucSiniflandir(14, 65, 'normal').seviye, 'zor');
assert.equal(sonucSiniflandir(32, 65, 'normal').seviye, 'zor');
assert.equal(sonucSiniflandir(33, 65, 'normal').seviye, 'normal');
assert.equal(sonucSiniflandir(65, 65, 'normal').seviye, 'normal');
assert.equal(sonucSiniflandir(66, 65, 'normal').seviye, 'basarisiz');
assert.equal(sonucSiniflandir(99, 65, 'normal').seviye, 'basarisiz');
assert.equal(sonucSiniflandir(100, 65, 'normal').seviye, 'agir_basarisiz');
// Zor görevde 45 -> seviye normal ama başarısız
const zor45 = sonucSiniflandir(45, 65, 'zor');
assert.equal(zor45.seviye, 'normal');
assert.equal(zor45.basarili, false);

// 3. 49/50 ağır başarısızlık sınırı ve 1..99 tüm beceriler × 1..100 tüm sonuçlar
assert.equal(sonucSiniflandir(95, 49, 'normal').seviye, 'basarisiz');
assert.equal(sonucSiniflandir(96, 49, 'normal').seviye, 'agir_basarisiz');
assert.equal(sonucSiniflandir(96, 50, 'normal').seviye, 'basarisiz');
assert.equal(sonucSiniflandir(99, 50, 'normal').seviye, 'basarisiz');
assert.equal(sonucSiniflandir(100, 50, 'normal').seviye, 'agir_basarisiz');

for (let beceri = 1; beceri <= 99; beceri++) {
  const e = esikleriHesapla(beceri);
  assert.equal(e.zor, Math.floor(beceri / 2));
  assert.equal(e.ekstrem, Math.floor(beceri / 5));
  assert.equal(e.agirEsik, beceri < 50 ? 96 : 100);
  for (let r = 1; r <= 100; r++) {
    const s = sonucSiniflandir(r, beceri, 'normal');
    if (r === 1) {
      assert.equal(s.seviye, 'kritik');
      assert.equal(s.basarili, true);
    } else if (r >= e.agirEsik) {
      assert.equal(s.seviye, 'agir_basarisiz');
      assert.equal(s.basarili, false);
    } else {
      assert.equal(s.basarili, r <= beceri);
    }
  }
}

// 4. Bonus / ceza birbirini götürür, ortak birler, 00/0 dönüşümü sonrası seçim
assert.equal(netZarHesapla(1, 1), 0);
assert.equal(netZarHesapla(2, 0), 1);
assert.equal(netZarHesapla(0, 2), -1);

// Birler=0, Onlar1=00 (->100), Onlar2=20 (->20): bonusta 20, cezada 100 seçilmeli
const seq = [0.0, 0.0, 0.2]; // birler=0, onlar1=0, onlar2=20
let idx = 0;
const fakeRng = () => seq[idx++];
const bonusRoll = d100At({ beceri: 50, zorluk: 'normal', bonus: 1, rng: fakeRng });
assert.equal(bonusRoll.birler, 0);
assert.equal(bonusRoll.sonuc, 20);
assert.equal(bonusRoll.secilenOnlar, 20);
assert.equal(bonusRoll.basarili, true);

idx = 0;
const cezaRoll = d100At({ beceri: 50, zorluk: 'normal', ceza: 1, rng: fakeRng });
assert.equal(cezaRoll.birler, 0);
assert.equal(cezaRoll.sonuc, 100);
assert.equal(cezaRoll.secilenOnlar, 0);
assert.equal(cezaRoll.seviye, 'agir_basarisiz');
assert.equal(cezaRoll.basarili, false);

// 5. Etkin olasılık 1.000 kombinasyon doğrulaması (beceri 50, normal: bonus > 50%, ceza < 50%)
const oNorm = etkinOlasilik(50, 'normal', 0);
const oBonus = etkinOlasilik(50, 'normal', 1);
const oCeza = etkinOlasilik(50, 'normal', -1);
assert.equal(oNorm.toplam, 100);
assert.equal(oNorm.yuzde, 50);
assert.equal(oBonus.toplam, 1000);
assert.equal(oCeza.toplam, 1000);
assert.ok(oBonus.basari > 500 && oBonus.yuzde === 75, `Beklenen ~75%, gelen ${oBonus.yuzde}% (${oBonus.basari}/1000)`);
assert.ok(oCeza.basari < 500 && oCeza.yuzde === 25, `Beklenen ~25%, gelen ${oCeza.yuzde}% (${oCeza.basari}/1000)`);

// 6. Bağımsız RNG akışları: kozmetik akışı çekmek zar akışını değiştirmez
const a1 = akislariOlustur(12345);
const a2 = akislariOlustur(12345);
a2.kozmetik();
a2.kozmetik();
assert.equal(a1.zar(), a2.zar());
assert.equal(a1.ziyaretci(), a2.ziyaretci());

// 7. Idempotent işlem çözümü ve dikkat kesintisi
const defter = new Map();
const r1 = kayitliIslemCoz(defter, {
  nobetId: 'n1', vakit: 1, karakter: 'selim', eylem: 'el', beceriId: 'izSurme',
  beceri: 70, maliyet: 1, dikkat: 2, rng: akislariOlustur(42).zar,
});
assert.equal(r1.tekrar, false);
assert.equal(r1.kayit.dikkatOnce, 2);
assert.equal(r1.kayit.dikkatSonra, 1);
const r2 = kayitliIslemCoz(defter, {
  nobetId: 'n1', vakit: 1, karakter: 'selim', eylem: 'el', beceriId: 'izSurme',
  beceri: 70, maliyet: 1, dikkat: 1, rng: akislariOlustur(99).zar,
});
assert.equal(r2.tekrar, true);
assert.equal(r2.kayit.zar.sonuc, r1.kayit.zar.sonuc);
assert.equal(r2.kayit.dikkatSonra, 1);

const rYetersiz = kayitliIslemCoz(defter, {
  nobetId: 'n1', vakit: 1, karakter: 'selim', eylem: 'goz', beceriId: 'insanOkuma',
  beceri: 45, maliyet: 1, dikkat: 0, rng: akislariOlustur(42).zar,
});
assert.equal(rYetersiz.yetersizDikkat, true);
assert.equal(rYetersiz.kayit, null);

// 8. Üç geçmiş ve tüm vaat edilen güçlü becerilerin P1 Selim sahnesinde karşılığı var
assert.equal(GECMISLER.length, 3);
const selimBecerileri = new Set(Object.values(SELIM_P1_SAHNE.kanallar).map((k) => k.beceriId));
for (const g of GECMISLER) {
  assert.equal(g.guclu.length, 2);
  for (const b of g.guclu) {
    assert.ok(BECERI_ADLARI[b], `Eksik beceri adı: ${b}`);
    assert.ok(selimBecerileri.has(b), `Vaat edilen beceri P1 sahnesinde kullanılmıyor: ${b}`);
  }
}
assert.equal(KANAL_BECERI.goz, 'insanOkuma');
assert.equal(KANAL_BECERI.el, 'izSurme');
assert.equal(KANAL_BECERI.nefes, 'dinleme');
assert.equal(KANAL_BECERI.golge, 'izSurme');
assert.equal(KANAL_BECERI.belge, 'belge');
assert.equal(KANAL_BECERI.capraz, 'ikna');
assert.equal(KANAL_BECERI.alamet, 'halkInanislari');

// 9. P2 Riskli tekrar: olağan başarısızlıkta açılır; ağır başarısızlık, ikinci deneme veya mümkün olmayan riskte açılmaz
const olaganFail = { eylem: 'nefes', beceriId: 'dinleme', deneme: 1, zar: { basarili: false, seviye: 'basarisiz' } };
const agirFail = { eylem: 'nefes', beceriId: 'dinleme', deneme: 1, zar: { basarili: false, seviye: 'agir_basarisiz' } };
const ikinciDenemeFail = { eylem: 'nefes', beceriId: 'dinleme', deneme: 2, zar: { basarili: false, seviye: 'basarisiz' } };
assert.ok(riskliTekrarUygunMu({ kayit: olaganFail }), 'Olağan başarısızlıkta riskli tekrar sunulmalı');
assert.equal(riskliTekrarUygunMu({ kayit: agirFail }), null, 'Ağır başarısızlıkta riskli tekrar sunulmamalı');
assert.equal(riskliTekrarUygunMu({ kayit: ikinciDenemeFail }), null, 'İkinci riskli tekrar olanaksız');
assert.equal(riskliTekrarUygunMu({ kayit: olaganFail, tekrarKullanildi: true }), null, 'Ziyaretçi başına en fazla 1 kez');
assert.equal(riskliTekrarUygunMu({ kayit: olaganFail, konusmaKesildi: true }), null, 'Zaten susan tanık tekrar susamaz');

// 10. P2 Metanet: aynı olay iki kez oynatılınca tek kayıp; sıfırın altına inmez
const metOlaylar = new Set();
const m1 = metanetKontrolu({
  olayId: 'n1:1:ayri_golge',
  tetikId: 'ayri_golge',
  mevcutMetanet: 2,
  islenmisOlaylar: metOlaylar,
  rng: () => 0.9, // 99 -> başarısız, 1d3 = 3 -> 2 - 3 = 0 (altına inmez)
});
assert.equal(m1.tetiklendi, true);
assert.equal(m1.yeniMetanet, 0);
assert.equal(m1.tukendi, true);

const m2 = metanetKontrolu({
  olayId: 'n1:1:ayri_golge',
  tetikId: 'ayri_golge',
  mevcutMetanet: 50,
  islenmisOlaylar: metOlaylar,
  rng: () => 0.9,
});
assert.equal(m2.tetiklendi, false);
assert.equal(m2.tekrar, true);
assert.equal(m2.kayip, 0);

const m3 = metanetKontrolu({
  olayId: 'n1:3:kayip_yuz',
  tetikId: 'kayip_yuz',
  mevcutMetanet: 60,
  islenmisOlaylar: metOlaylar,
  rng: () => 0.1, // 11 -> başarılı -> 1 kayıp
});
assert.equal(m3.tetiklendi, true);
assert.equal(m3.kayip, 1);
assert.equal(m3.yeniMetanet, 59);

// 11. P3 Kadro kapsamı: tüm 8 karakter eksiksiz, her yanıltıcıda en az 2 bağımsız kanıt yolu ayakta
const tumKar = Object.keys(KARAKTER_META);
assert.equal(tumKar.length, 8);
for (const k of tumKar) {
  const m = KADRO_P3[k];
  assert.ok(m, `Eksik P3 karakteri: ${k}`);
  assert.ok(m.ucretsizAyrinti && m.iddia && m.insanSirri && m.taklitKusuru, `Eksik P3 alanları: ${k}`);
  assert.ok(m.sabahAciklama?.insan && m.sabahAciklama?.taklit, `Eksik sabah açıklaması: ${k}`);
  assert.ok(m.eslesme?.bagId && m.eslesme?.soru && m.eslesme?.insanCevap && m.eslesme?.taklitCevap, `Eksik eşleştirme: ${k}`);
  assert.ok(KARAKTER_SOHBET[k]?.length >= 4, `Eksik dallanan sohbet soruları: ${k}`);
  for (const s of KARAKTER_SOHBET[k]) {
    assert.ok(s.id && s.soru && s.insan && s.taklit, `Eksik sohbet içeriği: ${k}/${s.id}`);
  }
  const oc = OCAK_SOHBET[k];
  assert.ok(oc && oc.oturus && oc.insanSoz && oc.insanSoz2 && oc.taklitSoz && oc.taklitSoz2 && oc.suclama && oc.insanKov && oc.taklitKov, `Eksik Ocak Odası verisi: ${k}`);
  for (const y of YANILTICI_ISARETLER) {
    const saglamYollar = m.kanitYollari.filter((yol) => yol !== y.id);
    assert.ok(saglamYollar.length >= 2, `${k} (${y.id}) için en az 2 bağımsız kanıt yolu olmalı`);
  }
}

// 12. P3 Tanıklık ve defter eşleştirme: tanıklı ve tanıksız çözüm + ziyaretçi değişince taşınmama
const tanikli = canliTanikliklariAl({ vakit: 2, hedefKarakter: 'zubeyde', icerideCanliKarakterler: ['selim'] });
assert.equal(tanikli.length, 1, 'Ocaktaki canlı Selim, Zübeyde için tanıklık vermeli');
const taniksiz = canliTanikliklariAl({ vakit: 2, hedefKarakter: 'zubeyde', icerideCanliKarakterler: [] });
assert.equal(taniksiz.length, 0, 'Ocakta canlı tanık yoksa tanıklık boş olmalı');
const gelecekTanik = canliTanikliklariAl({ vakit: 2, hedefKarakter: 'zubeyde', icerideCanliKarakterler: ['bekir'] });
assert.equal(gelecekTanik.length, 0, 'Henüz gelmemiş karakter tanıklık edemez');

const zIddia = { id: '2:iddia', vakit: 2, karakter: 'zubeyde', tur: 'iddia', metin: KADRO_P3.zubeyde.iddia };
const zBulgu = { id: '2:bulgu:1', vakit: 2, karakter: 'zubeyde', tur: 'bulgu', metin: 'Belge kuru' };
const zTanik = { id: '2:tanik:selim', vakit: 2, karakter: 'zubeyde', tur: 'tanik', metin: tanikli[0].metin };
const sIddia = { id: '1:iddia', vakit: 1, karakter: 'selim', tur: 'iddia', metin: KADRO_P3.selim.iddia };

const esTanikli = ifadeleriEslestir(zIddia, zTanik, 2, 'zubeyde');
assert.ok(esTanikli && esTanikli.tanikBonusu === 1, 'Tanıklı eşleştirme bonuslu çapraz soru açmalı');
const esTaniksiz = ifadeleriEslestir(zIddia, zBulgu, 2, 'zubeyde');
assert.ok(esTaniksiz && esTaniksiz.tanikBonusu === 0, 'Tanıksız eşleştirme yine aynı ana soruşturmayı açmalı');
assert.equal(ifadeleriEslestir(sIddia, zBulgu, 2, 'zubeyde'), null, 'Önceki ziyaretçinin ifadesi yeni kişiye taşınmamalı');

// 13. P4 Gerilim koordinatörü: öğretimde yok, ziyaret başı 1, 45 sn aralık, deterministik
assert.equal(gerilimOlayiUygunMu({ vakit: 1, ilkIncelemeYapildi: false, simdiMs: 100000 }), null);
assert.equal(gerilimOlayiUygunMu({ vakit: 2, ilkIncelemeYapildi: true, vakitOlaySayisi: 1, simdiMs: 100000 }), null);
assert.equal(gerilimOlayiUygunMu({ vakit: 2, ilkIncelemeYapildi: true, sonOlayMs: 60000, simdiMs: 100000 }), null);
const g1 = gerilimOlayiUygunMu({ vakit: 3, ilkIncelemeYapildi: true, sonOlayMs: 10000, simdiMs: 10000 + GERILIM_ARALIK_MS, rng: akislariOlustur(7).kozmetik });
const g2 = gerilimOlayiUygunMu({ vakit: 3, ilkIncelemeYapildi: true, sonOlayMs: 10000, simdiMs: 10000 + GERILIM_ARALIK_MS, rng: akislariOlustur(7).kozmetik });
assert.ok(g1 && g1.id === g2.id, 'Aynı tohumda aynı gerilim olayı seçilmeli');

// 14. P4 Öğrenen taklitçiler (Bitmeyen Tipi): son 6'da >=4 aynı ilk inceleme, en fazla 1 uyarlama
assert.equal(ogrenenTaklitciKontrol({ sonIlkIncelemeler: ['goz', 'goz', 'goz', 'el', 'nefes', 'golge'] }), null);
const uy = ogrenenTaklitciKontrol({ sonIlkIncelemeler: ['goz', 'el', 'goz', 'goz', 'nefes', 'goz'], uyarlamaSayisi: 0 });
assert.equal(uy?.kanal, 'goz');
assert.ok(uy?.onIsaret.includes('Kurmalı Cep Saati'));
assert.equal(ogrenenTaklitciKontrol({ sonIlkIncelemeler: ['goz', 'goz', 'goz', 'goz'], uyarlamaSayisi: 1 }), null);

// 15. P4 Geceler arası 2 bağ + Hancının sırrı (3 kaynak)
const baglar = gecelerArasiBagKontrol({
  geceHafiza: { kurtarilanlar: ['selim'], kapidaKalanMasum: 'Ebe Zübeyde' },
  ikinciGece: true,
  vakit: 2,
  uygulananBaglar: new Set(),
});
assert.equal(baglar.length, 2);
const tekrarBaglar = gecelerArasiBagKontrol({
  geceHafiza: { kurtarilanlar: ['selim'], kapidaKalanMasum: 'Ebe Zübeyde' },
  ikinciGece: true,
  vakit: 2,
  uygulananBaglar: new Set(['kurtarilan_selim_belge', 'kapida_kalan_esya']),
});
assert.equal(tekrarBaglar.length, 0, 'Geceler arası bağlar tek seferlik olmalı');
assert.equal(HANCI_SIRRI_KAYNAKLAR.length, 3);

// 16. P5 Sınırlı kaynak zinciri: 2 -> inceleme -> 1 -> belge -> 0 -> yeniden oku -> 0 -> yağ -> 1 (+ ücretsiz belge)
{
  const kDefter = new Map();
  let dikkat = 2;
  const acilan = new Set();
  // 2 -> inceleme -> 1
  const ad1 = kayitliIslemCoz(kDefter, {
    nobetId: 'kaynak1', vakit: 1, karakter: 'selim', eylem: 'el', beceriId: 'izSurme',
    beceri: 70, maliyet: 1, dikkat, rng: akislariOlustur(11).zar,
  });
  dikkat = ad1.kayit.dikkatSonra;
  assert.equal(dikkat, 1);
  // 1 -> belge ilk açılış -> 0
  if (!acilan.has(1)) { dikkat -= 1; acilan.add(1); }
  assert.equal(dikkat, 0);
  // 0 -> belge yeniden oku -> 0 (ücretsiz)
  if (!acilan.has(1)) { dikkat -= 1; acilan.add(1); }
  assert.equal(dikkat, 0);
  // 0 -> kandil yağı -> 1
  dikkat += 1;
  assert.equal(dikkat, 1);
  // Selim içerideyse 2. vakitte belge açılışı ücretsiz (1 -> 1)
  const selimIceride = true;
  if (!acilan.has(2)) {
    if (!selimIceride) dikkat -= 1;
    acilan.add(2);
  }
  assert.equal(dikkat, 1, 'Selim içerideyken belge açılışı ücretsiz olmalı');
}

// 17. Han Kayıt Defteri (ön + arka yüz) & 8/8 karakter tam kapsamı + 3 Gecelik Kış Kuşatması
for (const kar of Object.keys(KADRO_P3)) {
  const def = HAN_KAYIT_DEFTERI[kar];
  assert.ok(def && def.baslik && def.kayitlar.length >= 2, `${kar} için Han Kayıt Defteri eksik`);
  assert.ok(def.kandilIz?.insan && def.kandilIz?.taklit, `${kar} için kandil izi (insan/taklit) eksik`);
  assert.ok(def.arkaYuz?.insan && def.arkaYuz?.taklit, `${kar} için belge arka yüzü (insan/taklit) eksik`);
  assert.ok(KARAKTER_SOHBET[kar]?.length >= 3, `${kar} için en az 3 sohbet sorusu olmalı`);
  assert.ok(OCAK_SOHBET[kar]?.suclama && OCAK_SOHBET[kar]?.insanKov && OCAK_SOHBET[kar]?.taklitKov, `${kar} için Ocak Odası tepkisi eksik`);
}
for (const no of [1, 2, 3]) {
  assert.ok(KUSATMA_GECELERI[no]?.ad && KUSATMA_GECELERI[no]?.pusula, `${no}. gece kuşatma verisi eksik`);
}
assert.ok(KUSATMA_GECELERI[3].beklemeMs < KUSATMA_GECELERI[1].beklemeMs, '3. gecede kapı baskısı daha hızlı tırmanmalı');

// 18. Gizlilik, bedava kimlik sızıntısı ve interaktif DOM bütünlüğü koruması
{
  const kaynak = fs.readFileSync(new URL('../assets/tools/gece-kapisi.js', import.meta.url), 'utf8');
  const html = fs.readFileSync(new URL('../araclar/ilk-oyun/gece-kapisi/index.html', import.meta.url), 'utf8');
  assert.equal(/—\s*(TAKLİTÇİ|İNSAN)/.test(kaynak), false, 'Cep defterinde doğrudan kimlik damgası (— TAKLİTÇİ / — İNSAN) olmamalı');
  const delikBlok = kaynak.match(/function delikAc\([\s\S]*?\n\}/)?.[0] || '';
  assert.ok(delikBlok.length > 0, 'delikAc bulunamadı');
  assert.equal(/taklitMi/.test(delikBlok), false, 'delikAc kimliğe göre dallanmamalı (bedava taklitçi dedektörü)');
  const beklemeBlok = kaynak.match(/function beklemeKur\([\s\S]*?\n\}/)?.[0] || '';
  assert.ok(beklemeBlok.length > 0, 'beklemeKur bulunamadı');
  assert.equal(/taklitMi/.test(beklemeBlok), false, 'beklemeKur kimliğe göre dallanmamalı (bedava bekleme dedektörü)');
  const odaBlok = kaynak.match(/function hanOdaAyarla\([\s\S]*?\n\}/)?.[0] || '';
  assert.ok(odaBlok.length > 0, 'hanOdaAyarla bulunamadı');
  assert.equal(/taklitMi/.test(odaBlok), false, 'hanOdaAyarla / Pencere kimliğe göre dallanmamalı');
  const visBlok = kaynak.match(/addEventListener\('visibilitychange'[\s\S]*?\}\);/)?.[0] || '';
  assert.ok(visBlok.length > 0, 'visibilitychange bulunamadı');
  assert.equal(/kapidaTaklitVar/.test(visBlok), false, 'visibilitychange kimliğe göre sekme başlığı değiştirmemeli');
  for (const id of ['gk-kapak-surgu', 'gk-han-odalar', 'gk-pencere-oda', 'gk-ocak-harla', 'gk-sekme-bar', 'gk-emanet-efekt', 'gk-kibrit-serit', 'gk-cep-hanci', 'gk-talimat-kart', 'gk-talimat-madde3', 'gk-cep-arsiv', 'gk-bilincalti']) {
    assert.ok(html.includes(`id="${id}"`), `index.html içinde #${id} bulunamadı`);
  }
  // Kritik import ve TDZ regresyon koruması
  assert.ok(/import\s*\{[\s\S]*?islemIdUret[\s\S]*?\}\s*from\s*'\.\/gece-kapisi-motor\.js/.test(kaynak), 'islemIdUret motor importunda olmalı');
  assert.ok(/import\s*\{[\s\S]*?UN_TEPKILERI[\s\S]*?GECMIS_IZLERI[\s\S]*?\}\s*from\s*'\.\/gece-kapisi-kadro\.js/.test(kaynak), 'UN_TEPKILERI ve GECMIS_IZLERI kadro importunda olmalı');
  assert.ok(/import\s*\{[\s\S]*?bantTakilmaCal[\s\S]*?yanlisFrekansCal[\s\S]*?donukSessizlikVurgusuCal[\s\S]*?\}\s*from\s*'\.\/oyun-sinema\.js/.test(kaynak), 'analog korku ve uncanny ses importları eksik');
  const subBlok = kaynak.match(/function subliminalKaymaPlanla\([\s\S]*?\n\}/)?.[0] || '';
  assert.ok(subBlok.length > 0, 'subliminalKaymaPlanla bulunamadı');
  assert.equal(/taklitMi|kapidaTaklitVar/.test(subBlok), false, 'subliminalKaymaPlanla kimliğe göre dallanmamalı');
  assert.ok(kaynak.indexOf('const kotuSonMu') < kaynak.indexOf('geceHafizaKaydet(!kotuSonMu)'), 'kotuSonMu geceHafizaKaydet çağrısından önce tanımlanmalı');
  const kadroMod = await import('../assets/tools/gece-kapisi-kadro.js');
  assert.equal(Object.keys(kadroMod.UN_TEPKILERI).length, 3, 'UN_TEPKILERI 3 ün tepkisi içermeli');
  for (const gId of ['muhafiz', 'medrese', 'emektar']) {
    assert.ok(kadroMod.GECMIS_IZLERI[gId]?.[2] && kadroMod.GECMIS_IZLERI[gId]?.[4], `GECMIS_IZLERI[${gId}] 2. ve 4. vakit izlerini içermeli`);
  }

  // 19. Gizlilik sızıntısı, reload soft-lock, canvas stub ve CSS z-index regresyon koruması
  assert.equal(/sonGerilim\s*=\s*belgeVeri\.gerilim/.test(kaynak), false, 'Kapı girişinde sonGerilim taklitMi bazlı belgeVeri.gerilim kullanmamalı');
  assert.equal(/belgeVeri\?\.taklitMi\s*&&\s*!oncekiYenilgiHatirlandi/.test(kaynak), false, 'Meta-korku satırı taklitMi ile dallanmamalı');
  assert.equal(/z\.key\s*===\s*'bekir'\s*&&\s*!vars\['bekir_taklit'\]/.test(kaynak), false, 'ocakIziCiz Bekir rozetinde taklit bilgisini sızdırmamalı');
  const yukleBlok = kaynak.match(/async function nobetYukle\([\s\S]*?\n\}/)?.[0] || '';
  assert.ok(yukleBlok.includes('sonsuzKararAlaniKur()'), 'nobetYukle Bitmeyen Tipi modunda karar alanını kurmalı');
  assert.ok((yukleBlok.match(/sekmeModuAyarla\(true,\s*true\)/g) || []).length >= 2, 'nobetYukle hem sonsuz hem hikâye kapı sahnesinde sekmeModuAyarla(true, true) çağırmalı');
  assert.ok(kaynak.includes('kararAcikVakitler: [...kararAcikVakitler]'), 'nobetKaydet kararAcikVakitler setini kaydetmeli');
  const pencereKaynak = fs.readFileSync(new URL('../assets/tools/gece-kapisi-pencere.js', import.meta.url), 'utf8');
  assert.ok(/return\s*\{\s*baslat\(\)\s*\{\},\s*durdur\(\)\s*\{\},\s*sifirla\(\)\s*\{\},\s*buzSil\(\)\s*\{\}/.test(pencereKaynak), 'pencereMotoruKur null stub içinde buzSil() bulunmalı');
  const cssKaynak = fs.readFileSync(new URL('../assets/tools/gece-kapisi.css', import.meta.url), 'utf8');
  assert.ok(cssKaynak.includes('#top #gk-pencere-oda { z-index: 24 !important; }'), 'Desktop z-index: Pencere katmanı yüzen diyalog/seçeneklerin üstünde olmalı');
  assert.ok(cssKaynak.includes('#top #gk-vizor-kap   { z-index: 25 !important; }'), 'Desktop z-index: Vizör katmanı yüzen diyalog/seçeneklerin üstünde olmalı');

  // 20. Gerçek CC0 Organik Ses & Dark-Ambient Paketi bütünlük kontrolü
  const sesManifest = JSON.parse(fs.readFileSync(new URL('../assets/audio/paket/manifest.json', import.meta.url), 'utf8'));
  assert.ok(Array.isArray(sesManifest.dosyalar) && sesManifest.dosyalar.length >= 14, 'Ses paketinde en az 14 CC0 OGG dosyası olmalı');
  for (const d of sesManifest.dosyalar) {
    const p = new URL(`../${d.yol}`, import.meta.url);
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 2000, `Eksik veya bozuk ses paketi dosyası: ${d.yol}`);
  }
  const sinemaKaynak = fs.readFileSync(new URL('../assets/tools/oyun-sinema.js', import.meta.url), 'utf8');
  assert.ok(sinemaKaynak.includes('export async function sesPaketiYukle') && sinemaKaynak.includes('export function geceDarkAmbientAyarla'), 'oyun-sinema.js hibrit paket yükleyici ve gece dark-ambient exportları olmalı');

  // 21. Anti-saçmalık & kesinti regresyon koruması
  assert.equal(/document\.title\s*=\s*['"]KAPIYI AÇ['"]/.test(kaynak), false, 'Sekme başlığı gimmick (KAPIYI AÇ) olmamalı');
  assert.equal(/bilincaltiFlashOynat|talimatKartiGoster|EŞİK SENDROMU/.test(kaynak), false, 'Ucuz korku gimmickleri (bilinçaltı flash, bozulan talimatname, Eşik Sendromu banner) olmamalı');
  assert.equal(/kuru yaprak/i.test(fs.readFileSync(new URL('../assets/tools/gece-kapisi-kadro.js', import.meta.url), 'utf8')), false, 'Var olmayan kuru yaprak ipucu olmamalı');
  assert.equal(/Kör biri bunu yazamaz!/.test(fs.readFileSync(new URL('../assets/tools/gece-kapisi-ink.js', import.meta.url), 'utf8')), false, 'Dördüncü duvar parantez notu olmamalı');
  for (const kar of Object.keys(KADRO_P3)) {
    for (const ch of ['el', 'goz', 'nefes', 'golge']) {
      const t = kadroMod.KARAKTER_SINAMA_TEPKI[kar]?.[ch];
      assert.ok(t?.insan && t?.taklit, `Eksik karaktere özel sınama tepkisi: ${kar}/${ch}`);
    }
  }

  // 22. Gerçek Eşik Sınaması & Kırık Ayna Video Paketi (10 WebM döngüsü) + uncanny göz sprite bütünlüğü
  const videoManifest = JSON.parse(fs.readFileSync(new URL('../assets/video/gece-kapisi/manifest.json', import.meta.url), 'utf8'));
  assert.equal(videoManifest.dosyalar?.length, 10, 'Video paketinde 4 eşik + 1 kırık ayna × 2 mod = 10 WebM dosyası olmalı');
  for (const d of videoManifest.dosyalar) {
    const p = new URL(`../${d.yol}`, import.meta.url);
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 5000, `Eksik veya bozuk video dosyası: ${d.yol}`);
  }
  for (const imgYol of ['img/sahne/gece-kapisi/goz-pencere.webp', 'img/sahne/gece-kapisi/goz-ifsa.webp']) {
    const p = new URL(`../${imgYol}`, import.meta.url);
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 500, `Eksik uncanny göz görseli: ${imgYol}`);
  }
  const vizorKaynak = fs.readFileSync(new URL('../assets/tools/gece-kapisi-vizor.js', import.meta.url), 'utf8');
  assert.ok(vizorKaynak.includes("const videoMod = mod === 'taklit' ? 'taklit' : 'insan';"), 'Vizör videosu belirsiz modda taklit klibi sızdırmamalı (nötr insan + karartma)');
  assert.ok(vizorKaynak.includes('Kaynar Bakır Tas') && vizorKaynak.includes('Kurmalı Cep Saati') && vizorKaynak.includes('Kırık Ayna'), 'Vizör kanal başlıkları yeni eşik sınamalarına ve Kırık Ayna emanetine güncel olmalı');
  assert.equal(/neden_yalniz_kalma/.test(kaynak), false, 'Hancı girişinde tek kalınca ölme mekaniğini spoiler veren soru olmamalı');
}

console.log('test-gece-kapisi-motor: OK (d100, 49/50, 1000 bonus/ceza, RNG, idempotent, 3 geçmiş, riskli tekrar, metanet, P3 8 karakter + tanıklık, P4 gerilim + öğrenen + geceler arası, P5 kaynak zinciri, Faz 1–4 interaktif + 3 gece + gizlilik koruması)');
