import { TEMA_PAKETLERI, paketUret, paketHtml, paketMarkdown } from '../../assets/tools/paket.js';
import { mdIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const bestiyer = JSON.parse(document.getElementById('paket-bestiyer-veri')?.textContent || '[]');
$('pk-tema').innerHTML = TEMA_PAKETLERI.map((t) => `<option value="${t.id}">${t.ad}</option>`).join('');
if ($('pk-tema-hap')) {
  $('pk-tema-hap').innerHTML = TEMA_PAKETLERI.map((t, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-pk-tema="${t.id}" aria-pressed="${i === 0 ? 'true' : 'false'}">${t.ad}</button>`).join('');
  $('pk-tema-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-pk-tema]');
    if (!b) return;
    $('pk-tema').value = b.dataset.pkTema;
    uret();
  });
}

function temaFoto(id) {
  const s = String(id || '').toLowerCase();
  if (s.includes('iskandinav') || s.includes('kuzey')) return '../../img/foto/mit-iskandinav-k.jpg';
  if (s.includes('yunan') || s.includes('ege')) return '../../img/foto/mit-yunan-ve-ege-k.jpg';
  if (s.includes('japon') || s.includes('yokai')) return '../../img/foto/mit-japon-yokai-k.jpg';
  if (s.includes('misir') || s.includes('col')) return '../../img/foto/mit-misir-k.jpg';
  if (s.includes('slav')) return '../../img/foto/mit-slav-k.jpg';
  if (s.includes('kelt')) return '../../img/foto/mit-kelt-k.jpg';
  return '../../img/foto/mit-turk-ve-anadolu-k.jpg';
}

let son = null;
function hapGuncelle() {
  const v = $('pk-tema').value;
  for (const b of document.querySelectorAll('#pk-tema-hap button[data-pk-tema]')) {
    const sec = b.dataset.pkTema === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
function uret() {
  hapGuncelle();
  son = paketUret({ temaId: $('pk-tema').value, bestiyer });
  const img = `<img class="gv-kart__img io-giris-anim" src="${temaFoto(son.tema.id)}" alt="${son.tema.ad} atmosferi (Wikimedia Commons)" width="640" height="200" loading="lazy">`;
  $('pk-kart').innerHTML = img + paketHtml(son);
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
