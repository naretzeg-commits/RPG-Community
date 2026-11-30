import { buildKoduUret, buildKoduYukle } from '../../assets/tools/bulut-hesap.js';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const izinliAnahtar = (k) => k.startsWith('rpgcommunity-') || k.startsWith('rpgc.') || k === 'rpm1';

function tara() {
  const kayitlar = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && izinliAnahtar(k)) kayitlar[k] = localStorage.getItem(k);
    }
  } catch {}
  return kayitlar;
}

function ciz() {
  const kayitlar = tara();
  const anahtarlar = Object.keys(kayitlar).sort();
  $('yd-liste').innerHTML = anahtarlar.length
    ? anahtarlar.map((k) => `<li><span class="rows__name">${esc(k)}</span><p>Yerel araç kaydı</p><span class="rows__value">${Math.max(1, Math.round((kayitlar[k] || '').length / 1024))} KB</span></li>`).join('')
    : '<li><span class="rows__name">Kayıtlı veri yok</span><p>Henüz yerel kayıt tutan bir araçta veri oluşturmadın.</p><span class="rows__value">0</span></li>';
}

$('yd-indir').addEventListener('click', () => {
  const kayitlar = tara();
  const tarih = new Date().toISOString().slice(0, 10);
  const paket = { kaynak: 'RPG Community', tarih, surum: 1, kayitlar };
  const blob = new Blob([JSON.stringify(paket, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `rpg-community-yedek-${tarih}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  $('yd-durum').textContent = `${Object.keys(kayitlar).length} kayıt anahtarı yedeklendi.`;
});

$('yd-yukle-btn').addEventListener('click', () => $('yd-dosya').click());
$('yd-dosya').addEventListener('change', async (e) => {
  const f = e.target.files?.[0];
  if (!f) return;
  try {
    const veri = JSON.parse(await f.text());
    const kayitlar = veri?.kayitlar;
    if (!kayitlar || typeof kayitlar !== 'object') throw new Error('Geçersiz yedek biçimi.');
    let sayac = 0;
    for (const [k, v] of Object.entries(kayitlar)) {
      if (izinliAnahtar(k) && typeof v === 'string') {
        localStorage.setItem(k, v);
        sayac++;
      }
    }
    ciz();
    $('yd-durum').textContent = `${sayac} kayıt anahtarı geri yüklendi.`;
  } catch {
    $('yd-durum').textContent = 'Dosya okunamadı; geçerli bir RPG Community JSON yedeği seç.';
  }
  e.target.value = '';
});

$('yd-kod-uret')?.addEventListener('click', async () => {
  const r = await buildKoduUret();
  if (!r.ok) { $('yd-durum').textContent = r.mesaj; return; }
  if ($('yd-kod')) $('yd-kod').value = r.kod;
  try { await navigator.clipboard.writeText(r.kod); $('yd-durum').textContent = `✓ Build kodu (${r.gruplar} veri grubu) panoya kopyalandı!`; }
  catch { $('yd-durum').textContent = `✓ Build kodu üretildi (${r.kod.length} karakter).`; }
});
$('yd-kod-yukle')?.addEventListener('click', async () => {
  const r = await buildKoduYukle($('yd-kod')?.value || '');
  $('yd-durum').textContent = r.mesaj;
  if (r.ok) ciz();
});

ciz();
