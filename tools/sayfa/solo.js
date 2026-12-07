import {
  DERECELER, OLASILIKLAR, SOLO_MACERA, SOLO_ROL, esc,
  yeminEkle, yeminIlerlet, yeminSil, yeminListeHtml,
  hareketZariAt, yeminTamamlaZari, kahinSor, eylemTemaCek,
} from '../../assets/tools/solo.js';
import {
  durumBaslat, secenekDurumu, secenekUygula, esyaKullan,
  geriAl, durumSerilestir, durumYukle,
} from '../../assets/tools/senaryo-motoru.js';
import { YETENEK_AD } from '../../assets/tools/ilk-oyun.js';
import { mdIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-solo-v1';
const KAYNAK_DEPO = 'rpgcommunity-solo-kaynak-v2';
const GUNLUK_DEPO = 'rpgcommunity-solo-gunluk-v2';
const OYUN_DEPO = 'rpgcommunity-solo-oyun-v2';

$('sl-derece').innerHTML = DERECELER.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join('');
$('sl-olasilik').innerHTML = OLASILIKLAR.map((o) => `<option value="${esc(o.id)}"${o.id === 'elli' ? ' selected' : ''}>${esc(o.ad)}</option>`).join('');

// ---- Sekmeler
function sekmeSec(oyun) {
  $('sl-panel-masa').hidden = oyun;
  $('sl-panel-oyun').hidden = !oyun;
  $('sl-tab-masa').className = 'btn ' + (oyun ? 'btn--secondary' : 'btn--primary');
  $('sl-tab-masa').setAttribute('aria-selected', oyun ? 'false' : 'true');
  $('sl-tab-oyun').className = 'btn ' + (oyun ? 'btn--primary' : 'btn--secondary');
  $('sl-tab-oyun').setAttribute('aria-selected', oyun ? 'true' : 'false');
}
$('sl-tab-masa').addEventListener('click', () => sekmeSec(false));
$('sl-tab-oyun').addEventListener('click', () => sekmeSec(true));

// ---- Kaynaklar (Can, Ruh, Erzak, İvme)
let kaynaklar = { can: 5, ruh: 5, erzak: 5, ivme: 2 };
try {
  const k = JSON.parse(localStorage.getItem(KAYNAK_DEPO) || 'null');
  if (k && typeof k === 'object') kaynaklar = { ...kaynaklar, ...k };
} catch {}
const KAYNAK_TANIM = [
  { id: 'can', ad: 'Can', min: 0, max: 5 },
  { id: 'ruh', ad: 'Ruh', min: 0, max: 5 },
  { id: 'erzak', ad: 'Erzak', min: 0, max: 5 },
  { id: 'ivme', ad: 'İvme', min: -6, max: 10 },
];
function kaynakKaydet() { try { localStorage.setItem(KAYNAK_DEPO, JSON.stringify(kaynaklar)); } catch {} }
function kaynakCiz() {
  $('sl-kaynak-grid').innerHTML = KAYNAK_TANIM.map((k) => `<div class="sl-kaynak">
    <span class="t-small muted">${esc(k.ad)}</span>
    <b>${kaynaklar[k.id] > 0 && k.id === 'ivme' ? '+' + kaynaklar[k.id] : kaynaklar[k.id]}</b>
    <div class="sl-kaynak__btn sl-no-print">
      <button type="button" class="btn btn--secondary" data-k-id="${esc(k.id)}" data-k-d="-1" aria-label="${esc(k.ad)} azalt">−</button>
      <button type="button" class="btn btn--secondary" data-k-id="${esc(k.id)}" data-k-d="1" aria-label="${esc(k.ad)} artır">+</button>
    </div>
  </div>`).join('');
}
$('sl-kaynak-grid').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-k-id]');
  if (!b) return;
  const t = KAYNAK_TANIM.find((x) => x.id === b.dataset.kId);
  if (!t) return;
  kaynaklar[t.id] = Math.max(t.min, Math.min(t.max, (kaynaklar[t.id] ?? 0) + Number(b.dataset.kD)));
  kaynakKaydet();
  kaynakCiz();
});

// ---- Günlük
let gunluk = [];
try {
  const g = JSON.parse(localStorage.getItem(GUNLUK_DEPO) || 'null');
  if (Array.isArray(g)) gunluk = g;
} catch {}
function gunlukEkle(satir) {
  gunluk.unshift(satir);
  gunluk = gunluk.slice(0, 60);
  try { localStorage.setItem(GUNLUK_DEPO, JSON.stringify(gunluk)); } catch {}
  gunlukCiz();
}
function gunlukCiz() {
  $('sl-gunluk-liste').innerHTML = gunluk.length
    ? gunluk.map((s) => `<li>${esc(s)}</li>`).join('')
    : '<li class="muted">Hareket zarları, Kâhin yanıtları ve sahne notların burada birikir.</li>';
}
$('sl-not-form').addEventListener('submit', (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  const v = $('sl-oturum-not').value.trim();
  if (!v) return;
  $('sl-oturum-not').value = '';
  gunlukEkle(`Not: ${v}`);
});
$('sl-gunluk-temizle').addEventListener('click', () => {
  gunluk = [];
  try { localStorage.removeItem(GUNLUK_DEPO); } catch {}
  gunlukCiz();
});
$('sl-md-indir').addEventListener('click', () => {
  const md = [
    '# Solo FRP Oturum Günlüğü (Ironsworn)',
    '',
    `- **Can:** ${kaynaklar.can}/5 · **Ruh:** ${kaynaklar.ruh}/5 · **Erzak:** ${kaynaklar.erzak}/5 · **İvme:** ${kaynaklar.ivme}`,
    '',
    '## Demir Yeminler',
    ...(yeminler.length ? yeminler.map((y) => `- ${y.baslik} (${y.derece}, ${Math.floor(y.tik / 4)}/10 kutu)${y.not ? ' — ' + y.not : ''}`) : ['- Henüz yemin yok']),
    '',
    '## Oturum Kayıtları',
    ...(gunluk.length ? [...gunluk].reverse().map((s) => `- ${s}`) : ['- Henüz kayıt yok']),
  ].join('\n');
  mdIndir('solo-frp-gunluk.md', md);
});

// ---- Hareket Zarı
$('sl-zar-form').addEventListener('submit', (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  const r = hareketZariAt({ yetenek: Number($('sl-yet').value || 0), ek: Number($('sl-ek').value || 0) });
  const kutu = $('sl-zar-sonuc');
  kutu.className = `sl-sonuc-kutu sl-sonuc-kutu--${r.sonuc}`;
  kutu.innerHTML = `<p style="margin:0 0 4px;"><b>${esc(r.etiket)}</b></p>
    <p class="t-small muted" style="margin:0;">Eylem: 1d6 (${r.eylem}) + ${r.yetenek}${r.ek ? (r.ek > 0 ? ' + ' + r.ek : ' − ' + Math.abs(r.ek)) : ''} = <b>${r.skor}</b> · Meydan Okuma: <b>${r.m1}</b> ve <b>${r.m2}</b></p>`;
  gunlukEkle(`Hareket Zarı: ${r.skor} vs [${r.m1}, ${r.m2}] → ${r.etiket}`);
});

// ---- Kâhin
$('sl-kahin-form').addEventListener('submit', (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  const r = kahinSor($('sl-olasilik').value);
  const kutu = $('sl-kahin-sonuc');
  kutu.className = `sl-sonuc-kutu ${r.evet ? 'sl-sonuc-kutu--guclu' : 'sl-sonuc-kutu--basarisiz'}`;
  kutu.innerHTML = `<p style="margin:0 0 4px;"><b>${esc(r.yanit)}</b> <span class="t-small muted">(d100: ${r.zar} / ≤ ${r.esik})</span></p>
    <p class="t-small muted" style="margin:0;">Olasılık: ${esc(r.olasilik)}</p>`;
  gunlukEkle(`Kâhin (${r.olasilik}): ${r.yanit} [${r.zar}]`);
});
$('sl-ilham-btn').addEventListener('click', () => {
  const r = eylemTemaCek();
  const kutu = $('sl-kahin-sonuc');
  kutu.className = 'sl-sonuc-kutu sl-sonuc-kutu--zayif';
  kutu.innerHTML = `<p style="margin:0 0 4px;"><b>${esc(r.eylem)} + ${esc(r.tema)}</b></p>
    <p class="t-small muted" style="margin:0;">Sahneyi veya sıradaki olayı bu iki kavramla yorumla.</p>`;
  gunlukEkle(`Kâhin İlhamı: ${r.eylem} + ${r.tema}`);
});

// ---- Demir Yeminler
let yeminler = [];
try {
  const k = JSON.parse(localStorage.getItem(DEPO) || 'null');
  if (Array.isArray(k)) yeminler = k;
} catch {}
function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(yeminler)); } catch {} }
function ciz() { $('sl-liste').innerHTML = yeminListeHtml(yeminler); }

$('solo-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const baslik = $('sl-baslik').value.trim();
  if (!baslik) { $('sl-durum').textContent = 'Önce bir yemin yaz.'; return; }
  yeminler = yeminEkle(yeminler, { baslik, derece: $('sl-derece').value, not: $('sl-not').value });
  kaydet();
  ciz();
  gunlukEkle(`Yeni Demir Yemin: ${baslik} (${$('sl-derece').value})`);
  $('sl-baslik').value = '';
  $('sl-not').value = '';
  $('sl-durum').textContent = 'Yemin deftere eklendi.';
});

$('sl-liste').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.ileri) yeminler = yeminIlerlet(yeminler, b.dataset.ileri, 1);
  else if (b.dataset.geri) yeminler = yeminIlerlet(yeminler, b.dataset.geri, -1);
  else if (b.dataset.tamamla) {
    const y = yeminler.find((x) => x.id === b.dataset.tamamla);
    if (y) {
      const r = yeminTamamlaZari(y.tik);
      $('sl-durum').textContent = `"${y.baslik}" sınandı (${r.ilerleme} vs ${r.m1}, ${r.m2}): ${r.aciklama}`;
      gunlukEkle(`Yemin Sınaması (${y.baslik}): ${r.ilerleme} vs [${r.m1}, ${r.m2}] → ${r.aciklama}`);
    }
    return;
  } else if (b.dataset.sil) yeminler = yeminSil(yeminler, b.dataset.sil);
  else return;
  kaydet();
  ciz();
});

// ---- Oynanabilir Solo Giriş Macerası (senaryo-motoru.js)
let oyunDurum = null;
let sonZarMesaj = '';
try {
  oyunDurum = durumYukle(localStorage.getItem(OYUN_DEPO), SOLO_MACERA);
} catch {}
if (!oyunDurum) oyunDurum = durumBaslat(SOLO_MACERA, SOLO_ROL);

function oyunKaydet() {
  try { localStorage.setItem(OYUN_DEPO, durumSerilestir(oyunDurum)); } catch {}
}

function oyunCiz() {
  const s = SOLO_MACERA.sahneler[oyunDurum.sahneId];
  if (!s) return;
  const bitis = Boolean(oyunDurum.bitti || s.bitis || !s.secenekler?.length);
  const esyalar = (oyunDurum.envanter || []).map((e) => (e.tip === 'sifa' || e.tip === 'bonus'
    ? `<button type="button" class="btn btn--secondary" data-sl-esya="${esc(e.id)}" style="padding:4px 10px;font-size:12px;">${esc(e.ad)}</button>`
    : `<span class="sl-hap">${esc(e.ad)}</span>`)).join(' ');

  const secimler = bitis
    ? `<div class="sl-sonuc-kutu sl-sonuc-kutu--guclu">
        <p style="margin:0 0 4px;"><b>${esc(s.sonTip || 'Tamamlandı')} · ${esc(s.sonUnvan || '')}</b></p>
        <p class="t-small muted" style="margin:0;">${esc(s.gmGiris || '')}</p>
      </div>
      <div class="btn-row">
        ${oyunDurum.gecmis.length ? '<button type="button" class="btn btn--secondary" id="sl-oyun-geri">↶ Son Karara Dön</button>' : ''}
        <button type="button" class="btn btn--primary" id="sl-oyun-sifirla">Farklı Rota İçin Baştan Oyna</button>
        <button type="button" class="btn btn--secondary" id="sl-masaya-don">Solo Masasına Geç</button>
      </div>`
    : `<div class="sl-secimler">${(s.secenekler || []).map((o) => {
        const k = secenekDurumu(oyunDurum, o);
        if (!k.gorunur) return '';
        return `<button type="button" class="sl-secim" data-sl-secim="${esc(o.id)}" ${k.acik ? '' : 'disabled'}>
          <span><b>${esc(o.etiket)}</b>${!k.acik ? `<br><span class="t-small muted">Kilitli: ${esc(k.neden)}</span>` : ''}</span>
          <span class="sl-hap">${k.otomatikBonus ? `+${k.otomatikBonus} Avantaj` : esc(YETENEK_AD[o.yetenek] || 'Karar')}</span>
        </button>`;
      }).join('')}</div>`;

  $('sl-oyun-kutu').innerHTML = `
    <div class="sl-hud">
      <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
        <span class="sl-hap">Can: ${oyunDurum.cp}/${oyunDurum.maxCp}</span>
        <span class="sl-hap">Köy: ${oyunDurum.itibar.koy ?? 0}</span>
        <span class="sl-hap">Yemin: ${oyunDurum.itibar.yemin ?? 0}</span>
        ${esyalar}
      </div>
      <div class="btn-row">
        ${oyunDurum.gecmis.length ? '<button type="button" class="btn btn--secondary" id="sl-oyun-geri">↶ Geri Al</button>' : ''}
        <button type="button" class="btn btn--secondary" id="sl-oyun-sifirla">Baştan</button>
      </div>
    </div>
    ${sonZarMesaj ? `<div class="sl-sonuc-kutu sl-sonuc-kutu--zayif">${sonZarMesaj}</div>` : ''}
    <div class="prose">
      <h2 style="margin:0 0 8px;">${esc(s.baslik)}</h2>
      <p style="margin:0 0 8px;">${esc(s.metin)}</p>
      ${s.gmGiris && !bitis ? `<p class="t-small muted" style="margin:0;">${esc(s.gmGiris)}</p>` : ''}
    </div>
    ${secimler}`;
}

$('sl-oyun-kutu').addEventListener('click', (e) => {
  if (e.target.id === 'sl-masaya-don') { sekmeSec(false); return; }
  if (e.target.id === 'sl-oyun-sifirla') {
    oyunDurum = durumBaslat(SOLO_MACERA, SOLO_ROL);
    sonZarMesaj = '';
    oyunKaydet();
    oyunCiz();
    return;
  }
  if (e.target.id === 'sl-oyun-geri') {
    const res = geriAl(oyunDurum);
    if (res.geriAlindi) {
      oyunDurum = res.durum;
      sonZarMesaj = '';
      oyunKaydet();
      oyunCiz();
    }
    return;
  }
  const eb = e.target.closest('button[data-sl-esya]');
  if (eb) {
    const res = esyaKullan(oyunDurum, eb.dataset.slEsya);
    if (res.kullanildi) {
      oyunDurum = res.durum;
      sonZarMesaj = `<b>Eşya:</b> ${esc(res.mesaj)}`;
      oyunKaydet();
      oyunCiz();
    }
    return;
  }
  const sb = e.target.closest('button[data-sl-secim]');
  if (!sb || sb.disabled) return;
  const res = secenekUygula(SOLO_MACERA, oyunDurum, sb.dataset.slSecim);
  if (res.engellendi) return;
  oyunDurum = res.durum;
  const r = res.zarSonuc;
  sonZarMesaj = `<b>${r.basarili ? 'Başarılı' : 'Bedelli'}</b> (${esc(r.ozet)}) — ${esc(r.sonucMetin)}${r.etkiler?.length ? ` <span class="t-small muted">[${esc(r.etkiler.join(' · '))}]</span>` : ''}`;
  oyunKaydet();
  oyunCiz();
});

kaynakCiz();
gunlukCiz();
ciz();
oyunCiz();
