import { TASVIR_MEKANLARI, tasvirUret, tasvirHtml } from '../../assets/tools/tasvir.js';
import { oturumaAktar } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
$('ts-mekan').innerHTML = TASVIR_MEKANLARI.map((m) => `<option value="${m}">${m}</option>`).join('');
if ($('ts-mekan-hap')) {
  $('ts-mekan-hap').innerHTML = TASVIR_MEKANLARI.map((m, i) => `<button type="button" class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" data-ts-mekan="${m}" aria-selected="${i === 0 ? 'true' : 'false'}">${m}</button>`).join('');
  $('ts-mekan-hap').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-ts-mekan]');
    if (!b) return;
    $('ts-mekan').value = b.dataset.tsMekan;
    uret();
  });
}

let son = null;
function hapGuncelle() {
  const v = $('ts-mekan').value;
  for (const b of document.querySelectorAll('#ts-mekan-hap button[data-ts-mekan]')) {
    const sec = b.dataset.tsMekan === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', sec ? 'true' : 'false');
  }
}
function uret() {
  hapGuncelle();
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
