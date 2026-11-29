import { TEMA_PAKETLERI, paketUret, paketHtml, paketMarkdown } from '../../assets/tools/paket.js';
import { mdIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const bestiyer = JSON.parse(document.getElementById('paket-bestiyer-veri')?.textContent || '[]');
$('pk-tema').innerHTML = TEMA_PAKETLERI.map((t) => `<option value="${t.id}">${t.ad}</option>`).join('');

let son = null;
function uret() {
  son = paketUret({ temaId: $('pk-tema').value, bestiyer });
  $('pk-kart').innerHTML = paketHtml(son);
}

$('paket-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); uret(); });
$('paket-form').addEventListener('change', uret);
$('pk-yazdir').addEventListener('click', () => window.print());
$('pk-kopyala').addEventListener('click', async () => {
  if (!son) return;
  try { await navigator.clipboard.writeText(paketMarkdown(son)); $('pk-durum').textContent = 'Tema paketi panoya kopyalandı.'; }
  catch { $('pk-durum').textContent = 'Pano izni yok.'; }
});
$('pk-md').addEventListener('click', () => {
  if (!son) return;
  mdIndir(`tema-paketi-${son.tema.id}.md`, paketMarkdown(son) + '\n');
  $('pk-durum').textContent = `tema-paketi-${son.tema.id}.md indirildi.`;
});
uret();
