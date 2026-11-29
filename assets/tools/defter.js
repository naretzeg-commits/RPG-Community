// Etkinlik defteri: etkinlik kaydı, dönem özeti, faaliyet raporu taslağı, CSV ve yedek. Tarayıcıda çalışır, sunucu gerekmez.
import { TURLER } from './duyuru.js';

export const TURLER_DEFTER = TURLER;
const ENFAZLA = { etkinlik: 2000, kisa: 120, uzun: 1200 };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const tarihUzun = (iso) => {
  const d = new Date(`${iso}T12:00:00`);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
};

// Akademik yıl 1 Eylül'de başlar, 31 Ağustos'ta biter.
export function akademikYil(d = new Date()) {
  const bas = d.getMonth() >= 8 ? d.getFullYear() : d.getFullYear() - 1;
  return { bas: `${bas}-09-01`, bit: `${bas + 1}-08-31`, ad: `${bas}-${bas + 1}` };
}

// ISO tarihler (YYYY-MM-DD) sözlük sırasıyla karşılaştırılabilir; sınırlar dahildir.
export const donemdekiler = (liste, bas, bit) =>
  liste.filter((e) => e.tarih >= bas && e.tarih <= bit).sort((a, b) => a.tarih.localeCompare(b.tarih) || a.baslik.localeCompare(b.baslik, 'tr'));

export function ozet(liste) {
  const sayili = liste.filter((e) => Number.isFinite(e.katilimci));
  const katilim = sayili.reduce((t, e) => t + e.katilimci, 0);
  const turler = {};
  for (const e of liste) turler[e.tur] = (turler[e.tur] || 0) + 1;
  const enKalabalik = sayili.reduce((en, e) => (!en || e.katilimci > en.katilimci ? e : en), null);
  return {
    toplam: liste.length, katilim, sayiliEtkinlik: sayili.length,
    ortalama: sayili.length ? Math.round(katilim / sayili.length) : 0,
    turler: Object.entries(turler).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'tr')),
    enKalabalik,
  };
}

const donemMetni = (bas, bit) => `${tarihUzun(bas)} – ${tarihUzun(bit)}`;
const ozetCumlesi = (o) => o.toplam === 0 ? 'Seçilen dönemde kayıtlı etkinlik yok.'
  : `Bu dönemde ${o.toplam} etkinlik düzenlendi.${o.sayiliEtkinlik ? ` Katılımı kaydedilen ${o.sayiliEtkinlik} etkinliğe toplam ${o.katilim} kişi katıldı, etkinlik başına ortalama ${o.ortalama} kişi.` : ' Katılımcı sayısı girilmemiş.'}`;

export function raporMetin(kulup, bas, bit, liste) {
  const o = ozet(liste);
  const satirlar = [
    `${kulup || 'Kulüp'} Faaliyet Raporu`, `Dönem: ${donemMetni(bas, bit)}`, '', ozetCumlesi(o),
  ];
  if (o.turler.length) satirlar.push(`Etkinlik türleri: ${o.turler.map(([t, n]) => `${t} (${n})`).join(', ')}.`);
  if (o.enKalabalik) satirlar.push(`En kalabalık etkinlik: ${o.enKalabalik.baslik} (${o.enKalabalik.katilimci} kişi).`);
  if (liste.length) {
    satirlar.push('', 'Etkinlikler');
    for (const e of liste) satirlar.push(`- ${tarihUzun(e.tarih)}, ${e.baslik} (${e.tur}${e.yer ? `, ${e.yer}` : ''}${Number.isFinite(e.katilimci) ? `, ${e.katilimci} kişi` : ''})${e.ozet ? `: ${e.ozet}` : ''}`);
  }
  satirlar.push('', 'Bu belge bir taslaktır; üniversitenin ya da derneğin kendi rapor şablonuna göre düzenleyin.');
  return satirlar.join('\n');
}

export function raporHtml(kulup, bas, bit, liste) {
  const o = ozet(liste);
  const satir = (e) => `<tr><td>${esc(tarihUzun(e.tarih))}</td><td>${esc(e.baslik)}</td><td>${esc(e.tur)}</td><td>${esc(e.yer)}</td><td>${Number.isFinite(e.katilimci) ? e.katilimci : '-'}</td></tr>`;
  return `<h1>${esc(kulup || 'Kulüp')} Faaliyet Raporu</h1>
<p><b>Dönem:</b> ${esc(donemMetni(bas, bit))}</p>
<p>${esc(ozetCumlesi(o))}</p>
${o.turler.length ? `<p><b>Etkinlik türleri:</b> ${esc(o.turler.map(([t, n]) => `${t} (${n})`).join(', '))}.</p>` : ''}
${o.enKalabalik ? `<p><b>En kalabalık etkinlik:</b> ${esc(o.enKalabalik.baslik)} (${o.enKalabalik.katilimci} kişi).</p>` : ''}
${liste.length ? `<h2>Etkinlikler</h2>
<table><thead><tr><th>Tarih</th><th>Etkinlik</th><th>Tür</th><th>Yer</th><th>Katılımcı</th></tr></thead><tbody>${liste.map(satir).join('')}</tbody></table>
${liste.some((e) => e.ozet) ? `<h2>Etkinlik özetleri</h2>${liste.filter((e) => e.ozet).map((e) => `<p><b>${esc(tarihUzun(e.tarih))}, ${esc(e.baslik)}.</b> ${esc(e.ozet)}</p>`).join('')}` : ''}` : ''}
<p><i>Bu belge bir taslaktır; üniversitenin ya da derneğin kendi rapor şablonuna göre düzenleyin.</i></p>`;
}

// Word, HTML içeren .doc dosyasını açar
export const wordBelgesi = (kulup, bas, bit, liste) => `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="tr"><head><meta charset="utf-8"><title>${esc(kulup)} Faaliyet Raporu</title><style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt}table{border-collapse:collapse;width:100%}td,th{border:1px solid #444;padding:4px 6px;text-align:left}th{background:#eee}</style></head><body>${raporHtml(kulup, bas, bit, liste)}</body></html>`;

// Türkçe Excel'in beklediği biçim: noktalı virgül ayracı, BOM
export function csv(liste) {
  const h = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
  const baslik = ['Tarih', 'Etkinlik', 'Tür', 'Yer', 'Katılımcı', 'Özet'];
  return '﻿' + [baslik, ...liste.map((e) => [e.tarih, e.baslik, e.tur, e.yer, Number.isFinite(e.katilimci) ? e.katilimci : '', e.ozet])].map((s) => s.map(h).join(';')).join('\r\n') + '\r\n';
}

export function basvuruBlogu(e, kulup) {
  return [
    `Etkinlik adı: ${e.baslik}`, `Düzenleyen: ${kulup || '-'}`, `Tarih: ${tarihUzun(e.tarih)}`, `Yer: ${e.yer || '-'}`, `Etkinlik türü: ${e.tur}`,
    `Tahmini katılımcı sayısı: ${Number.isFinite(e.katilimci) ? e.katilimci : '-'}`, `Etkinliğin içeriği: ${e.ozet || '-'}`,
  ].join('\n');
}

// "2026-02-31" gibi var olmayan günler reddedilir (JavaScript bunları sonraki aya kaydırır)
export function gecerliTarih(t) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t)) return false;
  const [y, m, g] = t.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1, g));
  return d.getUTCFullYear() === y && d.getUTCMonth() === m - 1 && d.getUTCDate() === g;
}

// Yüklenen yedek ve saklanan veri doğrulanır: tür, uzunluk, tarih biçimi
export function dogrula(veri) {
  const metin = (s, en) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, en);
  if (!veri || typeof veri !== 'object' || !Array.isArray(veri.etkinlikler)) return null;
  const ids = new Set();
  const etkinlikler = [];
  for (const e of veri.etkinlikler.slice(0, ENFAZLA.etkinlik)) {
    if (!e || typeof e !== 'object') continue;
    const tarih = metin(e.tarih, 10);
    const baslik = metin(e.baslik, ENFAZLA.kisa);
    if (!gecerliTarih(tarih) || !baslik) continue;
    let id = metin(e.id, 60) || `e-${etkinlikler.length}`;
    while (ids.has(id)) id += '-';
    ids.add(id);
    const k = e.katilimci === null || e.katilimci === '' || e.katilimci === undefined ? null : Number(e.katilimci);
    etkinlikler.push({
      id, baslik, tarih, tur: TURLER.includes(e.tur) ? e.tur : 'Diğer', yer: metin(e.yer, ENFAZLA.kisa),
      katilimci: Number.isInteger(k) && k >= 0 && k <= 100000 ? k : null, ozet: metin(e.ozet, ENFAZLA.uzun),
    });
  }
  return { kulup: metin(veri.kulup, 90), etkinlikler };
}
