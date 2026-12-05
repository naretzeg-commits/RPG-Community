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
  const crSayi = (c) => (c === '1/8' ? 0.125 : c === '1/4' ? 0.25 : c === '1/2' ? 0.5 : Number(c) || 0);
  const toplamCr = dusmanlar.reduce((t, d) => t + crSayi(d.cr) * d.adet, 0);
  const maksCr = dusmanlar.reduce((m, d) => Math.max(m, crSayi(d.cr)), 0);
  const sfEsik = (r.oyuncuSayisi * r.seviye) * (r.seviye <= 4 ? 0.25 : 0.5);
  const sfUyari = toplamCr > sfEsik || (r.seviye >= 2 && maksCr > r.seviye * 1.5);
  const sfHtml = dusmanlar.length
    ? `<p class="t-small" style="margin:8px 0 0;padding:8px 10px;border-radius:8px;border:1px solid ${sfUyari ? 'rgba(228,0,43,.45)' : 'rgba(34,197,94,.38)'};background:${sfUyari ? 'rgba(228,0,43,.09)' : 'rgba(34,197,94,.08)'};"><b>Tembel GM (Sly Flourish) Ölümcül Sınırı:</b> Toplam ZD <b>${Math.round(toplamCr * 100) / 100}</b> / Eşik <b>${sfEsik}</b> → ${sfUyari ? '<b style="color:#f87171;">Ölümcül olabilir!</b> (Tek yaratık veya toplam ZD eşiği aştı)' : '<b style="color:#4ade80;">Dengeli aralıkta</b>'}</p>`
    : '';
  $('k-ozet').innerHTML = `
<p class="statblock__name">${esc(r.derece)}</p>
<p class="statblock__type">${r.oyuncuSayisi} oyuncu · Seviye ${r.seviye} · ${r.toplamAdet} düşman (çarpan ×${r.carpan})</p>
<div class="kr-bar" role="progressbar" aria-label="Karşılaşma zorluk göstergesi" aria-valuenow="${oran}" aria-valuemin="0" aria-valuemax="100"><div class="kr-bar__dolgu" style="width:${oran}%;background:${renk};"></div></div>
<dl class="statblock__core">
  <div><dt>Düzeltilmiş TP</dt><dd>${r.duzeltilmisTp.toLocaleString('tr-TR')}</dd></div>
  <div><dt>Ham TP</dt><dd>${r.hamTp.toLocaleString('tr-TR')}</dd></div>
  <div><dt>Kişi başı TP</dt><dd>${r.kisiBasiTp.toLocaleString('tr-TR')}</dd></div>
</dl>
<p class="t-small muted">Grup eşikleri — Kolay: ${r.esikler.kolay} · Orta: ${r.esikler.orta} · Zor: ${r.esikler.zor} · Ölümcül: ${r.esikler.olumcul} TP</p>${sfHtml}`;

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
  const o = $('k-oyuncu').value, s = $('k-seviye').value;
  const esikler = hesapla({ oyuncuSayisi: o, seviye: s, dusmanlar: [] }).esikler;
  const hedef = $('k-hedef-zor')?.value || 'orta';
  const aralik = hedef === 'kolay' ? [esikler.kolay * 0.7, esikler.orta]
    : hedef === 'zor' ? [esikler.zor, esikler.olumcul]
    : hedef === 'olumcul' ? [esikler.olumcul, esikler.olumcul * 1.6]
    : [esikler.orta, esikler.zor];
  const uygun = [];
  for (const v of bestiyer) {
    for (const adet of [1, 2, 3]) {
      const r = hesapla({ oyuncuSayisi: o, seviye: s, dusmanlar: [{ ad: v.ad, cr: v.cr, adet }] });
      if (r.duzeltilmisTp >= aralik[0] && r.duzeltilmisTp <= aralik[1]) {
        uygun.push([{ ad: v.ad, cr: v.cr, adet, slug: v.slug }]);
      }
    }
  }
  const havuz = [...bestiyer].sort(() => Math.random() - 0.5).slice(0, 36);
  for (let i = 0; i < havuz.length; i++) {
    for (let j = i + 1; j < Math.min(i + 8, havuz.length); j++) {
      const a = havuz[i], b = havuz[j];
      if ((CR_TP[a.cr] || 0) <= (CR_TP[b.cr] || 0)) continue;
      for (const yard of [2, 3]) {
        const grup = [{ ad: a.ad, cr: a.cr, adet: 1, slug: a.slug }, { ad: b.ad, cr: b.cr, adet: yard, slug: b.slug }];
        const r = hesapla({ oyuncuSayisi: o, seviye: s, dusmanlar: grup });
        if (r.duzeltilmisTp >= aralik[0] && r.duzeltilmisTp <= aralik[1]) uygun.push(grup);
      }
    }
  }
  const secim = uygun.length
    ? uygun[Math.floor(Math.random() * uygun.length)]
    : [{ ad: bestiyer[Math.floor(Math.random() * bestiyer.length)].ad, cr: '1', adet: 1, slug: '' }];
  dusmanlar = secim.map((x) => ({ id: Date.now() + Math.random(), ...x }));
  ciz();
  $('k-durum').textContent = secim.length > 1 ? `Hedef (${hedef}) için taktiksel lider + yardımcı grubu önerildi.` : `Hedef (${hedef}) için dengeli karşılaşma önerildi.`;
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
  const r = hesapla({ oyuncuSayisi: $('k-oyuncu').value, seviye: $('k-seviye').value, dusmanlar });
  const metin = `**Karşılaşma: ${r.derece}** (${r.oyuncuSayisi} oyuncu · Sv ${r.seviye})\n` + dusmanlar.map((d) => `- ${d.ad} ×${d.adet} (CR ${d.cr})`).join('\n') + `\nToplam: ${r.hamTp} ham TP / Kişi başı ${r.kisiBasiTp} TP`;
  try { await navigator.clipboard.writeText(metin); $('k-durum').textContent = 'Karşılaşma özeti Discord biçiminde kopyalandı.'; }
  catch { $('k-durum').textContent = 'Pano izni yok.'; }
});
$('k-paylas')?.addEventListener('click', async () => {
  const url = linkKodla({ o: $('k-oyuncu').value, s: $('k-seviye').value, d: dusmanlar.map((x) => ({ ad: x.ad, cr: x.cr, adet: x.adet, slug: x.slug || '' })) });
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
