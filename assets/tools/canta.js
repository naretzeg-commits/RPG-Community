// Masa Çantam: sitenin her yerinden varlık ve efsane toplayıp tek yerde yazdırmak için. Veri yalnızca bu tarayıcıda (localStorage) durur.
// Bu dosya hem saf işlevleri (test edilir) hem de sayfalardaki "Çantaya ekle" düğmelerini ve yüzen çanta düğmesini yönetir.

export const ANAHTAR = 'rpgc.canta.v1';
export const TURLER = ['Varlık', 'Efsane', 'Büyü', 'Senaryo'];
export const BASLIK = { Varlık: 'Varlıklar', Efsane: 'Efsaneler', Büyü: 'Büyüler', Senaryo: 'Senaryolar' };
export const SINIR = 60;
const kes = (s, n) => String(s ?? '').slice(0, n);

export const gecerli = (o) => !!o && typeof o === 'object' && TURLER.includes(o.tur) && typeof o.id === 'string' && o.id && typeof o.ad === 'string' && o.ad;

// Dışarıdan gelen kaydı temizler: yalnızca bilinen alanlar, sınırlı uzunluk
export function temizle(o) {
  return {
    tur: o.tur, id: kes(o.id, 80), ad: kes(o.ad, 120), url: kes(o.url, 200), ozet: kes(o.ozet, 700),
    yer: kes(o.yer, 120), kaynak: kes(o.kaynak, 300), kaynakAd: kes(o.kaynakAd, 200),
    satirlar: Array.isArray(o.satirlar) ? o.satirlar.slice(0, 8).map((s) => kes(s, 160)) : [],
  };
}

const depoAl = (depo) => depo ?? globalThis.localStorage;
export function oku(depo) {
  try {
    const l = JSON.parse(depoAl(depo).getItem(ANAHTAR) || '[]');
    return Array.isArray(l) ? l.filter(gecerli).map(temizle) : [];
  } catch { return []; }
}
function yaz(liste, depo) { try { depoAl(depo).setItem(ANAHTAR, JSON.stringify(liste.slice(0, SINIR))); return true; } catch { return false; } }

export const varMi = (tur, id, depo) => oku(depo).some((x) => x.tur === tur && x.id === id);
export function ekle(o, depo) {
  if (!gecerli(o)) return { tamam: false, neden: 'gecersiz' };
  const l = oku(depo);
  if (l.some((x) => x.tur === o.tur && x.id === o.id)) return { tamam: true, liste: l };
  if (l.length >= SINIR) return { tamam: false, neden: 'dolu' };
  l.push(temizle(o));
  return yaz(l, depo) ? { tamam: true, liste: l } : { tamam: false, neden: 'depo' };
}
export function sil(tur, id, depo) { const l = oku(depo).filter((x) => !(x.tur === tur && x.id === id)); yaz(l, depo); return l; }
export function bosalt(depo) { yaz([], depo); return []; }

export function markdown(liste) {
  const s = ['# Masa Çantam', ''];
  for (const tur of TURLER) {
    const grup = liste.filter((x) => x.tur === tur);
    if (!grup.length) continue;
    s.push(`## ${BASLIK[tur]}`, '');
    for (const x of grup) {
      s.push(`### ${x.ad}`);
      if (x.yer) s.push(`*${x.yer}*`);
      if (x.satirlar.length) s.push(x.satirlar.map((l) => `- ${l}`).join('\n'));
      if (x.ozet) s.push('', x.ozet);
      if (x.kaynakAd) s.push('', `Kaynak: ${x.kaynakAd}${x.kaynak ? ` (${x.kaynak})` : ''}`);
      s.push('');
    }
  }
  return s.join('\n').trimEnd() + '\n';
}

// ---- Tarayıcı tarafı: üst menü Sepet (Masa Çantam) düğmesi + hızlı önizleme/yazdırma çekmecesi
const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const SEPET_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';

function sepetStilEkle() {
  if (document.getElementById('canta-sepet-css')) return;
  const st = document.createElement('style');
  st.id = 'canta-sepet-css';
  st.textContent = `
.canta-nav-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;padding:0;border-radius:999px;border:1.5px solid #e4002b;background:rgba(228,0,43,.28);color:#fff;cursor:pointer;transition:border-color .15s ease,background .15s ease,transform .14s ease}
html.acik-tema .canta-nav-btn{background:#fff;color:#141414;border-color:#e4002b}
.canta-nav-btn:hover,.canta-nav-btn:focus-visible{background:#e4002b;border-color:#e4002b;color:#fff;transform:translateY(-1px)}
.canta-nav-sayac{position:absolute;top:-5px;right:-5px;display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#e4002b;color:#fff;font:700 11px/1 system-ui,sans-serif;box-shadow:0 0 0 2px var(--paper,#121212)}
.canta-nav-sayac[hidden]{display:none!important}
.canta-mobil-btn{position:relative;display:inline-flex;align-items:center;justify-content:center}
@media(min-width:1024px){.canta-mobil-btn{display:none!important}}
.canta-modal{position:fixed;inset:0;z-index:9990;background:rgba(0,0,0,.62);backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:flex-end;padding:16px}
.canta-modal.acik{display:flex}
.canta-panel{width:min(420px,100%);max-height:calc(100svh - 32px);display:flex;flex-direction:column;border-radius:16px;border:1px solid var(--line,rgba(255,255,255,.16));background:var(--paper,#121212);color:var(--ink,#f6f4f0);box-shadow:0 24px 60px rgba(0,0,0,.55);overflow:hidden}
html.acik-tema .canta-panel{background:#fff;color:#141414;border-color:rgba(0,0,0,.14)}
.canta-panel__ust{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid var(--line,rgba(255,255,255,.12))}
.canta-panel__ust h2{margin:0;font-size:17px}
.canta-panel__kapat{background:none;border:1px solid var(--line,rgba(255,255,255,.18));color:inherit;width:32px;height:32px;border-radius:8px;font-size:18px;cursor:pointer;line-height:1}
.canta-panel__liste{flex:1 1 auto;overflow-y:auto;padding:14px 18px;display:flex;flex-direction:column;gap:12px}
.canta-grup-h{margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted,#9f9b95)}
.canta-oge{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;border:1px solid var(--line,rgba(255,255,255,.1));background:var(--surface,rgba(255,255,255,.03))}
.canta-oge__ad{font-weight:600;font-size:14px;display:block;color:inherit;text-decoration:none}
.canta-oge__ad:hover{text-decoration:underline}
.canta-oge__meta{font-size:12px;color:var(--muted,#9f9b95);margin:2px 0 0}
.canta-oge__sil{background:none;border:0;color:var(--muted,#9f9b95);font-size:18px;line-height:1;cursor:pointer;padding:2px 6px;border-radius:6px}
.canta-oge__sil:hover{color:#e4002b;background:rgba(228,0,43,.12)}
.canta-panel__alt{padding:14px 18px;border-top:1px solid var(--line,rgba(255,255,255,.12));display:flex;flex-wrap:wrap;gap:8px}
.canta-panel__alt .btn{flex:1 1 auto;justify-content:center}
@media print{.canta-nav-btn,.canta-mobil-btn,.canta-modal{display:none!important}}`;
  document.head.appendChild(st);
}

function baslat() {
  if (document.getElementById('canta-nav-btn')) return;
  const kok = new URL('../../', import.meta.url).href;
  sepetStilEkle();

  const say = () => oku().length;
  let navBtn = null;
  let mobilBtn = null;
  let modal = null;

  function modalCiz() {
    if (!modal) return;
    const l = oku();
    const baslik = modal.querySelector('#canta-modal-h');
    const govde = modal.querySelector('#canta-modal-ic');
    const alt = modal.querySelector('#canta-modal-alt');
    if (baslik) baslik.textContent = `Sepet / Masa Çantam (${l.length})`;
    if (!l.length) {
      govde.innerHTML = `<p style="margin:0;font-size:14px;line-height:1.5;color:var(--muted,#9f9b95);">Sepetin şu an boş. Büyülerde, bestiyerde, efsanelerde veya senaryolarda eklediğin her şey burada toplanır; tek tıkla A4 yazdırabilirsin.</p>`;
      alt.innerHTML = `<a class="btn btn--secondary" href="${escHtml(kok)}araclar/buyuler/">Büyülere göz at</a><a class="btn btn--secondary" href="${escHtml(kok)}bestiyer/">Bestiyere göz at</a>`;
      return;
    }
    govde.innerHTML = TURLER.map((tur) => {
      const grup = l.filter((x) => x.tur === tur);
      if (!grup.length) return '';
      return `<div><h3 class="canta-grup-h">${BASLIK[tur]} (${grup.length})</h3><div style="display:flex;flex-direction:column;gap:6px;">${grup.map((x) => {
        const href = /^[a-z0-9][a-z0-9\-/#_]*$/i.test(x.url || '') ? kok + x.url : '';
        return `<div class="canta-oge"><div style="min-width:0;flex:1;">${href ? `<a class="canta-oge__ad" href="${escHtml(href)}">${escHtml(x.ad)}</a>` : `<span class="canta-oge__ad">${escHtml(x.ad)}</span>`}${x.satirlar?.[0] ? `<p class="canta-oge__meta">${escHtml(x.satirlar[0])}</p>` : ''}</div><button type="button" class="canta-oge__sil" data-sepet-sil="${escHtml(x.tur)}" data-sepet-id="${escHtml(x.id)}" aria-label="${escHtml(x.ad)} çıkar">×</button></div>`;
      }).join('')}</div></div>`;
    }).join('');
    alt.innerHTML = `<a class="btn btn--primary" href="${escHtml(kok)}araclar/canta/?yazdir=1">A4 Yazdır</a><a class="btn btn--secondary" href="${escHtml(kok)}araclar/canta/">Çantayı Aç</a><button type="button" class="btn btn--secondary" data-sepet-bosalt="1">Temizle</button>`;
  }

  function modalAc() {
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'canta-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'canta-modal-h');
      modal.innerHTML = `<div class="canta-panel"><div class="canta-panel__ust"><h2 id="canta-modal-h">Sepet / Masa Çantam</h2><button type="button" class="canta-panel__kapat" aria-label="Kapat">×</button></div><div class="canta-panel__liste" id="canta-modal-ic"></div><div class="canta-panel__alt" id="canta-modal-alt"></div></div>`;
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.canta-panel__kapat')) { modal.classList.remove('acik'); return; }
        const silBtn = e.target.closest('[data-sepet-sil]');
        if (silBtn) {
          sil(silBtn.dataset.sepetSil, silBtn.dataset.sepetId);
          dispatchEvent(new Event('storage'));
          modalCiz();
          fabGuncelle();
          return;
        }
        if (e.target.closest('[data-sepet-bosalt]')) {
          bosalt();
          dispatchEvent(new Event('storage'));
          modalCiz();
          fabGuncelle();
        }
      });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal?.classList.remove('acik'); });
      document.body.appendChild(modal);
    }
    modalCiz();
    modal.classList.add('acik');
  }

  function fabGuncelle() {
    const n = say();
    if (!navBtn) {
      const actions = document.querySelector('header.nav .nav__actions');
      if (actions) {
        navBtn = document.createElement('button');
        navBtn.id = 'canta-nav-btn';
        navBtn.type = 'button';
        navBtn.className = 'canta-nav-btn';
        navBtn.addEventListener('click', modalAc);
        actions.prepend(navBtn);
      }
    }
    if (!mobilBtn) {
      const navBar = document.querySelector('header.nav .nav__bar');
      const navToggle = navBar?.querySelector('.nav__toggle');
      if (navBar && navToggle) {
        mobilBtn = document.createElement('button');
        mobilBtn.id = 'canta-mobil-btn';
        mobilBtn.type = 'button';
        mobilBtn.className = 'btn btn--secondary mobil-ara-btn nav-ico-btn canta-mobil-btn';
        mobilBtn.addEventListener('click', modalAc);
        navBar.insertBefore(mobilBtn, navToggle);
      }
    }
    const rozet = `<span class="canta-nav-sayac"${n > 0 ? '' : ' hidden'}>${n}</span>`;
    if (navBtn) {
      navBtn.classList.toggle('dolu', n > 0);
      navBtn.innerHTML = `${SEPET_SVG}${rozet}`;
      navBtn.title = `Masa Çantam (${n})`;
      navBtn.setAttribute('aria-label', `Sepet (${n} kayıt), Masa Çantam`);
    }
    if (mobilBtn) {
      mobilBtn.innerHTML = `${SEPET_SVG}${rozet}`;
      mobilBtn.setAttribute('aria-label', `Sepet (${n} kayıt), Masa Çantam`);
    }
    if (modal?.classList.contains('acik')) modalCiz();
  }

  function dugmeGuncelle(b) {
    let o; try { o = JSON.parse(b.dataset.canta); } catch { return; }
    const icinde = varMi(o.tur, o.id);
    b.textContent = icinde ? '🛒 Çantada ✓' : '🛒 Çantaya ekle';
    b.setAttribute('aria-pressed', icinde ? 'true' : 'false');
    b.classList.toggle('btn--primary', icinde);
    b.classList.toggle('btn--secondary', !icinde);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-canta]');
    if (!b) return;
    let o; try { o = JSON.parse(b.dataset.canta); } catch { return; }
    if (varMi(o.tur, o.id)) sil(o.tur, o.id);
    else { const r = ekle(o); if (!r.tamam) { b.textContent = r.neden === 'dolu' ? 'Çanta dolu' : 'Kaydedilemedi'; return; } }
    dugmeGuncelle(b); fabGuncelle();
  });
  document.querySelectorAll('[data-canta]').forEach(dugmeGuncelle);
  fabGuncelle();
  addEventListener('storage', () => { document.querySelectorAll('[data-canta]').forEach(dugmeGuncelle); fabGuncelle(); });
}
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat); else baslat(); }
