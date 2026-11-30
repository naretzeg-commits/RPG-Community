// İsteğe bağlı Discord & Google ile Giriş + RPG Oyuncu Profili + Seviye/XP + Otomatik Bulut Eşitleme (Supabase Auth + RLS)
import { SUPABASE_URL, SUPABASE_ANON_KEY, bulutHazir } from './bulut-ayar.js';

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
export const ROLLER = ['Oyuncu', 'Oyun Yöneticisi (GM)', 'Hem Oyuncu Hem GM', 'Yazılı RP Yazarı'];
export const SISTEMLER = ['D&D 5e', 'Pathfinder 2e', 'Call of Cthulhu', 'Vampire V5', 'Fate Condensed', 'Cairn (OSR)', 'Yazılı RP'];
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
const DISCORD_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z"/></svg>';
const GOOGLE_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.2C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l4 3.1c.9-2.9 3.6-5 6.8-5z"/></svg>';

let sb = null;
let kullanici = null;
let modal = null;
let navBtn = null;
let otoZaman = null;
let yerelKancaKuruldu = false;
const dinleyiciler = new Set();

function bildir() { for (const fn of dinleyiciler) { try { fn(kullanici); } catch {} } }
export function bulutDurumDinle(fn) { dinleyiciler.add(fn); fn(kullanici); return () => dinleyiciler.delete(fn); }
export function aktifKullanici() { return kullanici; }

export function profilOku() {
  const p = okuJson(PROFIL_ANAHTAR, {});
  return {
    rol: ROLLER.includes(p.rol) ? p.rol : ROLLER[0],
    sistem: SISTEMLER.includes(p.sistem) ? p.sistem : SISTEMLER[0],
    not: String(p.not || '').slice(0, 120),
  };
}

export function profilYaz(yeni) {
  const temiz = {
    rol: ROLLER.includes(yeni.rol) ? yeni.rol : ROLLER[0],
    sistem: SISTEMLER.includes(yeni.sistem) ? yeni.sistem : SISTEMLER[0],
    not: String(yeni.not || '').trim().slice(0, 120),
  };
  try { localStorage.setItem(PROFIL_ANAHTAR, JSON.stringify(temiz)); } catch {}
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
    { ad: 'Bulut Kaşifi', acik: girisli },
    { ad: 'Kahraman Kurucu', acik: st.karakter >= 1 },
    { ad: 'Büyücü Çırağı', acik: st.buyu >= 3 },
    { ad: 'Hazırlıklı Masa', acik: st.canta >= 3 },
    { ad: 'RPG Gurmesi', acik: st.oynanan >= 5 },
    { ad: 'Canavar Avcısı', acik: st.deste >= 2 },
    { ad: 'Araç Ustası', acik: st.fav >= 3 },
    { ad: 'Kıdemli Maceracı', acik: sv.seviye >= 5 },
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
    'https://naretzeg-commits.github.io/RPG-Community/profil/',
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
    auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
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
  navGuncelle();
  modalCiz();
  bildir();
}

export function girisModaliAc() {
  modalKur();
  modalCiz();
  modal.classList.add('acik');
}

export function oyuncuKartiPngIndir() {
  const meta = kullanici?.user_metadata || {};
  const ad = meta.full_name || meta.name || meta.preferred_username || 'RPG Oyuncusu';
  const pr = profilOku();
  const st = istatistikTopla();
  const sv = seviyeHesapla(st);
  const acikRozet = rozetlerHesapla(st).filter((r) => r.acik).map((r) => r.ad);

  const c = document.createElement('canvas');
  c.width = 900; c.height = 500;
  const x = c.getContext('2d');
  const grd = x.createLinearGradient(0, 0, 900, 500);
  grd.addColorStop(0, '#141416'); grd.addColorStop(1, '#261116');
  x.fillStyle = grd; x.fillRect(0, 0, 900, 500);
  x.fillStyle = '#e4002b'; x.fillRect(0, 0, 900, 8);
  x.strokeStyle = 'rgba(255,255,255,0.14)'; x.lineWidth = 2; x.strokeRect(20, 24, 860, 452);

  x.fillStyle = '#e4002b'; x.font = '700 15px system-ui, sans-serif';
  x.fillText(`RPG COMMUNITY · SEVİYE ${sv.seviye} ${sv.unvan.toUpperCase()} (${sv.xp} XP)`, 48, 66);
  x.fillStyle = '#f1efec'; x.font = '800 38px system-ui, sans-serif';
  x.fillText(ad.slice(0, 26), 48, 118);
  x.fillStyle = '#a6a29d'; x.font = '500 20px system-ui, sans-serif';
  x.fillText(`${pr.rol}  ·  Favori: ${pr.sistem}`, 48, 152);
  if (pr.not) {
    x.fillStyle = '#d4d0cb'; x.font = 'italic 17px system-ui, sans-serif';
    x.fillText('"' + pr.not.slice(0, 68) + '"', 48, 188);
  }

  const kutular = [
    ['Karakter', st.karakter], ['Büyü Kitabı', st.buyu], ['Masa Çantam', st.canta],
    ['Oynanan RPG', st.oynanan], ['Bestiyer Deste', st.deste], ['Favori Araç', st.fav],
  ];
  kutular.forEach(([etiket, deger], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const bx = 48 + col * 274, by = 222 + row * 84;
    x.fillStyle = 'rgba(255,255,255,0.05)';
    x.fillRect(bx, by, 256, 68);
    x.strokeStyle = 'rgba(255,255,255,0.12)';
    x.strokeRect(bx, by, 256, 68);
    x.fillStyle = '#f1efec'; x.font = '800 26px monospace';
    x.fillText(String(deger), bx + 16, by + 34);
    x.fillStyle = '#a6a29d'; x.font = '500 13px system-ui, sans-serif';
    x.fillText(etiket, bx + 16, by + 55);
  });

  x.fillStyle = '#4ade80'; x.font = '600 14px system-ui, sans-serif';
  x.fillText('Rozetler: ' + (acikRozet.length ? acikRozet.slice(0, 5).join(' · ') : 'Yeni Başlayan'), 48, 434);
  x.fillStyle = '#a6a29d'; x.font = '500 13px monospace';
  x.fillText('naretzeg-commits.github.io/RPG-Community/profil/', 475, 434);

  const a = document.createElement('a');
  a.href = c.toDataURL('image/png');
  a.download = 'rpg-oyuncu-karti.png';
  a.click();
  durumYaz('✓ Oyuncu kartın PNG olarak indirildi.');
}

function navGuncelle() {
  if (!navBtn) return;
  if (!kullanici) {
    navBtn.innerHTML = `${USER_SVG}<span>Giriş</span>`;
    navBtn.setAttribute('aria-label', 'Giriş yap veya hesap oluştur');
    navBtn.title = 'Hesap oluştur / Giriş yap';
    return;
  }
  const meta = kullanici.user_metadata || {};
  const ad = meta.full_name || meta.name || meta.preferred_username || 'Oyuncu';
  const avatar = /^https:\/\//.test(meta.avatar_url || '') ? `<img src="${esc(meta.avatar_url)}" alt="" width="22" height="22">` : USER_SVG;
  navBtn.innerHTML = `${avatar}<span>${esc(ad.slice(0, 16))}</span>`;
  navBtn.setAttribute('aria-label', ad + ' · Oyuncu profili');
}

function modalCiz() {
  if (!modal) return;
  const kok = kokBul();
  const baslik = modal.querySelector('#bh-baslik');
  const ic = modal.querySelector('#bh-ic');
  if (!kullanici) {
    if (baslik) baslik.textContent = 'Hesap Oluştur / Giriş Yap';
    ic.innerHTML = `
      <p style="margin:0;font-size:14px;line-height:1.5;">Giriş <b>tamamen isteğe bağlıdır</b>. Discord veya Google ile tek tıkla hesap oluşturup karakterlerini, Masa Çantam'ı, Büyü Kitabı'nı ve Külliyat profilini tüm cihazlarında otomatik eşitleyebilirsin.</p>
      <div class="bh-saglayici">
        <button type="button" class="bh-oauth bh-oauth--discord" data-bh-giris="discord">${DISCORD_SVG} Discord ile Devam Et</button>
        <button type="button" class="bh-oauth bh-oauth--google" data-bh-giris="google">${GOOGLE_SVG} Google (Gmail) ile Devam Et</button>
      </div>
      <div class="bh-islem"><a href="${esc(kok)}profil/">Giriş yapmadan yerel profilime bak</a></div>
      <p class="t-small muted" style="margin:0;">Şifre saklanmaz (OAuth2 + PKCE). Google ekranında bulut altyapı adresi (<code>supabase.co</code>) görünür; verilerin yalnızca sana açıktır (PostgreSQL RLS).</p>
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
      <div class="bh-rozetler">${rozetler.map((r) => `<span class="bh-rozet${r.acik ? '' : ' kilitli'}">${r.acik ? '✓ ' : '○ '}${esc(r.ad)}</span>`).join('')}</div>
    </div>
    <div class="bh-islem">
      <a class="ana" href="${esc(kok)}profil/">Tam Profil Sayfamı Aç</a>
      <button type="button" data-bh-act="kaydet">Buluta Eşitle</button>
      <button type="button" data-bh-act="png">Oyuncu Kartı PNG</button>
      <button type="button" data-bh-act="cikis">Çıkış Yap</button>
    </div>
    <p class="bh-durum" id="bh-durum" role="status">Değişikliklerin oturum açıkken otomatik buluta eşitlenir.</p>`;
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
    else if (act === 'png') oyuncuKartiPngIndir();
    else if (act === 'cikis') await cikisYap();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal?.classList.remove('acik'); });
  document.body.appendChild(modal);
}

export async function bulutHesapBaslat() {
  if (typeof document === 'undefined') return;
  const actions = document.querySelector('.nav__actions');
  if (!actions || document.getElementById('bh-nav-btn')) return;
  stilEkle();
  modalKur();
  yerelKancaKur();
  navBtn = document.createElement('button');
  navBtn.id = 'bh-nav-btn';
  navBtn.type = 'button';
  navBtn.className = 'bh-nav-btn';
  navBtn.addEventListener('click', () => { modalCiz(); modal.classList.add('acik'); });
  actions.prepend(navBtn);
  navGuncelle();

  if (!bulutHazir()) return;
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
      if (ev === 'SIGNED_IN') buluttanIndir(false);
    });
  } catch {}
}
