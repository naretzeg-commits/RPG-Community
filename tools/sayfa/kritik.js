import { KRITIK_MOD, kritikCek, kritikHtml, kritikMetin } from '../../assets/tools/kritik.js';

const $ = (id) => document.getElementById(id);
$('kr-mod').innerHTML = Object.entries(KRITIK_MOD).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');

let son = null;
function uret() {
  son = kritikCek({ mod: $('kr-mod').value });
  $('kr-kart').innerHTML = kritikHtml(son);
}

$('kritik-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('kritik-form').addEventListener('change', uret);
$('kr-yazdir').addEventListener('click', () => window.print());
$('kr-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(kritikMetin(son)); $('kr-durum').textContent = 'Kritik sonucu panoya kopyalandı.'; }
  catch { $('kr-durum').textContent = 'Pano izni yok.'; }
});
uret();
