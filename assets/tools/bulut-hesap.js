// İsteğe bağlı Discord & Google ile Giriş + RPG Oyuncu Profili + Seviye/XP + Otomatik Bulut Eşitleme (Supabase Auth + RLS)
import { SUPABASE_URL, SUPABASE_ANON_KEY, bulutHazir } from './bulut-ayar.js';
import { yasalLogGonder, hesapSilIstegi, icerikBildirButonuKur, discordAvatarYenileIstegi } from './hukuk-uyum.js?v=2';

const STIL_ID = 'bh-stil';
export const PROFIL_ANAHTAR = 'rpgcommunity-oyuncu-profili-v1';
export const DISCORD_UYE_ANAHTAR = 'rpgcommunity-discord-uye-v1';
export const DISCORD_GUILD_ID = '758990269684121631';
export const ARCANE_URL = 'https://arcane.bot/leaderboard/758990269684121631';
export const ESITLENECEK_ANAHTARLAR = [
  PROFIL_ANAHTAR,
  DISCORD_UYE_ANAHTAR,
  'rpgc.karakter.v1',
  'rpgcommunity-canta-v1',
  'rpgcommunity-buyu-kitabi-v1',
  'rpgcommunity-kulliyat-profil-v1',
  'rpgcommunity-bestiyer-deste-v1',
  'rpgcommunity-fav-araclar-v1',
  'rpgcommunity-oturumlar-v1',
  'rpgcommunity-oyuncu-notu-v1',
  'rpgcommunity-solo-v1',
];
export const ROLLER = ['Oyuncu', 'Oyun Yöneticisi (GM)', 'Hem Oyuncu Hem GM', 'Text RP Yazarı'];
export const SISTEMLER = ['D&D 5e', 'Pathfinder 2e', 'Call of Cthulhu', 'Vampire V5', 'Fate Condensed', 'Cairn (OSR)', 'Text RP'];
const UNVANLAR = [
  'Han Yolcusu', 'Çırak Maceracı', 'Kâşif', 'Zindan Rehberi', 'Kıdemli Maceracı',
  'Usta Anlatıcı', 'Efsanevi Kahraman', 'Diyar Koruyucusu', 'Kadim Bilge', 'Masa Efsanesi',
];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const okuJson = (k, varsayilan) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v ?? varsayilan; } catch { return varsayilan; } };

function kokBul() {
  const sc = document.querySelector('script[data-kok]');
  return sc?.dataset.kok || '';
}

function stilEkle() {
  if (typeof document === 'undefined' || document.getElementById(STIL_ID)) return;
  const s = document.createElement('style');
  s.id = STIL_ID;
  s.textContent = `
.bh-nav-btn{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;min-height:38px;border-radius:999px;border:1px solid var(--line,rgba(255,255,255,.18));background:color-mix(in srgb,var(--p-surface,#1a1a1a) 88%,transparent);color:var(--p-ink,#f1efec);font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;transition:border-color .15s,background .15s}
.bh-nav-btn:hover{border-color:var(--p-accent,#e4002b)}
.bh-nav-btn img{width:22px;height:22px;border-radius:999px;object-fit:cover}
.bh-mobil-btn{display:none}
@media(max-width:1023px){.nav:not(.is-open) .nav__actions{display:none!important}.bh-mobil-btn{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;padding:0;border-radius:999px;border:1px solid rgba(228,0,43,.55);background:rgba(228,0,43,.14);color:var(--p-ink,#f1efec);cursor:pointer;flex:none;margin-left:auto}.bh-mobil-btn img{width:28px;height:28px;border-radius:999px;object-fit:cover}.nav__bar:has(.bh-mobil-btn) .mobil-ara-btn,.nav__bar:has(.bh-mobil-btn) .nav__toggle{margin-left:0}.nav.is-open .nav__actions>.bh-nav-btn{width:100%;justify-content:center;height:46px;font-size:15px}.nav.is-open .nav__actions>#canta-nav-btn,.nav.is-open .nav__actions>.nav-ara-btn{display:none!important}}
.bh-modal{position:fixed;inset:0;z-index:9995;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.72);backdrop-filter:blur(6px)}
.bh-modal.acik{display:flex}
.bh-kutu{width:min(520px,100%);max-height:90vh;overflow-y:auto;padding:22px 24px;border-radius:16px;border:1px solid var(--line,rgba(255,255,255,.16));background:var(--p-surface,#18181b);color:var(--p-ink,#f1efec);box-shadow:0 24px 60px rgba(0,0,0,.55);display:flex;flex-direction:column;gap:14px}
.bh-ust{display:flex;align-items:center;justify-content:space-between;gap:10px}
.bh-ust h2{margin:0;font-size:18px}
.bh-kapat{width:34px;height:34px;border-radius:8px;border:1px solid rgba(255,255,255,.14);background:transparent;color:inherit;font-size:18px;cursor:pointer}
.bh-saglayici{display:flex;flex-direction:column;gap:10px}
.bh-oauth{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:11px 16px;min-height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.16);font-weight:700;font-size:14px;cursor:pointer;transition:transform .12s,filter .15s}
.bh-oauth:hover{filter:brightness(1.08);transform:translateY(-1px)}
.bh-oauth--discord{background:#5865F2;color:#fff;border-color:#5865F2}
.bh-oauth--google{background:#fff;color:#18181b;border-color:#e5e7eb}
.bh-profil{display:flex;align-items:center;gap:14px;padding:14px;border-radius:14px;background:linear-gradient(135deg,rgba(228,0,43,.14),rgba(255,255,255,.03));border:1px solid rgba(228,0,43,.32)}
.bh-profil img{width:52px;height:52px;border-radius:999px;object-fit:cover;border:2px solid var(--p-accent,#e4002b)}
.bh-xp-bar{height:7px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden;margin-top:6px}
.bh-xp-dolgu{height:100%;background:linear-gradient(90deg,#e4002b,#f59e0b);transition:width .35s ease}
.bh-statlar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
@media(max-width:480px){.bh-statlar{grid-template-columns:repeat(2,minmax(0,1fr))}}
.bh-stat{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);text-decoration:none;color:inherit;transition:border-color .15s,transform .12s}
.bh-stat:hover{border-color:var(--p-accent,#e4002b);transform:translateY(-1px)}
.bh-stat b{font:800 18px/1.1 var(--font-mono,monospace);color:var(--p-ink,#f1efec)}
.bh-stat span{font-size:11.5px;color:var(--p-muted,#a6a29d)}
.bh-rozetler{display:flex;flex-wrap:wrap;gap:6px}
.bh-rozet{font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;border:1px solid rgba(34,197,94,.4);background:rgba(34,197,94,.12);color:#bbf7d0}
.bh-rozet.kilitli{border-color:rgba(255,255,255,.1);background:rgba(255,255,255,.03);color:var(--p-muted,#a6a29d);opacity:.65}
.bh-form{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:480px){.bh-form{grid-template-columns:1fr}}
.bh-form label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--p-muted,#a6a29d)}
.bh-form label.tam{grid-column:1 / -1}
.bh-form select,.bh-form input{min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.3);color:var(--p-ink,#f1efec);font-size:13px}
.bh-durum{font-size:12.5px;color:var(--p-muted,#a6a29d);margin:0;min-height:18px}
.bh-islem{display:flex;flex-wrap:wrap;gap:8px}
.bh-islem button,.bh-islem a{flex:1 1 118px;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;padding:9px 11px;min-height:38px;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;box-sizing:border-box}
.bh-islem .ana{background:var(--p-accent,#e4002b);border-color:var(--p-accent,#e4002b);color:#fff}
.bh-islem button:hover,.bh-islem a:hover{border-color:var(--p-accent,#e4002b)}
.bh-islem .bh-tehlike:hover{border-color:#ef4444;color:#f87171}
@media print{.bh-nav-btn,.bh-modal{display:none!important}}
`;
  document.head.appendChild(s);
}

const USER_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
const DISCORD_SVG = '<svg width="20" height="16" viewBox="0 0 127.14 96.36" fill="currentColor" aria-hidden="true"><path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/></svg>';
const GOOGLE_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.2C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l4 3.1c.9-2.9 3.6-5 6.8-5z"/></svg>';

let sb = null;
let kullanici = null;
let modal = null;
let navBtn = null;
let mobilNavBtn = null;
let otoZaman = null;
let yerelKancaKuruldu = false;
const dinleyiciler = new Set();

function bildir() { for (const fn of dinleyiciler) { try { fn(kullanici); } catch {} } }
export function bulutDurumDinle(fn) { dinleyiciler.add(fn); fn(kullanici); return () => dinleyiciler.delete(fn); }
export function aktifKullanici() { return kullanici; }

export const AVATARLAR = [
  { id: '', ad: 'Hesap / Baş harf' },
  { id: 'img/sanat/efe-avatar.png', ad: "Discord üyemiz Efe'nin Çizimi" },
  { id: 'img/sanat/vexmoor-goz.jpg', ad: 'Mistik Göz (Vexmoor)' },
  { id: 'img/sanat/vexmoor-alev.jpg', ad: 'Alev Büyücüsü (Vexmoor)' },
  { id: 'img/sanat/vexmoor-yildiz.jpg', ad: 'Yıldız Büyücüsü (Vexmoor)' },
  { id: 'img/sanat/vexmoor-hilal.jpg', ad: 'Hilal Muhafızı (Vexmoor)' },
  { id: 'img/sanat/vexmoor-portre.jpg', ad: 'Kızıl Gözlü Portre (Vexmoor)' },
  { id: 'img/sanat/vexmoor-balik.png', ad: 'Kızıl Balık (Vexmoor)' },
  { id: 'img/sanat/yusufacar-sovalye.jpg', ad: 'Şövalye (Yusuf Açar)' },
  { id: 'img/sanat/yusufacar-zirh.jpg', ad: 'Savaşçı (Yusuf Açar)' },
  { id: 'img/sanat/yusufacar-demon.jpg', ad: 'Büyübağlı (Yusuf Açar)' },
];

export function profilOku() {
  const p = okuJson(PROFIL_ANAHTAR, {});
  const gecerliAv = AVATARLAR.some((a) => a.id === p.avatar) ? p.avatar : '';
  return {
    rol: ROLLER.includes(p.rol) ? p.rol : ROLLER[0],
    sistem: SISTEMLER.includes(p.sistem) ? p.sistem : SISTEMLER[0],
    not: String(p.not || '').slice(0, 120),
    avatar: gecerliAv,
  };
}

export function profilYaz(yeni) {
  const mevcut = profilOku();
  const av = yeni.avatar !== undefined ? (AVATARLAR.some((a) => a.id === yeni.avatar) ? yeni.avatar : '') : mevcut.avatar;
  const temiz = {
    rol: ROLLER.includes(yeni.rol) ? yeni.rol : mevcut.rol,
    sistem: SISTEMLER.includes(yeni.sistem) ? yeni.sistem : mevcut.sistem,
    not: yeni.not !== undefined ? String(yeni.not || '').trim().slice(0, 120) : mevcut.not,
    avatar: av,
  };
  try { localStorage.setItem(PROFIL_ANAHTAR, JSON.stringify(temiz)); } catch {}
  navGuncelle();
  return temiz;
}

export function istatistikTopla() {
  const kar = okuJson('rpgc.karakter.v1', []);
  const canta = okuJson('rpgcommunity-canta-v1', []);
  const buyu = okuJson('rpgcommunity-buyu-kitabi-v1', []);
  const kul = okuJson('rpgcommunity-kulliyat-profil-v1', {});
  const deste = okuJson('rpgcommunity-bestiyer-deste-v1', []);
  const fav = okuJson('rpgcommunity-fav-araclar-v1', []);
  const oturum = okuJson('rpgcommunity-oturumlar-v1', []);
  const oynanan = Object.values(kul || {}).filter((v) => v === 'oynadim').length;
  const istek = Object.values(kul || {}).filter((v) => v === 'listem').length;
  return {
    karakter: Array.isArray(kar) ? kar.length : 0,
    canta: Array.isArray(canta) ? canta.length : 0,
    buyu: Array.isArray(buyu) ? buyu.length : 0,
    oynanan, istek,
    deste: Array.isArray(deste) ? deste.length : 0,
    fav: Array.isArray(fav) ? fav.length : 0,
    oturum: Array.isArray(oturum) ? oturum.length : 0,
  };
}

export function discordUyeOku() {
  const d = okuJson(DISCORD_UYE_ANAHTAR, null);
  return d && typeof d === 'object' ? d : null;
}

export async function discordSunucuSenkron(providerToken) {
  if (!providerToken) return null;
  try {
    const r = await fetch(`https://discord.com/api/v10/users/@me/guilds/${DISCORD_GUILD_ID}/member`, {
      headers: { Authorization: 'Bearer ' + providerToken },
    });
    if (!r.ok) {
      if (r.status === 404) {
        const veri = { uye: false, guncelleme: new Date().toISOString() };
        try { localStorage.setItem(DISCORD_UYE_ANAHTAR, JSON.stringify(veri)); } catch {}
        bildir();
        return veri;
      }
      return null;
    }
    const m = await r.json();
    const veri = {
      uye: true,
      nick: m.nick || m.user?.global_name || m.user?.username || '',
      katilim: m.joined_at || '',
      roller: Array.isArray(m.roles) ? m.roles : [],
      guncelleme: new Date().toISOString(),
    };
    try { localStorage.setItem(DISCORD_UYE_ANAHTAR, JSON.stringify(veri)); } catch {}
    bildir();
    return veri;
  } catch {
    return null;
  }
}

export function seviyeHesapla(st, girisli = !!kullanici) {
  const dUye = discordUyeOku();
  const discordBonus = dUye?.uye ? 60 + Math.min(200, (dUye.roller?.length || 0) * 15) : 0;
  const xp = (girisli ? 50 : 0) + discordBonus + st.karakter * 40 + st.buyu * 10 + st.canta * 15 + st.oynanan * 15 + st.deste * 20 + st.fav * 10 + st.oturum * 30;
  const seviye = Math.min(20, 1 + Math.floor(xp / 100));
  const yuzde = seviye >= 20 ? 100 : xp % 100;
  const unvan = UNVANLAR[Math.min(UNVANLAR.length - 1, Math.floor((seviye - 1) / 2))];
  return { xp, seviye, yuzde, unvan };
}

export function rozetlerHesapla(st, girisli = !!kullanici) {
  const sv = seviyeHesapla(st, girisli);
  return [
    { ad: 'Bulut Kaşifi', acik: girisli, ikon: 'img/sanat/madalya-6.png' },
    { ad: 'Kahraman Kurucu', acik: st.karakter >= 1, ikon: 'img/sanat/madalya-1.png' },
    { ad: 'Büyücü Çırağı', acik: st.buyu >= 3, ikon: 'img/sanat/madalya-7.png' },
    { ad: 'Hazırlıklı Masa', acik: st.canta >= 3, ikon: 'img/sanat/madalya-2.png' },
    { ad: 'RPG Gurmesi', acik: st.oynanan >= 5, ikon: 'img/sanat/madalya-5.png' },
    { ad: 'Canavar Avcısı', acik: st.deste >= 2, ikon: 'img/sanat/madalya-4.png' },
    { ad: 'Araç Ustası', acik: st.fav >= 3, ikon: 'img/sanat/madalya-3.png' },
    { ad: 'Kıdemli Maceracı', acik: sv.seviye >= 5, ikon: 'img/sanat/madalya-8.png' },
  ];
}

export function discordProfilMetni() {
  const meta = kullanici?.user_metadata || {};
  const ad = meta.full_name || meta.name || meta.preferred_username || 'RPG Oyuncusu';
  const pr = profilOku();
  const st = istatistikTopla();
  const sv = seviyeHesapla(st);
  const roz = rozetlerHesapla(st).filter((r) => r.acik).map((r) => r.ad);
  return [
    `**${ad}** · Seviye ${sv.seviye} ${sv.unvan} (${sv.xp} XP)`,
    `Rol: ${pr.rol} · Favori Sistem: ${pr.sistem}`,
    pr.not ? `> "${pr.not}"` : '',
    `Karakter: ${st.karakter} · Büyü Kitabı: ${st.buyu} · Masa Çantam: ${st.canta} · Oynanan RPG: ${st.oynanan} · Bestiyer Deste: ${st.deste}`,
    roz.length ? `Rozetler: ${roz.join(', ')}` : '',
    'https://rpgcommunity.live/profil/',
  ].filter(Boolean).join('\n');
}

function yerelPaketle() {
  const veri = {};
  for (const k of ESITLENECEK_ANAHTARLAR) {
    try {
      const ham = localStorage.getItem(k);
      if (ham !== null) veri[k] = JSON.parse(ham);
    } catch {}
  }
  return veri;
}

function yereleYaz(veri) {
  if (!veri || typeof veri !== 'object') return 0;
  let n = 0;
  for (const k of ESITLENECEK_ANAHTARLAR) {
    if (veri[k] !== undefined) {
      try { Storage.prototype.setItem.call(localStorage, k, JSON.stringify(veri[k])); n++; } catch {}
    }
  }
  return n;
}

const b64uEnc = (bytes) => {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const b64uDec = (str) => {
  const s = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = s + '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob(pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};

export async function buildKoduUret() {
  const veri = yerelPaketle();
  if (!Object.keys(veri).length) return { ok: false, mesaj: 'Henüz kaydedilmiş karakter, büyü, çanta veya profil verin yok.' };
  const raw = new TextEncoder().encode(JSON.stringify(veri));
  if (typeof CompressionStream !== 'undefined') {
    const cs = new CompressionStream('deflate-raw');
    const w = cs.writable.getWriter();
    w.write(raw);
    w.close();
    const buf = await new Response(cs.readable).arrayBuffer();
    return { ok: true, kod: 'RPGC1-' + b64uEnc(new Uint8Array(buf)), gruplar: Object.keys(veri).length };
  }
  return { ok: true, kod: 'RPGC0-' + b64uEnc(raw), gruplar: Object.keys(veri).length };
}

export async function buildKoduYukle(girdi) {
  const temiz = String(girdi || '').trim().replace(/\s+/g, '');
  if (temiz.length > 65536) {
    return { ok: false, mesaj: 'Build kodu boyut sınırını (64 KB) aşıyor.' };
  }
  if (!/^RPGC[01]-[A-Za-z0-9_-]{4,}$/.test(temiz)) {
    return { ok: false, mesaj: 'Geçersiz kod biçimi. Kod RPGC1- veya RPGC0- ile başlamalı.' };
  }
  try {
    const bytes = b64uDec(temiz.slice(6));
    const MAX_ACILMIS = 262144;
    let jsonStr = '';
    if (temiz.startsWith('RPGC1-')) {
      if (typeof DecompressionStream === 'undefined') return { ok: false, mesaj: 'Tarayıcı bu sıkıştırılmış kodu desteklemiyor.' };
      const ds = new DecompressionStream('deflate-raw');
      const w = ds.writable.getWriter();
      w.write(bytes);
      w.close();
      const reader = ds.readable.getReader();
      const parcalar = [];
      let toplam = 0;
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        toplam += value.byteLength;
        if (toplam > MAX_ACILMIS) {
          await reader.cancel().catch(() => {});
          return { ok: false, mesaj: 'Kod açıldığında güvenlik boyut sınırını (256 KB) aşıyor.' };
        }
        parcalar.push(value);
      }
      const birlesik = new Uint8Array(toplam);
      let konum = 0;
      for (const p of parcalar) { birlesik.set(p, konum); konum += p.byteLength; }
      jsonStr = new TextDecoder().decode(birlesik);
    } else {
      if (bytes.byteLength > MAX_ACILMIS) return { ok: false, mesaj: 'Kod boyut sınırını aşıyor.' };
      jsonStr = new TextDecoder().decode(bytes);
    }
    const veri = JSON.parse(jsonStr);
    const n = yereleYaz(veri);
    if (!n) return { ok: false, mesaj: 'Kodun içinde geçerli RPG Community verisi bulunamadı.' };
    bildir();
    return { ok: true, mesaj: `✓ ${n} veri grubu (karakter, çanta, büyü, profil) koddan yüklendi!` };
  } catch {
    return { ok: false, mesaj: 'Kod çözülemedi — eksik veya bozuk yapıştırılmış olabilir.' };
  }
}

function otoEsitlePlanla() {
  if (!sb || !kullanici) return;
  clearTimeout(otoZaman);
  otoZaman = setTimeout(() => { bulutaKaydet(true); }, 2500);
}

function yerelKancaKur() {
  if (yerelKancaKuruldu || typeof localStorage === 'undefined') return;
  yerelKancaKuruldu = true;
  try {
    const ozgun = localStorage.setItem.bind(localStorage);
    localStorage.setItem = (k, v) => {
      ozgun(k, v);
      if (ESITLENECEK_ANAHTARLAR.includes(k)) otoEsitlePlanla();
    };
  } catch {}
}

async function sbYukle() {
  if (sb) return sb;
  if (!bulutHazir()) return null;
  const mod = await import('https://esm.sh/@supabase/supabase-js@2');
  sb = mod.createClient(SUPABASE_URL.trim(), SUPABASE_ANON_KEY.trim(), {
    auth: {
      flowType: 'pkce',
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: typeof window !== 'undefined' ? window.localStorage : undefined,
    },
  });
  return sb;
}

function durumYaz(metin) {
  const el = modal?.querySelector('#bh-durum');
  if (el) el.textContent = metin;
}

export async function bulutaKaydet(sessiz = false) {
  if (!sb || !kullanici) return 'Önce Discord veya Google ile giriş yap.';
  const veri = yerelPaketle();
  if (new Blob([JSON.stringify(veri)]).size > 64000) {
    const msg = 'Veri 64 KB sınırını aşıyor; bazı eski kayıtları temizle.';
    if (!sessiz) durumYaz(msg);
    return msg;
  }
  const { error } = await sb.from('kullanici_verisi').upsert({ user_id: kullanici.id, veri }, { onConflict: 'user_id' });
  const saat = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  const msg = error ? 'Eşitleme hatası: ' + error.message : `✓ Bulutla eşitlendi (${saat}).`;
  if (!sessiz || error) durumYaz(msg);
  return msg;
}

export async function buluttanIndir(yenile = false) {
  if (!sb || !kullanici) return 'Önce giriş yap.';
  const { data, error } = await sb.from('kullanici_verisi').select('veri, guncelleme').eq('user_id', kullanici.id).maybeSingle();
  if (error) { const m = 'Bulut okunamadı: ' + error.message; durumYaz(m); return m; }
  if (!data?.veri || !Object.keys(data.veri).length) {
    return await bulutaKaydet(true);
  }
  const n = yereleYaz(data.veri);
  const m = `✓ Buluttan ${n} veri grubu indirildi.${yenile ? ' Sayfa yenileniyor...' : ''}`;
  durumYaz(m);
  bildir();
  if (yenile) setTimeout(() => location.reload(), 650);
  else if (modal?.classList.contains('acik')) modalCiz();
  return m;
}

export async function bulutSil() {
  if (!sb || !kullanici) return 'Önce giriş yap.';
  const { error } = await sb.from('kullanici_verisi').delete().eq('user_id', kullanici.id);
  const m = error ? 'Silinemedi: ' + error.message : 'Buluttaki kayıtların silindi (yerel verilerin tarayıcıda kaldı).';
  durumYaz(m);
  return m;
}

export async function hesabiKaliciSil() {
  if (!sb || !kullanici) return 'Önce giriş yap.';
  const onay = typeof window === 'undefined' || window.confirm(
    'Hesabın ve buluttaki kişisel verilerin kalıcı olarak silinecek (5651 sayılı Kanun kapsamındaki yasal işlem logları anonimleştirilerek saklanır). Devam etmek istiyor musun?'
  );
  if (!onay) return 'Hesap silme işlemi iptal edildi.';
  const { data } = await sb.auth.getSession();
  const token = data?.session?.access_token;
  if (!token) return 'Aktif oturum bulunamadı; tekrar giriş yap.';
  durumYaz('Hesabın siliniyor...');
  const res = await hesapSilIstegi(token);
  if (!res.ok) {
    const m = 'Hesap silinemedi: ' + (res.error || 'Bilinmeyen hata');
    durumYaz(m);
    return m;
  }
  await sb.auth.signOut().catch(() => {});
  kullanici = null;
  try { localStorage.removeItem('rpgc-oturum-ozet-v1'); } catch {}
  navGuncelle();
  modalCiz();
  bildir();
  const m = '✓ ' + (res.message || 'Hesabın kalıcı olarak silindi.');
  durumYaz(m);
  return m;
}

export async function hesapBagla(saglayici) {
  const client = await sbYukle();
  if (!client || !kullanici) return 'Önce giriş yap.';
  const opts = {
    redirectTo: location.origin + location.pathname,
    ...(saglayici === 'discord' ? { scopes: 'identify email guilds.members.read' } : {}),
  };
  const bagli = (kullanici.identities || []).some((i) => i.provider === saglayici);
  const { error } = bagli
    ? await client.auth.signInWithOAuth({ provider: saglayici, options: opts })
    : await client.auth.linkIdentity({ provider: saglayici, options: opts });
  if (error) {
    if (/manual linking/i.test(error.message)) {
      return 'Supabase panelinde Authentication → Settings → "Enable Manual Linking" açılmalı.';
    }
    return 'Bağlanamadı: ' + error.message;
  }
  return 'Yönlendiriliyor...';
}

export async function cikisYap() {
  if (sb) await sb.auth.signOut();
  kullanici = null;
  try { localStorage.removeItem('rpgc-oturum-ozet-v1'); } catch {}
  navGuncelle();
  modalCiz();
  bildir();
}

export function girisModaliAc() {
  modalKur();
  modalCiz();
  modal.classList.add('acik');
}

export async function oyuncuKartiPngIndir() {
  const meta = kullanici?.user_metadata || {};
  const du = discordUyeOku();
  const ad = du?.nick || meta.full_name || meta.name || meta.preferred_username || 'RPG Oyuncusu';
  const pr = profilOku();
  const st = istatistikTopla();
  const sv = seviyeHesapla(st);
  const acikRozet = rozetlerHesapla(st).filter((r) => r.acik).map((r) => r.ad);

  // Discord rolleri + avatarı paralel yükle (CORS / ağ hatasında zarifçe düşer)
  const kok = kokBul();
  const [rolListe, avatarImg] = await Promise.all([
    du?.uye && du.roller?.length
      ? fetch(kok + 'data/discord-roller.json').then((r) => (r.ok ? r.json() : null)).then((d) => {
          if (!d?.roller) return [];
          return du.roller
            .map((id) => d.roller[id])
            .filter((r) => r && !/[\u2063\u2002\u2003\u2800]{2,}|^[─━═\-_\s]+$/.test(r.ad))
            .sort((a, b) => (b.sira || 0) - (a.sira || 0))
            .slice(0, 5);
        }).catch(() => [])
      : Promise.resolve([]),
    /^https:\/\//.test(meta.avatar_url || '')
      ? new Promise((res) => {
          const im = new Image();
          im.crossOrigin = 'anonymous';
          const t = setTimeout(() => res(null), 2500);
          im.onload = () => { clearTimeout(t); res(im); };
          im.onerror = () => { clearTimeout(t); res(null); };
          im.src = meta.avatar_url;
        })
      : Promise.resolve(null),
  ]);

  const W = 1200, H = 630;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  const rRect = (rx, ry, rw, rh, rr) => {
    x.beginPath();
    x.moveTo(rx + rr, ry);
    x.arcTo(rx + rw, ry, rx + rw, ry + rh, rr);
    x.arcTo(rx + rw, ry + rh, rx, ry + rh, rr);
    x.arcTo(rx, ry + rh, rx, ry, rr);
    x.arcTo(rx, ry, rx + rw, ry, rr);
    x.closePath();
  };

  // 1. Zengin katmanlı arka plan + atmosferik parıltılar
  const bg = x.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0d0d11'); bg.addColorStop(0.55, '#191016'); bg.addColorStop(1, '#260b14');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);

  const glow1 = x.createRadialGradient(170, 150, 20, 170, 150, 380);
  glow1.addColorStop(0, 'rgba(228,0,43,0.28)'); glow1.addColorStop(1, 'rgba(228,0,43,0)');
  x.fillStyle = glow1; x.fillRect(0, 0, W, H);

  const glow2 = x.createRadialGradient(1040, 520, 30, 1040, 520, 420);
  glow2.addColorStop(0, 'rgba(212,163,75,0.20)'); glow2.addColorStop(1, 'rgba(212,163,75,0)');
  x.fillStyle = glow2; x.fillRect(0, 0, W, H);

  // İnce nokta ızgara dokusu
  x.fillStyle = 'rgba(255,255,255,0.035)';
  for (let gx = 40; gx < W; gx += 32) for (let gy = 40; gy < H; gy += 32) x.fillRect(gx, gy, 1.5, 1.5);

  // Sağ arka planda stilize d20 ikosahedron filigranı
  x.save();
  x.translate(1030, 185);
  x.strokeStyle = 'rgba(212,163,75,0.14)';
  x.lineWidth = 2;
  const R = 148;
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    return [Math.cos(a) * R, Math.sin(a) * R];
  });
  x.beginPath(); pts.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py))); x.closePath(); x.stroke();
  const inR = R * 0.56;
  const ipts = [0, 2, 4].map((k) => { const a = -Math.PI / 2 + (k * Math.PI) / 3; return [Math.cos(a) * inR, Math.sin(a) * inR]; });
  x.beginPath(); ipts.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py))); x.closePath(); x.stroke();
  pts.forEach(([px, py], i) => {
    const [ix, iy] = ipts[Math.floor(i / 2) % 3];
    const [ix2, iy2] = ipts[(Math.floor((i + 1) / 2)) % 3];
    x.beginPath(); x.moveTo(px, py); x.lineTo(ix, iy); x.moveTo(px, py); x.lineTo(ix2, iy2); x.stroke();
  });
  x.fillStyle = 'rgba(212,163,75,0.16)';
  x.font = '800 44px system-ui, sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('20', 0, 6);
  x.restore();
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';

  // 2. Çift altın/kızıl kart çerçevesi + köşe süsleri
  const topBar = x.createLinearGradient(0, 0, W, 0);
  topBar.addColorStop(0, '#e4002b'); topBar.addColorStop(0.5, '#d4a34b'); topBar.addColorStop(1, '#e4002b');
  x.fillStyle = topBar; x.fillRect(0, 0, W, 7);

  x.strokeStyle = 'rgba(212,163,75,0.45)'; x.lineWidth = 2;
  rRect(24, 24, W - 48, H - 48, 18); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,0.08)'; x.lineWidth = 1;
  rRect(34, 34, W - 68, H - 68, 12); x.stroke();

  // Köşe elmasları
  [[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]].forEach(([dx, dy]) => {
    x.fillStyle = '#d4a34b';
    x.beginPath(); x.moveTo(dx, dy - 7); x.lineTo(dx + 7, dy); x.lineTo(dx, dy + 7); x.lineTo(dx - 7, dy); x.closePath(); x.fill();
  });

  // 3. Dairesel Avatar + XP Halkası + Seviye Arması
  const ax = 148, ay = 160, ar = 74;
  x.beginPath(); x.arc(ax, ay, ar + 11, 0, Math.PI * 2);
  x.strokeStyle = 'rgba(255,255,255,0.12)'; x.lineWidth = 7; x.stroke();
  const xpArc = x.createLinearGradient(ax - ar, ay - ar, ax + ar, ay + ar);
  xpArc.addColorStop(0, '#e4002b'); xpArc.addColorStop(1, '#f5c451');
  x.beginPath();
  x.arc(ax, ay, ar + 11, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * Math.max(8, sv.yuzde)) / 100);
  x.strokeStyle = xpArc; x.lineWidth = 7; x.lineCap = 'round'; x.stroke();
  x.lineCap = 'butt';

  x.save();
  x.beginPath(); x.arc(ax, ay, ar, 0, Math.PI * 2); x.closePath(); x.clip();
  if (avatarImg) {
    x.drawImage(avatarImg, ax - ar, ay - ar, ar * 2, ar * 2);
  } else {
    const avBg = x.createLinearGradient(ax - ar, ay - ar, ax + ar, ay + ar);
    avBg.addColorStop(0, '#3a111d'); avBg.addColorStop(1, '#1a1a22');
    x.fillStyle = avBg; x.fillRect(ax - ar, ay - ar, ar * 2, ar * 2);
    x.fillStyle = '#f5c451'; x.font = '800 64px system-ui, sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(ad.trim().charAt(0).toUpperCase() || 'R', ax, ay + 4);
  }
  x.restore();
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';

  // Seviye arması (avatarın alt kenarında)
  rRect(ax - 44, ay + ar - 14, 88, 28, 14);
  x.fillStyle = '#e4002b'; x.fill();
  x.strokeStyle = '#f5c451'; x.lineWidth = 2; x.stroke();
  x.fillStyle = '#fff'; x.font = '800 14px system-ui, sans-serif';
  x.textAlign = 'center'; x.fillText(`SV ${sv.seviye}`, ax, ay + ar + 5);
  x.textAlign = 'left';

  // 4. Kimlik Bloğu + XP Çubuğu
  const tx = 262;
  x.fillStyle = '#f5c451'; x.font = '700 14px system-ui, sans-serif';
  x.fillText(`RPG COMMUNITY  ·  ${sv.unvan.toUpperCase()}  ·  ${sv.xp} XP`, tx, 98);

  x.fillStyle = '#f6f4f0'; x.font = '800 44px system-ui, sans-serif';
  x.fillText(ad.slice(0, 24), tx, 148);

  // Rol & Favori Sistem rozet hapları
  let pillX = tx;
  const drawPill = (label, bgCol, brdCol, txtCol, py) => {
    x.font = '700 14px system-ui, sans-serif';
    const pw = Math.min(220, x.measureText(label).width + 26);
    rRect(pillX, py, pw, 28, 14);
    x.fillStyle = bgCol; x.fill();
    x.strokeStyle = brdCol; x.lineWidth = 1.4; x.stroke();
    x.fillStyle = txtCol; x.fillText(label.slice(0, 24), pillX + 13, py + 19);
    pillX += pw + 10;
  };
  drawPill(pr.rol, 'rgba(228,0,43,0.18)', 'rgba(228,0,43,0.7)', '#ffb4c2', 164);
  drawPill(pr.sistem, 'rgba(212,163,75,0.16)', 'rgba(212,163,75,0.65)', '#f5d98e', 164);
  if (du?.uye) drawPill('✓ Discord Üyesi', 'rgba(88,101,242,0.22)', '#5865F2', '#c9d0ff', 164);

  if (pr.not) {
    x.fillStyle = '#cfc9c2'; x.font = 'italic 17px system-ui, sans-serif';
    x.fillText('“' + pr.not.slice(0, 66) + '”', tx, 224);
  }

  // XP İlerleme Çubuğu
  const barY = pr.not ? 240 : 214;
  rRect(tx, barY, 540, 10, 5);
  x.fillStyle = 'rgba(255,255,255,0.10)'; x.fill();
  rRect(tx, barY, Math.max(14, Math.round(540 * (sv.yuzde / 100))), 10, 5);
  x.fillStyle = xpArc; x.fill();

  // Discord Sunucu Rolleri (varsa kendi renkleriyle!)
  if (rolListe.length) {
    let rx = 64;
    const ry = 276;
    x.fillStyle = '#a6a29d'; x.font = '700 12px system-ui, sans-serif';
    x.fillText('DİSCORD ROLLERİ', rx, ry - 8);
    for (const r of rolListe) {
      const col = r.renk && /^#[0-9a-f]{6}$/i.test(r.renk) ? r.renk : '#9aa4ff';
      x.font = '700 13px system-ui, sans-serif';
      const lbl = r.ad.slice(0, 22);
      const rw = x.measureText(lbl).width + 24;
      if (rx + rw > W - 64) break;
      rRect(rx, ry, rw, 28, 14);
      x.fillStyle = 'rgba(255,255,255,0.06)'; x.fill();
      x.strokeStyle = col; x.lineWidth = 1.6; x.stroke();
      x.fillStyle = col; x.fillText(lbl, rx + 12, ry + 19);
      rx += rw + 10;
    }
  }

  // 5. 6 Cam-Efektli İstatistik Kartı
  const statTop = rolListe.length ? 326 : 292;
  const kutular = [
    ['Karakter', st.karakter, '#e4002b'], ['Büyü Kitabı', st.buyu, '#a855f7'], ['Masa Çantam', st.canta, '#f59e0b'],
    ['Oynanan RPG', st.oynanan, '#38bdf8'], ['Bestiyer Deste', st.deste, '#4ade80'], ['Favori Araç', st.fav, '#f472b6'],
  ];
  kutular.forEach(([etiket, deger, aks], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const bx = 64 + col * 364, by = statTop + row * 92;
    rRect(bx, by, 344, 78, 12);
    x.fillStyle = 'rgba(255,255,255,0.05)'; x.fill();
    x.strokeStyle = 'rgba(255,255,255,0.12)'; x.lineWidth = 1.2; x.stroke();
    rRect(bx, by, 6, 78, 3);
    x.fillStyle = aks; x.fill();
    x.fillStyle = '#f6f4f0'; x.font = '800 32px monospace';
    x.fillText(String(deger), bx + 24, by + 40);
    x.fillStyle = '#b4afa9'; x.font = '600 14px system-ui, sans-serif';
    x.fillText(etiket.toUpperCase(), bx + 24, by + 63);
  });

  // 6. Alt Şerit: Kazanılan Rozet Hapları + Marka Adresi
  const altY = H - 72;
  let bx2 = 64;
  const gosterRozet = acikRozet.length ? acikRozet.slice(0, 5) : ['Yeni Başlayan'];
  for (const rAd of gosterRozet) {
    const lbl = '✦ ' + rAd;
    x.font = '700 13px system-ui, sans-serif';
    const rw = x.measureText(lbl).width + 22;
    if (bx2 + rw > 840) break;
    rRect(bx2, altY, rw, 26, 13);
    x.fillStyle = 'rgba(74,222,128,0.13)'; x.fill();
    x.strokeStyle = 'rgba(74,222,128,0.5)'; x.lineWidth = 1.2; x.stroke();
    x.fillStyle = '#86efac'; x.fillText(lbl, bx2 + 11, altY + 18);
    bx2 += rw + 8;
  }
  x.fillStyle = '#a6a29d'; x.font = '600 13px monospace';
  x.textAlign = 'right';
  x.fillText('rpgcommunity.live', W - 64, altY + 18);
  x.textAlign = 'left';

  const a = document.createElement('a');
  a.href = c.toDataURL('image/png');
  a.download = 'rpg-oyuncu-karti.png';
  a.click();
  durumYaz('✓ Koleksiyonluk oyuncu kartın PNG (1200×630) olarak indirildi.');
}

let avatarTazelemeDeneniyor = false;

async function discordAvatarOtomatikTazele() {
  if (avatarTazelemeDeneniyor || !sb || !kullanici) return;
  try {
    if (sessionStorage.getItem('rpgc-av-taze-v1')) return;
    sessionStorage.setItem('rpgc-av-taze-v1', '1');
  } catch {}
  avatarTazelemeDeneniyor = true;
  try {
    const { data } = await sb.auth.getSession();
    const token = data?.session?.access_token;
    if (!token) return;
    const res = await discordAvatarYenileIstegi(token);
    if (res?.ok && /^https:\/\//.test(res.avatar_url || '')) {
      kullanici = {
        ...kullanici,
        user_metadata: { ...(kullanici.user_metadata || {}), avatar_url: res.avatar_url, picture: res.avatar_url },
      };
      navGuncelle();
      bildir();
      if (modal?.classList.contains('acik')) modalCiz();
    }
  } finally {
    avatarTazelemeDeneniyor = false;
  }
}

function kirikAvatarKoru(kapsayici) {
  if (!kapsayici) return;
  const img = kapsayici.querySelector('img');
  if (!img) return;
  img.addEventListener('error', () => {
    const eskiSrc = img.getAttribute('src') || '';
    img.insertAdjacentHTML('afterend', USER_SVG);
    img.remove();
    if (/cdn\.discordapp\.com/i.test(eskiSrc)) discordAvatarOtomatikTazele();
  }, { once: true });
}

function navGuncelle() {
  if (!navBtn) return;
  const mobilAyarla = (html, etiket) => {
    if (!mobilNavBtn) return;
    mobilNavBtn.innerHTML = html;
    mobilNavBtn.setAttribute('aria-label', etiket);
    mobilNavBtn.title = etiket;
    kirikAvatarKoru(mobilNavBtn);
  };
  if (!kullanici) {
    const ozet = okuJson('rpgc-oturum-ozet-v1', null);
    if (ozet && ozet.ad && sb === null) {
      const av = /^https:\/\//.test(ozet.avatar || '') ? `<img src="${esc(ozet.avatar)}" alt="" width="22" height="22">` : USER_SVG;
      navBtn.innerHTML = `${av}<span>${esc(String(ozet.ad).slice(0, 16))}</span>`;
      navBtn.setAttribute('aria-label', ozet.ad + ' · Oyuncu profili');
      kirikAvatarKoru(navBtn);
      mobilAyarla(av, ozet.ad + ' · Oyuncu profili');
      return;
    }
    navBtn.innerHTML = `${USER_SVG}<span>Giriş</span>`;
    navBtn.setAttribute('aria-label', 'Giriş yap veya hesap oluştur');
    navBtn.title = 'Hesap oluştur / Giriş yap';
    mobilAyarla(USER_SVG, 'Giriş yap veya hesap oluştur');
    return;
  }
  const meta = kullanici.user_metadata || {};
  const pr = profilOku();
  const ad = meta.full_name || meta.name || meta.preferred_username || 'Oyuncu';
  const avatarUrl = pr.avatar ? kokBul() + pr.avatar : (/^https:\/\//.test(meta.avatar_url || '') ? meta.avatar_url : '');
  try { localStorage.setItem('rpgc-oturum-ozet-v1', JSON.stringify({ ad, avatar: avatarUrl })); } catch {}
  const avatar = avatarUrl ? `<img src="${esc(avatarUrl)}" alt="" width="22" height="22">` : USER_SVG;
  navBtn.innerHTML = `${avatar}<span>${esc(ad.slice(0, 16))}</span>`;
  navBtn.setAttribute('aria-label', ad + ' · Oyuncu profili');
  kirikAvatarKoru(navBtn);
  mobilAyarla(avatar, ad + ' · Oyuncu profili');
}

function modalCiz() {
  if (!modal) return;
  const kok = kokBul();
  const baslik = modal.querySelector('#bh-baslik');
  const ic = modal.querySelector('#bh-ic');
  if (!kullanici) {
    if (baslik) baslik.textContent = 'Hesap Oluştur / Giriş Yap';
    ic.innerHTML = `
      <p style="margin:0;font-size:14px;line-height:1.5;">Hesap açmadan da Masa Çantam, karakterlerin ve araç kayıtların bu tarayıcıda <b>otomatik saklanır</b>. Giriş yaparsan oturumun açık kalır ve verilerin tüm cihazlarında eşitlenir.</p>
      <div style="display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);font-size:12.5px;line-height:1.45;">
        <label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;">
          <input type="checkbox" id="bh-onay-zorunlu" style="margin-top:3px;flex:none;">
          <span><a class="link" href="${esc(kok)}kullanim-sartlari/" target="_blank" rel="noopener">Üyelik Sözleşmesi</a>'ni kabul ediyorum ve <a class="link" href="${esc(kok)}kvkk/" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a>'ni okudum. <b>(Zorunlu)</b></span>
        </label>
        <label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;color:var(--p-muted,#a6a29d);">
          <input type="checkbox" id="bh-onay-bulten" style="margin-top:3px;flex:none;">
          <span>Haftalık RPG/FRP etkinlik bültenini e-posta ile almak istiyorum. <i>(İsteğe bağlı — <a class="link" href="${esc(kok)}cerez-ve-bulten/" target="_blank" rel="noopener">Bülten Politikası</a>)</i></span>
        </label>
      </div>
      <div class="bh-saglayici">
        <button type="button" class="bh-oauth bh-oauth--google" data-bh-giris="google">${GOOGLE_SVG} Google (Gmail) ile Devam Et</button>
        <button type="button" class="bh-oauth bh-oauth--discord" data-bh-giris="discord">${DISCORD_SVG} Discord ile Devam Et</button>
      </div>
      <p class="t-small muted" style="margin:0;font-size:12px;">Discord erişimi bölgenizde kısıtlıysa Google ile sorunsuz devam edebilirsiniz.</p>
      <p class="bh-durum" id="bh-durum" role="status"></p>`;
    return;
  }
  if (baslik) baslik.textContent = 'RPG Oyuncu Profilim';
  const meta = kullanici.user_metadata || {};
  const ad = meta.full_name || meta.name || meta.preferred_username || 'Oyuncu';
  const avatar = /^https:\/\//.test(meta.avatar_url || '') ? `<img src="${esc(meta.avatar_url)}" alt="${esc(ad)} avatarı" width="52" height="52">` : USER_SVG;
  const pr = profilOku();
  const st = istatistikTopla();
  const sv = seviyeHesapla(st);
  const rozetler = rozetlerHesapla(st);

  ic.innerHTML = `
    <div class="bh-profil">${avatar}<div style="flex:1;min-width:0;"><b style="font-size:17px;">${esc(ad)}</b><p class="t-small muted" style="margin:2px 0 0;">Sv ${sv.seviye} ${esc(sv.unvan)} · ${sv.xp} XP · ${esc(pr.rol)}</p><div class="bh-xp-bar"><div class="bh-xp-dolgu" style="width:${sv.yuzde}%;"></div></div></div></div>
    <div class="bh-statlar" aria-label="Kayıtlı RPG verilerin">
      <a class="bh-stat" href="${esc(kok)}araclar/karakter/"><b>${st.karakter}</b><span>Karakter</span></a>
      <a class="bh-stat" href="${esc(kok)}araclar/buyuler/"><b>${st.buyu}</b><span>Büyü Kitabı</span></a>
      <a class="bh-stat" href="${esc(kok)}araclar/canta/"><b>${st.canta}</b><span>Masa Çantam</span></a>
      <a class="bh-stat" href="${esc(kok)}kulliyat/"><b>${st.oynanan}</b><span>Oynanan RPG</span></a>
      <a class="bh-stat" href="${esc(kok)}bestiyer/"><b>${st.deste}</b><span>Bestiyer Deste</span></a>
      <a class="bh-stat" href="${esc(kok)}araclar/"><b>${st.fav}</b><span>Favori Araç</span></a>
    </div>
    <div>
      <p class="t-small muted" style="margin:0 0 6px;">Kazanılan Rozetler (${rozetler.filter((r) => r.acik).length}/${rozetler.length})</p>
      <div class="bh-rozetler">${rozetler.map((r) => `<span class="bh-rozet${r.acik ? '' : ' kilitli'}" style="display:inline-flex;align-items:center;gap:6px;"><img src="${esc(kok + r.ikon)}" alt="" width="18" height="26" style="height:24px;width:auto;object-fit:contain;${r.acik ? '' : 'filter:grayscale(1);opacity:.4;'}">${esc(r.ad)}</span>`).join('')}</div>
    </div>
    <div class="bh-islem">
      <a class="ana" href="${esc(kok)}profil/">Tam Profil Sayfamı Aç</a>
      <button type="button" data-bh-act="kaydet">Buluta Eşitle</button>
      <button type="button" data-bh-act="cikis">Çıkış Yap</button>
      <button type="button" class="bh-tehlike" data-bh-act="hesap-sil">Hesabımı Sil</button>
    </div>
    <p class="bh-durum" id="bh-durum" role="status">Değişikliklerin oturum açıkken otomatik buluta eşitlenir.</p>`;
  kirikAvatarKoru(ic.querySelector('.bh-profil'));
}

function modalKur() {
  if (modal) return;
  modal = document.createElement('div');
  modal.className = 'bh-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Hesap oluştur veya giriş yap');
  modal.innerHTML = `<div class="bh-kutu"><div class="bh-ust"><h2 id="bh-baslik">Hesap Oluştur / Giriş Yap</h2><button type="button" class="bh-kapat" aria-label="Kapat">×</button></div><div id="bh-ic" style="display:flex;flex-direction:column;gap:12px;"></div></div>`;
  modal.addEventListener('click', async (e) => {
    if (e.target === modal || e.target.closest('.bh-kapat')) { modal.classList.remove('acik'); return; }
    const g = e.target.closest('[data-bh-giris]');
    if (g) {
      const zorunlu = modal.querySelector('#bh-onay-zorunlu');
      if (zorunlu && !zorunlu.checked) {
        durumYaz('Devam etmek için Üyelik Sözleşmesi ve KVKK Aydınlatma Metni kutucuğunu işaretlemelisin.');
        zorunlu.focus();
        return;
      }
      const bultenOnay = Boolean(modal.querySelector('#bh-onay-bulten')?.checked);
      try {
        localStorage.setItem('rpgc-bekleyen-onay-v1', JSON.stringify({
          policy_version: 'v1.0-2026-12',
          bulten: bultenOnay,
          ts: Date.now(),
        }));
      } catch {}
      if (!bulutHazir()) { durumYaz('Bulut girişi bekleniyor.'); return; }
      const client = await sbYukle();
      if (!client) return;
      durumYaz('Yönlendiriliyor...');
      const { error } = await client.auth.signInWithOAuth({
        provider: g.dataset.bhGiris,
        options: {
          redirectTo: location.origin + location.pathname,
          ...(g.dataset.bhGiris === 'discord' ? { scopes: 'identify email guilds.members.read' } : {}),
        },
      });
      if (error) durumYaz('Giriş başlatılamadı: ' + error.message);
      return;
    }
    const act = e.target.closest('[data-bh-act]')?.dataset.bhAct;
    if (act === 'kaydet') await bulutaKaydet(false);
    else if (act === 'png') await oyuncuKartiPngIndir();
    else if (act === 'kod') {
      const r = await buildKoduUret();
      if (!r.ok) { durumYaz(r.mesaj); return; }
      try { await navigator.clipboard.writeText(r.kod); durumYaz(`✓ Build kodu (${r.gruplar} grup) kopyalandı!`); }
      catch { durumYaz(r.kod.slice(0, 48) + '...'); }
    }
    else if (act === 'cikis') await cikisYap();
    else if (act === 'hesap-sil') await hesabiKaliciSil();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal?.classList.remove('acik'); });
  document.body.appendChild(modal);
}

let oturumBaslatildi = false;

export async function oturumuBaslat() {
  if (oturumBaslatildi || !bulutHazir()) return;
  oturumBaslatildi = true;
  try {
    const client = await sbYukle();
    const { data } = await client.auth.getSession();
    kullanici = data?.session?.user || null;
    navGuncelle();
    bildir();
    client.auth.onAuthStateChange((ev, session) => {
      kullanici = session?.user || null;
      navGuncelle();
      bildir();
      if (modal?.classList.contains('acik')) modalCiz();
      if (session?.provider_token) {
        const saglayicilar = (session.user?.identities || []).map((i) => i.provider);
        if (session.user?.app_metadata?.provider === 'discord' || saglayicilar.includes('discord')) {
          discordSunucuSenkron(session.provider_token);
        }
      }
      if (ev === 'SIGNED_IN') {
        buluttanIndir(false);
        try {
          const onayHam = localStorage.getItem('rpgc-bekleyen-onay-v1');
          if (onayHam && session?.user) {
            localStorage.removeItem('rpgc-bekleyen-onay-v1');
            const onay = JSON.parse(onayHam);
            const pv = onay.policy_version || 'v1.0-2026-12';
            const ua = (navigator.userAgent || '').slice(0, 500);
            const satirlar = [
              { user_id: session.user.id, consent_type: 'kvkk_aydinlatma', policy_version: pv, accepted: true, user_agent: ua },
              { user_id: session.user.id, consent_type: 'uyelik_sozlesmesi', policy_version: pv, accepted: true, user_agent: ua },
            ];
            if (onay.bulten) {
              satirlar.push({ user_id: session.user.id, consent_type: 'bulten_opt_in', policy_version: pv, accepted: true, user_agent: ua });
            }
            client.from('user_consents').insert(satirlar).then(() => {}).catch(() => {});
            if (onay.bulten && session.user.email) {
              client.from('newsletter_subscribers').upsert(
                { user_id: session.user.id, email: session.user.email, is_subscribed: true, opt_in_source: 'oauth_signup' },
                { onConflict: 'email' },
              ).then(() => {}).catch(() => {});
            }
          }
        } catch {}
        try {
          const logAnahtar = `rpgc-log-${session?.user?.id || ''}`;
          if (session?.user && !sessionStorage.getItem(logAnahtar)) {
            sessionStorage.setItem(logAnahtar, '1');
            const olusturma = Date.parse(session.user.created_at || '');
            const sonGiris = Date.parse(session.user.last_sign_in_at || '');
            const yeniKayit = Number.isFinite(olusturma) && Number.isFinite(sonGiris) && Math.abs(sonGiris - olusturma) < 60000;
            yasalLogGonder(yeniKayit ? 'signup' : 'login', {
              target_type: 'profile',
              target_id: session.user.id,
              metadata: { provider: session.user.app_metadata?.provider || null },
              accessToken: session.access_token || null,
            });
          }
        } catch {}
      }
    });
  } catch {}
}

export async function bulutHesapBaslat() {
  if (typeof document === 'undefined') return;
  const actions = document.querySelector('.nav__actions');
  if (!actions || document.getElementById('bh-nav-btn')) {
    await oturumuBaslat();
    return;
  }
  stilEkle();
  modalKur();
  yerelKancaKur();
  navBtn = document.createElement('button');
  navBtn.id = 'bh-nav-btn';
  navBtn.type = 'button';
  navBtn.className = 'bh-nav-btn';
  navBtn.addEventListener('click', () => { modalCiz(); modal.classList.add('acik'); });
  actions.prepend(navBtn);
  const navBar = document.querySelector('.nav__bar');
  if (navBar && !document.getElementById('bh-mobil-btn')) {
    mobilNavBtn = document.createElement('button');
    mobilNavBtn.id = 'bh-mobil-btn';
    mobilNavBtn.type = 'button';
    mobilNavBtn.className = 'bh-mobil-btn';
    mobilNavBtn.addEventListener('click', () => { modalCiz(); modal.classList.add('acik'); });
    const hedef = navBar.querySelector('.mobil-ara-btn, .nav__toggle');
    if (hedef) navBar.insertBefore(mobilNavBtn, hedef);
    else navBar.appendChild(mobilNavBtn);
  }
  navGuncelle();
  icerikBildirButonuKur(async () => {
    if (!sb) return null;
    const { data } = await sb.auth.getSession();
    return data?.session?.access_token || null;
  }, kokBul());
  await oturumuBaslat();
}
