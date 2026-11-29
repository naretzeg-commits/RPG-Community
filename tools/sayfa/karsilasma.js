import { CR_TP, hesapla, esc } from '../../assets/tools/karsilasma.js';
import { linkKodla, linkCoz } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const bestiyer = JSON.parse(document.getElementById('bestiyer-veri')?.textContent || '[]');

$('k-bestiyer').innerHTML = bestiyer.map((v) => `<option value="${esc(v.slug)}">${esc(v.ad)} (Zorluk ${esc(v.cr)})</option>`).join('');
$('k-cr').innerHTML = Object.keys(CR_TP).map((cr) => `<option value="${cr}" ${cr === '1' ? 'selected' : ''}>Zorluk ${cr} (${CR_TP[cr]} TP)</option>`).join('');

let dusmanlar = [];

function ekle(ad, cr, adet = 1, slug = '') {
  const mevcut = dusmanlar.find((d) => d.ad === ad && d.cr === cr);
  if (mevcut) mevcut.adet += adet;
  else dusmanlar.push({ id: Date.now() + Math.random(), ad, cr, adet, slug });
  ciz();
}

function ciz() {
  const r = hesapla({
    oyuncuSayisi: $('k-oyuncu').value,
    seviye: $('k-seviye').value,
    dusmanlar,
  });

  const oran = r.esikler.olumcul ? Math.min(100, Math.round((r.duzeltilmisTp / r.esikler.olumcul) * 100)) : 0;
  const renk = r.derece.includes('Ölümcül') ? '#e4002b'
    : r.derece.includes('Zor') ? '#f97316'
    : r.derece.includes('Orta') ? '#eab308'
    : '#22c55e';
  $('k-ozet').innerHTML = `
<p class="statblock__name">${esc(r.derece)}</p>
<p class="statblock__type">${r.oyuncuSayisi} oyuncu · Seviye ${r.seviye} · ${r.toplamAdet} düşman (çarpan ×${r.carpan})</p>
<div class="kr-bar" role="progressbar" aria-label="Karşılaşma zorluk göstergesi" aria-valuenow="${oran}" aria-valuemin="0" aria-valuemax="100"><div class="kr-bar__dolgu" style="width:${oran}%;background:${renk};"></div></div>
<dl class="statblock__core">
  <div><dt>Düzeltilmiş TP</dt><dd>${r.duzeltilmisTp.toLocaleString('tr-TR')}</dd></div>
  <div><dt>Ham TP</dt><dd>${r.hamTp.toLocaleString('tr-TR')}</dd></div>
  <div><dt>Kişi başı TP</dt><dd>${r.kisiBasiTp.toLocaleString('tr-TR')}</dd></div>
</dl>
<p class="t-small muted">Grup eşikleri — Kolay: ${r.esikler.kolay} · Orta: ${r.esikler.orta} · Zor: ${r.esikler.zor} · Ölümcül: ${r.esikler.olumcul} TP</p>`;

  $('k-liste').innerHTML = dusmanlar.length
    ? dusmanlar.map((d, i) => `<li>
        <span class="rows__name">${d.slug ? `<a href="../../bestiyer/${esc(d.slug)}/">${esc(d.ad)}</a>` : esc(d.ad)} × ${d.adet}</span>
        <p>Zorluk ${esc(d.cr)} · ${(CR_TP[d.cr] * d.adet).toLocaleString('tr-TR')} ham TP</p>
        <span class="rows__value"><button type="button" class="btn btn--secondary btn--sm" data-sil="${i}">Çıkar</button></span>
      </li>`).join('')
    : '<li><span class="rows__name muted">Henüz düşman eklenmedi.</span></li>';
}

$('k-b-ekle').addEventListener('click', () => {
  const v = bestiyer.find((x) => x.slug === $('k-bestiyer').value);
  if (v) ekle(v.ad, v.cr, Math.max(1, Number($('k-adet').value) || 1), v.slug);
});
$('k-oner').addEventListener('click', () => {
  if (!bestiyer.length) return;
  const o = $('k-oyuncu').value, s = $('k-seviye').value;
  const esikler = hesapla({ oyuncuSayisi: o, seviye: s, dusmanlar: [] }).esikler;
  const uygun = [];
  for (const v of bestiyer) {
    for (const adet of [1, 2, 3]) {
      const r = hesapla({ oyuncuSayisi: o, seviye: s, dusmanlar: [{ ad: v.ad, cr: v.cr, adet }] });
      if (r.duzeltilmisTp >= esikler.kolay && r.duzeltilmisTp <= esikler.zor) uygun.push({ v, adet });
    }
  }
  const secim = uygun.length
    ? uygun[Math.floor(Math.random() * uygun.length)]
    : { v: bestiyer[Math.floor(Math.random() * bestiyer.length)], adet: 1 };
  dusmanlar = [{ id: Date.now() + Math.random(), ad: secim.v.ad, cr: secim.v.cr, adet: secim.adet, slug: secim.v.slug }];
  ciz();
});
$('k-c-ekle').addEventListener('click', () => {
  const cr = $('k-cr').value;
  ekle(`Zorluk ${cr} varlık`, cr, Math.max(1, Number($('k-adet').value) || 1));
});
$('k-temizle').addEventListener('click', () => { dusmanlar = []; ciz(); });
$('k-paylas')?.addEventListener('click', async () => {
  const url = linkKodla({ o: $('k-oyuncu').value, s: $('k-seviye').value, d: dusmanlar.map((x) => ({ ad: x.ad, cr: x.cr, adet: x.adet, slug: x.slug || '' })) });
  try { await navigator.clipboard.writeText(url); $('k-durum').textContent = 'Karşılaşma bağlantısı panoya kopyalandı.'; }
  catch { $('k-durum').textContent = 'Pano izni yok.'; }
});
$('k-liste').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sil]');
  if (!b) return;
  dusmanlar.splice(Number(b.dataset.sil), 1);
  ciz();
});
$('karsilasma-form').addEventListener('input', ciz);
$('karsilasma-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });

// #veri= veya ?ekle=<slug> ile gelen karşılaşmayı yükle
const paylasilan = linkCoz();
if (paylasilan && Array.isArray(paylasilan.d)) {
  if (paylasilan.o) $('k-oyuncu').value = paylasilan.o;
  if (paylasilan.s) $('k-seviye').value = paylasilan.s;
  dusmanlar = paylasilan.d.map((x) => ({ id: Date.now() + Math.random(), ad: x.ad, cr: x.cr, adet: Number(x.adet) || 1, slug: x.slug || '' }));
  ciz();
} else {
  const ekleSlug = new URLSearchParams(location.search).get('ekle');
  const bulunan = ekleSlug && bestiyer.find((v) => v.slug === ekleSlug);
  if (bulunan) ekle(bulunan.ad, bulunan.cr, 1, bulunan.slug);
  else ciz();
}
