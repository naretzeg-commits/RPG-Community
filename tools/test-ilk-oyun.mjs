import { izKonumlari } from '../assets/tools/oyun-feneri.js';
import { BULGULAR, ARKA_YUZ } from '../assets/tools/oyun-bulgulari.js';
import { MUHURLER, muhurKazan, pulSirasi } from '../assets/tools/oyun-muhru.js';
import { REPLIKLER } from '../assets/tools/oyun-replikleri.js';
import { kararVer, esyaHazirla, belirleyiciBonus, sistemRolleri, avantajKaynaklari } from '../assets/tools/ilk-oyun-akis.js';
import { sahneAnlatimi, kapanisMetni, zarHedefi, zarAciklamasi, sonucAyrintisi } from '../assets/tools/ilk-oyun-anlati.js';
import assert from 'node:assert/strict';
import { ROLLER_DEMO, SAHNELER, SENARYOLAR_DEMO, zarCoz } from '../assets/tools/ilk-oyun.js';
import { SISTEMLER, sistemZarAt, sistemZarCoz } from '../assets/tools/sistem-motoru.js';
import {
  durumBaslat, secenekDurumu, secenekUygula, esyaKullan,
  geriAl, durumSerilestir, durumYukle, grafDogrula,
} from '../assets/tools/senaryo-motoru.js';
import { sistemTalimatiKur, kopyalaPaketiKur, hikayeMarkdownKur } from '../assets/tools/ai-rp-motoru.js';

import { existsSync, readFileSync } from 'node:fs';
import { ESERLER } from '../assets/tools/sahne-sanati.js';
import { SAHNE_HAMLELERI } from '../assets/tools/ilk-oyun-hamleleri.js';
import { hamleler } from '../assets/tools/oyun-masasi.js';
import { zarlar } from '../assets/tools/oyun-zari.js';

// Sahne, görsel ve seçeneklerin anahtarları birbiriyle uyumlu kalmalı.
const pullar = readFileSync(new URL('../img/sahne/emanetler.svg', import.meta.url), 'utf8');
const eserler = Object.values(ESERLER);
for (const [id, replik] of Object.entries(REPLIKLER)) {
  const [portre, ...satirlar] = replik;
  const izler = izKonumlari(id).slice(0, (replik.length-3)/2);
  assert.deepEqual(izler, izKonumlari(id).slice(0, izler.length), id);
  for (const [i,[x,y]] of izler.entries()) {
    // En dar sahnede dahi 48 px dokunma alanları çakışmamalı.
    assert.ok(x*2.8 >= 24 && (100-x)*2.8 >= 24 && y*1.7 >= 24 && (100-y)*1.7 >= 24, id);
    assert.ok((100-x)*2.8 >= 78 || y*1.7 >= 78, id);
    for (const [u,v] of izler.slice(i+1)) {
      assert.ok(Math.max(Math.abs(x-u)*2.8,Math.abs(y-v)*1.7) >= 48, id);
    }
  }
  assert.ok(Number.isInteger(portre) && existsSync(new URL('../img/sahne/konusma/' + portre + '.webp', import.meta.url)), id);
  assert.ok([7, 9].includes(replik.length) && satirlar.every(s => s.trim()), id);
  assert.equal(new Set(satirlar).size, satirlar.length, id);
}
assert.equal(new Set(eserler.map(e => e.gorsel)).size, eserler.length, 'Her karar sahnesinin ayrı bir resmi olmalı');
assert.equal(new Set(eserler.map(e => e.kaynak)).size, eserler.length, 'Aynı eser ikinci adla kaydedilmemeli');
for (const e of eserler) {
  assert.ok(e.ad && e.sanatci && /^https:\/\//.test(e.kaynak) && e.lisans, e.ad);
  assert.ok(!e.lisans.startsWith('CC') || e.lisansUrl?.startsWith('https://creativecommons.org/'), e.ad);
  assert.ok(existsSync(new URL(e.gorsel, new URL('../araclar/ilk-oyun/',import.meta.url))), e.gorsel);
}
for (const [id, sen] of Object.entries(SENARYOLAR_DEMO)) {
  for (const [anahtar, s] of Object.entries(sen.sahneler)) {
    if (!s.secenekler?.length) continue;
    const yer = id + '/' + anahtar;
    assert.ok(ESERLER[anahtar === 'giris' ? id : yer], yer);
    assert.ok(REPLIKLER[yer], yer);
    if (anahtar === 'giris') assert.equal(REPLIKLER[yer].length, 9, yer);
    const { durum, nesneler } = SAHNE_HAMLELERI[id][anahtar];
    assert.ok(durum.trim().length && durum.length <= 145, yer);
    assert.equal(nesneler.length, s.secenekler.length, yer);
    for (const [simge, fiil] of nesneler) {
      assert.ok(pullar.includes('<symbol id="' + simge + '"') && fiil, yer + ' ' + simge);
    }
    const secimler = s.secenekler.map((o, i) => ({ etiket:o.etiket, gizli:i===0, kilit:i===1 }));
    const html = hamleler(nesneler, secimler);
    assert.ok(!html.includes('data-hamle="0"') && html.includes('data-hamle="2"'), yer);
    assert.match(html, /data-hamle="1"[^>]+disabled/, yer);
  }
}

// Çizim sonuçları yeniden atmaz. Özellikle 00 ve 0 bir arada 100 eder.
for (let d20 = 1; d20 <= 100; d20++) {
  const [on, bir] = zarlar('d100', { d20 });
  assert.equal((Number(on.deger) + bir.deger) || 100, d20);
  assert.equal(on.deger.length, 2);
  if (d20 <= 20) for (const sistem of ['5e', 'pf2e']) {
    assert.equal(zarlar(sistem, { d20 })[0].deger, d20);
  }
}
assert.deepEqual(zarlar('fate', { zarlar:[1, 0, -1, 1] }).map(z => z.deger), ['+', '0', '−', '+']);
const vampir = zarlar('vampire', { normaller:[10, 4], acliklar:[1, 9] });
assert.deepEqual(vampir.map(z => z.deger), [10,4,1,9]);
assert.deepEqual(vampir.filter(z => z.renk === 'aclik').map(z => z.deger), [1,9]);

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

// Mühür yalnızca kendi sahnesinde doğar, saklanır ve ilk zarla birlikte bir kez harcanır.
assert.deepEqual(Object.keys(BULGULAR).sort(), Object.keys(MUHURLER).sort());
assert.deepEqual(Object.keys(ARKA_YUZ).sort(), Object.keys(BULGULAR).sort());
for (const [id, m] of Object.entries(MUHURLER)) {
  assert.equal(m.anilar.length, m.iz.length, id);
  assert.equal(new Set(m.anilar).size, 3, id);
  assert.ok(m.anilar.every(c => c.trim() && c.length <= 110), id);
  const [nesne, on, ...yollar] = BULGULAR[id];
  const [simge, arka] = ARKA_YUZ[id];
  assert.ok(pullar.includes('id="' + simge + '"') && simge !== m.simge, id);
  assert.equal(yollar.length, 2, id);
  assert.ok(yollar.every(yol => yol.length === 3 && yol.every(s => s.trim())), id);
  assert.equal(new Set([nesne, on, arka, ...yollar.flat()]).size, 9, id);
  if (m.donus) assert.equal(REPLIKLER[m.donus][1], REPLIKLER[id][1], id);
  assert.equal(REPLIKLER[id].length, 9);
  assert.equal(new Set(pulSirasi(m)).size, 6);
  assert.deepEqual(new Set(pulSirasi(m)), new Set(m.dizi));
  assert.equal(m.iz.length, 3);
  for (const simge of [...m.dizi, m.simge]) assert.ok(pullar.includes('<symbol id="' + simge + '"'), simge);
}
for (const sen of Object.values(SENARYOLAR_DEMO)) {
  const bas = durumBaslat(sen, sistemRolleri(sen.sistem)[0]);
  const kazanc = muhurKazan(bas);
  assert.equal(kazanc.envanter.length, bas.envanter.length + 1);
  assert.equal(muhurKazan(kazanc), null);
  assert.equal(muhurKazan({ ...bas, sahneId:'bitis' }), null);
  const hazir = esyaHazirla(durumYukle(durumSerilestir(kazanc), sen), 'sir-muhru').durum;
  assert.equal(hazir.aktifBonus, 1);
  assert.equal(muhurKazan(hazir), null);
  const secim = sen.sahneler.giris.secenekler.find(o => !o.zarYok && secenekDurumu(hazir, o).acik);
  const sonuc = kararVer(sen, hazir, secim);
  assert.equal(sonuc.durum.aktifBonus, 0);
  assert.equal(sonuc.zarSonuc.ekBonus, secenekDurumu(hazir, secim).otomatikBonus + 1);
  const geri = geriAl(sonuc.durum).durum;
  assert.equal(geri.aktifBonus, 1);
  assert.equal(muhurKazan(geri), null);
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


// Kuledeki yeşil cam seçimi eskiden yalnızca sarnıca giden yolda kazanılıyordu.
{
  const sen = SENARYOLAR_DEMO.kizkalesi;
  const ilk = durumBaslat(sen, ROLLER_DEMO[2]);
  const basari = secenekUygula(sen, ilk, 'sis-harita', 16).durum;
  assert.equal(basari.sahneId, 'mahzen_iskele');
  assert.ok(basari.bayraklar.hirsizGordu && basari.bayraklar.hirsizIz);
  assert.ok(!secenekUygula(sen, ilk, 'sis-harita', 1).durum.bayraklar.hirsizIz);
  assert.ok(!geriAl(basari).durum.bayraklar.hirsizIz);
  const kayit = durumYukle(durumSerilestir(basari), sen);
  const kule = secenekUygula(sen, kayit, 'balkon-tirman', 16).durum;
  assert.equal(kule.sahneId, 'kule');
  const emanet = secenekUygula(sen, kule, 'emanet-sor', 16);
  assert.equal(emanet.engellendi, false);
  assert.equal(emanet.durum.sahneId, 'batik_mahzen');
  assert.deepEqual(geriAl(emanet.durum).durum, kule);
}

const hatiralar = new Set();
const sorular = new Set();
for (const sen of Object.values(SENARYOLAR_DEMO)) {
  const bas = durumBaslat(sen, ROLLER_DEMO[0]);
  const giris = sen.sahneler.giris;
  assert.notEqual(sahneAnlatimi(sen, giris), giris.metin);
  const sonlar = Object.values(sen.sahneler).filter(s => s.bitis);
  for (const son of sonlar) {
    const soru = kapanisMetni(sen, { ...bas, sahneId: son.id });
    assert.ok(soru.endsWith('?'));
    sorular.add(soru);
  }
  for (const o of giris.secenekler) {
    for (const basarili of [true, false]) {
      const eski = { sahneId: 'giris', secim: o.etiket.replace(/\s*\([^)]+\)\s*$/, ''), basarili };
      const durum = { ...bas, sahneId: sonlar[0].id, gunluk: [...bas.gunluk, eski] };
      const metin = kapanisMetni(sen, durum);
      hatiralar.add(metin);
      eski.secimId = o.id;
      eski.secim = 'Eski seçim etiketi';
      assert.equal(kapanisMetni(sen, durum), metin);
    }
  }
}
assert.equal(hatiralar.size, 56);
assert.equal(sorular.size, 48);

for (const bonus of [-3, 0, 1, 3, 4, 7]) {
  const o = { yetenek: 'bil', zd: 12 };
  const rol = { bonus: { bil: bonus } };
  const esik = sistemZarCoz('d100', rol, o, 1).zd;
  assert.equal(zarHedefi('d100', o.zd, bonus - 1, 1).hedef, 'd100 ≤ ' + esik);
  const tam = sistemZarCoz('d100', rol, o, esik);
  assert.equal(tam.basarili, true);
  assert.ok(zarAciklamasi(tam).includes('≤ ' + esik));
  assert.equal(sistemZarCoz('d100', rol, o, esik + 1).basarili, false);
  for (const sistem of ['5e', 'pf2e']) {
    const ipucu = zarHedefi(sistem, o.zd, bonus, 0).ipucu;
    const esik = Number(ipucu.split(' ').at(-1));
    for (let zar = 1; zar <= 20; zar++) {
      assert.equal(sistemZarCoz(sistem, rol, o, zar).basarili, zar >= esik);
    }
  }
}
assert.ok(zarHedefi('vampire', 2, 1, 2).ipucu.startsWith('7 zar'));
assert.ok(zarHedefi('fate', 2, 2, 1).ipucu.endsWith('-1'));


// Yalnız bağlantılara bakmak yetmez. Bir önceki karar koşulun kilidini açabiliyor mu?
function rotalariDogrula(sen) {
  const gezilen = new Set();
  const eksik = new Set(Object.values(sen.sahneler).flatMap(s => s.bitis
    ? [s.id] : s.secenekler.map(o => s.id + '/' + o.id)));
  const atislar = {
    fate: [-1, 0, 1].map(n => ({ zarlar: [n, n, n, n] })),
    d100: [1, 30, 94, 100],
    vampire: [
      { basari: 0, normaller: [3, 5], acliklar: [1, 2], canavarHata: true },
      { basari: 1, normaller: [6, 2], acliklar: [4, 5] },
      { basari: 2, normaller: [7, 9], acliklar: [2, 4] },
      { basari: 4, normaller: [10, 4], acliklar: [10, 5], vahsiKritik: true },
    ],
  }[sen.sistem] || [1, 6, 12, 20];

  function gez(d) {
    if (d.bitti) { eksik.delete(d.sahneId); return; }
    const kimlik = JSON.stringify([d.sahneId, d.rolId, d.cp, d.itibar, d.bayraklar, d.envanter, d.aktifBonus]);
    if (gezilen.has(kimlik) || !eksik.size) return;
    gezilen.add(kimlik);
    for (const o of sen.sahneler[d.sahneId].secenekler) {
      const kontrol = secenekDurumu(d, o);
      if (!kontrol.acik) continue;
      eksik.delete(d.sahneId + '/' + o.id);
      for (let atis of o.zarYok ? [null] : atislar) {
        if (atis?.normaller) {
          const ek = Math.max(0, (d.rol.bonus[o.yetenek] || 0) + kontrol.otomatikBonus + d.aktifBonus);
          atis = { ...atis, normaller: [...atis.normaller, ...Array(ek).fill(3)] };
        }
        const sonuc = secenekUygula(sen, d, o.id, atis);
        assert.equal(sonuc.engellendi, false);
        gez(sonuc.durum);
      }
    }
  }
  for (const rol of ROLLER_DEMO) gez(durumBaslat(sen, rol));
  assert.deepEqual([...eksik], [], sen.id + ' erişilemeyen seçim veya son');
}
for (const sen of Object.values(SENARYOLAR_DEMO)) rotalariDogrula(sen);

const tamCan = sonucAyrintisi({ sonucMetin: 'Ocak canlandı (+2 CP).', cpDegisim: 2, etkiler: ['Kaynak: +2'] }, 11, 11, 'Can');
assert.equal(tamCan.sonucMetin, 'Ocak canlandı.');
assert.deepEqual(tamCan.etkiler, ['Can zaten tam']);
const kritikHasar = sonucAyrintisi({ sonucMetin: 'Fırtına çıktı (-1 Akıl Sağlığı).', cpDegisim: -3, etkiler: ['Kaynak: -3'] }, 2, 0, 'Akıl Sağlığı');
assert.equal(kritikHasar.sonucMetin, 'Fırtına çıktı.');
assert.equal(kritikHasar.cpDegisim, -2);


// Eşyaları çantadan hazırlamak, kararı kaydetmek ve geri almak tek akışta çalışmalı.
{
  const buyucu = ROLLER_DEMO[2];
  const ilk = durumBaslat(kis, buyucu);
  const hazir = esyaHazirla(ilk, 'kivilcim-tasi').durum;
  assert.equal(hazir.aktifBonus, 3);
  assert.equal(ilk.aktifBonus, 0);
  const g = kis.sahneler.giris;
  const iz = g.secenekler.find(o => o.id === 'iz-sur');
  const atis = kararVer(kis, hazir, iz, 6);
  assert.equal(atis.durum.aktifBonus, 0);
  assert.ok(atis.zarSonuc.etkiler.includes('Kıvılcım Taşı devrede'));
  assert.ok(atis.zarSonuc.sonucMetin.includes('9 → 12'));
  assert.deepEqual(geriAl(atis.durum).durum, hazir);
  const kiler = kararVer(kis, atis.durum, kis.sahneler.avlu.secenekler.find(x => x.id === 'kilere-in'), 14).durum;
  const tuz = kararVer(kis, kiler, kis.sahneler.kiler.secenekler.find(x => x.id === 'tuz-ve-alev'), 8);
  assert.ok(tuz.zarSonuc.etkiler.includes('İri Kaya Tuzu devrede'));
  assert.ok(tuz.zarSonuc.etkiler.includes('Köy +2'));
  assert.ok(tuz.zarSonuc.sonucMetin.includes('10 → 12'));
  const geriYukle = durumYukle(durumSerilestir(tuz.durum), kis);
  assert.equal(geriYukle.gunluk.at(-1).sonucMetin, tuz.zarSonuc.sonucMetin);
  assert.deepEqual(geriAl(geriYukle).durum, kiler);

  const kopru = { ...hazir, sahneId: 'kopru', envanter: [{ id: 'gumus-muska' }], itibar: { efsane: 2 } };
  const karar = kararVer(kis, kopru, kis.sahneler.kopru.secenekler.find(x => x.id === 'gercek-ad'));
  assert.ok(karar.zarSonuc.zarYok);
  assert.equal(karar.durum.aktifBonus, 3);
  assert.equal(karar.zarSonuc.ekBonus, 0);

  const baslangic = durumBaslat(kis, ROLLER_DEMO[0]);
  const sargi = baslangic.envanter[0];
  assert.equal(esyaHazirla(baslangic, sargi.id).kullanildi, false);
  assert.equal(esyaHazirla({ ...baslangic, bitti: true, cp: 2 }, sargi.id).kullanildi, false);
  const iyilesme = esyaHazirla({ ...baslangic, cp: baslangic.cp - 1 }, sargi.id);
  assert.equal(iyilesme.durum.cp, baslangic.maxCp);
  assert.equal(iyilesme.durum.envanter.length, 0);
}

for (const sen of Object.values(SENARYOLAR_DEMO)) {
  const roller = sistemRolleri(sen.sistem);
  for (const [i, rol] of roller.entries()) {
    const basla = durumBaslat(sen, rol);
    assert.deepEqual(rol.bonus, ROLLER_DEMO[i].bonus);
    assert.equal(rol.baslangicEsya[0].id, ROLLER_DEMO[i].baslangicEsya[0].id);
    assert.ok(!rol.baslangicEsya[0].ad.includes('undefined'));
    const o = sen.sahneler.giris.secenekler[0];
    const ham = { d100: 52, fate: { zarlar: [1, 0, 0, 1] }, vampire: { normaller: [4, 8], acliklar: [9, 2], basari: 2 } }[sen.sistem] ?? 12;
    const cevap = kararVer(sen, basla, o, ham);
    assert.ok(cevap.durum.gunluk.at(-1).sonucMetin);
    assert.deepEqual(geriAl(cevap.durum).durum, basla);
  }
  for (const o of Object.values(sen.sahneler).flatMap(s => s.secenekler)) {
    for (const ad of [o.avantajBayrak].flat().filter(Boolean)) {
      const d = durumBaslat(sen, roller[0]);
      d.bayraklar[ad] = true;
      assert.ok(avantajKaynaklari(d, secenekDurumu(d, o)).karar, ad);
    }
  }
}
assert.ok(belirleyiciBonus({ sistem: 'd100', basarili: true, d20: 73, zd: 85, ekBonus: 3 }, 1).includes('60 → 85'));
assert.equal(belirleyiciBonus({ sistem: 'vampire', basarili: true, ekBonus: 2 }, 1), '');

console.log('test-ilk-oyun: OK (4 rol, 8 dallanan senaryo / 5 sistem, durum makinesi + geri al + kayıt + AI GM)');
