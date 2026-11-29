import { SENARYO_SISTEMLER, SENARYOLAR, ACIK_KAYNAK_SENARYOLAR, senaryoSuz, senaryoMarkdown, senaryoHtml } from '../../assets/tools/senaryolar.js';
import { mdIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';
import { ekle, sil, varMi } from '../../assets/tools/canta.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

$('sn-sistem').innerHTML = SENARYO_SISTEMLER.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join('');

const urlSec = new URLSearchParams(location.search).get('sec');
let secili = SENARYOLAR.find((x) => x.id === urlSec) || SENARYOLAR[0];

function cantaDurum() {
  const icinde = varMi('Senaryo', secili.id);
  $('sn-canta').textContent = icinde ? 'Çantada ✓' : 'Çantaya ekle';
  $('sn-canta').classList.toggle('btn--primary', icinde);
  $('sn-canta').classList.toggle('btn--secondary', !icinde);
}

function cizDetay() {
  $('sn-cikti').innerHTML = senaryoHtml(secili);
  cantaDurum();
}

function cizListe() {
  const sonuc = senaryoSuz(SENARYOLAR, {
    sistem: $('sn-sistem').value,
    ara: $('sn-ara').value,
  });
  $('sn-sayac').textContent = `${sonuc.length} senaryo gösteriliyor.`;
  if (sonuc.length && !sonuc.some((x) => x.id === secili.id)) {
    secili = sonuc[0];
    cizDetay();
  }
  $('sn-liste').innerHTML = sonuc.length
    ? sonuc.map((s) => `<li>
      <span class="rows__name"><button type="button" class="btn ${s.id === secili.id ? 'btn--primary' : 'btn--secondary'}" data-sn="${esc(s.id)}">${esc(s.ad)}</button></span>
      <p>${esc(s.sistem)} · ${esc(s.seviye)} · ${esc(s.sure)} · ${esc(s.tur)}</p>
      <span class="rows__value">${esc(s.oyuncu)}</span>
    </li>`).join('')
    : '<li><span class="rows__name">Eşleşme yok</span><p>Aramayı veya sistem filtresini temizleyip tekrar dene.</p><span class="rows__value">0</span></li>';
}

$('sn-liste').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-sn]');
  if (!btn) return;
  const bulunan = SENARYOLAR.find((x) => x.id === btn.dataset.sn);
  if (!bulunan) return;
  secili = bulunan;
  cizDetay();
  cizListe();
  $('sn-durum').textContent = `${secili.ad} açıldı.`;
});

$('senaryo-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); cizListe(); });
$('sn-sistem').addEventListener('change', cizListe);
$('sn-ara').addEventListener('input', cizListe);

$('sn-yazdir').addEventListener('click', () => window.print());
$('sn-oturum').addEventListener('click', () => {
  oturumaAktar({
    kaynak: secili.ad,
    baslik: secili.ad,
    kanca: secili.sahneler[0]?.metin || secili.ozet,
    notlar: senaryoMarkdown(secili),
  });
  $('sn-durum').innerHTML = `${esc(secili.ad)} oturum kâğıdına aktarıldı. <a class="link" href="../oturum/">Oturum kâğıdını aç</a>`;
});
$('sn-md').addEventListener('click', () => {
  mdIndir(`${secili.id}.md`, senaryoMarkdown(secili));
  $('sn-durum').textContent = `${secili.id}.md indirildi.`;
});
$('sn-kopyala').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(senaryoMarkdown(secili));
    $('sn-durum').textContent = 'Senaryo Markdown olarak kopyalandı.';
  } catch {
    $('sn-durum').textContent = 'Kopyalama başarısız; .md indir düğmesini kullanabilirsin.';
  }
});

$('ak-liste').innerHTML = ACIK_KAYNAK_SENARYOLAR.map((a) => `<li>
  <span class="rows__name"><a href="${esc(a.url)}" rel="noopener">${esc(a.ad)}</a></span>
  <p>${esc(a.ozet)}<br><span class="muted">${esc(a.yazar)} · ${esc(a.sistem)}</span></p>
  <span class="rows__value">${esc(a.lisans)}</span>
</li>`).join('');

cizDetay();
cizListe();

$('sn-canta').addEventListener('click', () => {
  if (varMi('Senaryo', secili.id)) sil('Senaryo', secili.id);
  else ekle({ tur: 'Senaryo', id: secili.id, ad: secili.ad, url: 'araclar/senaryolar/?sec=' + secili.id, yer: secili.sistem + ', ' + secili.seviye, satirlar: secili.sahneler.slice(0, 8).map((x) => x.ad + ' (' + x.yer + ')'), ozet: secili.ipucu });
  dispatchEvent(new Event('storage'));
  cantaDurum();
});
