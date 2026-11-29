import { durumSuz, durumKartHtml } from '../../assets/tools/durumlar.js';

const $ = (id) => document.getElementById(id);

function ciz() {
  const liste = durumSuz($('dr-ara').value);
  $('dr-kart').innerHTML = durumKartHtml(liste);
}

$('durum-form').addEventListener('input', ciz);
$('durum-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('dr-yazdir').addEventListener('click', () => window.print());
ciz();
