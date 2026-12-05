const kopyala = async (t) => { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } };

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const KEY = 'rpgc.inisiyatif.v1';
const DURUMLAR = ['Kons.', 'Zehirli', 'Kör', 'Yere Dev.', 'Sersem', 'Kısıtlı'];

let durum = { tur: 1, aktifIdx: 0, liste: [] };
const gecmisYigin = [];
function yedekAl() {
  gecmisYigin.push(JSON.stringify(durum));
  if (gecmisYigin.length > 25) gecmisYigin.shift();
  if ($('in-geri')) $('in-geri').disabled = !gecmisYigin.length;
}
function geriAl() {
  if (!gecmisYigin.length) return;
  durum = JSON.parse(gecmisYigin.pop());
  if ($('in-geri')) $('in-geri').disabled = !gecmisYigin.length;
  sakla();
  ciz();
  if ($('in-durum')) $('in-durum').textContent = 'Son işlem geri alındı.';
}

function yukle() {
  try {
    const k = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (k && Array.isArray(k.liste)) durum = k;
    else ornekDoldur(false);
  } catch { ornekDoldur(false); }
  // Karşılaşma Hesaplayıcı'dan aktarılan düşmanları otomatik al
  try {
    const aktar = JSON.parse(localStorage.getItem('rpgc.inisiyatif.aktar.v1') || 'null');
    if (Array.isArray(aktar) && aktar.length) {
      aktar.forEach((x, i) => {
        durum.liste.push({ id: `akt-${Date.now()}-${i}`, ...x });
      });
      localStorage.removeItem('rpgc.inisiyatif.aktar.v1');
      durum.liste.sort((a, b) => b.ini - a.ini);
      sakla();
      if ($('in-durum')) $('in-durum').textContent = `Karşılaşma Hesaplayıcı'dan ${aktar.length} düşman otomatik eklendi ve sıralandı.`;
    }
  } catch {}
}

function sakla() {
  try { localStorage.setItem(KEY, JSON.stringify(durum)); } catch {}
}

function ornekDoldur(bildir = true) {
  durum = {
    tur: 1,
    aktifIdx: 0,
    liste: [
      { id: '1', ad: 'Elara (Büyücü)', tur: 'oyuncu', ini: 18, zs: 13, cp: 22, maxCp: 22, durumlar: [] },
      { id: '2', ad: 'Torin (Savaşçı)', tur: 'oyuncu', ini: 15, zs: 17, cp: 34, maxCp: 34, durumlar: [] },
      { id: '3', ad: 'Goblin Gözcüsü 1', tur: 'dusman', ini: 14, zs: 13, cp: 7, maxCp: 7, durumlar: [] },
      { id: '4', ad: 'Goblin Lideri', tur: 'dusman', ini: 11, zs: 15, cp: 21, maxCp: 21, durumlar: [] },
    ],
  };
  sakla();
  ciz();
  if (bildir) $('in-durum').textContent = 'Örnek 4 kişilik çatışma yüklendi.';
}

function sirala() {
  const aktifId = durum.liste[durum.aktifIdx]?.id;
  durum.liste.sort((a, b) => b.ini - a.ini);
  if (aktifId) {
    const yeni = durum.liste.findIndex((x) => x.id === aktifId);
    durum.aktifIdx = yeni >= 0 ? yeni : 0;
  }
  sakla();
  ciz();
}

function ciz() {
  const kutu = $('in-liste');
  if (!kutu) return;
  $('in-tur-goster').textContent = `Tur ${durum.tur} · ${durum.liste.length} katılımcı`;
  if (!durum.liste.length) {
    kutu.innerHTML = '<p style="margin:10px 0;opacity:.75;">Liste boş. Yukarıdan oyuncu veya düşman ekle ya da "Örnek Çatışma"ya tıkla.</p>';
    return;
  }
  if (durum.aktifIdx >= durum.liste.length) durum.aktifIdx = 0;
  const ROL = { oyuncu: 'Oyuncu', dusman: 'Düşman', muttefik: 'Müttefik' };
  kutu.innerHTML = durum.liste.map((x, i) => {
    const aktif = i === durum.aktifIdx;
    const olu = x.cp <= 0;
    return `<div class="in-satir${aktif ? ' aktif' : ''}${olu ? ' olu' : ''}" data-id="${esc(x.id)}">
      <input class="in-ini" type="number" value="${x.ini}" data-alan="ini" aria-label="${esc(x.ad)} inisiyatif">
      <div class="in-ad">${aktif ? '<span style="color:#8b1e24;">▶</span>' : ''}<span>${esc(x.ad)}</span><span class="in-tur-etiket in-tur-etiket--${x.tur}">${ROL[x.tur] || x.tur}</span></div>
      <strong style="font-family:var(--font-mono,monospace);font-size:13.5px;">ZS ${x.zs}</strong>
      <div class="in-hp-wrap">
        <button type="button" class="in-hp-btn" data-hp="-5" aria-label="5 hasar">-5</button>
        <button type="button" class="in-hp-btn" data-hp="-1" aria-label="1 hasar">-1</button>
        <button type="button" class="in-hp-val" data-hp-elle="1" title="Büyük hasar/iyileşme için tıkla (örn. -24 veya +15)" style="border:0;background:transparent;color:inherit;cursor:pointer;padding:2px 4px;border-bottom:1px dotted #8b1e24;">${x.cp}/${x.maxCp}</button>
        <button type="button" class="in-hp-btn" data-hp="1" aria-label="1 iyileş">+1</button>
        <button type="button" class="in-hp-btn" data-hp="5" aria-label="5 iyileş">+5</button>
      </div>
      <div class="in-durum-wrap">${DURUMLAR.map((d) => `<button type="button" class="in-d-btn" data-durum="${d}" aria-pressed="${(x.durumlar || []).includes(d)}">${d}</button>`).join('')}</div>
      <div style="text-align:right;"><button type="button" class="in-sil" data-sil="1" aria-label="${esc(x.ad)} sil">×</button></div>
    </div>`;
  }).join('');
}

$('in-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const ad = ($('in-ad').value || '').trim();
  if (!ad) { $('in-durum').textContent = 'Lütfen bir ad yaz.'; return; }
  const maxCp = Math.max(1, Number($('in-cp').value) || 10);
  durum.liste.push({
    id: String(Date.now()) + Math.random().toString(36).slice(2, 5),
    ad,
    tur: $('in-tur').value,
    ini: Number($('in-ini').value) || 10,
    zs: Math.max(1, Number($('in-zs').value) || 12),
    cp: maxCp,
    maxCp,
    durumlar: [],
  });
  $('in-ad').value = '';
  sirala();
  $('in-durum').textContent = `${ad} sıraya eklendi.`;
});

$('in-liste')?.addEventListener('click', (e) => {
  const satir = e.target.closest('.in-satir');
  if (!satir) return;
  const oge = durum.liste.find((x) => x.id === satir.dataset.id);
  if (!oge) return;
  const hpBtn = e.target.closest('button[data-hp]');
  if (hpBtn) {
    yedekAl();
    oge.cp = Math.max(0, Math.min(oge.maxCp + 50, oge.cp + Number(hpBtn.dataset.hp)));
    sakla(); ciz(); return;
  }
  if (e.target.closest('button[data-hp-elle]')) {
    const giris = prompt(`${oge.ad} — hasar için -sayı, iyileşme için +sayı veya doğrudan yeni CP yaz (şu an ${oge.cp}/${oge.maxCp}):`, '-10');
    if (giris === null) return;
    const t = giris.trim();
    if (!t) return;
    yedekAl();
    if (t.startsWith('-') || t.startsWith('+')) oge.cp = Math.max(0, Math.min(oge.maxCp + 100, oge.cp + Number(t)));
    else if (Number.isFinite(Number(t))) oge.cp = Math.max(0, Math.min(oge.maxCp + 100, Number(t)));
    sakla(); ciz(); return;
  }
  const dBtn = e.target.closest('button[data-durum]');
  if (dBtn) {
    yedekAl();
    const d = dBtn.dataset.durum;
    oge.durumlar = oge.durumlar || [];
    const idx = oge.durumlar.indexOf(d);
    if (idx >= 0) oge.durumlar.splice(idx, 1); else oge.durumlar.push(d);
    sakla(); ciz(); return;
  }
  if (e.target.closest('button[data-sil]')) {
    yedekAl();
    durum.liste = durum.liste.filter((x) => x.id !== oge.id);
    sakla(); ciz();
  }
});

$('in-liste')?.addEventListener('change', (e) => {
  const inp = e.target.closest('input[data-alan="ini"]');
  if (!inp) return;
  const satir = inp.closest('.in-satir');
  const oge = durum.liste.find((x) => x.id === satir?.dataset.id);
  if (oge) { oge.ini = Number(inp.value) || 0; sakla(); }
});

$('in-sonraki')?.addEventListener('click', () => {
  if (!durum.liste.length) return;
  yedekAl();
  durum.aktifIdx++;
  if (durum.aktifIdx >= durum.liste.length) {
    durum.aktifIdx = 0;
    durum.tur++;
  }
  sakla(); ciz();
});
$('in-geri')?.addEventListener('click', geriAl);
$('in-hizli-cr')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-hcr]');
  if (!b) return;
  yedekAl();
  const [cr, zs, cp] = b.dataset.hcr.split(':');
  const no = durum.liste.filter((x) => x.ad.startsWith(`ZD ${cr}`)).length + 1;
  durum.liste.push({ id: `hcr-${Date.now()}`, ad: `ZD ${cr} Düşman ${no}`, tur: 'dusman', ini: 1 + Math.floor(Math.random() * 20), zs: Number(zs), cp: Number(cp), maxCp: Number(cp), durumlar: [] });
  sirala();
  $('in-durum').textContent = `ZD ${cr} düşman (ZS ${zs}, CP ${cp}) d20 inisiyatifle eklendi.`;
});
document.addEventListener('keydown', (e) => {
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) return;
  if (e.key === 'n' || e.key === 'N') { e.preventDefault(); $('in-sonraki')?.click(); }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); geriAl(); }
});

$('in-zarla')?.addEventListener('click', () => {
  durum.liste.forEach((x) => {
    if (x.tur === 'dusman') x.ini = 1 + Math.floor(Math.random() * 20);
  });
  sirala();
  $('in-durum').textContent = 'Tüm düşmanlar için 1d20 inisiyatif atıldı ve sıralandı.';
});

$('in-sirala')?.addEventListener('click', () => { sirala(); $('in-durum').textContent = 'İnisiyatif yüksekten düşüğe sıralandı.'; });
$('in-olu-sil')?.addEventListener('click', () => {
  const once = durum.liste.length;
  yedekAl();
  durum.liste = durum.liste.filter((x) => x.tur === 'oyuncu' || x.cp > 0);
  const silinen = once - durum.liste.length;
  sakla(); ciz();
  $('in-durum').textContent = silinen ? `${silinen} düşmüş yaratık listeden temizlendi (oyuncular korundu).` : 'Temizlenecek 0 CP düşman yok.';
});
$('in-ornek')?.addEventListener('click', () => ornekDoldur(true));
$('in-temizle')?.addEventListener('click', () => {
  durum = { tur: 1, aktifIdx: 0, liste: [] };
  sakla(); ciz();
  $('in-durum').textContent = 'İnisiyatif listesi temizlendi.';
});

$('in-yazdir-a4')?.addEventListener('click', () => { document.body.classList.remove('in-a5'); window.print(); });
$('in-yazdir-a5')?.addEventListener('click', () => { document.body.classList.add('in-a5'); window.print(); setTimeout(() => document.body.classList.remove('in-a5'), 800); });
$('in-kopyala')?.addEventListener('click', async () => {
  const metin = [`**İnisiyatif Sırası — Tur ${durum.tur}**`, ...durum.liste.map((x, i) => `${i === durum.aktifIdx ? '▶ ' : ''}${x.ini} · ${x.ad} (ZS ${x.zs}, CP ${x.cp}/${x.maxCp}${x.durumlar?.length ? `, ${x.durumlar.join('/')}` : ''})`)].join('\n');
  const ok = await kopyala(metin);
  $('in-durum').textContent = ok ? 'İnisiyatif sırası panoya kopyalandı.' : 'Kopyalanamadı.';
});

yukle();
ciz();
