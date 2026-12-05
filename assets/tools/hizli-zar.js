// 5e.tools / D&D Beyond tarzı tek tıkla satır içi zar atıcı ve yüzen sonuç tepsisi
const STIL_ID = 'hz-stil';

function stilEkle() {
  if (typeof document === 'undefined' || document.getElementById(STIL_ID)) return;
  const s = document.createElement('style');
  s.id = STIL_ID;
  s.textContent = `
.hz-chip{display:inline-flex;align-items:center;gap:3px;padding:1px 7px;margin:0 1px;border-radius:6px;border:1px solid color-mix(in srgb,var(--p-accent,#e4002b) 48%,transparent);background:color-mix(in srgb,var(--p-accent,#e4002b) 12%,transparent);color:var(--p-ink,#f1efec);font:600 .88em/1.35 var(--font-mono,monospace);cursor:pointer;vertical-align:baseline;transition:transform .12s,background .15s,border-color .15s}
.hz-chip:hover,.hz-chip:focus-visible{background:color-mix(in srgb,var(--p-accent,#e4002b) 26%,transparent);border-color:var(--p-accent,#e4002b);transform:translateY(-1px)}
.hz-chip:active{transform:scale(.96)}
.hz-abil{all:unset;display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;padding:6px 4px;border-radius:8px;cursor:pointer;box-sizing:border-box;transition:background .15s,transform .12s}
.hz-abil:hover,.hz-abil:focus-visible{background:color-mix(in srgb,var(--p-accent,#e4002b) 16%,transparent);outline:1px solid color-mix(in srgb,var(--p-accent,#e4002b) 55%,transparent)}
.hz-abil:active{transform:scale(.97)}
.hz-abil dt{font-size:11px;letter-spacing:.06em;opacity:.78;text-transform:uppercase}
.hz-abil dd{margin:2px 0 0;font-weight:700;font-size:15px}
.hz-hp{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px;padding:8px 10px;border-radius:10px;border:1px solid var(--line,rgba(255,255,255,.14));background:color-mix(in srgb,var(--p-surface,#1a1a1a) 80%,transparent)}
.hz-hp__bar{flex:1 1 100%;height:6px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}
.hz-hp__dolgu{height:100%;width:100%;background:#22c55e;transition:width .2s ease,background .2s ease}
.hz-hp__dolgu.orta{background:#f59e0b}
.hz-hp__dolgu.kritik{background:#ef4444}
.hz-hp__deger{font:700 14px/1.2 var(--font-mono,monospace);min-width:86px}
.hz-hp__btn{padding:4px 9px;min-height:30px;border-radius:6px;border:1px solid var(--line,rgba(255,255,255,.18));background:transparent;color:inherit;font:600 12px/1 var(--font-mono,monospace);cursor:pointer}
.hz-hp__btn:hover{border-color:var(--p-accent,#e4002b);background:color-mix(in srgb,var(--p-accent,#e4002b) 15%,transparent)}
.hz-tepsi{position:fixed;right:16px;bottom:72px;z-index:9990;width:min(320px,calc(100vw - 32px));padding:14px 16px;border-radius:14px;border:1px solid color-mix(in srgb,var(--p-accent,#e4002b) 45%,var(--line,rgba(255,255,255,.18)));background:color-mix(in srgb,var(--p-surface,#18181b) 95%,#000);color:var(--p-ink,#f1efec);box-shadow:0 16px 40px rgba(0,0,0,.45);display:none;gap:8px;flex-direction:column;backdrop-filter:blur(10px)}
.hz-tepsi.acik{display:flex;animation:hzGiris .22s cubic-bezier(.2,.9,.3,1)}
@keyframes hzGiris{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
.hz-tepsi__ust{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--p-muted,#a6a29d)}
.hz-tepsi__orta{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.hz-tepsi__toplam{font:800 32px/1 var(--font-mono,monospace);letter-spacing:-.03em}
.hz-tepsi__toplam.crit20{color:#22c55e}
.hz-tepsi__toplam.crit1{color:#ef4444}
.hz-tepsi__detay{font:500 12px/1.35 var(--font-mono,monospace);color:var(--p-muted,#a6a29d);text-align:right;word-break:break-word}
.hz-tepsi__rozet{display:inline-block;padding:2px 7px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.hz-tepsi__rozet.crit20{background:rgba(34,197,94,.18);color:#4ade80}
.hz-tepsi__rozet.crit1{background:rgba(239,68,68,.18);color:#f87171}
.hz-tepsi__alt{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:2px}
.hz-tepsi__alt button{padding:5px 10px;border-radius:7px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:inherit;font-size:12px;font-weight:600;cursor:pointer}
.hz-tepsi__alt button:hover{border-color:var(--p-accent,#e4002b)}
@media print{.hz-tepsi,.hz-hp,.hz-sys{display:none!important}}
.hz-sys{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,.12)}
.hz-sys__btn{padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.04);color:inherit;font:700 12px/1.2 var(--font-sans,system-ui);cursor:pointer;transition:border-color .14s,background .14s}
.hz-sys__btn:hover{border-color:var(--p-accent,#e4002b)}
.hz-sys__btn.aktif{background:var(--p-accent,#e4002b);border-color:var(--p-accent,#e4002b);color:#fff}
.hz-conv{display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.5}
.hz-conv__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.hz-conv__kutu{padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);text-align:center}
.hz-conv__kutu b{display:block;font-size:15px}
.hz-conv__kutu span{font-size:11px;opacity:.75}
`;
  document.head.appendChild(s);
}

const rInt = (max) => {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    return 1 + Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) * max);
  }
  return 1 + Math.floor(Math.random() * max);
};

export function zarIfadeAt(ifade) {
  const temiz = String(ifade || '1d20').replace(/\s+/g, '').replace(/−/g, '-').toLowerCase();
  // Yalnızca "+5" veya "-1" geldiyse 1d20+mod say
  const modTek = temiz.match(/^([+-]\d+)$/);
  if (modTek) {
    const mod = Number(modTek[1]);
    const z = rInt(20);
    return {
      ifade: `1d20${mod >= 0 ? '+' + mod : mod}`,
      zarlar: [z],
      yuz: 20,
      mod,
      toplam: z + mod,
      kritik: z === 20 ? 'yirmi' : z === 1 ? 'bir' : null,
    };
  }
  const m = temiz.match(/^(\d*)d(\d+)([+-]\d+)?$/);
  if (!m) {
    const z = rInt(20);
    return { ifade: '1d20', zarlar: [z], yuz: 20, mod: 0, toplam: z, kritik: z === 20 ? 'yirmi' : z === 1 ? 'bir' : null };
  }
  const adet = Math.min(30, Math.max(1, Number(m[1] || 1)));
  const yuz = Math.min(1000, Math.max(2, Number(m[2])));
  const mod = Number(m[3] || 0);
  const zarlar = Array.from({ length: adet }, () => rInt(yuz));
  const ham = zarlar.reduce((a, b) => a + b, 0);
  return {
    ifade: `${adet}d${yuz}${mod ? (mod > 0 ? '+' + mod : mod) : ''}`,
    zarlar,
    yuz,
    mod,
    toplam: ham + mod,
    kritik: adet === 1 && yuz === 20 ? (zarlar[0] === 20 ? 'yirmi' : zarlar[0] === 1 ? 'bir' : null) : null,
  };
}

let tepsi = null;
let zamanlayici = null;
let sonIstek = null;

function tepsiAl() {
  if (tepsi) return tepsi;
  tepsi = document.createElement('aside');
  tepsi.className = 'hz-tepsi';
  tepsi.setAttribute('role', 'status');
  tepsi.setAttribute('aria-live', 'polite');
  tepsi.innerHTML = `
    <div class="hz-tepsi__ust"><span id="hz-ad"></span><span id="hz-rozet"></span></div>
    <div class="hz-tepsi__orta"><span class="hz-tepsi__toplam" id="hz-toplam"></span><span class="hz-tepsi__detay" id="hz-detay"></span></div>
    <div class="hz-tepsi__alt"><button type="button" id="hz-tekrar">Tekrar at</button><button type="button" id="hz-kapat" aria-label="Zar sonucunu kapat">Kapat</button></div>
  `;
  tepsi.addEventListener('mouseenter', () => clearTimeout(zamanlayici));
  tepsi.addEventListener('mouseleave', () => { zamanlayici = setTimeout(() => tepsi.classList.remove('acik'), 5000); });
  tepsi.querySelector('#hz-tekrar').addEventListener('click', () => { if (sonIstek) zarGoster(sonIstek); });
  tepsi.querySelector('#hz-kapat').addEventListener('click', () => tepsi.classList.remove('acik'));
  document.body.appendChild(tepsi);
  return tepsi;
}

export function zarGoster({ ad = 'Zar', ifade = '1d20' }) {
  stilEkle();
  sonIstek = { ad, ifade };
  const s = zarIfadeAt(ifade);
  const t = tepsiAl();
  t.querySelector('#hz-ad').textContent = ad;
  const topEl = t.querySelector('#hz-toplam');
  topEl.textContent = String(s.toplam);
  topEl.className = 'hz-tepsi__toplam' + (s.kritik === 'yirmi' ? ' crit20' : s.kritik === 'bir' ? ' crit1' : '');
  const roz = t.querySelector('#hz-rozet');
  if (s.kritik === 'yirmi') roz.innerHTML = '<span class="hz-tepsi__rozet crit20">Kritik 20!</span>';
  else if (s.kritik === 'bir') roz.innerHTML = '<span class="hz-tepsi__rozet crit1">Kritik 1</span>';
  else roz.textContent = s.ifade;
  const zarMetin = s.zarlar.length <= 8 ? `[${s.zarlar.join(' + ')}]` : `${s.zarlar.length} zar (${s.zarlar.reduce((a, b) => a + b, 0)})`;
  const modMetin = s.mod ? (s.mod > 0 ? ` + ${s.mod}` : ` - ${Math.abs(s.mod)}`) : '';
  t.querySelector('#hz-detay').textContent = `${s.ifade} → ${zarMetin}${modMetin}`;
  t.classList.remove('acik');
  void t.offsetWidth;
  t.classList.add('acik');
  clearTimeout(zamanlayici);
  zamanlayici = setTimeout(() => t.classList.remove('acik'), 9000);
  return s;
}

let hzSesCtx = null;
function hzSesCal(kritik = false) {
  try {
    const profil = (typeof localStorage !== 'undefined' && localStorage.getItem('rpg-zar-ses')) || 'tahta';
    if (profil === 'sessiz') return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!hzSesCtx) hzSesCtx = new AC();
    if (hzSesCtx.state === 'suspended') hzSesCtx.resume().catch(() => {});
    const now = hzSesCtx.currentTime;
    const vuruslar = profil === 'metal' ? [0, 0.045, 0.095, 0.15] : profil === 'dijital' ? [0, 0.06, 0.12] : [0, 0.055, 0.125];
    vuruslar.forEach((dt, i) => {
      const o = hzSesCtx.createOscillator();
      const g = hzSesCtx.createGain();
      o.type = profil === 'metal' ? 'triangle' : profil === 'dijital' ? 'sine' : 'square';
      const base = profil === 'metal' ? 920 + i * 240 : profil === 'dijital' ? 420 + i * 160 : 140 + i * 45;
      o.frequency.setValueAtTime(kritik && i === vuruslar.length - 1 ? base * 1.45 : base, now + dt);
      g.gain.setValueAtTime(profil === 'tahta' ? 0.045 : 0.035, now + dt);
      g.gain.exponentialRampToValueAtTime(0.0008, now + dt + (profil === 'metal' ? 0.12 : 0.055));
      o.connect(g); g.connect(hzSesCtx.destination);
      o.start(now + dt); o.stop(now + dt + 0.14);
    });
  } catch {}
}

let hzTuval = null, hzRaf = 0;
function hzZarYuvarla(sonuc, kritik20, kritik1) {
  try {
    if (typeof window === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!hzTuval) {
      hzTuval = document.createElement('canvas');
      hzTuval.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9989;';
      document.body.appendChild(hzTuval);
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = window.innerWidth, H = window.innerHeight;
    hzTuval.width = W * dpr; hzTuval.height = H * dpr;
    const ctx = hzTuval.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (hzRaf) cancelAnimationFrame(hzRaf);

    const hedefX = Math.max(80, W - 220), hedefY = Math.max(120, H - 205);
    let x = hedefX - 240 - Math.random() * 120, y = hedefY - 120;
    let vx = 11 + Math.random() * 5, vy = -8 - Math.random() * 4;
    let rot = Math.random() * 6.28, vrot = 0.28 + Math.random() * 0.16;
    let frame = 0;
    const renk = kritik20 ? '#15803d' : kritik1 ? '#991b1b' : '#8b1e24';
    const kenar = kritik20 ? '#facc15' : '#e5c17b';

    const ciz = () => {
      frame++;
      ctx.clearRect(0, 0, W, H);
      vy += 0.65;
      x += vx; y += vy; rot += vrot;
      if (y > hedefY) { y = hedefY; vy = -Math.abs(vy) * 0.48; vx *= 0.82; vrot *= 0.78; }
      if (x > W - 60) { x = W - 60; vx = -Math.abs(vx) * 0.6; }
      const alpha = frame > 55 ? Math.max(0, 1 - (frame - 55) / 22) : 1;
      const r = 34;

      ctx.save();
      ctx.globalAlpha = alpha;
      // Gölge
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath(); ctx.ellipse(x + 6, hedefY + r * 0.85, r * 0.9, r * 0.28, 0, 0, Math.PI * 2); ctx.fill();
      // 3D gölgeli ikozahedron (d20)
      ctx.translate(x, y); ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        ctx[i === 0 ? 'moveTo' : 'lineTo'](Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      const gr = ctx.createLinearGradient(-r, -r, r, r);
      gr.addColorStop(0, '#c23a42'); gr.addColorStop(0.5, renk); gr.addColorStop(1, '#32090c');
      ctx.fillStyle = gr; ctx.fill();
      ctx.lineWidth = 2.2; ctx.strokeStyle = kenar; ctx.stroke();
      // İç üçgen faset
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
        ctx[i === 0 ? 'moveTo' : 'lineTo'](Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(255,240,200,0.45)'; ctx.lineWidth = 1.2; ctx.stroke();
      // Sayı
      ctx.rotate(-rot * (frame > 30 ? 1 : 0));
      ctx.fillStyle = '#fff9ec'; ctx.font = '800 20px Georgia,serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(frame < 24 ? String(1 + (frame * 7) % 20) : String(sonuc), 0, 1);
      ctx.restore();

      if (frame < 77) hzRaf = requestAnimationFrame(ciz);
      else { ctx.clearRect(0, 0, W, H); hzRaf = 0; }
    };
    hzRaf = requestAnimationFrame(ciz);
  } catch {}
}

export function hizliZarBagla(kok = document) {
  if (typeof document === 'undefined' || !kok) return;
  stilEkle();
  if (kok.dataset && kok.dataset.hzBagli) return;
  if (kok.dataset) kok.dataset.hzBagli = '1';
  kok.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hz-zar]');
    if (!btn) return;
    const s = zarGoster({ ad: btn.dataset.hzAd || btn.textContent.trim(), ifade: btn.dataset.hzZar });
    hzSesCal(!!(s && s.crit20));
    if (s) hzZarYuvarla(s.toplam, !!s.crit20, !!s.crit1);
  });
  sistemDonusturucuKur();
}

function sistemDonusturucuKur() {
  const sb = document.getElementById('sb-kutu');
  if (!sb || sb.dataset.hzSys) return;
  sb.dataset.hzSys = '1';

  const ad = sb.querySelector('.statblock__name')?.textContent.trim() || 'Varlık';
  const tur = sb.querySelector('.statblock__type')?.textContent.trim() || '';
  const txt = sb.textContent || '';
  const num = (re, def) => { const m = txt.match(re); return m ? Number(m[1].replace(',', '.')) : def; };
  const crM = txt.match(/Zorluk\.?\s*([0-9]+(?:\/[0-9]+)?)/i);
  const cr = crM ? (crM[1].includes('/') ? Number(crM[1].split('/')[0]) / Number(crM[1].split('/')[1]) : Number(crM[1])) : 3;
  const ac = num(/Zırh sınıfı\s*(\d+)/i, 13);
  const hp = Number(sb.querySelector('[data-hz-hp]')?.dataset.hzHp) || num(/Can puanı\s*(\d+)/i, 45);
  const skorlar = [...sb.querySelectorAll('.statblock__scores dd')].map((d) => {
    const m = d.textContent.match(/(\d+)/);
    return m ? Number(m[1]) : 10;
  });
  const [guc = 12, cev = 12, day = 12, zek = 10, bil = 12, kar = 10] = skorlar;
  const mod = (v) => Math.floor((v - 10) / 2);
  const sgn = (n) => (n >= 0 ? `+${n}` : String(n));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  // Gerçek Özellikler ve Eylemleri DOM'dan oku ki dönüşüm jenerik olmasın
  const ozellikler = [];
  const eylemler = [];
  let bolum = '';
  for (const el of sb.children) {
    if (el.tagName === 'H3') {
      const h = el.textContent.toLowerCase();
      bolum = h.includes('özellik') ? 'oz' : h.includes('eylem') ? 'ey' : '';
    } else if (el.tagName === 'P' && bolum) {
      const bEl = el.querySelector('b, strong');
      if (!bEl) continue;
      const isim = bEl.textContent.replace(/\.$/, '').trim();
      const acik = el.textContent.replace(bEl.textContent, '').trim();
      if (isim) (bolum === 'oz' ? ozellikler : eylemler).push({ isim, acik });
    }
  }
  const saldirilar = eylemler.filter((e) => !/çoklu saldırı/i.test(e.isim)).slice(0, 3);
  const anaSaldiri = saldirilar[0]?.isim || 'Vuruş';

  const orijinal = [...sb.children];
  const bar = document.createElement('div');
  bar.className = 'hz-sys';
  bar.setAttribute('role', 'tablist');
  bar.setAttribute('aria-label', 'RPG Sistemi Dönüştürücü');
  const sistemler = [
    ['5e', 'D&D 5e'],
    ['pf2e', 'Pathfinder 2e'],
    ['cairn', 'Cairn / OSR'],
    ['fate', 'Fate'],
    ['coc', 'CoC 7e'],
  ];
  bar.innerHTML = sistemler.map(([id, lbl], i) => `<button type="button" class="hz-sys__btn${i === 0 ? ' aktif' : ''}" role="tab" aria-selected="${i === 0}" data-sys="${id}">${lbl}</button>`).join('');

  const conv = document.createElement('div');
  conv.className = 'hz-conv';
  conv.hidden = true;
  let sonKopyaMetin = '';

  const uret = (sys) => {
    const lvl = Math.max(-1, Math.min(20, Math.round(cr)));
    const kopyaBar = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px;padding-top:8px;border-top:1px solid rgba(255,255,255,.1);"><span class="t-small muted">5e (CR ${cr}) → otomatik uyarlama</span><button type="button" class="hz-sys__btn" data-hz-kopya>Discord'a Kopyala</button></div>`;
    if (sys === 'pf2e') {
      const pfAc = Math.round(14 + lvl * 1.45);
      const pfHp = Math.max(8, Math.round(hp * 1.15));
      const pfAtk = Math.round(6 + lvl * 1.5);
      const pfDmg = lvl <= 2 ? `1d8+${2 + Math.max(0, lvl)}` : lvl <= 7 ? `2d8+${4 + lvl}` : `3d10+${6 + lvl}`;
      const fort = Math.round(4 + lvl * 1.4 + mod(day) * 0.5);
      const ref = Math.round(4 + lvl * 1.3 + mod(cev) * 0.5);
      const will = Math.round(4 + lvl * 1.3 + mod(bil) * 0.5);
      const algi = Math.round(5 + lvl * 1.4 + mod(bil) * 0.5);
      const eylemHtml = (saldirilar.length ? saldirilar : [{ isim: 'Vuruş', acik: '' }]).map((s, idx) => {
        const ozel = /\(5–6\)|koni|hat|yarıçap/i.test(s.isim + ' ' + s.acik);
        const simge = ozel ? '[◆◆]' : '[◆]';
        const vAtk = idx === 0 ? pfAtk : Math.max(4, pfAtk - 1);
        return `<p style="margin:0;"><b>${simge} ${esc(s.isim)}:</b> ${ozel ? `ZD ${14 + Math.round(lvl * 1.35)} kurtarma · ${esc(s.acik.slice(0, 120))}` : `<button type="button" class="hz-zar" data-hz-zar="1d20${sgn(vAtk)}" data-hz-ad="${esc(ad)} · ${esc(s.isim)}">${sgn(vAtk)}</button> isabet · Hasar: <button type="button" class="hz-zar" data-hz-zar="${pfDmg}" data-hz-ad="${esc(s.isim)} Hasar">${pfDmg}</button>`}</p>`;
      }).join('');
      const ozHtml = ozellikler.slice(0, 2).map((o) => `<p style="margin:0;"><b>Pasif · ${esc(o.isim)}:</b> ${esc(o.acik.slice(0, 140))}</p>`).join('');
      sonKopyaMetin = `**${ad}** — Pathfinder 2e (Yaratık ${lvl})\nZS ${pfAc} · CP ${pfHp} · Algı ${sgn(algi)}\nDay ${sgn(fort)} · Ref ${sgn(ref)} · İrd ${sgn(will)}\n${(saldirilar.length ? saldirilar : [{ isim: 'Vuruş' }]).map((s) => `• ${s.isim}: ${sgn(pfAtk)} (${pfDmg})`).join('\n')}${ozellikler.length ? '\n' + ozellikler.slice(0, 2).map((o) => `• ${o.isim}: ${o.acik.slice(0, 120)}`).join('\n') : ''}`;
      return `
        <p style="margin:0;"><b>${esc(ad)}</b> · <b>Yaratık ${lvl}</b> <span class="muted">(${esc(tur)})</span></p>
        <div class="hz-conv__grid">
          <div class="hz-conv__kutu"><b>ZS ${pfAc}</b><span>Savunma</span></div>
          <div class="hz-conv__kutu"><b>CP ${pfHp}</b><span>Can Puanı</span></div>
          <div class="hz-conv__kutu"><b><button type="button" class="hz-zar" data-hz-zar="1d20${sgn(algi)}" data-hz-ad="${esc(ad)} · Algı">${sgn(algi)}</button></b><span>Algı (İnisiyatif)</span></div>
        </div>
        <p style="margin:0;"><b>Kurtarmalar:</b> Day <button type="button" class="hz-zar" data-hz-zar="1d20${sgn(fort)}" data-hz-ad="Dayanıklılık">${sgn(fort)}</button> · Ref <button type="button" class="hz-zar" data-hz-zar="1d20${sgn(ref)}" data-hz-ad="Refleks">${sgn(ref)}</button> · İrd <button type="button" class="hz-zar" data-hz-zar="1d20${sgn(will)}" data-hz-ad="İrade">${sgn(will)}</button></p>
        ${ozHtml}${eylemHtml}${kopyaBar}`;
    }
    if (sys === 'cairn') {
      const cHp = Math.max(3, Math.min(24, Math.round(cr * 1.4 + 3)));
      const cArm = ac >= 18 ? 3 : ac >= 15 ? 2 : ac >= 13 ? 1 : 0;
      const cStr = Math.min(18, Math.max(6, Math.round(guc * 0.78)));
      const cDex = Math.min(18, Math.max(6, Math.round(cev * 0.78)));
      const cWil = Math.min(18, Math.max(6, Math.round(Math.max(bil, kar) * 0.78)));
      const cDmg = cr >= 10 ? '1d12' : cr >= 5 ? '1d10' : cr >= 2 ? '1d8' : '1d6';
      const ozetOz = ozellikler[0] ? `<b>${esc(ozellikler[0].isim)}:</b> ${esc(ozellikler[0].acik.slice(0, 150))}` : 'Hedef GÜÇ kurtarmasını başaramazsa savrulur veya ağır yaralanır.';
      sonKopyaMetin = `**${ad}** — Cairn / OSR\n${cHp} CP · ${cArm} Zırh · GÜÇ ${cStr}, ÇEV ${cDex}, İRD ${cWil}\nSaldırı: ${anaSaldiri} (${cDmg})${ozellikler[0] ? `\nÖzel: ${ozellikler[0].isim} — ${ozellikler[0].acik.slice(0, 140)}` : ''}`;
      return `
        <p style="margin:0;"><b>${esc(ad)}</b> · Cairn / OSR Uyarlaması</p>
        <div class="hz-conv__grid">
          <div class="hz-conv__kutu"><b>${cHp} CP</b><span>Koruma</span></div>
          <div class="hz-conv__kutu"><b>${cArm} Zırh</b><span>Hasar Azaltma</span></div>
          <div class="hz-conv__kutu"><b><button type="button" class="hz-zar" data-hz-zar="${cDmg}" data-hz-ad="${esc(ad)} · ${esc(anaSaldiri)}">${cDmg}</button></b><span>${esc(anaSaldiri)}</span></div>
        </div>
        <p style="margin:0;"><b>Özellikler:</b> GÜÇ ${cStr} · ÇEV ${cDex} · İRD ${cWil} <span class="muted">(Kurtarma: <button type="button" class="hz-zar" data-hz-zar="1d20" data-hz-ad="Cairn Kurtarma">d20 ≤ değer</button>)</span></p>
        <p style="margin:0;"><b>Kritik Hasar / Özellik:</b> ${ozetOz}</p>${kopyaBar}`;
    }
    if (sys === 'fate') {
      const tepe = cr >= 10 ? 5 : cr >= 5 ? 4 : cr >= 2 ? 3 : 2;
      const stres = cr >= 8 ? '☐ ☐ ☐ ☐' : cr >= 3 ? '☐ ☐ ☐' : '☐ ☐';
      const kosul = cr >= 6 ? 'Hafif (-2), Orta (-4), Ağır (-6)' : 'Hafif (-2), Orta (-4)';
      const ekYon = ozellikler.slice(0, 2).map((o) => `[${o.isim}]`).join(' · ') || `[${anaSaldiri} Ustası]`;
      const dublor = saldirilar[0] ? `${saldirilar[0].isim}: ${saldirilar[0].acik.slice(0, 110)} (+2 bonus)` : 'İmza saldırısında +2 bonus';
      sonKopyaMetin = `**${ad}** — Fate Condensed\nYüksek Kavram: ${ad} (${tur})\nYönler: ${ekYon}\nZirve +${tepe} · Stres ${stres} · Sonuçlar: ${kosul}\nDublör: ${dublor}`;
      return `
        <p style="margin:0;"><b>${esc(ad)}</b> · Fate Condensed Uyarlaması</p>
        <p style="margin:0;"><b>Yüksek Kavram:</b> ${esc(ad)} (${esc(tur || 'Kadim Varlık')})<br><b>Ek Yönler:</b> ${esc(ekYon)}</p>
        <div class="hz-conv__grid">
          <div class="hz-conv__kutu"><b>+${tepe}</b><span>Zirve Yetenek</span></div>
          <div class="hz-conv__kutu"><b>+${tepe - 1} / +${Math.max(1, tepe - 2)}</b><span>İkincil</span></div>
          <div class="hz-conv__kutu"><b>${stres}</b><span>Stres Kutuları</span></div>
        </div>
        <p style="margin:0;"><b>Sonuçlar:</b> ${kosul}</p>
        <p style="margin:0;"><b>Dublör (Stunt):</b> ${esc(dublor)} (<button type="button" class="hz-zar" data-hz-zar="4d3-8+${tepe}" data-hz-ad="${esc(ad)} · Fate Zarı">4dF+${tepe} At</button>)</p>${kopyaBar}`;
    }
    // Call of Cthulhu 7e
    const str7 = Math.min(180, guc * 5);
    const con7 = Math.min(180, day * 5);
    const siz7 = Math.min(180, Math.round((guc + day) * 2.8));
    const dex7 = Math.min(120, cev * 5);
    const pow7 = Math.min(150, Math.max(bil, kar) * 5);
    const hp7 = Math.max(6, Math.floor((con7 + siz7) / 10));
    const mp7 = Math.max(4, Math.floor(pow7 / 5));
    const kavga = Math.min(95, Math.max(35, 35 + Math.round(cr * 4)));
    const db = str7 + siz7 >= 205 ? '+2d6' : str7 + siz7 >= 165 ? '+1d6' : str7 + siz7 >= 125 ? '+1d4' : '0';
    const san = cr >= 10 ? '1d6 / 1d20' : cr >= 4 ? '1d4 / 1d10' : '1 / 1d6';
    const zrh7 = ac >= 18 ? '6 puan (doğal)' : ac >= 15 ? '4 puan' : ac >= 13 ? '2 puan' : 'Yok';
    sonKopyaMetin = `**${ad}** — Call of Cthulhu 7e\nSTR ${str7} CON ${con7} SIZ ${siz7} DEX ${dex7} INT ${zek * 5} POW ${pow7}\nCP ${hp7} · BP ${mp7} · Hasar Bonusu ${db} · Zırh: ${zrh7}\n${anaSaldiri}: %${kavga} (1d6${db === '0' ? '' : db}) · Kaçınma: %${Math.floor(dex7 / 2)} · SAN: ${san}`;
    return `
      <p style="margin:0;"><b>${esc(ad)}</b> · Call of Cthulhu 7e Uyarlaması</p>
      <div class="hz-conv__grid">
        <div class="hz-conv__kutu"><b>CP ${hp7} · BP ${mp7}</b><span>Can &amp; Büyü Puanı</span></div>
        <div class="hz-conv__kutu"><b><button type="button" class="hz-zar" data-hz-zar="1d100" data-hz-ad="${esc(ad)} · ${esc(anaSaldiri)} (%${kavga})">%${kavga}</button></b><span>${esc(anaSaldiri)} (d100 ≤)</span></div>
        <div class="hz-conv__kutu"><b>${san}</b><span>Akıl Sağlığı (SAN)</span></div>
      </div>
      <p style="margin:0;"><b>STR</b> ${str7} · <b>CON</b> ${con7} · <b>SIZ</b> ${siz7} · <b>DEX</b> ${dex7} · <b>INT</b> ${zek * 5} · <b>POW</b> ${pow7} · <b>DB</b> ${db}</p>
      <p style="margin:0;"><b>Kaçınma:</b> <button type="button" class="hz-zar" data-hz-zar="1d100" data-hz-ad="${esc(ad)} · Kaçınma">%${Math.floor(dex7 / 2)}</button> · <b>Zırh:</b> ${zrh7}</p>
      ${ozellikler[0] ? `<p style="margin:0;"><b>Özel Yetenek (${esc(ozellikler[0].isim)}):</b> ${esc(ozellikler[0].acik.slice(0, 140))}</p>` : ''}${kopyaBar}`;
  };

  conv.addEventListener('click', async (e) => {
    const kb = e.target.closest('[data-hz-kopya]');
    if (!kb || !sonKopyaMetin) return;
    try {
      await navigator.clipboard.writeText(sonKopyaMetin);
      kb.textContent = '✓ Kopyalandı';
      setTimeout(() => { kb.textContent = "Discord'a Kopyala"; }, 2000);
    } catch {}
  });

  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sys]');
    if (!b) return;
    bar.querySelectorAll('[data-sys]').forEach((x) => {
      const a = x === b;
      x.classList.toggle('aktif', a);
      x.setAttribute('aria-selected', String(a));
    });
    const sys = b.dataset.sys;
    if (sys === '5e') {
      conv.hidden = true;
      orijinal.forEach((el) => { el.hidden = false; });
    } else {
      orijinal.forEach((el) => { el.hidden = true; });
      conv.innerHTML = uret(sys);
      conv.hidden = false;
    }
  });

  sb.prepend(conv);
  sb.prepend(bar);
}
