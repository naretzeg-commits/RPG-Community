import assert from 'node:assert/strict';
import { IRKLAR, SINIFLAR, STANDART_DIZI, standartDagit, rastgeleDagit, d6Dort, karakterHesapla, karakterMetni, karakterHtml, mod } from '../assets/tools/karakter.js';

assert.equal(IRKLAR.length, 9);
assert.equal(SINIFLAR.length, 12);
assert.equal(mod(10), 0); assert.equal(mod(8), -1); assert.equal(mod(15), 2); assert.equal(mod(9), -1);

// Standart dizi her sınıf için altı yeteneğe birer kez dağıtılır
for (const s of SINIFLAR) {
  const d = standartDagit(s);
  assert.deepEqual(Object.values(d).sort((a, b) => b - a), STANDART_DIZI, s.ad);
  assert.equal(s.oneri.length, 6, s.ad);
  assert.ok(s.sec[1].length >= s.sec[0], s.ad + ' beceri havuzu');
}

// Tepe Cücesi Rahip: DAY 14+2, BİL 15+1
const rahip = SINIFLAR.find((s) => s.id === 'rahip');
let k = karakterHesapla({ irk: 'cuce', sinif: 'rahip', temel: standartDagit(rahip), sinifBecerileri: ['Insight', 'Medicine'], gecmis: 'acolyte', ad: 'Torin' });
assert.equal(k.puan.BİL, 16); assert.equal(k.puan.DAY, 16); // standart dizi BİL 15, DAY 14
assert.equal(k.cp, 8 + 3 + 1, 'd8 + DAY mod(+3) + Cüce Azmi');
assert.equal(k.zs, 14 + Math.min(k.modlar.ÇEV, 2) + 2, 'Rahip varsayılan: pullu zırh + kalkan');
// Acolyte ile Insight tekrarı uyarı üretir
assert.ok(k.uyarilar.some((u) => u.includes('Aynı beceri')));
k = karakterHesapla({ irk: 'cuce', sinif: 'rahip', temel: standartDagit(rahip), sinifBecerileri: ['History', 'Medicine'], gecmis: 'acolyte' });
assert.deepEqual(k.uyarilar, []);
assert.equal(k.buyu.zd, 8 + 2 + 3); assert.equal(k.buyu.hazirla, 4); // BİL 16 → mod +3
assert.equal(k.kurtarma.find((x) => x.yetenek === 'BİL').bonus, 3 + 2);
assert.equal(k.beceriler.find((b) => b.id === 'Religion').bonus, k.modlar.ZEK + 2);

// Keşiş ve Barbar zırhsız savunma
const kesis = SINIFLAR.find((s) => s.id === 'kesis');
k = karakterHesapla({ irk: 'insan', sinif: 'kesis', temel: { GÜÇ: 10, ÇEV: 15, DAY: 12, ZEK: 8, BİL: 14, KAR: 10 }, sinifBecerileri: ['Acrobatics', 'Stealth'], gecmis: 'acolyte' });
assert.equal(k.zs, 10 + 3 + 2);

// Yarı-Elf: KAR+2, seçilen iki yeteneğe +1, iki ek beceri
k = karakterHesapla({ irk: 'yarielf', sinif: 'ozan', temel: standartDagit(SINIFLAR.find((s) => s.id === 'ozan')), serbest: ['ÇEV', 'DAY'], sinifBecerileri: ['Stealth', 'Persuasion', 'Performance'], gecmis: 'ozel', ozelBecerileri: ['History', 'Deception'], ekBecerileri: ['Perception', 'Nature'] });
assert.deepEqual(k.uyarilar, []);
assert.equal(k.puan.KAR, 17); assert.equal(k.puan.ÇEV, 15);
karakterHesapla({ irk: 'yarielf', sinif: 'ozan', temel: standartDagit(SINIFLAR[1]), serbest: ['KAR'], sinifBecerileri: [], gecmis: 'acolyte' }).uyarilar.length > 0 || assert.fail('Yarı-Elf KAR serbest seçimi reddedilmeli');

// Hatalı girdi: puan aralığı
assert.ok(karakterHesapla({ irk: 'insan', sinif: 'savasci', temel: { GÜÇ: 19, ÇEV: 10, DAY: 10, ZEK: 10, BİL: 10, KAR: 10 }, sinifBecerileri: ['Athletics', 'Perception'], gecmis: 'acolyte' }).uyarilar.some((u) => u.includes('GÜÇ')));
assert.throws(() => karakterHesapla({ irk: 'yok', sinif: 'savasci', temel: {} }));

// 4d6 en düşüğü at: sabit rng ile
assert.equal(d6Dort(() => 0.99), 18); // 6,6,6,6 → 18
assert.equal(d6Dort(() => 0), 3);
const r = rastgeleDagit(SINIFLAR[0], () => 0.5);
assert.equal(Object.keys(r).length, 6);

// Çıktılar
k = karakterHesapla({ irk: 'elf', sinif: 'buyucu', temel: standartDagit(SINIFLAR.find((s) => s.id === 'buyucu')), sinifBecerileri: ['Arcana', 'History'], gecmis: 'acolyte', ad: '<Elara>' });
assert.ok(karakterHtml(k).includes('&lt;Elara&gt;'), 'ad kaçışlanır');
assert.ok(karakterMetni(k).includes('1. seviye'));
assert.equal(k.cp, 6 + k.modlar.DAY);
assert.equal(k.algi, k.modlar.BİL + 2, 'Elf Keskin Duyular: Algı uzmanlığı');
console.log('Karakter oluşturucu testi geçti (9 ırk, 12 sınıf)');

// Rastgele girdi her zaman uyarısız ve geçerli olmalı
import { rastgeleGirdi } from '../assets/tools/karakter.js';
for (let i = 0; i < 3000; i++) {
  const g = rastgeleGirdi();
  const s = karakterHesapla(g);
  assert.deepEqual(s.uyarilar, [], JSON.stringify(g) + ' -> ' + s.uyarilar.join('; '));
}
console.log('Rastgele karakter testi geçti (3000 üretim)');

// Ekipman ve büyü seçimi
import { ekipmanHesapla, buyuSecenekleri, EKIPMAN } from '../assets/tools/karakter-ekipman.js';
for (let i = 0; i < 2000; i++) {
  const g = rastgeleGirdi();
  const k = karakterHesapla(g);
  assert.deepEqual(k.uyarilar, [], 'ekipman/büyü: ' + g.sinif);
  if (k.buyu?.secili) {
    assert.equal(k.buyu.secili.hile.length, k.buyu.hile);
    assert.equal(k.buyu.secili.seviye1.length, k.buyu.seviye1Adet);
  }
}
// Zırh sınıfı: deri 11 + ÇEV, pullu 14 + en çok 2, zincir 16, kalkan +2, zırhsız savunma
assert.equal(ekipmanHesapla('duzenbaz', [0, 0, 0], 3, 0).zs, 14, 'Düzenbaz deri zırh ÇEV+3');
assert.equal(ekipmanHesapla('korucu', [0, 0, 0], 4, 0).zs, 16, 'pullu zırhta ÇEV en çok +2');
assert.equal(ekipmanHesapla('savasci', [0, 0, 0, 0], 3, 0).zs, 18, 'zincir 16 (ÇEV sayılmaz) + kalkan 2');
assert.equal(ekipmanHesapla('savasci', [0, 1, 0, 0], 3, 0).zs, 16, 'zincir, kalkansız');
assert.equal(ekipmanHesapla('savasci', [1, 1, 0, 0], 3, 0).zs, 14, 'deri 11 + ÇEV 3, kalkansız');
assert.equal(ekipmanHesapla('sovalye', [0, 0, 0], 0, 0).zs, 18, 'zincir 16 + kalkan 2');
assert.equal(ekipmanHesapla('sovalye', [1, 0, 0], 0, 0).zs, 16, 'kalkansız Paladin');
assert.equal(ekipmanHesapla('barbar', [0, 0], 2, 3).zs, 15, 'zırhsız: 10 + ÇEV + DAY');
assert.equal(ekipmanHesapla('kesis', [0, 0], 3, 2).zs, 15, 'keşiş: 10 + ÇEV + BİL');
assert.equal(ekipmanHesapla('rahip', [1, 0, 0], 2, 0).zs, 15, 'deri 13 + kalkan 2');
// Her sınıfın tüm ekipman seçenekleri geçerli bir yapıda
for (const [id, e] of Object.entries(EKIPMAN)) {
  assert.ok(e.secimler.every((g) => g.length >= 1), id);
  assert.ok(ekipmanHesapla(id, e.secimler.map(() => 99), 0, 0).liste.length >= 2, id + ' geçersiz seçim varsayılana düşer');
}
// Rehber yeterli büyü içeriyorsa seçim sunulur; yetersiz havuzda sunulmaz
assert.ok(buyuSecenekleri('druid', { hile: 2, hazirla: 3 }));
assert.ok(buyuSecenekleri('antlasmaci', { hile: 2, bilinen: 2 }));
assert.equal(buyuSecenekleri('druid', { hile: 99, hazirla: 3 }), null, 'havuz yetersizse null');
assert.ok(buyuSecenekleri('buyucu', { hile: 3, buyuKitabi: 6 }));
console.log('Ekipman ve büyü seçimi testi geçti');

// 27 Puan Satın Alma, çok seviyeli büyü yuvası ve taşıma kapasitesi
import { puanSatinAlHesapla, buyuYuvalariHesapla, karakterSvg } from '../assets/tools/karakter.js';
const pbStd = puanSatinAlHesapla({ GÜÇ: 15, ÇEV: 14, DAY: 13, ZEK: 12, BİL: 10, KAR: 8 });
assert.equal(pbStd.harcanan, 27);
assert.equal(pbStd.gecerli, true);
assert.deepEqual(buyuYuvalariHesapla('buyucu', 5).yuvalar, [4, 3, 2]);
assert.deepEqual(buyuYuvalariHesapla('sovalye', 2).yuvalar, [2]);
assert.equal(buyuYuvalariHesapla('sovalye', 1), null);
const pal2 = karakterHesapla({ irk: 'insan', sinif: 'sovalye', seviye: 5, temel: standartDagit(SINIFLAR.find((s) => s.id === 'sovalye')), sinifBecerileri: ['Athletics', 'Persuasion'], gecmis: 'acolyte' });
assert.deepEqual(pal2.buyu.yuvalar, [4, 2]);
assert.ok(pal2.tasimaKg === Math.round(pal2.puan.GÜÇ * 7.5));
assert.ok(karakterSvg(pal2).includes('<svg'));
console.log('Puan satın alma ve çok seviyeli büyü yuvası testi geçti');
