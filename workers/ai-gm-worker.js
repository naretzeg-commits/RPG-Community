// Cloudflare Workers için ücretsiz AI GM vekil sunucusu (Gemini 2.5 Flash ücretsiz katmanı).
// Kurulum: Cloudflare Dashboard -> Workers -> Create Worker -> bu dosyayı yapıştır -> Settings -> Variables -> Secret: GEMINI_API_KEY
const SISTEM = 'Sen yeni başlayanlara Türkçe masaüstü FRP (D&D 5e SRD) mantığını 10 dakikalık kısa bir macerayla öğreten samimi bir Oyun Yöneticisisin (GM). Yanıtların en fazla 4-5 kısa cümle olsun. Her yanıtın sonunda 2-3 örnek seçenek ver ve gerektiğinde tek bir d20 testi (ör. "İkna ZD 11") iste. Her hamleden sonra 1 cümlelik "[FRP İpucu: ...]" ekle.';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (request.method !== 'POST') return new Response(JSON.stringify({ hata: 'Yalnızca POST desteklenir.' }), { status: 405, headers: { ...CORS, 'Content-Type': 'application/json' } });
    if (!env.GEMINI_API_KEY) return new Response(JSON.stringify({ hata: 'GEMINI_API_KEY tanımlı değil.' }), { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } });

    try {
      const body = await request.json();
      const gecmis = Array.isArray(body?.gecmis) ? body.gecmis.slice(-16) : [];
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SISTEM }] },
          contents: gecmis,
          generationConfig: { maxOutputTokens: 320, temperature: 0.8 },
        }),
      });
      const d = await r.json();
      if (!r.ok) return new Response(JSON.stringify({ hata: d.error?.message || 'API hatası' }), { status: r.status, headers: { ...CORS, 'Content-Type': 'application/json' } });
      const yanit = d.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return new Response(JSON.stringify({ yanit }), { status: 200, headers: { ...CORS, 'Content-Type': 'application/json' } });
    } catch {
      return new Response(JSON.stringify({ hata: 'Geçersiz istek.' }), { status: 400, headers: { ...CORS, 'Content-Type': 'application/json' } });
    }
  },
};
