// 22 Masaüstü FRP Karakter Stüdyosu — 22'li Hub + 18 özel temalı, gerçek mekanikli,
// canlı zarlı, çoklu kayıtlı, paylaşım linkli ve tam Türkçe PDF destekli karakter oluşturucu motoru.
import { HUB_SISTEMLER, STUDYO_SISTEMLER } from './sistem-studyo-veri.js';
import { resmiStudyoPdfIndir } from './karakter-pdf.js?v=3';
import { sistemArmaSvg, SISTEM_DAMGA } from './sistem-studyo-armalar.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

const ADLAR = [
  'Alparslan', 'Ayla', 'Boran', 'Defne', 'Demir', 'Ece', 'Eren', 'Gökçe',
  'Hakan', 'Irmak', 'Kaan', 'Lale', 'Mert', 'Nehir', 'Orhan', 'Selin', 'Tuna', 'Zeynep',
];

const rInt = (n, rng = Math.random) => Math.floor(rng() * n) + 1;
const pick = (arr, rng = Math.random) => arr[Math.floor(rng() * arr.length)];

export function ozellikZarAt(mod, rng = Math.random) {
  switch (mod) {
    case '3d6x5': return (rInt(6, rng) + rInt(6, rng) + rInt(6, rng)) * 5;
    case '2d6+6x5': return (rInt(6, rng) + rInt(6, rng) + 6) * 5;
    case '1to5': return pick([1, 2, 2, 3, 3, 4], rng);
    case '2to8': return rInt(7, rng) + 1;
    case 'pfmod': return pick([-1, 0, 1, 1, 2, 3, 4], rng);
    case '0to3': return pick([0, 0, 1, 1, 2], rng);
    case 'mork': return pick([-3, -2, -1, 0, 0, 1, 2, 3], rng);
    case '2to5': return rInt(4, rng) + 1;
    case '20+2d10': return 20 + rInt(10, rng) + rInt(10, rng);
    case '1to6': return rInt(5, rng) + 1;
    case '2d6': return rInt(6, rng) + rInt(6, rng);
    case 'die': return pick([4, 6, 6, 8, 10], rng);
    case '5to15': return pick([5, 7, 9, 10, 11, 13, 15], rng);
    case 'dw': return pick([8, 9, 12, 13, 15, 16], rng);
    case '3d6':
    default: return rInt(6, rng) + rInt(6, rng) + rInt(6, rng);
  }
}

// Her sistemin gerçek türetilmiş formülleri (otomatik özet + başlangıç sayaç hesabı)
export function sistemTuretilmis(s, veri) {
  const oz = veri.oz || {};
  const n = (k, def = 0) => Number(oz[k] ?? def);
  if (s.id === 'call-of-cthulhu') {
    const hp = Math.max(1, Math.floor((n('CON', 50) + n('SIZ', 50)) / 10));
    const mp = Math.max(1, Math.floor(n('POW', 50) / 5));
    const san = n('POW', 50);
    const toplam = n('STR', 50) + n('SIZ', 50);
    const db = toplam <= 64 ? '-2' : toplam <= 84 ? '-1' : toplam <= 124 ? '0' : toplam <= 164 ? '+1d4' : '+1d6';
    const build = toplam <= 64 ? -2 : toplam <= 84 ? -1 : toplam <= 124 ? 0 : toplam <= 164 ? 1 : 2;
    return {
      ozet: `Önerilen HP: ${hp} · MP: ${mp} · Hasar Bonusu: ${db} · Yapı: ${build}`,
      otomatikSayac: { hp, mp, san },
    };
  }
  if (s.id === 'vampire-v5' || s.id === 'werewolf-wta') {
    const hp = n('STA', 2) + 3;
    const wp = n('COM', 2) + n('RES', 2);
    return {
      ozet: `Önerilen Sağlık: ${hp} · İrade: ${wp}`,
      otomatikSayac: { hp, wp },
    };
  }
  if (s.id === 'cyberpunk-red') {
    const hp = 10 + 5 * Math.ceil((n('BODY', 5) + n('WILL', 5)) / 2);
    const agirYara = Math.ceil(hp / 2);
    const hum = n('EMP', 5) * 10;
    return {
      ozet: `Önerilen HP: ${hp} (Ağır Yara ≤ ${agirYara}) · İnsanlık: ${hum}`,
      otomatikSayac: { hp, hum },
    };
  }
  if (s.id === 'traveller') {
    const hex = (v) => Math.max(0, Math.min(15, Number(v) || 0)).toString(16).toUpperCase();
    const upp = ['STR', 'DEX', 'END', 'INT', 'EDU', 'SOC'].map((k) => hex(n(k, 7))).join('');
    return { ozet: `UPP Profili: ${upp}`, otomatikSayac: {} };
  }
  if (s.id === 'symbaroum') {
    const tough = Math.max(10, n('STR', 10));
    const pain = Math.ceil(n('STR', 10) / 2);
    const corr = Math.ceil(n('RES', 10) / 2);
    return {
      ozet: `Dayanıklılık: ${tough} · Acı Eşiği: ${pain} · Yolsuzluk Eşiği: ${corr}`,
      otomatikSayac: { tough, pain },
    };
  }
  if (s.id === 'gurps') {
    const hiz = ((n('DX', 10) + n('HT', 10)) / 4).toFixed(2);
    return {
      ozet: `Temel Hız: ${hiz} · Hareket: ${Math.floor(Number(hiz))} m`,
      otomatikSayac: { hp: n('ST', 10), fp: n('HT', 10), will: n('IQ', 10) },
    };
  }
  if (s.id === 'warhammer-frp') {
    const sb = Math.floor(n('S', 30) / 10);
    const tb = Math.floor(n('T', 30) / 10);
    const wpb = Math.floor(n('WP', 30) / 10);
    const wounds = sb + 2 * tb + wpb;
    return { ozet: `Önerilen Yara (Wounds): ${wounds}`, otomatikSayac: { wounds } };
  }
  if (s.id === 'pathfinder-2e') {
    return { ozet: 'Tur Başına 3 Eylem ◆◆◆ · ±10 Kritik Kuralı', otomatikSayac: {} };
  }
  if (s.id === 'shadowdark') {
    return { ozet: 'Gerçek Zamanlı 1 Saatlik Meşale Sayacı Aktif', otomatikSayac: {} };
  }
  if (s.id === 'blades-in-the-dark') {
    return { ozet: 'Stres 9’a ulaşınca 1 Travma alınır ve sahneden çıkılır.', otomatikSayac: {} };
  }
  if (s.id === 'alien-rpg') {
    return { ozet: 'Stres zarında 1 gelirse Panik Tablosu tetiklenir!', otomatikSayac: {} };
  }
  return { ozet: '', otomatikSayac: {} };
}

function patlayanZar(yuz, rng) {
  let toplam = 0;
  let atis = 0;
  let guvenlik = 0;
  do {
    atis = rInt(yuz, rng);
    toplam += atis;
    guvenlik += 1;
  } while (atis === yuz && guvenlik < 6);
  return toplam;
}

export function sistemZarTesti(s, oz, val, sayac = {}, rng = Math.random) {
  const n = Number(val) || 0;
  if (s.id === 'warhammer-frp') {
    const z = rInt(100, rng);
    const sl = Math.floor(n / 10) - Math.floor(z / 10);
    const durum = z <= n ? 'Başarılı' : 'Başarısız';
    return `${oz.ad} (d100 ≤ ${n}) → Zar: ${z} · SL ${sl >= 0 ? '+' : ''}${sl} · ${durum}`;
  }
  if (s.zarTipi === 'd100') {
    const z = rInt(100, rng);
    const durum = z === 1 ? 'KRİTİK BAŞARI!' : z >= 96 ? 'Fiyasko!' : z <= Math.floor(n / 5) ? 'Olağanüstü Başarı!' : z <= Math.floor(n / 2) ? 'Zor Başarı!' : z <= n ? 'Başarılı' : 'Başarısız';
    return `${oz.ad} (d100 ≤ ${n}) → Zar: ${z} · ${durum}`;
  }
  if (s.zarTipi === 'wod') {
    const adet = Math.max(1, n + 2);
    const zarlar = Array.from({ length: adet }, () => rInt(10, rng));
    const basari = zarlar.filter((x) => x >= 6).length;
    const onluk = zarlar.filter((x) => x === 10).length;
    const ekKritik = Math.floor(onluk / 2) * 2;
    const ekstra = s.id === 'vampire-v5' ? ` · Açlık: ${sayac.hunger ?? 1}` : s.id === 'werewolf-wta' ? ` · Öfke: ${sayac.rage ?? 2}` : '';
    return `${oz.ad} (${adet}d10) → [${zarlar.join(', ')}] · ${basari + ekKritik} Başarı${ekKritik ? ' (Kritik!)' : ''}${ekstra}`;
  }
  if (s.zarTipi === 'd10') {
    const z = rInt(10, rng);
    if (z === 10) {
      const ek = rInt(10, rng);
      return `${oz.ad} (1d10+${n}) → 10+${ek} (KRİTİK!) · Toplam: ${10 + ek + n}`;
    }
    if (z === 1) {
      const ek = rInt(10, rng);
      return `${oz.ad} (1d10+${n}) → 1-${ek} (AKSİLİK!) · Toplam: ${1 - ek + n}`;
    }
    return `${oz.ad} (1d10 + ${n}) → Zar: ${z} · Toplam: ${z + n}`;
  }
  if (s.id === 'alien-rpg') {
    const temelAdet = Math.max(1, n);
    const stresAdet = Math.max(0, Math.min(10, Number(sayac.stress) || 0));
    const temel = Array.from({ length: temelAdet }, () => rInt(6, rng));
    const stres = Array.from({ length: stresAdet }, () => rInt(6, rng));
    const basari = [...temel, ...stres].filter((x) => x === 6).length;
    const panik = stres.includes(1);
    return `${oz.ad} (${temelAdet}d6${stresAdet ? ` + ${stresAdet} Stres` : ''}) → [${temel.join(',')}]${stresAdet ? ` | Stres:[${stres.join(',')}]` : ''} · ${basari} Başarı${panik ? ' · ⚠️ PANİK TESTİ!' : ''}`;
  }
  if (s.id === 'shadowrun') {
    const adet = Math.max(1, n + 2);
    const zarlar = Array.from({ length: adet }, () => rInt(6, rng));
    const hit = zarlar.filter((x) => x >= 5).length;
    const birler = zarlar.filter((x) => x === 1).length;
    const glitch = birler > adet / 2 ? (hit === 0 ? ' · ⚠️ KRİTİK GLITCH!' : ' · ⚠️ GLITCH!') : '';
    return `${oz.ad} (${adet}d6) → [${zarlar.join(', ')}] · ${hit} İsabet${glitch}`;
  }
  if (s.zarTipi === 'd6pool') {
    const adet = Math.max(1, n);
    const zarlar = Array.from({ length: adet }, () => rInt(6, rng));
    const enYuksek = Math.max(...zarlar);
    const altilar = zarlar.filter((x) => x === 6).length;
    const durum = altilar >= 2 ? 'KRİTİK!' : enYuksek === 6 ? 'Tam Başarı' : enYuksek >= 4 ? 'Bedelli Başarı' : 'İşler Sarpa Sarar';
    return `${oz.ad} (${adet}d6) → [${zarlar.join(', ')}] · En yüksek: ${enYuksek} · ${durum}`;
  }
  if (s.zarTipi === 'die') {
    const d1 = patlayanZar(Math.max(4, n), rng);
    const vahsi = patlayanZar(6, rng);
    const sonuc = Math.max(d1, vahsi);
    const durum = sonuc >= 8 ? 'Artışlı Başarı (Raise)!' : sonuc >= 4 ? 'Başarılı' : 'Başarısız';
    return `${oz.ad} (d${n} / Vahşi d6) → [${d1}, ${vahsi}] · Sonuç: ${sonuc} · ${durum}`;
  }
  if (s.zarTipi === 'd20under') {
    const z = rInt(20, rng);
    return `${oz.ad} (1d20 ≤ ${n}) → Zar: ${z} · ${z === 1 ? 'Kritik Başarı!' : z <= n ? 'Başarılı' : 'Başarısız'}`;
  }
  if (s.zarTipi === '3d6under') {
    const z = rInt(6, rng) + rInt(6, rng) + rInt(6, rng);
    return `${oz.ad} (3d6 ≤ ${n}) → Toplam: ${z} · ${z <= 4 ? 'Kritik Başarı!' : z >= 17 ? 'Kritik Hata!' : z <= n ? 'Başarılı' : 'Başarısız'}`;
  }
  if (s.zarTipi === '2d6') {
    const z = rInt(6, rng) + rInt(6, rng);
    const mod = s.id === 'traveller'
      ? (n <= 2 ? -2 : n <= 5 ? -1 : n <= 8 ? 0 : n <= 11 ? 1 : 2)
      : (n >= 16 ? 2 : n >= 13 ? 1 : n <= 8 ? -1 : 0);
    const top = z + mod;
    const durum = s.id === 'traveller'
      ? (top >= 8 ? `Başarılı (Etki +${top - 8})` : `Başarısız (Etki ${top - 8})`)
      : (top >= 10 ? 'Tam Başarı!' : top >= 7 ? 'Kısmi Başarı / Bedel' : '6- · XP İşaretle!');
    return `${oz.ad} (2d6 ${mod >= 0 ? '+' : ''}${mod}) → ${z} ${mod >= 0 ? '+' : ''}${mod} = ${top} · ${durum}`;
  }
  const z = rInt(20, rng);
  const mod = s.zarTipi === 'mork' || oz.mod === 'pfmod' ? n : Math.floor((n - 10) / 2);
  const top = z + mod;
  const ek = s.id === 'pathfinder-2e' ? (z === 20 ? ' (Nat 20!)' : z === 1 ? ' (Nat 1!)' : ' · ZD’ye göre ±10 kritik') : '';
  return `${oz.ad} (1d20 ${mod >= 0 ? '+' : ''}${mod}) → Zar: ${z} · Toplam: ${top}${ek}`;
}

export function rastgeleVeri(s, rng = Math.random) {
  const oz = {};
  for (const o of s.ozellikler) oz[o.id] = ozellikZarAt(o.mod, rng);
  const sayac = {};
  for (const sc of s.sayaclar) sayac[sc.id] = sc.deger;
  const veri = {
    ad: pick(ADLAR, rng),
    rol: pick(s.roller, rng),
    ikincil: pick(s.ikinciller, rng),
    oz,
    sayac,
    beceriler: [...s.beceriler],
    ekipman: [...s.ekipman],
    not: '',
  };
  const tur = sistemTuretilmis(s, veri);
  Object.assign(veri.sayac, tur.otomatikSayac);
  return veri;
}

// URL-güvenli UTF-8 Base64 paylaşım kodlayıcı / çözücü
export function veriKodla(veri) {
  const bytes = new TextEncoder().encode(JSON.stringify(veri));
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function veriCoz(kod) {
  try {
    const pad = kod.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((kod.length + 3) % 4);
    const bin = atob(pad);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    return obj && typeof obj === 'object' ? obj : null;
  } catch { return null; }
}

const depoKey = (id) => `rpgc.studyo.v1.${id}`;
const slotKey = (id) => `rpgc.studyo.slot.v1.${id}`;

function kayitOku(id) {
  try { const h = localStorage.getItem(depoKey(id)); return h ? JSON.parse(h) : null; } catch { return null; }
}
function kayitYaz(id, v) {
  try { localStorage.setItem(depoKey(id), JSON.stringify(v)); } catch {}
}
function slotlariOku(id) {
  try { const h = localStorage.getItem(slotKey(id)); const l = h ? JSON.parse(h) : []; return Array.isArray(l) ? l : []; } catch { return []; }
}
function slotlariYaz(id, l) {
  try { localStorage.setItem(slotKey(id), JSON.stringify(l.slice(0, 12))); } catch {}
}

export function hubCiz(kapsayici, onSistemSec) {
  const temalar = ['Tümü', 'Fantezi', 'Korku ve Gizem', 'Karanlık Fantezi', 'Bilimkurgu ve Siberpunk', 'Evrensel'];
  let aktifTema = 'Tümü';
  let arama = '';

  kapsayici.innerHTML = `
    <div class="kk-sec-ust">
      <nav class="kk-crumb" aria-label="Araç gezintisi"><a href="../">← Tüm araçlar</a><span>·</span><a href="../baslangic/">Başlangıç Kiti</a><span>·</span><a href="../yazdir/">Yazdırılabilir PDF'ler</a></nav>
      <h1>22 Masaüstü FRP Karakter Stüdyosu</h1>
      <p class="t-lead">Sistemini seç; her oyunun kendi atmosferinde, gerçek zar kurallarıyla karakterini oluştur, kaydet ve tam Türkçe PDF indir.</p>
    </div>
    <div class="kk-hub-filtre">
      <input type="search" id="kk-hub-ara" placeholder="Sistem ara (örn. Cthulhu, Vampire, Cyberpunk, Pathfinder)..." autocomplete="off">
      <div id="kk-hub-haplar" style="display:flex;flex-wrap:wrap;gap:6px;">
        ${temalar.map((t) => `<button type="button" class="kk-hub-hap" data-tema="${esc(t)}" aria-pressed="${t === 'Tümü' ? 'true' : 'false'}">${esc(t)}</button>`).join('')}
      </div>
    </div>
    <div class="kk-sec-grid--22" id="kk-hub-grid"></div>
  `;

  const grid = kapsayici.querySelector('#kk-hub-grid');
  const ciz = () => {
    const q = arama.toLocaleLowerCase('tr').trim();
    const liste = HUB_SISTEMLER.filter((s) => {
      if (aktifTema !== 'Tümü' && s.tema !== aktifTema) return false;
      if (!q) return true;
      return `${s.ad} ${s.tema} ${s.etiket} ${s.ozet}`.toLocaleLowerCase('tr').includes(q);
    });
    grid.innerHTML = liste.map((s) => {
      const href = s.ozelSayfa || `?sistem=${encodeURIComponent(s.id)}`;
      return `<a class="kk-sec-kart" href="${esc(href)}" data-hub-id="${esc(s.id)}">
        <div class="kk-sec-kapak"><img src="../../img/kulliyat/${esc(s.kapak)}" alt="${esc(s.ad)}" width="480" height="270" loading="lazy"></div>
        <div class="kk-sec-govde">
          <span class="kk-sec-etiket">${esc(s.etiket)}</span>
          <h2>${esc(s.ad)}</h2>
          <p>${esc(s.ozet)}</p>
          <span class="kk-sec-ok">Karakter oluştur →</span>
        </div>
      </a>`;
    }).join('') || '<p class="muted">Eşleşen sistem bulunamadı.</p>';
  };

  kapsayici.querySelector('#kk-hub-ara').addEventListener('input', (e) => { arama = e.target.value; ciz(); });
  kapsayici.querySelector('#kk-hub-haplar').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tema]');
    if (!b) return;
    aktifTema = b.dataset.tema;
    kapsayici.querySelectorAll('.kk-hub-hap').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    ciz();
  });
  grid.addEventListener('click', (e) => {
    const a = e.target.closest('[data-hub-id]');
    if (!a) return;
    const id = a.dataset.hubId;
    const item = HUB_SISTEMLER.find((x) => x.id === id);
    if (!item) return;
    if (item.ozelSayfa && item.ozelSayfa.startsWith('..')) return;
    e.preventDefault();
    onSistemSec(id === 'dnd-5e' ? '5e' : id);
  });
  ciz();
}

let aktifMesaleTimer = null;

export function studyoAc(kapsayici, sistemId, onGeri) {
  if (aktifMesaleTimer) { clearInterval(aktifMesaleTimer); aktifMesaleTimer = null; }
  const s = STUDYO_SISTEMLER[sistemId];
  if (!s) return false;

  const q = new URLSearchParams(location.search);
  const paylasilan = q.get('veri') ? veriCoz(q.get('veri')) : null;
  let veri = paylasilan || kayitOku(sistemId) || rastgeleVeri(s);
  const zarGecmisi = [];
  let mesaleSaniye = Math.max(0, Math.min(3600, (Number(veri.sayac?.torch) || 60) * 60));
  let mesaleCalisiyor = false;
  const meta = SISTEM_DAMGA[sistemId] || { damga: s.ad, zarIkon: '🎲', cerceve: 'cerceve-gravur' };
  const armaHtml = sistemArmaSvg(sistemId, 'st-arma-svg');
  const filigranHtml = sistemArmaSvg(sistemId, 'st-filigran');

  kapsayici.innerHTML = `
    <div class="st-studyo ${esc(s.atmosfer)} ${esc(meta.cerceve)}">
      <div class="st-ust">
        <div class="st-ust-kimlik">
          <div class="st-arma-kutu" aria-hidden="true">${armaHtml}</div>
          <div>
            <nav class="kk-crumb" aria-label="Stüdyo gezintisi"><a href="./" id="st-geri">← Tüm 22 Sistem</a><span>·</span><a href="../../kulliyat/${esc(s.id)}/">Külliyat: ${esc(s.ad)}</a></nav>
            <span class="st-damga">${esc(meta.damga)}</span>
            <h1>${esc(s.ad)}</h1>
            <p class="st-ust__alt">${esc(s.altBaslik)}</p>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="st-btn-ana" id="st-rastgele">${esc(meta.zarIkon)} Rastgele üret</button>
          <button type="button" class="st-btn-ikinci" id="st-pdf">📄 PDF İndir</button>
        </div>
      </div>
      <div class="st-grid">
        <form class="st-form-kutu" id="st-form" novalidate>
          <div class="st-satir2">
            <div><label for="st-ad">Karakter adı</label><input id="st-ad" type="text" maxlength="60"></div>
            <div><label for="st-rol">${esc(s.rolEtiket)}</label>
              <select id="st-rol">${s.roller.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join('')}</select>
            </div>
          </div>
          <div><label for="st-ikincil">${esc(s.ikincilEtiket)}</label>
            <select id="st-ikincil">${s.ikinciller.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join('')}</select>
          </div>
          <div>
            <label>Nitelikler</label>
            <div class="st-oz-grid">
              ${s.ozellikler.map((o) => o.mod === 'die'
                ? `<div class="st-oz-alan"><label for="st-oz-${esc(o.id)}">${esc(o.ad)}</label><select id="st-oz-${esc(o.id)}">${[4,6,8,10,12].map((d) => `<option value="${d}">d${d}</option>`).join('')}</select></div>`
                : `<div class="st-oz-alan"><label for="st-oz-${esc(o.id)}">${esc(o.ad)}</label><input id="st-oz-${esc(o.id)}" type="number" min="${o.min}" max="${o.max}"></div>`
              ).join('')}
            </div>
          </div>
          <div>
            <label>Durum &amp; Sayaçlar</label>
            <div class="st-sayac-grid">
              ${s.sayaclar.map((sc) => `<div><label for="st-sc-${esc(sc.id)}">${esc(sc.ad)}</label><input id="st-sc-${esc(sc.id)}" type="number" step="any" min="0" max="${sc.max}"></div>`).join('')}
            </div>
          </div>
          <div><label for="st-beceri">${esc(s.beceriEtiket)} (her satır 1 madde)</label><textarea id="st-beceri" rows="4"></textarea></div>
          <div><label for="st-ekipman">Ekipman (her satır 1 madde)</label><textarea id="st-ekipman" rows="3"></textarea></div>
          <div><label for="st-not">Karakter notu / Geçmiş</label><input id="st-not" type="text" maxlength="200" placeholder="Kısa hikâye, yara izi veya hedef..."></div>
          <div class="st-slot-panel">
            <div class="st-slot-ust">
              <span>Kayıtlı Slotlar</span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="st-mini-btn" id="st-slot-kaydet">💾 Slota Kaydet</button>
                <button type="button" class="st-mini-btn" id="st-json-indir">JSON İndir</button>
                <label class="st-mini-btn" style="cursor:pointer;">JSON Yükle<input type="file" id="st-json-yukle" accept=".json,application/json" hidden></label>
              </div>
            </div>
            <div id="st-slot-liste" class="st-slot-liste"></div>
          </div>
        </form>
        <div>
          <article class="st-kagit" id="st-kagit"></article>
          <div class="st-eylem-bar">
            <button type="button" class="st-btn-ana" id="st-pdf2">📄 Türkçe PDF İndir</button>
            <button type="button" class="st-btn-ikinci" id="st-paylas">🔗 Paylaş</button>
            <button type="button" class="st-btn-ikinci" id="st-kopyala">Kopyala</button>
            <button type="button" class="st-btn-ikinci" id="st-yazdir">A4 Yazdır</button>
          </div>
          <p class="form__status" role="status" id="st-durum"></p>
        </div>
      </div>
    </div>
  `;

  const $ = (id) => kapsayici.querySelector('#' + id);
  const durum = (msg) => { const el = $('st-durum'); if (el) el.textContent = msg; };

  const formaYaz = () => {
    $('st-ad').value = veri.ad || '';
    $('st-rol').value = veri.rol || s.roller[0];
    $('st-ikincil').value = veri.ikincil || s.ikinciller[0];
    for (const o of s.ozellikler) $('st-oz-' + o.id).value = veri.oz[o.id] ?? o.min;
    for (const sc of s.sayaclar) $('st-sc-' + sc.id).value = veri.sayac[sc.id] ?? sc.deger;
    $('st-beceri').value = (veri.beceriler || []).join('\n');
    $('st-ekipman').value = (veri.ekipman || []).join('\n');
    $('st-not').value = veri.not || '';
  };

  const slotlariCiz = () => {
    const liste = slotlariOku(sistemId);
    const el = $('st-slot-liste');
    if (!el) return;
    if (!liste.length) {
      el.innerHTML = '<span class="st-slot-bos">Henüz kayıtlı karakter yok.</span>';
      return;
    }
    el.innerHTML = liste.map((item, idx) => `
      <div class="st-slot-oge">
        <button type="button" class="st-slot-ac" data-slot-yukle="${idx}">${esc(item.ad || 'İsimsiz')} <small>(${esc(item.rol || '')})</small></button>
        <button type="button" class="st-slot-sil" data-slot-sil="${idx}" aria-label="Sil">×</button>
      </div>`).join('');
  };

  let sonZar = '';
  const formatSure = (sn) => `${String(Math.floor(sn / 60)).padStart(2, '0')}:${String(sn % 60).padStart(2, '0')}`;

  const sayacSatiri = () => `
    <div class="st-sayac-tablo">
      ${s.sayaclar.map((sc) => `<div class="st-sayac-hucre">
        <span class="st-sayac-ad">${esc(sc.ad)}</span>
        <div class="st-sayac-val">
          <button type="button" class="st-pm" data-sc-deg="${esc(sc.id)}" data-delta="-1" aria-label="${esc(sc.ad)} azalt">−</button>
          <b>${esc(veri.sayac[sc.id])}</b>
          <button type="button" class="st-pm" data-sc-deg="${esc(sc.id)}" data-delta="1" aria-label="${esc(sc.ad)} artır">+</button>
        </div>
      </div>`).join('')}
    </div>`;

  const altIkiSutun = () => `
    <div class="st-iki-sutun">
      <div class="st-blok"><h3>${esc(s.beceriEtiket)}</h3><ul>${(veri.beceriler || []).map((b) => `<li>${esc(b)}</li>`).join('') || '<li>-</li>'}</ul></div>
      <div class="st-blok"><h3>Ekipman</h3><ul>${(veri.ekipman || []).map((e) => `<li>${esc(e)}</li>`).join('') || '<li>-</li>'}</ul></div>
    </div>
    ${veri.not ? `<div class="st-blok"><h3>Notlar</h3><p class="st-not-p">${esc(veri.not)}</p></div>` : ''}`;

  const zarBand = () => sonZar
    ? `<div class="st-zar-sonuc" id="st-zar-sonuc" aria-live="polite"><span>${esc(sonZar)}</span></div>${zarGecmisi.length > 1 ? `<div class="st-zar-gecmis">${zarGecmisi.slice(1, 4).map((g) => `<span>${esc(g)}</span>`).join('')}</div>` : ''}`
    : `<div id="st-zar-sonuc" aria-live="polite"></div>`;

  const kagitCiz = () => {
    const tur = sistemTuretilmis(s, veri);
    let govde = '';

    if (s.id === 'call-of-cthulhu') {
      // Gerçek Chaosium 1920'ler Investigator Sheet: çizgili kimlik + 3 bölmeli Ana | 1/2 | 1/5 kutuları
      govde = `
        <div class="st-coc-ust">
          <div class="st-coc-baslik">
            <span class="st-coc-donem">1920’LER ARAŞTIRMACI DOSYASI</span>
            <h2 class="st-kagit__ad">${esc(veri.ad || 'İsimsiz Araştırmacı')}</h2>
          </div>
          <div class="st-coc-kimlik">
            <div><span>Meslek</span><b>${esc(veri.rol)}</b></div>
            <div><span>Şehir / Dönem</span><b>${esc(veri.ikincil)}</b></div>
          </div>
        </div>
        ${tur.ozet ? `<div class="st-ozet-serit">${esc(tur.ozet)}</div>` : ''}
        <div class="st-coc-grid">
          ${s.ozellikler.map((o) => {
            const n = Number(veri.oz[o.id]) || 0;
            return `<button type="button" class="st-coc-kutu" data-zar-oz="${esc(o.id)}" title="d100 testi için tıkla">
              <span class="st-coc-et">${esc(o.ad)}</span>
              <span class="st-coc-ana">${n}</span>
              <span class="st-coc-alt"><i>${Math.floor(n / 2)}</i><i>${Math.floor(n / 5)}</i></span>
            </button>`;
          }).join('')}
        </div>
        ${sayacSatiri()}
        ${zarBand()}
        ${altIkiSutun()}
      `;
    } else if (s.id === 'vampire-v5' || s.id === 'werewolf-wta' || s.id === 'mage-mta') {
      // Gerçek World of Darkness 3 sütunlu (Fiziksel / Sosyal / Zihinsel) yatay nokta düzeni
      const gruplar = [
        ['Fiziksel', s.ozellikler.slice(0, 3)],
        ['Sosyal', s.ozellikler.slice(3, 6)],
        ['Zihinsel', s.ozellikler.slice(6, 9)],
      ];
      govde = `
        <div class="st-wod-ust">
          <div><span>Ad</span><h2 class="st-kagit__ad">${esc(veri.ad || 'İsimsiz')}</h2></div>
          <div><span>${esc(s.rolEtiket)}</span><b>${esc(veri.rol)}</b></div>
          <div><span>${esc(s.ikincilEtiket)}</span><b>${esc(veri.ikincil)}</b></div>
        </div>
        <div class="st-wod-bolum-h">NİTELİKLER</div>
        <div class="st-wod-3sutun">
          ${gruplar.map(([ad, liste]) => `<div class="st-wod-kol">
            <h4>${ad}</h4>
            ${liste.map((o) => {
              const n = Math.max(0, Math.min(5, Number(veri.oz[o.id]) || 0));
              return `<button type="button" class="st-wod-satir" data-zar-oz="${esc(o.id)}" title="d10 havuzu at">
                <span>${esc(o.ad)}</span>
                <i class="st-noktalar">${'●'.repeat(n)}${'○'.repeat(5 - n)}</i>
              </button>`;
            }).join('')}
          </div>`).join('')}
        </div>
        ${sayacSatiri()}
        ${tur.ozet ? `<div class="st-ozet-serit">${esc(tur.ozet)}</div>` : ''}
        ${zarBand()}
        ${altIkiSutun()}
      `;
    } else if (s.id === 'cyberpunk-red' || s.id === 'shadowrun' || s.id === 'starfinder' || s.id === 'traveller') {
      // Gerçek R. Talsorian Cyberpunk RED / Endüstriyel Sci-Fi Tablo Düzeni
      govde = `
        <div class="st-cyb-ust">
          <div class="st-cyb-handle"><span>HANDLE / AD</span><h2 class="st-kagit__ad">${esc(veri.ad || 'EDGERUNNER')}</h2></div>
          <div class="st-cyb-meta">
            <div><span>${esc(s.rolEtiket)}</span><b>${esc(veri.rol)}</b></div>
            <div><span>${esc(s.ikincilEtiket)}</span><b>${esc(veri.ikincil)}</b></div>
          </div>
        </div>
        ${tur.ozet ? `<div class="st-cyb-band">${esc(tur.ozet)}</div>` : ''}
        <div class="st-cyb-stats">
          ${s.ozellikler.map((o) => `<button type="button" class="st-cyb-cell" data-zar-oz="${esc(o.id)}" title="Test zarı at">
            <small>${esc(o.ad)}</small><b>${esc(veri.oz[o.id])}</b>
          </button>`).join('')}
        </div>
        ${sayacSatiri()}
        ${zarBand()}
        ${altIkiSutun()}
      `;
    } else if (s.id === 'blades-in-the-dark') {
      // Gerçek Blades in the Dark Playbook: Stres sırası + 3 sütunlu Eylem Puanları
      const gruplar = [
        ['İçgüdü (Insight)', s.ozellikler.slice(0, 4)],
        ['Hüner (Prowess)', s.ozellikler.slice(4, 8)],
        ['Kararlılık (Resolve)', s.ozellikler.slice(8, 12)],
      ];
      govde = `
        <div class="st-kagit__baslik">
          <h2 class="st-kagit__ad">${esc(veri.ad || 'Haydut')}</h2>
          <span class="st-kagit__rol">${esc(veri.rol)} · ${esc(veri.ikincil)}</span>
        </div>
        <div class="st-stres-bar"><span>STRES</span><div>${Array.from({ length: 9 }, (_, i) => `<button type="button" class="st-stres-kutu${i < (Number(veri.sayac.stress) || 0) ? ' dolu' : ''}" data-stres-set="${i + 1}" aria-label="Stres ${i + 1}">${i + 1}</button>`).join('')}</div></div>
        <div class="st-wod-3sutun">
          ${gruplar.map(([ad, liste]) => `<div class="st-wod-kol">
            <h4>${ad}</h4>
            ${liste.map((o) => {
              const n = Math.max(0, Math.min(4, Number(veri.oz[o.id]) || 0));
              return `<button type="button" class="st-wod-satir" data-zar-oz="${esc(o.id)}" title="d6 havuzu at">
                <span>${esc(o.ad)}</span>
                <i class="st-noktalar">${'●'.repeat(n)}${'○'.repeat(4 - n)}</i>
              </button>`;
            }).join('')}
          </div>`).join('')}
        </div>
        ${sayacSatiri()}
        ${zarBand()}
        ${altIkiSutun()}
      `;
    } else {
      // Basılı Kitap Tablosu (Mörk Borg Zine, Alien MU/TH/UR, Warhammer 10'lu profil, Shadowdark meşale, PF2e, DW, Symbaroum, Savage, GURPS)
      const ozelBar = s.id === 'shadowdark'
        ? `<div class="st-mesale-bar"><span>🔥 Meşale: <b id="st-mesale-saat">${formatSure(mesaleSaniye)}</b></span><div style="display:flex;gap:6px;"><button type="button" class="st-mini-btn" id="st-mesale-toggle">${mesaleCalisiyor ? '⏸ Duraklat' : '▶ Yak'}</button><button type="button" class="st-mini-btn" id="st-mesale-sifirla">↺ 60:00</button></div></div>`
        : s.id === 'alien-rpg'
          ? `<div class="st-hud-satir"><span>MU/TH/UR 6000 // STRES: ${veri.sayac.stress || 0}/10 · ${Number(veri.sayac.stress) > 3 ? 'PANİK RİSKİ' : 'STABİL'}</span></div>`
          : '';
      govde = `
        <div class="st-kagit__baslik">
          <h2 class="st-kagit__ad">${esc(veri.ad || 'İsimsiz Karakter')}</h2>
          <span class="st-kagit__rol">${esc(veri.rol)} · ${esc(veri.ikincil)}</span>
        </div>
        ${tur.ozet ? `<div class="st-ozet-serit">${esc(tur.ozet)}</div>` : ''}
        ${ozelBar}
        <div class="st-tablo-stats">
          ${s.ozellikler.map((o) => {
            const val = veri.oz[o.id];
            const goster = o.mod === 'die' ? `d${val}` : (o.mod === 'mork' || o.mod === 'pfmod') && Number(val) > 0 ? `+${val}` : val;
            return `<button type="button" class="st-tablo-cell" data-zar-oz="${esc(o.id)}" title="Test zarı at">
              <small>${esc(o.ad)}</small><b>${esc(goster)}</b>
            </button>`;
          }).join('')}
        </div>
        ${sayacSatiri()}
        ${zarBand()}
        ${altIkiSutun()}
      `;
    }

    const rehberUrl = s.id === 'pathfinder-2e'
      ? '../pf2e/nasil-oynanir/'
      : s.id === 'ironsworn'
        ? '../solo/nasil-oynanir/'
        : `../../kulliyat/${s.id}/`;
    const rehberEtiket = s.id === 'pathfinder-2e' || s.id === 'ironsworn'
      ? 'Nasıl Oynanır? →'
      : 'Nasıl Oynanır? (Sistem Rehberi) →';

    $('st-kagit').innerHTML = `
      <span class="st-kose st-kose--tl" aria-hidden="true"></span>
      <span class="st-kose st-kose--tr" aria-hidden="true"></span>
      <span class="st-kose st-kose--bl" aria-hidden="true"></span>
      <span class="st-kose st-kose--br" aria-hidden="true"></span>
      ${filigranHtml}
      ${govde}
      <p class="st-kural-not" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;"><span><b>${esc(s.ad)}:</b> ${esc(s.kuralNotu)}</span><a class="link" href="${rehberUrl}" style="font-weight:600;white-space:nowrap;">${rehberEtiket}</a></p>
    `;
  };

  const formdanOku = () => {
    const oz = {};
    for (const o of s.ozellikler) oz[o.id] = Number($('st-oz-' + o.id).value);
    const sayac = {};
    for (const sc of s.sayaclar) sayac[sc.id] = Number($('st-sc-' + sc.id).value);
    veri = {
      ad: $('st-ad').value.trim() || 'İsimsiz Karakter',
      rol: $('st-rol').value,
      ikincil: $('st-ikincil').value,
      oz,
      sayac,
      beceriler: $('st-beceri').value.split('\n').map((x) => x.trim()).filter(Boolean),
      ekipman: $('st-ekipman').value.split('\n').map((x) => x.trim()).filter(Boolean),
      not: $('st-not').value.trim(),
    };
    kayitYaz(sistemId, veri);
    kagitCiz();
  };

  $('st-form').addEventListener('input', formdanOku);
  $('st-form').addEventListener('change', formdanOku);
  $('st-form').addEventListener('submit', (e) => { e.preventDefault(); });
  $('st-rastgele').addEventListener('click', () => {
    veri = rastgeleVeri(s);
    kayitYaz(sistemId, veri);
    formaYaz();
    kagitCiz();
    durum('Yeni rastgele karakter oluşturuldu.');
  });

  // Sağ kâğıt etkileşimleri: Zar at, +/- canlı sayaç, Blades stres kutuları, Shadowdark meşale
  $('st-kagit').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-zar-oz]');
    if (btn) {
      const oz = s.ozellikler.find((x) => x.id === btn.dataset.zarOz);
      if (!oz) return;
      sonZar = sistemZarTesti(s, oz, veri.oz[oz.id], veri.sayac);
      zarGecmisi.unshift(sonZar);
      if (zarGecmisi.length > 6) zarGecmisi.pop();
      kagitCiz();
      return;
    }
    const scBtn = e.target.closest('[data-sc-deg]');
    if (scBtn) {
      const id = scBtn.dataset.scDeg;
      const delta = Number(scBtn.dataset.delta);
      const scDef = s.sayaclar.find((x) => x.id === id);
      const yeni = Math.max(0, Math.min(scDef?.max ?? 9999, (Number(veri.sayac[id]) || 0) + delta));
      veri.sayac[id] = yeni;
      const inp = $('st-sc-' + id);
      if (inp) inp.value = yeni;
      kayitYaz(sistemId, veri);
      kagitCiz();
      return;
    }
    const stresBtn = e.target.closest('[data-stres-set]');
    if (stresBtn) {
      const hedef = Number(stresBtn.dataset.stresSet);
      veri.sayac.stress = Number(veri.sayac.stress) === hedef ? hedef - 1 : hedef;
      if ($('st-sc-stress')) $('st-sc-stress').value = veri.sayac.stress;
      kayitYaz(sistemId, veri);
      kagitCiz();
      return;
    }
    if (e.target.closest('#st-mesale-toggle')) {
      mesaleCalisiyor = !mesaleCalisiyor;
      if (mesaleCalisiyor) {
        aktifMesaleTimer = setInterval(() => {
          if (mesaleSaniye > 0) mesaleSaniye -= 1;
          else { mesaleCalisiyor = false; clearInterval(aktifMesaleTimer); aktifMesaleTimer = null; }
          const el = $('st-mesale-saat');
          if (el) el.textContent = formatSure(mesaleSaniye);
        }, 1000);
      } else if (aktifMesaleTimer) {
        clearInterval(aktifMesaleTimer);
        aktifMesaleTimer = null;
      }
      kagitCiz();
      return;
    }
    if (e.target.closest('#st-mesale-sifirla')) {
      mesaleSaniye = 3600;
      mesaleCalisiyor = false;
      if (aktifMesaleTimer) { clearInterval(aktifMesaleTimer); aktifMesaleTimer = null; }
      kagitCiz();
    }
  });

  // Slot kayıt / yükle / sil + JSON
  $('st-slot-kaydet').addEventListener('click', () => {
    const liste = slotlariOku(sistemId);
    liste.unshift(structuredClone(veri));
    slotlariYaz(sistemId, liste);
    slotlariCiz();
    durum(`"${veri.ad}" kayıtlı slotlara eklendi.`);
  });
  $('st-slot-liste').addEventListener('click', (e) => {
    const yukle = e.target.closest('[data-slot-yukle]');
    if (yukle) {
      const liste = slotlariOku(sistemId);
      const secilen = liste[Number(yukle.dataset.slotYukle)];
      if (secilen) { veri = structuredClone(secilen); kayitYaz(sistemId, veri); formaYaz(); kagitCiz(); durum(`"${veri.ad}" yüklendi.`); }
      return;
    }
    const silBtn = e.target.closest('[data-slot-sil]');
    if (silBtn) {
      const liste = slotlariOku(sistemId);
      liste.splice(Number(silBtn.dataset.slotSil), 1);
      slotlariYaz(sistemId, liste);
      slotlariCiz();
    }
  });
  $('st-json-indir').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ sistem: s.id, ...veri }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${s.id}-${(veri.ad || 'karakter').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $('st-json-yukle').addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const obj = JSON.parse(await f.text());
      if (obj && obj.oz && obj.sayac) {
        veri = { ...rastgeleVeri(s), ...obj };
        kayitYaz(sistemId, veri);
        formaYaz();
        kagitCiz();
        durum('JSON karakter yüklendi.');
      }
    } catch { durum('Geçersiz JSON dosyası.'); }
    e.target.value = '';
  });

  // Gerçek Türkçe PDF İndir
  const pdfIndir = async () => {
    durum(`${s.ad} Türkçe PDF hazırlanıyor…`);
    try {
      const tur = sistemTuretilmis(s, veri);
      const dosya = await resmiStudyoPdfIndir(s, veri, tur.ozet);
      durum(`Türkçe doldurulabilir PDF indirildi: ${dosya}`);
    } catch {
      durum('PDF oluşturulamadı, A4 yazdırma açılıyor.');
      window.print();
    }
  };
  $('st-pdf').addEventListener('click', pdfIndir);
  $('st-pdf2').addEventListener('click', pdfIndir);
  $('st-yazdir').addEventListener('click', () => window.print());

  // Paylaşım Linki
  $('st-paylas').addEventListener('click', async () => {
    const url = `${location.origin}${location.pathname}?sistem=${encodeURIComponent(s.id)}&veri=${veriKodla(veri)}`;
    try { await navigator.clipboard.writeText(url); durum('Paylaşım bağlantısı panoya kopyalandı!'); }
    catch { durum(url); }
  });

  $('st-kopyala').addEventListener('click', async () => {
    const metin = [
      `${veri.ad} — ${s.ad} (${veri.rol} · ${veri.ikincil})`,
      s.sayaclar.map((sc) => `${sc.ad}: ${veri.sayac[sc.id]}`).join(' | '),
      s.ozellikler.map((o) => `${o.ad}: ${o.mod === 'die' ? 'd' : ''}${veri.oz[o.id]}`).join(' · '),
      `${s.beceriEtiket}: ${veri.beceriler.join(', ')}`,
      `Ekipman: ${veri.ekipman.join(', ')}`,
      veri.not ? `Not: ${veri.not}` : '',
    ].filter(Boolean).join('\n');
    try { await navigator.clipboard.writeText(metin); durum(`${s.ad} karakteri panoya kopyalandı.`); }
    catch { durum('Pano izni yok.'); }
  });

  $('st-geri').addEventListener('click', (e) => {
    e.preventDefault();
    if (aktifMesaleTimer) { clearInterval(aktifMesaleTimer); aktifMesaleTimer = null; }
    onGeri();
  });

  formaYaz();
  slotlariCiz();
  kagitCiz();
  return true;
}

export { STUDYO_SISTEMLER };
