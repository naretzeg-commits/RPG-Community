import assert from 'node:assert/strict';
import { ROLLER_DEMO, SAHNELER, SENARYOLAR_DEMO, zarCoz } from '../assets/tools/ilk-oyun.js';
import { SISTEMLER, sistemZarAt, sistemZarCoz } from '../assets/tools/sistem-motoru.js';
import {
  durumBaslat, secenekDurumu, secenekUygula, esyaKullan,
  geriAl, durumSerilestir, durumYukle, grafDogrula,
} from '../assets/tools/senaryo-motoru.js';
import { sistemTalimatiKur, kopyalaPaketiKur, hikayeMarkdownKur } from '../assets/tools/ai-rp-motoru.js';

assert.equal(ROLLER_DEMO.length, 4, '4 başlangıç rolü olmalı');
assert.ok(SAHNELER.giris && SAHNELER.kiler && SAHNELER.kopru && SAHNELER.mahzen_muhur && SAHNELER.son_zafer, 'tüm ana sahneler mevcut olmalı');
assert.equal(Object.keys(SENARYOLAR_DEMO).length, 8, '8 interaktif senaryo (5 sistem) mevcut olmalı');
assert.equal(Object.keys(SISTEMLER).length, 5, '5 RPG sistemi tanımlı olmalı');

const SLOP_RE = /fısıl|gölge|yankılan|kadim|gizemli|esrarengiz|\baura\b|karanlıkta kaldı/i;
for (const [id, sen] of Object.entries(SENARYOLAR_DEMO)) {
  const rapor = grafDogrula(sen);
  assert.equal(rapor.gecerli, true, `${id} graf hataları: ${rapor.hatalar.join('; ')}`);
  const ara = Object.values(sen.sahneler).filter((s) => !s.bitis && !s.son);
  assert.ok(ara.length >= 7, `${id} en az 7 oynanabilir sahne içermeli (bulunan: ${ara.length})`);
  assert.ok(rapor.dallanmaSayisi >= 5, `${id} gerçek çok kollu dallanma içermeli (bulunan: ${rapor.dallanmaSayisi})`);
  assert.ok(rapor.sonlar.length >= 6, `${id} en az 6 farklı son içermeli (bulunan: ${rapor.sonlar.join(', ')})`);
  let zarDal = 0;
  let kritikDal = 0;
  let felaketDal = 0;
  for (const s of Object.values(sen.sahneler)) {
    assert.ok(s.atmosfer, `${id}/${s.id} atmosfer etiketi olmalı`);
    assert.equal(SLOP_RE.test(`${s.baslik || ''} ${s.metin || ''}`), false, `${id}/${s.id} AI-slop ifadesi içeriyor`);
    if (!s.bitis && !s.son) {
      assert.ok((s.secenekler || []).length >= 3, `${id}/${s.id} en az 3 seçenek içermeli`);
      for (const sec of s.secenekler) {
        if (sec.sonrakiBasari && sec.sonrakiBasarisiz && sec.sonrakiBasari !== sec.sonrakiBasarisiz) zarDal++;
        if (sec.sonrakiKritik) kritikDal++;
        if (sec.sonrakiFelaket) felaketDal++;
        assert.equal(SLOP_RE.test(`${sec.etiket || ''} ${sec.basari || ''} ${sec.basarisiz || ''}`), false, `${id}/${s.id}/${sec.id} AI-slop ifadesi içeriyor`);
      }
    }
  }
  assert.ok(zarDal >= 10, `${id} en az 10 zar-sonucu dallanması içermeli (bulunan: ${zarDal})`);
  assert.ok(kritikDal >= 2, `${id} en az 2 sonrakiKritik içermeli (bulunan: ${kritikDal})`);
  assert.ok(felaketDal >= 2, `${id} en az 2 sonrakiFelaket içermeli (bulunan: ${felaketDal})`);
}

// Durum makinesi uçtan uca akış: Kış Gecesi Hanı -> Ocakbaşı -> Çavdar Ekmeği -> Kiler -> Köprü -> Adak Sonu + Geri Al + Kayıt
const kis = SENARYOLAR_DEMO['kis-hani'];
let d = durumBaslat(kis, ROLLER_DEMO[3]); // Rahip (kar +2, bil +3)
assert.equal(d.sahneId, 'giris');
assert.equal(d.cp, 11);

// 1. Hancıyı sorgula (başarılı zar 15 -> demir-tilsim + ocakbasi)
let r1 = secenekUygula(kis, d, 'hanci-sorgula', 15);
assert.equal(r1.engellendi, false);
d = r1.durum;
assert.equal(d.sahneId, 'ocakbasi');
assert.ok(d.envanter.some((e) => e.id === 'demir-tilsim'), 'demir tılsım envantere girmeli');
assert.equal(d.itibar.koy, 1);

// 2. Geri Al testi
const geri = geriAl(d);
assert.equal(geri.geriAlindi, true);
assert.equal(geri.durum.sahneId, 'giris');
assert.equal(geri.durum.envanter.some((e) => e.id === 'demir-tilsim'), false, 'geri alınca eşya silinmeli');

// 3. Ocakbaşı -> ekmek ve tuz -> kiler
let r2 = secenekUygula(kis, d, 'ekmek-tuz-al', 14);
d = r2.durum;
assert.equal(d.sahneId, 'kiler');
assert.ok(d.envanter.some((e) => e.id === 'cavdar-ekmegi'));
assert.ok(d.envanter.some((e) => e.id === 'kaya-tuzu'));

// 4. Kiler -> tuz-ve-alev (+2 otomatik kaya-tuzu avantajı!)
const kilerKontrol = secenekDurumu(d, kis.sahneler.kiler.secenekler[0]);
assert.equal(kilerKontrol.otomatikBonus, 2, 'kaya tuzu +2 otomatik avantaj vermeli');
let r3 = secenekUygula(kis, d, 'tuz-ve-alev', 10);
d = r3.durum;
assert.equal(d.sahneId, 'kopru');

// 5. localStorage serileştirme / yükleme testi
const ser = durumSerilestir(d);
const yuklenen = durumYukle(ser, kis);
assert.ok(yuklenen && yuklenen.sahneId === 'kopru' && yuklenen.envanter.length === d.envanter.length);

// 6. Köprü -> adak-ekmek (çavdar ekmeği olduğu için açık!) -> son_anlasma
let r4 = secenekUygula(kis, yuklenen, 'adak-ekmek', 12);
assert.equal(r4.durum.sahneId, 'son_anlasma');
assert.equal(r4.durum.bitti, true);

// 7. Kilitli seçenek testi: çavdar ekmeği olmadan adak-ekmek kapalı olmalı
const bosDurum = { ...durumBaslat(kis, ROLLER_DEMO[0]), sahneId: 'kopru', envanter: [] };
const kilit = secenekDurumu(bosDurum, kis.sahneler.kopru.secenekler[1]);
assert.equal(kilit.acik, false, 'ekmek olmadan adak seçeneği kilitli olmalı');

// 8. Eşya kullanma (şifa) ve yenilgi yönlendirme testi
let yarali = { ...durumBaslat(kis, ROLLER_DEMO[0]), cp: 5 };
const sifa = esyaKullan(yarali, 'sargi-bezi');
assert.equal(sifa.kullanildi, true);
assert.equal(sifa.durum.cp, 9);

let sonCan = { ...durumBaslat(kis, ROLLER_DEMO[2]), sahneId: 'kiler', cp: 2 };
const yenilgi = secenekUygula(kis, sonCan, 'kilic-hamle', 1);
assert.equal(yenilgi.durum.cp, 0);
assert.equal(yenilgi.durum.sahneId, 'son_yenilgi', 'CP 0 olunca yenilgi sahnesine gitmeli');

// Geriye dönük zarCoz & 5 sistem zar çözücü kontrolleri
const rBasari = zarCoz(ROLLER_DEMO[0], SAHNELER.giris.secenekler[0], 15);
assert.equal(rBasari.basarili, true);
assert.equal(rBasari.hasar, 0);

const rKritik = zarCoz(ROLLER_DEMO[2], SAHNELER.kiler.secenekler[1], 20);
assert.equal(rKritik.kritik, true);
assert.equal(rKritik.basarili, true);

const rFelaket = zarCoz(ROLLER_DEMO[0], SAHNELER.kiler.secenekler[1], 1);
assert.equal(rFelaket.felaket, true);
assert.equal(rFelaket.basarili, false);
assert.ok(rFelaket.hasar > 0);

const pfKrit = sistemZarCoz('pf2e', ROLLER_DEMO[0], { yetenek: 'guc', zd: 12, basari: 'ok', basarisiz: 'no', gmDers: '', sonraki: 'son' }, 20);
assert.equal(pfKrit.kritik, true);
const ft = sistemZarCoz('fate', ROLLER_DEMO[1], { yetenek: 'cev', zd: 2, basari: 'ok', basarisiz: 'no', gmDers: '', sonraki: 'son' }, { zarlar: [1, 1, 0, 0] });
assert.equal(ft.basarili, true);
const cc = sistemZarCoz('d100', ROLLER_DEMO[2], { yetenek: 'zek', zd: 60, basari: 'ok', basarisiz: 'no', gmDers: '', sonraki: 'son' }, 10);
assert.equal(cc.kritik, true);
const vt = sistemZarAt('vampire', 5, 2);
assert.equal(vt.normaller.length + vt.acliklar.length, 5);
const aiPrompt = sistemTalimatiKur({ sistemId: 'vampire', defter: { karakter: 'Aylin', durum: 'Açlık 2', envanter: 'Hanımeli', notlar: 'Beyoğlu' } });
assert.ok(aiPrompt.includes('Aylin') && aiPrompt.includes('Açlık'));
assert.ok(kopyalaPaketiKur({ sistemId: '5e', defter: { karakter: 'Kaya' }, gecmis: [] }).includes('Kaya'));
assert.ok(hikayeMarkdownKur({ sistemId: 'fate', defter: { karakter: 'Deniz' }, gecmis: [{ rol: 'user', metin: 'Merhaba' }] }).includes('Deniz'));

console.log('test-ilk-oyun: OK (4 rol, 8 dallanan senaryo / 5 sistem, durum makinesi + geri al + kayıt + AI GM)');
