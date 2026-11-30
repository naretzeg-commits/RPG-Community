// İsteğe bağlı Discord & Google ile Giriş + Cihazlar Arası Bulut Eşitleme (Supabase Auth + RLS)
// Giriş zorunlu değildir; ayar yapılmadıysa sıfır ağ isteği ile sessizce bekler.
import { SUPABASE_URL, SUPABASE_ANON_KEY, bulutHazir } from './bulut-ayar.js';

const STIL_ID = 'bh-stil';
const ESITLENECEK_ANAHTARLAR = [
  'rpgc.karakter.v1',
  'rpgcommunity-canta-v1',
  'rpgcommunity-buyu-kitabi-v1',
  'rpgcommunity-kulliyat-profil-v1',
  'rpgcommunity-bestiyer-deste-v1',
  'rpgcommunity-fav-araclar-v1',
];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function stilEkle() {
  if (typeof document === 'undefined' || document.getElementById(STIL_ID)) return;
  const s = document.createElement('style');
  s.id = STIL_ID;
  s.textContent = `
.bh-nav-btn{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;min-height:38px;border-radius:999px;border:1px solid var(--line,rgba(255,255,255,.18));background:color-mix(in srgb,var(--p-surface,#1a1a1a) 88%,transparent);color:var(--p-ink,#f1efec);font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;transition:border-color .15s,background .15s}
.bh-nav-btn:hover{border-color:var(--p-accent,#e4002b)}
.bh-nav-btn img{width:22px;height:22px;border-radius:999px;object-fit:cover}
.bh-modal{position:fixed;inset:0;z-index:9995;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.68);backdrop-filter:blur(6px)}
.bh-modal.acik{display:flex}
.bh-kutu{width:min(440px,100%);padding:22px 24px;border-radius:16px;border:1px solid var(--line,rgba(255,255,255,.16));background:var(--p-surface,#18181b);color:var(--p-ink,#f1efec);box-shadow:0 24px 60px rgba(0,0,0,.55);display:flex;flex-direction:column;gap:14px}
.bh-ust{display:flex;align-items:center;justify-content:space-between;gap:10px}
.bh-ust h2{margin:0;font-size:18px}
.bh-kapat{width:34px;height:34px;border-radius:8px;border:1px solid rgba(255,255,255,.14);background:transparent;color:inherit;font-size:18px;cursor:pointer}
.bh-saglayici{display:flex;flex-direction:column;gap:10px}
.bh-oauth{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:11px 16px;min-height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.16);font-weight:700;font-size:14px;cursor:pointer;transition:transform .12s,filter .15s}
.bh-oauth:hover{filter:brightness(1.08);transform:translateY(-1px)}
.bh-oauth--discord{background:#5865F2;color:#fff;border-color:#5865F2}
.bh-oauth--google{background:#fff;color:#18181b;border-color:#e5e7eb}
.bh-profil{display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}
.bh-profil img{width:44px;height:44px;border-radius:999px;object-fit:cover}
.bh-durum{font-size:13px;color:var(--p-muted,#a6a29d);margin:0;min-height:18px}
.bh-islem{display:flex;flex-wrap:wrap;gap:8px}
.bh-islem button{flex:1 1 130px;padding:9px 12px;min-height:40px;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:inherit;font-size:13px;font-weight:600;cursor:pointer}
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
      try { localStorage.setItem(k, JSON.stringify(veri[k])); n++; } catch {}
    }
  }
  return n;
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

async function bulutaKaydet() {
  if (!sb || !kullanici) return;
  const veri = yerelPaketle();
  if (new Blob([JSON.stringify(veri)]).size > 64000) {
    durumYaz('Veri 64 KB sınırını aşıyor; bazı eski kayıtları temizle.');
    return;
  }
  const { error } = await sb.from('kullanici_verisi').upsert({ user_id: kullanici.id, veri }, { onConflict: 'user_id' });
  durumYaz(error ? 'Eşitleme hatası: ' + error.message : '✓ Karakter, çanta, büyü kitabı ve profil buluta eşitlendi.');
}

async function buluttanIndir(yenile = false) {
  if (!sb || !kullanici) return;
  const { data, error } = await sb.from('kullanici_verisi').select('veri, guncelleme').eq('user_id', kullanici.id).maybeSingle();
  if (error) { durumYaz('Bulut okunamadı: ' + error.message); return; }
  if (!data?.veri || !Object.keys(data.veri).length) {
    await bulutaKaydet();
    return;
  }
  const n = yereleYaz(data.veri);
  durumYaz(`✓ Buluttan ${n} veri grubu indirildi.${yenile ? ' Sayfa yenileniyor...' : ''}`);
  if (yenile) setTimeout(() => location.reload(), 650);
}

async function bulutSil() {
  if (!sb || !kullanici) return;
  const { error } = await sb.from('kullanici_verisi').delete().eq('user_id', kullanici.id);
  durumYaz(error ? 'Silinemedi: ' + error.message : 'Buluttaki kayıtların silindi (yerel verilerin tarayıcıda kaldı).');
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
  navBtn.setAttribute('aria-label', ad + ' · Bulut hesabı');
}

function modalCiz() {
  if (!modal) return;
  const baslik = modal.querySelector('#bh-baslik');
  const ic = modal.querySelector('#bh-ic');
  if (!kullanici) {
    if (baslik) baslik.textContent = 'Hesap Oluştur / Giriş Yap';
    ic.innerHTML = `
      <p style="margin:0;font-size:14px;line-height:1.5;">Giriş <b>tamamen isteğe bağlıdır</b>. Discord veya Google ile tek tıkla hesap oluşturup karakterlerini, Masa Çantam'ı, Büyü Kitabı'nı ve Külliyat profilini tüm cihazlarında eşitleyebilirsin.</p>
      <div class="bh-saglayici">
        <button type="button" class="bh-oauth bh-oauth--discord" data-bh-giris="discord">${DISCORD_SVG} Discord ile Devam Et</button>
        <button type="button" class="bh-oauth bh-oauth--google" data-bh-giris="google">${GOOGLE_SVG} Google (Gmail) ile Devam Et</button>
      </div>
      <p class="t-small muted" style="margin:0;">Şifre saklanmaz (OAuth2 + PKCE). Verilerin yalnızca sana açıktır (PostgreSQL RLS).</p>
      <p class="bh-durum" id="bh-durum" role="status"></p>`;
    return;
  }
  if (baslik) baslik.textContent = 'Bulut Hesabım';
  const meta = kullanici.user_metadata || {};
  const ad = meta.full_name || meta.name || meta.preferred_username || 'Oyuncu';
  const avatar = /^https:\/\//.test(meta.avatar_url || '') ? `<img src="${esc(meta.avatar_url)}" alt="${esc(ad)} avatarı" width="44" height="44">` : USER_SVG;
  ic.innerHTML = `
    <div class="bh-profil">${avatar}<div><b>${esc(ad)}</b><p class="t-small muted" style="margin:2px 0 0;">Bulut eşitleme açık (RLS korumalı)</p></div></div>
    <div class="bh-islem">
      <button type="button" data-bh-act="kaydet">Buluta Kaydet</button>
      <button type="button" data-bh-act="indir">Buluttan İndir</button>
      <button type="button" data-bh-act="cikis">Çıkış Yap</button>
      <button type="button" class="bh-tehlike" data-bh-act="sil">Bulut Verimi Sil</button>
    </div>
    <p class="bh-durum" id="bh-durum" role="status"></p>`;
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
    if (act === 'kaydet') await bulutaKaydet();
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
      modalCiz();
      if (ev === 'SIGNED_IN') buluttanIndir(false);
    });
  } catch {}
}
