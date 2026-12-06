const kopyala = async (t) => { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } };

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const KATEGORILER = [
  { ad: 'Şiddet & Korku', konular: ['Aşırı kan ve işkence', 'Vücut korkusu (Body horror)', 'İntihar veya kendine zarar', 'Hayvanlara zarar', 'Çocuklara zarar'] },
  { ad: 'Fobiler', konular: ['Örümcek ve böcekler', 'Kapalı alan (Klostrofobi)', 'Boğulma ve derin su', 'Yükseklik', 'Karanlık ve görünmez tehdit'] },
  { ad: 'Sosyal & Psikolojik', konular: ['Zihin kontrolü / irade kaybı', 'Gaslighting ve ağır manipülasyon', 'Gerçek dünya ayrımcılığı / ırkçılık', 'Kölelik ve esaret', 'Dini fanatizm / tarikat baskısı'] },
  { ad: 'İlişkiler & Duygusal', konular: ['Cinsel içerik veya şiddet', 'Romantik ilişkiler (PC/NPC)', 'Aile içi şiddet veya ihmal', 'Yakın kaybı / yas', 'İhanet (parti içi)'] },
  { ad: 'Doğaüstü & Hastalık', konular: ['Salgın hastalık ve veba', 'Ölümsüzler / mezar saygısızlığı', 'Parazitler ve çürüme', 'Delilik / akıl sağlığı kaybı', 'Bağımlılık ve zehirlenme'] },
  { ad: 'Masa İçi Dinamikler', konular: ['Oyuncu vs. Oyuncu (PvP)', 'Karakter ölümü (kalıcı)', 'Hırsızlık (parti içi)', 'Sürpriz ihanet / gizli gündem', 'Zaman baskısı / gerçek saat'] },
];

const KEY = 'rpgc.guvenlik.v1';
let mod = 'hizli'; // 'hizli' | 'anonim'
let ozelKonular = [];
let secim = {}; // konu -> 'acik' | 'perde' | 'cizgi'
let anonOyuncular = []; // her oyuncunun secim kopyasi
let anonKilitli = false;

function tumKonular() {
  return [...KATEGORILER.flatMap((k) => k.konular), ...ozelKonular];
}

function sakla() {
  if (mod === 'anonim') return;
  try { localStorage.setItem(KEY, JSON.stringify({ secim, ozelKonular })); } catch {}
}

const GECERLI_DURUM = new Set(['acik', 'perde', 'cizgi']);
const YASAKLI_ANAHTAR = new Set(['__proto__', 'constructor', 'prototype']);

function yukle() {
  const hash = location.hash.match(/veri=([^&]+)/);
  if (hash && hash[1].length <= 16384) {
    try {
      const json = decodeURIComponent(escape(atob(hash[1].replace(/-/g, '+').replace(/_/g, '/'))));
      const d = JSON.parse(json);
      if (d && typeof d === 'object' && !Array.isArray(d)) {
        const temizSecim = {};
        if (d.s && typeof d.s === 'object' && !Array.isArray(d.s)) {
          for (const [k, v] of Object.entries(d.s)) {
            if (YASAKLI_ANAHTAR.has(k) || typeof k !== 'string' || k.length > 100) continue;
            if (GECERLI_DURUM.has(v)) temizSecim[k] = v;
          }
        }
        secim = temizSecim;
        ozelKonular = Array.isArray(d.o)
          ? d.o.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim().slice(0, 80)).slice(0, 20)
          : [];
        $('gv-durum').textContent = 'Paylaşılan güvenlik özeti linkten yüklendi.';
        return;
      }
    } catch {}
  }
  try {
    const k = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (k.secim && typeof k.secim === 'object' && !Array.isArray(k.secim)) {
      const temizSecim = {};
      for (const [anahtar, deger] of Object.entries(k.secim)) {
        if (!YASAKLI_ANAHTAR.has(anahtar) && GECERLI_DURUM.has(deger)) temizSecim[anahtar] = deger;
      }
      secim = temizSecim;
    }
    if (Array.isArray(k.ozelKonular)) {
      ozelKonular = k.ozelKonular.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim().slice(0, 80)).slice(0, 20);
    }
  } catch {}
}

function kartlariCiz() {
  const kutu = $('gv-kartlar');
  if (!kutu) return;
  const gruplar = [...KATEGORILER];
  if (ozelKonular.length) gruplar.push({ ad: 'Özel Eklenen Kartlar', konular: ozelKonular });
  kutu.innerHTML = gruplar.map((g) => `
    <p class="gv-kat-b">${esc(g.ad)}</p>
    <div class="gv-grid">${g.konular.map((k) => {
      const d = GECERLI_DURUM.has(secim[k]) ? secim[k] : 'acik';
      return `<div class="gv-kart" data-durum="${esc(d)}" data-konu="${esc(k)}">
        <span class="gv-kart__ad">${esc(k)}</span>
        <div class="gv-sec" role="group" aria-label="${esc(k)} sınır seçimi">
          <button type="button" data-d="acik" aria-pressed="${d === 'acik'}" title="Açık">Açık</button>
          <button type="button" data-d="perde" aria-pressed="${d === 'perde'}" title="Perde (sahne dışı)">Perde</button>
          <button type="button" data-d="cizgi" aria-pressed="${d === 'cizgi'}" title="Çizgi (oyunda yok)">Çizgi</button>
        </div>
      </div>`;
    }).join('')}</div>`).join('');
}

function birlesikSecim() {
  if (mod === 'hizli') return secim;
  const sonuc = {};
  for (const s of anonOyuncular) {
    for (const [k, v] of Object.entries(s)) {
      if (v === 'cizgi') sonuc[k] = 'cizgi';
      else if (v === 'perde' && sonuc[k] !== 'cizgi') sonuc[k] = 'perde';
    }
  }
  return sonuc;
}

function ozetCiz() {
  const el = $('gv-ozet');
  if (!el) return;
  if (mod === 'anonim' && !anonKilitli) {
    el.innerHTML = `<h2>Ortak Masa Özeti (Gizli)</h2>
      <p style="margin:0;">Şu ana kadar <b>${anonOyuncular.length} oyuncu</b> seçimini anonim olarak teslim etti. Tüm oyuncular bitirdiğinde GM <b>Kilitle ve Özeti Aç</b> butonuna basarak birleştirilmiş sınırları görebilir.</p>`;
    return;
  }
  const b = birlesikSecim();
  const cizgiler = Object.entries(b).filter(([, v]) => v === 'cizgi').map(([k]) => k);
  const perdeler = Object.entries(b).filter(([, v]) => v === 'perde').map(([k]) => k);
  const baslik = mod === 'anonim' ? `Masa Güvenlik Özeti (${anonOyuncular.length} Anonim Oyuncu)` : 'Masa Güvenlik Özeti';
  if (!cizgiler.length && !perdeler.length) {
    el.innerHTML = `<h2>${baslik}</h2><p style="margin:0;">Şu an işaretli çizgi veya perde yok — standart masa sınırları geçerli. Yukarıdan dilediğin kartları işaretleyebilirsin.</p>`;
    return;
  }
  el.innerHTML = `<h2>${baslik}</h2>
    ${cizgiler.length ? `<div class="gv-ozet-grup"><h3 style="color:#991b1b;">Çizgiler — Oturumda Kesinlikle Yer Almayacak (${cizgiler.length})</h3><div class="gv-ozet-haplar">${cizgiler.map((k) => `<span class="gv-hap gv-hap--cizgi">${esc(k)}</span>`).join('')}</div></div>` : ''}
    ${perdeler.length ? `<div class="gv-ozet-grup"><h3 style="color:#92400e;">Perdeler — Sahne Dışında / İma Edilerek Geçilecek (${perdeler.length})</h3><div class="gv-ozet-haplar">${perdeler.map((k) => `<span class="gv-hap gv-hap--perde">${esc(k)}</span>`).join('')}</div></div>` : ''}
    <p style="margin:12px 0 0;font-size:12.5px;opacity:.75;">Not: Bu sınırlar oturum sırasında herhangi bir anda X-Kartı ile güncellenebilir; kimse açıklama yapmak zorunda değildir.</p>`;
}

function metinUret() {
  const b = birlesikSecim();
  const c = Object.entries(b).filter(([, v]) => v === 'cizgi').map(([k]) => k);
  const p = Object.entries(b).filter(([, v]) => v === 'perde').map(([k]) => k);
  const satir = ['**Oturum 0 — Masa Güvenlik Sınırları**'];
  satir.push(c.length ? `🔴 **Çizgiler (Oyunda Yok):** ${c.join(', ')}` : '🔴 **Çizgiler:** Yok');
  satir.push(p.length ? `🟡 **Perdeler (Sahne Dışı):** ${p.join(', ')}` : '🟡 **Perdeler:** Yok');
  satir.push('✕ Oturum sırasında herhangi bir sahne rahatsız ederse açıklama yapmadan X-Kartı kullanılabilir.');
  return satir.join('\n');
}

function hepsiCiz() {
  kartlariCiz();
  ozetCiz();
  if ($('gv-anon-bilgi')) $('gv-anon-bilgi').textContent = `Anonim Sıra: ${anonOyuncular.length} oyuncu seçimini teslim etti`;
}

$('gv-kartlar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-d]');
  if (!b) return;
  const kart = b.closest('.gv-kart');
  if (!kart) return;
  const konu = kart.dataset.konu;
  const d = b.dataset.d;
  if (d === 'acik') delete secim[konu]; else secim[konu] = d;
  sakla();
  hepsiCiz();
});

$('gv-ozel-ekle')?.addEventListener('click', () => {
  const inp = $('gv-ozel-ad');
  const ad = (inp?.value || '').trim();
  if (!ad) return;
  if (!tumKonular().includes(ad)) ozelKonular.push(ad);
  secim[ad] = 'cizgi';
  inp.value = '';
  sakla();
  hepsiCiz();
});

$('gv-herseye-acik')?.addEventListener('click', () => {
  secim = {};
  if (mod === 'anonim' && !anonKilitli) {
    anonOyuncular.push({});
    $('gv-durum').textContent = `Anonim seçim kaydedildi (${anonOyuncular.length}. oyuncu: Her şeye açık). Cihazı sıradaki oyuncuya ver.`;
  } else {
    sakla();
    $('gv-durum').textContent = 'Tüm kartlar Açık konumuna getirildi.';
  }
  hepsiCiz();
});

$('gv-sifirla')?.addEventListener('click', () => {
  secim = {};
  anonOyuncular = [];
  anonKilitli = false;
  if ($('gv-deste-alan')) $('gv-deste-alan').hidden = false;
  sakla();
  hepsiCiz();
  $('gv-durum').textContent = 'Güvenlik destesi sıfırlandı.';
});

$('gv-mod-bar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-mod]');
  if (!b) return;
  mod = b.dataset.mod;
  $('gv-mod-bar').querySelectorAll('button').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
  $('gv-anon-bar').hidden = mod !== 'anonim';
  if (mod === 'anonim') {
    secim = {};
    anonKilitli = false;
    $('gv-deste-alan').hidden = false;
  } else {
    $('gv-deste-alan').hidden = false;
    yukle();
  }
  hepsiCiz();
});

$('gv-anon-teslim')?.addEventListener('click', () => {
  if (anonKilitli) return;
  anonOyuncular.push({ ...secim });
  secim = {};
  hepsiCiz();
  $('gv-durum').textContent = `${anonOyuncular.length}. oyuncunun seçimi gizlice eklendi ve ekran temizlendi. Cihazı sıradaki oyuncuya ver.`;
});

$('gv-anon-ac')?.addEventListener('click', () => {
  if (!anonOyuncular.length && Object.keys(secim).length) anonOyuncular.push({ ...secim });
  secim = {};
  anonKilitli = true;
  $('gv-deste-alan').hidden = true;
  hepsiCiz();
  $('gv-durum').textContent = `Anonim oturum kilitlendi — ${anonOyuncular.length} oyuncunun birleştirilmiş sınırı açıldı.`;
});

$('gv-kopyala')?.addEventListener('click', async () => {
  const ok = await kopyala(metinUret());
  $('gv-durum').textContent = ok ? 'Güvenlik özeti panoya kopyalandı.' : 'Kopyalanamadı.';
});

$('gv-link')?.addEventListener('click', async () => {
  const veri = { s: birlesikSecim(), o: ozelKonular };
  const kod = btoa(unescape(encodeURIComponent(JSON.stringify(veri)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const url = `${location.origin}${location.pathname}#veri=${kod}`;
  const ok = await kopyala(url);
  $('gv-durum').textContent = ok ? 'Paylaşılabilir özet linki kopyalandı.' : 'Link adres çubuğuna yazıldı.';
  if (!ok) location.hash = `veri=${kod}`;
});

$('gv-yazdir')?.addEventListener('click', () => window.print());
$('gv-xkart')?.addEventListener('click', () => $('gv-xmodal')?.classList.add('acik'));
$('gv-xkapat')?.addEventListener('click', () => $('gv-xmodal')?.classList.remove('acik'));
$('gv-xmodal')?.addEventListener('click', (e) => { if (e.target === $('gv-xmodal')) $('gv-xmodal').classList.remove('acik'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('gv-xmodal')?.classList.remove('acik'); });

yukle();
hepsiCiz();
