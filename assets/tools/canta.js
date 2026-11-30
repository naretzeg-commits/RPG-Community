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

// ---- Tarayıcı tarafı: düğmeler ve yüzen çanta
function baslat() {
  const kok = new URL('../../', import.meta.url).href;
  let fab = null;
  const say = () => oku().length;
  function fabGuncelle() {
    if (!fab) {
      fab = document.createElement('a');
      fab.className = 'canta-fab';
      fab.href = kok + 'araclar/canta/';
      document.body.appendChild(fab);
    }
    const n = say();
    fab.hidden = n === 0 && !document.querySelector('[data-canta]');
    fab.innerHTML = `<span aria-hidden="true">🎒</span> Çanta <b>${n}</b>`;
    fab.setAttribute('aria-label', `Çanta ${n}, masa çantası kayıtları`);
  }
  function dugmeGuncelle(b) {
    let o; try { o = JSON.parse(b.dataset.canta); } catch { return; }
    const icinde = varMi(o.tur, o.id);
    b.textContent = icinde ? 'Çantada ✓' : 'Çantaya ekle';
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
