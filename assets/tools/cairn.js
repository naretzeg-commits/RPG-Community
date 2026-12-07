// Cairn (CC BY-SA 4.0, Yochai Gal) 10 saniyelik karakter üretici.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

const ADLAR = ['Ayla', 'Boran', 'Cem', 'Defne', 'Eren', 'Fırat', 'Gökçe', 'Hakan', 'Irmak', 'Kaan', 'Lale', 'Mert', 'Nehir', 'Ozan', 'Pınar', 'Tuna'];
const GECMISLER = ['Simyacı çırağı', 'Kervan koruyucusu', 'Oduncu', 'Tuz toplayıcı', 'Eski nöbetçi', 'Mezar kazıcı', 'Bitki toplayıcı', 'Demirci kalfası', 'Kâtip', 'Avcı'];
const SILAHLAR = ['Hançer (d6)', 'Mızrak (d8, iri)', 'El baltası (d6)', 'Uzun kılıç (d8)', 'Kısa yay (d6, iri)', 'Demir topuz (d6)'];
const ZIRHLAR = ['Zırhsız (0 Zırh)', 'Yün ceket (1 Zırh)', 'Zincir gömlek (2 Zırh, iri)', 'Deri yelek ve kalkan (2 Zırh)'];
const ESYALAR = ['Meşale (3 adet)', '15 m halat', 'Tebeşir ve mum', 'Demir levye', 'Kuru kumanya (3 gün)', 'Şifalı ot kesesi', 'Çelik ayna', 'Büyük çuval', 'Çakmaktaşı ve kav', 'Düdük'];
const OZELLIKLER = ['Yüzünde eski bir yara izi var', 'Hep alçak sesle söyleyerek konuşur', 'Sol elinde gümüş bir yüzük taşır', 'Yüksek yerlerden çekinir', 'Karanlıkta şarkı mırıldanır', 'Not defterini yanından ayırmaz'];

const d = (n, rng) => Math.floor(rng() * n) + 1;
const roll3d6 = (rng) => d(6, rng) + d(6, rng) + d(6, rng);
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

export function cairnUret(rng = Math.random) {
  const esyaHavuz = [...ESYALAR];
  const sec = () => esyaHavuz.splice(Math.floor(rng() * esyaHavuz.length), 1)[0];
  return {
    ad: pick(ADLAR, rng),
    gecmis: pick(GECMISLER, rng),
    guc: roll3d6(rng),
    cev: roll3d6(rng),
    ira: roll3d6(rng),
    kp: d(6, rng),
    altin: roll3d6(rng),
    silah: pick(SILAHLAR, rng),
    zirh: pick(ZIRHLAR, rng),
    esya: [sec(), sec(), sec(), sec()],
    ozellik: pick(OZELLIKLER, rng),
  };
}

export function cairnMetin(c) {
  return [
    `${c.ad} — ${c.gecmis} (Cairn)`,
    `GÜÇ: ${c.guc} | ÇEV: ${c.cev} | İRA: ${c.ira} | Koruma Puanı (KP): ${c.kp} | Altın: ${c.altin}`,
    `Silah: ${c.silah} | Zırh: ${c.zirh}`,
    `Çanta (10 yuva): ${c.esya.join(', ')}`,
    `Ayırt edici özellik: ${c.ozellik}`,
  ].join('\n');
}

export function cairnHtml(c) {
  return `<article class="rapor">
<h1>${esc(c.ad)} <small>(${esc(c.gecmis)})</small></h1>
<p><b>GÜÇ:</b> ${c.guc} · <b>ÇEV:</b> ${c.cev} · <b>İRA:</b> ${c.ira} · <b>Koruma Puanı (KP):</b> ${c.kp} · <b>Altın:</b> ${c.altin}</p>
<h2>Ekipman (10 envanter yuvası)</h2>
<ul>
  <li><b>Silah:</b> ${esc(c.silah)}</li>
  <li><b>Zırh:</b> ${esc(c.zirh)}</li>
  ${c.esya.map((e) => `<li>${esc(e)}</li>`).join('')}
</ul>
<h2>Kısa not</h2>
<p>${esc(c.ozellik)}</p>
<p><small>Cairn (Yochai Gal, CC BY-SA 4.0) kurallarına uygundur. Saldırılar otomatik isabet eder; hasar önce KP'den, sonra GÜÇ'ten düşer.</small></p>
</article>`;
}
