const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmtTarih = (iso) => {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));
  } catch {
    return '';
  }
};

let veri = { etkinlikler: [], haberler: [], videolar: [] };
let aktifKaynak = 'tumu';
let aktifKanal = 'tumu';
let arama = '';

function haberleriCiz() {
  const liste = $('bl-haber-liste');
  if (!liste) return;
  const q = arama.toLocaleLowerCase('tr').trim();

  const etkinlikKartlar = (veri.etkinlikler || []).map((e) => ({
    ...e,
    _tip: 'etkinlik',
    kaynak: e.kurum || 'Topluluk',
    kaynakId: 'etkinlik',
    izinli: true,
  }));

  let birlesik = [];
  if (aktifKaynak === 'tumu') {
    birlesik = [...etkinlikKartlar, ...(veri.haberler || [])];
  } else if (aktifKaynak === 'etkinlik') {
    birlesik = [...etkinlikKartlar, ...(veri.haberler || []).filter((h) => h.izinli)];
  } else {
    birlesik = (veri.haberler || []).filter((h) => h.kaynakId === aktifKaynak);
  }

  if (q) {
    birlesik = birlesik.filter((x) =>
      `${x.baslik || ''} ${x.ozet || ''} ${x.kaynak || ''} ${x.sehir || ''}`.toLocaleLowerCase('tr').includes(q)
    );
  }

  if ($('bl-haber-say')) $('bl-haber-say').textContent = `(${birlesik.length})`;
  if (!birlesik.length) {
    liste.innerHTML = '<p class="t-small muted">Bu filtreye uyan duyuru veya haber bulunamadı.</p>';
    return;
  }

  liste.innerHTML = birlesik.map((x) => {
    const etkinlikMi = x._tip === 'etkinlik' || x.izinli;
    const rozetSinif = etkinlikMi ? 'bl-rozet bl-rozet--onay' : 'bl-rozet';
    const rozetMetin = x._tip === 'etkinlik'
      ? `✓ ${x.tur || 'Onaylı Duyuru'}`
      : (x.izinli ? `✓ ${x.kaynak}` : x.kaynak);
    return `<a class="bl-kart${x._tip === 'etkinlik' ? ' bl-kart--etkinlik' : ''}" href="${esc(x.url)}" target="_blank" rel="noopener">
      <div class="bl-ust">
        <span class="${rozetSinif}">${esc(rozetMetin)}</span>
        <span class="muted">${esc(fmtTarih(x.tarih))}${x.sehir ? ' · ' + esc(x.sehir) : ''}</span>
      </div>
      <h3>${esc(x.baslik)}</h3>
      ${x.ozet ? `<p>${esc(x.ozet)}</p>` : ''}
      <span class="bl-alt">Kaynağa git ↗</span>
    </a>`;
  }).join('');
}

function videolariCiz() {
  const liste = $('bl-yt-liste');
  if (!liste) return;
  const secili = aktifKanal === 'tumu'
    ? (veri.videolar || [])
    : (veri.videolar || []).filter((v) => v.kanalId === aktifKanal);

  if ($('bl-yt-say')) $('bl-yt-say').textContent = `(${secili.length})`;
  if (!secili.length) {
    liste.innerHTML = '<p class="t-small muted">Video bulunamadı.</p>';
    return;
  }

  liste.innerHTML = secili.map((v) => `<a class="yt-kart" href="${esc(v.url)}" target="_blank" rel="noopener">
    <div class="yt-kapak">
      <img src="${esc(v.kapak)}" alt="${esc(v.baslik)}" width="480" height="270" loading="lazy">
      <span class="yt-oynat">▶ YouTube</span>
    </div>
    <div class="yt-govde">
      <div class="yt-meta"><b>${esc(v.kanal)}</b><span>${esc(fmtTarih(v.tarih))}</span></div>
      <h3>${esc(v.baslik)}</h3>
    </div>
  </a>`).join('');
}

function ytFiltreKur() {
  const kutu = $('bl-yt-filtre');
  if (!kutu) return;
  const kanallar = new Map();
  for (const v of veri.videolar || []) {
    if (v.kanalId && !kanallar.has(v.kanalId)) kanallar.set(v.kanalId, v.kanal);
  }
  const butonlar = ['<button type="button" class="btn btn--primary" data-kanal="tumu" aria-pressed="true">Tüm Kanallar</button>'];
  for (const [id, ad] of kanallar) {
    butonlar.push(`<button type="button" class="btn btn--secondary" data-kanal="${esc(id)}" aria-pressed="false">${esc(ad)}</button>`);
  }
  kutu.innerHTML = butonlar.join('');
}

$('bl-haber-filtre')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-kaynak]');
  if (!b) return;
  aktifKaynak = b.dataset.kaynak;
  for (const btn of $('bl-haber-filtre').querySelectorAll('button[data-kaynak]')) {
    const sec = btn === b;
    btn.className = `btn ${sec ? 'btn--primary' : 'btn--secondary'}`;
    btn.setAttribute('aria-pressed', String(sec));
  }
  haberleriCiz();
});

$('bl-ara')?.addEventListener('input', (e) => {
  arama = e.target.value || '';
  haberleriCiz();
});

$('bl-yt-filtre')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-kanal]');
  if (!b) return;
  aktifKanal = b.dataset.kanal;
  for (const btn of $('bl-yt-filtre').querySelectorAll('button[data-kanal]')) {
    const sec = btn === b;
    btn.className = `btn ${sec ? 'btn--primary' : 'btn--secondary'}`;
    btn.setAttribute('aria-pressed', String(sec));
  }
  videolariCiz();
});

fetch('../data/bulten.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (!d) throw new Error('okunamadı');
    veri = d;
    if ($('bl-guncelleme') && d.guncelleme) {
      $('bl-guncelleme').textContent = `Son otomatik güncelleme: ${fmtTarih(d.guncelleme)} · ${(d.haberler?.length || 0) + (d.etkinlikler?.length || 0)} haber/duyuru · ${d.videolar?.length || 0} YouTube videosu`;
    }
    ytFiltreKur();
    haberleriCiz();
    videolariCiz();
  })
  .catch(() => {
    if ($('bl-haber-liste')) $('bl-haber-liste').innerHTML = '<p class="t-small muted">Bülten verisi şu an yüklenemedi.</p>';
    if ($('bl-yt-liste')) $('bl-yt-liste').innerHTML = '';
  });
