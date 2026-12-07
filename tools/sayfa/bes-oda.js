import { ZINDAN_TEMALARI, TOPOLOJILER, KADEMELER, besOdaUret, besOdaHtml, besOdaMetin } from '../../assets/tools/bes-oda.js';
import { mdIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
let tohum = 0;
let sonZindan = null;

$('bo-tema').innerHTML = ZINDAN_TEMALARI.map((t) => `<option value="${t}">${t}</option>`).join('');
if ($('bo-topo')) {
  $('bo-topo').innerHTML = Object.values(TOPOLOJILER).map((t) => `<option value="${t.id}">${t.ad}</option>`).join('');
}
if ($('bo-kademe')) {
  $('bo-kademe').innerHTML = Object.entries(KADEMELER).map(([k, v]) => `<option value="${k}">${v.ad}</option>`).join('');
}
if ($('bo-tema-hap')) {
  $('bo-tema-hap').innerHTML = ZINDAN_TEMALARI.map((t, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-bo-tema="${t}" aria-pressed="${i === 0 ? 'true' : 'false'}">${t}</button>`).join('');
  $('bo-tema-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-bo-tema]');
    if (!b) return;
    $('bo-tema').value = b.dataset.boTema;
    yukle();
  });
}

function hapGuncelle() {
  const v = $('bo-tema').value;
  for (const b of document.querySelectorAll('#bo-tema-hap button[data-bo-tema]')) {
    const sec = b.dataset.boTema === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}

function yukle() {
  hapGuncelle();
  const z = besOdaUret($('bo-tema').value, {
    topoloji: $('bo-topo')?.value || 'dongu',
    kademe: Number($('bo-kademe')?.value) || 1,
    tohum,
  });
  sonZindan = z;
  $('bo-ad').value = z.ad;
  $('bo-1').value = z.oda1;
  $('bo-2').value = z.oda2;
  $('bo-3').value = z.oda3;
  $('bo-4').value = z.oda4;
  $('bo-5').value = z.oda5;
  ciz();
}

function oku() {
  return {
    ...(sonZindan || besOdaUret($('bo-tema').value)),
    ad: $('bo-ad').value.trim() || '5 Odalı Zindan',
    oda1: $('bo-1').value.trim(),
    oda2: $('bo-2').value.trim(),
    oda3: $('bo-3').value.trim(),
    oda4: $('bo-4').value.trim(),
    oda5: $('bo-5').value.trim(),
  };
}

function ciz() {
  $('bo-kart').innerHTML = besOdaHtml(oku());
}

$('bo-tema').addEventListener('change', yukle);
$('bo-topo')?.addEventListener('change', yukle);
$('bo-kademe')?.addEventListener('change', yukle);
$('bo-varyasyon')?.addEventListener('click', () => { tohum += 1; yukle(); $('bo-durum').textContent = 'Yeni zindan varyasyonu üretildi.'; });
$('besoda-form').addEventListener('input', ciz);
$('besoda-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('bo-yazdir').addEventListener('click', () => window.print());
$('bo-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(besOdaMetin(oku())); $('bo-durum').textContent = '5 odalı zindan panoya kopyalandı.'; }
  catch { $('bo-durum').textContent = 'Pano izni yok.'; }
});
$('bo-md').addEventListener('click', () => {
  mdIndir('bes-odali-zindan.md', besOdaMetin(oku()) + '\n');
  $('bo-durum').textContent = 'bes-odali-zindan.md indirildi.';
});
$('bo-oturum').addEventListener('click', () => {
  const z = oku();
  oturumaAktar({ alan: 'mekanlar', metin: `${z.ad} (${z.topolojiAd || ''})` });
  oturumaAktar({ alan: 'sahneler', metin: `1) ${z.oda1}\n2) ${z.oda2}\n3) ${z.oda3}` });
  oturumaAktar({ alan: 'karsilasma', metin: `${z.oda4} | Ödül: ${z.oda5}` });
  $('bo-durum').textContent = 'Oturum hazırlık kâğıdına aktarıldı.';
});

yukle();
