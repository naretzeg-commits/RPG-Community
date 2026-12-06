// Ortak dışa aktarım ve araçlar arası aktarım yardımcıları (.md, PNG kart, oturum aktarımı).

export function mdIndir(dosyaAdi, metin) {
  const ad = dosyaAdi.endsWith('.md') ? dosyaAdi : `${dosyaAdi}.md`;
  const blob = new Blob([metin], { type: 'text/markdown;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = ad;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function satirSar(ctx, metin, maxGenislik) {
  const kelimeler = String(metin || '').split(/\s+/);
  const satirlar = [];
  let gecerli = '';
  for (const k of kelimeler) {
    const deneme = gecerli ? `${gecerli} ${k}` : k;
    if (ctx.measureText(deneme).width > maxGenislik && gecerli) {
      satirlar.push(gecerli);
      gecerli = k;
    } else {
      gecerli = deneme;
    }
  }
  if (gecerli) satirlar.push(gecerli);
  return satirlar;
}

export function kartPngIndir({ baslik = 'RPG Community', alt = '', satirlar = [], dipnot = 'RPG Community · Türkçe FRP ve Yazılı RP', dosyaAdi = 'kart.png' } = {}) {
  const w = 1200, h = 675;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');

  // Koyu editoryal zemin
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, 0, w, h);

  // İnce çerçeve ve üst vurgu çizgisi
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, w - 56, h - 56);
  ctx.fillStyle = '#d96b38';
  ctx.fillRect(28, 28, w - 56, 6);

  // Başlık
  ctx.fillStyle = '#f1efec';
  ctx.font = '700 42px system-ui, -apple-system, sans-serif';
  ctx.fillText(String(baslik).slice(0, 48), 64, 108);

  if (alt) {
    ctx.fillStyle = '#b4afa8';
    ctx.font = '500 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(String(alt).slice(0, 86), 64, 148);
  }

  // Ayırıcı
  ctx.fillStyle = '#2d2d2d';
  ctx.fillRect(64, 170, w - 128, 2);

  // İçerik satırları
  let y = 216;
  ctx.font = '400 23px system-ui, -apple-system, sans-serif';
  for (const s of satirlar) {
    if (y > h - 100) break;
    const parcalar = satirSar(ctx, s, w - 128);
    ctx.fillStyle = '#e7e4df';
    for (const p of parcalar) {
      if (y > h - 100) break;
      ctx.fillText(p, 64, y);
      y += 32;
    }
    y += 10;
  }

  // Dipnot
  ctx.fillStyle = '#8f8a83';
  ctx.font = '500 18px ui-monospace, monospace';
  ctx.fillText(dipnot, 64, h - 54);

  const a = document.createElement('a');
  a.href = c.toDataURL('image/png');
  a.download = dosyaAdi.endsWith('.png') ? dosyaAdi : `${dosyaAdi}.png`;
  a.click();
}

export const OTURUM_AKTAR_ANAHTAR = 'rpgcommunity-oturum-aktar-v1';

export function oturumaAktar({ alan = 'notlar', metin = '' } = {}) {
  try {
    const mevcut = JSON.parse(localStorage.getItem(OTURUM_AKTAR_ANAHTAR) || '[]');
    const liste = Array.isArray(mevcut) ? mevcut : [];
    liste.push({ alan, metin: String(metin || '').trim(), zaman: Date.now() });
    localStorage.setItem(OTURUM_AKTAR_ANAHTAR, JSON.stringify(liste.slice(-20)));
    return true;
  } catch {
    return false;
  }
}

// Sunucusuz "Bağlantıyla Paylaş": veriyi UTF-8 base64 ile URL hash'ine yazar/okur
export function linkKodla(veri) {
  const bytes = new TextEncoder().encode(JSON.stringify(veri));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return `${location.origin}${location.pathname}#veri=${encodeURIComponent(btoa(bin))}`;
}

export function linkCoz() {
  try {
    const m = location.hash.match(/veri=([^&]+)/);
    if (!m || m[1].length > 65536) return null;
    const bin = atob(decodeURIComponent(m[1]));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}
