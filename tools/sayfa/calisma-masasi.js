import { generateDnd5eNpc } from '../../assets/tools/npc.js';
import { terimle } from '../../assets/tools/terimler.js';
import { dukkanUret, dukkanMetin } from '../../assets/tools/dukkan.js';
import { kasabaUret, kasabaMetin } from '../../assets/tools/kasaba.js';
import { yolculukUret, yolculukMetin } from '../../assets/tools/yolculuk.js';
import { kancaUret, kancaMetin } from '../../assets/tools/kanca.js';
import { panoUret, panoMetin } from '../../assets/tools/pano.js';
import { mdIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const DEPO = 'rpgcommunity-calisma-masasi-v1';

let bloklar = [];
try {
  const k = JSON.parse(localStorage.getItem(DEPO) || 'null');
  if (Array.isArray(k)) bloklar = k;
} catch {}

function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(bloklar)); } catch {} }

function uret(tur) {
  if (tur === 'npc') {
    const n = terimle(generateDnd5eNpc({ nameStyle: 'gokturk' }));
    return { baslik: `NPC: ${n.name} (${n.roleLabel})`, metin: `${n.race} · ZS ${n.ac}, CP ${n.hpMax} · ${n.attitudeLabel}\nGörünüş: ${n.appearance}\nSır: ${n.secret}\nKanca: ${n.plotHook}` };
  }
  if (tur === 'dukkan') { const d = dukkanUret(); return { baslik: `Dükkân: ${d.ad}`, metin: dukkanMetin(d) }; }
  if (tur === 'kasaba') { const k = kasabaUret(); return { baslik: `Yerleşim: ${k.ad}`, metin: kasabaMetin(k) }; }
  if (tur === 'yolculuk') { const y = yolculukUret(); return { baslik: `Yolculuk: ${y.baslik}`, metin: yolculukMetin(y) }; }
  if (tur === 'kanca') { const k = kancaUret(); return { baslik: `Macera İskeleti (${k.ton})`, metin: kancaMetin(k) }; }
  if (tur === 'pano') { const p = panoUret({ adet: 4 }); return { baslik: `İlan Panosu (${p.ortam})`, metin: panoMetin(p) }; }
  return null;
}

function tamMarkdown() {
  const baslik = $('cm-baslik').value.trim() || 'Oturum Çalışma Dosyası';
  return [`# ${baslik}`, '', ...bloklar.map((b) => `## ${b.baslik}\n\n${b.metin}`)].join('\n\n');
}

function ciz() {
  const baslik = $('cm-baslik').value.trim() || 'Oturum Çalışma Dosyası';
  $('cm-dosya').innerHTML = `<h2>${esc(baslik)} <small>(${bloklar.length} blok)</small></h2>`
    + (bloklar.length
      ? bloklar.map((b, i) => `<div style="padding-top:.75rem;margin-top:.75rem;border-top:1px solid #d4d0c5;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <h3 style="margin:0;">${esc(b.baslik)}</h3>
            <button type="button" class="btn btn--secondary rapor-araclar" data-sil="${i}" style="min-height:36px;padding:4px 10px;">Sil</button>
          </div>
          <p style="white-space:pre-line;margin-top:.4rem;">${esc(b.metin)}</p>
        </div>`).join('')
      : '<p>Sol paneldeki "+ ..." düğmelerinden dilediğin kadar içerik üretip bu çalışma dosyasına ekleyebilirsin.</p>');
}

document.getElementById('cm-hepsi')?.addEventListener('click', () => {
  for (const tur of ['kanca', 'kasaba', 'dukkan', 'npc', 'yolculuk']) {
    const b = uret(tur);
    if (b) bloklar.push(b);
  }
  kaydet();
  ciz();
  $('cm-durum').textContent = '5 blokluk tam oturum paketi çalışma dosyasına eklendi.';
});

document.addEventListener('click', (e) => {
  const ekle = e.target.closest('button[data-ekle]');
  if (ekle) {
    const b = uret(ekle.dataset.ekle);
    if (b) {
      bloklar.push(b);
      kaydet();
      ciz();
      $('cm-durum').textContent = `${b.baslik} dosyaya eklendi.`;
    }
    return;
  }
  const sil = e.target.closest('button[data-sil]');
  if (sil) {
    bloklar.splice(Number(sil.dataset.sil), 1);
    kaydet();
    ciz();
    $('cm-durum').textContent = 'Blok silindi.';
  }
});

$('cm-baslik').addEventListener('input', ciz);
$('cm-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('cm-yazdir').addEventListener('click', () => window.print());
$('cm-temizle').addEventListener('click', () => { bloklar = []; kaydet(); ciz(); $('cm-durum').textContent = 'Çalışma dosyası temizlendi.'; });
$('cm-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(tamMarkdown()); $('cm-durum').textContent = 'Tüm çalışma dosyası panoya kopyalandı.'; }
  catch { $('cm-durum').textContent = 'Pano izni yok.'; }
});
$('cm-md').addEventListener('click', () => {
  mdIndir('gm-calisma-dosyasi.md', tamMarkdown() + '\n');
  $('cm-durum').textContent = 'gm-calisma-dosyasi.md indirildi.';
});

ciz();
