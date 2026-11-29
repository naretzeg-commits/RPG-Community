// Ironsworn (CC BY 4.0, Shawn Tomkin) Solo FRP Rehberi ve Demir Yemin (Vow) Defteri.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const DERECE_ADIM = {
  'Zahmetli': 12,   // 3 kutu (12 tik)
  'Tehlikeli': 8,   // 2 kutu (8 tik)
  'Zorlu': 4,       // 1 kutu (4 tik)
  'Aşırı': 2,       // yarım kutu (2 tik)
  'Destansı': 1,    // çeyrek kutu (1 tik)
};

export const DERECELER = Object.keys(DERECE_ADIM);

export function yeminEkle(liste, { baslik, derece = 'Tehlikeli', not = '' }) {
  const b = String(baslik || '').trim();
  if (!b) return liste;
  return [...liste, {
    id: `y-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    baslik: b,
    derece: DERECE_ADIM[derece] ? derece : 'Tehlikeli',
    tik: 0, // 0..40 (10 kutu x 4 tik)
    not: String(not || '').trim(),
  }];
}

export function yeminIlerlet(liste, id, yon = 1) {
  return liste.map((y) => {
    if (y.id !== id) return y;
    const adim = DERECE_ADIM[y.derece] || 4;
    const yeni = Math.max(0, Math.min(40, y.tik + yon * adim));
    return { ...y, tik: yeni };
  });
}

export function yeminSil(liste, id) {
  return liste.filter((y) => y.id !== id);
}

export function kutuCubugu(tik) {
  const dolu = Math.floor(tik / 4);
  const kalan = tik % 4;
  return `${dolu}/10 kutu${kalan ? ` (+${kalan}/4)` : ''}`;
}

export function yeminListeHtml(liste) {
  if (!liste.length) {
    return '<li><span class="rows__name">Henüz yemin yok</span><p>Soldaki formdan ilk Demir Yeminini ekle.</p><span class="rows__value">0/10</span></li>';
  }
  return liste.map((y) => `<li>
    <span class="rows__name">${esc(y.baslik)} <span class="muted">(${esc(y.derece)})</span></span>
    <p>${y.not ? esc(y.not) + ' · ' : ''}<b>İlerleme:</b> ${kutuCubugu(y.tik)}</p>
    <span class="rows__value">
      <button class="btn btn--secondary" type="button" data-ileri="${esc(y.id)}">+İlerle</button>
      <button class="btn btn--secondary" type="button" data-geri="${esc(y.id)}">-Geri</button>
      <button class="btn btn--secondary" type="button" data-sil="${esc(y.id)}">Sil</button>
    </span>
  </li>`).join('');
}
