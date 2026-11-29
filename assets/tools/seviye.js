// D&D 5e SRD 5.1 (CC BY 4.0) Seviye Atlama ve Çoklu Sınıf (Multiclass) Rehberi.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const SRD_SEVIYE_SINIFLAR = [
  { ad: 'Barbar', zar: 'd12', ortCan: 7, coklu: 'Güç 13', altSinif: 3, ekstraSaldiri: 5, buyu: 'Yok', asi: [4, 8, 12, 16, 19] },
  { ad: 'Ozan (Bard)', zar: 'd8', ortCan: 5, coklu: 'Karizma 13', altSinif: 3, ekstraSaldiri: null, buyu: 'Tam büyücü (1–9. sv)', asi: [4, 8, 12, 16, 19] },
  { ad: 'Rahip (Cleric)', zar: 'd8', ortCan: 5, coklu: 'Bilgelik 13', altSinif: 1, ekstraSaldiri: null, buyu: 'Tam büyücü (1–9. sv)', asi: [4, 8, 12, 16, 19] },
  { ad: 'Druid', zar: 'd8', ortCan: 5, coklu: 'Bilgelik 13', altSinif: 2, ekstraSaldiri: null, buyu: 'Tam büyücü (1–9. sv)', asi: [4, 8, 12, 16, 19] },
  { ad: 'Savaşçı (Fighter)', zar: 'd10', ortCan: 6, coklu: 'Güç 13 veya Çeviklik 13', altSinif: 3, ekstraSaldiri: 5, buyu: 'Yok (SRD Şampiyon)', asi: [4, 6, 8, 12, 14, 16, 19] },
  { ad: 'Keşiş (Monk)', zar: 'd8', ortCan: 5, coklu: 'Çeviklik 13 ve Bilgelik 13', altSinif: 3, ekstraSaldiri: 5, buyu: 'Yok (Ki puanı)', asi: [4, 8, 12, 16, 19] },
  { ad: 'Şövalye (Paladin)', zar: 'd10', ortCan: 6, coklu: 'Güç 13 ve Karizma 13', altSinif: 3, ekstraSaldiri: 5, buyu: 'Yarım büyücü (2. sv\'den)', asi: [4, 8, 12, 16, 19] },
  { ad: 'Korucu (Ranger)', zar: 'd10', ortCan: 6, coklu: 'Çeviklik 13 ve Bilgelik 13', altSinif: 3, ekstraSaldiri: 5, buyu: 'Yarım büyücü (2. sv\'den)', asi: [4, 8, 12, 16, 19] },
  { ad: 'Düzenbaz (Rogue)', zar: 'd8', ortCan: 5, coklu: 'Çeviklik 13', altSinif: 3, ekstraSaldiri: null, buyu: 'Yok (Sinsi Saldırı artar)', asi: [4, 8, 10, 12, 16, 19] },
  { ad: 'Efsuncu (Sorcerer)', zar: 'd6', ortCan: 4, coklu: 'Karizma 13', altSinif: 1, ekstraSaldiri: null, buyu: 'Tam büyücü (1–9. sv)', asi: [4, 8, 12, 16, 19] },
  { ad: 'Antlaşmacı (Warlock)', zar: 'd8', ortCan: 5, coklu: 'Karizma 13', altSinif: 1, ekstraSaldiri: null, buyu: 'Antlaşma Büyüsü (kısa dinlenmede yenilenir)', asi: [4, 8, 12, 16, 19] },
  { ad: 'Büyücü (Wizard)', zar: 'd6', ortCan: 4, coklu: 'Zekâ 13', altSinif: 2, ekstraSaldiri: null, buyu: 'Tam büyücü (1–9. sv)', asi: [4, 8, 12, 16, 19] },
];

export const TP_ESIKLERI = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];

export function uzmanlikBonusu(seviye) {
  const s = Math.max(1, Math.min(20, Number(seviye) || 1));
  return Math.floor((s - 1) / 4) + 2;
}

export function seviyeOzeti(sinifAd, seviye) {
  const s = Math.max(1, Math.min(20, Number(seviye) || 1));
  const c = SRD_SEVIYE_SINIFLAR.find((x) => x.ad === sinifAd) || SRD_SEVIYE_SINIFLAR[0];
  const kazanclar = [
    `Can Puanı artışı: 1${c.zar} (veya sabit ${c.ortCan}) + Dayanıklılık düzenleyicisi`,
    `Uzmanlık bonusu: +${uzmanlikBonusu(s)} (gerekli toplam TP: ${TP_ESIKLERI[s - 1].toLocaleString('tr-TR')})`,
  ];
  if (s === c.altSinif) kazanclar.push('Alt sınıf (Archetype / Alan / Okul) seçimi açılır!');
  if (c.asi.includes(s)) kazanclar.push('Yetenek Puanı Artışı (+2 veya iki ayrı yeteneğe +1/+1) kazanırsın!');
  if (c.ekstraSaldiri === s) kazanclar.push('Ekstra Saldırı (Extra Attack): Saldırı eyleminde 2 kez vurursun!');
  if (c.ad.startsWith('Düzenbaz') && s % 2 === 1) kazanclar.push(`Sinsi Saldırı hasarı ${Math.ceil(s / 2)}d6 olur.`);
  return { sinif: c, seviye: s, uzmanlik: uzmanlikBonusu(s), tp: TP_ESIKLERI[s - 1], kazanclar };
}

export function seviyeHtml(o) {
  return `<article class="rapor">
<h1>${esc(o.sinif.ad)} — ${o.seviye}. Seviye Kontrol Listesi</h1>
<p><b>Can Zarı:</b> ${esc(o.sinif.zar)} · <b>Uzmanlık:</b> +${o.uzmanlik} · <b>Çoklu Sınıf Önkoşulu:</b> ${esc(o.sinif.coklu)}</p>
<h2>Bu seviyede neler değişiyor?</h2>
<ul>${o.kazanclar.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>
<h2>Genel sınıf bilgisi</h2>
<ul>
  <li><b>Büyü ilerlemesi:</b> ${esc(o.sinif.buyu)}</li>
  <li><b>Alt sınıf seviyesi:</b> ${o.sinif.altSinif}. seviye</li>
  <li><b>Yetenek Artışı (ASI) seviyeleri:</b> ${o.sinif.asi.join(', ')}. seviyeler</li>
</ul>
<p><small>Wizards of the Coast LLC, SRD 5.1 (CC BY 4.0) kurallarına uygundur.</small></p>
</article>`;
}
