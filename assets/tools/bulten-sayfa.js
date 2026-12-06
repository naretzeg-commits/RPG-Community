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

function gazeteCiz() {
  const alan = $('bl-gazete');
  if (!alan) return;
  const q = arama.toLocaleLowerCase('tr').trim();

  const dernekNotlari = [
    ...(veri.etkinlikler || []).map((e) => ({
      ...e,
      kaynak: e.kurum || 'Topluluk',
      kaynakId: 'etkinlik',
      izinli: true,
    })),
    ...(veri.haberler || []).filter((h) => h.izinli),
  ];

  let haberhavuzu = (veri.haberler || []).filter((h) => !h.izinli);
  if (aktifKaynak === 'etkinlik') {
    haberhavuzu = [...dernekNotlari];
  } else if (aktifKaynak === 'fabisad') {
    haberhavuzu = [...dernekNotlari.filter((x) => /fabisad/i.test(x.kaynak || x.kaynakId || ''))];
  } else if (aktifKaynak !== 'tumu') {
    haberhavuzu = (veri.haberler || []).filter((h) => h.kaynakId === aktifKaynak);
  }

  if (q) {
    haberhavuzu = [...dernekNotlari, ...haberhavuzu].filter((x, i, arr) =>
      arr.findIndex((y) => y.url === x.url && y.baslik === x.baslik) === i &&
      `${x.baslik || ''} ${x.ozet || ''} ${x.kaynak || ''}`.toLocaleLowerCase('tr').includes(q)
    );
  }

  if (!haberhavuzu.length) {
    alan.innerHTML = '<p class="t-small muted">Bu seçime uyan güncel haber veya duyuru bulunamadı.</p>';
    return;
  }

  // Manşet: mümkünse görseli olan en güncel haber
  const mansetIdx = haberhavuzu.findIndex((h) => h.gorsel);
  const manset = mansetIdx >= 0 ? haberhavuzu[mansetIdx] : haberhavuzu[0];
  const kalan = haberhavuzu.filter((_, i) => i !== (mansetIdx >= 0 ? mansetIdx : 0));
  const altMansetler = kalan.slice(0, 2);
  const sutunHaberleri = kalan.slice(2, 11);

  const yanNotHtml = dernekNotlari.slice(0, 5).map((n) => `
    <a class="gz-not" href="${esc(n.url)}" target="_blank" rel="noopener">
      <div class="gz-kicker gz-kicker--onay">✓ ${esc(n.tur || n.kaynak)} <span>· ${esc(goreliGun(n.tarih))}</span></div>
      <h3>${esc(n.baslik)}</h3>
      ${n.ozet ? `<p>${esc(n.ozet)}</p>` : ''}
    </a>
  `).join('');

  const altMansetHtml = altMansetler.length ? `
    <div class="gz-altmanset">
      ${altMansetler.map((h) => `
        <a class="gz-yazi" href="${esc(h.url)}" target="_blank" rel="noopener">
          <div class="gz-kicker">${esc(h.kaynak)} <span>· ${esc(goreliGun(h.tarih))}</span></div>
          <h3>${esc(h.baslik)}</h3>
          ${h.ozet ? `<p>${esc(h.ozet)}</p>` : ''}
        </a>
      `).join('')}
    </div>` : '';

  const sutunHtml = sutunHaberleri.length ? `
    <div class="gz-sutunlar">
      ${sutunHaberleri.map((h) => `
        <a class="gz-yazi" href="${esc(h.url)}" target="_blank" rel="noopener">
          <div class="gz-kicker">${esc(h.kaynak)} <span>· ${esc(goreliGun(h.tarih))}</span></div>
          <h3>${esc(h.baslik)}</h3>
          ${h.ozet ? `<p>${esc(h.ozet)}</p>` : ''}
        </a>
      `).join('')}
    </div>` : '';

  alan.innerHTML = `
    <div class="gz-front">
      <div>
        <a class="gz-manset" href="${esc(manset.url)}" target="_blank" rel="noopener">
          <div class="gz-kicker">MANŞET · ${esc(manset.kaynak)} <span>· ${esc(goreliGun(manset.tarih))}</span></div>
          ${manset.gorsel ? `<img class="gz-manset__img" src="${esc(manset.gorsel)}" alt="${esc(manset.baslik)}" loading="eager">` : ''}
          <h2 class="gz-manset__h">${esc(manset.baslik)}</h2>
          ${manset.ozet ? `<p class="gz-manset__ozet">${esc(manset.ozet)}</p>` : ''}
          <span class="gz-oku">Haberi kaynağında oku ↗</span>
        </a>
        ${altMansetHtml}
      </div>
      <aside class="gz-yan" aria-label="Onaylı dernek ve kulüp duyuruları">
        <h2 class="gz-yan__baslik"><span>Dernek &amp; Kulüp Notları</span><span>Onaylı</span></h2>
        ${yanNotHtml || '<p class="t-small muted">Yeni duyuru eklendikçe burada yer alır.</p>'}
      </aside>
    </div>
    ${sutunHtml}
  `;
}

function ekranCiz() {
  const alan = $('bl-yt-alan');
  if (!alan) return;
  const videolar = veri.videolar || [];

  if ($('bl-yt-say')) {
    $('bl-yt-say').textContent = `SON 10 GÜNDE YAYINLANAN ${videolar.length} VİDEO`;
  }

  if (!videolar.length) {
    alan.innerHTML = '<p class="t-small muted">Bu hafta yeni YouTube FRP videosu düşmedi — yeni videolar yayınlandıkça otomatik eklenir.</p>';
    return;
  }

  const [ana, ...diger] = videolar;
  const listeHtml = diger.map((v) => `
    <a class="gz-yt-satir" href="${esc(v.url)}" target="_blank" rel="noopener">
      <img src="${esc(v.kapak)}" alt="${esc(v.baslik)}" width="126" height="71" loading="lazy">
      <div>
        <div class="gz-kicker" style="margin-bottom:2px;">${esc(v.kanal)} <span>· ${esc(goreliGun(v.tarih))}</span></div>
        <h3>${esc(v.baslik)}</h3>
      </div>
    </a>
  `).join('');

  alan.innerHTML = `
    <div class="gz-yt-split">
      <a class="gz-yt-ana" href="${esc(ana.url)}" target="_blank" rel="noopener">
        <div class="gz-yt-cerceve">
          <img src="${esc(ana.kapak)}" alt="${esc(ana.baslik)}" width="640" height="360" loading="lazy">
          <span class="gz-yt-etiket">▶ Haftanın Videosu · ${esc(goreliGun(ana.tarih))}</span>
        </div>
        <div class="gz-kicker" style="margin-bottom:4px;">${esc(ana.kanal)}</div>
        <h3>${esc(ana.baslik)}</h3>
      </a>
      <div class="gz-yt-liste">
        ${listeHtml}
      </div>
    </div>
  `;
}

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

fetch('../data/bulten.json?v=2', { cache: 'no-store' })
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
    gazeteCiz();
    ekranCiz();
  })
  .catch(() => {
    if ($('bl-gazete')) $('bl-gazete').innerHTML = '<p class="t-small muted">Haftalık baskı şu an yüklenemedi.</p>';
    if ($('bl-yt-alan')) $('bl-yt-alan').innerHTML = '';
  });
