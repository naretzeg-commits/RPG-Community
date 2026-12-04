import {
  ALIGNMENTLAR, ALIGNMENT_IZGARA, SORULAR,
  sonucHesapla, kodCoz, uyumHesapla,
} from '../../assets/tools/kisilik-testi.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const DEPO = 'rpgc-kisilik-testi-v1';

const urlParam = new URLSearchParams(location.search);
const arkadas = kodCoz(urlParam.get('k'));
if (arkadas) {
  const b = $('kt-arkadas-banner');
  b.hidden = false;
  b.innerHTML = `<b>Karşılaştırma modu:</b> Arkadaşın bu yolculukta <b>${esc(arkadas.alignment.ad)} — ${esc(arkadas.sinif.ad)} (${esc(arkadas.altSinif.ad)})</b> çıktı. Kendi seçimlerini bitirince ikinizin parti uyumunu göreceksin.`;
}

let adim = 0;
let cevaplar = [];
let sonuc = null;
let bekleyenTepki = null;

try {
  const kayit = JSON.parse(localStorage.getItem(DEPO) || 'null');
  if (!arkadas && kayit && Array.isArray(kayit.cevaplar) && kayit.cevaplar.length === SORULAR.length) {
    cevaplar = kayit.cevaplar;
    sonuc = sonucHesapla(cevaplar);
  }
} catch {}

function durum(m) { const el = $('kt-durum'); if (el) el.textContent = m; }

function canliPusula() {
  let d = 0;
  let e = 0;
  for (let i = 0; i < cevaplar.length; i++) {
    const sec = SORULAR[i]?.secenekler?.[cevaplar[i]];
    if (!sec) continue;
    d += sec.duzen || 0;
    e += sec.etik || 0;
  }
  const dYuzde = Math.max(8, Math.min(92, 50 + d * 4));
  const eYuzde = Math.max(8, Math.min(92, 50 + e * 4.5));
  return { dYuzde, eYuzde };
}

function cizSoru() {
  const q = SORULAR[adim];
  const yuzde = Math.round(((adim + (bekleyenTepki ? 1 : 0)) / SORULAR.length) * 100);
  const mevcut = cevaplar[adim];
  const { dYuzde, eYuzde } = canliPusula();
  const secildi = bekleyenTepki !== null;

  $('kt-alan').innerHTML = `
    <div class="kt-sahne-kapak">
      <img src="${esc(q.gorsel)}" alt="${esc(q.sahne)}" width="800" height="220">
      <div class="kt-sahne-etiket">
        <span class="kt-hap kt-hap--ana">${esc(q.sahne)}</span>
        <span class="kt-hap">${adim + 1} / ${SORULAR.length}</span>
        ${q.sanatci ? `<a class="kt-hap" href="${esc(q.sanatciUrl || '#')}" target="_blank" rel="noopener" style="text-decoration:none;background:rgba(0,0,0,.55);color:#f1efec;">Art: ${esc(q.sanatci)}</a>` : ''}
      </div>
    </div>
    <div class="kt-ilerleme" aria-hidden="true"><div class="kt-ilerleme__dolgu" style="width:${yuzde}%"></div></div>
    <div class="kt-ic">
      <div class="kt-pusula" aria-label="Canlı karakter pusulası">
        <div>
          <div class="kt-eksen__ust"><span>Kaos / Özgürlük</span><span>Düzen / İlke</span></div>
          <div class="kt-eksen__ray"><span class="kt-eksen__nokta" style="left:${dYuzde}%"></span></div>
        </div>
        <div>
          <div class="kt-eksen__ust"><span>Kötü (Bencil / Güç)</span><span>İyi (Fedakâr)</span></div>
          <div class="kt-eksen__ray"><span class="kt-eksen__nokta" style="left:${eYuzde}%"></span></div>
        </div>
      </div>

      <h2 class="kt-soru-h">${esc(q.baslik)}</h2>
      <div class="kt-secenekler">
        ${q.secenekler.map((sec, i) => `<button type="button" class="kt-sec${mevcut === i ? ' is-secili' : secildi ? ' is-soluk' : ''}" data-sec="${i}"><span class="kt-sec__no">${i + 1}</span><span>${esc(sec.metin)}</span></button>`).join('')}
      </div>

      ${secildi ? `<div class="kt-tepki">
        <p>${esc(bekleyenTepki)}</p>
        <button type="button" class="btn btn--primary" id="kt-devam">${adim + 1 < SORULAR.length ? 'Sonraki Sahne →' : 'Sonucu Gör →'}</button>
      </div>` : ''}

      <div class="btn-row" style="margin-top:16px;justify-content:space-between;">
        ${adim > 0 ? '<button type="button" class="btn btn--secondary" id="kt-geri">← Önceki sahne</button>' : '<span></span>'}
        <span class="t-small muted">${secildi ? 'Devam için Enter' : '1–4 tuşlarıyla da seçebilirsin'}</span>
      </div>
    </div>`;
}

function cizSonuc() {
  const s = sonuc;
  const paylasUrl = `${location.origin}${location.pathname}?k=${encodeURIComponent(s.kod)}`;
  const uyum = arkadas ? uyumHesapla(s, arkadas) : null;

  $('kt-alan').innerHTML = `<div class="kt-ic">
    <div class="kt-sonuc-ust">
      <img src="../../img/pd/${esc(s.sinif.gorsel)}" alt="${esc(s.sinif.ad)} illüstrasyonu" width="160" height="160">
      <div>
        <div class="kt-rozetler">
          <span class="kt-hap kt-hap--ana">${esc(s.alignment.ad)} (${esc(s.alignment.en)})</span>
          <span class="kt-hap">${esc(s.altSinif.ad)}</span>
          <span class="kt-hap">İkinci yatkınlık: ${esc(s.ikinciSinif.ad)}</span>
        </div>
        <h2 style="margin:0 0 6px;font-size:1.75rem;">${esc(s.sinif.ad)} — ${esc(s.altSinif.ad)}</h2>
        <p style="margin:0 0 8px;line-height:1.5;">${esc(s.sinif.ozet)}</p>
        <p class="t-small muted" style="margin:0;"><b>${esc(s.altSinif.ad)}:</b> ${esc(s.altSinif.ozet)}</p>
      </div>
    </div>

    <div class="kt-iki-sutun">
      <div class="kt-kutu">
        <h3>Güçlü Yanların</h3>
        <ul>${s.sinif.guclu.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
      <div class="kt-kutu">
        <h3>Kör Noktaların</h3>
        <ul>${s.sinif.kor.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
    </div>

    <div class="kt-iki-sutun">
      <div class="kt-kutu">
        <h3>Alignment: ${esc(s.alignment.ad)}</h3>
        <p style="margin:0;font-size:.92rem;line-height:1.5;">${esc(s.alignment.ozet)}</p>
        <div class="kt-izgara" aria-label="9'lu Alignment tablosu">
          ${ALIGNMENT_IZGARA.flat().map((kod) => `<div class="kt-hucre${kod === s.alignment.kod ? ' aktif' : ''}">${esc(ALIGNMENTLAR[kod].ad)}</div>`).join('')}
        </div>
      </div>
      <div class="kt-kutu">
        <h3>Masadaki ve Gruptaki Rolün</h3>
        <p style="margin:0 0 10px;font-size:.94rem;line-height:1.5;">${esc(s.sinif.masaRol)}</p>
        <p class="t-small muted" style="margin:0;"><b>İkinci yatkınlık (${esc(s.ikinciSinif.ad)}):</b> Stres altında veya farklı bir ekipte ${esc(s.ikinciSinif.ad)} reflekslerin de devreye girer.</p>
      </div>
    </div>

    ${uyum ? `<div class="kt-uyum">
      <div class="kt-rozetler"><span class="kt-hap kt-hap--ana">${esc(uyum.etiket)}</span><span class="kt-hap">Sen: ${esc(s.sinif.ad)} · ${esc(s.alignment.ad)}</span><span class="kt-hap">Arkadaşın: ${esc(arkadas.sinif.ad)} · ${esc(arkadas.alignment.ad)}</span></div>
      <h3>Arkadaşınla Parti Uyumunuz</h3>
      <p><b>Neden iyi anlaşırsınız:</b> ${esc(uyum.anlasma)}</p>
      <p><b>Birbirinizi tamamladığınız nokta:</b> ${esc(uyum.tamamlama)}</p>
      <p><b>Dikkat etmeniz gereken sürtüşme:</b> ${esc(uyum.surtusme)}</p>
    </div>` : ''}

    <div class="btn-row" style="margin-top:20px;">
      <button type="button" class="btn btn--primary" id="kt-arkadas-link">Arkadaşınla Karşılaştır</button>
      <a class="btn btn--secondary" href="../karakter/?sinif=${esc(s.sinif.karakterId)}">Bu Sınıfla Karakter Yap</a>
      <button type="button" class="btn btn--secondary" id="kt-tekrar">Tekrar Oyna</button>
    </div>
  </div>`;

  $('kt-arkadas-link').addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `D&D Sınıfım: ${s.alignment.ad} ${s.sinif.ad}`, text: `Ben ${s.alignment.ad} — ${s.sinif.ad} (${s.altSinif.ad}) çıktım! Senin sınıfın ne?`, url: paylasUrl });
        return;
      } catch {}
    }
    navigator.clipboard.writeText(paylasUrl)
      .then(() => durum('Karşılaştırma bağlantısı hazır — arkadaşına gönderebilirsin.'))
      .catch(() => durum(paylasUrl));
  });
  $('kt-tekrar').addEventListener('click', () => {
    sonuc = null;
    cevaplar = [];
    adim = 0;
    bekleyenTepki = null;
    try { localStorage.removeItem(DEPO); } catch {}
    durum('');
    cizSoru();
  });
}

function ilerle() {
  bekleyenTepki = null;
  if (adim + 1 < SORULAR.length) {
    adim++;
    cizSoru();
  } else {
    sonuc = sonucHesapla(cevaplar);
    try { localStorage.setItem(DEPO, JSON.stringify({ cevaplar, kod: sonuc.kod })); } catch {}
    cizSonuc();
  }
}

function secimYap(idx) {
  const sec = SORULAR[adim]?.secenekler?.[idx];
  if (!sec) return;
  cevaplar[adim] = idx;
  bekleyenTepki = sec.tepki || 'Seçimin kaydedildi.';
  cizSoru();
}

$('kt-alan').addEventListener('click', (e) => {
  const sec = e.target.closest('button[data-sec]');
  if (sec) { secimYap(Number(sec.dataset.sec)); return; }
  if (e.target.closest('#kt-devam')) { ilerle(); return; }
  if (e.target.closest('#kt-geri') && adim > 0) {
    adim--;
    bekleyenTepki = null;
    cizSoru();
  }
});

document.addEventListener('keydown', (e) => {
  if (sonuc || e.target.closest('input, textarea, select')) return;
  if (bekleyenTepki && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ilerle(); return; }
  const n = Number(e.key);
  if (n >= 1 && n <= 4) secimYap(n - 1);
});

if (sonuc) cizSonuc();
else cizSoru();
