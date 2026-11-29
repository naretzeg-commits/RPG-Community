const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const [harita, efData] = await Promise.all([
  fetch('../../data/turkiye-iller.json').then((r) => r.json()),
  fetch('../../data/efsaneler.json').then((r) => r.json()),
]);

// İl merkezleri: yol verisinin sınır kutusunun ortası
const merkez = new Map();
const ad = new Map();
for (const i of harita.iller) {
  const s = (i.d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let k = 0; k + 1 < s.length; k += 2) { x0 = Math.min(x0, s[k]); x1 = Math.max(x1, s[k]); y0 = Math.min(y0, s[k + 1]); y1 = Math.max(y1, s[k + 1]); }
  merkez.set(i.plaka, [(x0 + x1) / 2, (y0 + y1) / 2]);
  ad.set(i.plaka, i.ad);
}

// İl başına efsaneler
const efsaneIl = new Map();
for (const e of efData.efsaneler) efsaneIl.set(e.il, [...(efsaneIl.get(e.il) ?? []), e]);
const iller = [...efsaneIl.keys()].sort((a, b) => ad.get(a).localeCompare(ad.get(b), 'tr'));

$('yl-bas').innerHTML = iller.map((p) => `<option value="${p}">${esc(ad.get(p))}</option>`).join('');
$('yl-bit').innerHTML = iller.map((p) => `<option value="${p}">${esc(ad.get(p))}</option>`).join('');
$('yl-bas').value = iller.includes(33) ? 33 : iller[0];
$('yl-bit').value = iller.includes(65) ? 65 : iller[iller.length - 1];

const SORULAR = [
  'Bu efsane burada gerçekten yaşandıysa yerliler yolculardan ne bekler?',
  'Yol bu noktada ikiye ayrılıyor: efsaneyi bilen kılavuz mu tutarsınız, yoksa kendi başınıza mı?',
  'Köylülerin anlattığı sürüm, ilk duyduğunuzdan nasıl ayrışıyor? Hangisine inanırsınız?',
  'Buradan geçmek bir bedel istiyorsa, bu bedel nedir?',
  'Efsanenin tanığı olan biri sizi bekliyor. Ona ne sorarsınız?',
  'Bu yerin efsanesini kimse hatırlamaz hâle gelirse ne değişir?',
];

// Rota: başlangıç ile varış arasındaki doğruya yakın, efsanesi olan iller
function rotaBul(bas, bit) {
  const [ax, ay] = merkez.get(bas), [bx, by] = merkez.get(bit);
  const dx = bx - ax, dy = by - ay, uzun = Math.hypot(dx, dy) || 1;
  const adaylar = [];
  for (const p of iller) {
    if (p === bas || p === bit) continue;
    const [px, py] = merkez.get(p);
    const t = ((px - ax) * dx + (py - ay) * dy) / (uzun * uzun);
    if (t <= 0.05 || t >= 0.95) continue;
    const sapma = Math.abs((px - ax) * dy - (py - ay) * dx) / uzun;
    if (sapma <= uzun * 0.22) adaylar.push({ p, t, sapma });
  }
  adaylar.sort((a, b) => a.sapma - b.sapma);
  const secilen = adaylar.slice(0, 4).sort((a, b) => a.t - b.t).map((a) => a.p);
  return [bas, ...secilen, bit];
}

function ciz(bas, bit) {
  const rota = bas === bit ? [bas] : rotaBul(bas, bit);
  const nokta = rota.map((p) => merkez.get(p));
  const yollar = harita.iller.map((i) => `<path class="${efsaneIl.has(i.plaka) ? 'var' : ''}${rota.includes(i.plaka) ? ' secili' : ''}" d="${i.d}"/>`).join('');
  const cizgi = nokta.length > 1 ? `<polyline points="${nokta.map((n) => n.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round"/>` : '';
  const daire = nokta.map((n, i) => `<g><circle cx="${n[0]}" cy="${n[1]}" r="13" fill="#e4002b" stroke="#fff" stroke-width="2"/><text x="${n[0]}" y="${n[1] + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${i + 1}</text></g>`).join('');
  $('yl-harita').innerHTML = yollar + cizgi + daire;
  $('yl-ozet').textContent = `${ad.get(rota[0])} ile ${ad.get(rota[rota.length - 1])} arası, ${rota.length} durak.`;
  $('yl-liste').innerHTML = rota.map((p, i) => {
    const e = efsaneIl.get(p)[(i) % efsaneIl.get(p).length];
    const bestiyer = e.bestiyer ? `<p><a class="link" href="../../bestiyer/${esc(e.bestiyer)}/">Bestiyerde ilgili varlık</a></p>` : '';
    const ayrisma = e.not ? `<p class="t-small muted"><b>Kaynaklar ayrışıyor.</b> ${esc(e.not)}</p>` : '';
    return `<li class="yol-durak"><span class="yol-no" aria-hidden="true">${i + 1}</span><div><h3>${esc(ad.get(p))}: ${esc(e.baslik)}</h3><p class="t-small muted">${esc(e.yer)}</p><p>${esc(e.ozet)}</p>${ayrisma}<p class="yol-soru"><b>Masa sorusu.</b> ${esc(SORULAR[(i + p) % SORULAR.length])}</p>${bestiyer}<p class="t-small muted">Kaynak: <a class="link" href="${esc(e.kaynak)}" rel="noopener">${esc(e.kaynakAd)}</a></p></div></li>`;
  }).join('');
}

$('yl-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ciz(Number($('yl-bas').value), Number($('yl-bit').value)); });
$('yl-rastgele').addEventListener('click', () => {
  let a, b, n = 0;
  do {
    a = iller[Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32 * iller.length)];
    b = iller[Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32 * iller.length)];
    n++;
  } while ((a === b || Math.hypot(merkez.get(a)[0] - merkez.get(b)[0], merkez.get(a)[1] - merkez.get(b)[1]) < 260) && n < 200);
  $('yl-bas').value = a; $('yl-bit').value = b;
  ciz(a, b);
});
$('yl-yazdir').addEventListener('click', () => window.print());
ciz(Number($('yl-bas').value), Number($('yl-bit').value));
