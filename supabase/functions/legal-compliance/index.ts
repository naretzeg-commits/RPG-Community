// RPG Community TR - Hukuki Uyumluluk Edge Function (5651, KVKK, 6563 ETK, FSEK)
// Uçlar:
//   POST /functions/v1/legal-compliance/log
//   POST /functions/v1/legal-compliance/report
//   POST /functions/v1/legal-compliance/delete-account
//   GET  /functions/v1/legal-compliance/unsubscribe?token=<uuid>
//
// Not: /unsubscribe ve üye olmayan hak sahipleri için /report uçlarının
// çalışabilmesi adına fonksiyon --no-verify-jwt ile yayınlanmalı;
// JWT doğrulaması ilgili uçlar içinde supabaseAdmin.auth.getUser() ile yapılır.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const DEFAULT_ORIGINS = [
  'https://rpgcommunity.live',
  'https://www.rpgcommunity.live',
  'https://naretzeg-commits.github.io',
  'http://localhost:8080',
  'http://127.0.0.1:8080',
  'http://localhost:3000',
];

const ALLOWED_ACTIONS = new Set([
  'signup',
  'login',
  'post_create',
  'comment_create',
  'event_create',
  'account_delete',
  'profile_update',
  'consent_update',
]);

const ALLOWED_CONTENT_TYPES = new Set([
  'post',
  'comment',
  'event',
  'profile',
  'other',
]);

const ALLOWED_REPORT_REASONS = new Set([
  'telif_fsek',
  'kisilik_hakki',
  'hakaret_tehdit',
  'katalog_suc_5651',
  'spam',
  'diger',
]);

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const IPV4_RE = /^(?:\d{1,3}\.){3}\d{1,3}$/;
const IPV6_RE = /^[0-9a-f:]+$/i;

function getAllowedOrigins(): string[] {
  const envVal = Deno.env.get('ALLOWED_ORIGINS');
  if (!envVal) return DEFAULT_ORIGINS;
  return envVal.split(',').map((s) => s.trim()).filter(Boolean);
}

function buildCorsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get('origin') || '';
  const allowed = getAllowedOrigins();
  const allowOrigin = allowed.includes(origin) ? origin : allowed[0];
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Vary': 'Origin',
  };
}

function jsonResponse(req: Request, status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...buildCorsHeaders(req),
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function htmlResponse(status: number, title: string, message: string, ok: boolean): Response {
  const badgeColor = ok ? '#22c55e' : '#ef4444';
  const html = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | RPG Community</title>
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#101010;color:#f1efec;font-family:system-ui,-apple-system,sans-serif}
    .card{max-width:460px;width:100%;padding:28px;border-radius:16px;background:#1a1a1a;border:1px solid rgba(255,255,255,.14);box-shadow:0 20px 50px rgba(0,0,0,.45)}
    .badge{display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(255,255,255,.06);color:${badgeColor};border:1px solid ${badgeColor};margin-bottom:12px}
    h1{margin:0 0 10px;font-size:20px}
    p{margin:0 0 18px;line-height:1.55;color:#c7c3be;font-size:14.5px}
    a{display:inline-block;padding:10px 16px;border-radius:999px;background:#e4002b;color:#fff;text-decoration:none;font-weight:700;font-size:13.5px}
  </style>
</head>
<body>
  <main class="card">
    <span class="badge">${ok ? 'İşlem Tamamlandı' : 'İşlem Başarısız'}</span>
    <h1>${title}</h1>
    <p>${message}</p>
    <a href="https://rpgcommunity.live/">RPG Community'ye Dön</a>
  </main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function extractClientIp(req: Request): string {
  const candidates = [
    req.headers.get('cf-connecting-ip'),
    req.headers.get('x-forwarded-for')?.split(',')[0],
    req.headers.get('x-real-ip'),
  ];
  for (const raw of candidates) {
    const ip = (raw || '').trim();
    if (!ip) continue;
    if (IPV4_RE.test(ip) || (ip.includes(':') && IPV6_RE.test(ip))) {
      return ip;
    }
  }
  return '0.0.0.0';
}

function extractSourcePort(req: Request, bodyPort?: unknown): number | null {
  const raw = bodyPort ?? req.headers.get('x-forwarded-port');
  const num = Number(raw);
  if (Number.isInteger(num) && num >= 1 && num <= 65535) return num;
  return null;
}

function getSupabaseAdmin() {
  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !serviceKey) {
    throw new Error('SUPABASE_URL veya SUPABASE_SERVICE_ROLE_KEY eksik.');
  }
  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

async function getAuthenticatedUser(
  req: Request,
  supabaseAdmin: ReturnType<typeof getSupabaseAdmin>,
) {
  const authHeader = req.headers.get('authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  const token = match[1].trim();
  if (!token) return null;
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data?.user) return null;
  return data.user;
}

function parseRoute(req: Request): string {
  const pathname = new URL(req.url).pathname.replace(/\/+$/, '');
  const idx = pathname.lastIndexOf('/legal-compliance');
  if (idx >= 0) {
    return pathname.slice(idx + '/legal-compliance'.length) || '/';
  }
  return pathname || '/';
}

async function readJsonBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const text = await req.text();
    if (!text.trim()) return {};
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: buildCorsHeaders(req) });
  }

  let supabaseAdmin: ReturnType<typeof getSupabaseAdmin>;
  try {
    supabaseAdmin = getSupabaseAdmin();
  } catch (err) {
    return jsonResponse(req, 500, { ok: false, error: (err as Error).message });
  }

  const route = parseRoute(req);
  const ipAddress = extractClientIp(req);
  const userAgent = (req.headers.get('user-agent') || '').slice(0, 500) || null;

  // 1. POST /log — 5651 m.5/3 değiştirilemez işlem/trafik logu
  if (req.method === 'POST' && route === '/log') {
    const body = await readJsonBody(req);
    const action = typeof body.action === 'string' ? body.action.trim() : '';
    if (!ALLOWED_ACTIONS.has(action)) {
      return jsonResponse(req, 400, { ok: false, error: 'Geçersiz action değeri.' });
    }

    const user = await getAuthenticatedUser(req, supabaseAdmin);
    const targetType = typeof body.target_type === 'string' ? body.target_type.trim().slice(0, 64) : null;
    const targetId = typeof body.target_id === 'string' ? body.target_id.trim().slice(0, 128) : null;
    const sourcePort = extractSourcePort(req, body.source_port);

    let metadata: Record<string, unknown> = {};
    if (body.metadata && typeof body.metadata === 'object' && !Array.isArray(body.metadata)) {
      const serialized = JSON.stringify(body.metadata);
      if (serialized.length <= 4096) {
        metadata = body.metadata as Record<string, unknown>;
      }
    }

    const { error } = await supabaseAdmin.from('legal_audit_logs').insert({
      user_id: user?.id ?? null,
      action,
      target_type: targetType,
      target_id: targetId,
      ip_address: ipAddress,
      source_port: sourcePort,
      user_agent: userAgent,
      metadata,
    });

    if (error) {
      return jsonResponse(req, 500, { ok: false, error: 'Log kaydedilemedi.' });
    }
    return jsonResponse(req, 200, { ok: true });
  }

  // 2. POST /report — 5651 m.5 & FSEK Ek m.4 Uyar-Kaldır / İçeriği Bildir
  if (req.method === 'POST' && route === '/report') {
    const body = await readJsonBody(req);
    const contentUrl = typeof body.content_url === 'string' ? body.content_url.trim().slice(0, 1000) : '';
    const contentTypeRaw = typeof body.content_type === 'string' ? body.content_type.trim() : 'other';
    const contentType = ALLOWED_CONTENT_TYPES.has(contentTypeRaw) ? contentTypeRaw : 'other';
    const contentId = typeof body.content_id === 'string' ? body.content_id.trim().slice(0, 128) : null;
    const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
    const details = typeof body.details === 'string' ? body.details.trim().slice(0, 2000) : null;

    if (!contentUrl) {
      return jsonResponse(req, 400, { ok: false, error: 'Bildirilecek içerik adresi (content_url) zorunludur.' });
    }
    if (!ALLOWED_REPORT_REASONS.has(reason)) {
      return jsonResponse(req, 400, { ok: false, error: 'Geçersiz bildirim nedeni.' });
    }

    const user = await getAuthenticatedUser(req, supabaseAdmin);
    const emailInput = typeof body.reporter_email === 'string' ? body.reporter_email.trim().slice(0, 254) : '';
    const reporterEmail = user?.email || (emailInput.includes('@') ? emailInput : null);

    const { data, error } = await supabaseAdmin
      .from('content_reports')
      .insert({
        reporter_user_id: user?.id ?? null,
        reporter_email: reporterEmail,
        content_url: contentUrl,
        content_type: contentType,
        content_id: contentId,
        reason,
        details,
        reporter_ip: ipAddress,
      })
      .select('id')
      .single();

    if (error) {
      return jsonResponse(req, 500, { ok: false, error: 'Bildirim kaydedilemedi.' });
    }

    return jsonResponse(req, 201, {
      ok: true,
      id: data?.id ?? null,
      message: 'Bildiriminiz alındı ve inceleme sırasına eklendi.',
    });
  }

  // 3. POST /delete-account — KVKK m.7 Hesap ve Kişisel Veri Silme
  if (req.method === 'POST' && route === '/delete-account') {
    const user = await getAuthenticatedUser(req, supabaseAdmin);
    if (!user) {
      return jsonResponse(req, 401, { ok: false, error: 'Bu işlem için oturum açmanız gerekir.' });
    }

    // 5651 m.5/3: Silme işleminden önce değiştirilemez yasal logu yaz
    await supabaseAdmin.from('legal_audit_logs').insert({
      user_id: user.id,
      action: 'account_delete',
      target_type: 'profile',
      target_id: user.id,
      ip_address: ipAddress,
      source_port: extractSourcePort(req),
      user_agent: userAgent,
      metadata: { provider: user.app_metadata?.provider ?? null },
    });

    // Bülten kaydını anonimleştir & onayları iptal et (KVKK m.7)
    const { data: subs } = await supabaseAdmin
      .from('newsletter_subscribers')
      .select('id')
      .eq('user_id', user.id);

    if (Array.isArray(subs)) {
      for (const row of subs) {
        await supabaseAdmin
          .from('newsletter_subscribers')
          .update({
            is_subscribed: false,
            unsubscribed_at: new Date().toISOString(),
            email: `deleted_${row.id}@anonymized.local`,
            user_id: null,
          })
          .eq('id', row.id);
      }
    }

    await supabaseAdmin
      .from('user_consents')
      .update({ revoked_at: new Date().toISOString() })
      .eq('user_id', user.id)
      .is('revoked_at', null);

    // Kullanıcının bulut eşitleme verisini sil
    await supabaseAdmin
      .from('kullanici_verisi')
      .delete()
      .eq('user_id', user.id);

    // Supabase Auth hesabını kalıcı olarak sil
    const { error: deleteErr } = await supabaseAdmin.auth.admin.deleteUser(user.id);
    if (deleteErr) {
      return jsonResponse(req, 500, {
        ok: false,
        error: 'Hesap silinirken bir hata oluştu: ' + deleteErr.message,
      });
    }

    return jsonResponse(req, 200, {
      ok: true,
      message: 'Hesabınız ve kişisel verileriniz silindi. 5651 sayılı Kanun kapsamındaki işlem kayıtları yasal süre boyunca anonimleştirilerek saklanır.',
    });
  }

  // 4. GET /unsubscribe?token=<uuid> — 6563 ETK tek tıkla bülten aboneliği iptali
  if (req.method === 'GET' && route === '/unsubscribe') {
    const token = (new URL(req.url).searchParams.get('token') || '').trim();
    const wantsJson = (req.headers.get('accept') || '').includes('application/json');

    if (!UUID_RE.test(token)) {
      if (wantsJson) return jsonResponse(req, 400, { ok: false, error: 'Geçersiz abonelik iptal bağlantısı.' });
      return htmlResponse(400, 'Geçersiz Bağlantı', 'Bülten abonelik iptal bağlantısı geçersiz veya eksik.', false);
    }

    const { data, error } = await supabaseAdmin
      .from('newsletter_subscribers')
      .update({
        is_subscribed: false,
        unsubscribed_at: new Date().toISOString(),
      })
      .eq('unsubscribe_token', token)
      .select('id')
      .maybeSingle();

    if (error || !data) {
      if (wantsJson) return jsonResponse(req, 404, { ok: false, error: 'Abonelik kaydı bulunamadı.' });
      return htmlResponse(404, 'Kayıt Bulunamadı', 'Bu bağlantı için aktif bir bülten aboneliği bulunamadı veya daha önce iptal edilmiş.', false);
    }

    if (wantsJson) return jsonResponse(req, 200, { ok: true, message: 'Bülten aboneliğiniz iptal edildi.' });
    return htmlResponse(
      200,
      'Bülten Aboneliğiniz İptal Edildi',
      'Haftalık bülten listesinden çıkarıldınız. Artık bu adrese bülten e-postası gönderilmeyecek.',
      true,
    );
  }

  // 5. GET /discord-avatar — Değişen Discord avatar hash'ini çıkış-giriş olmadan yenile
  if ((req.method === 'GET' || req.method === 'POST') && route === '/discord-avatar') {
    const user = await getAuthenticatedUser(req, supabaseAdmin);
    if (!user) {
      return jsonResponse(req, 401, { ok: false, error: 'Oturum gerekli.' });
    }
    const botToken = Deno.env.get('DISCORD_BOT_TOKEN') || '';
    if (!botToken) {
      return jsonResponse(req, 503, { ok: false, error: 'DISCORD_BOT_TOKEN tanımlı değil.' });
    }
    const discordIdentity = (user.identities || []).find((i: { provider?: string }) => i.provider === 'discord');
    const discordId = String(discordIdentity?.id || user.user_metadata?.provider_id || user.user_metadata?.sub || '').trim();
    if (!/^\d{17,22}$/.test(discordId)) {
      return jsonResponse(req, 400, { ok: false, error: 'Discord kimliği bulunamadı.' });
    }
    const dr = await fetch(`https://discord.com/api/v10/users/${discordId}`, {
      headers: { Authorization: `Bot ${botToken}` },
    });
    if (!dr.ok) {
      return jsonResponse(req, 502, { ok: false, error: 'Discord API yanıt vermedi.' });
    }
    const du = await dr.json();
    const avatarHash = typeof du?.avatar === 'string' && /^[a-zA-Z0-9_]+$/.test(du.avatar) ? du.avatar : '';
    const freshUrl = avatarHash
      ? `https://cdn.discordapp.com/avatars/${discordId}/${avatarHash}.${avatarHash.startsWith('a_') ? 'gif' : 'png'}?size=128`
      : `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(discordId) >> 22n) % 6n)}.png`;

    await supabaseAdmin.auth.admin.updateUserById(user.id, {
      user_metadata: {
        ...(user.user_metadata || {}),
        avatar_url: freshUrl,
        picture: freshUrl,
      },
    });
    return jsonResponse(req, 200, { ok: true, avatar_url: freshUrl });
  }

  return jsonResponse(req, 404, { ok: false, error: 'Bilinmeyen uç nokta.' });
});
