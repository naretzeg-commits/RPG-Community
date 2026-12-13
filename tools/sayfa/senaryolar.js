import {
  SENARYO_SISTEMLER, SENARYOLAR, INTERAKTIF_SENARYOLAR,
  ACIK_KAYNAK_SENARYOLAR, senaryoSuz,
} from '../../assets/tools/senaryolar.js';
import {
  durumBaslat, secenekDurumu, secenekUygula, esyaKullan,
  geriAl, durumSerilestir, durumYukle,
} from '../../assets/tools/senaryo-motoru.js';
import { YETENEK_AD } from '../../assets/tools/ilk-oyun.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Eski ?sec=<id> bağlantılarını ilgili maceranın kendi sayfasına yönlendir
const urlSec = new URLSearchParams(location.search).get('sec');
if (urlSec && SENARYOLAR.some((x) => x.id === urlSec)) {
  location.replace(`./${encodeURIComponent(urlSec)}/`);
}

// ---- Oynanabilir İnteraktif Maceralar (Özgün CC BY 4.0 + Public Domain Uyarlamaları)
const INT_KAYIT_ONEK = 'rpgcommunity-senaryo-int-v1:';
const INT_SONLAR_DEPO = 'rpgcommunity-senaryo-int-sonlar-v1';
let intSonlar = {};
try {
  const s = JSON.parse(localStorage.getItem(INT_SONLAR_DEPO) || '{}');
  if (s && typeof s === 'object') intSonlar = s;
} catch {}

let aktifInt = null;
let intDurum = null;
let intSonZar = null;

function intKaydet() {
  if (!aktifInt || !intDurum) return;
  try { localStorage.setItem(INT_KAYIT_ONEK + aktifInt.id, durumSerilestir(intDurum)); } catch {}
}

function intKartlariCiz() {
  $('sn-interaktif-liste').innerHTML = INTERAKTIF_SENARYOLAR.map((s) => {
    const topSon = Object.values(s.sahneler).filter((x) => x.bitis || !x.secenekler?.length).length;
    const bulunan = (intSonlar[s.id] || []).length;
    const kayitVar = Boolean(durumYukle(localStorage.getItem(INT_KAYIT_ONEK + s.id), s));
    return `<li class="sn-kart">
      <img class="sn-kart__foto" src="${esc(s.kapak)}" alt="${esc(s.ad)}" width="690" height="388" loading="lazy">
      <div class="sn-rozetler">
        <span class="sn-hap sn-hap--ana">${esc(s.sistem === 'd100' ? 'Kozmik Korku d100' : 'D&D 5e (d20)')}</span>
        <span class="sn-hap">${esc(s.lisans)}</span>
        <span class="sn-hap">Son: ${bulunan}/${topSon}</span>
      </div>
      <h3>${esc(s.ad)}</h3>
      <p class="sn-kart__ozet">${esc(s.ozet)}</p>
      <p class="sn-kart__meta" style="margin:0;">${esc(s.yazar)} · <a class="link" href="${esc(s.kaynakUrl)}" target="_blank" rel="noopener">Kaynak</a></p>
      <div class="sn-kart__alt">
        <span class="sn-kart__meta">${esc(s.sure)} · ${esc(s.tur)}</span>
        <button type="button" class="btn btn--primary" data-oyna="${esc(s.id)}">${kayitVar ? 'Devam Et / Oyna' : 'Tarayıcıda Oyna'}</button>
      </div>
    </li>`;
  }).join('');
}

function intZarSvg(r) {
  if (!r || r.zarYok) return '';
  const val = r.d20 ?? r.toplam;
  const dolgu = r.kritik ? '#b45309' : r.felaket ? '#18181b' : '#7f1d1d';
  const kenar = r.kritik ? '#facc15' : r.felaket ? '#ef4444' : '#f87171';
  return `<svg class="sn-zar-svg" viewBox="0 0 100 100" width="58" height="58" aria-hidden="true">
    <polygon points="50,4 90,26 90,74 50,96 10,74 10,26" fill="${dolgu}" stroke="${kenar}" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="50,18 81,70 19,70" fill="none" stroke="${kenar}" stroke-width="1.4" opacity="0.6"/>
    <text x="50" y="60" text-anchor="middle" fill="#fff" font-family="ui-monospace,monospace" font-size="${r.sistem === 'd100' ? '25' : '30'}" font-weight="700">${esc(val)}</text>
  </svg>`;
}

function intSahneCiz() {
  const kutu = $('sn-oyun-kutu');
  if (!aktifInt || !intDurum) { kutu.hidden = true; return; }
  kutu.hidden = false;
  const s = aktifInt.sahneler[intDurum.sahneId];
  if (!s) return;
  const bitis = Boolean(intDurum.bitti || s.bitis || !s.secenekler?.length);
  intKaydet();

  if (bitis) {
    const set = new Set(intSonlar[aktifInt.id] || []);
    set.add(s.id);
    intSonlar[aktifInt.id] = [...set];
    try { localStorage.setItem(INT_SONLAR_DEPO, JSON.stringify(intSonlar)); } catch {}
    intKartlariCiz();
  }

  const kaynakAd = aktifInt.sistem === 'd100' ? 'Akıl Sağlığı' : 'Can';
  const esyalar = (intDurum.envanter || []).map((e) => (e.tip === 'sifa' || e.tip === 'bonus'
    ? `<button type="button" class="btn btn--secondary" data-int-esya="${esc(e.id)}" style="padding:4px 10px;font-size:12px;">${esc(e.ad)}</button>`
    : `<span class="sn-hap">${esc(e.ad)}</span>`)).join(' ');

  const itibarlar = Object.entries(intDurum.itibar || {})
    .filter(([, v]) => v !== 0)
    .map(([k, v]) => `<span class="sn-hap">${esc(k)}: ${v > 0 ? '+' : ''}${v}</span>`)
    .join(' ');

  const zarKutu = intSonZar
    ? `<div class="sn-oyun-zar">${intZarSvg(intSonZar)}<div>
        <p style="margin:0 0 3px;"><b>${esc(intSonZar.zarYok ? 'Karar' : intSonZar.basarili ? 'Başarılı' : 'Bedelli')}</b> · <span class="t-small muted">${esc(intSonZar.ozet)}</span></p>
        <p style="margin:0;font-size:.92rem;">${esc(intSonZar.sonucMetin)}</p>
        ${intSonZar.etkiler?.length ? `<p class="t-small muted" style="margin:4px 0 0;">${esc(intSonZar.etkiler.join(' · '))}</p>` : ''}
      </div></div>`
    : '';

  const secimlerHtml = bitis
    ? `<div class="sn-oyun-zar" style="border-color:var(--p-accent);">
        <div>
          <p class="t-small" style="margin:0 0 4px;font-weight:700;">${esc(s.sonTip || 'Tamamlandı')} · Unvan: ${esc(s.sonUnvan || '')}</p>
          <p class="t-small muted" style="margin:0;">${esc(s.gmGiris || '')}</p>
          ${s.kart ? `<details style="margin-top:1rem;border-top:1px dashed currentColor;padding-top:.7rem">
            <summary style="cursor:pointer">Söylenti kartı · ${esc(s.kart[0])} · 2 kişi</summary>
            <p><i>${esc(s.kart[1])}</i></p><p>${esc(s.kart[2])}</p>
            <details><summary style="cursor:pointer">İlk karardan sonra aç</summary><p>${esc(s.kart[3])}</p></details>
            <a class="link" download="tuz-kuyusu-${esc(s.id)}.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(['Tuz Kuyusunun Bekçisi · ' + s.kart[0], s.kart[1], s.kart[2], '✂ ─── İlk karardan sonra aç ───', s.kart[3]].join('\n\n'))}">Metni indir (TXT)</a><br>
            <a class="link" download="tuz-kuyusu-${esc(s.id)}.html" href="data:text/html;charset=utf-8,${encodeURIComponent(`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tuz Kuyusunun Bekçisi · ${esc(s.kart[0])}</title><style>
 @page{size:A4;margin:16mm}body{margin:auto;max-width:145mm;font:17px/1.45 Georgia,serif;color:#34211a}section{padding:7%;border:1px solid;overflow-wrap:anywhere}small,aside{font:bold 14px system-ui}aside{text-align:center;padding:6px;border-block:1px dashed}section:last-child{transform:rotate(180deg)}@media print{body{color:black}section{min-height:77mm;padding:9mm}}
</style><body><section><small>TUZ KUYUSUNUN BEKÇİSİ ✦ İKİ KİŞİ</small><h2>${esc(s.kart[0])}</h2><i>${esc(s.kart[1])}</i><p>${esc(s.kart[2])}</p><p>Kararımız ______________________</p><small>RPG Community · CC BY 4.0</small></section>
<aside>Alt kısmı arkaya katla · İlk karardan sonra aç</aside>
<section><small>İKİNCİ PERDE ✦ SIR</small><p>${esc(s.kart[3])}</p><p>Rolleri değişin. Biriniz olanları köy meclisine anlatır. Diğeriniz tek bir ayrıntıya itiraz eder.</p><p>Köy defterine ne yazıldı?</p>________________________</section></body></html>`)}">Katlanır kartı indir (A4 · HTML)</a>
          </details>` : ''}
        </div>
      </div>
      <div class="btn-row">
        ${intDurum.gecmis.length ? '<button type="button" class="btn btn--secondary" id="sn-int-geri">↶ Son Karara Dön</button>' : ''}
        <button type="button" class="btn btn--primary" id="sn-int-bastan">Farklı Son İçin Baştan Oyna</button>
        <button type="button" class="btn btn--secondary" id="sn-int-kapat">Kapat</button>
      </div>`
    : `<div class="sn-oyun-secimler">${(s.secenekler || []).map((o) => {
        const k = secenekDurumu(intDurum, o);
        if (!k.gorunur) return '';
        return `<button type="button" class="sn-oyun-secim" data-int-secim="${esc(o.id)}" ${k.acik ? '' : 'disabled'}>
          <span><b>${esc(o.etiket)}</b>${!k.acik ? `<br><span class="t-small muted">Kilitli: ${esc(k.neden)}</span>` : ''}</span>
          <span class="sn-hap">${k.otomatikBonus ? `+${k.otomatikBonus} Avantaj` : esc(o.zarYok ? 'Karar' : (YETENEK_AD[o.yetenek] || ''))}</span>
        </button>`;
      }).join('')}</div>`;

  kutu.innerHTML = `
    <div class="sn-oyun-hud">
      <div>
        <p class="t-small muted" style="margin:0;">${esc(aktifInt.ad)} · ${esc(aktifInt.lisans)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
          <span class="sn-hap sn-hap--ana">${esc(kaynakAd)}: ${intDurum.cp}/${intDurum.maxCp}</span>
          ${intDurum.aktifBonus ? `<span class="sn-hap">+${intDurum.aktifBonus} Hazır</span>` : ''}
          ${itibarlar}
          ${esyalar}
        </div>
      </div>
      <div class="btn-row">
        ${intDurum.gecmis.length ? '<button type="button" class="btn btn--secondary" id="sn-int-geri">↶ Geri Al</button>' : ''}
        <button type="button" class="btn btn--secondary" id="sn-int-bastan">Baştan</button>
        <button type="button" class="btn btn--secondary" id="sn-int-kapat">Kapat</button>
      </div>
    </div>
    ${zarKutu}
    <div class="prose">
      <h3 style="margin:0 0 8px;">${esc(s.baslik)}</h3>
      <p style="margin:0 0 8px;">${esc(s.metin)}</p>
      ${s.gmGiris && !bitis ? `<p class="t-small muted" style="margin:0;">${esc(s.gmGiris)}</p>` : ''}
    </div>
    ${secimlerHtml}
    <p class="t-small muted" style="margin:0;">Kaynak: ${esc(aktifInt.yazar)} · <a class="link" href="${esc(aktifInt.kaynakUrl)}" target="_blank" rel="noopener">${esc(aktifInt.kaynakAd)}</a></p>
  `;
}

$('sn-interaktif-liste').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-oyna]');
  if (!b) return;
  const sen = INTERAKTIF_SENARYOLAR.find((x) => x.id === b.dataset.oyna);
  if (!sen) return;
  aktifInt = sen;
  intSonZar = null;
  const kayit = durumYukle(localStorage.getItem(INT_KAYIT_ONEK + sen.id), sen);
  intDurum = kayit && !kayit.bitti ? kayit : durumBaslat(sen, sen.rol);
  intSahneCiz();
  $('sn-oyun-kutu').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

$('sn-oyun-kutu').addEventListener('click', (e) => {
  if (!aktifInt || !intDurum) return;
  if (e.target.id === 'sn-int-kapat') { $('sn-oyun-kutu').hidden = true; return; }
  if (e.target.id === 'sn-int-bastan') {
    intDurum = durumBaslat(aktifInt, aktifInt.rol);
    intSonZar = null;
    intSahneCiz();
    return;
  }
  if (e.target.id === 'sn-int-geri') {
    const res = geriAl(intDurum);
    if (res.geriAlindi) { intDurum = res.durum; intSonZar = null; intSahneCiz(); }
    return;
  }
  const eb = e.target.closest('button[data-int-esya]');
  if (eb) {
    const res = esyaKullan(intDurum, eb.dataset.intEsya);
    if (res.kullanildi) { intDurum = res.durum; intSahneCiz(); }
    return;
  }
  const sb = e.target.closest('button[data-int-secim]');
  if (!sb || sb.disabled) return;
  const res = secenekUygula(aktifInt, intDurum, sb.dataset.intSecim);
  if (res.engellendi) return;
  intDurum = res.durum;
  intSonZar = res.zarSonuc;
  intSahneCiz();
});

// ---- Masaüstü GM Kitapçıkları (Cairn CAS1-CAS4)
$('sn-sistem').innerHTML = SENARYO_SISTEMLER.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join('');

let aktifKat = 'tumu';

function katUygun(s, kat) {
  if (kat === 'tumu') return true;
  const t = String(s.tur || '').toLowerCase();
  if (kat === 'gizem-korku') return /gizem|korku|gotik|konak/.test(t);
  if (kat === 'kesif-zindan') return /mağara|zindan|orman|salgın|keşif/.test(t) && !/korku|gotik/.test(t);
  return true;
}

const KAPAKLAR = {
  'lockwood-konagi': ['../../img/sahne/vampire-beyoglu.jpg', 'Lockwood Konağı — gotik gece'],
  'kan-olmlarinin-yukselisi': ['../../img/arac/bes-oda.jpg', 'Kan Olmlarının Yükselişi — yeraltı zindanı'],
  'tegny-ormani-soleni': ['../../img/arac/yolculuk.jpg', 'Tegny Ormanı Şöleni — karanlık orman'],
  'ikiz-gollerde-dert': ['../../img/sahne/kizkalesi.jpg', 'İkiz Göller\'de Dert — sisli göl kıyısı'],
};

function cizListe() {
  const temel = senaryoSuz(SENARYOLAR, {
    sistem: $('sn-sistem').value,
    ara: $('sn-ara').value,
  });
  const sonuc = temel.filter((s) => katUygun(s, aktifKat));
  $('sn-sayac').textContent = `${sonuc.length} Türkçe GM kitapçığı gösteriliyor.`;

  $('sn-liste').innerHTML = sonuc.length
    ? sonuc.map((s) => {
        const k = KAPAKLAR[s.id];
        return `<li class="sn-kart">
        ${k ? `<a href="${esc(s.id)}/"><img class="sn-kart__foto" src="${esc(k[0])}" alt="${esc(s.ad)} — ${esc(k[1])}, Yusuf Açar" width="690" height="388" loading="lazy"></a>` : ''}
        <div class="sn-rozetler">
          <span class="sn-hap sn-hap--ana">${esc(s.sistem)}</span>
          <span class="sn-hap">${esc(s.tur)}</span>
          <span class="sn-hap">${esc(s.lisans)}</span>
        </div>
        <h3><a href="${esc(s.id)}/">${esc(s.ad)}</a></h3>
        <p class="sn-kart__ozet">${esc(s.ozet)}</p>
        <div class="sn-kart__alt">
          <span class="sn-kart__meta">${esc(s.yazar || 'Topluluk')} · ${s.sahneler.length} sahne</span>
          <a class="btn btn--primary" href="${esc(s.id)}/">Macerayı Oku</a>
        </div>
      </li>`;
      }).join('')
    : '<li class="sn-kart"><h3>Eşleşme bulunamadı</h3><p class="sn-kart__ozet">Aramayı veya kategori filtresini temizleyip tekrar dene.</p></li>';
}

$('sn-kat-bar').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sn-kat]');
  if (!b) return;
  aktifKat = b.dataset.snKat;
  for (const x of $('sn-kat-bar').querySelectorAll('button[data-sn-kat]')) {
    x.classList.toggle('btn--primary', x.dataset.snKat === aktifKat);
    x.classList.toggle('btn--secondary', x.dataset.snKat !== aktifKat);
  }
  cizListe();
});

$('senaryo-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); cizListe(); });
$('sn-sistem').addEventListener('change', cizListe);
$('sn-ara').addEventListener('input', cizListe);

$('ak-liste').innerHTML = ACIK_KAYNAK_SENARYOLAR.map((a) => `<li class="ak-kart">
  <div class="sn-rozetler">
    <span class="sn-hap sn-hap--ana">${esc(a.sistem)}</span>
    <span class="sn-hap">${esc(a.lisans)}</span>
  </div>
  <h3>${esc(a.ad)}</h3>
  <p>${esc(a.ozet)}</p>
  <div class="ak-kart__alt">
    <span class="sn-kart__meta">${esc(a.yazar)}</span>
    <a class="btn btn--secondary" href="${esc(a.url)}" target="_blank" rel="noopener">Arşivi Aç ↗</a>
  </div>
</li>`).join('');

intKartlariCiz();
cizListe();
