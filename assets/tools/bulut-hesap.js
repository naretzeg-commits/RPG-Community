// İsteğe bağlı Discord & Google ile Giriş + RPG Oyuncu Profili + Otomatik Bulut Eşitleme (Supabase Auth + RLS)
import { SUPABASE_URL, SUPABASE_ANON_KEY, bulutHazir } from './bulut-ayar.js';

const STIL_ID = 'bh-stil';
const PROFIL_ANAHTAR = 'rpgcommunity-oyuncu-profili-v1';
const ESITLENECEK_ANAHTARLAR = [
  PROFIL_ANAHTAR,
  'rpgc.karakter.v1',
  'rpgcommunity-canta-v1',
  'rpgcommunity-buyu-kitabi-v1',
  'rpgcommunity-kulliyat-profil-v1',
  'rpgcommunity-bestiyer-deste-v1',
  'rpgcommunity-fav-araclar-v1',
];
const ROLLER = ['Oyuncu', 'Oyun Yöneticisi (GM)', 'Hem Oyuncu Hem GM', 'Yazılı RP Yazarı'];
const SISTEMLER = ['D&D 5e', 'Pathfinder 2e', 'Call of Cthulhu', 'Vampire V5', 'Fate Condensed', 'Cairn (OSR)', 'Yazılı RP'];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const okuJson = (k, varsayilan) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v ?? varsayilan; } catch { return varsayilan; } };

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
.bh-islem button{flex:1 1 118px;padding:9px 11px;min-height:38px;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:inherit;font-size:12.5px;font-weight:600;cursor:pointer}
.bh-islem button.ana{background:var(--p-accent,#e4002b);border-color:var(--p-accent,#e4002b);color:#fff}
.bh-islem button:hover{border-color:var(--p-accent,#e4002b)}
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

function profilOku() {
  const p = okuJson(PROFIL_ANAHTAR, {});
  return {
    rol: ROLLER.includes(p.rol) ? p.rol : ROLLER[0],
    sistem: SISTEMLER.includes(p.sistem) ? p.sistem : SISTEMLER[0],
    not: String(p.not || '').slice(0, 120),
  };
}

function istatistikTopla() {
  const kar = okuJson('rpgc.karakter.v1', []);
  const canta = okuJson('rpgcommunity-canta-v1', []);
  const buyu = okuJson('rpgcommunity-buyu-kitabi-v1', []);
  const kul = okuJson('rpgcommunity-kulliyat-profil-v1', {});
  const deste = okuJson('rpgcommunity-bestiyer-deste-v1', []);
  const fav = okuJson('rpgcommunity-fav-araclar-v1', []);
  const oynanan = Object.values(kul || {}).filter((v) => v === 'oynadim').length;
  return {
    karakter: Array.isArray(kar) ? kar.length : 0,
    canta: Array.isArray(canta) ? canta.length : 0,
    buyu: Array.isArray(buyu) ? buyu.length : 0,
    oynanan,
    deste: Array.isArray(deste) ? deste.length : 0,
    fav: Array.isArray(fav) ? fav.length : 0,
  };
}

function rozetlerHesapla(st) {
  return [
    { ad: 'Bulut Kaşifi', acik: !!kullanici },
    { ad: 'Kahraman Kurucu', acik: st.karakter >= 1 },
    { ad: 'Büyücü Çırağı', acik: st.buyu >= 3 },
    { ad: 'Hazırlıklı Masa', acik: st.canta >= 3 },
    { ad: 'RPG Gurmesi', acik: st.oynanan >= 5 },
    { ad: 'Canavar Avcısı', acik: st.deste >= 2 },
  ];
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

async function bulutaKaydet(sessiz = false) {
  if (!sb || !kullanici) return;
  const veri = yerelPaketle();
  if (new Blob([JSON.stringify(veri)]).size > 64000) {
    if (!sessiz) durumYaz('Veri 64 KB sınırını aşıyor; bazı eski kayıtları temizle.');
    return;
  }
  const { error } = await sb.from('kullanici_verisi').upsert({ user_id: kullanici.id, veri }, { onConflict: 'user_id' });
  if (!sessiz || error) {
    const saat = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    durumYaz(error ? 'Eşitleme hatası: ' + error.message : `✓ Bulutla eşitlendi (${saat}).`);
  }
}

async function buluttanIndir(yenile = false) {
  if (!sb || !kullanici) return;
  const { data, error } = await sb.from('kullanici_verisi').select('veri, guncelleme').eq('user_id', kullanici.id).maybeSingle();
  if (error) { durumYaz('Bulut okunamadı: ' + error.message); return; }
  if (!data?.veri || !Object.keys(data.veri).length) {
    await bulutaKaydet(true);
    return;
  }
  const n = yereleYaz(data.veri);
  durumYaz(`✓ Buluttan ${n} veri grubu indirildi.${yenile ? ' Sayfa yenileniyor...' : ''}`);
  if (yenile) setTimeout(() => location.reload(), 650);
  else modalCiz();
}

async function bulutSil() {
  if (!sb || !kullanici) return;
  const { error } = await sb.from('kullanici_verisi').delete().eq('user_id', kullanici.id);
  durumYaz(error ? 'Silinemedi: ' + error.message : 'Buluttaki kayıtların silindi (yerel verilerin tarayıcıda kaldı).');
}

function oyuncuKartiPngIndir() {
  const meta = kullanici?.user_metadata || {};
  const ad = meta.full_name || meta.name || meta.preferred_username || 'RPG Oyuncusu';
  const pr = profilOku();
  const st = istatistikTopla();
  const acikRozet = rozetlerHesapla(st).filter((r) => r.acik).map((r) => r.ad);

  const c = document.createElement('canvas');
  c.width = 900; c.height = 480;
  const x = c.getContext('2d');
  const grd = x.createLinearGradient(0, 0, 900, 480);
  grd.addColorStop(0, '#141416'); grd.addColorStop(1, '#261116');
  x.fillStyle = grd; x.fillRect(0, 0, 900, 480);
  x.fillStyle = '#e4002b'; x.fillRect(0, 0, 900, 8);
  x.strokeStyle = 'rgba(255,255,255,0.14)'; x.lineWidth = 2; x.strokeRect(20, 24, 860, 432);

  x.fillStyle = '#e4002b'; x.font = '700 15px system-ui, sans-serif';
  x.fillText('RPG COMMUNITY · OYUNCU KARTI', 48, 66);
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
    const bx = 48 + col * 274, by = 220 + row * 82;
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
  x.fillText('Rozetler: ' + (acikRozet.length ? acikRozet.join(' · ') : 'Yeni Başlayan'), 48, 424);
  x.fillStyle = '#a6a29d'; x.font = '500 13px monospace';
  x.fillText('naretzeg-commits.github.io/RPG-Community', 520, 424);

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
      <p class="t-small muted" style="margin:0;">Şifre saklanmaz (OAuth2 + PKCE). Google ekranında bulut altyapı adresi (<code>supabase.co</code>) görünür; verilerin yalnızca sana açıktır (PostgreSQL RLS).</p>
      <p class="bh-durum" id="bh-durum" role="status"></p>`;
    return;
  }
  if (baslik) baslik.textContent = 'RPG Oyuncu Profilim';
  const kok = kokBul();
  const meta = kullanici.user_metadata || {};
  const ad = meta.full_name || meta.name || meta.preferred_username || 'Oyuncu';
  const avatar = /^https:\/\//.test(meta.avatar_url || '') ? `<img src="${esc(meta.avatar_url)}" alt="${esc(ad)} avatarı" width="52" height="52">` : USER_SVG;
  const pr = profilOku();
  const st = istatistikTopla();
  const rozetler = rozetlerHesapla(st);

  ic.innerHTML = `
    <div class="bh-profil">${avatar}<div><b style="font-size:17px;">${esc(ad)}</b><p class="t-small muted" style="margin:3px 0 0;">${esc(pr.rol)} · ${esc(pr.sistem)}</p></div></div>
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
    <form class="bh-form" id="bh-profil-form">
      <label>Masa Rolün<select id="bh-rol">${ROLLER.map((x) => `<option value="${esc(x)}"${x === pr.rol ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>
      <label>Favori Sistemin<select id="bh-sistem">${SISTEMLER.map((x) => `<option value="${esc(x)}"${x === pr.sistem ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>
      <label class="tam">Kısa Oyuncu Notu / Motto<input id="bh-not" type="text" maxlength="120" value="${esc(pr.not)}" placeholder="Örn. Cuma akşamları D&D ve CoC one-shot oynatıyorum"></label>
    </form>
    <div class="bh-islem">
      <button type="button" class="ana" data-bh-act="kaydet">Profili &amp; Bulutu Eşitle</button>
      <button type="button" data-bh-act="png">Oyuncu Kartı PNG</button>
      <button type="button" data-bh-act="indir">Buluttan İndir</button>
      <button type="button" data-bh-act="cikis">Çıkış Yap</button>
      <button type="button" class="bh-tehlike" data-bh-act="sil">Bulut Verimi Sil</button>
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
  modal.addEventListener('change', (e) => {
    if (!e.target.closest('#bh-profil-form')) return;
    const yeni = {
      rol: modal.querySelector('#bh-rol')?.value || ROLLER[0],
      sistem: modal.querySelector('#bh-sistem')?.value || SISTEMLER[0],
      not: (modal.querySelector('#bh-not')?.value || '').trim().slice(0, 120),
    };
    try { localStorage.setItem(PROFIL_ANAHTAR, JSON.stringify(yeni)); } catch {}
    durumYaz('Profil güncellendi; buluta eşitleniyor...');
  });
  modal.addEventListener('click', async (e) => {
    if (e.target === modal || e.target.closest('.bh-kapat')) { modal.classList.remove('acik'); return; }
    const g = e.target.closest('[data-bh-giris]');
    if (g) {
      if (!bulutHazir()) {
        durumYaz('Bulut girişi çok yakında aktif olacak (Supabase anahtarı bekleniyor).');
        return;
      }
      const client = await sbYukle();
      if (!client) return;
      durumYaz('Yönlendiriliyor...');
      const { error } = await client.auth.signInWithOAuth({
        provider: g.dataset.bhGiris,
        options: { redirectTo: location.origin + location.pathname },
      });
      if (error) durumYaz('Giriş başlatılamadı: ' + error.message);
      return;
    }
    const act = e.target.closest('[data-bh-act]')?.dataset.bhAct;
    if (act === 'kaydet') {
      const f = modal.querySelector('#bh-profil-form');
      if (f) {
        const yeni = {
          rol: modal.querySelector('#bh-rol')?.value || ROLLER[0],
          sistem: modal.querySelector('#bh-sistem')?.value || SISTEMLER[0],
          not: (modal.querySelector('#bh-not')?.value || '').trim().slice(0, 120),
        };
        try { Storage.prototype.setItem.call(localStorage, PROFIL_ANAHTAR, JSON.stringify(yeni)); } catch {}
      }
      await bulutaKaydet(false);
    } else if (act === 'png') oyuncuKartiPngIndir();
    else if (act === 'indir') await buluttanIndir(true);
    else if (act === 'sil') await bulutSil();
    else if (act === 'cikis' && sb) {
      await sb.auth.signOut();
      kullanici = null;
      navGuncelle();
      modalCiz();
    }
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
    client.auth.onAuthStateChange((ev, session) => {
      kullanici = session?.user || null;
      navGuncelle();
      if (modal?.classList.contains('acik')) modalCiz();
      if (ev === 'SIGNED_IN') buluttanIndir(false);
    });
  } catch {}
}
