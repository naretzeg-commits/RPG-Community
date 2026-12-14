import { MUHURLER, hatiraBul } from '../../assets/tools/oyun-muhru.js';
import { REPLIKLER, KARSILIK } from '../../assets/tools/oyun-replikleri.js';
import { konustur } from '../../assets/tools/oyun-sohbet.js';
import {
  EKSENLER, YONELIMLER, YONELIM_IZGARA, YONELIM_ESIK, SORULAR,
  testKaydiCoz, kararIzi, sahneSorusu, maceraOner,
  sonucHesapla, kodCoz, uyumHesapla, paylasimMetni, aiPromptUret,
} from '../../assets/tools/kisilik-testi.js';

import { atmosfer, atmosferiDurdur } from '../../assets/tools/oyun-hareket.js';
import { ESERLER } from '../../assets/tools/sahne-sanati.js';
import { masaBagla, hamleler, pul, sanatTusu } from '../../assets/tools/oyun-masasi.js';
import { SORU_HAMLELERI } from '../../assets/tools/kisilik-hamleleri.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const DEPO = 'rpgc-kisilik-testi-v2';
const muhurler = new Set();
const bulgular = new Map();
const fenerler = new Map();
const hatiralar = () => [...muhurler].map(id => MUHURLER[id]);

const urlParam = new URLSearchParams(location.search);
let arkadas = kodCoz(urlParam.get('k') ?? history.state?.ktKod);

function arkadasSec(yeni) {
  arkadas = yeni;
  // Karşılaştırma yalnızca bu geçmiş kaydında kalsın. Adres çubuğuna yapıştırılan yanıtı ekleme.
  const adres = new URL(location.href);
  adres.searchParams.delete('k');
  try { history.replaceState({ ...history.state, ktKod: yeni?.kod ?? null }, '', adres); } catch {}
  guncelleArkadasBanner();
}

function guncelleArkadasBanner() {
  const b = $('kt-arkadas-banner');
  if (!b) return;
  if (arkadas) {
    b.hidden = false;
    b.innerHTML = `<b>Karşılaştırma modu:</b> Arkadaşının profili <b>${esc(arkadas.yonelim.ad)} — ${esc(arkadas.sinif.ad)} (${esc(arkadas.altSinif.ad)})</b>. Sonuç ekranında iki karakterin yönelimlerini ve gruptaki rollerini karşılaştırabilirsin.`;
  } else {
    b.hidden = true;
    b.innerHTML = '';
  }
}
guncelleArkadasBanner();

let adim = 0;
let cevaplar = [];
let sonuc = null;
let bekleyenTepki = null;

const azHareket = matchMedia('(prefers-reduced-motion: reduce)');
const hareketAcik = () => !azHareket.matches && !document.documentElement.classList.contains('az-hareket');

function canlandir(el, kareler, sure = 320, gecikme = 0) {
  if (!el?.animate || !hareketAcik()) return;
  el.animate(kareler, { duration: sure, delay: gecikme, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'backwards' });
}

function sonucHareketi() {
  // Yazı tipi ve yüzde basamakları değişse de yan etiketler SVG içinde kalsın.
  const sigdir = () => {
    for (const el of $('kt-alan').querySelectorAll('text[data-sinir]')) {
      el.removeAttribute('textLength');
      if (el.getComputedTextLength() > Number(el.dataset.sinir)) {
        el.setAttribute('textLength', el.dataset.sinir);
      }
    }
  };
  sigdir();
  document.fonts?.ready.then(sigdir);
  const alan = $('kt-alan');
  canlandir(alan.querySelector('.kt-sonuc-ust img'), [{ opacity: 0.3 }, { opacity: 1 }], 480);
  const bag = alan.querySelector('.kt-svg [data-ortak-yol]');
  if (bag && hareketAcik()) {
    const mesafe = bag.getTotalLength();
    canlandir(bag, [
      { strokeDasharray: String(mesafe), strokeDashoffset: String(mesafe) },
      { strokeDasharray: String(mesafe), strokeDashoffset: '0' },
    ], 480, 120);
  }
  alan.querySelectorAll('.kt-uyum-metrik b').forEach((el, i) => {
    canlandir(el, [{ opacity: .35, transform: 'translateY(4px)' },
      { opacity: 1, transform: 'translateY(0)' }], 300, 85 * i);
  });
  const radar = alan.querySelector('.kt-svg polygon:last-of-type');
  if (radar && hareketAcik()) {
    const cevre = radar.getTotalLength();
    canlandir(radar, [
      { strokeDasharray: String(cevre), strokeDashoffset: String(cevre), fillOpacity: 0 },
      { strokeDasharray: String(cevre), strokeDashoffset: '0', fillOpacity: 1 },
    ], 720);
  }
  alan.querySelectorAll('.kt-svg circle').forEach((el, i) => {
    canlandir(el, [{ opacity: 0 }, { opacity: 1 }], 240, 100 + 65 * i);
  });
  alan.querySelectorAll('.kt-bar-dolgu').forEach((el, i) => {
    canlandir(el, [{ transformOrigin: 'left', transform: 'scaleX(0)' },
      { transformOrigin: 'left', transform: 'scaleX(1)' }], 490, 65 * i);
  });
}

function odakla(el, hedef = el) {
  if (!el) return;
  if (el.tagName === 'H2') el.tabIndex = -1;
  el.focus({ preventScroll: true });
  const kutu = hedef.getBoundingClientRect();
  const ust = (document.querySelector('header.nav')?.getBoundingClientRect().bottom || 0) + 12;
  if (kutu.top < ust || kutu.bottom > innerHeight - 14) {
    const mesafe = kutu.top < ust || kutu.height > innerHeight - ust - 14
      ? kutu.top - ust : kutu.bottom - innerHeight + 14;
    window.scrollBy({ top: mesafe, behavior: hareketAcik() ? 'smooth' : 'instant' });
  }
}

function kaydet() {
  try {
    localStorage.setItem(DEPO, JSON.stringify({ adim, cevaplar, kod: sonuc?.kod, muhurler:[...muhurler], bulgular:Object.fromEntries(bulgular), fenerler:Object.fromEntries(fenerler) }));
  } catch {
    durum('Tarayıcı kayda izin vermedi. Sayfayı kapatana kadar devam edebilirsin.');
  }
}

try {
  const ham = JSON.parse(localStorage.getItem(DEPO) || 'null');
  const kayit = testKaydiCoz(ham);
  if (kayit) {
    ({ adim, cevaplar } = kayit);
    for (const q of SORULAR.slice(0, cevaplar.length + 1)) {
      const n = ham.fenerler?.[q.id];
      if (Number.isInteger(n) && n > 0 && n <= (REPLIKLER[q.id].length - 3) / 2) fenerler.set(q.id, n);
      const i = ham.bulgular?.[q.id];
      if (MUHURLER[q.id]?.donus && (i === 0 || i === 1)) bulgular.set(q.id, i);
    }
    if (Array.isArray(ham.muhurler)) {
      for (const q of SORULAR.slice(0, cevaplar.length + 1)) {
        if (MUHURLER[q.id]?.donus && ham.muhurler.includes(q.id)) muhurler.add(q.id);
      }
    }
    bekleyenTepki = kayit.tepki;
    if (kayit.bitti) sonuc = sonucHesapla(cevaplar);
  }
} catch {}

function durum(m) {
  const el = $('kt-durum');
  if (el) el.textContent = m;
}

function canliPusula() {
  if (!cevaplar.length) return { dYuzde: 50, eYuzde: 50 };
  const ara = sonucHesapla(cevaplar.slice(0, adim + 1));
  const dYuzde = Math.max(8, Math.min(92, 50 + ara.duzenSkor * 0.44));
  const eYuzde = Math.max(8, Math.min(92, 50 + ara.etikSkor * 0.44));
  return { dYuzde, eYuzde };
}

function radarSvgCiz(eksenler) {
  const cx = 160;
  const cy = 140;
  const rMax = 88;
  const n = EKSENLER.length;
  const nokta = (idx, oran) => {
    const aci = -Math.PI / 2 + (idx * 2 * Math.PI) / n;
    return [cx + Math.cos(aci) * rMax * oran, cy + Math.sin(aci) * rMax * oran];
  };

  const halkalar = [0.25, 0.5, 0.75, 1].map((oran) => {
    const pts = EKSENLER.map((_, i) => nokta(i, oran).map((v) => v.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="currentColor" stroke-opacity="${oran === 1 ? '0.26' : '0.12'}" stroke-width="1"/>`;
  }).join('');

  const kollar = EKSENLER.map((_, i) => {
    const [x, y] = nokta(i, 1);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>`;
  }).join('');

  const veriPts = EKSENLER.map((e, i) => {
    const oran = Math.max(0.1, Math.min(1, (eksenler[e.id] || 50) / 100));
    return nokta(i, oran);
  });
  const polyStr = veriPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const noktalar = veriPts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#e4002b" stroke="#fff" stroke-width="1.5"/>`).join('');

  const etiketler = EKSENLER.map((e, i) => {
    const [x, y] = nokta(i, 1.24);
    const val = eksenler[e.id] ?? 50;
    const anchor = x < cx - 12 ? 'end' : x > cx + 12 ? 'start' : 'middle';
    const dy = y < cy - 50 ? -2 : y > cy + 50 ? 10 : 4;
    return `<text x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}" data-sinir="${Math.max(1, Math.min(x, 320 - x) - 3)}" lengthAdjust="spacingAndGlyphs" fill="currentColor" font-size="11.5" font-weight="700">${esc(e.ad)} <tspan fill="#e4002b">%${val}</tspan></text>`;
  }).join('');

  return `<svg class="kt-svg" viewBox="0 0 320 280" role="img" aria-label="${esc(EKSENLER.map(e => e.ad + ' %' + eksenler[e.id]).join(', '))}">
    ${halkalar}
    ${kollar}
    <polygon points="${polyStr}" fill="rgba(228,0,43,0.24)" stroke="#e4002b" stroke-width="2.2" stroke-linejoin="round"/>
    ${noktalar}
    ${etiketler}
  </svg>`;
}

function yonelimHaritaSvgCiz(sonuc, arkadasProfil) {
  const pad = 34;
  const boyut = 210;
  const hucre = boyut / 3;
  // Parçalı eksen eşleme: [-100,-esik] -> son hücre, (-esik,+esik) -> orta hücre, [+esik,+100] -> ilk hücre
  const eksenPos = (val, esik) => {
    const v = Math.max(-100, Math.min(100, val));
    if (v >= esik) {
      const t = Math.min(1, (v - esik) / Math.max(1, 100 - esik));
      return pad + (1 - t) * (hucre - 14) + 7;
    }
    if (v <= -esik) {
      const t = Math.min(1, (-v - esik) / Math.max(1, 100 - esik));
      return pad + 2 * hucre + t * (hucre - 14) + 7;
    }
    const t = (esik - v) / Math.max(1, 2 * esik);
    return pad + hucre + t * (hucre - 16) + 8;
  };
  const koord = (dSkor, eSkor) => [eksenPos(dSkor, YONELIM_ESIK.duzen), eksenPos(eSkor, YONELIM_ESIK.etik)];

  const hucreler = YONELIM_IZGARA.map((satir, r) => satir.map((kod, c) => {
    const x = pad + c * hucre;
    const y = pad + r * hucre;
    const aktif = kod === sonuc.yonelim.kod;
    const arkAktif = arkadasProfil && kod === arkadasProfil.yonelim.kod;
    const kisa = YONELIMLER[kod].ad.replace('Kuralcı ', 'K. ').replace('Kaotik ', 'Ka. ').replace('Nötr ', 'N. ');
    return `<g>
      <rect x="${x}" y="${y}" width="${hucre}" height="${hucre}" rx="4"
        fill="${aktif ? 'rgba(228,0,43,0.22)' : arkAktif ? 'rgba(56,189,248,0.16)' : 'transparent'}"
        stroke="currentColor" stroke-opacity="${aktif ? '0.55' : '0.16'}" stroke-width="${aktif ? '1.6' : '1'}"/>
      <text x="${(x + hucre / 2).toFixed(1)}" y="${(y + hucre - 7).toFixed(1)}" text-anchor="middle" fill="currentColor" fill-opacity="${aktif ? '0.95' : '0.62'}" font-size="9" font-weight="${aktif ? '700' : '500'}">${esc(kisa)}</text>
    </g>`;
  }).join('')).join('');

  const [bx, by] = koord(sonuc.duzenSkor, sonuc.etikSkor);
  let arkKatman = '';
  let ortak = false;
  if (arkadasProfil) {
    const [ax, ay] = koord(arkadasProfil.duzenSkor, arkadasProfil.etikSkor);
    ortak = Math.hypot(ax - bx, ay - by) < 1;
    const etiketY = Math.abs(ax - bx) < 36 && Math.abs(ay - by) < 15 ? ay + 18 : ay - 9;
    if (!ortak) arkKatman = `
      <line data-ortak-yol x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="5.5" fill="#0284c7" stroke="#fff" stroke-width="1.8"/>
      <text x="${ax.toFixed(1)}" y="${etiketY.toFixed(1)}" text-anchor="middle" fill="#0284c7" font-size="9.5" font-weight="700">Arkadaş</text>
    `;
  }

  return `<svg class="kt-svg" viewBox="0 0 278 278" role="img" aria-label="Yönelim haritası · ${esc(sonuc.yonelim.ad)}${ortak ? ' · İkiniz aynı noktadasınız' : ''}">
    <text x="${pad + boyut / 2}" y="18" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">İyi / Fedakâr</text>
    <text x="${pad + boyut / 2}" y="${pad + boyut + 22}" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Kötü / Bencil</text>
    <text x="14" y="${pad + boyut / 2}" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" transform="rotate(-90 14 ${pad + boyut / 2})">Kuralcı</text>
    <text x="${pad + boyut + 20}" y="${pad + boyut / 2}" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" transform="rotate(90 ${pad + boyut + 20} ${pad + boyut / 2})">Kaotik</text>
    ${hucreler}
    ${arkKatman}
    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="6" fill="#e4002b" stroke="#fff" stroke-width="1.8"/>
    <text x="${bx.toFixed(1)}" y="${(by - 9).toFixed(1)}" text-anchor="middle" fill="#e4002b" font-size="9.5" font-weight="700">${ortak ? 'İkiniz' : 'Sen'}</text>
  </svg>`;
}

const HAVALAR = {
  'han-kuryesi':'mesale', 'sisli-kopru':'sis', 'yasak-harita':'mesale', 'gece-nobeti':'kar',
  'lonca-vergisi':'safak', 'bozkir-salgini':'sis', 'antik-vadi':'sis', 'seytan-gecidi':'kar',
  'ihanet-rehberi':'yagmur', 'ganimet-tilsimi':'sehir', 'gece-sarayi':'sehir', 'lanetli-kilise':'sis',
  'dar-gecit-savasi':'yagmur', 'eski-zirh':'safak', 'tuhaf-ev':'sis', 'kemik-bekci':'sis',
  'karanlik-teklif':'mesale', 'kuzey-kalesi':'safak',
};

function tanikNotlari(dYuzde, eYuzde) {
  const notlar = [];
  if (fenerler.size > 0) notlar.push(`Karanlıkta ${fenerler.size} sahnede fener açıp iz sürdün; ilk gördüğünle yetinmiyorsun.`);
  if (muhurler.size > 0) notlar.push(`${muhurler.size} sır mührünü çözdün — konuşmaların satır arasını okuyorsun.`);
  if (bulgular.size > 0) notlar.push(`${bulgular.size} nesneyi eline alıp inceledin.`);
  if (dYuzde >= 62) notlar.push('Düzen ve söz verilmiş kurallar senin için her şeyin üstünde.');
  else if (dYuzde <= 38) notlar.push('Emir dinlemek yerine kendi yolunu açmayı seçiyorsun.');
  if (eYuzde >= 62) notlar.push('Zor anlarda kendinden çok karşındaki insanı korumaya yöneldin.');
  else if (eYuzde <= 38) notlar.push('Bedeli ne olursa olsun kendi çıkarını ve hayatta kalmayı önceledin.');
  if (!notlar.length) notlar.push('Ne tamamen kurala ne tamamen içgüdüye teslim oldun; temkinli ilerliyorsun.');
  return notlar;
}

function cizSoru(masada = false) {
  const q = SORULAR[adim];
  const eser = ESERLER[q.id];
  const hamle = SORU_HAMLELERI[q.id];
  const giris = sahneSorusu(adim, cevaplar).slice(0, -q.baslik.length);
  const yuzde = Math.round(((adim + (bekleyenTepki ? 1 : 0)) / SORULAR.length) * 100);
  const mevcut = cevaplar[adim];
  const { dYuzde, eYuzde } = canliPusula();
  const secildi = bekleyenTepki !== null;

  $('kt-alan').innerHTML = `
    <div class="kt-sahne-kapak" data-sahne="${q.id}" style="--kadraj:${eser.kadraj}">
      <img src="${esc(eser.gorsel)}" alt="${esc(eser.ad)}" width="860" height="190">
      ${masada && secildi ? `<div class="kt-masa-sonuc">
        <div class="sohbet-yanit" aria-hidden="true" style="background-image:url('../../img/sahne/konusma/${REPLIKLER[q.id][0]}.webp')"></div>
        <div>
          <p id="kt-masa-tepki"><strong>${esc(REPLIKLER[q.id][1])}</strong> “${esc(KARSILIK[q.id][mevcut])}”</p>
          <button type="button" class="btn btn--primary" aria-describedby="kt-masa-tepki" id="kt-masa-devam">${adim + 1 < SORULAR.length ? 'Devam →' : 'Profili gör'}</button>
          <button type="button" class="btn btn--secondary" id="kt-masa-geri">Değiştir</button>
        </div>
      </div>` : `${hamleler(hamle, q.secenekler, mevcut)}
      <div class="kt-sahne-etiket">
        <span class="kt-hap kt-hap--ana">${esc(q.sahne)}</span>
        <span class="kt-hap">${adim + 1} / ${SORULAR.length}</span>
        ${sanatTusu(q.id)}
      </div>`}
    </div>
    <div class="kt-ilerleme" role="progressbar" aria-label="Yanıtlanan sorular" aria-valuenow="${yuzde}"><div class="kt-ilerleme__dolgu" style="width:${yuzde}%"></div></div>
    <div class="kt-ic">
      <div class="kt-pusula" aria-label="Canlı yönelim pusulası">
        <div>
          <div class="kt-eksen__ust"><span>Kaotik / Özgür</span><span>Kuralcı / İlke</span></div>
          <div class="kt-eksen__ray"><span class="kt-eksen__nokta" style="left:${dYuzde}%"></span></div>
        </div>
        <div>
          <div class="kt-eksen__ust"><span>Kötü / Bencil</span><span>İyi / Fedakâr</span></div>
          <div class="kt-eksen__ray"><span class="kt-eksen__nokta" style="left:${eYuzde}%"></span></div>
        </div>
      </div>

      <h2 class="kt-soru-h">${giris ? `<span data-yanki>${esc(giris)}</span>` : ''}${esc(q.baslik)}</h2>
      ${adim >= 2 ? `<p class="kt-tanik-not"><b>Tanık notu:</b> ${esc(tanikNotlari(dYuzde, eYuzde)[0])}</p>` : ''}
      <div class="kt-secenekler">
        ${q.secenekler.map((sec, i) => `<button type="button" class="kt-sec${mevcut === i ? ' is-secili' : secildi ? ' is-soluk' : ''}" data-sec="${i}" aria-pressed="${mevcut === i}" aria-keyshortcuts="${i+1}"><span class="kt-sec__no">${i + 1}</span><span>${esc(sec.metin)}</span></button>`).join('')}
      </div>

      ${secildi ? `<div class="kt-tepki">
        <p>${esc(bekleyenTepki)}</p>
        <button type="button" class="btn btn--primary" id="kt-devam">${adim + 1 < SORULAR.length ? 'Sonraki Sahne →' : 'Profili Gör →'}</button>
      </div>` : ''}

      <div class="btn-row" style="margin-top:16px;justify-content:space-between;">
        ${adim > 0 ? '<button type="button" class="btn btn--secondary" id="kt-geri">← Önceki sahne</button>' : '<span></span>'}
        <span class="t-small muted">${secildi ? 'Devam için Enter' : '1–4 tuşlarıyla da seçebilirsin'}</span>
      </div>
    </div>`;
  const izKaynak = [...bulgular.keys()].find(id => MUHURLER[id].donus === q.id);
  if (!masada || !secildi) konustur($('kt-alan').querySelector('.kt-sahne-kapak'), q.id, {
    onceki: id => cevaplar[SORULAR.findIndex(s => s.id === id)],
    fener: fenerler.get(q.id),
    fenerKaydet(n) { fenerler.set(q.id, n); kaydet(); },
    izKaynak,
    izSecimi: bulgular.get(izKaynak || q.id),
    izKaydet(i) { bulgular.set(q.id, i); kaydet(); },
    kazanildi: muhurler.has(q.id),
    hatira: hatiraBul(q.id, hatiralar()),
    kazan(m) {
      muhurler.add(q.id);
      kaydet();
      return 'Bunu sakla. ' + SORULAR.find(s => s.id === m.donus).sahne + ' bölümünde karaktere göster.';
    },
  });
  if (secildi) atmosferiDurdur();
  else atmosfer($('kt-alan').querySelector('.kt-sahne-kapak'), HAVALAR[q.id]);
}

function kopyala(metin, mesaj) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(metin)
      .then(() => durum(mesaj))
      .catch(() => durum(metin));
  } else {
    durum(metin);
  }
}

// Bu anılar karakter hesabını ve arkadaşla paylaşılan sonuç kodunu etkilemez.
function muhurSonu() {
  if (!muhurler.size) return '';
  const son = [
    'Meclis salonunda dört boş sandalye bıraktın. Kapı açıldı. İdil, Nara, Asra ve Neva içeri girince bugün ilk kez herkes ayağa kalktı.',
    'Şehrin son taşında dört çift çizme izi kendi izlerine karıştı. İdil heybesinden bir harita çıkardı. “Bu kez yolu seninle çizeceğiz.”',
    'İlk ilanı asar asmaz dört el uzandı. Tahtada tek bir satır kaldı. “Kayıp kuryeleri bulmak için beşinci yol arkadaşı aranıyor.”',
    'Kilitli çekmeceden ilk gece handa gördüğün mektup çıktı. Arkasında dört imza, beşinci satırda ise henüz kurumamış kendi adın vardı.',
  ];
  const hepsi = muhurler.size === 4;
  return `<details class="iz-anilar">
    <summary class="kt-hap iz-ganimet">✦ ${hepsi ? 'Gizli son · Dört Mühür' : 'Mühürlerin · ' + muhurler.size + '/4'}</summary>
    <div class="iz-hatira-listesi">${hatiralar().map(m => `<span>${pul(m.simge)} ${esc(m.ad)}</span>`).join('')}</div>
    <p>${hepsi ? esc(son[cevaplar.at(-1)]) : 'Sır mühürleri konuşmalarda saklı. Dördünü de açtığında yol arkadaşlarının sonunu görebilirsin.'}</p>
  </details>`;
}

function cizSonuc() {
  atmosferiDurdur();
  const s = sonuc;
  const iz = kararIzi(cevaplar);
  const macera = maceraOner(s.sinif, s.altIdx);
  const paylasUrl = `${location.origin}${location.pathname}?k=${encodeURIComponent(s.kod)}`;
  const uyum = arkadas ? uyumHesapla(s, arkadas) : null;

  $('kt-alan').innerHTML = `<div class="kt-ic">
    <div class="kt-print-baslik">RPG Community · D&amp;D 5e Kişilik &amp; Yönelim Raporu · Kod: ${esc(s.kod)}</div>

    <div class="kt-sonuc-ust">
      <img src="../../img/pd/${esc(s.sinif.gorsel)}" alt="${esc(s.sinif.ad)} illüstrasyonu" width="164" height="164">
      <div>
        <div class="kt-rozetler">
          <span class="kt-hap kt-hap--ana">${esc(s.yonelim.ad)} (${esc(s.yonelim.en)})</span>
          <span class="kt-hap">${esc(s.partiRolu.ad)}</span>
          <span class="kt-hap" title="Sınıflar arasındaki puan farkına ve seçimlerinin tutarlılığına dayanan oyun içi gösterge">Netlik: %${s.guven}</span>
          <span class="kt-hap">İkinci: ${esc(s.ikinciSinif.ad)}</span>
          ${muhurSonu()}
        </div>
        <h2 style="margin:0 0 6px;font-size:1.72rem;">${esc(s.sinif.ad)} — ${esc(s.altSinif.ad)}</h2>
        <p style="margin:0 0 8px;line-height:1.52;">${esc(s.sinif.ozet)}</p>
        <p class="t-small muted" style="margin:0;"><b>${esc(s.altSinif.ad)} (${esc(s.altSinif.en)}):</b> ${esc(s.altSinif.ozet)}</p>
      </div>
    </div>

    <div class="kt-tanik-defter">
      <b>Tanığın Not Defteri (18 Sahnelik Gözlem)</b>
      <ul>${tanikNotlari(Math.round((s.duzenSkor + 100) / 2), Math.round((s.etikSkor + 100) / 2)).slice(0, 3).map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
    </div>

    <div class="kt-iki-sutun">
      <div class="kt-kutu">
        <h3>6 Eksenli Davranış Radarı</h3>
        <div class="kt-grafik-wrap">${radarSvgCiz(s.eksenler)}</div>
      </div>
      <div class="kt-kutu">
        <h3>2D Yönelim Haritası: ${esc(s.yonelim.ad)}</h3>
        <div class="kt-grafik-wrap">${yonelimHaritaSvgCiz(s, arkadas)}</div>
        <p class="t-small muted" style="margin:6px 0 0;">${esc(s.yonelim.ozet)}</p>
      </div>
    </div>

    <div class="kt-iki-sutun">
      <div class="kt-kutu">
        <h3>Güçlü Yanların</h3>
        <ul>${s.sinif.guclu.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
      <div class="kt-kutu">
        <h3>Kör Noktaların</h3>
        <ul>${s.sinif.kor.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
    </div>

    <div class="kt-iki-sutun">
      <div class="kt-kutu">
        <h3>Masadaki ve Gruptaki Rolün</h3>
        <p style="margin:0 0 8px;font-size:.94rem;line-height:1.5;"><b>${esc(s.partiRolu.ad)}</b> · <a class="link" href="${esc(macera.yol)}">${esc(macera.ad)}</a>. ${esc(macera.hamle)}</p>
        <p class="t-small muted" style="margin:0;"><b>Kararının etkisi</b> · ${esc(iz.metin)}</p>
      </div>
      <div class="kt-kutu">
        <h3>En Yakın 4 Sınıf Eşleşmesi</h3>
        <div class="kt-yakin-liste">
          ${s.siraliSiniflar.map((x) => `<div class="kt-bar-satir"><span>${esc(x.ad)}</span><div class="kt-bar-ray"><div class="kt-bar-dolgu" style="width:${x.yuzde}%"></div></div><b>%${x.yuzde}</b></div>`).join('')}
        </div>
      </div>
    </div>

    ${uyum ? `<div class="kt-uyum">
      <div class="kt-rozetler">
        <span class="kt-hap kt-hap--ana">${esc(uyum.etiket)} · %${uyum.puan} Uyum</span>
        <span class="kt-hap">Sen: ${esc(s.sinif.ad)} · ${esc(s.yonelim.ad)}</span>
        <span class="kt-hap">Arkadaşın: ${esc(arkadas.sinif.ad)} · ${esc(arkadas.yonelim.ad)}</span>
      </div>
      <h3>Arkadaşınla Parti Uyumunuz</h3>
      <div class="kt-uyum-skorlar">
        <div class="kt-uyum-metrik">Rol Sinerjisi<b>%${uyum.rolUyumu}</b></div>
        <div class="kt-uyum-metrik">Etik &amp; Yönelim<b>%${uyum.etikUyumu}</b></div>
        <div class="kt-uyum-metrik"><span title="İki sınıfın oyun tarzlarının birbirini ne kadar tamamladığı">Taktik Denge</span><b>%${uyum.taktikDenge}</b></div>
      </div>
      <p><b>Ortak zemin</b> · ${esc(uyum.anlasma)}</p>
      <p><b>İş bölümü</b> · ${esc(uyum.tamamlama)}</p>
      <p><b>Karar anı</b> · ${esc(uyum.surtusme)}</p>
      <p class="t-small muted" style="margin-top:8px;"><b>Birlikte deneyin</b> · ${esc(uyum.masaNotu)}</p>
    </div>` : ''}

    <form class="kt-karsilastir-form" id="kt-karsilastir-form">
      <label for="kt-arkadas-kod">Arkadaşının kodunu veya bağlantısını gir. Karşılaştırmayı kaldırmak için alanı boş bırak.</label>
      <input type="text" id="kt-arkadas-kod" placeholder="Örn: paladin-0-lg-p48-p52 veya ?k=..." value="${arkadas ? esc(arkadas.kod) : ''}">
      <button type="submit" class="btn btn--secondary">Uyumu Hesapla</button>
    </form>

    <div class="btn-row kt-buton-bar" style="margin-top:18px;">
      <button type="button" class="btn btn--primary" id="kt-arkadas-link">Karşılaştırma Linki Kopyala</button>
      <button type="button" class="btn btn--secondary" id="kt-ozet-kopyala">Sonuç Özetini Kopyala</button>
      <button type="button" class="btn btn--secondary" id="kt-prompt-kopyala">AI Analiz Promptu</button>
      <button type="button" class="btn btn--secondary" id="kt-yazdir">A4 Yazdır</button>
      <a class="btn btn--secondary" href="../karakter/?sinif=${esc(s.sinif.karakterId)}">Bu Sınıfla Karakter Yap</a>
      <button type="button" class="btn btn--secondary" id="kt-tekrar">Tekrar Oyna</button>
    </div>
  </div>`;

  $('kt-karsilastir-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const ham = ($('kt-arkadas-kod').value || '').trim();
    if (!ham && arkadas) {
      arkadasSec(null);
      cizSonuc();
      sonucHareketi();
      odakla($('kt-arkadas-kod'));
      durum('Karşılaştırma kaldırıldı. Kendi sonucun korundu.');
      return;
    }
    const sorgu = ham.split('#')[0].split('?').pop();
    const kParam = sorgu.includes('=') ? new URLSearchParams(sorgu).get('k') : ham;
    const yeni = kodCoz(kParam);
    if (!yeni) {
      durum('Geçerli bir sonuç kodu bulunamadı (örn. buyucu-0-ln veya paylaşım linki).');
      return;
    }
    arkadasSec(yeni);
    durum(`Arkadaş profili yüklendi: ${yeni.sinif.ad} (${yeni.yonelim.ad}).`);
    cizSonuc();
    const kutu = $('kt-alan').querySelector('.kt-uyum');
    kutu.tabIndex = -1;
    odakla(kutu);
    sonucHareketi();
  });

  $('kt-arkadas-link').addEventListener('click', () => {
    kopyala(paylasUrl, 'Karşılaştırma bağlantısı kopyalandı — arkadaşına gönderebilirsin.');
  });

  $('kt-ozet-kopyala').addEventListener('click', () => {
    kopyala(paylasimMetni(s, paylasUrl), 'Sonuç özeti panoya kopyalandı.');
  });

  $('kt-prompt-kopyala').addEventListener('click', () => {
    kopyala(aiPromptUret(s), 'Derin analiz promptu panoya kopyalandı.');
  });

  $('kt-yazdir').addEventListener('click', () => {
    window.print();
  });

  $('kt-tekrar').addEventListener('click', () => {
    sonuc = null;
    cevaplar = [];
    muhurler.clear();
    bulgular.clear();
    fenerler.clear();
    adim = 0;
    bekleyenTepki = null;
    try { localStorage.removeItem(DEPO); } catch {}
    durum('');
    cizSoru();
    odakla($('kt-alan').querySelector('h2'), $('kt-alan').querySelector('.kt-sahne-kapak'));
  });
}

function adimaGit(yeni, masada = false) {
  adim = yeni;
  bekleyenTepki = SORULAR[adim]?.secenekler[cevaplar[adim]]?.tepki ?? null;
  if (adim === SORULAR.length) {
    sonuc = sonucHesapla(cevaplar);
    cizSonuc();
    sonucHareketi();
    odakla($('kt-alan').querySelector('h2'), $('kt-alan').querySelector('.kt-sonuc-ust'));
  } else {
    cizSoru();
    const alan = $('kt-alan');
    const yanki = alan.querySelector('[data-yanki]');
    if (yanki) canlandir(yanki, [{ opacity: .4 }, { opacity: 1 }], 520);
    canlandir(alan.querySelector('.kt-sahne-kapak img'), [{ opacity: .4 }, { opacity: 1 }], 420);
    alan.querySelectorAll('.kt-sec').forEach((el, i) => {
      canlandir(el, [{ opacity: .25 }, { opacity: getComputedStyle(el).opacity }], 240, i * 40);
    });
    const h = alan.querySelector('h2');
    const odak = masada ? alan.querySelector('[data-hamle]') : h;
    if (masada) {
      h.id = 'kt-aktif-soru';
      odak.setAttribute('aria-describedby', h.id);
    }
    odakla(odak, alan.querySelector('.kt-sahne-kapak'));
  }
  kaydet();
}

function secimYap(idx, masada = false) {
  const sec = SORULAR[adim]?.secenekler?.[idx];
  if (!sec || sonuc) return;
  if (cevaplar[adim] !== idx) {
    // Değişen seçim, sonraki sahnelerin bağlamını da değiştirir.
    for (const q of SORULAR.slice(adim + 1)) { muhurler.delete(q.id); bulgular.delete(q.id); fenerler.delete(q.id); }
    cevaplar = cevaplar.slice(0, adim);
    cevaplar.push(idx);
  }
  bekleyenTepki = sec.tepki;
  kaydet();
  // Yeniden çizilen göstergeler önceki konumdan hareket etsin.
  const alan = $('kt-alan');
  const once = [...alan.querySelectorAll('.kt-eksen__nokta')].map(el => el.style.left);
  const dolgu = alan.querySelector('.kt-ilerleme__dolgu').style.width;
  cizSoru(masada);
  alan.querySelectorAll('.kt-eksen__nokta').forEach((el, i) =>
    canlandir(el, [{ left: once[i] }, { left: el.style.left }], 380));
  const yeni = alan.querySelector('.kt-ilerleme__dolgu');
  canlandir(yeni, [{ width: dolgu }, { width: yeni.style.width }], 340);
  const no = alan.querySelector('.is-secili .kt-sec__no');
  canlandir(no, [{ transform: 'scale(.85)' }, { transform: 'scale(1.09)' }, { transform: 'scale(1)' }], 260);
  if (masada) odakla($('kt-masa-devam'), alan.querySelector('.kt-sahne-kapak'));
  else odakla($('kt-devam'), alan.querySelector('.kt-tepki'));
}

masaBagla($('kt-alan'), '.kt-sec');
$('kt-alan').addEventListener('click', (e) => {
  const hamle = e.target.closest('button[data-hamle]');
  if (hamle) { secimYap(Number(hamle.dataset.hamle), true); return; }
  if (e.target.closest('#kt-masa-geri')) {
    cizSoru();
    const hedef = $('kt-alan').querySelector('[data-hamle][aria-pressed=true]');
    odakla(hedef, $('kt-alan').querySelector('.kt-sahne-kapak'));
    return;
  }
  const sec = e.target.closest('button[data-sec]');
  if (sec) { secimYap(Number(sec.dataset.sec)); return; }
  if (e.target.closest('#kt-devam, #kt-masa-devam') && bekleyenTepki) adimaGit(adim + 1, Boolean(e.target.closest('#kt-masa-devam')));
  if (e.target.closest('#kt-geri') && adim > 0) adimaGit(adim - 1);
});

document.addEventListener('keydown', e => {
  if (sonuc || e.defaultPrevented || e.repeat || e.isComposing || e.ctrlKey || e.metaKey || e.altKey ||
      e.target.isContentEditable || e.target.closest('input,textarea,select,dialog,header,footer') ||
      [...document.querySelectorAll('dialog[open],[role="dialog"]')].some(el => el.getClientRects().length)) return;
  if (/^[1-4]$/.test(e.key)) {
    e.preventDefault();
    secimYap(Number(e.key) - 1, Boolean(e.target.closest('.kt-sahne-kapak')));
    return;
  }
  if (bekleyenTepki && (e.key === 'Enter' || e.key === ' ') &&
      (!e.target.closest('button,a') || e.target === $('kt-devam'))) {
    e.preventDefault();
    adimaGit(adim + 1);
  }
});

if (sonuc) { cizSonuc(); sonucHareketi(); }
else cizSoru();
