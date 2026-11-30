import { ganimetBol, oyuncuNotuMetin, esc } from '../../assets/tools/oyuncu-notu.js';
import { mdIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-oyuncu-notu-v1';

function oku() {
  return {
    karakter: $('on-kar').value,
    altin: $('on-ap').value, gumus: $('on-gp').value, bakir: $('on-bp').value, kisi: $('on-kisi').value,
    envanter: $('on-env').value, notlar: $('on-not').value,
  };
}

function yaz(v = {}) {
  if (v.karakter !== undefined) $('on-kar').value = v.karakter;
  if (v.altin !== undefined) $('on-ap').value = v.altin;
  if (v.gumus !== undefined) $('on-gp').value = v.gumus;
  if (v.bakir !== undefined) $('on-bp').value = v.bakir;
  if (v.kisi !== undefined) $('on-kisi').value = v.kisi;
  if (v.envanter !== undefined) $('on-env').value = v.envanter;
  if (v.notlar !== undefined) $('on-not').value = v.notlar;
}

function kisiHapGuncelle() {
  const v = String($('on-kisi').value);
  for (const b of document.querySelectorAll('#on-kisi-hap button[data-on-kisi]')) {
    const sec = b.dataset.onKisi === v;
    b.className = 'btn ' + (sec ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-pressed', sec ? 'true' : 'false');
  }
}
$('on-kisi-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-on-kisi]');
  if (!b) return;
  $('on-kisi').value = b.dataset.onKisi;
  ciz();
});
$('on-yazdir')?.addEventListener('click', () => window.print());

function ciz() {
  kisiHapGuncelle();
  const v = oku();
  const b = ganimetBol(v);
  $('on-ozet').innerHTML = `
    <h2 class="statblock__name">${esc(v.karakter || 'Oyuncu')} — Ganimet Paylaşımı</h2>
    <p class="statblock__type">${b.kisi} oyuncu arasında eşit bölüşüm (1 ap = 10 gp = 100 bp)</p>
    <dl class="statblock__core">
      <div><dt>Kişi başı Altın</dt><dd>${b.kisiBasi.ap} ap</dd></div>
      <div><dt>Kişi başı Gümüş</dt><dd>${b.kisiBasi.gp} gp</dd></div>
      <div><dt>Kişi başı Bakır</dt><dd>${b.kisiBasi.bp} bp</dd></div>
    </dl>
    <p class="t-small muted">Ortak kasaya kalan artan: ${b.artan.ap} ap, ${b.artan.gp} gp, ${b.artan.bp} bp.</p>
    ${v.envanter.trim() ? `<p><b>Eşyalar:</b> ${esc(v.envanter)}</p>` : ''}
    ${v.notlar.trim() ? `<p><b>Notlar:</b> ${esc(v.notlar)}</p>` : ''}`;
  try { localStorage.setItem(DEPO, JSON.stringify(v)); } catch {}
}

try { const k = JSON.parse(localStorage.getItem(DEPO) || 'null'); if (k) yaz(k); } catch {}

$('oyuncu-form').addEventListener('input', ciz);
$('oyuncu-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('on-kopyala').addEventListener('click', async () => {
  const v = oku();
  try { await navigator.clipboard.writeText(oyuncuNotuMetin({ ...v, bolum: ganimetBol(v) })); $('on-durum').textContent = 'Oyuncu notu kopyalandı.'; }
  catch { $('on-durum').textContent = 'Pano izni yok.'; }
});
$('on-md').addEventListener('click', () => {
  const v = oku();
  mdIndir('oyuncu-notu.md', oyuncuNotuMetin({ ...v, bolum: ganimetBol(v) }) + '\n');
  $('on-durum').textContent = 'oyuncu-notu.md indirildi.';
});
ciz();
