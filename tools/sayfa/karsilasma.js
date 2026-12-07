import { CR_TP, ORTAMLAR, hesapla, karsilasmaSvg, karsilasmaMetin, esc } from '../../assets/tools/karsilasma.js';
import { linkKodla, linkCoz } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const bestiyer = JSON.parse(document.getElementById('bestiyer-veri')?.textContent || '[]');

$('k-bestiyer').innerHTML = bestiyer.map((v) => `<option value="${esc(v.slug)}">${esc(v.ad)} (Zorluk ${esc(v.cr)})</option>`).join('');
$('k-cr').innerHTML = Object.keys(CR_TP).map((cr) => `<option value="${cr}" ${cr === '1' ? 'selected' : ''}>Zorluk ${cr} (${CR_TP[cr]} TP)</option>`).join('');
if ($('k-ortam')) {
  $('k-ortam').innerHTML = Object.values(ORTAMLAR).map((o) => `<option value="${esc(o.id)}">${esc(o.ad)} — ${esc(o.etiket)}</option>`).join('');
}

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
    ortam: $('k-ortam')?.value || 'acik',
    dusmanlar,
  });

  const renk = r.etkinDerece === 'Ölümcül' ? '#e4002b'
    : r.etkinDerece === 'Zor' ? '#f97316'
    : r.etkinDerece === 'Orta' ? '#eab308'
    : '#22c55e';

  const sfHtml = dusmanlar.length
    ? `<p class="t-small" style="margin:8px 0 0;padding:8px 10px;border-radius:8px;border:1px solid ${r.sfUyari ? 'rgba(228,0,43,.45)' : 'rgba(34,197,94,.38)'};background:${r.sfUyari ? 'rgba(228,0,43,.09)' : 'rgba(34,197,94,.08)'};"><b>Tembel GM (Sly Flourish) Ölümcül Sınırı:</b> Toplam ZD <b>${r.toplamCr}</b> / Eşik <b>${r.sfEsik}</b> → ${r.sfUyari ? '<b style="color:#f87171;">Ölümcül olabilir!</b> (Tek yaratık veya toplam ZD eşiği aştı)' : '<b style="color:#4ade80;">Dengeli aralıkta</b>'}</p>`
    : '';

  const notlarHtml = r.taktikNotlar.length
    ? `<div class="kr-notlar"><h3>Ortam &amp; Taktik Değerlendirme</h3><p class="t-small" style="margin:0 0 6px;"><b>${esc(r.ortam.ad)}:</b> ${esc(r.ortam.etki)}</p><p class="t-small" style="margin:0 0 6px;"><b>Aksiyon Ekonomisi (${esc(r.aksiyonEkonomisi.durum)}):</b> ${esc(r.aksiyonEkonomisi.not)}</p><ul>${r.taktikNotlar.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`
    : `<div class="kr-notlar"><h3>Ortam Etkisi — ${esc(r.ortam.ad)}</h3><p class="t-small" style="margin:0;">${esc(r.ortam.etki)} Düşman eklediğinde aksiyon ekonomisi ve taktik öneriler otomatik hesaplanır.</p></div>`;

  $('k-ozet').innerHTML = `
<p class="statblock__name">${esc(r.etkinDerece)}</p>
<p class="statblock__type">${r.oyuncuSayisi} oyuncu · Seviye ${r.seviye} · ${r.toplamAdet} düşman (çarpan ×${r.grupCarpan}${r.ortam.carpan !== 1 ? ` · ortam ×${r.ortam.carpan}` : ''})</p>
<div class="kr-rozetler">
  <span class="kr-rozet" style="color:${renk};">Zorluk: ${esc(r.etkinDerece)}</span>
  <span class="kr-rozet">Aksiyon: ${esc(r.aksiyonEkonomisi.durum)} (×${r.aksiyonEkonomisi.oran})</span>
  <span class="kr-rozet">Ortam: ${esc(r.ortam.etiket)}</span>
  <span class="kr-rozet">Günlük Bütçe: %${r.gunlukYuzde}</span>
</div>
${karsilasmaSvg(r)}
<dl class="statblock__core">
  <div><dt>Etkin TP</dt><dd>${r.ortamliTp.toLocaleString('tr-TR')}</dd></div>
  <div><dt>Ham TP</dt><dd>${r.hamTp.toLocaleString('tr-TR')}</dd></div>
  <div><dt>Kişi başı TP</dt><dd>${r.kisiBasiTp.toLocaleString('tr-TR')}</dd></div>
</dl>
<p class="t-small muted">Grup eşikleri — Kolay: ${r.esikler.kolay.toLocaleString('tr-TR')} · Orta: ${r.esikler.orta.toLocaleString('tr-TR')} · Zor: ${r.esikler.zor.toLocaleString('tr-TR')} · Ölümcül: ${r.esikler.olumcul.toLocaleString('tr-TR')} TP</p>${sfHtml}${notlarHtml}`;

  $('k-liste').innerHTML = dusmanlar.length
    ? dusmanlar.map((d, i) => `<li>
        <span class="rows__name">${d.slug ? `<a href="../../bestiyer/${esc(d.slug)}/">${esc(d.ad)}</a>` : esc(d.ad)} × ${d.adet}</span>
        <p>Zorluk ${esc(d.cr)} · ${(CR_TP[d.cr] * d.adet).toLocaleString('tr-TR')} ham TP</p>
        <span class="rows__value" style="display:inline-flex;gap:6px;align-items:center;"><button type="button" class="btn btn--secondary btn--sm" data-deg="${i}:-1" aria-label="-1 ${esc(d.ad)}">-1</button><button type="button" class="btn btn--secondary btn--sm" data-deg="${i}:1" aria-label="+1 ${esc(d.ad)}">+1</button><button type="button" class="btn btn--secondary btn--sm" data-sil="${i}">Çıkar</button></span>
      </li>`).join('')
    : '<li><span class="rows__name muted">Henüz düşman eklenmedi.</span></li>';
}

$('k-b-ekle').addEventListener('click', () => {
  const v = bestiyer.find((x) => x.slug === $('k-bestiyer').value);
  if (v) ekle(v.ad, v.cr, Math.max(1, Number($('k-adet').value) || 1), v.slug);
});
$('k-oner').addEventListener('click', () => {
  if (!bestiyer.length) return;
  const o = $('k-oyuncu').value, s = $('k-seviye').value, ortam = $('k-ortam')?.value || 'acik';
  const esikler = hesapla({ oyuncuSayisi: o, seviye: s, ortam, dusmanlar: [] }).esikler;
  const hedef = $('k-hedef-zor')?.value || 'orta';
  const aralik = hedef === 'kolay' ? [esikler.kolay * 0.7, esikler.orta]
    : hedef === 'zor' ? [esikler.zor, esikler.olumcul]
    : hedef === 'olumcul' ? [esikler.olumcul, esikler.olumcul * 1.6]
    : [esikler.orta, esikler.zor];
  const uygun = [];
  for (const v of bestiyer) {
    for (const adet of [1, 2, 3]) {
      const r = hesapla({ oyuncuSayisi: o, seviye: s, ortam, dusmanlar: [{ ad: v.ad, cr: v.cr, adet }] });
      if (r.ortamliTp >= aralik[0] && r.ortamliTp <= aralik[1] && r.aksiyonEkonomisi.oran <= 1.8) {
        uygun.push([{ ad: v.ad, cr: v.cr, adet, slug: v.slug }]);
      }
    }
  }
  const havuz = [...bestiyer].sort(() => Math.random() - 0.5).slice(0, 40);
  for (let i = 0; i < havuz.length; i++) {
    for (let j = i + 1; j < Math.min(i + 8, havuz.length); j++) {
      const a = havuz[i], b = havuz[j];
      if ((CR_TP[a.cr] || 0) <= (CR_TP[b.cr] || 0)) continue;
      for (const yard of [2, 3]) {
        const grup = [{ ad: a.ad, cr: a.cr, adet: 1, slug: a.slug }, { ad: b.ad, cr: b.cr, adet: yard, slug: b.slug }];
        const r = hesapla({ oyuncuSayisi: o, seviye: s, ortam, dusmanlar: grup });
        if (r.ortamliTp >= aralik[0] && r.ortamliTp <= aralik[1]) uygun.push(grup);
      }
    }
  }
  const secim = uygun.length
    ? uygun[Math.floor(Math.random() * uygun.length)]
    : [{ ad: bestiyer[Math.floor(Math.random() * bestiyer.length)].ad, cr: '1', adet: 1, slug: '' }];
  dusmanlar = secim.map((x) => ({ id: Date.now() + Math.random(), ...x }));
  ciz();
  $('k-durum').textContent = secim.length > 1 ? `Hedef (${hedef}) ve seçili ortam için taktiksel lider + yardımcı grubu önerildi.` : `Hedef (${hedef}) ve seçili ortam için dengeli karşılaşma önerildi.`;
});
$('k-inis-gonder')?.addEventListener('click', () => {
  if (!dusmanlar.length) { $('k-durum').textContent = 'Önce karşılaşmaya düşman ekle.'; return; }
  const crNum = (c) => (c === '1/8' ? 0.125 : c === '1/4' ? 0.25 : c === '1/2' ? 0.5 : Number(c) || 1);
  const aktar = [];
  for (const d of dusmanlar) {
    const cn = crNum(d.cr);
    const zs = Math.min(20, Math.max(12, Math.round(12 + cn * 0.45)));
    const cp = Math.max(6, Math.round(cn < 1 ? 10 + cn * 24 : 22 + cn * 14));
    for (let i = 0; i < d.adet; i++) {
      aktar.push({ ad: d.adet > 1 ? `${d.ad} ${i + 1}` : d.ad, tur: 'dusman', ini: 1 + Math.floor(Math.random() * 20), zs, cp, maxCp: cp, durumlar: [] });
    }
  }
  try { localStorage.setItem('rpgc.inisiyatif.aktar.v1', JSON.stringify(aktar)); } catch {}
  $('k-durum').innerHTML = `${aktar.length} düşman İnisiyatif Takipçisine aktarıldı · <a class="link" href="../inisiyatif/">İnisiyatif Takipçisini aç</a>`;
});
$('k-c-ekle').addEventListener('click', () => {
  const cr = $('k-cr').value;
  ekle(`Zorluk ${cr} varlık`, cr, Math.max(1, Number($('k-adet').value) || 1));
});
$('k-temizle').addEventListener('click', () => { dusmanlar = []; if ($('k-inis-kutu')) $('k-inis-kutu').hidden = true; ciz(); });
$('k-yazdir')?.addEventListener('click', () => window.print());
$('k-inis')?.addEventListener('click', () => {
  const kutu = $('k-inis-kutu');
  if (!kutu) return;
  if (!dusmanlar.length) { $('k-durum').textContent = 'Önce karşılaşmaya düşman ekle.'; return; }
  const r20 = () => 1 + Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) * 20);
  const sira = dusmanlar.map((d) => ({ ad: d.ad, adet: d.adet, cr: d.cr, zar: r20() })).sort((a, b) => b.zar - a.zar);
  kutu.hidden = false;
  kutu.innerHTML = `<h3 style="margin:0 0 8px;font-size:1rem;">Düşman İnisiyatif Sırası (1d20)</h3><ol style="margin:0;padding-left:1.25rem;display:grid;gap:4px;">${sira.map((x) => `<li><b>${x.zar}</b> — ${esc(x.ad)}${x.adet > 1 ? ` (×${x.adet})` : ''} <span class="muted">· Zorluk ${esc(x.cr)}</span></li>`).join('')}</ol>`;
  $('k-durum').textContent = sira.length + ' düşman grubu için inisiyatif atıldı.';
});
$('k-kopya')?.addEventListener('click', async () => {
  if (!dusmanlar.length) { $('k-durum').textContent = 'Önce karşılaşmaya düşman ekle.'; return; }
  const r = hesapla({ oyuncuSayisi: $('k-oyuncu').value, seviye: $('k-seviye').value, ortam: $('k-ortam')?.value || 'acik', dusmanlar });
  try { await navigator.clipboard.writeText(karsilasmaMetin(r, dusmanlar)); $('k-durum').textContent = 'Karşılaşma özeti Markdown/Discord biçiminde kopyalandı.'; }
  catch { $('k-durum').textContent = 'Pano izni yok.'; }
});
$('k-paylas')?.addEventListener('click', async () => {
  const url = linkKodla({ o: $('k-oyuncu').value, s: $('k-seviye').value, m: $('k-ortam')?.value || 'acik', d: dusmanlar.map((x) => ({ ad: x.ad, cr: x.cr, adet: x.adet, slug: x.slug || '' })) });
  try { await navigator.clipboard.writeText(url); $('k-durum').textContent = 'Karşılaşma bağlantısı panoya kopyalandı.'; }
  catch { $('k-durum').textContent = 'Pano izni yok.'; }
});
$('k-liste').addEventListener('click', (e) => {
  const deg = e.target.closest('button[data-deg]');
  if (deg) {
    const [idx, d] = deg.dataset.deg.split(':').map(Number);
    if (dusmanlar[idx]) {
      dusmanlar[idx].adet += d;
      if (dusmanlar[idx].adet <= 0) dusmanlar.splice(idx, 1);
      ciz();
    }
    return;
  }
  const b = e.target.closest('button[data-sil]');
  if (!b) return;
  dusmanlar.splice(Number(b.dataset.sil), 1);
  ciz();
});
$('karsilasma-form').addEventListener('input', ciz);
$('karsilasma-form').addEventListener('change', ciz);
$('karsilasma-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });

const paylasilan = linkCoz();
if (paylasilan && Array.isArray(paylasilan.d)) {
  if (paylasilan.o) $('k-oyuncu').value = paylasilan.o;
  if (paylasilan.s) $('k-seviye').value = paylasilan.s;
  if (paylasilan.m && $('k-ortam')) $('k-ortam').value = paylasilan.m;
  dusmanlar = paylasilan.d.map((x) => ({ id: Date.now() + Math.random(), ad: x.ad, cr: x.cr, adet: Number(x.adet) || 1, slug: x.slug || '' }));
  ciz();
} else {
  const ekleSlug = new URLSearchParams(location.search).get('ekle');
  const bulunan = ekleSlug && bestiyer.find((v) => v.slug === ekleSlug);
  if (bulunan) ekle(bulunan.ad, bulunan.cr, 1, bulunan.slug);
  else ciz();
}
