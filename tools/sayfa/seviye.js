import { SRD_SEVIYE_SINIFLAR, seviyeOzeti, seviyeHtml } from '../../assets/tools/seviye.js';

const $ = (id) => document.getElementById(id);
$('sv-sinif').innerHTML = SRD_SEVIYE_SINIFLAR.map((c) => `<option value="${c.ad}">${c.ad}</option>`).join('');

function ciz() {
  const o = seviyeOzeti($('sv-sinif').value, $('sv-sev').value);
  $('sv-kart').innerHTML = seviyeHtml(o);
}

$('seviye-form').addEventListener('input', ciz);
$('seviye-form').addEventListener('change', ciz);
$('seviye-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('sv-yazdir').addEventListener('click', () => window.print());
ciz();
