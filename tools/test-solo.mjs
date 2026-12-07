import assert from 'node:assert/strict';
import {
  DERECELER, OLASILIKLAR, SOLO_MACERA, SOLO_ROL,
  yeminEkle, yeminIlerlet, yeminSil, kutuCubugu,
  hareketZariAt, yeminTamamlaZari, kahinSor, eylemTemaCek,
} from '../assets/tools/solo.js';
import { durumBaslat, secenekUygula, geriAl, grafDogrula } from '../assets/tools/senaryo-motoru.js';

assert.equal(DERECELER.length, 5);
assert.equal(OLASILIKLAR.length, 5);

let l = yeminEkle([], { baslik: 'Kayıp kervanı bul', derece: 'Tehlikeli' });
assert.equal(l.length, 1);
l = yeminIlerlet(l, l[0].id, 1);
assert.equal(l[0].tik, 8);
assert.equal(kutuCubugu(l[0].tik), '2/10 kutu');
l = yeminSil(l, l[0].id);
assert.equal(l.length, 0);

// Ironsworn Hareket Zarı ve Çift Zar testi
const guclu = hareketZariAt({ yetenek: 3, ek: 1, disZar: { eylem: 5, m1: 4, m2: 4 } });
assert.equal(guclu.sonuc, 'guclu');
assert.equal(guclu.cift, true);

const zayif = hareketZariAt({ yetenek: 2, ek: 0, disZar: { eylem: 3, m1: 4, m2: 8 } });
assert.equal(zayif.sonuc, 'zayif');

const basarisiz = hareketZariAt({ yetenek: 1, ek: 0, disZar: { eylem: 1, m1: 7, m2: 9 } });
assert.equal(basarisiz.sonuc, 'basarisiz');

// Yemin Tamamlama Zarı
const yt = yeminTamamlaZari(32, { m1: 5, m2: 6 }); // 8 kutu vs 5, 6 -> güçlü
assert.equal(yt.sonuc, 'guclu');

// Kâhin + Eylem/Tema
const kh = kahinSor('olasi', 44);
assert.equal(kh.evet, true);
assert.equal(kh.cift, true);
const et = eylemTemaCek({ e: 0, t: 0 });
assert.ok(et.eylem && et.tema);

// Oynanabilir Solo Giriş Macerası graf ve akış testi
const rapor = grafDogrula(SOLO_MACERA);
assert.equal(rapor.gecerli, true, `Solo macera graf hataları: ${rapor.hatalar.join('; ')}`);
assert.ok(rapor.dallanmaSayisi >= 2, 'Solo macera gerçek dallanma içermeli');
assert.ok(rapor.sonlar.length >= 4, 'Solo macera en az 4 farklı son içermeli');

let d = durumBaslat(SOLO_MACERA, SOLO_ROL);
d = secenekUygula(SOLO_MACERA, d, 'sol-orman', 15).durum;
assert.equal(d.sahneId, 'siginak_patika');
const g = geriAl(d);
assert.equal(g.geriAlindi, true);
assert.equal(g.durum.sahneId, 'giris');
d = secenekUygula(SOLO_MACERA, d, 'sol-kurt-kov', 16).durum;
assert.ok(d.envanter.some((e) => e.id === 'nobetci-notu'));
d = secenekUygula(SOLO_MACERA, d, 'sol-anlasma', 14).durum;
assert.equal(d.sahneId, 'son_yemin');
assert.equal(d.bitti, true);

console.log('Solo FRP yemin defteri, hareket zarı, kâhin ve oynanabilir solo macera testi geçti');
