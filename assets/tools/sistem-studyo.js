// 22 Masaüstü FRP Karakter Stüdyosu — 22'li Hub + 18 özel temalı, canlı zarlı karakter oluşturucu motoru.
import { HUB_SISTEMLER, STUDYO_SISTEMLER } from './sistem-studyo-veri.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

const ADLAR = [
  'Alparslan', 'Ayla', 'Boran', 'Defne', 'Demir', 'Ece', 'Eren', 'Gökçe',
  'Hakan', 'Irmak', 'Kaan', 'Lale', 'Mert', 'Nehir', 'Orhan', 'Selin', 'Tuna', 'Zeynep',
];

const rInt = (n) => Math.floor(Math.random() * n) + 1;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function ozellikZarAt(mod) {
  switch (mod) {
    case '3d6x5': return (rInt(6) + rInt(6) + rInt(6)) * 5;
    case '2d6+6x5': return (rInt(6) + rInt(6) + 6) * 5;
    case '1to5': return pick([1, 2, 2, 3, 3, 4]);
    case '2to8': return rInt(7) + 1;
    case 'pfmod': return pick([-1, 0, 1, 1, 2, 3, 4]);
    case '0to3': return pick([0, 0, 1, 1, 2]);
    case 'mork': return pick([-3, -2, -1, 0, 0, 1, 2, 3]);
    case '2to5': return rInt(4) + 1;
    case '20+2d10': return 20 + rInt(10) + rInt(10);
    case '1to6': return rInt(5) + 1;
    case '2d6': return rInt(6) + rInt(6);
    case 'die': return pick([4, 6, 6, 8, 10]);
    case '5to15': return pick([5, 7, 9, 10, 11, 13, 15]);
    case 'dw': return pick([8, 9, 12, 13, 15, 16]);
    case '3d6':
    default: return rInt(6) + rInt(6) + rInt(6);
  }
}

function sistemZarTesti(s, oz, val) {
  const n = Number(val) || 0;
  if (s.zarTipi === 'd100') {
    const z = rInt(100);
    const durum = z <= Math.floor(n / 5) ? 'Olağanüstü Başarı!' : z <= Math.floor(n / 2) ? 'Zor Başarı!' : z <= n ? 'Başarılı' : 'Başarısız';
    return `${oz.ad} (d100 ≤ ${n}) → Zar: ${z} · ${durum}`;
  }
  if (s.zarTipi === 'wod') {
    const adet = Math.max(1, n + 2);
    const zarlar = Array.from({ length: adet }, () => rInt(10));
    const basari = zarlar.filter((x) => x >= 6).length;
    return `${oz.ad} (${adet}d10) → [${zarlar.join(', ')}] · ${basari} Başarı`;
  }
  if (s.zarTipi === 'd10') {
    const z = rInt(10);
    return `${oz.ad} (1d10 + ${n}) → Zar: ${z} · Toplam: ${z + n}${z === 10 ? ' (KRİTİK! +1d10)' : z === 1 ? ' (AKSİLİK! -1d10)' : ''}`;
  }
  if (s.zarTipi === 'd6pool') {
    const adet = Math.max(1, n);
    const zarlar = Array.from({ length: adet }, () => rInt(6));
    const enYuksek = Math.max(...zarlar);
    const altilar = zarlar.filter((x) => x === 6).length;
    return `${oz.ad} (${adet}d6) → [${zarlar.join(', ')}] · En yüksek: ${enYuksek} (${altilar} adet 6)`;
  }
  if (s.zarTipi === 'die') {
    const d1 = rInt(Math.max(4, n));
    const vahsi = rInt(6);
    const sonuc = Math.max(d1, vahsi);
    return `${oz.ad} (d${n} + Vahşi d6) → [${d1}, ${vahsi}] · Sonuç: ${sonuc} (${sonuc >= 4 ? 'Başarılı' : 'Başarısız'})`;
  }
  if (s.zarTipi === 'd20under') {
    const z = rInt(20);
    return `${oz.ad} (1d20 ≤ ${n}) → Zar: ${z} · ${z <= n ? 'Başarılı' : 'Başarısız'}`;
  }
  if (s.zarTipi === '3d6under') {
    const z = rInt(6) + rInt(6) + rInt(6);
    return `${oz.ad} (3d6 ≤ ${n}) → Toplam: ${z} · ${z <= n ? 'Başarılı' : 'Başarısız'}`;
  }
  if (s.zarTipi === '2d6') {
    const z = rInt(6) + rInt(6);
    const mod = n >= 16 ? 2 : n >= 13 ? 1 : n <= 8 ? -1 : 0;
    const top = z + mod;
    return `${oz.ad} (2d6 ${mod >= 0 ? '+' : ''}${mod}) → ${z} ${mod >= 0 ? '+' : ''}${mod} = ${top} (${top >= 10 ? 'Tam Başarı' : top >= 7 ? 'Kısmi Başarı' : 'Zorluk'})`;
  }
  // d20 / mork
  const z = rInt(20);
  const mod = s.zarTipi === 'mork' || oz.mod === 'pfmod' ? n : Math.floor((n - 10) / 2);
  return `${oz.ad} (1d20 ${mod >= 0 ? '+' : ''}${mod}) → Zar: ${z} · Toplam: ${z + mod}`;
}

function rastgeleVeri(s) {
  const oz = {};
  for (const o of s.ozellikler) oz[o.id] = ozellikZarAt(o.mod);
  const sayac = {};
  for (const sc of s.sayaclar) sayac[sc.id] = sc.deger;
  return {
    ad: pick(ADLAR),
    rol: pick(s.roller),
    ikincil: pick(s.ikinciller),
    oz,
    sayac,
    beceriler: [...s.beceriler],
    ekipman: [...s.ekipman],
    not: '',
  };
}

function depoKey(id) { return `rpgc.studyo.v1.${id}`; }

function kayitOku(id) {
  try {
    const ham = localStorage.getItem(depoKey(id));
    return ham ? JSON.parse(ham) : null;
  } catch { return null; }
}

function kayitYaz(id, v) {
  try { localStorage.setItem(depoKey(id), JSON.stringify(v)); } catch {}
}

export function hubCiz(kapsayici, onSistemSec) {
  const temalar = ['Tümü', 'Fantezi', 'Korku ve Gizem', 'Karanlık Fantezi', 'Bilimkurgu ve Siberpunk', 'Evrensel'];
  let aktifTema = 'Tümü';
  let arama = '';

  kapsayici.innerHTML = `
    <div class="kk-sec-ust">
      <nav class="kk-crumb" aria-label="Araç gezintisi"><a href="../">← Tüm araçlar</a><span>·</span><a href="../baslangic/">Başlangıç Kiti</a><span>·</span><a href="../yazdir/">Yazdırılabilir PDF'ler</a></nav>
      <h1>22 Masaüstü FRP Karakter Stüdyosu</h1>
      <p class="t-lead">Sistemini seç; her oyunun kendi atmosferinde, gerçek zar kurallarıyla karakterini oluştur, kaydet ve yazdır.</p>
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
    if (item.ozelSayfa && item.ozelSayfa.startsWith('..')) return; // Cairn / Fate / Dehlizler ayrı sayfaya gitsin
    e.preventDefault();
    onSistemSec(id === 'dnd-5e' ? '5e' : id);
  });
  ciz();
}

export function studyoAc(kapsayici, sistemId, onGeri) {
  const s = STUDYO_SISTEMLER[sistemId];
  if (!s) return false;
  let veri = kayitOku(sistemId) || rastgeleVeri(s);

  kapsayici.innerHTML = `
    <div class="st-studyo ${esc(s.atmosfer)}">
      <div class="st-ust">
        <div>
          <nav class="kk-crumb" aria-label="Stüdyo gezintisi"><a href="./" id="st-geri">← Tüm 22 Sistem</a><span>·</span><a href="../../kulliyat/${esc(s.id)}/">Külliyat: ${esc(s.ad)}</a></nav>
          <h1>${esc(s.ad)}</h1>
          <p class="st-ust__alt">${esc(s.altBaslik)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="st-btn-ana" id="st-rastgele">🎲 Rastgele üret</button>
          <button type="button" class="st-btn-ikinci" id="st-yazdir">A4 / PDF Yazdır</button>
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
          <div><label for="st-not">Karakter notu / Geçmiş</label><input id="st-not" type="text" maxlength="160" placeholder="Kısa hikâye, yara izi veya hedef..."></div>
        </form>
        <div>
          <article class="st-kagit" id="st-kagit"></article>
          <div class="st-eylem-bar">
            <button type="button" class="st-btn-ana" id="st-yazdir2">A4 / PDF Yazdır</button>
            <button type="button" class="st-btn-ikinci" id="st-kopyala">Metni kopyala</button>
          </div>
          <p class="form__status" role="status" id="st-durum"></p>
        </div>
      </div>
    </div>
  `;

  const $ = (id) => kapsayici.querySelector('#' + id);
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

  let sonZar = 'Herhangi bir nitelik kutusuna tıklayarak bu sistemin kendi zarıyla test at.';
  const kagitCiz = () => {
    $('st-kagit').innerHTML = `
      <div class="st-kagit__baslik">
        <h2 class="st-kagit__ad">${esc(veri.ad || 'İsimsiz Karakter')}</h2>
        <span class="st-kagit__rol">${esc(veri.rol)} · ${esc(veri.ikincil)}</span>
      </div>
      <div class="st-sayac-kartlar">
        ${s.sayaclar.map((sc) => `<div class="st-sayac-kart"><span>${esc(sc.ad)}</span><b>${esc(veri.sayac[sc.id])}</b></div>`).join('')}
      </div>
      <div class="st-stat-kartlar">
        ${s.ozellikler.map((o) => {
          const val = veri.oz[o.id];
          const goster = o.mod === 'die' ? `d${val}` : (o.mod === 'mork' || o.mod === 'pfmod') && Number(val) > 0 ? `+${val}` : val;
          return `<button type="button" class="st-stat-btn" data-zar-oz="${esc(o.id)}" title="Tıkla ve zar at"><small>${esc(o.ad)}</small><b>${esc(goster)}</b><em>🎲 Zar at</em></button>`;
        }).join('')}
      </div>
      <div class="st-zar-sonuc" id="st-zar-sonuc" aria-live="polite">${esc(sonZar)}</div>
      <div class="st-blok"><h3>${esc(s.beceriEtiket)}</h3><ul>${(veri.beceriler || []).map((b) => `<li>${esc(b)}</li>`).join('') || '<li>-</li>'}</ul></div>
      <div class="st-blok"><h3>Ekipman</h3><ul>${(veri.ekipman || []).map((e) => `<li>${esc(e)}</li>`).join('') || '<li>-</li>'}</ul></div>
      ${veri.not ? `<div class="st-blok"><h3>Notlar</h3><p style="margin:0;font-size:.92rem;">${esc(veri.not)}</p></div>` : ''}
      <p class="st-kural-not"><b>${esc(s.ad)}:</b> ${esc(s.kuralNotu)}</p>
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
  $('st-rastgele').addEventListener('click', () => { veri = rastgeleVeri(s); kayitYaz(sistemId, veri); formaYaz(); kagitCiz(); });
  $('st-kagit').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-zar-oz]');
    if (!btn) return;
    const oz = s.ozellikler.find((x) => x.id === btn.dataset.zarOz);
    if (!oz) return;
    sonZar = sistemZarTesti(s, oz, veri.oz[oz.id]);
    const el = $('st-zar-sonuc');
    if (el) el.textContent = sonZar;
  });
  const yazdir = () => window.print();
  $('st-yazdir').addEventListener('click', yazdir);
  $('st-yazdir2').addEventListener('click', yazdir);
  $('st-kopyala').addEventListener('click', async () => {
    const metin = [
      `${veri.ad} — ${s.ad} (${veri.rol} · ${veri.ikincil})`,
      s.sayaclar.map((sc) => `${sc.ad}: ${veri.sayac[sc.id]}`).join(' | '),
      s.ozellikler.map((o) => `${o.ad}: ${o.mod === 'die' ? 'd' : ''}${veri.oz[o.id]}`).join(' · '),
      `${s.beceriEtiket}: ${veri.beceriler.join(', ')}`,
      `Ekipman: ${veri.ekipman.join(', ')}`,
      veri.not ? `Not: ${veri.not}` : '',
    ].filter(Boolean).join('\n');
    try { await navigator.clipboard.writeText(metin); $('st-durum').textContent = `${s.ad} karakteri panoya kopyalandı.`; }
    catch { $('st-durum').textContent = 'Pano izni yok.'; }
  });
  $('st-geri').addEventListener('click', (e) => { e.preventDefault(); onGeri(); });

  formaYaz();
  kagitCiz();
  return true;
}

export { STUDYO_SISTEMLER };
