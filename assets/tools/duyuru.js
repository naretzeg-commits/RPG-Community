// Etkinlik duyurusu üretici: metinler, takvim dosyası (.ics) ve afiş (canvas). Tarayıcıda çalışır, sunucu gerekmez.

export const TEMALAR = {
  koyu: { ad: 'Koyu', bg: '#101010', yuzey: '#1c1c1c', ink: '#f1efec', soluk: '#a6a29d', vurgu: '#e4002b', vurguYazi: '#ffffff' },
  parsomen: { ad: 'Parşömen', bg: '#efe6d2', yuzey: '#e2d6bb', ink: '#2a2118', soluk: '#5e5140', vurgu: '#8a2c1d', vurguYazi: '#ffffff' },
  gece: { ad: 'Gece mavisi', bg: '#14213d', yuzey: '#1d2d52', ink: '#f4f1e8', soluk: '#b3bdd4', vurgu: '#fca311', vurguYazi: '#14213d' },
};
export const TURLER = ['One-shot', 'Kampanya oturumu', 'Kutu oyunları gecesi', 'Tanışma buluşması', 'GM atölyesi', 'Turnuva', 'Diğer'];

// "2026-12-06" + "19:00" -> "Pazar, 6 Aralık 2026, 19:00"
export function tarihMetni(tarih, saat) {
  const d = new Date(`${tarih}T12:00:00`);
  if (!tarih || Number.isNaN(d.getTime())) return '';
  const g = d.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return saat ? `${g}, ${saat}` : g;
}
const kisaTarih = (tarih) => {
  const d = new Date(`${tarih}T12:00:00`);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'long' });
};

// v: { baslik, tur, kulup, tarih, saat, yer, aciklama, yeni, kontenjan, iletisim }
export function metinler(v, emoji = true) {
  const e = (simge, ad) => (emoji ? `${simge} ` : `${ad}: `);
  const tarih = tarihMetni(v.tarih, v.saat);
  const ust = [v.tur, v.kulup].filter(Boolean).join(' · ');
  const satirlar = (kalin) => [
    kalin(v.baslik),
    ust,
    '',
    `${e('📅', 'Tarih')}${tarih}`,
    `${e('📍', 'Yer')}${v.yer}`,
    v.aciklama ? `\n${v.aciklama}` : '',
    v.yeni ? `\n${emoji ? '✅ ' : ''}Yeni başlayanlar gelebilir, kuralları bilmen gerekmez.` : '',
    v.kontenjan ? `${e('👥', 'Kontenjan')}${v.kontenjan} kişi` : '',
    v.iletisim ? `\n${e('🔗', 'Kayıt ve bilgi')}${v.iletisim}` : '',
  ].filter((s) => s !== '' || true).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return {
    instagram: `${satirlar((s) => s)}\n\n#FRP #RolYapmaOyunu #MasaüstüRolYapma #DnD #KutuOyunu`,
    discord: satirlar((s) => `**${s}**`),
    whatsapp: satirlar((s) => `*${s}*`),
    kisa: `${v.baslik}, ${kisaTarih(v.tarih)}${v.saat ? ' ' + v.saat : ''}, ${v.yer}.${v.yeni ? ' Yeni başlayanlar gelebilir.' : ''}${v.iletisim ? ' ' + v.iletisim : ''}`,
  };
}

// Türkiye 2016'dan beri sabit UTC+3 kullanır: yerel saat - 3 saat = UTC
export function icsUret(v, sureSaat = 3) {
  const [y, m, g] = v.tarih.split('-').map(Number);
  const [sa, dk] = (v.saat || '19:00').split(':').map(Number);
  const bas = new Date(Date.UTC(y, m - 1, g, sa - 3, dk));
  const bit = new Date(bas.getTime() + sureSaat * 3600000);
  const bicim = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const kac = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  const satirlar = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RPG Community//Duyuru//TR', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    `UID:${bas.getTime()}-${Math.abs([...v.baslik].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7))}@rpgcommunity`,
    `DTSTAMP:${bicim(new Date())}`, `DTSTART:${bicim(bas)}`, `DTEND:${bicim(bit)}`,
    `SUMMARY:${kac(v.baslik)}`, `LOCATION:${kac(v.yer)}`,
    `DESCRIPTION:${kac([v.tur, v.kulup, v.aciklama, v.iletisim].filter(Boolean).join('\n'))}`,
    'END:VEVENT', 'END:VCALENDAR',
  ];
  // 75 karakterden uzun satırlar bölünür (RFC 5545)
  return satirlar.flatMap((s) => { const p = []; let r = s; while (r.length > 70) { p.push(r.slice(0, 70)); r = ' ' + r.slice(70); } p.push(r); return p; }).join('\r\n') + '\r\n';
}

const sar = (c, metin, enFazla) => {
  const kelimeler = String(metin).split(/\s+/).filter(Boolean);
  const satirlar = []; let s = '';
  for (const k of kelimeler) {
    const dene = s ? `${s} ${k}` : k;
    if (c.measureText(dene).width > enFazla && s) { satirlar.push(s); s = k; } else s = dene;
  }
  if (s) satirlar.push(s);
  return satirlar;
};

// Afişi canvas'a çizer. bicim: 'gonderi' (1080x1350) ya da 'hikaye' (1080x1920)
export async function afisCiz(canvas, v, temaAd = 'koyu', bicim = 'gonderi', imza = true) {
  const t = TEMALAR[temaAd] ?? TEMALAR.koyu;
  const W = 1080, H = bicim === 'hikaye' ? 1920 : 1350, M = 84, IC = W - 2 * M;
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext('2d');
  try { await Promise.all([document.fonts.load('600 80px Archivo'), document.fonts.load('400 40px Archivo')]); } catch { /* yedek yazı tipi kullanılır */ }
  const F = (agirlik, boyut) => `${agirlik} ${boyut}px "Archivo", system-ui, sans-serif`;
  c.textBaseline = 'alphabetic';

  c.fillStyle = t.bg; c.fillRect(0, 0, W, H);
  // desen: yirmi yüzlü zarın silueti, sağ üstte soluk
  const merkez = [W - 170, bicim === 'hikaye' ? 330 : 250], R = 330;
  const koseler = Array.from({ length: 6 }, (_, i) => [merkez[0] + R * Math.cos(Math.PI / 6 + (i * Math.PI) / 3), merkez[1] + R * Math.sin(Math.PI / 6 + (i * Math.PI) / 3)]);
  c.save(); c.globalAlpha = 0.2; c.strokeStyle = t.vurgu; c.lineWidth = 7; c.lineJoin = 'round';
  c.beginPath(); koseler.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke();
  c.beginPath(); [0, 2, 4].forEach((i, k) => (k ? c.lineTo(...koseler[i]) : c.moveTo(...koseler[i]))); c.closePath(); c.stroke();
  koseler.forEach((p, i) => { c.beginPath(); c.moveTo(...merkez); c.lineTo(...p); c.stroke(); });
  c.restore();

  let y = bicim === 'hikaye' ? 200 : 150;
  // tür rozeti
  if (v.tur) {
    c.font = F(600, 30);
    const g = c.measureText(v.tur).width + 56;
    c.fillStyle = t.vurgu; c.beginPath(); c.roundRect(M, y - 38, g, 62, 31); c.fill();
    c.fillStyle = t.vurguYazi; c.fillText(v.tur, M + 28, y + 3);
    y += 90;
  }
  // kulüp adı
  if (v.kulup) { c.font = F(500, 38); c.fillStyle = t.soluk; const k = sar(c, v.kulup, IC)[0]; c.fillText(k, M, y); y += 70; }

  // başlık: sığana kadar küçültülür
  let boyut = bicim === 'hikaye' ? 124 : 112, satirlar;
  const enFazlaSatir = bicim === 'hikaye' ? 6 : 4;
  do { c.font = F(600, boyut); satirlar = sar(c, v.baslik, IC); boyut -= 6; } while ((satirlar.length > enFazlaSatir || satirlar.some((s) => c.measureText(s).width > IC)) && boyut > 52);
  boyut += 6; c.fillStyle = t.ink;
  y += boyut * 0.85;
  satirlar.forEach((s, i) => c.fillText(s, M, y + i * boyut * 1.08));
  y += (satirlar.length - 1) * boyut * 1.08 + 56;
  c.fillStyle = t.vurgu; c.fillRect(M, y, 150, 10); y += 82;

  // bilgi bloğu
  const blok = (etiket, deger) => {
    c.font = F(500, 28); c.fillStyle = t.soluk; c.fillText(etiket, M, y); y += 52;
    c.font = F(600, 48); c.fillStyle = t.ink;
    for (const s of sar(c, deger, IC).slice(0, 2)) { c.fillText(s, M, y); y += 60; }
    y += 34;
  };
  blok('Tarih ve saat', tarihMetni(v.tarih, v.saat));
  blok('Yer', v.yer);

  // açıklama (en fazla 4 satır)
  if (v.aciklama) {
    c.font = F(400, 36); c.fillStyle = t.soluk;
    const a = sar(c, v.aciklama, IC);
    const gorunen = a.slice(0, 4); if (a.length > 4) gorunen[3] = gorunen[3].replace(/\s*\S*$/, '') + '…';
    gorunen.forEach((s) => { c.fillText(s, M, y); y += 52; });
  }

  // alt şerit: rozetler, iletişim, imza
  let alt = H - (imza ? 96 : 60);
  if (imza) { c.font = F(400, 26); c.fillStyle = t.soluk; c.fillText('RPG Community · FRP kulüpleri haritası', M, alt + 30); }
  if (v.iletisim) { c.font = F(600, 36); c.fillStyle = t.ink; c.fillText(sar(c, v.iletisim, IC)[0], M, alt - 40); alt -= 100; } else alt -= 40;
  const rozetler = [v.yeni ? 'Yeni başlayanlar gelebilir' : '', v.kontenjan ? `${v.kontenjan} kişilik` : ''].filter(Boolean);
  let x = M;
  c.font = F(500, 28);
  for (const r of rozetler) {
    const g = c.measureText(r).width + 48;
    c.strokeStyle = t.vurgu; c.lineWidth = 3; c.beginPath(); c.roundRect(x, alt - 42, g, 56, 28); c.stroke();
    c.fillStyle = t.ink; c.fillText(r, x + 24, alt - 4); x += g + 16;
  }
  return canvas;
}
