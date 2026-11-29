// D&D 5e SRD 5.1 (CC BY 4.0) 1. seviye başlangıç ekipmanı ve büyü seçimi. Karakter oluşturucu kullanır.
// Büyü listeleri sitedeki SRD büyü rehberinden (buyuler.js) gelir.
import { BUYULER } from './buyuler.js';

// zirh: taban ZS; dex: 'tam' ÇEV bonusunun hepsi, sayı ise en çok o kadar, 0 ise hiç
export const ZIRH = {
  deri: { ad: 'Deri zırh (Leather armor)', taban: 11, dex: 'tam' },
  pullu: { ad: 'Pullu zırh (Scale mail)', taban: 14, dex: 2 },
  zincir: { ad: 'Zincir zırh (Chain mail)', taban: 16, dex: 0 },
};
const o = (metin, ek = {}) => ({ metin, ...ek });
const DERI = o(ZIRH.deri.ad, { zirh: 'deri' });
const ZINCIR = o(ZIRH.zincir.ad, { zirh: 'zincir' });
const KALKAN = o('Kalkan (Shield)', { kalkan: true });
const KUTSAL = o('Kutsal sembol (Holy symbol)');
const KASIF = 'Kâşif çantası (Explorer\'s pack)';
const ZINDAN = 'Zindan çantası (Dungeoneer\'s pack)';
const RAHIPC = 'Rahip çantası (Priest\'s pack)';
const ALIM = 'Âlim çantası (Scholar\'s pack)';
const HAFIFARB = 'Hafif arbalet ve 20 ok (Light crossbow)';
const BASIT = 'Herhangi bir basit silah';

// sabit: her zaman alınanlar; secimler: her biri bir grup, seçeneklerden biri alınır (ilki varsayılan)
export const EKIPMAN = {
  barbar: { sabit: [o(KASIF), o('Dört cirit (Javelin)')], secimler: [[o('Büyük balta (Greataxe)'), o('Herhangi bir savaş silahı (yakın dövüş)')], [o('İki el baltası (Handaxe)'), o(BASIT)]] },
  ozan: { sabit: [DERI, o('Hançer (Dagger)')], secimler: [[o('Meç (Rapier)'), o('Uzun kılıç (Longsword)'), o(BASIT)], [o('Diplomat çantası (Diplomat\'s pack)'), o('Eğlendirici çantası (Entertainer\'s pack)')], [o('Lavta (Lute)'), o('Başka bir müzik aleti')]] },
  rahip: { sabit: [o('Gürz (Mace)'), KALKAN, KUTSAL], secimler: [[o(ZIRH.pullu.ad, { zirh: 'pullu' }), DERI], [o(HAFIFARB), o(BASIT)], [o(RAHIPC), o(KASIF)]] },
  druid: { sabit: [DERI, o(KASIF), o('Druid odağı (Druidic focus)')], secimler: [[o('Tahta kalkan (Wooden shield)', { kalkan: true }), o(BASIT)], [o('Palaska (Scimitar)'), o('Herhangi bir basit yakın dövüş silahı')]] },
  savasci: { sabit: [], secimler: [[ZINCIR, o('Deri zırh (Leather armor), uzun yay (Longbow) ve 20 ok', { zirh: 'deri' })], [o('Bir savaş silahı ve kalkan', { kalkan: true }), o('İki savaş silahı')], [o(HAFIFARB), o('İki el baltası (Handaxe)')], [o(ZINDAN), o(KASIF)]] },
  kesis: { sabit: [o('10 dart')], secimler: [[o('Kısa kılıç (Shortsword)'), o(BASIT)], [o(ZINDAN), o(KASIF)]] },
  sovalye: { sabit: [ZINCIR, KUTSAL], secimler: [[o('Bir savaş silahı ve kalkan', { kalkan: true }), o('İki savaş silahı')], [o('Beş cirit (Javelin)'), o('Herhangi bir basit yakın dövüş silahı')], [o(RAHIPC), o(KASIF)]] },
  korucu: { sabit: [o('Uzun yay ve 20 oklu sadak (Longbow)')], secimler: [[o(ZIRH.pullu.ad, { zirh: 'pullu' }), DERI], [o('İki kısa kılıç (Shortsword)'), o('İki basit yakın dövüş silahı')], [o(ZINDAN), o(KASIF)]] },
  duzenbaz: { sabit: [DERI, o('İki hançer (Dagger)'), o('Hırsız aletleri (Thieves\' tools)')], secimler: [[o('Meç (Rapier)'), o('Kısa kılıç (Shortsword)')], [o('Kısa yay ve 20 oklu sadak (Shortbow)'), o('Kısa kılıç (Shortsword)')], [o('Hırsız çantası (Burglar\'s pack)'), o(ZINDAN), o(KASIF)]] },
  efsuncu: { sabit: [o('İki hançer (Dagger)')], secimler: [[o(HAFIFARB), o(BASIT)], [o('Büyü malzeme kesesi (Component pouch)'), o('Arkana odağı (Arcane focus)')], [o(ZINDAN), o(KASIF)]] },
  antlasmaci: { sabit: [DERI, o(BASIT), o('İki hançer (Dagger)')], secimler: [[o(HAFIFARB), o(BASIT)], [o('Büyü malzeme kesesi (Component pouch)'), o('Arkana odağı (Arcane focus)')], [o(ALIM), o(ZINDAN)]] },
  buyucu: { sabit: [o('Büyü kitabı (Spellbook)')], secimler: [[o('Değnek (Quarterstaff)'), o('Hançer (Dagger)')], [o('Büyü malzeme kesesi (Component pouch)'), o('Arkana odağı (Arcane focus)')], [o(ALIM), o(KASIF)]] },
};

// secim: her grup için seçilen sıra numarası (eksikse 0). zirhsiz: sınıfın zırhsız savunma yeteneği ya da null.
export function ekipmanHesapla(sinifId, secim, cevMod, zirhsizMod) {
  const e = EKIPMAN[sinifId];
  const secilen = e.secimler.map((grup, i) => grup[Number.isInteger(secim?.[i]) && grup[secim[i]] ? secim[i] : 0]);
  const hepsi = [...e.sabit, ...secilen];
  const zirh = hepsi.find((x) => x.zirh);
  const kalkan = hepsi.some((x) => x.kalkan);
  let zs;
  if (zirh) {
    const z = ZIRH[zirh.zirh];
    zs = z.taban + (z.dex === 'tam' ? cevMod : z.dex === 0 ? 0 : Math.min(cevMod, z.dex));
  } else zs = 10 + cevMod + (zirhsizMod ?? 0);
  if (kalkan) zs += 2;
  return { liste: hepsi.map((x) => x.metin), zs, zirh: zirh ? ZIRH[zirh.zirh].ad : null, kalkan };
}

// Büyü listeleri: karakter sınıf kimliği -> büyü rehberindeki sınıf etiketi
const ETIKET = { ozan: 'Ozan', rahip: 'Rahip', druid: 'Druid', efsuncu: 'Sihirbaz', antlasmaci: 'Büyübağlı', buyucu: 'Büyücü' };
// buyu: sınıfın büyü bilgisi (hile ve seviye 1 adedi). Rehberdeki liste yetersizse null döner: o sınıf için seçim sunulmaz.
export const buyuSecenekleri = (sinifId, buyu) => {
  const et = ETIKET[sinifId];
  if (!et) return null;
  const al = (sev) => BUYULER.filter((b) => b.sev === sev && b.sinif.includes(et)).map((b) => ({ en: b.en, tr: b.tr, ozet: b.ozet }));
  const sonuc = { hile: al(0), seviye1: al(1) };
  if (buyu && (sonuc.hile.length < buyu.hile || sonuc.seviye1.length < seviye1Adet(buyu))) return null;
  return sonuc;
};

// Kaç seviye 1 büyü seçilecek (bilinen, büyü kitabı ya da hazırlanan)
export const seviye1Adet = (buyu) => buyu.bilinen ?? buyu.buyuKitabi ?? buyu.hazirla ?? 0;

// secim: { hile: [en...], seviye1: [en...] }; hatalar dizisi döner
export function buyuDogrula(sinifId, buyu, secim) {
  const s = buyuSecenekleri(sinifId, buyu);
  if (!s) return [];
  const h = [];
  const gecerli = (liste, havuz) => liste.every((e) => havuz.some((b) => b.en === e)) && new Set(liste).size === liste.length;
  const hile = secim?.hile ?? [], sev1 = secim?.seviye1 ?? [];
  if (!gecerli(hile, s.hile) || hile.length !== buyu.hile) h.push(`${buyu.hile} hileli büyü (cantrip) seç`);
  const n = seviye1Adet(buyu);
  if (!gecerli(sev1, s.seviye1) || sev1.length !== n) h.push(`${n} adet 1. seviye büyü seç`);
  return h;
}

export const buyuAdi = (en) => { const b = BUYULER.find((x) => x.en === en); return b ? { tr: b.tr, en: b.en, ozet: b.ozet } : { tr: en, en, ozet: '' }; };
