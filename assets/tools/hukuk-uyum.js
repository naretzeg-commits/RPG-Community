// RPG Community TR — Hukuki Uyumluluk İstemci Modülü (5651, KVKK, 6563 ETK, FSEK)
// Edge Function uçlarına bağlanır:
//   POST /functions/v1/legal-compliance/log
//   POST /functions/v1/legal-compliance/report
//   POST /functions/v1/legal-compliance/delete-account
//   GET  /functions/v1/legal-compliance/unsubscribe?token=<unsubscribe_token>

import { SUPABASE_URL, SUPABASE_ANON_KEY, bulutHazir } from './bulut-ayar.js';

export const LEGAL_BASE_URL = `${SUPABASE_URL.trim().replace(/\/+$/, '')}/functions/v1/legal-compliance`;

export const bultenCikisUrl = (unsubscribeToken) =>
  `${LEGAL_BASE_URL}/unsubscribe?token=${encodeURIComponent(String(unsubscribeToken || '').trim())}`;

const BILDIRIM_NEDENLERI = [
  { id: 'telif_fsek', ad: 'Telif hakkı ihlali (FSEK — kitap, görsel vb.)' },
  { id: 'kisilik_hakki', ad: 'Kişilik hakkı / özel hayatın gizliliği ihlali' },
  { id: 'hakaret_tehdit', ad: 'Hakaret, tehdit veya şantaj' },
  { id: 'katalog_suc_5651', ad: '5651 m.8 kapsamı ağır hukuki ihlal' },
  { id: 'spam', ad: 'Spam / aldatıcı içerik' },
  { id: 'diger', ad: 'Diğer' },
];

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function basliklar(accessToken) {
  const h = {
    'Content-Type': 'application/json',
    apikey: SUPABASE_ANON_KEY.trim(),
  };
  if (accessToken) h.Authorization = `Bearer ${accessToken}`;
  return h;
}

export async function yasalLogGonder(action, { target_type = null, target_id = null, metadata = {}, accessToken = null } = {}) {
  if (!bulutHazir() || !action) return { ok: false };
  try {
    const res = await fetch(`${LEGAL_BASE_URL}/log`, {
      method: 'POST',
      headers: basliklar(accessToken),
      body: JSON.stringify({ action, target_type, target_id, metadata }),
      keepalive: true,
    });
    return await res.json().catch(() => ({ ok: res.ok }));
  } catch {
    return { ok: false };
  }
}

export async function icerikBildirGonder({
  content_url,
  content_type = 'other',
  content_id = null,
  reason,
  details = '',
  reporter_email = '',
  accessToken = null,
}) {
  if (!bulutHazir()) return { ok: false, error: 'Sunucu bağlantısı hazır değil.' };
  try {
    const res = await fetch(`${LEGAL_BASE_URL}/report`, {
      method: 'POST',
      headers: basliklar(accessToken),
      body: JSON.stringify({
        content_url,
        content_type,
        content_id,
        reason,
        details,
        reporter_email: reporter_email || undefined,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || 'Bildirim gönderilemedi.' };
    }
    return data;
  } catch {
    return { ok: false, error: 'Ağ hatası — bildirim gönderilemedi.' };
  }
}

export async function discordAvatarYenileIstegi(accessToken) {
  if (!bulutHazir() || !accessToken) return { ok: false };
  try {
    const res = await fetch(`${LEGAL_BASE_URL}/discord-avatar`, {
      method: 'POST',
      headers: basliklar(accessToken),
      body: '{}',
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && data?.ok ? data : { ok: false };
  } catch {
    return { ok: false };
  }
}

export async function hesapSilIstegi(accessToken) {
  if (!bulutHazir()) return { ok: false, error: 'Sunucu bağlantısı hazır değil.' };
  if (!accessToken) return { ok: false, error: 'Önce giriş yapmalısınız.' };
  try {
    const res = await fetch(`${LEGAL_BASE_URL}/delete-account`, {
      method: 'POST',
      headers: basliklar(accessToken),
      body: JSON.stringify({ confirm: true }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || 'Hesap silinemedi.' };
    }
    return data;
  } catch {
    return { ok: false, error: 'Ağ hatası — hesap silme isteği gönderilemedi.' };
  }
}

let raporModal = null;
let tokenSaglayici = async () => null;

function raporModaliKur() {
  if (raporModal || typeof document === 'undefined') return raporModal;
  raporModal = document.createElement('div');
  raporModal.id = 'rpg-bildir-modal';
  raporModal.className = 'bh-modal';
  raporModal.setAttribute('role', 'dialog');
  raporModal.setAttribute('aria-modal', 'true');
  raporModal.setAttribute('aria-label', 'İçeriği Bildir (Uyar-Kaldır)');
  raporModal.innerHTML = `
    <div class="bh-kutu">
      <div class="bh-ust">
        <h2>İçeriği Bildir (5651 / FSEK)</h2>
        <button type="button" class="bh-kapat" aria-label="Kapat">×</button>
      </div>
      <p style="margin:0;font-size:13.5px;line-height:1.5;color:var(--p-muted,#a6a29d);">
        Telif hakkı, kişilik hakkı veya hukuka aykırı olduğunu düşündüğünüz içeriği buradan bildirebilirsiniz.
      </p>
      <form class="bh-form" id="rpg-bildir-form" novalidate>
        <label class="tam">Bildirilen Sayfa / Bağlantı
          <input id="rb-url" type="url" required>
        </label>
        <label class="tam">Bildirim Nedeni
          <select id="rb-neden" required>
            ${BILDIRIM_NEDENLERI.map((n) => `<option value="${esc(n.id)}">${esc(n.ad)}</option>`).join('')}
          </select>
        </label>
        <label class="tam">E-posta (isteğe bağlı — geri dönüş için)
          <input id="rb-eposta" type="email" maxlength="254" placeholder="ornek@alanadi.com">
        </label>
        <label class="tam">Açıklama
          <textarea id="rb-detay" rows="3" maxlength="2000" placeholder="İhlali ve varsa ilgili bölümü kısaca açıklayın" style="width:100%;padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.3);color:var(--p-ink,#f1efec);font-size:13px;font-family:inherit;resize:vertical;"></textarea>
        </label>
        <div class="bh-islem" style="grid-column:1 / -1;">
          <button type="submit" class="ana" id="rb-gonder">Bildirimi Gönder</button>
          <button type="button" class="rb-iptal">Vazgeç</button>
        </div>
      </form>
      <p class="bh-durum" id="rb-durum" role="status"></p>
    </div>`;

  raporModal.addEventListener('click', (e) => {
    if (e.target === raporModal || e.target.closest('.bh-kapat') || e.target.closest('.rb-iptal')) {
      raporModal.classList.remove('acik');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') raporModal?.classList.remove('acik');
  });

  raporModal.querySelector('#rpg-bildir-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const durum = raporModal.querySelector('#rb-durum');
    const btn = raporModal.querySelector('#rb-gonder');
    const content_url = raporModal.querySelector('#rb-url')?.value.trim() || location.href;
    const reason = raporModal.querySelector('#rb-neden')?.value || 'diger';
    const reporter_email = raporModal.querySelector('#rb-eposta')?.value.trim() || '';
    const details = raporModal.querySelector('#rb-detay')?.value.trim() || '';
    const content_type = raporModal.dataset.contentType || 'other';
    const content_id = raporModal.dataset.contentId || null;

    if (!content_url) {
      if (durum) durum.textContent = 'Lütfen bildirilecek sayfa adresini girin.';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Gönderiliyor...';
    if (durum) durum.textContent = '';

    const accessToken = await tokenSaglayici().catch(() => null);
    const res = await icerikBildirGonder({
      content_url,
      content_type,
      content_id,
      reason,
      details,
      reporter_email,
      accessToken,
    });

    btn.disabled = false;
    btn.textContent = 'Bildirimi Gönder';
    if (res.ok) {
      if (durum) durum.textContent = '✓ ' + (res.message || 'Bildiriminiz alındı.');
      raporModal.querySelector('#rb-detay').value = '';
    } else {
      if (durum) durum.textContent = 'Hata: ' + (res.error || 'Bildirim gönderilemedi.');
    }
  });

  document.body.appendChild(raporModal);
  return raporModal;
}

export function icerikBildirModaliAc({ content_url = location.href, content_type = 'other', content_id = '' } = {}) {
  const m = raporModaliKur();
  if (!m) return;
  m.dataset.contentType = content_type;
  m.dataset.contentId = content_id;
  const urlInput = m.querySelector('#rb-url');
  if (urlInput) urlInput.value = content_url;
  const durum = m.querySelector('#rb-durum');
  if (durum) durum.textContent = '';
  m.classList.add('acik');
}

export function icerikBildirButonuKur(getAccessToken, kok = '') {
  if (typeof getAccessToken === 'function') tokenSaglayici = getAccessToken;
  if (typeof document === 'undefined') return;

  window.rpgIcerikBildir = icerikBildirModaliAc;
  window.rpgYasalLog = async (action, opts = {}) => {
    const accessToken = opts.accessToken ?? (await tokenSaglayici().catch(() => null));
    return yasalLogGonder(action, { ...opts, accessToken });
  };

  document.getElementById('kunye-bildir-btn')?.addEventListener('click', () => icerikBildirModaliAc());

  const footerLegal = document.querySelector('.footer__legal');
  if (!footerLegal || document.getElementById('rpg-bildir-btn')) return;

  const yasalBaglar = document.createElement('nav');
  yasalBaglar.setAttribute('aria-label', 'Yasal bağlantılar');
  yasalBaglar.style.cssText = 'display:inline-flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:12.5px;';
  const linkler = [
    ['kvkk/', 'KVKK'],
    ['kullanim-sartlari/', 'Kullanım Şartları'],
    ['kunye/', 'Künye & Uyar-Kaldır'],
    ['cerez-ve-bulten/', 'Çerez & Bülten'],
  ];
  for (const [yol, etiket] of linkler) {
    const a = document.createElement('a');
    a.href = `${kok}${yol}`;
    a.textContent = etiket;
    a.style.cssText = 'color:inherit;opacity:.85;text-decoration:underline;text-underline-offset:3px;';
    yasalBaglar.appendChild(a);
  }

  const btn = document.createElement('button');
  btn.id = 'rpg-bildir-btn';
  btn.type = 'button';
  btn.textContent = 'İçeriği Bildir';
  btn.style.cssText =
    'padding:4px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:transparent;color:inherit;font-size:12px;font-weight:600;cursor:pointer;';
  btn.addEventListener('click', () => icerikBildirModaliAc());
  yasalBaglar.appendChild(btn);

  footerLegal.appendChild(yasalBaglar);
}
