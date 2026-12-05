import { pf2eSuz, esc } from '../../assets/tools/pf2e.js';
import { hizliZarBagla } from '../../assets/tools/hizli-zar.js';

const $ = (id) => document.getElementById(id);
const r20 = () => 1 + Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) * 20);
hizliZarBagla(document);

// ---- 4 Adımlı İnteraktif PF2e Öğrenme Simülasyonu ----
const sahne = $('pf-sim-sahne');
let adim = 1;
let eylemKalan = 3;
let eylemGecmis = [];
let mapSayac = 0;
let cevikSilah = false;
let kritikBuff = 0;
let kusatmaAktif = false;

function adimCiz() {
  for (const b of document.querySelectorAll('[data-pf-adim]')) {
    const ok = Number(b.dataset.pfAdim) === adim;
    b.className = 'btn ' + (ok ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', ok ? 'true' : 'false');
  }
  if (adim === 1) {
    const dolu = 3 - eylemKalan;
    sahne.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div><b>Adım 1 · Üç Eylem Ekonomisi</b><p class="t-small muted" style="margin:4px 0 0;">Turunda toplam 3 eylem elmasın (◆◆◆) var. İstediğin sırayla harca!</p></div>
        <div class="pf-elmaslar" aria-label="Kalan eylem: ${eylemKalan}/3">
          ${[0, 1, 2].map((i) => `<span class="pf-elmas${i < dolu ? ' dolu' : ''}"></span>`).join('')}
          <span class="t-small" style="margin-left:8px;font-weight:700;">Kalan: ${eylemKalan}/3 ◆</span>
        </div>
      </div>
      <div class="btn-row">
        <button type="button" class="btn btn--secondary" data-eylem="Yürü (7,5 m):1" ${eylemKalan < 1 ? 'disabled' : ''}>Yürü (◆)</button>
        <button type="button" class="btn btn--secondary" data-eylem="Kılıç Saldırısı:1" ${eylemKalan < 1 ? 'disabled' : ''}>Saldır (◆)</button>
        <button type="button" class="btn btn--secondary" data-eylem="Kalkan Kaldır (+2 ZS):1" ${eylemKalan < 1 ? 'disabled' : ''}>Kalkan Kaldır (◆)</button>
        <button type="button" class="btn btn--secondary" data-eylem="Büyü Yap (Ateş Oku):2" ${eylemKalan < 2 ? 'disabled' : ''}>Büyü Yap (◆◆)</button>
        <button type="button" class="btn btn--primary" data-eylem="reset">Yeni Tur ↺</button>
      </div>
      <div class="pf-log">${eylemGecmis.length ? '<b>Bu turdaki hamlelerin:</b> ' + eylemGecmis.join(' → ') + (eylemKalan === 0 ? ' — <b>Tur bitti!</b> Gördüğün gibi hareket, saldırı ve büyü aynı havuzu paylaşır.' : '') : 'Bir eyleme tıkla ve elmasların nasıl dolduğunu gör.'}</div>`;
  } else if (adim === 2) {
    const ceza = mapSayac === 0 ? 0 : mapSayac === 1 ? (cevikSilah ? -4 : -5) : (cevikSilah ? -8 : -10);
    sahne.innerHTML = `
      <div><b>Adım 2 · Çoklu Saldırı Cezası (MAP)</b><p class="t-small muted" style="margin:4px 0 0;">Hedef: Goblin (ZS 16). Temel saldırı bonusun +7. Aynı turda üst üste saldırmayı dene:</p></div>
      <div class="btn-row">
        <button type="button" class="btn ${!cevikSilah ? 'btn--primary' : 'btn--secondary'}" data-map-silah="normal">Uzun Kılıç (0 / -5 / -10)</button>
        <button type="button" class="btn ${cevikSilah ? 'btn--primary' : 'btn--secondary'}" data-map-silah="cevik">Hançer · Çevik (0 / -4 / -8)</button>
        <button type="button" class="btn btn--primary" data-map-at="1">${mapSayac + 1}. Saldırıyı At (d20 ${7 + ceza >= 0 ? '+' + (7 + ceza) : 7 + ceza})</button>
        <button type="button" class="btn btn--secondary" data-map-reset="1">Turu Sıfırla</button>
      </div>
      <div class="pf-log" id="pf-map-log">1. saldırıda ceza yoktur (+7). 2. ve 3. saldırılarda ceza büyüdüğü için 3. eylemde kalkan kaldırmak veya hareket etmek genelde daha akıllıdır.</div>`;
  } else if (adim === 3) {
    sahne.innerHTML = `
      <div><b>Adım 3 · ±10 Kritik Kuralı (4 Başarı Derecesi)</b><p class="t-small muted" style="margin:4px 0 0;">Zorluk 15, temel bonusun +6. Takım arkadaşından +1 veya +2 bonus aldığında kritik ihtimalinin nasıl büyüdüğünü dene:</p></div>
      <div class="btn-row">
        <button type="button" class="btn ${kritikBuff === 0 ? 'btn--primary' : 'btn--secondary'}" data-kb="0">Bonussuz (+6)</button>
        <button type="button" class="btn ${kritikBuff === 1 ? 'btn--primary' : 'btn--secondary'}" data-kb="1">Ozan Şarkısı (+7)</button>
        <button type="button" class="btn ${kritikBuff === 2 ? 'btn--primary' : 'btn--secondary'}" data-kb="2">Kuşatma + Şarkı (+8)</button>
        <button type="button" class="btn btn--primary" data-k-at="1">d20 + ${6 + kritikBuff} At!</button>
      </div>
      <div class="pf-derece-bar" aria-label="4 Başarı Derecesi çubuğu">
        <span>Kritik Hata (≤5)</span><span>Başarısız (6–14)</span><span>Başarı (15–24)</span><span>Kritik! (25+)</span>
        <div class="pf-pin" id="pf-pin" style="left:50%;opacity:.35;"></div>
      </div>
      <div class="pf-log" id="pf-k-log">Zar at düğmesine bas: hedefin 10 üstüne çıkarsan (25+) zarda 20 gelmese bile <b>Kritik Başarı</b> yaparsın!</div>`;
  } else {
    const zs = kusatmaAktif ? 14 : 16;
    sahne.innerHTML = `
      <div><b>Adım 4 · Kuşatma (Off-Guard) Taktiği</b><p class="t-small muted" style="margin:4px 0 0;">Düşmanı iki taraftan sıkıştırdığında <b>Savunmasız (Off-Guard)</b> olur ve Zırh Sınıfı 2 düşer!</p></div>
      <div class="pf-arena">
        <div class="pf-kare kahraman">Savaşçı<br><span class="t-small muted">Önde</span></div>
        <div class="pf-kare dusman">Goblin<br><span class="t-small">ZS ${zs}${kusatmaAktif ? ' (-2!)' : ''}</span></div>
        <div class="pf-kare ${kusatmaAktif ? 'kusatma' : ''}">${kusatmaAktif ? 'Düzenbaz<br><span class="t-small">Arkada · Kuşattı!</span>' : 'Boş Kare<br><span class="t-small muted">Kuşatma yok</span>'}</div>
      </div>
      <div class="btn-row">
        <button type="button" class="btn btn--primary" data-kusat="1">${kusatmaAktif ? 'Kuşatmadan Çık' : 'Düzenbazla Kuşatmaya Geç (◆)'}</button>
        <button type="button" class="btn btn--secondary" data-kusat-at="1">Goblin'e Saldır (d20+7 vs ZS ${zs})</button>
      </div>
      <div class="pf-log" id="pf-kusat-log">${kusatmaAktif ? 'Goblin artık <b>Savunmasız (ZS 14)</b>! Hem isabet şansın hem de Kritik (+10) şansın %10 arttı.' : 'Kuşatmaya geçerek Goblin\'in Zırh Sınıfını 16\'dan 14\'e düşür.'}</div>`;
  }
}

$('pf-sim')?.addEventListener('click', (e) => {
  const aBtn = e.target.closest('[data-pf-adim]');
  if (aBtn) { adim = Number(aBtn.dataset.pfAdim); adimCiz(); return; }
  const eBtn = e.target.closest('[data-eylem]');
  if (eBtn) {
    const v = eBtn.dataset.eylem;
    if (v === 'reset') { eylemKalan = 3; eylemGecmis = []; }
    else {
      const [ad, bedel] = v.split(':');
      const b = Number(bedel);
      if (eylemKalan >= b) { eylemKalan -= b; eylemGecmis.push(`${ad} (${'◆'.repeat(b)})`); }
    }
    adimCiz(); return;
  }
  const ms = e.target.closest('[data-map-silah]');
  if (ms) { cevikSilah = ms.dataset.mapSilah === 'cevik'; mapSayac = 0; adimCiz(); return; }
  if (e.target.closest('[data-map-reset]')) { mapSayac = 0; adimCiz(); return; }
  if (e.target.closest('[data-map-at]')) {
    const ceza = mapSayac === 0 ? 0 : mapSayac === 1 ? (cevikSilah ? -4 : -5) : (cevikSilah ? -8 : -10);
    const z = r20();
    const top = z + 7 + ceza;
    const sonuc = top >= 26 ? 'KRİTİK İSABET!' : top >= 16 ? 'İsabet!' : 'Iskaladı!';
    mapSayac = Math.min(2, mapSayac + 1);
    adimCiz();
    const log = $('pf-map-log');
    if (log) log.innerHTML = `<b>Saldırı sonucu:</b> Zar <b>${z}</b> + 7${ceza < 0 ? ` ${ceza}` : ''} = <b>${top}</b> (Zırh Sınıfı 16) → <b>${sonuc}</b>`;
    return;
  }
  const kb = e.target.closest('[data-kb]');
  if (kb) { kritikBuff = Number(kb.dataset.kb); adimCiz(); return; }
  if (e.target.closest('[data-k-at]')) {
    const z = r20();
    const bonus = 6 + kritikBuff;
    const top = z + bonus;
    let deg = top >= 25 ? 3 : top >= 15 ? 2 : top > 5 ? 1 : 0;
    let not = '';
    if (z === 20 && deg < 3) { deg++; not = ' (Zarda 20 geldiği için sonuç bir kademe yükseldi!)'; }
    if (z === 1 && deg > 0) { deg--; not = ' (Zarda 1 geldiği için sonuç bir kademe düştü!)'; }
    const etiketler = ['Kritik Başarısızlık', 'Başarısızlık', 'Başarı', 'KRİTİK BAŞARI!'];
    const sol = Math.max(4, Math.min(96, Math.round((top / 30) * 100)));
    const pin = $('pf-pin');
    if (pin) { pin.style.left = sol + '%'; pin.style.opacity = '1'; }
    const log = $('pf-k-log');
    if (log) log.innerHTML = `Zar <b>${z}</b> + ${bonus} = <b>${top}</b> (Zorluk 15) → <b>${etiketler[deg]}</b>${not}`;
    return;
  }
  if (e.target.closest('[data-kusat]')) { kusatmaAktif = !kusatmaAktif; adimCiz(); return; }
  if (e.target.closest('[data-kusat-at]')) {
    const zs = kusatmaAktif ? 14 : 16;
    const z = r20();
    const top = z + 7;
    const sonuc = top >= zs + 10 ? 'KRİTİK BAŞARI!' : top >= zs ? 'İsabet!' : 'Iskaladı!';
    const log = $('pf-kusat-log');
    if (log) log.innerHTML = `Zar <b>${z}</b> + 7 = <b>${top}</b> (Zırh Sınıfı ${zs}) → <b>${sonuc}</b>${kusatmaAktif && top >= 14 && top < 16 ? ' — Kuşatma olmasaydı ıskalayacaktın!' : kusatmaAktif && top >= 24 && top < 26 ? ' — Kuşatma sayesinde KRİTİK oldu!' : ''}`;
  }
});
adimCiz();

// ---- Tıklanabilir Örnekli 30 Terim Listesi ----
const ORNEK_U = (t) => {
  const k = t.en.toLowerCase();
  if (k.includes('three-action')) return 'Örnek: Turunda 1 eylemle düşmana yürü (◆), 1 eylemle saldır (◆), 3. eylemle kalkanını kaldır (◆).';
  if (k.includes('multiple attack')) return 'Örnek: 1. kılıç darbesi +7, 2. darbe +2 (-5), 3. darbe -3 (-10) ile atılır.';
  if (k.includes('four degrees') || k.includes('natural')) return 'Örnek: Zorluğu 15 olan bir denemede toplamda 25\'e ulaşırsan zarda 20 gelmese bile Kritik Başarı sayılır.';
  if (k.includes('off-guard')) return 'Örnek: İki oyuncu bir düşmanı karşıt taraflardan kuşattığında düşman Savunmasız kalır ve Zırh Sınıfı 2 düşer.';
  if (k.includes('hero point')) return 'Örnek: Kritik bir kurtarma zarında 2 attığında 1 Kahramanlık Puanı harcayıp zarı baştan atarsın.';
  if (k.includes('medicine') || k.includes('treat')) return 'Örnek: Savaştan sonra 10 dakikalık molada Tıp denemesiyle (Zorluk 15) takım arkadaşının 2d8 canını yenilersin.';
  return `Masada kullanım: "${t.tr}" (${t.en}) kuralı devreye girdiğinde ${t.aciklama.charAt(0).toLowerCase() + t.aciklama.slice(1)}`;
};

let acikEn = null;
function ciz() {
  const liste = pf2eSuz($('pf-ara').value);
  $('pf-sayac').textContent = `${liste.length} terim gösteriliyor. Detay ve masa örneği için herhangi birine tıkla.`;
  $('pf-liste').innerHTML = liste.length
    ? liste.map((t) => {
        const acik = acikEn === t.en;
        return `<li class="pf-terim-kart" data-pf-terim="${esc(t.en)}">
          <span class="rows__name">${esc(t.tr)}</span>
          <p>${esc(t.aciklama)}${acik ? `<span class="pf-terim-ornek" style="display:block;"><b>Masa Örneği:</b> ${esc(ORNEK_U(t))} <button type="button" class="hz-chip" data-hz-zar="1d20+6" data-hz-ad="PF2e · ${esc(t.tr)}">Örnek d20+6 At</button></span>` : ''}</p>
          <span class="rows__value">${esc(t.en)}</span>
        </li>`;
      }).join('')
    : '<li><span class="rows__name">Eşleşme yok</span><p>Farklı bir sözcükle tekrar ara.</p><span class="rows__value">0</span></li>';
}

$('pf-liste').addEventListener('click', (e) => {
  if (e.target.closest('[data-hz-zar]')) return;
  const li = e.target.closest('[data-pf-terim]');
  if (!li) return;
  acikEn = acikEn === li.dataset.pfTerim ? null : li.dataset.pfTerim;
  ciz();
});
$('pf2e-form').addEventListener('input', ciz);
$('pf2e-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
ciz();
