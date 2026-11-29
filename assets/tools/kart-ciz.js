// Tarayıcıda PNG kart çizimi için ortak yardımcılar (Discord'a atılacak karakter kartı ve masa günlüğü görseli).
export const RENK = { zemin: '#101010', yuzey: '#1a1a1a', yazi: '#f1efec', soluk: '#a6a29d', vurgu: '#e4002b', cizgi: 'rgba(241,239,236,0.16)' };

// Metni verilen genişliğe sığacak satırlara böler. ölç: (metin) => piksel genişliği
export function satirlaraBol(metin, genislik, olc) {
  const kelimeler = String(metin ?? '').split(/\s+/).filter(Boolean);
  const satirlar = [];
  let satir = '';
  for (const k of kelimeler) {
    const deneme = satir ? satir + ' ' + k : k;
    if (olc(deneme) <= genislik || !satir) satir = deneme;
    else { satirlar.push(satir); satir = k; }
  }
  if (satir) satirlar.push(satir);
  return satirlar;
}

// Sekiz köşeli Selçuklu yıldızı (iki kare)
export function yildizCiz(c, x, y, r, renk, kalinlik = 2) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = renk;
  c.lineWidth = kalinlik;
  for (const aci of [0, Math.PI / 4]) {
    c.save();
    c.rotate(aci);
    c.strokeRect(-r, -r, 2 * r, 2 * r);
    c.restore();
  }
  c.restore();
}

// Kilim bordürü: yatay elmas dizisi
export function kilimCiz(c, x, y, genislik, renk, boy = 16) {
  c.save();
  c.fillStyle = renk;
  for (let px = x; px + boy <= x + genislik; px += boy * 2) {
    c.beginPath();
    c.moveTo(px + boy / 2, y);
    c.lineTo(px + boy, y + boy / 2);
    c.lineTo(px + boy / 2, y + boy);
    c.lineTo(px, y + boy / 2);
    c.closePath();
    c.fill();
  }
  c.restore();
}

// Çerçeveli zemin: koyu zemin, ince çizgi, köşelerde yıldız
export function zeminCiz(c, g, y) {
  c.fillStyle = RENK.zemin;
  c.fillRect(0, 0, g, y);
  c.strokeStyle = RENK.cizgi;
  c.lineWidth = 2;
  c.strokeRect(24, 24, g - 48, y - 48);
  for (const [px, py] of [[24, 24], [g - 24, 24], [24, y - 24], [g - 24, y - 24]]) { c.fillStyle = RENK.zemin; c.fillRect(px - 14, py - 14, 28, 28); yildizCiz(c, px, py, 9, RENK.vurgu, 2); }
}

// Dosya adı için güvenli kısaltma
export const dosyaAdi = (s, yedek = 'kart') => (String(s ?? '').normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || yedek);

export function pngIndir(canvas, ad) {
  canvas.toBlob((b) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = ad + '.png';
    a.click();
    URL.revokeObjectURL(a.href);
  }, 'image/png');
}
