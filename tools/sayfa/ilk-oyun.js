import { ROLLER_DEMO, SAHNELER, YETENEK_AD, zarCoz } from '../../assets/tools/ilk-oyun.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const d20At = () => Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) * 20) + 1;

// Sekme geçişi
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

// Mod 1: Hazır İnteraktif One-Shot
let rol = null;
let cp = 0;
let sahneId = 'rol';
let adim = 0;

function guncelleKart(sonZar = '—') {
  if (!rol) {
    $('io-rol-ad').textContent = 'Rolünü Seç';
    $('io-rol-unvan').textContent = '1. Seviye · Başlangıç';
    $('io-cp').textContent = '—';
    $('io-sahne-no').textContent = '0 / 3';
    $('io-son-zar').textContent = '—';
    $('io-rol-ozet').textContent = 'Başlamak için sağdan 4 karakterden birini seç.';
    $('io-sifirla').hidden = true;
    return;
  }
  $('io-rol-ad').textContent = rol.ad;
  $('io-rol-unvan').textContent = rol.unvan;
  $('io-cp').textContent = `${cp} / ${rol.cp}`;
  $('io-sahne-no').textContent = `${Math.min(adim, 3)} / 3`;
  $('io-son-zar').textContent = sonZar;
  $('io-rol-ozet').textContent = rol.ozet;
  $('io-sifirla').hidden = false;
}

function cizRolSecimi() {
  rol = null; cp = 0; sahneId = 'rol'; adim = 0;
  guncelleKart();
  $('io-sonuc-kutu').hidden = true;
  $('io-sahne-kutu').innerHTML = `<h2 style="margin-top:0;">Adım 0: Karakterini Seç</h2>
    <p>FRP'de önce nasıl bir kahraman oynamak istediğini seçersin. Her karakterin güçlü olduğu yetenekler farklıdır:</p>
    <div class="grid grid--top" style="margin-top:var(--s-4);">
      ${ROLLER_DEMO.map((r) => `<div class="span-6"><div class="ui ui-panel" style="padding:var(--s-4);display:grid;gap:8px;">
        <h3 style="margin:0;">${esc(r.ad)}</h3>
        <p class="t-small muted" style="margin:0;">${esc(r.unvan)} · ${r.cp} CP</p>
        <p class="t-small" style="margin:0;">${esc(r.ozet)}</p>
        <div><button type="button" class="btn btn--primary" data-rol="${esc(r.id)}">${esc(r.ad)} ile başla</button></div>
      </div></div>`).join('')}
    </div>`;
}

function cizSahne(id) {
  sahneId = id;
  const s = SAHNELER[id];
  if (!s) return;
  const bitis = id === 'son';
  $('io-sahne-kutu').innerHTML = `<h2 style="margin-top:0;">${esc(s.baslik)}</h2>
    <p style="font-size:1.05rem;line-height:1.65;">${esc(s.metin)}</p>
    <p class="t-small muted" style="border-left:3px solid var(--p-accent);padding-left:12px;"><b>FRP Mantığı:</b> ${esc(s.gmGiris)}</p>
    ${bitis ? `<div class="btn-row" style="margin-top:var(--s-4);">
      <a class="btn btn--primary" href="../karakter/?sinif=${esc(rol.id)}">Kendi ${esc(rol.ad)} Karakterini Kur</a>
      <a class="btn btn--secondary" href="../../duyurular/">Açık Discord Masalarını Gör</a>
      <button type="button" class="btn btn--secondary" id="io-tekrar">Farklı Rolle Tekrar Oyna</button>
    </div>` : `<div style="display:grid;gap:10px;margin-top:var(--s-4);">
      ${s.secenekler.map((o) => {
        const b = rol.bonus[o.yetenek] ?? 0;
        const bStr = b >= 0 ? `+${b}` : String(b);
        return `<button type="button" class="btn btn--secondary" style="justify-content:flex-start;text-align:left;height:auto;padding:12px 16px;white-space:normal;" data-secim="${esc(o.id)}">${esc(o.etiket)} — Senin bonusun: ${esc(YETENEK_AD[o.yetenek])} ${bStr}</button>`;
      }).join('')}
    </div>`}`;
}

$('io-sahne-kutu').addEventListener('click', (e) => {
  const rb = e.target.closest('button[data-rol]');
  if (rb) {
    rol = ROLLER_DEMO.find((x) => x.id === rb.dataset.rol);
    cp = rol.cp;
    adim = 1;
    guncelleKart();
    cizSahne('giris');
    return;
  }
  if (e.target.id === 'io-tekrar') { cizRolSecimi(); return; }
  const sb = e.target.closest('button[data-secim]');
  if (!sb || !rol) return;
  const s = SAHNELER[sahneId];
  const secim = s?.secenekler.find((x) => x.id === sb.dataset.secim);
  if (!secim) return;

  const r = zarCoz(rol, secim, d20At());
  cp = Math.max(1, cp - r.hasar);
  adim++;
  const bStr = r.bonus >= 0 ? `+${r.bonus}` : String(r.bonus);
  guncelleKart(`${r.d20} (${r.toplam})`);

  $('io-sonuc-kutu').hidden = false;
  $('io-sonuc-kutu').innerHTML = `<p style="margin:0 0 8px;"><b>Zar Atışı (${esc(r.yetenekAd)} · ZD ${r.zd}):</b> d20 = <b>${r.d20}</b> ${bStr} = <b>${r.toplam}</b> — ${r.kritik ? '<b>Kritik Başarı!</b>' : r.basarili ? '<b>Başarılı!</b>' : '<b>Zorlandı (Bedelli İlerleme)</b>'}</p>
    <p style="margin:0 0 8px;">${esc(r.sonucMetin)}</p>
    <p class="t-small muted" style="margin:0;"><b>GM Kutusu:</b> ${esc(r.gmDers)}</p>`;
  cizSahne(r.sonraki);
});

$('io-sifirla').addEventListener('click', cizRolSecimi);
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
