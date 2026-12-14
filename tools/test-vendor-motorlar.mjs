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

// 4. Gece Kapısı (inkjs) 6 rastgele gece, 2. Gece (Kayıp Hancı), Ocak Odası, 5 son ve 10 belge varyantı doğrulanır
const { GECE_KAPISI_INK, GECE_KAPISI_BELGELER, GECE_KAPISI_CAPRAZ, GECE_KAPISI_BEKLEME, GECE_KOMBINASYONLARI, YANILTICI_ISARETLER, rastgeleGeceSec } = await import('../assets/tools/gece-kapisi-ink.js');
assert.equal(GECE_KOMBINASYONLARI.length, 6);
assert.equal(YANILTICI_ISARETLER.length, 3);
for (const v of [2, 3, 4, 5]) {
  assert.ok(GECE_KAPISI_CAPRAZ[v]?.soru && GECE_KAPISI_CAPRAZ[v]?.insan && GECE_KAPISI_CAPRAZ[v]?.taklit, `Eksik çapraz sorgu: vakit ${v}`);
}
for (const v of [1, 2, 3, 4, 5]) {
  assert.ok(GECE_KAPISI_BEKLEME[v]?.insan && GECE_KAPISI_BEKLEME[v]?.taklit, `Eksik bekleme tepkisi: vakit ${v}`);
}
for (const v of [1, 2, 3, 4, 5]) {
  const b = GECE_KAPISI_BELGELER[v];
  for (const mod of ['insan', 'taklit']) {
    const d = b?.[mod];
    assert.ok(d && d.baslik && d.celiskiButon && d.celiskiSonuc, `Eksik belge: vakit ${v} (${mod})`);
    assert.ok(d.satirlar.some((s) => s.celiski === true), `Çelişki/kanıt satırı yok: vakit ${v} (${mod})`);
  }
}
const sinemaMod = await import('../assets/tools/oyun-sinema.js');
assert.equal(typeof sinemaMod.konusmaSesCal, 'function');
assert.equal(typeof sinemaMod.gerilimAyarla, 'function');
assert.equal(typeof sinemaMod.kapiRitmiCal, 'function');

function oynaGece(kararlar, { geceIndeks = 4, ikinciGece = false, ocaktaKov = null } = {}) {
  const st = new inkjs.Compiler(GECE_KAPISI_INK).Compile();
  const dag = rastgeleGeceSec(geceIndeks, ikinciGece, 0);
  st.variablesState['ikinci_gece'] = dag.ikinciGece;
  st.variablesState['yaniltici'] = dag.yaniltici.id;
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
    // Ocak Odası arası geldiyse kov veya nöbete dön
    const ocakDon = st.currentChoices.findIndex((c) => c.text.includes('nöbetine dön'));
    if (ocakDon >= 0) {
      const kovIdx = ocaktaKov ? st.currentChoices.findIndex((c) => c.text.includes(ocaktaKov)) : -1;
      st.ChooseChoiceIndex(kovIdx >= 0 ? kovIdx : ocakDon);
      ilerle();
    }
    const idx = st.currentChoices.findIndex((c) => (al ? c.text.includes('içeri al') : c.text.includes('kilitle') || c.text.includes('Kilitle')));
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
// Varsayılan dağılımda (Zübeyde + Yusuf taklitçi, indeks 4) tüm 4 son doğrulanır
assert.equal(oynaGece([true, false, true, false], { geceIndeks: 4 }), 'Şafak Tanığı');
assert.equal(oynaGece([false, false, false, false], { geceIndeks: 4 }), 'Boş Ocak');
assert.equal(oynaGece([false, true, true, false], { geceIndeks: 4 }), 'Kanlı Eşik');
assert.equal(oynaGece([false, true, false, false], { geceIndeks: 4 }), 'İçerideki Ses');
// Ocak Odası: yanlışlıkla içeri alınan taklitçi Zübeyde'yi kovarak Şafak Tanığı kurtarılabilir!
assert.equal(oynaGece([true, true, true, false], { geceIndeks: 4, ocaktaKov: 'Zübeyde' }), 'Şafak Tanığı');
// 2. Gece: Kayıp Hancı (5 kapı) -> Geçidin Yeni Hancısı sonu
assert.equal(oynaGece([true, false, true, false, false], { geceIndeks: 4, ikinciGece: true }), 'Geçidin Yeni Hancısı');

// 5. Kenney CC0 foley ses dosyaları mevcut
for (const ses of ['book_flip_2.ogg', 'book_close.ogg', 'creak_1.ogg', 'door_open_1.ogg', 'door_close_1.ogg']) {
  assert.ok(fs.existsSync('assets/audio/' + ses), `Eksik CC0 ses dosyası: ${ses}`);
}

console.log('test-vendor-motorlar: OK (PixiJS v8, inkjs + Gece Kapisi 4 son, Rive v2.24, 13 game-icons, 5 Kenney CC0 foley)');
