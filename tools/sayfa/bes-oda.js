import { ZINDAN_TEMALARI, besOdaUret, besOdaHtml, besOdaMetin } from '../../assets/tools/bes-oda.js';
import { mdIndir, oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('bo-tema').innerHTML = ZINDAN_TEMALARI.map((t) => `<option value="${t}">${t}</option>`).join('');

function yukle(tema) {
  const z = besOdaUret(tema);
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

$('bo-tema').addEventListener('change', () => yukle($('bo-tema').value));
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
  oturumaAktar({ alan: 'mekanlar', metin: z.ad });
  oturumaAktar({ alan: 'sahneler', metin: `1) ${z.oda1}\n2) ${z.oda2}\n3) ${z.oda3}` });
  oturumaAktar({ alan: 'karsilasma', metin: `${z.oda4} | Ödül: ${z.oda5}` });
  $('bo-durum').textContent = 'Oturum hazırlık kâğıdına aktarıldı.';
});

yukle(ZINDAN_TEMALARI[0]);
