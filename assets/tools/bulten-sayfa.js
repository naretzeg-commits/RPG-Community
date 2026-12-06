const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const fmtTarih = (iso) => {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
  } catch {
    return '';
  }
};

const goreliGun = (iso) => {
  if (!iso) return '';
  const fark = Math.floor((Date.now() - Date.parse(iso)) / 86400000);
  if (!Number.isFinite(fark) || fark < 0) return fmtTarih(iso);
  if (fark === 0) return 'Bugün';
  if (fark === 1) return 'Dün';
  if (fark <= 14) return `${fark} gün önce`;
  return fmtTarih(iso);
};

const haftaNo = (d = new Date()) => {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const gun = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - gun);
  const yilBasi = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil((((t - yilBasi) / 86400000) + 1) / 7);
};

const gunIndeks = () => Math.floor(Date.now() / 86400000);

const karistir = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

let veri = { haberler: [], videolar: [] };
let aktifKaynak = 'tumu';
let aktifYtKat = 'tumu';
let arama = '';
let tumHaberAcik = false;
let tumVideoAcik = false;
let karisikHavuz = [];

// Kâğıt Baskı / Gece Baskısı Modu
const KAGIT_KEY = 'rpgc-bulten-kagit-v1';
function kagitUygula(acik) {
  const sheet = $('gz-sheet');
  const btn = $('gz-kagit-btn');
  if (!sheet || !btn) return;
  sheet.classList.toggle('kagit', acik);
  btn.setAttribute('aria-pressed', String(acik));
  btn.textContent = acik ? 'Gece Baskısı' : 'Kâğıt Baskı';
}
try { kagitUygula(localStorage.getItem(KAGIT_KEY) === '1'); } catch {}
$('gz-kagit-btn')?.addEventListener('click', () => {
  const yeni = !$('gz-sheet')?.classList.contains('kagit');
  kagitUygula(yeni);
  try { localStorage.setItem(KAGIT_KEY, yeni ? '1' : '0'); } catch {}
});

function dengeliSirala(liste) {
  const gruplar = new Map();
  for (const item of liste) {
    const k = item.kaynakId || item.kaynak || 'diger';
    if (!gruplar.has(k)) gruplar.set(k, []);
    gruplar.get(k).push(item);
  }
  const sirali = [];
  let kaldi = true;
  let tur = 0;
  while (kaldi) {
    kaldi = false;
    for (const arr of gruplar.values()) {
      if (tur < arr.length) {
        sirali.push(arr[tur]);
        kaldi = true;
      }
    }
    tur++;
  }
  return sirali;
}

function sekmeleriKur() {
  const kutu = $('bl-haber-filtre');
  if (!kutu) return;
  const kaynaklar = new Map();
  for (const h of veri.haberler || []) {
    if (h.kaynakId && !kaynaklar.has(h.kaynakId)) kaynaklar.set(h.kaynakId, h.kaynak);
  }
  const btn = (id, ad, aktif) =>
    `<button type="button" class="gz-tab" data-kaynak="${esc(id)}" aria-pressed="${aktif ? 'true' : 'false'}">${esc(ad)}</button>`;
  const liste = [btn('tumu', 'Tüm Baskı', aktifKaynak === 'tumu')];
  for (const [id, ad] of kaynaklar) {
    const kisa = ad === 'Yerli Bilimkurgu Yükseliyor' ? 'YBY' : ad;
    liste.push(btn(id, kisa, aktifKaynak === id));
  }
  kutu.innerHTML = liste.join('');
}

function gazeteCiz() {
  const alan = $('bl-gazete');
  if (!alan) return;
  const q = arama.toLocaleLowerCase('tr').trim();

  let haberhavuzu = aktifKaynak === 'tumu'
    ? dengeliSirala(veri.haberler || [])
    : (veri.haberler || []).filter((h) => h.kaynakId === aktifKaynak);

  if (q) {
    haberhavuzu = (veri.haberler || []).filter((x) =>
      `${x.baslik || ''} ${x.ozet || ''} ${x.kaynak || ''}`.toLocaleLowerCase('tr').includes(q)
    );
  }

  if (!haberhavuzu.length) {
    alan.innerHTML = '<p class="t-small muted">Bu seçime uyan güncel haber bulunamadı.</p>';
    return;
  }

  const mansetIdx = haberhavuzu.findIndex((h) => h.gorsel);
  const manset = mansetIdx >= 0 ? haberhavuzu[mansetIdx] : haberhavuzu[0];
  const kalan = haberhavuzu.filter((_, i) => i !== (mansetIdx >= 0 ? mansetIdx : 0));
  const altMansetler = kalan.slice(0, 2);
  const yanNotlar = kalan.slice(2, 6);
  const sutunHavuz = kalan.slice(6);
  const sutunHaberleri = tumHaberAcik ? sutunHavuz : sutunHavuz.slice(0, 6);
  const kalanSayi = Math.max(0, sutunHavuz.length - sutunHaberleri.length);

  const yanNotHtml = yanNotlar.map((n) => `
    <a class="gz-not" href="${esc(n.url)}" target="_blank" rel="noopener">
      <div class="gz-kicker">${esc(n.kaynak)} <span>· ${esc(goreliGun(n.tarih))}</span></div>
      <h3>${esc(n.baslik)}</h3>
    </a>
  `).join('');

  const altMansetHtml = altMansetler.length ? `
    <div class="gz-altmanset">
      ${altMansetler.map((h) => `
        <a class="gz-yazi" href="${esc(h.url)}" target="_blank" rel="noopener">
          <div class="gz-kicker">${esc(h.kaynak)} <span>· ${esc(goreliGun(h.tarih))}</span></div>
          <h3>${esc(h.baslik)}</h3>
        </a>
      `).join('')}
    </div>` : '';

  const sutunHtml = sutunHaberleri.length ? `
    <div class="gz-sutunlar">
      ${sutunHaberleri.map((h) => `
        <a class="gz-yazi" href="${esc(h.url)}" target="_blank" rel="noopener">
          <div class="gz-kicker">${esc(h.kaynak)} <span>· ${esc(goreliGun(h.tarih))}</span></div>
          <h3>${esc(h.baslik)}</h3>
        </a>
      `).join('')}
    </div>
    ${sutunHavuz.length > 6 ? `<div class="gz-daha"><button type="button" id="bl-daha-btn">${tumHaberAcik ? '− Daha az göster' : `+ ${kalanSayi} haberi daha göster`}</button></div>` : ''}` : '';

  alan.innerHTML = `
    <div class="gz-front">
      <div>
        <a class="gz-manset${manset.gorsel ? '' : ' gz-manset--gorselsiz'}" href="${esc(manset.url)}" target="_blank" rel="noopener">
          ${manset.gorsel ? `<img class="gz-manset__img" src="${esc(manset.gorsel)}" alt="${esc(manset.baslik)}" loading="eager">` : ''}
          <div>
            <div class="gz-kicker">MANŞET · ${esc(manset.kaynak)} <span>· ${esc(goreliGun(manset.tarih))}</span></div>
            <h2 class="gz-manset__h">${esc(manset.baslik)}</h2>
            ${manset.ozet ? `<p class="gz-manset__ozet">${esc(manset.ozet)}</p>` : ''}
            <span class="gz-oku">Kaynağa git ↗</span>
          </div>
        </a>
        ${altMansetHtml}
      </div>
      <aside class="gz-yan" aria-label="Öne çıkan kısa başlıklar">
        <h2 class="gz-yan__baslik"><span>Kısa Başlıklar</span><span>Güncel</span></h2>
        ${yanNotHtml || '<p class="t-small muted">Yeni başlık eklendikçe burada yer alır.</p>'}
      </aside>
    </div>
    ${sutunHtml}
  `;

  $('bl-daha-btn')?.addEventListener('click', () => {
    tumHaberAcik = !tumHaberAcik;
    gazeteCiz();
  });
}

function ekranCiz() {
  const alan = $('bl-yt-alan');
  if (!alan) return;
  const tumu = veri.videolar || [];
  if (!tumu.length) {
    alan.innerHTML = '<p class="t-small muted">Bu hafta yeni bağımsız YouTube FRP videosu düşmedi.</p>';
    return;
  }

  // Günün Bağımsız Keşfi: her gün başka bir bağımsız kanalı öne çıkarır
  const kesif = tumu[gunIndeks() % tumu.length];
  const havuz = aktifYtKat === 'tumu'
    ? karisikHavuz.filter((v) => v.id !== kesif.id)
    : tumu.filter((v) => (v.kategori || 'oturum') === aktifYtKat);

  const gosterilen = tumVideoAcik ? havuz : havuz.slice(0, 6);
  const kalan = Math.max(0, havuz.length - gosterilen.length);

  const kesifHtml = aktifYtKat === 'tumu' ? `
    <a class="gz-kesif" href="${esc(kesif.url)}" target="_blank" rel="noopener">
      <img src="${esc(kesif.kapak)}" alt="${esc(kesif.baslik)}" width="320" height="180" loading="lazy">
      <div>
        <div class="gz-kicker">★ GÜNÜN BAĞIMSIZ KEŞFİ · ${esc(kesif.kanal)} <span>· ${esc(goreliGun(kesif.tarih))}</span></div>
        <h3>${esc(kesif.baslik)}</h3>
        <p>Her gün ${tumu.length} bağımsız Türkçe FRP ve kutu oyunu kanalından biri sırayla vitrine çıkar. Kanala göz at ↗</p>
      </div>
    </a>` : '';

  const gridHtml = gosterilen.length ? `
    <div class="gz-yt-grid">
      ${gosterilen.map((v) => `
        <a class="gz-yt-kart" href="${esc(v.url)}" target="_blank" rel="noopener">
          <div class="gz-yt-cerceve">
            <img src="${esc(v.kapak)}" alt="${esc(v.baslik)}" width="320" height="180" loading="lazy">
            <span class="gz-yt-etiket">▶ ${esc(goreliGun(v.tarih))}</span>
          </div>
          <div class="gz-kicker" style="margin-bottom:2px;">${esc(v.kanal)}</div>
          <h3>${esc(v.baslik)}</h3>
        </a>
      `).join('')}
    </div>
    ${havuz.length > 6 ? `<div class="gz-daha"><button type="button" id="bl-yt-tumu-btn">${tumVideoAcik ? '− Daha az göster (6)' : `+ Kalan ${kalan} kanalı da göster (${havuz.length})`}</button></div>` : ''}`
    : '<p class="t-small muted">Bu kategoride son 2 haftada yeni video bulunamadı.</p>';

  alan.innerHTML = kesifHtml + gridHtml;

  $('bl-yt-tumu-btn')?.addEventListener('click', () => {
    tumVideoAcik = !tumVideoAcik;
    ekranCiz();
  });
}

// 20'lik zar Easter egg
$('gz-d20')?.addEventListener('click', () => {
  const n = 1 + Math.floor(Math.random() * 20);
  const el = $('gz-d20-num');
  if (el) el.textContent = String(n);
  if (typeof window.rpgToast === 'function') {
    window.rpgToast(n === 20 ? '🎲 Kritik 20! Bülten şansı seninle.' : n === 1 ? '🎲 Kritik 1… Zarlar bugün huysuz.' : `🎲 d20: ${n}`);
  }
});

$('bl-haber-filtre')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-kaynak]');
  if (!b) return;
  aktifKaynak = b.dataset.kaynak;
  tumHaberAcik = false;
  for (const btn of $('bl-haber-filtre').querySelectorAll('button[data-kaynak]')) {
    btn.setAttribute('aria-pressed', String(btn === b));
  }
  gazeteCiz();
});

$('bl-ara')?.addEventListener('input', (e) => {
  arama = e.target.value || '';
  gazeteCiz();
});

$('bl-yt-kat')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-kat]');
  if (!b) return;
  aktifYtKat = b.dataset.kat;
  tumVideoAcik = false;
  for (const btn of $('bl-yt-kat').querySelectorAll('button[data-kat]')) {
    btn.setAttribute('aria-pressed', String(btn === b));
  }
  ekranCiz();
});

$('bl-yt-cek')?.addEventListener('click', () => {
  aktifYtKat = 'tumu';
  tumVideoAcik = false;
  karisikHavuz = karistir(veri.videolar || []);
  for (const btn of $('bl-yt-kat')?.querySelectorAll('button[data-kat]') || []) {
    btn.setAttribute('aria-pressed', String(btn.dataset.kat === 'tumu'));
  }
  ekranCiz();
  if (typeof window.rpgToast === 'function') window.rpgToast('🎲 6 yeni bağımsız kanal çekildi');
});

// Ana bülten verisi
fetch('../data/bulten.json?v=12', { cache: 'no-store' })
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (!d) throw new Error('okunamadı');
    veri = d;
    karisikHavuz = karistir(d.videolar || []);
    if ($('bl-sayi')) $('bl-sayi').textContent = `SAYI #${haftaNo()}`;
    if ($('bl-tarih') && d.guncelleme) $('bl-tarih').textContent = fmtTarih(d.guncelleme).toLocaleUpperCase('tr');
    if ($('bl-guncelleme')) $('bl-guncelleme').textContent = `${d.haberler?.length || 0} HABER · ${d.videolar?.length || 0} BAĞIMSIZ KANAL`;
    sekmeleriKur();
    gazeteCiz();
    ekranCiz();
  })
  .catch(() => {
    if ($('bl-gazete')) $('bl-gazete').innerHTML = '<p class="t-small muted">Haftalık baskı şu an yüklenemedi.</p>';
    if ($('bl-yt-alan')) $('bl-yt-alan').innerHTML = '';
  });

// Günün Varlığı (Bestiyer şeridi)
fetch('../data/gunun-varliklari.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((l) => {
    if (!Array.isArray(l) || !l.length || !$('bl-varlik')) return;
    const v = l[gunIndeks() % l.length];
    const ad = v.ad || v.isim || '';
    const slug = v.slug || v.id || '';
    if (ad && slug) {
      $('bl-varlik').innerHTML = `GÜNÜN VARLIĞI · <a href="../bestiyer/${esc(slug)}/">${esc(ad)}</a>`;
    }
  })
  .catch(() => {});

// Küçük İlanlar: Discord Açık Masalar
fetch('../data/duyurular.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    const kutu = $('bl-ilanlar');
    if (!kutu) return;
    const msj = Array.isArray(d?.mesajlar) ? d.mesajlar.slice(0, 3) : [];
    if (!msj.length) {
      kutu.innerHTML = '<p class="t-small muted">Şu an listelenen açık masa ilanı yok.</p>';
      return;
    }
    kutu.innerHTML = msj.map((m) => `
      <a class="gz-ilan" href="../duyurular/">
        <b>${esc(m.yazar || 'Oyun Yöneticisi')} · ${esc(goreliGun(m.tarih))}</b>
        <p>${esc((m.metin || '').replace(/\s+/g, ' ').slice(0, 180))}</p>
      </a>
    `).join('');
  })
  .catch(() => {
    if ($('bl-ilanlar')) $('bl-ilanlar').innerHTML = '';
  });
