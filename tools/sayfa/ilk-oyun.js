import { ROLLER_DEMO, SENARYOLAR_DEMO, YETENEK_AD } from '../../assets/tools/ilk-oyun.js';
import { SISTEMLER, sistemZarAt } from '../../assets/tools/sistem-motoru.js';
import {
  durumBaslat, secenekDurumu, secenekUygula, esyaKullan,
  geriAl, durumSerilestir, durumYukle,
} from '../../assets/tools/senaryo-motoru.js';
import { AI_SAGLAYICILAR, sistemTalimatiKur, kopyalaPaketiKur, aiYanitAl, hikayeMarkdownKur } from '../../assets/tools/ai-rp-motoru.js';
import { kartPngIndir, mdIndir } from '../../assets/tools/disa-aktar.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const azHareketMi = () => document.documentElement.classList.contains('az-hareket') || matchMedia('(prefers-reduced-motion: reduce)').matches;

let sesAcik = true;
let sesCtx = null;
function sesBaglami() {
  if (!sesAcik) return null;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!sesCtx) sesCtx = new AC();
    if (sesCtx.state === 'suspended') sesCtx.resume().catch(() => {});
    return sesCtx;
  } catch { return null; }
}
function daktiloSesi() {
  const ctx = sesBaglami();
  if (!ctx) return;
  try {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(240 + Math.random() * 90, ctx.currentTime);
    g.gain.setValueAtTime(0.018, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + 0.028);
    o.connect(g); g.connect(ctx.destination);
    o.start(ctx.currentTime); o.stop(ctx.currentTime + 0.03);
  } catch {}
}
function zarSesiCal(kritik = false) {
  if (!sesAcik) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    [0, 0.07, 0.15, 0.24].forEach((t, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = kritik && i === 3 ? 'triangle' : 'square';
      o.frequency.setValueAtTime(kritik && i === 3 ? 680 : 170 + i * 65, ctx.currentTime + t);
      g.gain.setValueAtTime(0.055, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + (kritik && i === 3 ? 0.28 : 0.055));
      o.connect(g); g.connect(ctx.destination);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3);
    });
  } catch {}
}
$('io-ses-btn')?.addEventListener('click', () => {
  sesAcik = !sesAcik;
  $('io-ses-btn').textContent = sesAcik ? 'Zar sesi: Açık' : 'Zar sesi: Kapalı';
  $('io-ses-btn').setAttribute('aria-pressed', sesAcik ? 'true' : 'false');
});

function modSec(ai) {
  $('io-panel-hazir').hidden = ai;
  $('io-panel-ai').hidden = !ai;
  $('io-mod-hazir').className = 'btn ' + (ai ? 'btn--secondary' : 'btn--primary');
  $('io-mod-hazir').setAttribute('aria-selected', ai ? 'false' : 'true');
  $('io-mod-ai').className = 'btn ' + (ai ? 'btn--primary' : 'btn--secondary');
  $('io-mod-ai').setAttribute('aria-selected', ai ? 'true' : 'false');
}
$('io-mod-hazir').addEventListener('click', () => modSec(false));
$('io-mod-ai').addEventListener('click', () => modSec(true));

$('io-mikro-bar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-mikro]');
  if (!b) return;
  const sid = b.dataset.mikro;
  const sis = SISTEMLER[sid];
  const atis = sistemZarAt(sid, 5, 2);
  zarSesiCal(atis.vahsiKritik || atis.deger === 20);
  if ($('io-mikro-sonuc')) $('io-mikro-sonuc').innerHTML = `<b>${esc(sis.ad)}:</b> <code>${esc(atis.etiket)}</code> — ${esc(sis.kuralOzet)}`;
});

// Sahneye & sisteme göre NPC / Anlatıcı portresi
function konusanBul(senId, sId, sisId) {
  if (sId === 'son') return { ad: 'Oyun Yöneticisi (Anlatıcı)', rol: 'Final', img: '../../img/portre/npc-anlatici.jpg' };
  if (sisId === 'vampire') {
    if (sId === 'giris') return { ad: 'Gece Muhbiri', rol: 'Beyoğlu · 02:30', img: '../../img/portre/vamp-nosferatu.jpg' };
    if (sId === 'ikilem') return { ad: 'Ölümlü Gazeteci', rol: 'VIP Arka Oda', img: '../../img/portre/vamp-toreador.jpg' };
    if (sId === 'sokak') return { ad: 'Yağmurlu Sokak', rol: 'Taksim Çıkmazı', img: '../../img/portre/vamp-brujah.jpg' };
    return { ad: 'Klan Rakibi', rol: 'Şafak Öncesi', img: '../../img/portre/vamp-tremere.jpg' };
  }
  if (sisId === 'd100') {
    if (sId === 'giris') return { ad: 'Anlatıcı', rol: '1926 · Karadeniz', img: '../../img/portre/npc-anlatici.jpg' };
    return { ad: 'Fenerin Fısıltısı', rol: 'Bilinmeyen', img: '../../img/pd/kara-buyucu.jpg' };
  }
  if (sisId === 'pf2e') return { ad: sId === 'catisma' ? 'Pusu Lideri' : 'Kervan Rehberi', rol: 'Demir Köprü', img: sId === 'catisma' ? '../../img/pd/barbar.jpg' : '../../img/pd/korucu.jpg' };
  if (sisId === 'fate') return { ad: sId === 'giris' ? 'Antik Saatçi' : 'Pelerinli Hırsız', rol: 'Galata', img: sId === 'giris' ? '../../img/portre/npc-hanci.jpg' : '../../img/pd/duzenbaz.jpg' };
  if (senId === 'kis-hani') {
    if (sId === 'giris') return { ad: 'Hancı', rol: 'Kış Gecesi Hanı', img: '../../img/portre/npc-hanci.jpg' };
    if (sId === 'kiler') return { ad: 'Umacı (Gölge)', rol: 'Karanlık Kiler', img: '../../img/pd/kara-buyucu.jpg' };
    if (sId === 'orman') return { ad: 'Oyun Yöneticisi', rol: 'Donmuş Orman', img: '../../img/portre/npc-anlatici.jpg' };
    return { ad: 'Karakoncolos', rol: 'Taş Köprü', img: '../../img/pd/ejderha.jpg' };
  }
  return { ad: 'Oyun Yöneticisi (Anlatıcı)', rol: 'Sahne', img: '../../img/portre/npc-anlatici.jpg' };
}

// Sisteme uygun rol adları (Vampire'da "Savaşçı" yerine gotik roller, CoC'de dedektif rolleri!)
function sistemRolleri(sisId) {
  if (sisId === 'vampire') {
    const adlar = [
      { ad: 'Brujah İsyancı', unvan: 'Gece Kavgacısı · Art by WandererOfBaator', img: '../../img/portre/vamp-brujah.jpg' },
      { ad: 'Nosferatu Gölge', unvan: 'Bilgi Avcısı · Art by DirkH', img: '../../img/portre/vamp-nosferatu.jpg' },
      { ad: 'Tremere Okültist', unvan: 'Kan Büyücüsü · Art by LeksaArt', img: '../../img/portre/vamp-tremere.jpg' },
      { ad: 'Toreador Diplomat', unvan: 'Salon Büyücüsü · Art by WandererOfBaator', img: '../../img/portre/vamp-toreador.jpg' },
    ];
    return ROLLER_DEMO.map((r, i) => ({ ...r, ad: adlar[i].ad, unvan: adlar[i].unvan, gorsel: adlar[i].img }));
  }
  if (sisId === 'd100') {
    const adlar = [
      { ad: 'Eski Denizci', unvan: 'Dayanıklı & Cesur · Art by Lencarol', img: '../../img/portre/coc-denizci.jpg' },
      { ad: 'Özel Dedektif', unvan: 'Gözlemci & Çevik · Art by konkapo00', img: '../../img/portre/coc-dedektif.jpg' },
      { ad: 'Tarih Profesörü', unvan: 'Arşivci & Bilgin · Art by ThresholdArts', img: '../../img/portre/coc-profesor.jpg' },
      { ad: 'Gazeteci', unvan: 'Sorgulayıcı · Art by haselnusskrokant', img: '../../img/portre/coc-gazeteci.jpg' },
    ];
    return ROLLER_DEMO.map((r, i) => ({ ...r, ad: adlar[i].ad, unvan: adlar[i].unvan, gorsel: adlar[i].img }));
  }
  return ROLLER_DEMO;
}

const aiTamBtn = $('ai-tam-ekran');
const aiWrap = $('ai-sahne-wrap');
function aiTamEkranAyarla(acik) {
  if (!aiWrap || !aiTamBtn) return;
  aiWrap.classList.toggle('ai-tam-ekran', acik);
  document.body.style.overflow = acik ? 'hidden' : '';
  aiTamBtn.setAttribute('aria-pressed', acik ? 'true' : 'false');
  aiTamBtn.textContent = acik ? '✕ Sohbetten Çık' : '⛶ Tam Ekran Sohbet';
  if (acik) $('ai-mesaj')?.focus();
}
aiTamBtn?.addEventListener('click', () => aiTamEkranAyarla(!aiWrap.classList.contains('ai-tam-ekran')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && aiWrap?.classList.contains('ai-tam-ekran')) aiTamEkranAyarla(false);
});

const SANATCI_ATIF = {
  'kis-hani': ['Adriaen van Ostade', 'https://commons.wikimedia.org/wiki/File:Adriaen_van_Ostade_015.jpg'],
  'kayip-muhur': ['Yusuf Açar (@yusufacart)', 'https://www.instagram.com/p/C7MEhWrKy9V/'],
  kizkalesi: ['Arnold Böcklin', 'https://commons.wikimedia.org/wiki/File:Arnold_B%C3%B6cklin_-_Die_Toteninsel_V_(Museum_der_bildenden_K%C3%BCnste_Leipzig).jpg'],
  bozkir: ['Yusuf Açar (@yusufacart)', 'https://www.instagram.com/p/C2moWTYKopd/'],
  'pf2e-kopru': ['Carl Blechen', 'https://commons.wikimedia.org/wiki/File:Carl_Blechen_-_Bau_der_Teufelsbr%C3%BCcke_(1833).jpg'],
  'fate-galata': ['NuancedReality (DeviantArt)', 'https://www.deviantart.com/nuancedreality/art/The-Clockwork-Citadel-1276718073'],
  'cthulhu-fener': ['Yusuf Açar (@yusufacart)', 'https://www.instagram.com/p/C_GJKfEqVRn/'],
  'vampire-beyoglu': ['Yusuf Açar (@yusufacart)', 'https://www.instagram.com/p/C5GHkJzKEgj/'],
};

const KESIF_NOKTALARI = {
  'kis-hani': [
    { id: 'ocak', x: 24, y: 32, ad: '🔥 Ocakbaşı', not: 'Külde yanmamış bir demir tılsım buldun — Umacı ateşten çekinir!', esya: '🔥 Demir Tılsım (+2)' },
    { id: 'kapi', x: 72, y: 36, ad: '🗝️ Kiler Kapağı', not: 'Tahtanın altında eski bir han krokisi kazılı; kaçış yolunu gördün.', esya: '🗝️ Kiler Krokisi (+2)' },
  ],
  'kayip-muhur': [
    { id: 'mum', x: 26, y: 34, ad: '🕯️ Balmumu İzi', not: 'Kırmızı mühür balmumunda kırık bir kule simgesi var!', esya: '🕯️ Mühür İzi (+2)' },
    { id: 'defter', x: 70, y: 30, ad: '📜 Lonca Defteri', not: 'Gece nöbetinin değişim saatini öğrendin — tam gece yarısı.', esya: '📜 Nöbet Çizelgesi (+2)' },
  ],
  kizkalesi: [
    { id: 'cipa', x: 25, y: 38, ad: '⚓ Batık Çıpa', not: 'Yosunların arasında gümüş bir denizci pusulası parlıyor.', esya: '🧭 Gümüş Pusula (+2)' },
    { id: 'fener', x: 74, y: 30, ad: '🔦 Kırık Fener', not: 'Yağ haznesi hâlâ dolu; sis içinde yönünü bulmanı kolaylaştırır.', esya: '🔦 Fener Yağı (+2)' },
  ],
  bozkir: [
    { id: 'nal', x: 28, y: 38, ad: '🐴 Nal İzleri', not: 'Taze at izleri doğu geçidine değil, gizli kanyon patikasına dönüyor.', esya: '🧭 Gizli Patika (+2)' },
    { id: 'ocak2', x: 70, y: 32, ad: '🔥 Sönmüş Ocak', not: 'Kervan başının bıraktığı şifreli deri haritayı buldun.', esya: '🗺️ Deri Harita (+2)' },
  ],
  'pf2e-kopru': [
    { id: 'siper', x: 26, y: 34, ad: '⚔️ Pusu Siperi', not: 'Okçuların kör noktasını fark ettin — köprü ayağının gölgesi güvenli!', esya: '🛡️ Taktik Siper (+2)' },
    { id: 'makara', x: 72, y: 32, ad: '⛓️ Halat Makarası', not: 'Eski vinç halatı hâlâ sağlam; tek hamlede yükü bırakabilirsin.', esya: '⛓️ Vinç Halatı (+2)' },
  ],
  'fate-galata': [
    { id: 'cark', x: 28, y: 30, ad: '⚙️ Pirinç Çark', not: 'Saat kulesinin gizli bakım kapağını açan anahtar çark elinde!', esya: '⚙️ Anahtar Çark (+2)' },
    { id: 'durbun', x: 74, y: 34, ad: '🔭 Çatı Dürbünü', not: 'Pelerinli figürün çatıdaki bir sonraki sıçrama noktasını gördün.', esya: '🔭 Gözlem Avantajı (+2)' },
  ],
  'cthulhu-fener': [
    { id: 'gunluk', x: 24, y: 34, ad: '📓 Bekçi Günlüğü', not: 'Son sayfada tek bir uyarı: "Işık sönerse aşağıdan gelen sese bakma!"', esya: '📓 Bekçi Notu (+2)' },
    { id: 'lamba', x: 72, y: 32, ad: '🕯️ Gaz Lambası', not: 'Yedek fitil ve kibrit — karanlık mahzende akıl sağlığını korur.', esya: '🕯️ Gaz Lambası (+2)' },
  ],
  'vampire-beyoglu': [
    { id: 'flas', x: 26, y: 34, ad: '📷 Flaş Kapsülü', not: 'Gazetecinin ikinci bir yedek hafıza kartı taşıdığını fark ettin!', esya: '📷 Yedek Kart İzi (+2)' },
    { id: 'mendil', x: 72, y: 36, ad: '🩸 Kanlı Mendil', not: 'Üzerindeki arma, kulübün gizli arka çıkışının şifresini veriyor.', esya: '🩸 Klan Arması (+2)' },
  ],
};

const ITIBAR_ETIKET = {
  koy: 'Köy', golge: 'Gölge', lonca: 'Lonca', sokak: 'Sokak',
  efsane: 'Efsane', oba: 'Oba', bozkir: 'Bozkır', kervan: 'Kervan',
  taktik: 'Taktik', vicdan: 'Vicdan', bilgi: 'Bilgi', akil: 'Akıl',
  insanlik: 'İnsanlık', saray: 'Saray',
};

const KAYIT_ONEK = 'rpgcommunity-ilk-oyun-kayit-v2:';
const SONLAR_DEPO = 'rpgcommunity-ilk-oyun-sonlar-v2';
const TAMAM_DEPO = 'rpgcommunity-ilk-oyun-tamam-v1';

let senaryoId = 'kis-hani';
let durum = null;
let bekleyenSecim = null;
let bekleyenGecis = false;
let gunlukAcik = false;
let tamamlanan = new Set();
let kesfedilenSonlar = {};

try {
  const k = JSON.parse(localStorage.getItem(TAMAM_DEPO) || '[]');
  if (Array.isArray(k)) tamamlanan = new Set(k);
  const s = JSON.parse(localStorage.getItem(SONLAR_DEPO) || '{}');
  if (s && typeof s === 'object') kesfedilenSonlar = s;
} catch {}

function durumKaydet(d) {
  if (!d) return;
  try { localStorage.setItem(KAYIT_ONEK + d.senaryoId, durumSerilestir(d)); } catch {}
}
function kayitOku(sen) {
  try { return durumYukle(localStorage.getItem(KAYIT_ONEK + sen.id), sen); } catch { return null; }
}
function kayitSil(id) {
  try { localStorage.removeItem(KAYIT_ONEK + id); } catch {}
}

function kesifSesi() {
  const ctx = sesBaglami();
  if (!ctx) return;
  try {
    [520, 740].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, ctx.currentTime + i * 0.08);
      g.gain.setValueAtTime(0.04, ctx.currentTime + i * 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.16);
      o.connect(g); g.connect(ctx.destination);
      o.start(ctx.currentTime + i * 0.08); o.stop(ctx.currentTime + i * 0.08 + 0.18);
    });
  } catch {}
}

function ilerlemeGuncelle() {
  const toplam = Object.keys(SENARYOLAR_DEMO).length;
  const adet = [...tamamlanan].filter((id) => SENARYOLAR_DEMO[id]).length;
  const el = $('io-ilerleme');
  if (el) {
    el.textContent = adet === toplam
      ? `Tüm senaryolar tamamlandı: ${adet} / ${toplam} (5 sistem)`
      : `Tamamlanan senaryolar: ${adet} / ${toplam} (5 sistem)`;
  }
  for (const b of document.querySelectorAll('button[data-senaryo]')) {
    const id = b.dataset.senaryo;
    const adEl = b.querySelector('.vn-sen-kart__ad') || b;
    const temel = b.dataset.etiket || adEl.textContent.replace(/^✓\s*/, '');
    b.dataset.etiket = temel;
    adEl.textContent = tamamlanan.has(id) ? `✓ ${temel}` : temel;
  }
}

function aktifSenaryo() { return SENARYOLAR_DEMO[senaryoId] || SENARYOLAR_DEMO['kis-hani']; }
function aktifSistem() { return SISTEMLER[aktifSenaryo().sistem || '5e'] || SISTEMLER['5e']; }

let parcacikRaf = null;
function parcacikDurdur() { if (parcacikRaf) { cancelAnimationFrame(parcacikRaf); parcacikRaf = null; } }
function parcacikBaslat(canvas, tur) {
  parcacikDurdur();
  if (!canvas || azHareketMi()) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const W = (canvas.width = canvas.clientWidth || 900);
  const H = (canvas.height = canvas.clientHeight || 540);
  const n = tur === 'yagmur' ? 65 : tur === 'kar' ? 48 : 34;
  const pts = Array.from({ length: n }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: tur === 'yagmur' ? 1.2 : 1.2 + Math.random() * 2.2,
    vy: tur === 'yagmur' ? 9 + Math.random() * 5 : tur === 'mesale' ? -(0.6 + Math.random() * 1.4) : 0.4 + Math.random() * 1.1,
    vx: tur === 'yagmur' ? -2.2 : (Math.random() - 0.5) * 0.7,
    a: 0.25 + Math.random() * 0.55,
    ph: Math.random() * 6.28,
  }));
  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.ph += 0.03;
      p.x += p.vx + (tur === 'kar' ? Math.sin(p.ph) * 0.45 : 0);
      p.y += p.vy;
      if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (tur === 'yagmur') {
        ctx.strokeStyle = `rgba(186,230,253,${p.a * 0.55})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 4, p.y + 14); ctx.stroke();
      } else if (tur === 'mesale') {
        ctx.fillStyle = `rgba(251,146,60,${p.a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill();
      } else if (tur === 'kar') {
        ctx.fillStyle = `rgba(241,245,249,${p.a * 0.85})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill();
      } else {
        ctx.fillStyle = `rgba(250,204,21,${p.a * 0.45})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill();
      }
    }
    parcacikRaf = requestAnimationFrame(frame);
  }
  parcacikRaf = requestAnimationFrame(frame);
}

document.addEventListener('click', (e) => {
  const sb = e.target.closest('button[data-senaryo]');
  if (!sb) return;
  senaryoId = sb.dataset.senaryo;
  for (const b of document.querySelectorAll('button[data-senaryo]')) {
    b.classList.toggle('secili', b.dataset.senaryo === senaryoId);
  }
  cizRolSecimi();
});

function d20SvgHtml(deger, { kritik = false, felaket = false, donuyor = false, sistem = '5e' } = {}) {
  const dolgu = kritik ? '#b45309' : felaket ? '#18181b' : '#7f1d1d';
  const kenar = kritik ? '#facc15' : felaket ? '#ef4444' : '#f87171';
  const cls = donuyor
    ? 'vn-zar-don'
    : `vn-d20-at ${kritik ? 'vn-d20--kritik' : felaket ? 'vn-d20--felaket' : ''}`;
  return `<svg class="${cls}" viewBox="0 0 100 100" width="98" height="98" aria-hidden="true">
    <polygon points="50,4 90,26 90,74 50,96 10,74 10,26" fill="${dolgu}" stroke="${kenar}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="50,18 81,70 19,70" fill="rgba(255,255,255,0.06)" stroke="${kenar}" stroke-width="1.4" opacity="0.65"/>
    <line x1="50" y1="4" x2="50" y2="18" stroke="${kenar}" stroke-width="1.3" opacity="0.55"/>
    <line x1="90" y1="26" x2="81" y2="70" stroke="${kenar}" stroke-width="1.2" opacity="0.45"/>
    <line x1="10" y1="26" x2="19" y2="70" stroke="${kenar}" stroke-width="1.2" opacity="0.45"/>
    <line x1="50" y1="96" x2="81" y2="70" stroke="${kenar}" stroke-width="1.2" opacity="0.45"/>
    <line x1="50" y1="96" x2="19" y2="70" stroke="${kenar}" stroke-width="1.2" opacity="0.45"/>
    <text id="${donuyor ? 'vn-zar-sayi' : 'vn-zar-sonuc'}" x="50" y="59" text-anchor="middle" fill="#ffffff" font-family="ui-monospace,monospace" font-size="${sistem === 'd100' ? '24' : '30'}" font-weight="700">${esc(deger)}</text>
  </svg>`;
}

function zarGorselHtml(r) {
  if (r.zarYok) return '';
  if (r.sistem === 'fate' && Array.isArray(r.zarlar)) {
    return `<div class="vn-zar-grup">${r.zarlar.map((v, i) => {
      const sym = v > 0 ? '+' : v < 0 ? '−' : '0';
      const bg = v > 0 ? '#0284c7' : v < 0 ? '#991b1b' : '#27272a';
      return `<span class="vn-kup vn-kup--at" style="background:${bg};animation-delay:${i * 70}ms;">${sym}</span>`;
    }).join('')}</div>`;
  }
  if (r.sistem === 'vampire' && Array.isArray(r.normaller)) {
    const kutu = (n, aclik, i) => `<span class="vn-kup vn-kup--at ${aclik ? 'vn-kup--aclik' : ''} ${n >= 6 ? 'vn-kup--basari' : ''}" style="animation-delay:${i * 55}ms;">${n}</span>`;
    return `<div class="vn-zar-grup" title="Kırmızı zarlar: Açlık Zarları">${r.normaller.map((n, i) => kutu(n, false, i)).join('')}${r.acliklar.map((n, i) => kutu(n, true, r.normaller.length + i)).join('')}</div>`;
  }
  return d20SvgHtml(r.d20 ?? r.toplam, { kritik: r.kritik, felaket: r.felaket, sistem: r.sistem });
}

const SENARYO_SANAT = {
  'kis-hani': '../../img/sanat/yusufacar-anomaly-house.jpg',
  'kayip-muhur': '../../img/sanat/yusufacar-devil-passage.jpg',
  kizkalesi: '../../img/sanat/yusufacar-antik-sutunlar.jpg',
  bozkir: '../../img/sanat/yusufacar-sovalye.jpg',
  'pf2e-kopru': '../../img/sanat/yusufacar-zirh.jpg',
  'fate-galata': '../../img/sanat/yusufacar-evergreen-files.jpg',
  'cthulhu-fener': '../../img/sanat/yusufacar-post-apokaliptik.jpg',
  'vampire-beyoglu': '../../img/sanat/yusufacar-vampir-kalesi.jpg',
};

function cizRolSecimi() {
  durum = null;
  bekleyenSecim = null;
  bekleyenGecis = false;
  gunlukAcik = false;
  const sis = aktifSistem();
  const sen = aktifSenaryo();
  const roller = sistemRolleri(sis.id);
  const kapak = SENARYO_SANAT[senaryoId] || sen.sahneler.giris.gorsel;
  const kayit = kayitOku(sen);
  const toplamSon = Object.values(sen.sahneler).filter((x) => x.bitis || !x.secenekler?.length).length;
  const bulunanSon = (kesfedilenSonlar[sen.id] || []).length;

  const kayitBanner = kayit && !kayit.bitti
    ? `<div class="vn-kayit-serit">
        <span><b>Kayıtlı ilerleme var:</b> ${esc(kayit.rol?.ad || '')} · ${esc(sen.sahneler[kayit.sahneId]?.baslik || kayit.sahneId)} (${kayit.cp}/${kayit.maxCp})</span>
        <div class="btn-row">
          <button type="button" class="btn btn--primary" id="io-kayit-devam">Kaldığın Yerden Devam Et</button>
          <button type="button" class="btn btn--secondary" id="io-kayit-sil">Kaydı Sil</button>
        </div>
      </div>`
    : '';

  $('io-sahne-kutu').innerHTML = `<div class="vn-sahne vn-sahne--secim">
    <img class="vn-arka" src="${esc(kapak)}" alt="${esc(sen.ad)}" width="960" height="540">
    <div class="vn-karartma" aria-hidden="true"></div>
    <div class="vn-katman">
      <div class="vn-ust-bar">
        <span class="vn-sistem-hap" style="--sis-renk:${sis.renk};">${esc(sis.ad)} · Keşfedilen Son: ${bulunanSon}/${toplamSon}</span>
        <span class="t-small" style="opacity:.82;">Art by <a href="https://www.instagram.com/yusufacart/" target="_blank" rel="noopener" style="color:#facc15;text-decoration:underline;">Yusuf Açar (@yusufacart)</a></span>
      </div>
      <div style="margin:auto 0;">
        <h2 style="margin:0 0 6px;font-size:clamp(1.4rem,3vw,2rem);color:#fff;">${esc(sen.ad)}</h2>
        <p style="margin:0 0 var(--s-3);color:rgba(241,239,236,.85);max-width:60ch;">${esc(sis.kuralOzet)}</p>
        ${kayitBanner}
        <div class="vn-rol-grid">
          ${roller.map((r) => `<button type="button" class="vn-rol-kart" data-rol="${esc(r.id)}">
            <div class="vn-rol-kart__ust"><b>${esc(r.ad)}</b><span>${esc(sis.kaynakAd.split(' ')[0])} ${r.cp}</span></div>
            <span class="vn-rol-kart__alt-yazi">${esc(r.unvan.split(' · Art by')[0])}</span>
            <div class="vn-stat-serit">${Object.entries(r.bonus || {}).filter(([, v]) => v > 0).map(([k, v]) => `<span class="vn-stat-hap">${esc((YETENEK_AD[k] || k).slice(0, 3).toUpperCase())} +${v}</span>`).join('')}</div>
          </button>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

function cantaHtml() {
  if (!durum) return '';
  const itibarlar = Object.entries(durum.itibar || {})
    .filter(([, v]) => v !== 0)
    .map(([k, v]) => `<span class="vn-itibar-hap">${esc(ITIBAR_ETIKET[k] || k)}: ${v > 0 ? '+' : ''}${v}</span>`)
    .join('');
  const statlar = `<div class="vn-stat-serit" id="vn-stat-serit">${Object.entries(durum.rol?.bonus || {}).map(([k, v]) =>
    `<span class="vn-stat-hap" data-stat="${esc(k)}">${esc((YETENEK_AD[k] || k).slice(0, 3).toUpperCase())} ${v >= 0 ? '+' : ''}${v}</span>`
  ).join('')}</div>`;

  const esyalar = (durum.envanter || []).map((e) => {
    if (e.tip === 'sifa' || e.tip === 'bonus') {
      return `<button type="button" class="vn-esya" data-esya="${esc(e.id)}" title="${esc(e.aciklama || '')}">${esc(e.ad)}</button>`;
    }
    return `<span class="vn-esya vn-esya--anahtar" title="${esc(e.aciklama || 'İlgili sahnede kendiliğinden etki eder')}">${esc(e.ad)}</span>`;
  }).join('');

  return `<div class="vn-canta" id="vn-canta">${esyalar}${durum.aktifBonus ? `<span class="vn-bonus-rozet">+${durum.aktifBonus} Hazır</span>` : ''}${itibarlar}${statlar}</div>`;
}

function cizSahne() {
  if (!durum) return;
  bekleyenSecim = null;
  bekleyenGecis = false;
  const sen = aktifSenaryo();
  const s = sen.sahneler[durum.sahneId];
  if (!s) return;
  const sis = aktifSistem();
  const bitis = Boolean(durum.bitti || s.bitis || !s.secenekler?.length);

  durumKaydet(durum);

  if (bitis) {
    if (!tamamlanan.has(senaryoId)) {
      tamamlanan.add(senaryoId);
      try { localStorage.setItem(TAMAM_DEPO, JSON.stringify([...tamamlanan])); } catch {}
    }
    const mevcutSonlar = new Set(kesfedilenSonlar[senaryoId] || []);
    mevcutSonlar.add(s.id);
    kesfedilenSonlar[senaryoId] = [...mevcutSonlar];
    try { localStorage.setItem(SONLAR_DEPO, JSON.stringify(kesfedilenSonlar)); } catch {}
    ilerlemeGuncelle();
  }

  const konusan = konusanBul(senaryoId, s.id, sis.id);
  const pct = Math.max(0, Math.round((durum.cp / durum.maxCp) * 100));
  const topAdim = Math.max(4, (sen.adimlar?.length || 6) - 1);
  const mevcutAdim = bitis ? topAdim : (s.adimNo || 1);
  const yolHtml = `<div class="vn-yol" aria-label="Sahne ilerleyişi">${Array.from({ length: topAdim }, (_, i) => {
    const n = i + 1;
    const cls = n < mevcutAdim ? 'gecti' : n === mevcutAdim ? 'aktif' : '';
    return `<span class="vn-yol-nokta ${cls}"></span>${n < topAdim ? '<span class="vn-yol-cizgi"></span>' : ''}`;
  }).join('')}</div>`;

  const toplamSon = Object.values(sen.sahneler).filter((x) => x.bitis || !x.secenekler?.length).length;
  const bulunanSon = (kesfedilenSonlar[sen.id] || []).length;
  const arkaSanat = SENARYO_SANAT[senaryoId] || s.gorsel;

  const secimlerHtml = bitis
    ? `<div class="vn-final-bar">
        <div style="margin-bottom:var(--s-3);padding:12px 14px;border-radius:10px;background:rgba(14,14,18,.9);border:1px solid var(--p-accent);color:#fff;">
          <p class="t-small" style="margin:0 0 4px;color:#facc15;font-weight:700;text-transform:uppercase;letter-spacing:.06em;">${esc(s.sonTip || 'Son')} · Unvan: ${esc(s.sonUnvan || 'Gezgin')} · Keşfedilen Son: ${bulunanSon}/${toplamSon}</p>
          <p style="margin:0;font-size:14px;line-height:1.55;">${esc(s.gmGiris || '')}</p>
          <p class="t-small muted" style="margin:8px 0 0;">İstatistik: ${durum.atisSayisi} zar (${durum.basariSayisi} başarı${durum.kritikSayisi ? `, ${durum.kritikSayisi} kritik` : ''}) · Kalan ${esc(sis.kaynakAd.split(' ')[0])}: ${durum.cp}/${durum.maxCp}</p>
        </div>
        <div class="btn-row">
          ${durum.gecmis.length ? '<button type="button" class="btn btn--secondary" id="io-geri-al">↶ Son Karara Dön</button>' : ''}
          <button type="button" class="btn btn--primary" id="io-sonraki-senaryo">Sıradaki Senaryo</button>
          <button type="button" class="btn btn--secondary" id="io-ai-gec">AI Roleplay\'de Devam Et</button>
          <button type="button" class="btn btn--secondary" id="io-tekrar">Baştan Oyna</button>
        </div>
      </div>`
    : `<div class="vn-secimler">
        ${(s.secenekler || []).map((o, idx) => {
          const k = secenekDurumu(durum, o);
          if (!k.gorunur) return '';
          const temiz = o.etiket.replace(/\s*\([^)]+\)\s*$/, '');
          const etiketSag = o.zarYok ? 'Karar' : (YETENEK_AD[o.yetenek] || '');
          return `<button type="button" class="vn-secim ${k.acik ? '' : 'vn-secim--kilitli'}" data-secim="${esc(o.id)}" data-yetenek="${esc(o.yetenek || '')}" ${k.acik ? '' : 'disabled'}>
            <span class="vn-secim__no">${idx + 1}</span>
            <span class="vn-secim__yazi">${esc(temiz)}${!k.acik ? `<span class="vn-secim__kilit">Kilitli: ${esc(k.neden)}</span>` : ''}</span>
            ${k.otomatikBonus > 0 ? `<span class="vn-secim__avantaj">+${k.otomatikBonus} Avantaj</span>` : ''}
            <span class="vn-secim__etiket">${esc(etiketSag)}</span>
          </button>`;
        }).join('')}
      </div>`;

  $('io-sahne-kutu').innerHTML = `<div class="vn-sahne" id="vn-sahne-kok">
    <img class="vn-arka" src="${esc(arkaSanat)}" alt="${esc(s.baslik)}" width="960" height="540">
    <div class="vn-karartma" aria-hidden="true"></div>
    <div class="vn-katman">
      <div class="vn-ust-bar">
        <div class="vn-oyuncu-hud" id="io-hp-kutu">
          <div class="vn-oyuncu-hud__bilgi">
            <b>${esc(durum.rol.ad)}</b>
            <div class="vn-bar-satir"><span>${esc(sis.kaynakAd)}</span><b id="io-hp-yazi">${durum.cp}/${durum.maxCp}</b></div>
            <div class="io-hp-iz"><div class="io-hp-dolgu" id="io-hp-dolgu" style="width:${pct}%;"></div></div>
          </div>
        </div>
        <div class="vn-sag-hud">
          ${yolHtml}
          <span class="vn-sistem-hap" style="--sis-renk:${sis.renk};">${esc(sis.kisa)} · ${mevcutAdim}/${topAdim}</span>
          ${durum.gecmis.length ? '<button type="button" class="vn-mini-btn" id="io-geri-al" title="Bir önceki sahneye geri dön">↶ Geri</button>' : ''}
          <button type="button" class="vn-mini-btn" id="io-gunluk-btn">Günlük (${durum.gunluk.length})</button>
          <button type="button" class="vn-mini-btn" id="io-tekrar">Baştan</button>
        </div>
      </div>
      ${cantaHtml()}

      <div class="vn-alt-alan">
        <p class="t-small" style="margin:0;text-align:right;opacity:.75;font-size:11px;color:#fff;">Art by <a href="https://www.instagram.com/yusufacart/" target="_blank" rel="noopener" style="color:#facc15;text-decoration:underline;">Yusuf Açar (@yusufacart)</a></p>
        <div class="vn-diyalog vn-diyalog--sade">
          <div class="vn-diyalog__metin">
            <p class="vn-konusan"><b>${esc(s.baslik)}</b> <span>${esc(konusan.rol)}</span></p>
            <p class="vn-yazi" id="vn-diyalog-yazi">${esc(s.metin)}</p>
          </div>
        </div>
        ${secimlerHtml}
      </div>
    </div>
    <div class="vn-zar-katman" id="vn-zar-katman" hidden></div>
    <div class="vn-zar-katman" id="vn-gunluk-katman" hidden></div>
  </div>`;

  parcacikBaslat($('vn-parcacik'), s.atmosfer || 'kar');
}

$('io-sahne-kutu').addEventListener('mouseover', (e) => {
  const b = e.target.closest('button[data-yetenek]');
  if (!b) return;
  for (const h of document.querySelectorAll('#vn-stat-serit .vn-stat-hap')) {
    h.classList.toggle('vurgu', h.dataset.stat === b.dataset.yetenek);
  }
});
$('io-sahne-kutu').addEventListener('mouseout', (e) => {
  if (!e.target.closest('button[data-yetenek]')) return;
  for (const h of document.querySelectorAll('#vn-stat-serit .vn-stat-hap')) h.classList.remove('vurgu');
});

function zarMasasiAc(secim) {
  if (!durum) return;
  if (secim.zarYok) {
    bekleyenSecim = secim;
    zarCozVeGoster();
    return;
  }
  bekleyenSecim = secim;
  const kontrol = secenekDurumu(durum, secim);
  const katman = $('vn-zar-katman');
  const yetAd = YETENEK_AD[secim.yetenek] || 'Yetenek';
  const rolBon = durum.rol.bonus[secim.yetenek] ?? 0;
  const esyaBon = (durum.aktifBonus || 0) + kontrol.otomatikBonus;
  const topBon = rolBon + esyaBon;
  katman.hidden = false;
  katman.innerHTML = `<div class="vn-zar-kart">
    <p class="t-small" style="margin:0;color:#facc15;font-weight:700;letter-spacing:.06em;text-transform:uppercase;">${esc(yetAd)} Sınaması · Hedef ${esc(secim.zd)}</p>
    <p class="vn-zar-durum" style="font-size:1.08rem;">${esc(secim.etiket.replace(/\s*\([^)]+\)\s*$/, ''))}</p>
    <p class="vn-zar-ozet">Karakter: ${rolBon >= 0 ? '+' : ''}${rolBon}${esyaBon ? ` · Eşya/Keşif: +${esyaBon}` : ''} → Toplam ${topBon >= 0 ? '+' : ''}${topBon}</p>
    <div class="btn-row" style="justify-content:center;margin-top:var(--s-2);">
      <button type="button" class="btn btn--primary" id="io-zar-at">Zarı Fırlat (Space)</button>
      <button type="button" class="btn btn--secondary" id="io-zar-iptal">Geri Dön</button>
    </div>
  </div>`;
  $('io-zar-at')?.focus();
}

function zarCozVeGoster() {
  if (!bekleyenSecim || !durum) return;
  const secim = bekleyenSecim;
  bekleyenSecim = null;
  const sen = aktifSenaryo();
  const sisId = aktifSistem().id;
  const sonuc = secenekUygula(sen, durum, secim.id);
  if (sonuc.engellendi) return;

  durum = sonuc.durum;
  const r = sonuc.zarSonuc;

  const bitir = () => {
    bekleyenGecis = true;
    zarSesiCal(r.kritik);

    const hpDolgu = $('io-hp-dolgu');
    if (hpDolgu) hpDolgu.style.width = `${Math.max(0, Math.round((durum.cp / durum.maxCp) * 100))}%`;
    if ($('io-hp-yazi')) $('io-hp-yazi').textContent = `${durum.cp}/${durum.maxCp}`;
    if (r.cpDegisim < 0) {
      const kok = $('vn-sahne-kok');
      kok?.classList.remove('io-hp-darbe', 'vn-sars');
      void kok?.offsetWidth;
      kok?.classList.add('io-hp-darbe', 'vn-sars');
    }

    const hedefSahne = sen.sahneler[durum.sahneId];
    const hedefBitis = Boolean(durum.bitti || hedefSahne?.bitis || !hedefSahne?.secenekler?.length);
    const durumBaslik = r.zarYok
      ? 'Karar Uygulandı'
      : r.kritik ? 'Kritik Başarı!' : r.felaket ? 'Kritik Başarısızlık!' : r.basarili ? 'Başarılı!' : 'Bedelli İlerleme';

    const etkiHtml = r.etkiler?.length
      ? `<div class="vn-etki-satir">${r.etkiler.map((x) => `<span class="vn-etki-hap">${esc(x)}</span>`).join('')}</div>`
      : '';

    const katman = $('vn-zar-katman');
    katman.hidden = false;
    katman.innerHTML = `<div class="vn-zar-kart ${r.basarili ? 'vn-zar-kart--basari' : 'vn-zar-kart--bedel'}">
      ${r.zarYok ? '' : `<div class="vn-zar-sahne">${zarGorselHtml(r)}</div>`}
      <p class="vn-zar-durum">${esc(durumBaslik)}</p>
      <p class="vn-zar-ozet">${esc(r.ozet)}${r.ekBonus ? ` (+${r.ekBonus} Avantaj)` : ''}</p>
      ${etkiHtml}
      <p class="vn-zar-metin">${esc(r.sonucMetin)}</p>
      <div class="btn-row" style="justify-content:center;margin-top:var(--s-3);">
        <button type="button" class="btn btn--primary" id="io-devam">${hedefBitis ? 'Sonucu Gör (Space)' : 'Devam Et (Space)'}</button>
      </div>
    </div>`;
    $('io-devam')?.focus();
  };

  if (r.zarYok || azHareketMi()) { bitir(); return; }
  const katman = $('vn-zar-katman');
  katman.hidden = false;
  katman.innerHTML = `<div class="vn-zar-kart">
    <div class="vn-zar-sahne">${d20SvgHtml('?', { donuyor: true, sistem: sisId })}</div>
    <p class="vn-zar-durum">Zar yuvarlanıyor...</p>
  </div>`;
  let adim = 0;
  const maxD = sisId === 'd100' ? 100 : sisId === 'vampire' ? 10 : sisId === 'fate' ? 3 : 20;
  const t = setInterval(() => {
    adim++;
    const el = $('vn-zar-sayi');
    if (el) el.textContent = sisId === 'fate' ? ['−', '0', '+'][Math.floor(Math.random() * 3)] : String(1 + Math.floor(Math.random() * maxD));
    daktiloSesi();
    if (adim >= 9) { clearInterval(t); bitir(); }
  }, 56);
}

$('io-sahne-kutu').addEventListener('click', (e) => {
  if (e.target.id === 'io-kayit-devam') {
    const kayit = kayitOku(aktifSenaryo());
    if (kayit) { durum = kayit; cizSahne(); }
    return;
  }
  if (e.target.id === 'io-kayit-sil') {
    kayitSil(senaryoId);
    cizRolSecimi();
    return;
  }
  const rb = e.target.closest('button[data-rol]');
  if (rb) {
    const roller = sistemRolleri(aktifSistem().id);
    const secilenRol = roller.find((x) => x.id === rb.dataset.rol);
    durum = durumBaslat(aktifSenaryo(), secilenRol);
    cizSahne();
    return;
  }
  const eb = e.target.closest('button[data-esya]');
  if (eb && durum) {
    const res = esyaKullan(durum, eb.dataset.esya);
    if (res.kullanildi) {
      durum = res.durum;
      durumKaydet(durum);
      kesifSesi();
      cizSahne();
    }
    return;
  }
  if (e.target.id === 'io-geri-al' && durum) {
    const res = geriAl(durum);
    if (res.geriAlindi) {
      durum = res.durum;
      durumKaydet(durum);
      cizSahne();
    }
    return;
  }
  if (e.target.id === 'io-gunluk-btn' && durum) {
    const gk = $('vn-gunluk-katman');
    if (!gk) return;
    gunlukAcik = !gunlukAcik;
    gk.hidden = !gunlukAcik;
    if (gunlukAcik) {
      gk.innerHTML = `<div class="vn-zar-kart" style="text-align:left;">
        <p class="vn-zar-durum" style="margin:0 0 8px;">Macera Günlüğü</p>
        <ul style="margin:0;padding-left:1.2em;display:grid;gap:6px;max-height:240px;overflow-y:auto;font-size:14px;">
          ${durum.gunluk.map((g) => `<li>${esc(g.metin)}${g.etkiler?.length ? ` <span class="muted">(${esc(g.etkiler.join(' · '))})</span>` : ''}</li>`).join('')}
        </ul>
        <div class="btn-row" style="justify-content:flex-end;margin-top:var(--s-3);">
          <button type="button" class="btn btn--primary" id="io-gunluk-kapat">Kapat</button>
        </div>
      </div>`;
    }
    return;
  }
  if (e.target.id === 'io-gunluk-kapat') { gunlukAcik = false; if ($('vn-gunluk-katman')) $('vn-gunluk-katman').hidden = true; return; }
  if (e.target.id === 'io-zar-iptal') { bekleyenSecim = null; if ($('vn-zar-katman')) $('vn-zar-katman').hidden = true; return; }
  if (e.target.id === 'io-zar-at') { zarCozVeGoster(); return; }
  if (e.target.id === 'io-tekrar') { kayitSil(senaryoId); cizRolSecimi(); return; }
  if (e.target.id === 'io-ai-gec') {
    $('ai-sistem').value = aktifSistem().id;
    if (durum?.rol) $('df-karakter').value = `${durum.rol.ad} (${aktifSistem().kisa})`;
    modSec(true);
    return;
  }
  if (e.target.id === 'io-sonraki-senaryo') {
    const anahtarlar = Object.keys(SENARYOLAR_DEMO);
    const idx = anahtarlar.indexOf(senaryoId);
    senaryoId = anahtarlar[(idx + 1) % anahtarlar.length];
    for (const b of document.querySelectorAll('button[data-senaryo]')) {
      b.classList.toggle('secili', b.dataset.senaryo === senaryoId);
    }
    cizRolSecimi();
    return;
  }
  if (e.target.id === 'io-sertifika' && durum?.rol) {
    kartPngIndir({
      baslik: `RPG Community — ${aktifSenaryo().ad}`,
      alt: `Sistem: ${aktifSistem().ad} · Kahraman: ${durum.rol.ad} (${durum.cp}/${durum.maxCp}) · ${durum.atisSayisi} Zar`,
      satirlar: [
        'Bu geceki interaktif macerayı tamamladı.',
        'Sen de ücretsiz dene: rpgcommunity.live',
      ],
      dosyaAdi: `${senaryoId}-macera-kartim.png`,
    });
    return;
  }
  if (e.target.id === 'io-devam' && bekleyenGecis) { cizSahne(); return; }

  const sb = e.target.closest('button[data-secim]');
  if (!sb || !durum || bekleyenGecis || bekleyenSecim || sb.disabled) return;
  const s = aktifSenaryo().sahneler[durum.sahneId];
  const secim = s?.secenekler.find((x) => x.id === sb.dataset.secim);
  if (!secim) return;
  zarMasasiAc(secim);
});

document.addEventListener('keydown', (e) => {
  if ($('io-panel-hazir')?.hidden) return;
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) return;
  if (e.key === ' ' || e.key === 'Enter') {
    if (bekleyenSecim) { e.preventDefault(); zarCozVeGoster(); return; }
    if (bekleyenGecis) { e.preventDefault(); cizSahne(); return; }
  }
  if (['1', '2', '3', '4'].includes(e.key) && durum && !bekleyenSecim && !bekleyenGecis) {
    const btns = document.querySelectorAll('#io-sahne-kutu button[data-secim]:not([disabled])');
    const hedef = btns[Number(e.key) - 1];
    if (hedef) { e.preventDefault(); hedef.click(); }
  }
});

ilerlemeGuncelle();
cizRolSecimi();

// ---- Mod 2: Tam Hafızalı BYOK AI Roleplay GM (Gemini 1M / Groq / OpenAI / OpenRouter / Worker)
const AI_DEPO = 'rpgcommunity-ai-rp-v2';
const KEY_DEPO = 'rpgcommunity-ai-key-v2';
let aiGecmis = [];
let ttsAcik = false;
let bestiyerOzet = '';

fetch('../../data/gunun-varliklari.json').then((r) => (r.ok ? r.json() : [])).then((d) => {
  if (Array.isArray(d) && d.length) {
    bestiyerOzet = d.slice(0, 20).map((v) => `${v.ad} (${v.mitoloji}, CR ${v.zorluk}): ${v.ozet}`).join('\n');
  }
}).catch(() => {});

function defterOku() {
  return {
    karakter: $('df-karakter')?.value.trim() || 'İsimsiz Gezgin',
    durum: $('df-durum')?.value.trim() || 'CP 12/12',
    envanter: $('df-envanter')?.value.trim() || '',
    notlar: $('df-notlar')?.value.trim() || '',
  };
}

function aiKaydet() {
  try {
    localStorage.setItem(AI_DEPO, JSON.stringify({
      sistem: $('ai-sistem').value,
      saglayici: $('ai-saglayici').value,
      defter: defterOku(),
      gecmis: aiGecmis,
    }));
  } catch {}
}

function aiGuncelleSayac() {
  const tur = Math.ceil(aiGecmis.length / 2);
  if ($('ai-tur-sayac')) $('ai-tur-sayac').textContent = `Tam Hafıza Aktif · ${tur} tur (${aiGecmis.length} mesaj)`;
}

function aiLogCiz() {
  const log = $('ai-log');
  if (!aiGecmis.length) {
    log.innerHTML = '<p class="muted" style="margin:0;">Yukarıdan bir hızlı şablon veya sistem seçip <b>Maceraya Başla</b> düğmesine bas (veya <b>Anahtarsız Kopyala</b> ile kendi ChatGPT/Gemini sohbetine aktar).</p>';
    aiGuncelleSayac();
    return;
  }
  log.innerHTML = aiGecmis.map((m) => {
    const sen = m.rol === 'user';
    const av = sen ? '../../img/portre/savasci.jpg' : '../../img/portre/npc-anlatici.jpg';
    return `<div class="ai-balon ${sen ? 'ai-balon--sen' : ''}">
      <img class="ai-balon__av" src="${av}" alt="" width="36" height="36">
      <div><p class="t-small muted" style="margin:0 0 4px;"><b>${sen ? esc(defterOku().karakter.split('—')[0].trim() || 'Sen') : 'Oyun Yöneticisi (AI GM)'}</b></p><p style="margin:0;white-space:pre-wrap;line-height:1.58;">${esc(m.metin)}</p></div>
    </div>`;
  }).join('');
  log.scrollTop = log.scrollHeight;
  aiGuncelleSayac();
}

const AI_PRESETLER = {
  han: { sis: '5e', kar: 'Kaya — Gezgin Savaşçı', dur: 'CP 12/12 · Zırh 15', env: 'Uzun kılıç, meşale, 15 altın, eski mühür', not: 'Kış fırtınasında yol hanına sığındın; kilerden garip tırmalama sesleri geliyor.' },
  beyoglu: { sis: 'vampire', kar: 'Selin — Toreador Diplomat', dur: 'İnsanlık 7 · Açlık 2', env: 'Şifreli telefon, VIP kulüp kartı, gümüş çakmak', not: 'Saat 02:30, Beyoğlu. Bir gazeteci Maskeli Balo\'yu bozacak fotoğrafı çekti.' },
  fener: { sis: 'd100', kar: 'Orhan — 1926 Özel Dedektif', dur: 'CP 11/11 · Akıl Sağlığı 65', env: 'Gaz lambası, not defteri, altıpatlar', not: '1926 sonbaharı, Karadeniz. Fırtınada sönen fenerin bekçisi üç gündür kayıp.' },
  ulke: { sis: 'ulke', kar: 'Başvekil — Anadolu Konseyi', dur: 'Hazine: Orta · Ordu: Hazır', env: 'Devlet mührü, gizli telgraf şifresi', not: '1914 yazı. Sınırda gerilim yükselirken iki büyük güçten aynı gece gizli elçi geldi.' },
};
$('ai-preset-bar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-preset]');
  if (!b) return;
  const p = AI_PRESETLER[b.dataset.preset];
  if (!p) return;
  $('ai-sistem').value = p.sis;
  $('df-karakter').value = p.kar;
  $('df-durum').value = p.dur;
  $('df-envanter').value = p.env;
  $('df-notlar').value = p.not;
  saglayiciUiGuncelle();
  $('ai-durum').textContent = `Şablon yüklendi: ${b.querySelector('b')?.textContent}. Maceraya Başla'ya bas!`;
});
$('ai-hizli-bar')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-hizli]');
  if (!b || !$('ai-mesaj')) return;
  $('ai-mesaj').value = b.dataset.hizli;
  $('ai-mesaj').focus();
});

function sesliOku(metin) {
  if (!ttsAcik || !('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(metin);
    u.lang = 'tr-TR';
    speechSynthesis.speak(u);
  } catch {}
}

const KEY_LINKLER = {
  gemini: ['https://aistudio.google.com/apikey', 'Ücretsiz anahtar al (10 sn)'],
  groq: ['https://console.groq.com/keys', 'Ücretsiz anahtar al (10 sn)'],
  grok: ['https://console.x.ai/', 'xAI anahtarı al (API kredisi gerekir)'],
  openrouter: ['https://openrouter.ai/keys', 'OpenRouter anahtarı al'],
};
function saglayiciUiGuncelle() {
  const s = $('ai-saglayici').value;
  $('ai-worker-alan').hidden = s !== 'worker';
  $('ai-key-alan').hidden = s === 'worker';
  if (AI_SAGLAYICILAR[s]) $('ai-key').placeholder = AI_SAGLAYICILAR[s].keyIpucu;
  if ($('ai-key-link') && KEY_LINKLER[s]) {
    $('ai-key-link').href = KEY_LINKLER[s][0];
    $('ai-key-link').textContent = KEY_LINKLER[s][1];
  }
  for (const b of document.querySelectorAll('#ai-sag-hap button[data-ai-sag]')) {
    const ok = b.dataset.aiSag === s;
    b.classList.toggle('secili', ok);
    b.setAttribute('aria-selected', ok ? 'true' : 'false');
  }
  const sis = $('ai-sistem').value;
  for (const b of document.querySelectorAll('#ai-sis-hap button[data-ai-sis]')) {
    const ok = b.dataset.aiSis === sis;
    b.className = 'btn ' + (ok ? 'btn--primary' : 'btn--secondary');
    b.setAttribute('aria-selected', ok ? 'true' : 'false');
  }
}
$('ai-sag-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-ai-sag]'); if (!b) return;
  $('ai-saglayici').value = b.dataset.aiSag;
  saglayiciUiGuncelle();
});
$('ai-sis-hap')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-ai-sis]'); if (!b) return;
  $('ai-sistem').value = b.dataset.aiSis;
  saglayiciUiGuncelle();
});
$('ai-saglayici')?.addEventListener('change', saglayiciUiGuncelle);

try {
  const k = JSON.parse(localStorage.getItem(KEY_DEPO) || '{}');
  if (k.key) $('ai-key').value = k.key;
  if (k.worker) $('ai-worker').value = k.worker;
  const saved = JSON.parse(localStorage.getItem(AI_DEPO) || 'null');
  if (saved) {
    if (saved.sistem) $('ai-sistem').value = saved.sistem;
    if (saved.saglayici && AI_SAGLAYICILAR[saved.saglayici]) $('ai-saglayici').value = saved.saglayici;
    if (saved.defter) {
      $('df-karakter').value = saved.defter.karakter || '';
      $('df-durum').value = saved.defter.durum || '';
      $('df-envanter').value = saved.defter.envanter || '';
      $('df-notlar').value = saved.defter.notlar || '';
    }
    if (Array.isArray(saved.gecmis)) aiGecmis = saved.gecmis;
  }
} catch {}
saglayiciUiGuncelle();
aiLogCiz();

const urlKar = new URLSearchParams(location.search).get('karakter');
if (urlKar) {
  $('df-karakter').value = urlKar;
  modSec(true);
}

async function aiGonder(metin) {
  const saglayici = $('ai-saglayici').value;
  const anahtar = $('ai-key').value.trim();
  const workerUrl = $('ai-worker').value.trim();
  try { localStorage.setItem(KEY_DEPO, JSON.stringify({ key: anahtar, worker: workerUrl })); } catch {}
  aiGecmis.push({ rol: 'user', metin });
  aiLogCiz();
  $('ai-gonder').disabled = true;
  const durumYaz = (m) => { if ($('ai-durum')) $('ai-durum').textContent = m; if ($('ai-sohbet-durum')) $('ai-sohbet-durum').textContent = m; };
  durumYaz('AI GM sahneyi yazıyor...');
  try {
    const TEMPO_NOT = {
      dengeli: 'Tempo: Dengeli keşif, diyalog ve çatışma.',
      hikaye: 'Tempo: Hikâye ve karakter etkileşimi odaklı, dramatik ama adil.',
      savas: 'Tempo: Taktiksel çatışma ve yüksek gerilim odaklı.',
      gunluk: 'Tempo: Sakin han/kasaba yaşamı, zanaat ve ilişkiler odaklı.',
    };
    const tempoEk = `\n${TEMPO_NOT[$('ai-tempo')?.value] || TEMPO_NOT.dengeli} Başarısızlık ihtimali olan eylemlerde oyuncudan görünür ZD (5–30) ile zar iste.`;
    const sistemTalimati = sistemTalimatiKur({
      sistemId: $('ai-sistem').value,
      defter: defterOku(),
      bestiyerBaglam: $('ai-bestiyer-ek').checked ? bestiyerOzet : '',
    }) + tempoEk;
    const yanit = await aiYanitAl({ saglayici, anahtar, workerUrl, sistemTalimati, gecmis: aiGecmis });
    aiGecmis.push({ rol: 'assistant', metin: yanit });
    aiKaydet();
    aiLogCiz();
    sesliOku(yanit);
    durumYaz('Sıra sende.');
  } catch (err) {
    aiGecmis.pop();
    aiLogCiz();
    durumYaz(`Hata: ${err.message}`);
  } finally {
    $('ai-gonder').disabled = false;
  }
}

$('ai-ayar-form')?.addEventListener('submit', (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  aiGecmis = [];
  aiKaydet();
  const sis = $('ai-sistem').options[$('ai-sistem').selectedIndex]?.text || 'FRP';
  aiGonder(`Merhaba GM! ${sis} sistemiyle yeni bir macera başlatmak istiyorum. Karakterim: ${defterOku().karakter}. Bana atmosferik bir açılış sahnesi ve 3 seçenek sun.`);
});

$('ai-geri-al')?.addEventListener('click', () => {
  if (!aiGecmis.length) return;
  if (aiGecmis[aiGecmis.length - 1].rol === 'assistant') aiGecmis.pop();
  if (aiGecmis.length && aiGecmis[aiGecmis.length - 1].rol === 'user') aiGecmis.pop();
  aiKaydet();
  aiLogCiz();
  if ($('ai-sohbet-durum')) $('ai-sohbet-durum').textContent = 'Son tur geri alındı — farklı bir hamle deneyebilirsin.';
});

$('ai-sohbet-form')?.addEventListener('submit', (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  const m = $('ai-mesaj').value.trim();
  if (!m) return;
  $('ai-mesaj').value = '';
  aiGonder(m);
});

$('ai-d20')?.addEventListener('click', () => {
  const sid = $('ai-sistem').value === 'ulke' ? '5e' : $('ai-sistem').value;
  const z = sistemZarAt(sid, 5, 2);
  zarSesiCal(z.vahsiKritik || z.deger === 20);
  const me = $('ai-mesaj');
  me.value = (me.value.trim() ? me.value.trim() + ' ' : '') + `[Gerçek zar (${sid}): ${z.etiket}]`;
  me.focus();
});

$('ai-paket-kopyala')?.addEventListener('click', async () => {
  const paket = kopyalaPaketiKur({ sistemId: $('ai-sistem').value, defter: defterOku(), gecmis: aiGecmis });
  try {
    await navigator.clipboard.writeText(paket);
    $('ai-durum').textContent = 'Oyun paketi panoya kopyalandı! ChatGPT, Claude veya Gemini sohbetine yapıştırıp oynayabilirsin.';
  } catch {
    $('ai-durum').textContent = 'Pano izni yok.';
  }
});

$('ai-tts-btn')?.addEventListener('click', () => {
  ttsAcik = !ttsAcik;
  if (!ttsAcik && 'speechSynthesis' in window) speechSynthesis.cancel();
  $('ai-tts-btn').textContent = ttsAcik ? 'Sesli Okuma: Açık' : 'Sesli Okuma: Kapalı';
  $('ai-tts-btn').setAttribute('aria-pressed', ttsAcik ? 'true' : 'false');
});

$('ai-md-indir')?.addEventListener('click', () => {
  mdIndir('ai-rp-gunlugum.md', hikayeMarkdownKur({ sistemId: $('ai-sistem').value, defter: defterOku(), gecmis: aiGecmis }));
  $('ai-durum').textContent = 'ai-rp-gunlugum.md indirildi.';
});

$('ai-json-indir')?.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ sistem: $('ai-sistem').value, defter: defterOku(), gecmis: aiGecmis }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'ai-rp-yedek.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  $('ai-durum').textContent = 'ai-rp-yedek.json indirildi.';
});
