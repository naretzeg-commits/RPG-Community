import { TASVIR_MEKANLARI, tasvirUret, tasvirHtml } from '../../assets/tools/tasvir.js';
import { oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('ts-mekan').innerHTML = TASVIR_MEKANLARI.map((m) => `<option value="${m}">${m}</option>`).join('');

let son = null;
function uret() {
  son = tasvirUret({ mekan: $('ts-mekan').value });
  $('ts-kart').innerHTML = tasvirHtml(son);
}

$('tasvir-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('tasvir-form').addEventListener('change', uret);
$('ts-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(son.paragraf); $('ts-durum').textContent = 'Sahne tasviri panoya kopyalandı.'; }
  catch { $('ts-durum').textContent = 'Pano izni yok.'; }
});
$('ts-oturum').addEventListener('click', () => {
  if (!son) return;
  oturumaAktar({ alan: 'baslangic', metin: `[${son.mekan}] ${son.paragraf}` });
  $('ts-durum').textContent = 'Oturum hazırlık kâğıdına aktarıldı.';
});
uret();
