import { DUKKAN_TURLERI, dukkanUret, dukkanHtml, dukkanMetin } from '../../assets/tools/dukkan.js';
import { mdIndir, kartPngIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('dk-tur').innerHTML = DUKKAN_TURLERI.map((t) => `<option value="${t}">${t}</option>`).join('');
if ($('dk-tur-hap')) {
  $('dk-tur-hap').innerHTML = DUKKAN_TURLERI.map((t, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-dk-tur="${t}" aria-pressed="${i === 0 ? 'true' : 'false'}">${t}</button>`).join('');
  $('dk-tur-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-dk-tur]');
    if (!b) return;
    $('dk-tur').value = b.dataset.dkTur;
    uret();
  });
}

function dukkanFoto(tur) {
  const s = String(tur || '').toLowerCase();
  if (s.includes('demir') || s.includes('silah')) return '../../img/pd/savasci.jpg';
  if (s.includes('simya') || s.includes('büyü') || s.includes('iksir')) return '../../img/pd/buyucu.jpg';
  if (s.includes('han') || s.includes('meyhane') || s.includes('taverna')) return '../../img/portre/hanci.jpg';
  return '../../img/hazine-ganimet.jpg';
}

let son = null;
function hapGuncelle() {
  const v = $('dk-tur').value;
  for (const b of document.querySelectorAll('#dk-tur-hap button[data-dk-tur]')) {
    const sec = b.dataset.dkTur === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
function uret() {
  hapGuncelle();
  son = dukkanUret({ tur: $('dk-tur').value });
  const img = `<img class="gv-kart__img io-giris-anim" src="${dukkanFoto(son.tur)}" alt="${son.tur} klasik kamu malı illüstrasyonu" width="640" height="200" loading="lazy">`;
  $('dk-kart').innerHTML = img + dukkanHtml(son);
}

$('dukkan-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('dukkan-form').addEventListener('change', uret);
$('dk-yazdir').addEventListener('click', () => window.print());
$('dk-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(dukkanMetin(son)); $('dk-durum').textContent = 'Dükkân özeti panoya kopyalandı.'; }
  catch { $('dk-durum').textContent = 'Pano izni yok.'; }
});
$('dk-md')?.addEventListener('click', () => {
  if (!son) return;
  mdIndir('dukkan.md', `# ${son.ad}\n\n${dukkanMetin(son)}\n`);
  $('dk-durum').textContent = 'dukkan.md indirildi.';
});
$('dk-png')?.addEventListener('click', () => {
  if (!son) return;
  kartPngIndir({ baslik: son.ad, alt: `${son.tur} · ${son.tuccar.ad} (İkna ZD ${son.tuccar.zd})`, satirlar: [son.tuccar.kisilik, `Sır: ${son.tuccar.sir}`, ...son.stok.slice(0, 4).map(([e, f]) => `${e}: ${f}`)], dosyaAdi: 'dukkan-kart.png' });
  $('dk-durum').textContent = 'dukkan-kart.png indirildi.';
});
$('dk-oturum')?.addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'mekanlar', metin: `${son.ad} (${son.tur}) — ${son.tuccar.ad}` });
  oturumaAktar({ alan: 'sirlar', metin: `${son.ad}: ${son.tuccar.sir}` });
  $('dk-durum').textContent = 'Oturum hazırlık kâğıdına aktarıldı.';
});
$('dk-pazarlik')?.addEventListener('click', () => {
  if (!son) return;
  const bonus = Number($('dk-ikna')?.value) || 0;
  const z = 1 + Math.floor(Math.random() * 20);
  const top = z + bonus;
  const zd = Number(son.tuccar?.zd) || 13;
  const el = $('dk-pazarlik-sonuc');
  if (!el) return;
  if (z === 20 || top >= zd + 5) {
    el.innerHTML = `<b style="color:#4ade80;">d20(${z}) ${bonus >= 0 ? '+' : '−'} ${Math.abs(bonus)} = ${top} (ZD ${zd}) → %25 İndirim!</b>`;
  } else if (top >= zd) {
    el.innerHTML = `<b style="color:#4ade80;">d20(${z}) ${bonus >= 0 ? '+' : '−'} ${Math.abs(bonus)} = ${top} (ZD ${zd}) → %10 İndirim</b>`;
  } else if (z === 1 || top <= zd - 5) {
    el.innerHTML = `<b style="color:#f87171;">d20(${z}) ${bonus >= 0 ? '+' : '−'} ${Math.abs(bonus)} = ${top} (ZD ${zd}) → Tüccar alındı (+%15 Zam!)</b>`;
  } else {
    el.innerHTML = `d20(${z}) ${bonus >= 0 ? '+' : '−'} ${Math.abs(bonus)} = <b>${top}</b> (ZD ${zd}) → Liste fiyatı geçerli.`;
  }
});
uret();
