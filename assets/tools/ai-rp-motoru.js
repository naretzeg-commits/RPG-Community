// Tam Hafızalı BYOK AI Roleplay GM Motoru
// 8-12 tur sınırı olmadan seçilen AI sağlayıcısının gerçek bağlam penceresini kullanır
// (Gemini 2.5 Flash 1M token, OpenAI, Groq, OpenRouter veya özel Cloudflare Worker).

export const AI_SAGLAYICILAR = {
  gemini: {
    id: 'gemini',
    ad: 'Google Gemini Flash (Ücretsiz · 1M Token Tam Hafıza)',
    model: 'gemini-2.5-flash',
    keyIpucu: 'AIza... (aistudio.google.com ücretsiz anahtar)',
  },
  groq: {
    id: 'groq',
    ad: 'Groq — Llama 3.3 70B (Ücretsiz · Çok Hızlı)',
    model: 'llama-3.3-70b-versatile',
    url: 'https://api.groq.com/openai/v1/chat/completions',
    keyIpucu: 'gsk_... (console.groq.com ücretsiz anahtar)',
    keyUrl: 'https://console.groq.com/keys',
  },
  grok: {
    id: 'grok',
    ad: 'Grok — xAI (grok-3-mini)',
    model: 'grok-3-mini',
    url: 'https://api.x.ai/v1/chat/completions',
    keyIpucu: 'xai-... (console.x.ai)',
    keyUrl: 'https://console.x.ai/',
  },
  openrouter: {
    id: 'openrouter',
    ad: 'OpenRouter — Claude / DeepSeek / Çoklu Model',
    model: 'google/gemini-2.5-flash',
    url: 'https://openrouter.ai/api/v1/chat/completions',
    keyIpucu: 'sk-or-... (openrouter.ai)',
    keyUrl: 'https://openrouter.ai/keys',
  },
  worker: {
    id: 'worker',
    ad: 'Özel Cloudflare Worker Proxy',
    model: 'worker',
    keyIpucu: 'https://rpg-ai-gm.<kullanici>.workers.dev',
  },
};

export const AI_SISTEM_PROMPT = {
  '5e': 'Sistem: D&D 5e (SRD). Zar mekaniği: 1d20 + bonus >= ZD. Oyuncunun tarayıcıda attığı gerçek zar sonucuna kesinlikle uy; kendin zar uydurma.',
  pf2e: 'Sistem: Pathfinder 2e (ORC). Her tur 3 Eylem Ekonomisi ve ±10 Kritik Başarı/Başarısızlık kuralını uygula. Oyuncunun gerçek zar sonucuna uy.',
  fate: 'Sistem: Fate Condensed. 4dF Fudge zarı, sahne Yönleri (Aspects) ve Fate Puanı harcamalarını merkeze al. Sinematik ve akıcı anlat.',
  d100: 'Sistem: Kozmik Korku (d100). Altında kal beceri testleri ve Akıl Sağlığı (Sanity) gerilimi. Savaş yerine araştırma, ipucu ve atmosfer kur.',
  vampire: 'Sistem: Vampire: The Masquerade (Gotik-Punk d10). d10 havuzu (6+ başarı), kırmızı Açlık Zarları (10=Vahşi Kritik, 1=Canavar Başarısızlığı), İnsanlık ve Maskeli Balo ikilemlerini işle.',
  ulke: 'Sistem: Yazılı Ülke RP & Strateji. Oyuncu bir devlet veya bey yönetir. Hazine, diplomasi, ordu ve halk dengesini tur bazlı yönet.',
};

export function sistemTalimatiKur({ sistemId, defter, bestiyerBaglam = '' }) {
  const kural = AI_SISTEM_PROMPT[sistemId] || AI_SISTEM_PROMPT['5e'];
  return [
    'Sen deneyimli, atmosferik ve oyuncunun seçimlerine saygılı bir Türkçe Masaüstü FRP Oyun Yöneticisisin (GM).',
    kural,
    'Kurallar:',
    '1) Her yanıtın 2 kısa paragraf (en fazla ~140 kelime) olsun — oyuncuyu yazı duvarına boğma.',
    '2) Yanıtın sonunda oyuncuya 3 kısa, somut hamle önerisi sun ama serbest yazabileceğini hissettir.',
    '3) Aşağıdaki Canlı Dünya & Karakter Defterini asla unutma; NPC adlarını, envanteri ve geçmiş kararları tutarlı koru.',
    '4) Oyuncu gerçek zar sonucu gönderdiyse o sonuca kesinlikle sadık kal.',
    '',
    '--- CANLI DÜNYA & KARAKTER DEFTERİ ---',
    `Karakter: ${defter.karakter || 'İsimsiz Gezgin'}`,
    `Durum / Kaynak: ${defter.durum || 'CP 12/12'}`,
    `Envanter: ${defter.envanter || 'Temel yol ekipmanı'}`,
    `Tanışılan NPC'ler & Görevler: ${defter.notlar || 'Henüz kayıt yok'}`,
    bestiyerBaglam ? `\n--- YEREL BESTİYER BİLGİSİ ---\n${bestiyerBaglam}` : '',
  ].filter(Boolean).join('\n');
}

export function kopyalaPaketiKur({ sistemId, defter, gecmis }) {
  const sistem = sistemTalimatiKur({ sistemId, defter });
  const sonlar = gecmis.slice(-6).map((m) => `${m.rol === 'user' ? 'OYUNCU' : 'GM'}: ${m.metin}`).join('\n');
  return `${sistem}\n\n--- OTURUM AKIŞI ---\n${sonlar || '(Yeni oturum — açılış sahnesini anlat!)'}`;
}

function hataMesaji(ad, durum, ham) {
  let msg = '';
  try { msg = JSON.parse(ham)?.error?.message || ''; } catch {}
  if (durum === 401 || durum === 403 || /API_KEY_INVALID|invalid.*key/i.test(ham)) {
    return `${ad}: API anahtarı geçersiz veya yetkisiz. Anahtarı kontrol edip tekrar dene.`;
  }
  if (durum === 429) {
    if (/credit|quota|billing|balance|insufficient/i.test(ham)) {
      return `${ad}: Bu hesapta API kredisi/kotası kalmamış (ChatGPT Plus aboneliği API kredisi içermez). Ücretsiz oynamak için yukarıdan Gemini (Ücretsiz) veya Groq (Ücretsiz) seçip 10 saniyede ücretsiz anahtar alabilirsin.`;
    }
    return `${ad}: İstek limiti doldu, birkaç saniye bekleyip tekrar dene.`;
  }
  if (durum === 503 || /high demand|overloaded|unavailable/i.test(ham)) {
    return `${ad}: Sunucular şu an çok yoğun (503). Birkaç saniye sonra tekrar dene veya Groq (Ücretsiz) seçeneğine geç.`;
  }
  return `${ad} hatası (${durum}): ${(msg || ham || 'Bilinmeyen hata').slice(0, 140)}`;
}

const GEMINI_YEDEKLER = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash', 'gemini-flash-latest'];
let aktifGeminiModel = GEMINI_YEDEKLER[0];

async function fetchZamanli(url, opts, ms = 28000) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ac.signal });
  } catch (e) {
    if (e?.name === 'AbortError') throw new Error('Sunucu 28 saniyede yanıt vermedi (zaman aşımı). Tekrar dene veya Groq (Ücretsiz) seç.');
    throw e;
  } finally {
    clearTimeout(t);
  }
}

async function geminiModellerBul(anahtar) {
  try {
    const r = await fetchZamanli('https://generativelanguage.googleapis.com/v1beta/models', {
      headers: { 'x-goog-api-key': anahtar },
    }, 10000);
    if (!r.ok) return [];
    const d = await r.json();
    return (d.models || [])
      .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map((m) => String(m.name || '').replace(/^models\//, ''))
      .filter((n) => /^gemini-.*flash/i.test(n) && !/image|tts|audio|live|computer|robotics|thinking/i.test(n))
      .sort().reverse();
  } catch { return []; }
}

async function geminiIstek(model, anahtar, body) {
  return fetchZamanli(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': anahtar },
    body: JSON.stringify(body),
  }, 28000);
}

export async function aiYanitAl({ saglayici, anahtar, workerUrl, sistemTalimati, gecmis }) {
  if (saglayici === 'worker') {
    if (!workerUrl) throw new Error('Cloudflare Worker URL girilmedi.');
    if (!/^https:\/\/|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(String(workerUrl).trim())) {
      throw new Error('Worker URL yalnızca https:// (veya yerel localhost) olabilir.');
    }
    const r = await fetch(workerUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ system: sistemTalimati, messages: gecmis }),
    });
    if (!r.ok) throw new Error(`Worker hatası (${r.status})`);
    const d = await r.json();
    return d.reply || d.text || d.choices?.[0]?.message?.content || 'Yanıt alınamadı.';
  }
  if (!anahtar) throw new Error('API anahtarı gerekli (yalnızca kendi tarayıcında saklanır).');
  if (saglayici === 'gemini') {
    const contents = gecmis.map((m) => ({
      role: m.rol === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.metin }],
    }));
    const body = {
      system_instruction: { parts: [{ text: sistemTalimati }] },
      contents,
      generationConfig: { temperature: 0.85, maxOutputTokens: 1200 },
    };
    const adaylar = [...new Set([aktifGeminiModel, ...GEMINI_YEDEKLER])];
    let r = null;
    for (let i = 0; i < adaylar.length; i++) {
      const mAd = adaylar[i];
      const istekGovde = /^gemini-2\.5/.test(mAd)
        ? { ...body, generationConfig: { ...body.generationConfig, thinkingConfig: { thinkingBudget: 0 } } }
        : body;
      r = await geminiIstek(mAd, anahtar, istekGovde);
      if (r.ok) { aktifGeminiModel = mAd; break; }
      if (r.status === 400 && /^gemini-2\.5/.test(mAd)) {
        r = await geminiIstek(mAd, anahtar, body);
        if (r.ok) { aktifGeminiModel = mAd; break; }
      }
      if (r.status !== 404 && r.status !== 503 && r.status !== 429) break;
      if (i === adaylar.length - 1) {
        const kesif = (await geminiModellerBul(anahtar)).filter((m) => !adaylar.includes(m));
        if (kesif[0]) adaylar.push(kesif[0]);
      }
    }
    if (!r || !r.ok) {
      const err = r ? await r.text().catch(() => '') : '';
      throw new Error(hataMesaji('Gemini', r?.status || 0, err));
    }
    const d = await r.json();
    const parts = d.candidates?.[0]?.content?.parts || [];
    const metin = parts.filter((p) => !p.thought && typeof p.text === 'string').map((p) => p.text).join('\n').trim();
    if (!metin) throw new Error('Gemini boş veya filtrelenmiş yanıt döndürdü; hamleni biraz farklı yazıp tekrar dene.');
    return metin;
  }
  const cfg = AI_SAGLAYICILAR[saglayici];
  if (!cfg?.url) throw new Error('Geçersiz sağlayıcı.');
  const messages = [
    { role: 'system', content: sistemTalimati },
    ...gecmis.map((m) => ({ role: m.rol === 'assistant' ? 'assistant' : 'user', content: m.metin })),
  ];
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${anahtar}` };
  if (saglayici === 'openrouter') {
    headers['HTTP-Referer'] = location.origin;
    headers['X-Title'] = 'RPG Community AI GM';
  }
  const r = await fetch(cfg.url, {
    method: 'POST',
    headers,
    body: JSON.stringify({ model: cfg.model, messages, temperature: 0.85, max_tokens: 600 }),
  });
  if (!r.ok) {
    const err = await r.text().catch(() => '');
    throw new Error(hataMesaji(cfg.ad, r.status, err));
  }
  const d = await r.json();
  return d.choices?.[0]?.message?.content || 'Yanıt alınamadı.';
}

export function hikayeMarkdownKur({ sistemId, defter, gecmis }) {
  const bas = `# ${defter.karakter || 'RPG Community'} — AI Roleplay Günlüğü\n\n- **Sistem:** ${sistemId}\n- **Durum:** ${defter.durum}\n- **Envanter:** ${defter.envanter}\n- **Notlar:** ${defter.notlar}\n\n---\n\n`;
  const govde = gecmis.map((m) => (m.rol === 'user' ? `**Oyuncu:** ${m.metin}` : `> **GM:** ${m.metin}`)).join('\n\n');
  return bas + govde + '\n';
}
