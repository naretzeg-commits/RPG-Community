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
  if (fark <= 10) return `${fark} gün önce`;
  return fmtTarih(iso);
};

let veri = { etkinlikler: [], haberler: [], videolar: [] };
let aktifKaynak = 'tumu';
let arama = '';
let tumHaberAcik = false;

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

  // Manşet: mümkünse görseli olan en güncel haber
  const mansetIdx = haberhavuzu.findIndex((h) => h.gorsel);
  const manset = mansetIdx >= 0 ? haberhavuzu[mansetIdx] : haberhavuzu[0];
  const kalan = haberhavuzu.filter((_, i) => i !== (mansetIdx >= 0 ? mansetIdx : 0));
  const altMansetler = kalan.slice(0, 2);
  const yanNotlar = kalan.slice(2, 6);
  const gosterAdet = tumHaberAcik ? 24 : 6;
  const sutunHaberleri = kalan.slice(6, 6 + gosterAdet);
  const kalanSayi = Math.max(0, kalan.length - (6 + sutunHaberleri.length));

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
    ${kalanSayi > 0 ? `<div class="gz-daha"><button type="button" id="bl-daha-btn">+ ${kalanSayi} haberi daha göster</button></div>` : ''}` : '';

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
    tumHaberAcik = true;
    gazeteCiz();
  });
}

function ekranCiz() {
  const alan = $('bl-yt-alan');
  if (!alan) return;
  const videolar = veri.videolar || [];

  if ($('bl-yt-say')) {
    $('bl-yt-say').textContent = `${videolar.length} GÜNCEL BAĞIMSIZ VİDEO`;
  }

  if (!videolar.length) {
    alan.innerHTML = '<p class="t-small muted">Son haftalarda yeni bağımsız YouTube FRP videosu düşmedi — yeni kanallar ve videolar eklendikçe burada görünür.</p>';
    return;
  }

  alan.innerHTML = `<div class="gz-yt-ray" id="bl-yt-ray" tabindex="0" aria-label="Haftalık Türkçe FRP videoları">${videolar.map((v) => `
    <a class="gz-yt-kart" href="${esc(v.url)}" target="_blank" rel="noopener">
      <div class="gz-yt-cerceve">
        <img src="${esc(v.kapak)}" alt="${esc(v.baslik)}" width="320" height="180" loading="lazy">
        <span class="gz-yt-etiket">▶ ${esc(goreliGun(v.tarih))}</span>
      </div>
      <div class="gz-kicker" style="margin-bottom:2px;">${esc(v.kanal)}</div>
      <h3>${esc(v.baslik)}</h3>
    </a>
  `).join('')}</div>`;
}

const kaydir = (yon) => {
  const ray = $('bl-yt-ray');
  if (!ray) return;
  ray.scrollBy({ left: yon * 340, behavior: 'smooth' });
};
$('bl-yt-sol')?.addEventListener('click', () => kaydir(-1));
$('bl-yt-sag')?.addEventListener('click', () => kaydir(1));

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
  for (const btn of $('bl-haber-filtre').querySelectorAll('button[data-kaynak]')) {
    btn.setAttribute('aria-pressed', String(btn === b));
  }
  gazeteCiz();
});

$('bl-ara')?.addEventListener('input', (e) => {
  arama = e.target.value || '';
  gazeteCiz();
});

fetch('../data/bulten.json?v=10', { cache: 'no-store' })
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (!d) throw new Error('okunamadı');
    veri = d;
    if ($('bl-tarih') && d.guncelleme) {
      $('bl-tarih').textContent = fmtTarih(d.guncelleme).toLocaleUpperCase('tr');
    }
    if ($('bl-guncelleme')) {
      $('bl-guncelleme').textContent = `${(d.haberler?.length || 0) + (d.etkinlikler?.length || 0)} HABER · ${d.videolar?.length || 0} HAFTALIK VİDEO`;
    }
    sekmeleriKur();
    gazeteCiz();
    ekranCiz();
  })
  .catch(() => {
    if ($('bl-gazete')) $('bl-gazete').innerHTML = '<p class="t-small muted">Haftalık baskı şu an yüklenemedi.</p>';
    if ($('bl-yt-alan')) $('bl-yt-alan').innerHTML = '';
  });
