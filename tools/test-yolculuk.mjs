import assert from 'node:assert/strict';
import { ARAZILER, MEVSIMLER, yolculukUret, yolculukSvg, yolculukHtml, yolculukMetin } from '../assets/tools/yolculuk.js';

assert.equal(ARAZILER.length, 4);
assert.equal(MEVSIMLER.length, 4);

const y = yolculukUret({ arazi: ARAZILER[1], mevsim: MEVSIMLER[3], km: 100, kisi: 4, rng: () => 0.1 });
assert.equal(y.arazi, 'Dağ Geçidi');
assert.ok(y.toplamGun >= 3, 'Dağ geçidinde 100 km en az 3 gün sürmeli');
assert.ok(y.toplamSu > 0 && y.toplamKumanya === y.toplamGun * 4);
assert.ok(y.yonZD >= 14, 'Dağ geçidi yön bulma ZD >= 14');
assert.ok(yolculukSvg(y).includes('<svg'));
assert.ok(yolculukHtml(y).includes('<article class="rapor">'));
assert.ok(yolculukMetin(y).includes('Günlük Seyir Defteri'));
console.log('Yolculuk olayları testi geçti');
