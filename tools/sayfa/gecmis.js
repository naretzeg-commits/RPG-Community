import { SORULAR, gecmisHtml, gecmisMetin } from '../../assets/tools/gecmis.js';
import { mdIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-gecmis-v1';

$('gc-sorular').innerHTML = SORULAR.map((q) => `<div class="field field--full"><label for="gc-${q.id}">${q.soru}</label><textarea id="gc-${q.id}" rows="2" placeholder="${q.ornek}"></textarea></div>`).join('');

function oku() {
  const cevaplar = {};
  for (const q of SORULAR) cevaplar[q.id] = $(`gc-${q.id}`).value;
  return { ad: $('gc-ad').value, sinif: $('gc-sinif').value, cevaplar };
}

function yaz(v = {}) {
  if (v.ad !== undefined) $('gc-ad').value = v.ad;
  if (v.sinif !== undefined) $('gc-sinif').value = v.sinif;
  for (const q of SORULAR) $(`gc-${q.id}`).value = v.cevaplar?.[q.id] ?? '';
}

function ciz() {
  const v = oku();
  $('gc-kart').innerHTML = gecmisHtml(v);
  try { localStorage.setItem(DEPO, JSON.stringify(v)); } catch {}
}

try {
  const k = JSON.parse(localStorage.getItem(DEPO) || 'null');
  if (k) yaz(k);
} catch {}

$('gecmis-form').addEventListener('input', ciz);
$('gecmis-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('gc-ornek').addEventListener('click', () => {
  const cevaplar = {};
  for (const q of SORULAR) cevaplar[q.id] = q.ornek;
  yaz({ cevaplar });
  ciz();
  $('gc-durum').textContent = 'Örnek yanıtlar dolduruldu.';
});
$('gc-yazdir').addEventListener('click', () => window.print());
$('gc-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(gecmisMetin(oku())); $('gc-durum').textContent = 'Karakter geçmişi kopyalandı.'; }
  catch { $('gc-durum').textContent = 'Pano izni yok.'; }
});
$('gc-md').addEventListener('click', () => {
  mdIndir('karakter-gecmisi.md', gecmisMetin(oku()) + '\n');
  $('gc-durum').textContent = 'karakter-gecmisi.md indirildi.';
});
ciz();
