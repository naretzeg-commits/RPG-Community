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
.hz-tepsi{position:fixed;right:18px;bottom:18px;z-index:9990;width:min(320px,calc(100vw - 32px));padding:14px 16px;border-radius:14px;border:1px solid color-mix(in srgb,var(--p-accent,#e4002b) 45%,var(--line,rgba(255,255,255,.18)));background:color-mix(in srgb,var(--p-surface,#18181b) 95%,#000);color:var(--p-ink,#f1efec);box-shadow:0 16px 40px rgba(0,0,0,.45);display:none;gap:8px;flex-direction:column;backdrop-filter:blur(10px)}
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
@media print{.hz-tepsi,.hz-hp{display:none!important}}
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

export function hizliZarBagla(kok = document) {
  if (typeof document === 'undefined' || !kok) return;
  stilEkle();
  if (kok.dataset && kok.dataset.hzBagli) return;
  if (kok.dataset) kok.dataset.hzBagli = '1';
  kok.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hz-zar]');
    if (!btn) return;
    zarGoster({ ad: btn.dataset.hzAd || btn.textContent.trim(), ifade: btn.dataset.hzZar });
  });
}
