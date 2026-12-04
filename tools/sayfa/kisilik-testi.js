import {
  ALIGNMENTLAR, ALIGNMENT_IZGARA, SORULAR,
  sonucHesapla, kodCoz, uyumHesapla, paylasimMetni, aiPromptUret,
} from '../../assets/tools/kisilik-testi.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const DEPO = 'rpgc-kisilik-testi-v1';

const urlParam = new URLSearchParams(location.search);
const arkadas = kodCoz(urlParam.get('k'));
if (arkadas) {
  const b = $('kt-arkadas-banner');
  b.hidden = false;
  b.innerHTML = `<b>Karşılaştırma modu:</b> Arkadaşın bu testte <b>${esc(arkadas.alignment.ad)} — ${esc(arkadas.sinif.ad)} (${esc(arkadas.altSinif.ad)})</b> çıktı. Kendi testini bitirdiğinde ikinizin parti uyumunu göreceksin.`;
}

let adim = 0;
let cevaplar = [];
let sonuc = null;

try {
  const kayit = JSON.parse(localStorage.getItem(DEPO) || 'null');
  if (!arkadas && kayit && Array.isArray(kayit.cevaplar) && kayit.cevaplar.length === SORULAR.length) {
    cevaplar = kayit.cevaplar;
    sonuc = sonucHesapla(cevaplar);
  }
} catch {}

function durum(m) { const el = $('kt-durum'); if (el) el.textContent = m; }

function kopyala(metin, mesaj) {
  navigator.clipboard.writeText(metin)
    .then(() => durum(mesaj))
    .catch(() => durum('Pano izni yok; metni elle kopyalayabilirsin.'));
}

function cizSoru() {
  const q = SORULAR[adim];
  const yuzde = Math.round(((adim + 1) / SORULAR.length) * 100);
  const mevcut = cevaplar[adim];
  $('kt-alan').innerHTML = `
    <div class="kt-soru-ust">
      <span>Soru ${adim + 1} / ${SORULAR.length}</span>
      <span>${yuzde}%</span>
    </div>
    <div class="kt-ilerleme" aria-hidden="true"><div class="kt-ilerleme__dolgu" style="width:${yuzde}%"></div></div>
    <h2 class="kt-soru-h">${esc(q.baslik)}</h2>
    <div class="kt-secenekler">
      ${q.secenekler.map((sec, i) => `<button type="button" class="kt-sec${mevcut === i ? ' is-secili' : ''}" data-sec="${i}"><span class="kt-sec__no">${i + 1}</span><span>${esc(sec.metin)}</span></button>`).join('')}
    </div>
    <div class="btn-row" style="margin-top:18px;justify-content:space-between;">
      ${adim > 0 ? '<button type="button" class="btn btn--secondary" id="kt-geri">← Önceki soru</button>' : '<span></span>'}
      <span class="t-small muted">Klavyeden 1–4 tuşlarıyla da seçebilirsin.</span>
    </div>`;
}

function cizSonuc() {
  const s = sonuc;
  const paylasUrl = `${location.origin}${location.pathname}?k=${encodeURIComponent(s.kod)}`;
  const uyum = arkadas ? uyumHesapla(s, arkadas) : null;

  $('kt-alan').innerHTML = `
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
      <button type="button" class="btn btn--primary" id="kt-arkadas-link">Arkadaşınla Karşılaştır (Link Kopyala)</button>
      <button type="button" class="btn btn--secondary" id="kt-paylas">Sonucu Kopyala (IG / Discord)</button>
      <button type="button" class="btn btn--secondary" id="kt-ai-prompt">AI Analiz Promptu Kopyala</button>
      <a class="btn btn--secondary" href="../karakter/?sinif=${esc(s.sinif.karakterId)}">Bu Sınıfla Karakter Yap</a>
      <button type="button" class="btn btn--secondary" id="kt-tekrar">Testi Tekrarla</button>
    </div>`;

  $('kt-arkadas-link').addEventListener('click', () => kopyala(paylasUrl, 'Karşılaştırma linki kopyalandı! Arkadaşına gönder, testi çözünce uyumunuzu görsün.'));
  $('kt-paylas').addEventListener('click', () => kopyala(paylasimMetni(s, paylasUrl), 'Sonuç metni panoya kopyalandı (Discord / Instagram / WhatsApp için hazır).'));
  $('kt-ai-prompt').addEventListener('click', () => kopyala(aiPromptUret(s), 'AI derin analiz promptu kopyalandı — ChatGPT, Claude veya Gemini\'ye yapıştırabilirsin.'));
  $('kt-tekrar').addEventListener('click', () => {
    sonuc = null;
    cevaplar = [];
    adim = 0;
    try { localStorage.removeItem(DEPO); } catch {}
    durum('');
    cizSoru();
  });
}

function secimYap(idx) {
  cevaplar[adim] = idx;
  if (adim + 1 < SORULAR.length) {
    adim++;
    cizSoru();
  } else {
    sonuc = sonucHesapla(cevaplar);
    try { localStorage.setItem(DEPO, JSON.stringify({ cevaplar, kod: sonuc.kod })); } catch {}
    cizSonuc();
  }
}

$('kt-alan').addEventListener('click', (e) => {
  const sec = e.target.closest('button[data-sec]');
  if (sec) { secimYap(Number(sec.dataset.sec)); return; }
  if (e.target.closest('#kt-geri') && adim > 0) { adim--; cizSoru(); }
});

document.addEventListener('keydown', (e) => {
  if (sonuc || e.target.closest('input, textarea, select')) return;
  const n = Number(e.key);
  if (n >= 1 && n <= 4) secimYap(n - 1);
});

if (sonuc) cizSonuc();
else cizSoru();
