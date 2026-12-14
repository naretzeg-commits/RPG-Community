import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

// 1. 4 açık kaynak dosyanın tamamı mevcut ve boş değil
for (const yol of [
  'assets/vendor/pixi.min.mjs',
  'assets/vendor/ink.min.js',
  'assets/vendor/rive.min.js',
  'assets/vendor/trystero.min.mjs',
  'assets/vendor/minisearch.min.mjs',
  'assets/vendor/rot.min.mjs',
  'assets/vendor/LISANSLAR.md',
  'img/sahne/game-icons.svg',
]) {
  assert.ok(fs.existsSync(yol), `Eksik açık kaynak dosyası: ${yol}`);
  assert.ok(fs.statSync(yol).size > 500, `Dosya boş görünüyor: ${yol}`);
}

// 1b. MiniSearch + rot.js gerçekten ESM olarak çalışıyor
const { default: MiniSearch } = await import('../assets/vendor/minisearch.min.mjs');
const ms = new MiniSearch({ fields: ['ad'] });
ms.addAll([{ id: 1, ad: 'Call of Cthulhu' }, { id: 2, ad: 'Pathfinder 2e' }]);
assert.equal(ms.search('ctulhu', { fuzzy: 0.35 })[0]?.id, 1, 'MiniSearch bulanık eşleşme çalışmalı');

const ROT = await import('../assets/vendor/rot.min.mjs');
ROT.RNG.setSeed(42);
const dig = new ROT.Map.Digger(40, 28);
dig.create(() => {});
assert.ok(dig.getRooms().length >= 3, 'rot.js en az 3 prosedürel oda üretmeli');

// 2. game-icons.svg içinde beklenen 13 sembol mevcut
const ikonlar = fs.readFileSync('img/sahne/game-icons.svg', 'utf8');
for (const id of ['lantern', 'eye', 'eye-plain', 'hand', 'breath', 'quill', 'scroll', 'key', 'lock', 'book', 'd20', 'campfire', 'compass']) {
  assert.ok(ikonlar.includes(`<symbol id="${id}"`), `Eksik game-icons sembolü: ${id}`);
}

// 3. inkjs gerçek Türkçe dallanan hikâyeyi derleyip çalıştırabiliyor
const inkjs = require('../assets/vendor/ink.min.js');
const ornek = `
VAR guven = 0
Hancı kapının sürgüsünü tuttu.
* [Anahtarı sor]
  ~ guven = guven + 1
  Hancı soğuk anahtarı uzattı. -> bitis
* [Geri çekil]
  Kapı ağır ağır kapandı. -> bitis
=== bitis ===
Güven: {guven}
-> END
`;
const story = new inkjs.Compiler(ornek).Compile();
assert.equal(story.Continue().trim(), 'Hancı kapının sürgüsünü tuttu.');
assert.equal(story.currentChoices.length, 2);
story.ChooseChoiceIndex(0);
const devam = [];
while (story.canContinue) devam.push(story.Continue().trim());
assert.ok(devam.some((s) => s.includes('soğuk anahtarı')));
assert.ok(devam.some((s) => s.includes('Güven: 1')));

// 4. Gece Kapısı (inkjs) 8 karakter, 48 gece havuzu, 16 belge, Ocak Odası, 2. Gece ve 5 son doğrulanır
const { GECE_KAPISI_INK, GECE_KAPISI_BELGELER, GECE_KAPISI_CAPRAZ, GECE_KAPISI_BEKLEME, GECE_KOMBINASYONLARI, YANILTICI_ISARETLER, KARAKTER_META, rastgeleGeceSec } = await import('../assets/tools/gece-kapisi-ink.js');
assert.equal(GECE_KOMBINASYONLARI.length, 6);
assert.equal(YANILTICI_ISARETLER.length, 3);
const tumKarakterler = Object.keys(KARAKTER_META);
assert.equal(tumKarakterler.length, 8);
for (const k of tumKarakterler) {
  const b = GECE_KAPISI_BELGELER[k];
  for (const mod of ['insan', 'taklit']) {
    const d = b?.[mod];
    assert.ok(d && d.baslik && d.celiskiButon && d.celiskiSonuc, `Eksik belge: ${k} (${mod})`);
    assert.ok(d.satirlar.some((s) => s.celiski === true), `Çelişki/kanıt satırı yok: ${k} (${mod})`);
  }
  assert.ok(GECE_KAPISI_BEKLEME[k]?.insan && GECE_KAPISI_BEKLEME[k]?.taklit, `Eksik bekleme tepkisi: ${k}`);
  assert.ok(fs.existsSync(`img/sahne/konusma/${KARAKTER_META[k].portre}.webp`), `Eksik portre: ${k}`);
  if (k !== 'selim') {
    assert.ok(GECE_KAPISI_CAPRAZ[k]?.soru && GECE_KAPISI_CAPRAZ[k]?.insan && GECE_KAPISI_CAPRAZ[k]?.taklit, `Eksik çapraz sorgu: ${k}`);
  }
}
const sinemaMod = await import('../assets/tools/oyun-sinema.js');
assert.equal(typeof sinemaMod.konusmaSesCal, 'function');
assert.equal(typeof sinemaMod.gerilimAyarla, 'function');
assert.equal(typeof sinemaMod.kapiRitmiCal, 'function');
assert.equal(typeof sinemaMod.surguSesiCal, 'function');
assert.equal(typeof sinemaMod.kibritSesiCal, 'function');
assert.equal(typeof sinemaMod.miriltiKonus, 'function');
assert.ok(fs.existsSync('assets/vendor/babble.min.mjs'), 'Eksik @gitchad/babble vendor paketi');

function oynaGece(kararlar, { geceIndeks = 4, ikinciGece = false, ocaktaKov = null, kadro = null } = {}) {
  const st = new inkjs.Compiler(GECE_KAPISI_INK).Compile();
  const dag = rastgeleGeceSec(geceIndeks, ikinciGece, 0, kadro);
  st.variablesState['ikinci_gece'] = dag.ikinciGece;
  st.variablesState['yaniltici'] = dag.yaniltici.id;
  st.variablesState['kapi2_kim'] = dag.kapi2;
  st.variablesState['kapi3_kim'] = dag.kapi3;
  st.variablesState['kapi4_kim'] = dag.kapi4;
  st.variablesState['selim_taklit'] = dag.selim;
  st.variablesState['zubeyde_taklit'] = dag.zubeyde;
  st.variablesState['bekir_taklit'] = dag.bekir;
  st.variablesState['yusuf_taklit'] = dag.yusuf;
  st.variablesState['hanci_taklit'] = dag.hanci;
  const etiketler = [];
  const ilerle = () => {
    while (st.canContinue) {
      st.Continue();
      if (st.currentTags?.length) etiketler.push(...st.currentTags);
    }
  };
  ilerle();
  st.ChooseChoiceIndex(0); // ilk kapıya yaklaş
  ilerle();
  for (const al of kararlar) {
    const ocakDon = st.currentChoices.findIndex((c) => c.text.includes('nöbetine dön'));
    if (ocakDon >= 0) {
      const kovIdx = ocaktaKov ? st.currentChoices.findIndex((c) => c.text.includes(ocaktaKov)) : -1;
      st.ChooseChoiceIndex(kovIdx >= 0 ? kovIdx : ocakDon);
      ilerle();
    }
    const idx = st.currentChoices.findIndex((c) => (al ? c.text.includes('Sürgüyü çek') : c.text.includes('Sürgüyü it')));
    assert.ok(idx >= 0, 'Kapı kararı bulunamadı: ' + st.currentChoices.map((c) => c.text).join(' | '));
    st.ChooseChoiceIndex(idx);
    ilerle();
  }
  const son = etiketler.find((t) => t.startsWith('SON:'));
  assert.ok(son, 'Son etiketi üretilmeli');
  return son.slice(4);
}

// Tüm 6 rastgele gece kombinasyonunda yalnızca insanları almak Şafak Tanığı vermeli
for (let i = 0; i < GECE_KOMBINASYONLARI.length; i++) {
  const kararlar = GECE_KOMBINASYONLARI[i].map((taklit) => !taklit);
  assert.equal(oynaGece(kararlar, { geceIndeks: i }), 'Şafak Tanığı', `Kombinasyon ${i} Şafak Tanığı vermeli`);
}
// Klasik kadro 4 son + Ocak Odası kovma + 2. Gece 5. son
const klasik = { kapi2: 'zubeyde', kapi3: 'bekir', kapi4: 'yusuf' };
const yeniKadro = { kapi2: 'dervis', kapi3: 'kenan', kapi4: 'leyla' };
assert.equal(oynaGece([true, false, true, false], { geceIndeks: 4, kadro: klasik }), 'Şafak Tanığı');
assert.equal(oynaGece([false, false, false, false], { geceIndeks: 4, kadro: klasik }), 'Boş Ocak');
assert.equal(oynaGece([false, true, true, false], { geceIndeks: 4, kadro: klasik }), 'Kanlı Eşik');
assert.equal(oynaGece([false, true, false, false], { geceIndeks: 4, kadro: klasik }), 'İçerideki Ses');
assert.equal(oynaGece([true, true, true, false], { geceIndeks: 4, kadro: klasik, ocaktaKov: 'Zübeyde' }), 'Şafak Tanığı');
// Yeni 3 karakter (Derviş, Kenan, Leyla) uçtan uca + Ocak Odası Derviş kovma + 2. Gece
assert.equal(oynaGece([true, false, true, false], { geceIndeks: 4, kadro: yeniKadro }), 'Şafak Tanığı');
assert.equal(oynaGece([true, true, true, false], { geceIndeks: 4, kadro: yeniKadro, ocaktaKov: 'Derviş' }), 'Şafak Tanığı');
assert.equal(oynaGece([false, true, true, false], { geceIndeks: 4, kadro: yeniKadro }), 'Kanlı Eşik');
assert.equal(oynaGece([true, false, true, false, false], { geceIndeks: 4, ikinciGece: true, kadro: yeniKadro }), 'Geçidin Yeni Hancısı');

// 5. Kenney & Ambient CC0 ses dosyaları mevcut
for (const ses of ['book_flip_2.ogg', 'book_close.ogg', 'creak_1.ogg', 'door_open_1.ogg', 'door_close_1.ogg', 'ambient_wind.ogg', 'ambient_fire.ogg']) {
  assert.ok(fs.existsSync('assets/audio/' + ses), `Eksik CC0 ses dosyası: ${ses}`);
}

console.log('test-vendor-motorlar: OK (PixiJS v8, inkjs + Gece Kapisi 4 son, Rive v2.24, 13 game-icons, 5 Kenney CC0 foley)');
