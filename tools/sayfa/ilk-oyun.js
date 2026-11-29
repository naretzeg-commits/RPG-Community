import { ROLLER_DEMO, SENARYOLAR_DEMO, YETENEK_AD, zarCoz } from '../../assets/tools/ilk-oyun.js';
import { kartPngIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const d20At = () => Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) * 20) + 1;

let sesAcik = true;
function zarSesiCal(kritik = false) {
  if (!sesAcik) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    [0, 0.06, 0.13].forEach((t, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = kritik && i === 2 ? 'triangle' : 'square';
      o.frequency.setValueAtTime(kritik && i === 2 ? 660 : 180 + i * 75, ctx.currentTime + t);
      g.gain.setValueAtTime(0.06, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + (kritik && i === 2 ? 0.25 : 0.05));
      o.connect(g); g.connect(ctx.destination);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.26);
    });
  } catch {}
}
$('io-ses-btn')?.addEventListener('click', () => {
  sesAcik = !sesAcik;
  $('io-ses-btn').textContent = sesAcik ? 'Zar sesi: Açık' : 'Zar sesi: Kapalı';
  $('io-ses-btn').setAttribute('aria-pressed', sesAcik ? 'true' : 'false');
});

function modSec(ai) {
  $('io-panel-hazir').hidden = ai;
  $('io-panel-ai').hidden = !ai;
  $('io-mod-hazir').className = 'btn ' + (ai ? 'btn--secondary' : 'btn--primary');
  $('io-mod-hazir').setAttribute('aria-selected', ai ? 'false' : 'true');
  $('io-mod-ai').className = 'btn ' + (ai ? 'btn--primary' : 'btn--secondary');
  $('io-mod-ai').setAttribute('aria-selected', ai ? 'true' : 'false');
}
$('io-mod-hazir').addEventListener('click', () => modSec(false));
$('io-mod-ai').addEventListener('click', () => modSec(true));

let senaryoId = 'kis-hani';
let rol = null;
let cp = 0;
let sahneId = 'rol';
let bekleyenSonraki = null;
let atisSayisi = 0;

const TAMAM_DEPO = 'rpgcommunity-ilk-oyun-tamam-v1';
let tamamlanan = new Set();
try {
  const k = JSON.parse(localStorage.getItem(TAMAM_DEPO) || '[]');
  if (Array.isArray(k)) tamamlanan = new Set(k);
} catch {}

function ilerlemeGuncelle() {
  const toplam = Object.keys(SENARYOLAR_DEMO).length;
  const adet = [...tamamlanan].filter((id) => SENARYOLAR_DEMO[id]).length;
  const el = $('io-ilerleme');
  if (el) {
    el.textContent = adet === toplam
      ? `Tebrikler! ${adet} / ${toplam} mini maceranın tamamını bitirdin.`
      : `Tamamlanan maceralar: ${adet} / ${toplam}`;
  }
  for (const b of document.querySelectorAll('button[data-senaryo]')) {
    const id = b.dataset.senaryo;
    const temel = b.dataset.etiket || b.textContent.replace(/^✓\s*/, '');
    b.dataset.etiket = temel;
    b.textContent = tamamlanan.has(id) ? `✓ ${temel}` : temel;
  }
}

function aktifSenaryo() {
  return SENARYOLAR_DEMO[senaryoId] || SENARYOLAR_DEMO['kis-hani'];
}

function adimGuncelle(no) {
  const adimlar = aktifSenaryo().adimlar;
  $('io-adimlar').innerHTML = adimlar
    .map((ad, i) => `<li data-adim="${i}" class="${i < no ? 'tamam' : i === no ? 'aktif' : ''}">${esc(ad)}</li>`)
    .join('');
}

document.addEventListener('click', (e) => {
  const sb = e.target.closest('button[data-senaryo]');
  if (!sb) return;
  senaryoId = sb.dataset.senaryo;
  for (const b of document.querySelectorAll('button[data-senaryo]')) {
    b.className = 'btn ' + (b.dataset.senaryo === senaryoId ? 'btn--primary' : 'btn--secondary');
  }
  cizRolSecimi();
});

function d20Svg(deger, kritik, felaket) {
  const dolgu = kritik ? '#991b1b' : felaket ? '#18181b' : '#7f1d1d';
  const kenar = kritik ? '#facc15' : felaket ? '#a1a1aa' : '#ef4444';
  return `<svg class="zar-svg io-d20-svg" viewBox="0 0 100 100" width="76" height="76" aria-hidden="true">
    <polygon points="50,5 89,27 89,73 50,95 11,73 11,27" fill="${dolgu}" stroke="${kenar}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="50,18 78,68 22,68" fill="none" stroke="${kenar}" stroke-width="1.5" opacity="0.5"/>
    <text x="50" y="59" text-anchor="middle" fill="#ffffff" font-family="ui-monospace,monospace" font-size="30" font-weight="700">${deger}</text>
  </svg>`;
}

function guncelleKart() {
  if (!rol) {
    $('io-rol-img').hidden = true;
    $('io-hp-kutu').hidden = true;
    $('io-rol-ad').textContent = 'Kahramanını Seç';
    $('io-rol-unvan').textContent = '1. Seviye · Başlangıç';
    $('io-stat-rozetler').innerHTML = '';
    $('io-rol-ozet').textContent = 'Sağdan 4 kahramandan birine tıkla, macera hemen başlasın.';
    $('io-sifirla').hidden = true;
    return;
  }
  $('io-rol-img').src = rol.gorsel;
  $('io-rol-img').alt = `${rol.ad} portresi`;
  $('io-rol-img').hidden = false;
  $('io-hp-kutu').hidden = false;
  $('io-rol-ad').textContent = rol.ad;
  $('io-rol-unvan').textContent = rol.unvan;
  $('io-cp').textContent = `${cp} / ${rol.cp}`;
  $('io-hp-dolgu').style.width = `${Math.max(8, Math.round((cp / rol.cp) * 100))}%`;
  $('io-stat-rozetler').innerHTML = Object.entries(rol.bonus)
    .map(([k, v]) => `<span class="io-rozet">${esc(YETENEK_AD[k])} <b>${v >= 0 ? '+' + v : v}</b></span>`)
    .join('');
  $('io-rol-ozet').textContent = rol.ozet;
  $('io-sifirla').hidden = false;
}

function cizRolSecimi() {
  rol = null; cp = 0; sahneId = 'rol'; bekleyenSonraki = null; atisSayisi = 0;
  adimGuncelle(0);
  guncelleKart();
  $('io-sahne-kutu').innerHTML = `<div class="io-sahne-ic">
    <h2 style="margin:0 0 6px;">Kahramanını Seç ve Başla</h2>
    <p class="t-small muted" style="margin:0 0 var(--s-4);">Her karakterin güçlü olduğu yetenekler farklıdır; birine tıkla ve ilk sahneye gir:</p>
    <div class="io-rol-izgara">
      ${ROLLER_DEMO.map((r) => {
        const gucluler = Object.entries(r.bonus).sort((a, b) => b[1] - a[1]).slice(0, 2)
          .map(([k, v]) => `${YETENEK_AD[k]} +${v}`).join(' · ');
        return `<button type="button" class="io-rol-kart" data-rol="${esc(r.id)}">
          <img src="${esc(r.gorsel)}" alt="${esc(r.ad)} portresi" width="240" height="160">
          <div class="io-rol-kart__govde">
            <b>${esc(r.ad)}</b>
            <span class="t-small muted">${esc(r.unvan)} · ${r.cp} CP</span>
            <span class="io-rozet">${esc(gucluler)}</span>
          </div>
        </button>`;
      }).join('')}
    </div>
  </div>`;
}

function cizSahne(id) {
  sahneId = id;
  bekleyenSonraki = null;
  const s = aktifSenaryo().sahneler[id];
  if (!s) return;
  adimGuncelle(s.adimNo || 1);
  const bitis = id === 'son';
  if (bitis && !tamamlanan.has(senaryoId)) {
    tamamlanan.add(senaryoId);
    try { localStorage.setItem(TAMAM_DEPO, JSON.stringify([...tamamlanan])); } catch {}
    ilerlemeGuncelle();
  }
  $('io-sahne-kutu').innerHTML = `<div class="io-sahne-ust io-atm--${esc(s.atmosfer || 'kar')}">
      <img class="io-sahne-gorsel io-ken-burns" src="${esc(s.gorsel)}" alt="${esc(s.gorselAlt || s.baslik)}" width="720" height="260">
      <div class="io-atmosfer" aria-hidden="true"></div>
      <div class="io-sahne-etiket">
        <h2>${esc(s.baslik)}</h2>
      </div>
    </div>
    <div class="io-sahne-ic io-giris-anim">
      <p style="font-size:1.05rem;line-height:1.6;margin:0 0 var(--s-3);">${esc(s.metin)}</p>
      <p class="io-ipucu"><b>FRP Mantığı:</b> ${esc(s.gmGiris)}</p>
      ${bitis ? `<div class="io-stat-rozetler" style="margin-top:var(--s-3);">
        <span class="io-rozet">Kahraman: <b>${esc(rol.ad)}</b></span>
        <span class="io-rozet">Kalan Can: <b>${cp}/${rol.cp} CP</b></span>
        <span class="io-rozet">Atılan d20: <b>${atisSayisi}</b></span>
      </div>
      <div class="btn-row" style="margin-top:var(--s-4);">
        <button type="button" class="btn btn--primary" id="io-sertifika">İlk FRP Sertifikası PNG İndir</button>
        <button type="button" class="btn btn--secondary" id="io-sonraki-senaryo">Sıradaki Senaryoyu Oyna →</button>
        <a class="btn btn--secondary" href="../karakter/?sinif=${esc(rol.id)}">Kendi ${esc(rol.ad)} Karakterini Kur</a>
        <a class="btn btn--secondary" href="../../duyurular/">Açık Discord Masaları</a>
        <button type="button" class="btn btn--secondary" id="io-tekrar">Tekrar Oyna</button>
      </div>` : `<div class="io-secimler">
        ${s.secenekler.map((o) => {
          const b = rol.bonus[o.yetenek] ?? 0;
          const bStr = b >= 0 ? `+${b}` : String(b);
          const sans = Math.min(95, Math.max(5, (21 - (o.zd - b)) * 5));
          return `<button type="button" class="io-secim-kart" data-secim="${esc(o.id)}">
            <span class="io-secim-kart__baslik">${esc(o.etiket.replace(/\s*\([^)]+\)\s*$/, ''))}</span>
            <span class="io-secim-kart__alt">
              <span class="io-rozet">${esc(YETENEK_AD[o.yetenek])} ${bStr}</span>
              <span class="io-rozet">ZD ${o.zd}</span>
              <span class="io-rozet io-rozet--sans">%${sans} başarı şansı</span>
            </span>
          </button>`;
        }).join('')}
      </div>`}
      <div id="io-zar-sonuc"></div>
    </div>`;
}

$('io-sahne-kutu').addEventListener('click', (e) => {
  const rb = e.target.closest('button[data-rol]');
  if (rb) {
    rol = ROLLER_DEMO.find((x) => x.id === rb.dataset.rol);
    cp = rol.cp;
    guncelleKart();
    cizSahne('giris');
    return;
  }
  if (e.target.id === 'io-tekrar') { cizRolSecimi(); return; }
  if (e.target.id === 'io-sonraki-senaryo') {
    const anahtarlar = Object.keys(SENARYOLAR_DEMO);
    const idx = anahtarlar.indexOf(senaryoId);
    senaryoId = anahtarlar[(idx + 1) % anahtarlar.length];
    for (const b of document.querySelectorAll('button[data-senaryo]')) {
      b.className = 'btn ' + (b.dataset.senaryo === senaryoId ? 'btn--primary' : 'btn--secondary');
    }
    cizRolSecimi();
    return;
  }
  if (e.target.id === 'io-sertifika' && rol) {
    kartPngIndir({
      baslik: 'RPG Community — İlk FRP Maceramı Tamamladım!',
      alt: `${aktifSenaryo().ad} · Kahraman: ${rol.ad} (${cp}/${rol.cp} CP)`,
      satirlar: [
        'd20 + Yetenek Bonusu, Zorluk Derecesi (ZD) ve yaratıcı rol yapma mantığını oynayarak tamamladı.',
        'Sıradaki adım: Discord sunucumuzdaki yeni başlayan masalarına katıl!',
      ],
      dosyaAdi: 'ilk-frp-sertifikam.png',
    });
    return;
  }
  if (e.target.id === 'io-devam' && bekleyenSonraki) { cizSahne(bekleyenSonraki); return; }
  const sb = e.target.closest('button[data-secim]');
  if (!sb || !rol || bekleyenSonraki) return;
  const s = aktifSenaryo().sahneler[sahneId];
  const secim = s?.secenekler.find((x) => x.id === sb.dataset.secim);
  if (!secim) return;

  const r = zarCoz(rol, secim, d20At());
  atisSayisi++;
  zarSesiCal(r.kritik);
  cp = Math.max(1, cp - r.hasar);
  bekleyenSonraki = r.sonraki;
  guncelleKart();
  if (r.hasar > 0) {
    const k = $('io-hp-kutu');
    k.classList.remove('io-hp-darbe');
    void k.offsetWidth;
    k.classList.add('io-hp-darbe');
  }

  // Seçenekleri kilitle, zar sonucunu ve "Sonraki Sahneye Geç" düğmesini görsel kutuda göster
  for (const b of $('io-sahne-kutu').querySelectorAll('button[data-secim]')) {
    b.disabled = true;
    if (b === sb) b.classList.add('io-secim-kart--secili');
  }
  const bStr = r.bonus >= 0 ? `+${r.bonus}` : String(r.bonus);
  const durum = r.kritik ? 'Kritik Başarı (Doğal 20)!' : r.basarili ? 'Başarılı!' : 'Zorlandı (Bedelli İlerleme)';
  $('io-zar-sonuc').innerHTML = `<div class="io-sonuc-kart ${r.basarili ? 'io-sonuc-kart--basari' : 'io-sonuc-kart--bedel'}">
    <div class="io-sonuc-ust">
      <div class="zar-3d-oge" id="io-d20-yuva">${d20Svg(r.d20, r.kritik, r.felaket)}</div>
      <div>
        <p class="t-small muted" style="margin:0;">${esc(r.yetenekAd)} Testi · ZD ${r.zd}</p>
        <p style="margin:2px 0;font-size:1.15rem;"><b>d20 (${r.d20}) ${bStr} = ${r.toplam}</b> — ${esc(durum)}</p>
        <p style="margin:4px 0 0;">${esc(r.sonucMetin)}</p>
      </div>
    </div>
    <p class="io-ipucu" style="margin:var(--s-3) 0 0;"><b>GM Kutusu:</b> ${esc(r.gmDers)}</p>
    <div class="btn-row" style="margin-top:var(--s-3);">
      <button type="button" class="btn btn--primary" id="io-devam">${r.sonraki === 'son' ? 'Finali Gör →' : 'Sonraki Sahneye Geç →'}</button>
    </div>
  </div>`;
  const azHareket = document.documentElement.classList.contains('az-hareket') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const txtEl = $('io-d20-yuva')?.querySelector('text');
  if (txtEl && !azHareket) {
    let adim = 0;
    const t = setInterval(() => {
      adim++;
      if (adim >= 6) { clearInterval(t); txtEl.textContent = String(r.d20); return; }
      txtEl.textContent = String(((r.d20 + adim * 5) % 20) + 1);
    }, 40);
  }
});

$('io-sifirla').addEventListener('click', cizRolSecimi);
ilerlemeGuncelle();
cizRolSecimi();

// Mod 2: Serbest Metin AI GM (Cloudflare Worker veya tarayıcı içi Gemini API anahtarı)
const AI_SISTEM = 'Sen yeni başlayanlara Türkçe masaüstü FRP (D&D 5e SRD) mantığını 10 dakikalık kısa bir macerayla öğreten samimi bir Oyun Yöneticisisin (GM). Yanıtların en fazla 4-5 kısa cümle olsun. Her yanıtın sonunda oyuncuya 2-3 örnek seçenek ver ve gerektiğinde tek bir d20 testi (ör. "İkna ZD 11") iste. Her hamleden sonra 1 cümlelik "[FRP İpucu: ...]" ekle.';
let gecmis = [];
let aiAyar = { worker: '', key: '' };

function logEkle(kim, metin) {
  const log = $('ai-log');
  if (gecmis.length <= 1 && log.querySelector('.muted')) log.innerHTML = '';
  const div = document.createElement('div');
  div.style.cssText = 'padding:10px 12px;border-radius:8px;background:var(--p-bg);border:1px solid var(--line,rgba(241,239,236,.16));';
  div.innerHTML = `<p class="t-small muted" style="margin:0 0 4px;"><b>${esc(kim)}</b></p><p style="margin:0;white-space:pre-wrap;">${esc(metin)}</p>`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

async function aiCagir(kullaniciMetni) {
  gecmis.push({ role: 'user', parts: [{ text: kullaniciMetni }] });
  logEkle('Sen', kullaniciMetni);
  $('ai-gonder').disabled = true;
  $('ai-durum').textContent = 'GM düşünüyor...';
  try {
    let yanitMetin = '';
    if (aiAyar.worker) {
      const r = await fetch(aiAyar.worker, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gecmis }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.hata || 'Worker yanıt vermedi.');
      yanitMetin = d.yanit || '';
    } else {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(aiAyar.key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: AI_SISTEM }] },
          contents: gecmis,
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || 'Gemini API hatası.');
      yanitMetin = d.candidates?.[0]?.content?.parts?.[0]?.text || '';
    }
    if (!yanitMetin) throw new Error('Boş yanıt döndü.');
    gecmis.push({ role: 'model', parts: [{ text: yanitMetin }] });
    logEkle('Oyun Yöneticisi (AI GM)', yanitMetin);
    $('ai-durum').textContent = 'Sıra sende.';
  } catch (err) {
    $('ai-durum').textContent = `Hata: ${err.message}`;
  } finally {
    $('ai-gonder').disabled = false;
  }
}

$('ai-ayar-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const w = $('ai-worker').value.trim();
  const k = $('ai-key').value.trim();
  if (!w && !k) { $('ai-durum').textContent = 'Önce bir Cloudflare Worker URL\'si veya kendi Gemini API anahtarını gir.'; return; }
  aiAyar = { worker: w, key: k };
  try { if (k) sessionStorage.setItem('rpg-gemini-key', k); } catch {}
  gecmis = [];
  $('ai-log').innerHTML = '';
  aiCagir('Merhaba GM! FRP\'ye yeni başlıyorum. Bana 10 dakikalık kısa, Anadolu/fantezi temalı bir başlangıç sahnesi açar mısın?');
});

$('ai-sohbet-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  if (!aiAyar.worker && !aiAyar.key) { $('ai-durum').textContent = 'Önce soldan oturumu başlat.'; return; }
  const m = $('ai-mesaj').value.trim();
  if (!m) return;
  $('ai-mesaj').value = '';
  aiCagir(m);
});

$('ai-d20').addEventListener('click', () => {
  const z = d20At();
  const me = $('ai-mesaj');
  me.value = (me.value.trim() ? me.value.trim() + ' ' : '') + `[d20 zarım: ${z}]`;
  me.focus();
});
