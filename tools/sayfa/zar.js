import { zarAt, sonucMetni } from '../../assets/tools/zar.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const gecmis = [];
let son = null;
const TEMEL_ZARLAR = [4, 6, 8, 10, 12, 20, 100];
const HAZIR_IFADELER = ['2d20', 'd20 avantaj', 'd20 dezavantaj', '4d6k3', '2d6+1d4', '8d6'];

const DEPO_3D = 'rpgcommunity-zar-3d-v1';
const DEPO_SES = 'rpgcommunity-zar-ses-tip-v1';
const cb3d = $('zr-3d');
const selSes = $('zr-ses-tip');
const tepsi = $('zr-tepsi');
try {
  const kayit = localStorage.getItem(DEPO_3D);
  if (kayit === '0') cb3d.checked = false;
  else if (kayit === null && matchMedia('(prefers-reduced-motion: reduce)').matches) cb3d.checked = false;
  const sTip = localStorage.getItem(DEPO_SES);
  if (selSes && ['tahta', 'metal', 'dijital', 'sessiz'].includes(sTip)) selSes.value = sTip;
} catch {}
selSes?.addEventListener('change', () => {
  try { localStorage.setItem(DEPO_SES, selSes.value); } catch {}
  zarSesiCal(false);
});

function zarSesiCal(kritik = false) {
  const tip = selSes?.value || 'tahta';
  if (tip === 'sessiz') return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const now = ctx.currentTime;
    if (tip === 'tahta') {
      // Gerçekçi tahta masada zar yuvarlanması: kısa bandpass gürültü darbeleri + sıcak ahşap tıkırtısı
      [0, 0.048, 0.105, 0.175, 0.255].forEach((t, i) => {
        const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.032), ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let k = 0; k < data.length; k++) data[k] = (Math.random() * 2 - 1) * Math.exp(-k / (data.length * 0.28));
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const flt = ctx.createBiquadFilter();
        flt.type = 'bandpass';
        flt.frequency.setValueAtTime(620 + (i % 3) * 240 + Math.random() * 140, now + t);
        flt.Q.setValueAtTime(3.2, now + t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.28 * (1 - i * 0.12), now + t);
        g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.032);
        src.connect(flt); flt.connect(g); g.connect(ctx.destination);
        src.start(now + t);
      });
    } else if (tip === 'metal') {
      // Ağır metal zar: yüksek inharmonik çınlama + net son vuruş
      [0, 0.06, 0.135, 0.22].forEach((t, i) => {
        [1480, 2310, 3420].forEach((fr, j) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(fr + i * 110 + (kritik ? 220 : 0), now + t);
          g.gain.setValueAtTime(0.035 / (j + 1), now + t);
          g.gain.exponentialRampToValueAtTime(0.0008, now + t + (i === 3 ? 0.22 : 0.07));
          o.connect(g); g.connect(ctx.destination);
          o.start(now + t); o.stop(now + t + 0.24);
        });
      });
    } else {
      // Dijital sentetik tıkırtı
      [0, 0.055, 0.12].forEach((t, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = kritik && i === 2 ? 'triangle' : 'square';
        o.frequency.setValueAtTime(kritik && i === 2 ? 660 : 170 + i * 80, now + t);
        g.gain.setValueAtTime(0.055, now + t);
        g.gain.exponentialRampToValueAtTime(0.001, now + t + (kritik && i === 2 ? 0.24 : 0.045));
        o.connect(g); g.connect(ctx.destination);
        o.start(now + t); o.stop(now + t + 0.25);
      });
    }
  } catch {}
}

function guncelle3d() {
  tepsi.hidden = !cb3d.checked;
  if (cb3d.checked && son) tepsiCiz(son, false);
}
cb3d.addEventListener('change', () => {
  try { localStorage.setItem(DEPO_3D, cb3d.checked ? '1' : '0'); } catch {}
  guncelle3d();
});

const ZAR_RENK = {
  4: ['#7c2d12', '#f97316'],
  6: ['#1e3a5f', '#38bdf8'],
  8: ['#14532d', '#4ade80'],
  10: ['#4c1d95', '#a78bfa'],
  12: ['#701a75', '#e879f9'],
  20: ['#7f1d1d', '#ef4444'],
  100: ['#3f3f46', '#facc15'],
};

function zarSvg(yuz, deger, boyut = 84) {
  const [dolgu, kenar] = ZAR_RENK[yuz] || ['#27272a', '#e4002b'];
  const y = String(deger);
  const fz = y.length >= 3 ? 22 : y.length === 2 ? 28 : 32;
  let sekil = '';
  let ty = 59;
  if (yuz === 4) {
    ty = 72;
    sekil = `<polygon points="50,8 92,86 8,86" fill="${dolgu}" stroke="${kenar}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M50,8 L50,48 M50,48 L8,86 M50,48 L92,86" stroke="${kenar}" stroke-width="1.4" opacity="0.45"/>`;
  } else if (yuz === 6) {
    sekil = `<rect x="12" y="12" width="76" height="76" rx="14" fill="${dolgu}" stroke="${kenar}" stroke-width="3.5"/>
      <rect x="21" y="21" width="58" height="58" rx="8" fill="none" stroke="${kenar}" stroke-width="1.4" opacity="0.4"/>`;
  } else if (yuz === 8) {
    sekil = `<polygon points="50,6 92,50 50,94 8,50" fill="${dolgu}" stroke="${kenar}" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="50,22 76,50 50,78 24,50" fill="none" stroke="${kenar}" stroke-width="1.4" opacity="0.45"/>`;
  } else if (yuz === 10 || yuz === 100) {
    ty = 56;
    sekil = `<polygon points="50,6 90,42 50,94 10,42" fill="${dolgu}" stroke="${kenar}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M50,6 L50,24 M10,42 L50,60 L90,42 M50,60 L50,94" stroke="${kenar}" stroke-width="1.4" opacity="0.45"/>`;
  } else if (yuz === 12) {
    ty = 61;
    sekil = `<polygon points="50,6 92,36 76,88 24,88 8,36" fill="${dolgu}" stroke="${kenar}" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="50,22 76,41 66,74 34,74 24,41" fill="none" stroke="${kenar}" stroke-width="1.4" opacity="0.45"/>`;
  } else {
    sekil = `<polygon points="50,5 89,27 89,73 50,95 11,73 11,27" fill="${dolgu}" stroke="${kenar}" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="50,18 78,68 22,68" fill="none" stroke="${kenar}" stroke-width="1.5" opacity="0.5"/>
      <path d="M50,5 L50,18 M89,27 L78,68 M89,73 L78,68 M11,27 L22,68 M11,73 L22,68 M50,95 L22,68 M50,95 L78,68" stroke="${kenar}" stroke-width="1.2" opacity="0.35"/>`;
  }
  return `<svg class="zar-svg" viewBox="0 0 100 100" width="${boyut}" height="${boyut}" aria-hidden="true">
    ${sekil}
    <text x="50" y="${ty}" text-anchor="middle" fill="#ffffff" font-family="ui-monospace,monospace" font-size="${fz}" font-weight="700">${y}</text>
  </svg>`;
}

// Çokyüzlü renkli hızlı zar tepsisi + hazır kombinasyonlar
$('zr-hizli').innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:8px;width:100%;margin-bottom:8px;">
  ${TEMEL_ZARLAR.map((y) => {
    const [d, k] = ZAR_RENK[y];
    return `<button type="button" class="btn btn--secondary" data-z="d${y}" style="flex-direction:column;gap:4px;padding:8px 6px;height:auto;border-color:${k}55;background:${d}33;">${zarSvg(y, y, 36)}<span style="font:700 12px/1 var(--font-mono,monospace);">d${y}</span></button>`;
  }).join('')}
</div>
<div style="display:flex;flex-wrap:wrap;gap:6px;width:100%;">
  ${HAZIR_IFADELER.map((h) => `<button type="button" class="btn btn--secondary" data-z="${h}" style="min-height:36px;padding:0 12px;font-size:13px;">${h}</button>`).join('')}
</div>`;

const azHareketMi = () => document.documentElement.classList.contains('az-hareket') || matchMedia('(prefers-reduced-motion: reduce)').matches;

function tepsiCiz(s, anim = true) {
  if (!cb3d.checked) { tepsi.hidden = true; return; }
  const ogeler = [];
  for (const p of s.parcalar) {
    if (p.sabit !== undefined) continue;
    const yuz = p.terim.yuz;
    const kalan = [...p.tutulan];
    for (const v of p.zarlar) {
      const idx = kalan.indexOf(v);
      const tutuldu = idx >= 0;
      if (tutuldu) kalan.splice(idx, 1);
      const kritik = yuz === 20 && v === 20;
      const felaket = yuz === 20 && v === 1;
      ogeler.push({ yuz, v, tutuldu, kritik, felaket });
    }
  }
  if (!ogeler.length) { tepsi.innerHTML = ''; return; }
  const gosterilen = ogeler.slice(0, 20);
  const fazla = ogeler.length - gosterilen.length;
  tepsi.hidden = false;
  tepsi.innerHTML = gosterilen.map((o, i) => {
    const sinif = 'zar-3d-oge'
      + (!o.tutuldu ? ' zar-3d-oge--elenen' : '')
      + (o.kritik ? ' zar-3d-oge--kritik' : '')
      + (o.felaket ? ' zar-3d-oge--felaket' : '');
    return `<div class="${sinif}" style="animation-delay:${i * 40}ms" data-yuz="d${o.yuz}" data-hedef="${o.v}" data-max="${o.yuz}">
      ${zarSvg(o.yuz, o.v)}
      <span class="zar-etiket">d${o.yuz}${!o.tutuldu ? ' (elendi)' : ''}</span>
    </div>`;
  }).join('') + (fazla > 0 ? `<div class="zar-3d-fazla">+${fazla} zar</div>` : '');

  if (anim && !azHareketMi()) {
    let adim = 0;
    const t = setInterval(() => {
      adim++;
      for (const el of tepsi.querySelectorAll('.zar-3d-oge')) {
        const txt = el.querySelector('text');
        if (!txt) continue;
        const max = Number(el.dataset.max) || 20;
        txt.textContent = adim >= 6 ? el.dataset.hedef : String(1 + Math.floor(Math.random() * max));
      }
      if (adim >= 6) clearInterval(t);
    }, 48);
  }
}

function sonuclariCiz() {
  if (son) {
    const ek = son.kritik === 'kritik' ? ' <b class="zr-k" style="color:#facc15;">Kritik!</b>' : son.kritik === 'felaket' ? ' <b class="zr-k" style="color:#ef4444;">Felaket!</b>' : '';
    $('zr-sonuc').innerHTML = `<p class="zr-toplam">${Number(son.toplam) || 0}${ek}</p><p class="muted">${esc(son.ifade)}</p><p class="t-small">${esc(sonucMetni(son).replace(/^🎲 [^=]+= \d+\s*/, ''))}</p>`;
  }
  $('zr-gecmis').innerHTML = gecmis.length
    ? gecmis.map((g) => `<li><button type="button" data-tekrar="${esc(g.ifade)}" style="background:none;border:0;color:inherit;font:inherit;padding:2px 0;cursor:pointer;text-align:left;">${esc(g.ifade)}: <b>${Number(g.toplam) || 0}</b> <span class="t-small muted">(tekrar at)</span></button></li>`).join('')
    : '';
}

let sonOrnekler = [];
function olasilikCiz(ifade) {
  const istatEl = $('zr-istat');
  const grafikEl = $('zr-grafik');
  const oranEl = $('zr-hedef-oran');
  if (!istatEl || !grafikEl) return;
  const N = 3000;
  const sayilar = [];
  try {
    for (let i = 0; i < N; i++) sayilar.push(zarAt(ifade).toplam);
  } catch { return; }
  sayilar.sort((a, b) => a - b);
  sonOrnekler = sayilar;
  const min = sayilar[0], max = sayilar[N - 1];
  const ort = (sayilar.reduce((s, x) => s + x, 0) / N).toFixed(2);
  const med = sayilar[Math.floor(N / 2)];
  istatEl.innerHTML = `<b>${esc(ifade)}</b> · En düşük: <b>${min}</b> · Ortalama: <b>${ort}</b> · Medyan: <b>${med}</b> · En yüksek: <b>${max}</b>`;
  hedefOranCiz();
  const aralik = Math.max(1, max - min + 1);
  const kovaSay = Math.min(18, aralik);
  const genislik = aralik / kovaSay;
  const kovalar = Array.from({ length: kovaSay }, (_, i) => ({
    bas: Math.floor(min + i * genislik),
    son: Math.floor(min + (i + 1) * genislik - 0.001),
    adet: 0,
  }));
  for (const v of sayilar) {
    const idx = Math.min(kovaSay - 1, Math.floor((v - min) / genislik));
    kovalar[idx].adet++;
  }
  const tepe = Math.max(...kovalar.map((k) => k.adet), 1);
  grafikEl.innerHTML = kovalar.map((k) => {
    const yuzde = Math.round((k.adet / N) * 1000) / 10;
    const h = Math.max(6, Math.round((k.adet / tepe) * 62));
    const etiket = k.bas === k.son ? String(k.bas) : `${k.bas}-${k.son}`;
    return `<div style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;" title="${etiket}: %${yuzde}"><div style="width:100%;height:${h}px;border-radius:3px 3px 0 0;background:rgba(228,0,43,.65);"></div><span style="font-size:9.5px;opacity:.75;white-space:nowrap;overflow:hidden;max-width:100%;">${k.bas}</span></div>`;
  }).join('');
}
function hedefOranCiz() {
  const oranEl = $('zr-hedef-oran');
  if (!oranEl || !sonOrnekler.length) return;
  const hedef = Number($('zr-hedef')?.value);
  if (!Number.isFinite(hedef)) { oranEl.textContent = ''; return; }
  const gecen = sonOrnekler.filter((x) => x >= hedef).length;
  const yuzde = Math.round((gecen / sonOrnekler.length) * 1000) / 10;
  oranEl.textContent = `≥ ${hedef} tutturma: %${yuzde}`;
  oranEl.style.color = yuzde >= 60 ? '#4ade80' : yuzde >= 35 ? '#facc15' : '#f87171';
}
$('zr-hedef')?.addEventListener('input', hedefOranCiz);

function at(ifade) {
  $('zr-hata').hidden = true;
  try { son = zarAt(ifade); }
  catch (err) { $('zr-hata').textContent = err.message; $('zr-hata').hidden = false; $('zr-ifade').setAttribute('aria-invalid', 'true'); return; }
  $('zr-ifade').removeAttribute('aria-invalid');
  gecmis.unshift(son);
  gecmis.length = Math.min(gecmis.length, 15);
  zarSesiCal(son.kritik === 'kritik');
  tepsiCiz(son, true);
  sonuclariCiz();
  olasilikCiz(ifade);
}

$('zr-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); at($('zr-ifade').value); });
$('zr-hizli').addEventListener('click', (e) => {
  const b = e.target.closest('[data-z]');
  if (b) { $('zr-ifade').value = b.dataset.z; at(b.dataset.z); }
});
$('zr-gecmis').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tekrar]');
  if (b) { $('zr-ifade').value = b.dataset.tekrar; at(b.dataset.tekrar); }
});
$('zr-kopya').addEventListener('click', async () => {
  if (!son) { $('zr-durum').textContent = 'Önce bir zar at.'; return; }
  try { await navigator.clipboard.writeText(sonucMetni(son)); $('zr-durum').textContent = 'Sonuç kopyalandı.'; }
  catch { $('zr-durum').textContent = 'Kopyalanamadı; tarayıcı izin vermedi.'; }
});
$('zr-temizle').addEventListener('click', () => {
  gecmis.length = 0; son = null;
  tepsi.innerHTML = '';
  $('zr-sonuc').innerHTML = '<p class="muted">Geçmiş temizlendi.</p>';
  $('zr-gecmis').innerHTML = '';
  $('zr-durum').textContent = '';
});
guncelle3d();
olasilikCiz($('zr-ifade')?.value || '2d20');
