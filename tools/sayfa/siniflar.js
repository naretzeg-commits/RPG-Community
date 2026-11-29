import { ROLLER, sinifSuz, sinifKartHtml } from '../../assets/tools/siniflar.js';

const $ = (id) => document.getElementById(id);
$('sn-rol').innerHTML = ROLLER.map((r) => `<option value="${r}">${r}</option>`).join('');

function ciz() {
  $('sn-izgara').innerHTML = sinifSuz($('sn-rol').value).map(sinifKartHtml).join('');
}

$('sinif-form').addEventListener('change', ciz);
$('sinif-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
ciz();
