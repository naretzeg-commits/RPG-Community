import { IRKLAR, SINIFLAR, GECMISLER, ALT_SINIFLAR, BECERILER, YETENEKLER, bul, standartDagit, rastgeleDagit, rastgeleGirdi, karakterHesapla, karakterHtml, karakterMetni } from '../../assets/tools/karakter.js';
import { EKIPMAN, buyuSecenekleri } from '../../assets/tools/karakter-ekipman.js';
import { RENK, satirlaraBol, zeminCiz, kilimCiz, pngIndir, dosyaAdi } from '../../assets/tools/kart-ciz.js';

import { hizliZarBagla } from '../../assets/tools/hizli-zar.js';
import { oturumaAktar, linkKodla, linkCoz } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
hizliZarBagla($('kk-kagit-wrap'));
const rng = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

$('kk-irk').innerHTML = IRKLAR.map((i) => `<option value="${i.id}">${i.ad}</option>`).join('');
$('kk-sinif').innerHTML = SINIFLAR.map((s) => `<option value="${s.id}">${s.ad}</option>`).join('');
$('kk-gecmis').innerHTML = GECMISLER.map((g) => `<option value="${g.id}">${g.ad}: ${g.beceri.map((b) => BECERILER[b]?.[0] || b).join(', ')}</option>`).join('') + '<option value="ozel">Özel geçmiş: iki beceri kendin seç</option>';
if ($('kk-seviye')) $('kk-seviye').innerHTML = Array.from({ length: 20 }, (_, i) => `<option value="${i + 1}">${i + 1}. Seviye</option>`).join('');
if ($('kk-ek-sinif')) $('kk-ek-sinif').innerHTML = '<option value="">Yok (Tek sınıf)</option>' + SINIFLAR.map((s) => `<option value="${s.id}">${s.ad}</option>`).join('');
const urlParams = new URLSearchParams(location.search);
const urlSinif = urlParams.get('sinif');
const urlAltSinif = urlParams.get('altsinif');
if (urlSinif && SINIFLAR.some((s) => s.id === urlSinif)) $('kk-sinif').value = urlSinif;
function altSinifleriKur(tercih = '') {
  const el = $('kk-altsinif');
  if (!el) return;
  const liste = ALT_SINIFLAR[$('kk-sinif').value] || [];
  el.innerHTML = '<option value="">Seçilmedi (Temel sınıf)</option>' + liste.map((a) => `<option value="${a.id}">${a.ad}</option>`).join('');
  if (tercih && liste.some((a) => a.id === tercih)) el.value = tercih;
}
altSinifleriKur(urlAltSinif || '');
if (urlAltSinif && $('kk-altsinif')?.value === urlAltSinif && $('kk-seviye')) {
  aktifSeviye = 3;
  $('kk-seviye').value = '3';
}
$('kk-puanlar').innerHTML = YETENEKLER.map((y) => `<label class="kk-puan">${y}<input type="number" min="3" max="18" data-y="${y}" value="10"></label>`).join('');

const kutular = (hedef, ad, liste, sinirla) => {
  $(hedef).innerHTML = liste.map((b) => `<label class="kk-kutu"><input type="checkbox" name="${ad}" value="${b}"> ${BECERILER[b] ? BECERILER[b][0] : b}</label>`).join('');
  $(hedef).dataset.sinir = sinirla;
};
const secili = (ad) => [...document.querySelectorAll(`input[name="${ad}"]:checked`)].map((x) => x.value);
const puanlariYaz = (d) => YETENEKLER.forEach((y) => { document.querySelector(`[data-y="${y}"]`).value = d[y]; });

function secenekleriKur() {
  const irk = bul(IRKLAR, $('kk-irk').value), sinif = bul(SINIFLAR, $('kk-sinif').value);
  kutular('kk-sinif-becerileri', 'sb', sinif.sec[1], sinif.sec[0]);
  $('kk-sinif-b').textContent = `Sınıf becerileri: ${sinif.sec[0]} seç`;
  kutular('kk-ozel-becerileri', 'ob', Object.keys(BECERILER), 2);
  kutular('kk-ek-becerileri', 'eb', Object.keys(BECERILER), irk.ekBeceri ?? 0);
  $('kk-serbest').innerHTML = YETENEKLER.filter((y) => y !== 'KAR').map((y) => `<label class="kk-kutu"><input type="checkbox" name="sy" value="${y}"> ${y}</label>`).join('');
  $('kk-serbest').dataset.sinir = irk.serbest ?? 0;
  $('kk-serbest-set').hidden = !irk.serbest;
  $('kk-ek-set').hidden = !irk.ekBeceri;
  $('kk-ozel-set').hidden = $('kk-gecmis').value !== 'ozel';
  // Ekipman: her grup ayrı çerçevede bir radyo grubu, ilk seçenek varsayılan
  const ek = EKIPMAN[sinif.id];
  $('kk-ekipman').innerHTML = (ek.sabit.length ? `<p class="t-small muted">Her zaman: ${esc(ek.sabit.map((x) => x.metin).join('; '))}.</p>` : '')
    + ek.secimler.map((grup, i) => `<div class="kk-ekgrup" role="radiogroup" aria-label="Ekipman seçimi ${i + 1}"><p class="kk-ekgrup__b">Seçim ${i + 1} (birini seç)</p>${grup.map((x, j) => `<label class="kk-kutu"><input type="radio" name="ek${i}" value="${j}"${j === 0 ? ' checked' : ''}> ${esc(x.metin)}</label>`).join('')}</div>`).join('');
  beceriCakismaGuncelle();
  // Büyüler: yalnızca rehberde yeterli büyü listesi olan sınıflar için
  const spec = sinif.buyu ? { ...sinif.buyu, hazirla: sinif.buyu.hazirla ? 3 : null } : null;
  const sec = spec ? buyuSecenekleri(sinif.id, spec) : null;
  $('kk-buyu-set').hidden = !sec;
  if (sec) {
    const satir = (b) => `<label class="kk-kutu" title="${esc(b.ozet)}"><input type="checkbox" name="BNAME" value="${esc(b.en)}"> ${esc(b.tr)}</label>`;
    $('kk-buyu-hile').innerHTML = sec.hile.map((b) => satir(b).replace('BNAME', 'bh')).join('');
    $('kk-buyu-sev1').innerHTML = sec.seviye1.map((b) => satir(b).replace('BNAME', 'bs')).join('');
    $('kk-buyu-hile').dataset.sinir = sinif.buyu.hile;
    $('kk-buyu-sev1').dataset.sinir = 0;
    $('kk-hile-b').textContent = `Hileli büyüler (cantrip): ${sinif.buyu.hile} seç`;
    $('kk-buyu-not').textContent = sinif.buyu.hazirla ? 'Bu sınıf, her gün listesinden büyü hazırlar; ilk günlük hazırlığını seç.' : sinif.buyu.buyuKitabi ? 'Başlangıç büyü kitabına yazacağın büyüleri seç.' : 'Bildiğin büyüleri seç.';
  }
}

function girdi() {
  const buyuAcik = !$('kk-buyu-set').hidden;
  const ekipmanSecim = EKIPMAN[$('kk-sinif').value].secimler.map((_, i) => Number(document.querySelector(`input[name="ek${i}"]:checked`)?.value ?? 0));
  return {
    ekipmanSecim,
    ...(buyuAcik ? { buyuler: { hile: secili('bh'), seviye1: secili('bs') } } : {}),
    ad: $('kk-ad').value, seviye: aktifSeviye, altSinif: $('kk-altsinif')?.value || '', ekSinif: $('kk-ek-sinif')?.value || '', ekSeviye: Number($('kk-ek-seviye')?.value || 0), irk: $('kk-irk').value, sinif: $('kk-sinif').value, gecmis: $('kk-gecmis').value,
    temel: Object.fromEntries(YETENEKLER.map((y) => [y, document.querySelector(`[data-y="${y}"]`).value])),
    serbest: secili('sy'), sinifBecerileri: secili('sb'), ozelBecerileri: secili('ob'), ekBecerileri: secili('eb'),
  };
}
const SINIF_GORSEL = {
  barbar: 'barbar.jpg', ozan: 'ozan.jpg', rahip: 'rahip.jpg', druid: 'druid.jpg',
  savasci: 'savasci.jpg', kesis: 'kesis.jpg', sovalye: 'paladin.jpg', korucu: 'korucu.jpg',
  duzenbaz: 'duzenbaz.jpg', efsuncu: 'efsuncu.jpg', antlasmaci: 'kara-buyucu.jpg', buyucu: 'buyucu.jpg',
};
let son = null;
let aktifSeviye = 1;
let aktifSekme = 'ana';
let canli = { cp: null, gecici: 0, canZari: 1, ilham: false, kons: false, olumB: [false, false, false], olumK: [false, false, false], yuva: [false, false, false, false], durumlar: new Set() };

const AD_HAVUZ = ['Torin Taşyürek', 'Elara Gölge', 'Kaelen Demirkan', 'Mira Akpınar', 'Boran Kızılbalta', 'Sera Yıldızyolu', 'Altan Bozkır', 'Lyra Fırtına'];
function gecmisUret(k) {
  const sec = (a) => a[Math.floor(rng() * a.length)];
  const koken = sec([
    `${k.irk.ad} kökenli bir ${k.sinif.ad} olarak sınır kasabasında büyüdü ve erken yaşta kendi başının çaresine bakmayı öğrendi.`,
    `Eski bir loncada çıraklık yaptıktan sonra ${k.sinif.ad} yolunu seçti; geçmişinden yanında yalnızca eski bir mühür taşıyor.`,
    `Yıllarca yollarda kervanlara eşlik etti, sonunda kendi hikâyesini yazmak için ${k.sinif.ad} olarak yola çıktı.`,
  ]);
  const hedef = sec([
    'Kayıp bir aile yadigârının izini sürüyor ve karşısına çıkan her handa yeni ipuçları topluyor.',
    'Eski bir borcu kapatmadan geri dönmeyeceğine yemin etti; bu yüzden riskli işlerden kaçınmıyor.',
    'Unutulmuş bir harabenin haritasını elinde tutuyor ve güvenebileceği bir grup arıyor.',
  ]);
  const kusur = sec([
    'Tanımadığı insanlara kolay kolay güvenmez ama dostunu asla yarı yolda bırakmaz.',
    'Merakı yüzünden sık sık başını belaya sokar; kilitli kapı görünce duramaz.',
    'Sözünü tutmayı her şeyden üstün görür, bazen kendi zararına olsa bile.',
  ]);
  return `${koken}\n${hedef}\n${kusur}`;
}

const DURUM_LISTE = [
  ['Zehirli', 'Saldırı zarları ve yetenek denemelerinde dezavantaj.'],
  ['Kör', 'Görme gerektiren denemelerde başarısız; saldırıların dezavantajlı, sana yapılan saldırılar avantajlı.'],
  ['Yere Devrilmiş', 'Kalkmak için hareketinin yarısını harcarsın; yakın saldırılar sana avantajlı, uzak saldırılar dezavantajlı.'],
  ['Sersemlemiş', 'Eylem ve tepki kullanamazsın; GÜÇ ve ÇEV kurtarma zarlarında otomatik başarısızsın.'],
  ['Büyülenmiş', 'Seni büyüleyen kişiye saldıramazsın; sana karşı sosyal zarlarda avantajlıdır.'],
  ['Korkmuş', 'Korku kaynağını gördüğün sürece deneme ve saldırıların dezavantajlı; ona yaklaşamazsın.'],
  ['Görünmez', 'Saldırıların avantajlı, sana yapılan saldırılar dezavantajlı.'],
];

function durumlarCiz() {
  const bar = $('kk-durumlar');
  if (!bar) return;
  bar.innerHTML = DURUM_LISTE.map(([ad, ipucu]) => `<button type="button" class="kk-durum-hap" data-durum="${ad}" aria-pressed="${canli.durumlar.has(ad)}" title="${esc(ipucu)}">${ad}</button>`).join('');
  const ozet = $('kk-durum-ozet');
  if (ozet) ozet.textContent = canli.durumlar.size ? `Durumlar: ${[...canli.durumlar].join(', ')} ▾` : 'Durumlar (0) ▾';
}

function canliCiz() {
  const el = $('kk-canli');
  if (!el || !son) return;
  if (canli.cp === null || canli.cp > son.cp) canli.cp = son.cp;
  const yuvaAdet = son.buyu?.yuva || 0;
  const asiMi = [4, 8, 12, 16, 19].includes(aktifSeviye);
  el.innerHTML = `
    <div class="kk-canli__kutu">
      <span class="kk-canli__b">Seviye &amp; Uzmanlık</span>
      <div class="kk-canli__satir">
        <button type="button" class="kk-canli__btn" data-sev="-1"${aktifSeviye <= 1 ? ' disabled' : ''} aria-label="Seviye azalt">−</button>
        <strong style="font-size:15px;">Sv. ${aktifSeviye}</strong>
        <button type="button" class="kk-canli__btn" data-sev="1"${aktifSeviye >= 20 ? ' disabled' : ''} aria-label="Seviye artır">+</button>
        <span style="font-size:12px;opacity:.8;">Uzmanlık +${son.uzmanlik}${asiMi ? ' · <b>ASI!</b>' : ''}</span>
      </div>
    </div>
    <div class="kk-canli__kutu">
      <span class="kk-canli__b">Can Puanı &amp; Geçici</span>
      <div class="kk-canli__satir">
        <button type="button" class="kk-canli__btn" data-cp="-1" aria-label="Can azalt">−</button>
        <strong class="kk-canli-deger" style="font-size:15px;">${canli.cp} / ${son.cp}</strong>
        <button type="button" class="kk-canli__btn" data-cp="1" aria-label="Can artır">+</button>
        <span style="font-size:12px;opacity:.75;">Geçici:</span>
        <button type="button" class="kk-canli__btn" data-gcp="-1">−</button>
        <b class="kk-canli-deger">${canli.gecici}</b>
        <button type="button" class="kk-canli__btn" data-gcp="1">+</button>
      </div>
    </div>
    <div class="kk-canli__kutu">
      <span class="kk-canli__b">Ölüm Kurtarma (3/3)</span>
      <div class="kk-canli__satir">
        <span style="font-size:11px;">✓</span>${canli.olumB.map((v, i) => `<button type="button" class="kk-nokta basari${v ? ' dolu' : ''}" data-ob="${i}" aria-label="Ölüm kurtarma başarı ${i + 1}"></button>`).join('')}
        <span style="font-size:11px;margin-left:6px;">✕</span>${canli.olumK.map((v, i) => `<button type="button" class="kk-nokta${v ? ' dolu' : ''}" data-ok="${i}" aria-label="Ölüm kurtarma başarısızlık ${i + 1}"></button>`).join('')}
      </div>
    </div>
    <div class="kk-canli__kutu">
      <span class="kk-canli__b">Durum${yuvaAdet ? ' &amp; Büyü Yuvası' : ''}</span>
      <div class="kk-canli__satir">
        <button type="button" class="kk-canli__btn" data-toggle="ilham" style="${canli.ilham ? 'background:var(--kk-baslik);color:#fff;border-color:var(--kk-baslik);' : ''}">İlham</button>
        <button type="button" class="kk-canli__btn" data-toggle="kons" style="${canli.kons ? 'background:var(--kk-baslik);color:#fff;border-color:var(--kk-baslik);' : ''}">Konsantrasyon</button>
        ${yuvaAdet ? `<span style="font-size:11px;opacity:.8;">Yuva:</span>` + Array.from({ length: yuvaAdet }, (_, i) => `<button type="button" class="kk-nokta${canli.yuva[i] ? ' dolu' : ''}" data-yuva="${i}" title="1. sv büyü yuvası ${i + 1}" aria-label="1. seviye büyü yuvası ${i + 1}"></button>`).join('') : ''}
        <button type="button" class="kk-canli__btn" data-kisa="1"${canli.canZari <= 0 ? ' disabled' : ''} title="1 Can Zarı (d${son.sinif.zar} + DAY) harcayarak can yenile">Kısa Dinlenme (${canli.canZari}/${aktifSeviye})</button>
        <button type="button" class="kk-canli__btn" data-dinlen="1" title="Canı doldur, Can Zarlarını, büyü yuvalarını ve ölüm kurtarmalarını sıfırla">Uzun Dinlenme</button>
      </div>
    </div>`;
  durumlarCiz();
}

function sekmeUygula() {
  const kart = $('kk-kart');
  const notlar = $('kk-sekme-notlar');
  const canliEl = $('kk-canli');
  const durumAc = $('kk-durum-ac') || $('kk-durumlar');
  const eko = $('kk-eko');
  if (!kart || !notlar) return;
  notlar.hidden = aktifSekme !== 'notlar';
  kart.hidden = aktifSekme === 'notlar';
  if (canliEl) canliEl.hidden = aktifSekme === 'notlar';
  if (durumAc) durumAc.hidden = aktifSekme !== 'ana';
  if (eko) eko.hidden = aktifSekme !== 'buyu';
  if (aktifSekme === 'buyu') {
    kart.querySelectorAll('.kk-kagit > p, .kk-kagit > dl').forEach((el) => {
      const txt = el.textContent || '';
      const goster = /Büyü|Hileli|1\. seviye|Ekipman|Eğitimler/.test(txt) || el.classList.contains('statblock__name') || el.classList.contains('statblock__type');
      el.hidden = !goster;
    });
  } else {
    kart.querySelectorAll('.kk-kagit > *').forEach((el) => { el.hidden = false; });
  }
}

function ciz() {
  const oncekiMax = son?.cp;
  son = karakterHesapla(girdi());
  if (oncekiMax !== son.cp) canli.cp = son.cp;
  if (son.buyu?.secimVar) {
    $('kk-buyu-sev1').dataset.sinir = son.buyu.seviye1Adet;
    $('kk-sev1-b').textContent = `1. seviye büyüler: ${son.buyu.seviye1Adet} seç`;
  }
  $('kk-kart').innerHTML = karakterHtml(son);
  canliCiz();
  sekmeUygula();
}

$('kk-canli')?.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t || !son) return;
  if (t.dataset.sev) {
    aktifSeviye = Math.max(1, Math.min(20, aktifSeviye + Number(t.dataset.sev)));
    if ($('kk-seviye')) $('kk-seviye').value = String(aktifSeviye);
    canli.canZari = aktifSeviye;
    ciz();
    if ([4, 8, 12, 16, 19].includes(aktifSeviye)) $('kk-durum').textContent = `${aktifSeviye}. seviye: Yetenek Artışı (+2) veya Hüner (Feat) kazandın!`;
    return;
  }
  if (t.dataset.kisa) {
    if (canli.canZari <= 0) return;
    const z = rZar(son.sinif.zar);
    const iyiles = Math.max(1, z + son.modlar.DAY);
    canli.cp = Math.min(son.cp, (canli.cp ?? son.cp) + iyiles);
    canli.canZari--;
    $('kk-durum').textContent = `Kısa dinlenme: d${son.sinif.zar}(${z}) ${son.modlar.DAY >= 0 ? '+' : ''}${son.modlar.DAY} = +${iyiles} CP yenilendi (Kalan Can Zarı: ${canli.canZari}/${aktifSeviye}).`;
  }
  else if (t.dataset.cp) canli.cp = Math.max(0, Math.min(son.cp, (canli.cp ?? son.cp) + Number(t.dataset.cp)));
  else if (t.dataset.gcp) canli.gecici = Math.max(0, canli.gecici + Number(t.dataset.gcp));
  else if (t.dataset.ob !== undefined) { const i = Number(t.dataset.ob); canli.olumB[i] = !canli.olumB[i]; }
  else if (t.dataset.ok !== undefined) { const i = Number(t.dataset.ok); canli.olumK[i] = !canli.olumK[i]; }
  else if (t.dataset.yuva !== undefined) { const i = Number(t.dataset.yuva); canli.yuva[i] = !canli.yuva[i]; }
  else if (t.dataset.toggle) canli[t.dataset.toggle] = !canli[t.dataset.toggle];
  else if (t.dataset.dinlen) { canli.cp = son.cp; canli.gecici = 0; canli.canZari = aktifSeviye; canli.kons = false; canli.durumlar.clear(); canli.olumB = [false, false, false]; canli.olumK = [false, false, false]; canli.yuva = [false, false, false, false]; $('kk-durum').textContent = 'Uzun dinlenme tamamlandı: can puanı, Can Zarları, durumlar ve büyü yuvaları yenilendi.'; }
  canliCiz();
});

$('kk-durumlar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-durum]');
  if (!b) return;
  const d = b.dataset.durum;
  if (canli.durumlar.has(d)) canli.durumlar.delete(d); else canli.durumlar.add(d);
  durumlarCiz();
});

// Zar sesi profili (araclar/zar/ ile ortak localStorage anahtarı)
if ($('kk-zar-ses')) {
  const zarSesUygula = (v) => {
    const kapali = v === 'kapali';
    $('kk-kagit-wrap')?.classList.toggle('zar-kapali', kapali);
    if (!kapali) { try { localStorage.setItem('rpg-zar-ses', v); } catch {} }
  };
  try { $('kk-zar-ses').value = localStorage.getItem('rpg-zar-ses') || 'tahta'; } catch {}
  $('kk-zar-ses').addEventListener('change', () => zarSesUygula($('kk-zar-ses').value));
}

// Sikke ve Uyumlanma (localStorage)
const EKO_KEY = 'rpgcommunity-kk-eko-v1';
const ekoIds = ['kk-ap', 'kk-gp', 'kk-bp', 'kk-uy1', 'kk-uy2', 'kk-uy3', 'kk-uyt1', 'kk-uyt2', 'kk-uyt3'];
function ekoYukle() {
  try {
    const v = JSON.parse(localStorage.getItem(EKO_KEY) || '{}');
    ekoIds.forEach((id) => { const el = $(id); if (!el || v[id] === undefined) return; if (el.type === 'checkbox') el.checked = !!v[id]; else el.value = v[id]; });
  } catch {}
}
function ekoSakla() {
  const v = {};
  ekoIds.forEach((id) => { const el = $(id); if (!el) return; v[id] = el.type === 'checkbox' ? el.checked : el.value; });
  try { localStorage.setItem(EKO_KEY, JSON.stringify(v)); } catch {}
}
ekoYukle();
$('kk-eko')?.addEventListener('input', ekoSakla);
$('kk-eko')?.addEventListener('change', ekoSakla);

// Kendi Karakterinle 4 Adımlı Etkileşimli Savaş Turu Rehberi
let turAdim = 1;
const rZar = (n) => 1 + Math.floor(rng() * n);
function savasTuruCiz(sonucHtml = '') {
  if (!son) return;
  const ad = son.ad || son.sinif.ad;
  const s = son.saldirilar?.[0] || { ad: 'Silah', saldiri: son.uzmanlik, hasarZar: '1d6', hasarMod: 0, hasarTur: 'hasar' };
  const body = $('kk-savas-govde');
  if (turAdim === 1) {
    body.innerHTML = `<div class="kk-tur-adim"><p class="t-small muted" style="margin:0 0 4px;">Adım 1 / 4 · Sıra Belirleme</p>
      <p style="margin:0 0 10px;">Karşında <b>Goblin Gözcüsü</b> (Zırh Sınıfı 13, 7 Can) var! Savaş her zaman <b>İnisiyatif</b> zarıyla başlar: <b>${esc(ad)}</b> için 1d20 ${son.inisiyatif >= 0 ? '+' : ''}${son.inisiyatif}.</p>
      <button type="button" class="btn btn--primary" id="tur-inisiyatif">İnisiyatif At (1d20 ${son.inisiyatif >= 0 ? '+' : ''}${son.inisiyatif})</button>${sonucHtml}</div>`;
  } else if (turAdim === 2) {
    body.innerHTML = `<div class="kk-tur-adim"><p class="t-small muted" style="margin:0 0 4px;">Adım 2 / 4 · Hareket</p>
      <p style="margin:0 0 10px;">Senin turunda hızın kadar (<b>${son.hiz} metre / ${Math.round(son.hiz / 1.5)} kare</b>) yürüyüp pozisyon alabilirsin. Goblin'e yaklaşıp saldırmaya hazırsın.</p>
      <button type="button" class="btn btn--primary" id="tur-ileri">Pozisyon Al ve Saldırıya Geç →</button></div>`;
  } else if (turAdim === 3) {
    body.innerHTML = `<div class="kk-tur-adim"><p class="t-small muted" style="margin:0 0 4px;">Adım 3 / 4 · Eylem (Saldırı &amp; Hasar)</p>
      <p style="margin:0 0 10px;"><b>${esc(s.ad)}</b> ile Goblin'e (ZS 13) saldırıyorsun. Önce saldırı zarı (1d20 + ${s.saldiri}), isabet ederse hasar (${s.hasarZar}${s.hasarMod ? (s.hasarMod > 0 ? '+' + s.hasarMod : s.hasarMod) : ''}) atılır.</p>
      <button type="button" class="btn btn--primary" id="tur-saldir">${esc(s.ad)} ile Saldır!</button>${sonucHtml}</div>`;
  } else {
    body.innerHTML = `<div class="kk-tur-adim"><p class="t-small muted" style="margin:0 0 4px;">Adım 4 / 4 · Ek Eylem &amp; Tepki</p>
      <p style="margin:0 0 10px;">Tebrikler! <b>${esc(ad)}</b> ile bir D&amp;D 5e savaş turunu tamamladın. Sınıfının özelliği varsa bir <b>Ek Eylem</b> kullanabilir, düşman yanından kaçarsa <b>Tepki</b> (Fırsat Saldırısı) yapabilirsin.</p>
      <div class="btn-row"><button type="button" class="btn btn--primary" id="tur-bitir">Kâğıda Dön</button><button type="button" class="btn btn--secondary" id="tur-basa">Tekrar Dene</button></div></div>`;
  }
}

$('kk-savas-turu')?.addEventListener('click', () => { turAdim = 1; savasTuruCiz(); $('kk-savas-modal')?.classList.add('acik'); });
$('kk-savas-kapat')?.addEventListener('click', () => $('kk-savas-modal')?.classList.remove('acik'));
$('kk-savas-modal')?.addEventListener('click', (e) => { if (e.target === $('kk-savas-modal')) $('kk-savas-modal').classList.remove('acik'); });
$('kk-savas-govde')?.addEventListener('click', (e) => {
  if (e.target.id === 'tur-inisiyatif') {
    const z = rZar(20), top = z + son.inisiyatif;
    savasTuruCiz(`<div class="kk-tur-sonuc">Zar: <b>${z}</b> ${son.inisiyatif >= 0 ? '+' : '−'} ${Math.abs(son.inisiyatif)} = <b>${top}</b> · Goblin: 11 → ${top >= 11 ? '<b>Önce sen oynuyorsun!</b>' : 'Goblin hızlı davrandı ama ıskaladı, sıra sende!'}<div style="margin-top:8px;"><button type="button" class="btn btn--secondary" id="tur-ileri">Sonraki Adım →</button></div></div>`);
  } else if (e.target.id === 'tur-ileri') {
    turAdim++; savasTuruCiz();
  } else if (e.target.id === 'tur-saldir') {
    const s = son.saldirilar?.[0] || { ad: 'Silah', saldiri: son.uzmanlik, hasarZar: '1d6', hasarMod: 0, hasarTur: 'hasar' };
    const z = rZar(20), top = z + s.saldiri;
    const isabet = z === 20 || (z !== 1 && top >= 13);
    const [, adet, yuz] = s.hasarZar.match(/(\d+)d(\d+)/) || [0, 1, 6];
    let hasar = s.hasarMod;
    for (let i = 0; i < Number(adet) * (z === 20 ? 2 : 1); i++) hasar += rZar(Number(yuz));
    hasar = Math.max(1, hasar);
    savasTuruCiz(`<div class="kk-tur-sonuc">Saldırı: d20(<b>${z}</b>) + ${s.saldiri} = <b>${top}</b> (ZS 13) → ${isabet ? `<b>${z === 20 ? 'KRİTİK İSABET! ' : 'İsabet! '}</b> ${hasar} ${s.hasarTur} hasarı verdin${hasar >= 7 ? ' ve Goblin düştü!' : '!'}` : 'Iskaladın — ama bir sonraki turda tekrar denersin!'}<div style="margin-top:8px;"><button type="button" class="btn btn--secondary" id="tur-ileri">Sonraki Adım →</button></div></div>`);
  } else if (e.target.id === 'tur-bitir') {
    $('kk-savas-modal')?.classList.remove('acik');
  } else if (e.target.id === 'tur-basa') {
    turAdim = 1; savasTuruCiz();
  }
});

$('kk-sekme-bar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-ksekme]');
  if (!b) return;
  aktifSekme = b.dataset.ksekme;
  $('kk-sekme-bar').querySelectorAll('button').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
  sekmeUygula();
});

$('kk-tema-sec')?.addEventListener('change', () => {
  $('kk-kagit-wrap').dataset.tema = $('kk-tema-sec').value;
});

$('kk-surum-sec')?.addEventListener('change', () => {
  const v = $('kk-surum-sec').value;
  $('kk-kagit-wrap').dataset.surum = v;
  $('kk-durum').textContent = v === '2024' ? 'D&D 2024 (5.5e) modu: Silah Ustalığı etiketleri açık.' : 'D&D 2014 klasik modu etkin.';
});

// Özel Silah / Hüner / Yoldaş ekleme (localStorage)
const OZEL_KEY = 'rpgcommunity-kk-ozel-v1';
let ozelOge = [];
try { const k = JSON.parse(localStorage.getItem(OZEL_KEY) || '[]'); if (Array.isArray(k)) ozelOge = k; } catch {}
function ozelCiz() {
  const kutu = $('kk-ozel-kagit');
  if (!kutu) return;
  if (!ozelOge.length || aktifSekme === 'notlar') { kutu.hidden = true; return; }
  kutu.hidden = false;
  kutu.innerHTML = '<b>Özel Silah, Hüner &amp; Yoldaşlar.</b> ' + ozelOge.map((o, i) => {
    const sal = o.sal ? ` <button type="button" class="hz-chip" data-hz-zar="1d20${esc(o.sal.startsWith('+') || o.sal.startsWith('-') ? o.sal : '+' + o.sal)}" data-hz-ad="${esc(o.ad)} Saldırı">${esc(o.sal)}</button>` : '';
    const has = o.has ? ` · Hasar <button type="button" class="hz-chip" data-hz-zar="${esc(o.has)}" data-hz-ad="${esc(o.ad)} Hasar">${esc(o.has)}</button>` : '';
    return `<span style="display:inline-flex;align-items:center;gap:3px;margin-right:10px;">${esc(o.ad)}${sal}${has}<button type="button" class="kk-ozel-sil" data-oz-sil="${i}" title="Kaldır">×</button></span>`;
  }).join('');
}
$('kk-oz-ekle')?.addEventListener('click', () => {
  const ad = $('kk-oz-ad')?.value.trim();
  if (!ad) return;
  ozelOge.push({ ad, sal: $('kk-oz-sal')?.value.trim() || '', has: $('kk-oz-has')?.value.trim() || '' });
  try { localStorage.setItem(OZEL_KEY, JSON.stringify(ozelOge)); } catch {}
  $('kk-oz-ad').value = ''; $('kk-oz-sal').value = ''; $('kk-oz-has').value = '';
  ozelCiz();
});
$('kk-ozel-kagit')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-oz-sil]');
  if (!b) return;
  ozelOge.splice(Number(b.dataset.ozSil), 1);
  try { localStorage.setItem(OZEL_KEY, JSON.stringify(ozelOge)); } catch {}
  ozelCiz();
});
ozelCiz();

// Paylaşılabilir Karakter Linki (#veri=...) + Oturuma Gönder
$('kk-link-kopya')?.addEventListener('click', async () => {
  const paket = { ...girdi(), ozelOge, notlar: $('kk-notlar-txt')?.value || '' };
  const url = linkKodla(paket);
  try {
    await navigator.clipboard.writeText(url);
    $('kk-durum').textContent = 'Karakter paylaşım linki kopyalandı — Discord\'da GM\'e veya arkadaşlarına gönderebilirsin.';
  } catch {
    $('kk-durum').textContent = 'Link oluşturuldu (adres çubuğuna yazıldı).';
    location.hash = url.split('#')[1] || '';
  }
});
$('kk-oturum-gonder')?.addEventListener('click', () => {
  if (!son) return;
  const ozet = `${son.ad || son.sinif.ad} (${son.irk.ad} ${son.sinif.ad} Sv.${son.seviye}) · ZS ${son.zs} · CP ${canli.cp ?? son.cp}/${son.cp} · İnisiyatif ${son.inisiyatif >= 0 ? '+' : ''}${son.inisiyatif}`;
  oturumaAktar({ alan: 'notlar', metin: ozet });
  $('kk-durum').innerHTML = 'Oturum Kâğıdına eklendi · <a class="link" href="../oturum/">Oturum Kâğıdını aç →</a>';
});
const linkVeri = linkCoz();
if (linkVeri && linkVeri.sinif) {
  setTimeout(() => {
    if (linkVeri.seviye) aktifSeviye = Math.max(1, Math.min(20, Number(linkVeri.seviye)));
    if (Array.isArray(linkVeri.ozelOge)) { ozelOge = linkVeri.ozelOge; ozelCiz(); }
    if (linkVeri.notlar && $('kk-notlar-txt')) $('kk-notlar-txt').value = linkVeri.notlar;
    formuDoldur(linkVeri);
    $('kk-durum').textContent = 'Paylaşılan karakter linkten yüklendi.';
  }, 60);
}

const NOT_KEY = 'rpgcommunity-kk-notlar-v1';
if ($('kk-notlar-txt')) {
  try { $('kk-notlar-txt').value = localStorage.getItem(NOT_KEY) || ''; } catch {}
  $('kk-notlar-txt').addEventListener('input', () => { try { localStorage.setItem(NOT_KEY, $('kk-notlar-txt').value); } catch {} });
}

function beceriCakismaGuncelle() {
  const seciliGecmis = bul(GECMISLER, $('kk-gecmis').value);
  const gecmisSabit = new Set(seciliGecmis ? seciliGecmis.beceri : []);
  const sbSecili = new Set(secili('sb'));
  const obSecili = new Set(secili('ob'));
  for (const inp of document.querySelectorAll('input[name="ob"]')) {
    const kilitli = sbSecili.has(inp.value) || gecmisSabit.has(inp.value);
    if (kilitli && inp.checked) { inp.checked = false; obSecili.delete(inp.value); }
    inp.disabled = kilitli;
    if (inp.parentElement) inp.parentElement.title = kilitli ? 'Bu beceri zaten sınıf veya geçmişten seçili' : '';
  }
  for (const inp of document.querySelectorAll('input[name="eb"]')) {
    const kilitli = sbSecili.has(inp.value) || obSecili.has(inp.value) || gecmisSabit.has(inp.value);
    if (kilitli && inp.checked) inp.checked = false;
    inp.disabled = kilitli;
    if (inp.parentElement) inp.parentElement.title = kilitli ? 'Bu beceri zaten yukarıda seçili' : '';
  }
}

// Seçim sınırı: dolu gruplarda fazladan kutu işaretlenemez
$('kk-form').addEventListener('change', (e) => {
  const t = e.target;
  if (t.type === 'checkbox') {
    const grup = t.closest('[data-sinir]');
    if (grup && secili(t.name).length > Number(grup.dataset.sinir)) t.checked = false;
  }
  if (t.id === 'kk-irk' || t.id === 'kk-sinif' || t.id === 'kk-gecmis') {
    if (t.id === 'kk-sinif') altSinifleriKur('');
    secenekleriKur();
    if (t.id === 'kk-sinif') puanlariYaz(standartDagit(bul(SINIFLAR, $('kk-sinif').value)));
  }
  beceriCakismaGuncelle();
  ciz();
});

$('kk-onizle')?.addEventListener('click', () => {
  if (!son) return;
  $('kk-modal-govde').innerHTML = $('kk-kart').innerHTML;
  $('kk-modal').classList.add('acik');
});
$('kk-modal-kapat')?.addEventListener('click', () => $('kk-modal').classList.remove('acik'));
$('kk-modal-yazdir')?.addEventListener('click', () => { $('kk-modal').classList.remove('acik'); window.print(); });
$('kk-modal')?.addEventListener('click', (e) => { if (e.target === $('kk-modal')) $('kk-modal').classList.remove('acik'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('kk-modal')?.classList.remove('acik'); });
$('kk-form').addEventListener('input', () => { if (pbAcik) pbCiz(); ciz(); });
$('kk-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
let zarHavuzu = [];
let seciliHavuzIdx = -1;

function havuzCiz() {
  const kutu = $('kk-havuz');
  const alan = $('kk-havuz-btnler');
  if (!kutu || !alan) return;
  if (!zarHavuzu.length) { kutu.hidden = true; return; }
  kutu.hidden = false;
  alan.innerHTML = zarHavuzu.map((z, i) => `<button type="button" class="btn ${i === seciliHavuzIdx ? 'btn--primary' : 'btn--secondary'}" data-havuz-i="${i}" style="min-width:44px;padding:6px 12px;">${z}</button>`).join('')
    + '<button type="button" class="btn btn--secondary" id="kk-havuz-oto" style="padding:6px 12px;">Sınıfa göre otomatik dağıt</button>';
  $('kk-havuz-not').textContent = seciliHavuzIdx >= 0
    ? `Seçili zar: ${zarHavuzu[seciliHavuzIdx]} — şimdi yukarıdaki 6 yetenekten birine tıkla (eski değeriyle takas edilir).`
    : 'Atılan 4d6 zarları: bir zarı seçip istediğin yeteneğe tıkla; takas ederek dilediğin gibi dağıt.';
}

$('kk-havuz')?.addEventListener('click', (e) => {
  if (e.target.closest('#kk-havuz-oto')) {
    const s = bul(SINIFLAR, $('kk-sinif').value);
    const sirali = [...zarHavuzu].sort((a, b) => b - a);
    const oncelik = [...(s.oncelik || YETENEKLER)];
    const d = {};
    oncelik.forEach((y, i) => { d[y] = sirali[i] ?? 10; });
    puanlariYaz(d);
    seciliHavuzIdx = -1;
    havuzCiz();
    ciz();
    return;
  }
  const b = e.target.closest('button[data-havuz-i]');
  if (!b) return;
  const idx = Number(b.dataset.havuzI);
  seciliHavuzIdx = seciliHavuzIdx === idx ? -1 : idx;
  havuzCiz();
});

$('kk-puanlar')?.addEventListener('click', (e) => {
  if (seciliHavuzIdx < 0) return;
  const inp = e.target.closest('.kk-puan')?.querySelector('input[data-y]');
  if (!inp) return;
  const hedefDeger = zarHavuzu[seciliHavuzIdx];
  const eskiDeger = Number(inp.value);
  // Eğer başka bir yetenekte hedefDeger varsa onunla takas et ki toplam 6 zar korunsun
  const tum = [...document.querySelectorAll('#kk-puanlar input[data-y]')];
  const kaynak = tum.find((el) => el !== inp && Number(el.value) === hedefDeger);
  inp.value = hedefDeger;
  if (kaynak) kaynak.value = eskiDeger;
  seciliHavuzIdx = -1;
  havuzCiz();
  ciz();
});

// D&D 5e 27 Puanlık Point Buy (8..15)
const PB_MALIYET = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
let pbAcik = false;
const pbDegerler = () => Object.fromEntries(YETENEKLER.map((y) => [y, Math.max(8, Math.min(15, Number(document.querySelector(`[data-y="${y}"]`).value) || 8))]));
const pbKalan = (d) => 27 - YETENEKLER.reduce((t, y) => t + (PB_MALIYET[d[y]] ?? 0), 0);

function pbCiz() {
  const kutu = $('kk-pb-kutu');
  const grid = $('kk-pb-grid');
  $('kk-pb')?.setAttribute('aria-pressed', String(pbAcik));
  if (!kutu || !grid) return;
  if (!pbAcik) { kutu.hidden = true; return; }
  kutu.hidden = false;
  const d = pbDegerler();
  const kalan = pbKalan(d);
  $('kk-pb-kalan').textContent = `Kalan Puan: ${kalan} / 27`;
  grid.innerHTML = YETENEKLER.map((y) => {
    const v = d[y];
    const artMaliyet = v < 15 ? (PB_MALIYET[v + 1] - PB_MALIYET[v]) : 99;
    return `<div class="kk-pb-satir"><span><b>${y}</b> ${v}</span><span style="display:inline-flex;gap:4px;"><button type="button" data-pb="${y}" data-d="-1"${v <= 8 ? ' disabled' : ''} aria-label="${y} azalt">−</button><button type="button" data-pb="${y}" data-d="1"${v >= 15 || kalan < artMaliyet ? ' disabled' : ''} aria-label="${y} artır">+</button></span></div>`;
  }).join('');
}

$('kk-pb')?.addEventListener('click', () => {
  zarHavuzu = []; seciliHavuzIdx = -1; havuzCiz();
  pbAcik = true;
  const d = pbDegerler();
  if (pbKalan(d) < 0) YETENEKLER.forEach((y) => { d[y] = 8; });
  puanlariYaz(d);
  pbCiz();
  ciz();
});
$('kk-pb-sifirla')?.addEventListener('click', () => {
  puanlariYaz(Object.fromEntries(YETENEKLER.map((y) => [y, 8])));
  pbCiz();
  ciz();
});
$('kk-pb-grid')?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-pb]');
  if (!btn || btn.disabled) return;
  const y = btn.dataset.pb;
  const delta = Number(btn.dataset.d);
  const d = pbDegerler();
  const yeni = d[y] + delta;
  if (yeni < 8 || yeni > 15) return;
  d[y] = yeni;
  if (pbKalan(d) < 0) return;
  puanlariYaz(d);
  pbCiz();
  ciz();
});

$('kk-standart').addEventListener('click', () => { pbAcik = false; pbCiz(); zarHavuzu = []; seciliHavuzIdx = -1; havuzCiz(); puanlariYaz(standartDagit(bul(SINIFLAR, $('kk-sinif').value))); ciz(); });
$('kk-zar').addEventListener('click', () => {
  pbAcik = false; pbCiz();
  const dagitim = rastgeleDagit(bul(SINIFLAR, $('kk-sinif').value), rng);
  zarHavuzu = Object.values(dagitim).sort((a, b) => b - a);
  seciliHavuzIdx = 0;
  puanlariYaz(dagitim);
  havuzCiz();
  ciz();
});
function a4Yazdir(sbMi) {
  document.body.classList.toggle('kk-baski-sb', sbMi);
  document.body.classList.toggle('kk-baski-parsomen', !sbMi);
  const onceki = aktifSekme;
  aktifSekme = 'ana';
  sekmeUygula();
  window.print();
  aktifSekme = onceki;
  sekmeUygula();
}
$('kk-yazdir').addEventListener('click', () => a4Yazdir(false));
$('kk-yazdir-sb')?.addEventListener('click', () => a4Yazdir(true));
$('kk-kopya').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(karakterMetni(son)); $('kk-durum').textContent = 'Karakter metni kopyalandı.'; }
  catch { $('kk-durum').textContent = 'Kopyalanamadı; tarayıcı izin vermedi.'; }
});

// Formu bir girdiden doldur
function formuDoldur(g) {
  $('kk-ad').value = g.ad ?? '';
  $('kk-irk').value = g.irk;
  $('kk-sinif').value = g.sinif;
  altSinifleriKur(g.altSinif || '');
  $('kk-gecmis').value = g.gecmis === 'ozel' ? 'ozel' : (bul(GECMISLER, g.gecmis) ? g.gecmis : 'acolyte');
  secenekleriKur();
  puanlariYaz(g.temel);
  const isaretle = (ad, liste) => document.querySelectorAll(`input[name="${ad}"]`).forEach((x) => { x.checked = (liste ?? []).includes(x.value); });
  isaretle('sy', g.serbest);
  isaretle('sb', g.sinifBecerileri);
  isaretle('ob', g.ozelBecerileri);
  isaretle('eb', g.ekBecerileri);
  EKIPMAN[g.sinif].secimler.forEach((_, i) => { const r = document.querySelector(`input[name="ek${i}"][value="${g.ekipmanSecim?.[i] ?? 0}"]`); if (r) r.checked = true; });
  isaretle('bh', g.buyuler?.hile);
  isaretle('bs', g.buyuler?.seviye1);
  ciz();
}
$('kk-seviye')?.addEventListener('change', () => {
  aktifSeviye = Math.max(1, Math.min(20, Number($('kk-seviye').value) || 1));
  canli.canZari = aktifSeviye;
  ciz();
  canli.cp = son.cp;
  canliCiz();
  if ([4, 8, 12, 16, 19].includes(aktifSeviye)) $('kk-durum').textContent = `${aktifSeviye}. seviye: Yetenek Puanı Artışı (+2) veya Hüner (Feat) kazanırsın!`;
});

const HAZIR_KARAKTERLER = {
  savasci: { ad: 'Demir Kıran', irk: 'cuce', sinif: 'savasci', gecmis: 'asker', temel: { GÜÇ: 15, DAY: 14, ÇEV: 13, BİL: 12, KAR: 10, ZEK: 8 }, sinifBecerileri: ['Perception', 'Survival'], ekipmanSecim: [0, 0, 0, 0] },
  buyucu: { ad: 'Eflâk Müneccim', irk: 'elf', sinif: 'buyucu', gecmis: 'bilgin', temel: { ZEK: 15, ÇEV: 14, DAY: 13, BİL: 12, KAR: 10, GÜÇ: 8 }, sinifBecerileri: ['Insight', 'Investigation'], ekipmanSecim: [0, 0, 0], buyuler: { hile: ['Fire Bolt', 'Mage Hand', 'Light'], seviye1: ['Magic Missile', 'Shield', 'Mage Armor', 'Detect Magic', 'Sleep', 'Identify'] } },
  duzenbaz: { ad: 'Gölge Pars', irk: 'halfling', sinif: 'duzenbaz', gecmis: 'sokak', temel: { ÇEV: 15, KAR: 14, DAY: 13, BİL: 12, ZEK: 10, GÜÇ: 8 }, sinifBecerileri: ['Acrobatics', 'Deception', 'Investigation', 'Perception'], ekipmanSecim: [0, 0, 0] },
  rahip: { ad: 'Bilge Dede', irk: 'insan', sinif: 'rahip', gecmis: 'acolyte', temel: { BİL: 15, DAY: 14, GÜÇ: 13, KAR: 12, ÇEV: 10, ZEK: 8 }, sinifBecerileri: ['Medicine', 'Persuasion'], ekipmanSecim: [0, 0, 0, 0], buyuler: { hile: ['Sacred Flame', 'Guidance', 'Spare the Dying'], seviye1: ['Cure Wounds', 'Bless', 'Guiding Bolt', 'Healing Word'] } },
  ozan: { ad: 'Âşık Kerem', irk: 'yarielf', sinif: 'ozan', gecmis: 'meddah', temel: { KAR: 15, ÇEV: 14, DAY: 13, BİL: 12, ZEK: 10, GÜÇ: 8 }, serbest: ['ÇEV', 'DAY'], sinifBecerileri: ['Deception', 'Insight', 'Persuasion'], ekBecerileri: ['History', 'Perception'], ekipmanSecim: [0, 0, 0], buyuler: { hile: ['Vicious Mockery', 'Minor Illusion'], seviye1: ['Healing Word', 'Faerie Fire', 'Thunderwave', 'Charm Person'] } },
  korucu: { ad: 'Bozkır Yeli', irk: 'insan', sinif: 'korucu', gecmis: 'gezgin', temel: { ÇEV: 15, BİL: 14, DAY: 13, GÜÇ: 12, ZEK: 10, KAR: 8 }, sinifBecerileri: ['Athletics', 'Perception', 'Stealth'], ekipmanSecim: [0, 0, 0] },
};
$('kk-hazir')?.addEventListener('change', () => {
  const sec = HAZIR_KARAKTERLER[$('kk-hazir').value];
  if (!sec) return;
  aktifSeviye = 1;
  if ($('kk-seviye')) $('kk-seviye').value = '1';
  formuDoldur(sec);
  canli.cp = son.cp; canli.canZari = 1;
  canliCiz();
  $('kk-durum').textContent = `${sec.ad} yüklendi — masaya oturmaya hazır!`;
  $('kk-hazir').value = '';
});

$('kk-rastgele').addEventListener('click', () => {
  const g = rastgeleGirdi(rng);
  g.ad = AD_HAVUZ[Math.floor(rng() * AD_HAVUZ.length)];
  formuDoldur(g);
  if (son && $('kk-notlar-txt')) {
    $('kk-notlar-txt').value = gecmisUret(son);
    try { localStorage.setItem(NOT_KEY, $('kk-notlar-txt').value); } catch {}
  }
  $('kk-durum').textContent = `${g.ad} üretildi — geçmişi Notlar sekmesine eklendi.`;
});

// Hızlı /roll Akışı (6× 4d6-drop-lowest animasyonlu karakter kurulumu)
let hizliGirdi = null;
function hizliRollBaslat() {
  const grid = $('kk-roll-grid');
  if (!grid) return;
  hizliGirdi = rastgeleGirdi(rng);
  hizliGirdi.ad = AD_HAVUZ[Math.floor(rng() * AD_HAVUZ.length)];
  const atislar = YETENEKLER.map((y) => {
    const z = Array.from({ length: 4 }, () => rZar(6)).sort((a, b) => b - a);
    const top = z[0] + z[1] + z[2];
    return { y, z, top };
  });
  const sirali = [...atislar].sort((a, b) => b.top - a.top);
  const sinif = bul(SINIFLAR, hizliGirdi.sinif);
  const oncelik = [...(sinif.oncelik || YETENEKLER)];
  const temel = {};
  const atisMap = {};
  oncelik.forEach((y, i) => { temel[y] = sirali[i].top; atisMap[y] = sirali[i]; });
  hizliGirdi.temel = temel;
  grid.innerHTML = YETENEKLER.map((y) => {
    const a = atisMap[y];
    return `<div class="kk-roll-kutu"><span>${y}</span><b>${temel[y]}</b><span>${a.z.slice(0, 3).join('+')} <span style="opacity:.4;margin:0 2px;">·</span> <del style="opacity:.55;">${a.z[3]}</del></span></div>`;
  }).join('');
  $('kk-roll-modal')?.classList.add('acik');
}
$('kk-hizli-roll')?.addEventListener('click', hizliRollBaslat);
$('kk-roll-tekrar')?.addEventListener('click', hizliRollBaslat);
$('kk-roll-kapat')?.addEventListener('click', () => $('kk-roll-modal')?.classList.remove('acik'));
$('kk-roll-modal')?.addEventListener('click', (e) => { if (e.target === $('kk-roll-modal')) $('kk-roll-modal').classList.remove('acik'); });
$('kk-roll-uygula')?.addEventListener('click', () => {
  if (hizliGirdi) {
    formuDoldur(hizliGirdi);
    if (son && $('kk-notlar-txt')) {
      $('kk-notlar-txt').value = gecmisUret(son);
      try { localStorage.setItem(NOT_KEY, $('kk-notlar-txt').value); } catch {}
    }
    const temizIrk = son.irk.ad.replace(/\s*\([^)]*\)/g, '').trim();
    $('kk-durum').textContent = `${hizliGirdi.ad} (${temizIrk} ${son.sinif.ad}) 4d6 zarlarıyla hazır!`;
  }
  $('kk-roll-modal')?.classList.remove('acik');
  $('kk-kagit-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
if (new URLSearchParams(location.search).get('hizli') === '1') setTimeout(hizliRollBaslat, 120);

// Tarayıcıya kayıt (en çok 20 karakter)
const ANAHTAR = 'rpgc.karakter.v1';
const kayitlari = () => { try { const l = JSON.parse(localStorage.getItem(ANAHTAR) || '[]'); return Array.isArray(l) ? l : []; } catch { return []; } };
const kayitlariYaz = (l) => { try { localStorage.setItem(ANAHTAR, JSON.stringify(l.slice(0, 20))); return true; } catch { return false; } };
const gecerliGirdi = (g) => !!(g && typeof g === 'object' && bul(IRKLAR, g.irk) && bul(SINIFLAR, g.sinif) && g.temel && typeof g.temel === 'object');

function listeCiz() {
  const l = kayitlari();
  $('kk-kayitli').innerHTML = l.length
    ? l.map((g, i) => `<li><span class="rows__name">${esc(g.ad || 'Adsız karakter')}</span><p>${esc((bul(IRKLAR, g.irk)?.ad ?? '') + ' · ' + (bul(SINIFLAR, g.sinif)?.ad ?? ''))}</p><span class="rows__value"><button type="button" class="btn btn--secondary" data-yukle="${i}">Yükle</button> <button type="button" class="btn btn--secondary" data-sil="${i}">Sil</button></span></li>`).join('')
    : '<li><span class="rows__name">Henüz kayıt yok</span><p>Kaydettiğin karakterler bu tarayıcıda durur.</p><span class="rows__value"></span></li>';
}
$('kk-kaydet').addEventListener('click', () => {
  const g = girdi();
  const l = kayitlari().filter((x) => !(x.ad && x.ad === g.ad));
  l.unshift(g);
  $('kk-durum').textContent = kayitlariYaz(l) ? 'Karakter bu tarayıcıya kaydedildi.' : 'Kaydedilemedi; tarayıcı depolamaya izin vermiyor.';
  listeCiz();
});
$('kk-kayitli').addEventListener('click', (e) => {
  const y = e.target.closest('[data-yukle]'), s = e.target.closest('[data-sil]');
  const l = kayitlari();
  if (y && gecerliGirdi(l[Number(y.dataset.yukle)])) formuDoldur(l[Number(y.dataset.yukle)]);
  if (s) { l.splice(Number(s.dataset.sil), 1); kayitlariYaz(l); listeCiz(); }
});
$('kk-json').addEventListener('click', () => {
  const g = girdi();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ surum: 1, karakter: g }, null, 2)], { type: 'application/json' }));
  a.download = ((g.ad || 'karakter').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '') || 'karakter') + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
});
$('kk-dosya').addEventListener('change', async (e) => {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f) return;
  try {
    if (f.size > 100000) throw new Error('büyük');
    const o = JSON.parse(await f.text());
    const g = o.karakter ?? o;
    if (!gecerliGirdi(g)) throw new Error('geçersiz');
    formuDoldur(g);
    $('kk-durum').textContent = 'Karakter dosyadan yüklendi.';
  } catch { $('kk-durum').textContent = 'Dosya okunamadı. Bu araçtan indirilmiş bir JSON dosyası seç.'; }
});

secenekleriKur();
puanlariYaz(standartDagit(bul(SINIFLAR, $('kk-sinif').value)));
ciz();
listeCiz();

// PNG kart: 1080x1350, Discord'da paylaşmak için
function kartCiz(k) {
  const G = 1080, Y = 1350;
  const cv = document.createElement('canvas');
  cv.width = G; cv.height = Y;
  const c = cv.getContext('2d');
  const yazi = 'Archivo, system-ui, sans-serif';
  const f = (px, kalin) => { c.font = (kalin ? '700 ' : '400 ') + px + 'px ' + yazi; };
  zeminCiz(c, G, Y);
  c.textAlign = 'left';
  c.fillStyle = RENK.yazi; f(68, true);
  c.fillText((k.ad || 'Adsız karakter').slice(0, 24), 80, 150);
  c.fillStyle = RENK.soluk; f(32);
  c.fillText(k.irk.ad + '  ·  ' + k.sinif.ad + '  ·  1. seviye', 80, 200);
  kilimCiz(c, 80, 228, G - 160, RENK.vurgu, 14);
  // Üç büyük sayı
  const sayilar = [['ZIRH SINIFI', k.zs], ['CAN PUANI', k.cp], ['HIZ', String(k.hiz).replace('.', ',') + ' m']];
  sayilar.forEach(([e, d], i) => {
    const x = 80 + i * 300;
    c.fillStyle = RENK.yuzey; c.fillRect(x, 280, 280, 170);
    c.fillStyle = RENK.soluk; f(24); c.fillText(e, x + 24, 322);
    c.fillStyle = RENK.vurgu; f(84, true); c.fillText(String(d), x + 24, 420);
  });
  // Altı yetenek
  YETENEKLER.forEach((y, i) => {
    const x = 80 + (i % 3) * 300, yy = 480 + Math.floor(i / 3) * 150;
    c.fillStyle = RENK.yuzey; c.fillRect(x, yy, 280, 130);
    c.fillStyle = RENK.soluk; f(24); c.fillText(y, x + 24, yy + 36);
    c.fillStyle = RENK.yazi; f(60, true); c.fillText(String(k.puan[y]), x + 24, yy + 102);
    c.fillStyle = RENK.vurgu; f(34, true); c.fillText((k.modlar[y] >= 0 ? '+' : '') + k.modlar[y], x + 150, yy + 100);
  });
  // Metin blokları
  let y = 810;
  const blok = (baslik, metin, enFazla) => {
    c.fillStyle = RENK.vurgu; f(24, true); c.fillText(baslik, 80, y); y += 34;
    c.fillStyle = RENK.yazi; f(28);
    const satirlar = satirlaraBol(metin, G - 160, (t) => c.measureText(t).width).slice(0, enFazla);
    for (const s of satirlar) { c.fillText(s, 80, y); y += 38; }
    y += 18;
  };
  const isaret = (n) => (n >= 0 ? '+' : '') + n;
  blok('KURTARMA ZARLARI', k.kurtarma.filter((x) => x.usta).map((x) => x.yetenek + ' ' + isaret(x.bonus)).join(', '), 1);
  blok('BECERİLER', k.beceriler.filter((b) => b.usta).map((b) => b.ad + ' ' + isaret(b.bonus)).join(', ') || '-', 3);
  blok('EKİPMAN', k.ekipman.liste.join(', '), 4);
  if (k.buyu?.secili) blok('BÜYÜLER', [...k.buyu.secili.hile, ...k.buyu.secili.seviye1].map((b) => b.tr).join(', '), 3);
  c.fillStyle = RENK.soluk; f(24);
  c.fillText('RPG Community  ·  D&D 5e SRD 5.1 (CC BY 4.0)', 80, Y - 56);
  return cv;
}
$('kk-png')?.addEventListener('click', () => {
  if (!son) return;
  pngIndir(kartCiz(son), 'karakter-' + dosyaAdi(son.ad, 'adsiz'));
  $('kk-durum').textContent = 'Karakter kartı indirildi.';
});

document.getElementById('kk-ai-oyna')?.addEventListener('click', () => {
  const ad = document.getElementById('kk-ad')?.value.trim() || 'Kahraman';
  const irk = document.getElementById('kk-irk')?.selectedOptions?.[0]?.textContent || '';
  const sinif = document.getElementById('kk-sinif')?.selectedOptions?.[0]?.textContent || '';
  const tam = [ad, [irk, sinif].filter(Boolean).join(' ')].filter(Boolean).join(' — ');
  location.href = '../ilk-oyun/?karakter=' + encodeURIComponent(tam);
});
