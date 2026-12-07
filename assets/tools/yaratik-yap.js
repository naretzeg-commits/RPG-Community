// Özel Homebrew Yaratık ve SRD Statblock Oluşturucu — 5e DMG Savunma/Saldırı CR Tahmin Motoru.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function duzenleyici(puan) {
  const n = Math.max(1, Math.min(30, Number(puan) || 10));
  const d = Math.floor((n - 10) / 2);
  return `${n} (${d >= 0 ? '+' : ''}${d})`;
}

// 5e DMG yaklaşımı: CP + ZS → Savunma ZD, Hasar/İsabet → Saldırı ZD
export function crTahmin(y) {
  const zs = Number(String(y.zs || '14').match(/\d+/)?.[0]) || 14;
  const cp = Number(String(y.cp || '45').match(/\d+/)?.[0]) || 45;
  const eyMetin = String(y.eylemler || '');
  const isabet = Number(eyMetin.match(/\+(\d+)\s*(?:isabet|saldırı|to hit)/i)?.[1]) || 4;
  // Basit hasar zarı toplamı tahmini (ör. 2d6+3)
  let turHasar = 0;
  for (const m of eyMetin.matchAll(/(\d+)d(\d+)(?:\s*\+\s*(\d+))?/gi)) {
    turHasar += Number(m[1]) * (Number(m[2]) / 2 + 0.5) + (Number(m[3]) || 0);
  }
  if (turHasar <= 0) turHasar = 12;

  const hpCr = cp <= 6 ? 0 : cp <= 35 ? 0.25 : cp <= 49 ? 0.5 : cp <= 70 ? 1 : cp <= 85 ? 2 : cp <= 100 ? 3 : cp <= 115 ? 4 : cp <= 130 ? 5 : cp <= 145 ? 6 : cp <= 160 ? 7 : cp <= 175 ? 8 : Math.min(20, Math.round(cp / 18));
  const beklenenZs = hpCr <= 3 ? 13 : hpCr <= 7 ? 15 : hpCr <= 12 ? 17 : 18;
  const savCr = Math.max(0, Math.round((hpCr + (zs - beklenenZs) / 2) * 4) / 4);

  const dprCr = turHasar <= 5 ? 0.25 : turHasar <= 8 ? 0.5 : turHasar <= 14 ? 1 : turHasar <= 20 ? 2 : turHasar <= 26 ? 3 : turHasar <= 32 ? 4 : turHasar <= 38 ? 5 : Math.min(20, Math.round(turHasar / 6.5));
  const beklenenAtk = dprCr <= 2 ? 3 : dprCr <= 4 ? 5 : dprCr <= 7 ? 6 : 8;
  const salCr = Math.max(0, Math.round((dprCr + (isabet - beklenenAtk) / 2) * 4) / 4);

  const onerilen = Math.max(0.125, Math.round(((savCr + salCr) / 2) * 2) / 2);
  const crStr = onerilen < 0.25 ? '1/8' : onerilen < 0.5 ? '1/4' : onerilen < 1 ? '1/2' : String(Math.round(onerilen));
  const yeterlilik = onerilen >= 17 ? 6 : onerilen >= 13 ? 5 : onerilen >= 9 ? 4 : onerilen >= 5 ? 3 : 2;
  return { savCr, salCr, onerilenCr: crStr, yeterlilik, turHasar: Math.round(turHasar) };
}

export function yaratikStatHtml(y) {
  const oz = String(y.ozellikler || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const ey = String(y.eylemler || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const t = crTahmin(y);
  const yetler = [['GÜÇ', y.guc], ['ÇEV', y.cev], ['DAY', y.day], ['ZEK', y.zek], ['BİL', y.bil], ['KAR', y.kar]];
  const svg = `<svg viewBox="0 0 360 74" role="img" aria-label="Yaratık yetenek çubukları" style="width:100%;height:auto;display:block;margin:8px 0 10px;">
    ${yetler.map(([ad, v], i) => {
      const n = Math.max(1, Math.min(30, Number(v) || 10));
      const pct = Math.min(100, Math.round((n / 24) * 100));
      const yy = i * 12 + 2;
      return `<text x="0" y="${yy + 9}" fill="currentColor" font-size="9" font-weight="700">${ad}</text>
      <rect x="34" y="${yy + 1}" width="268" height="8" rx="4" fill="currentColor" opacity=".12"/>
      <rect x="34" y="${yy + 1}" width="${(pct * 2.68).toFixed(1)}" height="8" rx="4" fill="#e4002b" opacity=".85"/>
      <text x="358" y="${yy + 9}" text-anchor="end" fill="currentColor" font-size="9" font-weight="700">${duzenleyici(n)}</text>`;
    }).join('')}
  </svg>`;
  return `<div class="ui ui-panel statblock">
<h2 class="statblock__name">${esc(y.ad || 'Yeni Varlık')}</h2>
<p class="statblock__type">${esc(y.tur || 'Orta boy canavar, tarafsız')}</p>
<dl class="statblock__core">
  <div><dt>Zırh sınıfı</dt><dd>${esc(y.zs || '14')}</dd></div>
  <div><dt>Can puanı</dt><dd>${esc(y.cp || '45 (6d8+18)')}</dd></div>
  <div><dt>Hız</dt><dd>${esc(y.hiz || '9 m')}</dd></div>
</dl>
<dl class="statblock__abil">
  <div><dt>GÜÇ</dt><dd>${duzenleyici(y.guc)}</dd></div>
  <div><dt>ÇEV</dt><dd>${duzenleyici(y.cev)}</dd></div>
  <div><dt>DAY</dt><dd>${duzenleyici(y.day)}</dd></div>
  <div><dt>ZEK</dt><dd>${duzenleyici(y.zek)}</dd></div>
  <div><dt>BİL</dt><dd>${duzenleyici(y.bil)}</dd></div>
  <div><dt>KAR</dt><dd>${duzenleyici(y.kar)}</dd></div>
</dl>
${svg}
<p><b>Zorluk.</b> ${esc(y.zorluk || '2 (450 TP)')} · <b>5e DMG Tahmini:</b> ZD ${esc(t.onerilenCr)} (Savunma ${t.savCr} / Saldırı ${t.salCr} · Yeterlilik +${t.yeterlilik} · Ort. Tur Hasarı ~${t.turHasar})</p>
${oz.length ? `<h3>Özellikler</h3>${oz.map((s) => `<p>${esc(s)}</p>`).join('')}` : ''}
${ey.length ? `<h3>Eylemler</h3>${ey.map((s) => `<p>${esc(s)}</p>`).join('')}` : ''}
</div>`;
}

export function yaratikMetin(y) {
  const t = crTahmin(y);
  return [
    `${y.ad || 'Yeni Varlık'} — ${y.tur || 'Orta boy canavar'}`,
    `ZS: ${y.zs} | CP: ${y.cp} | Hız: ${y.hiz} | Zorluk: ${y.zorluk} (DMG Tahmini: ZD ${t.onerilenCr}, +${t.yeterlilik})`,
    `GÜÇ ${duzenleyici(y.guc)} | ÇEV ${duzenleyici(y.cev)} | DAY ${duzenleyici(y.day)} | ZEK ${duzenleyici(y.zek)} | BİL ${duzenleyici(y.bil)} | KAR ${duzenleyici(y.kar)}`,
    '',
    'Özellikler:',
    y.ozellikler || '-',
    '',
    'Eylemler:',
    y.eylemler || '-',
  ].join('\n');
}
