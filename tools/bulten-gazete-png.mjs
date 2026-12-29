// Kullanım: node tools/bulten-gazete-png.mjs [--out=shots/haftalik-gazete.png] [--html=shots/haftalik-gazete.html]
// data/bulten.json, data/bulten-etkinlikler.json ve data/duyurular.json verilerinden
// haftalık gazete ("Kâğıt Baskı") PNG görseli üretir. Ek npm paketi gerektirmez (Edge/Chrome headless kullanır).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const AYLAR_TR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

const KATEGORI_ETIKET = {
  oturum: 'OTURUM',
  rehber: 'REHBER',
  kutu: 'KUTU OYUNU',
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function kisalt(str, max) {
  const s = String(str ?? '')
    .replace(/\s*The post\b[\s\S]*?\bappeared first on\b[\s\S]*$/i, '')
    .replace(/\s*(?:yazısı\s+)?ilk\s+(?:olarak|önce)\b[\s\S]*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (s.length <= max) return s;
  return `${s.slice(0, max - 1).trimEnd()}…`;
}

function tarihKisa(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getUTCDate()} ${AYLAR_TR[d.getUTCMonth()]}`;
}

function haftaAraligi(referansTarih = new Date()) {
  const bitis = new Date(referansTarih);
  const baslangic = new Date(bitis.getTime() - 6 * 24 * 60 * 60 * 1000);
  const bGun = baslangic.getUTCDate();
  const bAy = AYLAR_TR[baslangic.getUTCMonth()];
  const sGun = bitis.getUTCDate();
  const sAy = AYLAR_TR[bitis.getUTCMonth()];
  const yil = bitis.getUTCFullYear();
  if (bAy === sAy) return `${bGun} – ${sGun} ${sAy} ${yil}`.toLocaleUpperCase('tr');
  return `${bGun} ${bAy} – ${sGun} ${sAy} ${yil}`.toLocaleUpperCase('tr');
}

function gorselSrc(yol) {
  const s = String(yol ?? '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  const tam = resolve(s);
  return existsSync(tam) ? pathToFileURL(tam).href : '';
}

function jsonOku(yol, varsayilan) {
  try {
    if (!existsSync(yol)) return varsayilan;
    return JSON.parse(readFileSync(yol, 'utf8'));
  } catch {
    return varsayilan;
  }
}

// Türkçe katlama + stop-word temizlemeli kelime kümesi (Jaccard tekilleştirme için)
const DUR_KELIME = new Set(['ve', 'veya', 'ile', 'icin', 'bir', 'bu', 'su', 'o', 'da', 'de', 'ki', 'mi', 'mu', 'en', 'cok', 'yeni', 'son', 'the', 'and', 'for', 'of', 'in', 'to', 'a', 'is', 'on']);
const ALAKA_RE = /(frp|rpg|d&d|dnd|rol yapma|masaustu|kutu oyun|pathfinder|warhammer|cthulhu|baldur|vampire|fantastik|bilimkurgu|bilim kurgu|ejderha|zindan|oturum|campaign|dm\b|gm\b|zar\b|ttrpg|larp|mitoloji|tolkien|witcher)/i;

function katlaTr(s) {
  return String(s ?? '')
    .replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' }[c]))
    .toLowerCase();
}

export function kelimeKumesi(metin) {
  return new Set(
    katlaTr(metin)
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3 && !DUR_KELIME.has(w)),
  );
}

export function jaccardBenzerlik(a, b) {
  const sA = a instanceof Set ? a : kelimeKumesi(a);
  const sB = b instanceof Set ? b : kelimeKumesi(b);
  if (!sA.size || !sB.size) return 0;
  let kesisim = 0;
  for (const w of sA) if (sB.has(w)) kesisim++;
  return kesisim / (sA.size + sB.size - kesisim);
}

export function alakaPuani(oge, referansMs = Date.now()) {
  const metin = katlaTr(`${oge?.baslik || ''} ${oge?.ozet || ''}`);
  const alaka = ALAKA_RE.test(metin) ? 2.5 : 0;
  const gorsel = oge?.gorsel ? 0.8 : 0;
  const t = new Date(oge?.tarih || 0).getTime();
  const gunFark = Number.isNaN(t) ? 14 : Math.max(0, (referansMs - t) / (24 * 60 * 60 * 1000));
  const tazelik = Math.max(0, 3 - gunFark * 0.25);
  return alaka + gorsel + tazelik;
}

// Jaccard tekilleştirme + gerçek round-robin kaynak çeşitliliği + alaka sıralaması
export function cesitliSec(liste, adet, anahtarFn, oncedenGorulen = [], oncedenBasliklar = []) {
  const siralanan = [...liste].sort((a, b) => alakaPuani(b) - alakaPuani(a));
  const secilen = [];
  const secilenKume = oncedenBasliklar.filter(Boolean).map((b) => kelimeKumesi(b));
  const kaynakSayac = new Map();
  for (const k of oncedenGorulen.filter(Boolean)) kaynakSayac.set(k, (kaynakSayac.get(k) || 0) + 1);

  const tekrarMi = (oge) => {
    const kume = kelimeKumesi(oge?.baslik || '');
    return secilenKume.some((eski) => jaccardBenzerlik(kume, eski) >= 0.45);
  };

  // Round-robin: her turda kaynak başına tavanı 1 artır (önce 0 -> 1, sonra 1 -> 2, ...)
  for (let tavan = 0; tavan < 4 && secilen.length < adet; tavan++) {
    for (const oge of siralanan) {
      if (secilen.length >= adet) break;
      if (secilen.includes(oge)) continue;
      const k = anahtarFn(oge) || 'diger';
      if ((kaynakSayac.get(k) || 0) > tavan) continue;
      if (tekrarMi(oge)) continue;
      secilen.push(oge);
      secilenKume.push(kelimeKumesi(oge?.baslik || ''));
      kaynakSayac.set(k, (kaynakSayac.get(k) || 0) + 1);
    }
  }
  return secilen;
}

export function gazeteHtmlUret({ bulten, etkinlikler = [], duyurular = [], kulupSayisi = 65, tarih = new Date() }) {
  const haberler = Array.isArray(bulten?.haberler) ? bulten.haberler : [];
  const videolar = Array.isArray(bulten?.videolar) ? bulten.videolar : [];
  const kaynakWeb = bulten?.kaynakSayisi?.web ?? 13;
  const kaynakYt = bulten?.kaynakSayisi?.youtube ?? 37;

  // Manşet: görseli olan en yüksek alaka+tazelik puanlı haber
  const gorselli = haberler.filter((h) => h.gorsel).sort((a, b) => alakaPuani(b) - alakaPuani(a));
  const manset = gorselli[0] || haberler[0] || null;
  const kalanHaberler = haberler.filter((h) => h !== manset);
  const cesitliKalan = cesitliSec(
    kalanHaberler,
    8,
    (h) => h.kaynakId || h.kaynak,
    manset ? [manset.kaynakId || manset.kaynak] : [],
    manset ? [manset.baslik] : [],
  );
  const altMansetler = cesitliKalan.slice(0, 2);
  const kisaHaberler = cesitliKalan.slice(2, 8);

  // YouTube: farklı kanallardan Jaccard tekilleştirilmiş ve alaka puanlı 4 video
  const seciliVideolar = cesitliSec(videolar, 4, (v) => v.kanalId || v.kanal);

  // Kulüp & Dernek Etkinlikleri: farklı şehirlerden en güncel 3 etkinlik (afişli olanlar öncelikli; boşluksuz dev kelimeli spam/bozuk postları atla)
  const gecerliEtkinlik = (Array.isArray(etkinlikler) ? etkinlikler : [])
    .filter((e) => e && e.baslik && !/\S{30,}/.test(e.baslik))
    .map((e) => ({ ...e, _gorselSrc: gorselSrc(e.gorsel) }));
  const afisliEtkinlik = gecerliEtkinlik.filter((e) => e._gorselSrc);
  const etkinlikHavuzu = afisliEtkinlik.length >= 3
    ? afisliEtkinlik
    : [...afisliEtkinlik, ...gecerliEtkinlik.filter((e) => !e._gorselSrc)];
  const seciliEtkinlik = cesitliSec(etkinlikHavuzu, 3, (e) => (e.sehir || e.kurum || 'tr').split('/')[0].trim());
  const etkinliklerHtml = seciliEtkinlik.length ? `
    <section class="etkinlik-serit">
      <div class="etkinlik-serit__ust">
        <h2 class="etkinlik-serit__baslik">Kulüp &amp; Dernek Etkinlikleri</h2>
        <span class="etkinlik-serit__alt">${kulupSayisi} kulüp Instagram &amp; dernek akışından · Tümü rpgcommunity.live/bulten</span>
      </div>
      <div class="etkinlik-grid">
        ${seciliEtkinlik.map((e) => `
          <article class="etk-kart${e._gorselSrc ? ' etk-kart--foto' : ''}">
            ${e._gorselSrc ? `<img class="etk-kart__img" src="${esc(e._gorselSrc)}" alt="">` : ''}
            <div class="etk-kart__govde">
              <div class="kicker">${esc(e.sehir || 'Türkiye')} <span>· ${esc(tarihKisa(e.tarih))}</span></div>
              <h3 class="etk-kart__h">${esc(kisalt(e.baslik, 68))}</h3>
              <p class="etk-kart__kurum">${esc(kisalt(e.kurum || '', 54))}</p>
            </div>
          </article>`).join('')}
      </div>
    </section>` : '';

  const mansetImg = manset ? gorselSrc(manset.gorsel) : '';
  const mansetHtml = manset ? `
    <article class="manset ${mansetImg ? '' : 'manset--gorselsiz'}">
      ${mansetImg ? `<div class="manset__medya"><img src="${esc(mansetImg)}" alt="" referrerpolicy="no-referrer"></div>` : ''}
      <div class="manset__metin">
        <div class="kicker">${esc(manset.kaynak)} <span>· ${esc(tarihKisa(manset.tarih))}</span></div>
        <h2 class="manset__h">${esc(kisalt(manset.baslik, 115))}</h2>
        <p class="manset__ozet">${esc(kisalt(manset.ozet, 220))}</p>
      </div>
    </article>` : '';

  const altMansetHtml = altMansetler.map((h) => {
    const imgSrc = gorselSrc(h.gorsel);
    return `
    <article class="alt-yazi">
      ${imgSrc ? `<div class="alt-yazi__medya"><img src="${esc(imgSrc)}" alt="" referrerpolicy="no-referrer"></div>` : ''}
      <div class="kicker">${esc(h.kaynak)} <span>· ${esc(tarihKisa(h.tarih))}</span></div>
      <h3 class="alt-yazi__h">${esc(kisalt(h.baslik, 95))}</h3>
      <p class="alt-yazi__ozet">${esc(kisalt(h.ozet, 135))}</p>
    </article>`;
  }).join('');

  const kisaHtml = kisaHaberler.map((h) => {
    const imgSrc = gorselSrc(h.gorsel);
    return `
    <li class="kisa-oge${imgSrc ? ' kisa-oge--foto' : ''}">
      ${imgSrc ? `<img class="kisa-oge__img" src="${esc(imgSrc)}" alt="" referrerpolicy="no-referrer">` : ''}
      <div class="kisa-oge__govde">
        <div class="kicker">${esc(h.kaynak)} <span>· ${esc(tarihKisa(h.tarih))}</span></div>
        <div class="kisa-oge__h">${esc(kisalt(h.baslik, 88))}</div>
      </div>
    </li>`;
  }).join('');

  const videoHtml = seciliVideolar.map((v) => `
    <article class="video-kart">
      <div class="video-kart__medya">
        <img src="${esc(v.kapak)}" alt="">
        <span class="video-kart__rozet">${esc(KATEGORI_ETIKET[v.kategori] || 'FRP')}</span>
      </div>
      <div class="video-kart__kanal">${esc(v.kanal)} · ${esc(tarihKisa(v.tarih))}</div>
      <h4 class="video-kart__h">${esc(kisalt(v.baslik, 70))}</h4>
    </article>`).join('');

  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>RPG Community Haftalık Gazetesi</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700&family=Martian+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&display=swap" rel="stylesheet">
<style>
  :root {
    --paper: #f3ede0;
    --paper-deep: #eae1ce;
    --ink: #181614;
    --muted: #575047;
    --line: rgba(24, 22, 20, 0.18);
    --line-strong: rgba(24, 22, 20, 0.50);
    --gold: #8c5a12;
    --accent: #b91c1c;
    --serif: "Newsreader", Georgia, "Times New Roman", serif;
    --sans: "Archivo", system-ui, -apple-system, sans-serif;
    --mono: "Martian Mono", ui-monospace, Consolas, monospace;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 1360px;
    overflow: hidden;
    background: var(--paper);
    color: var(--ink);
    font-family: var(--serif);
    -webkit-font-smoothing: antialiased;
  }
  .sayfa {
    width: 1200px;
    height: 1360px;
    padding: 28px 42px 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background:
      radial-gradient(ellipse at 50% 0%, rgba(140, 90, 18, 0.06), transparent 65%),
      radial-gradient(ellipse at 50% 100%, rgba(140, 90, 18, 0.08), transparent 60%),
      var(--paper);
    border: 12px solid var(--paper);
    box-shadow: inset 0 0 0 1px var(--line-strong);
  }
  /* ÜST BAŞLIK (MASTHEAD) */
  .ust-serit {
    display: flex;
    justify-content: space-between;
    font: 600 10.5px/1 var(--mono);
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--muted);
    padding-bottom: 10px;
    border-bottom: 2px solid var(--ink);
  }
  .masthead {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 16px 0 12px;
  }
  .d20 {
    width: 48px;
    height: 48px;
    color: var(--gold);
    flex: none;
  }
  .masthead__baslik {
    font: 700 50px/1 var(--serif);
    letter-spacing: -0.025em;
    color: var(--ink);
  }
  .dateline {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;
    border-top: 1px solid var(--line-strong);
    border-bottom: 4px double var(--ink);
    font: 500 11px/1.2 var(--mono);
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .dateline b { color: var(--gold); font-weight: 600; }
  .dateline .url { color: var(--accent); font-weight: 600; }

  /* ANA BÖLÜM: 2 SÜTUN */
  .govde {
    display: grid;
    grid-template-columns: 1.72fr 1fr;
    gap: 28px;
    padding: 18px 0 16px;
    border-bottom: 2px solid var(--ink);
    flex: 1;
    min-height: 0;
  }
  .sol {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 18px;
  }
  .kicker {
    font: 600 10.5px/1.2 var(--mono);
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 6px;
  }
  .kicker span { color: var(--muted); font-weight: 400; }

  .manset {
    display: grid;
    grid-template-columns: 1.05fr 1.15fr;
    gap: 20px;
    align-items: start;
    padding-bottom: 18px;
    border-bottom: 1px solid var(--line-strong);
  }
  .manset--gorselsiz { grid-template-columns: 1fr; }
  .manset__medya img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    display: block;
    border: 1px solid var(--line-strong);
    filter: contrast(1.03) saturate(0.92);
  }
  .manset__h {
    font: 700 28px/1.15 var(--serif);
    letter-spacing: -0.02em;
    margin-bottom: 10px;
    color: var(--ink);
  }
  .manset__ozet {
    font: 400 15.5px/1.52 var(--serif);
    color: var(--muted);
  }

  .alt-manset {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 22px;
  }
  .alt-yazi:first-child {
    padding-right: 22px;
    border-right: 1px solid var(--line);
  }
  .alt-yazi__medya img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    display: block;
    border: 1px solid var(--line-strong);
    margin-bottom: 9px;
    filter: contrast(1.03) saturate(0.92);
  }
  .alt-yazi__h {
    font: 700 19.5px/1.22 var(--serif);
    letter-spacing: -0.015em;
    margin-bottom: 7px;
    color: var(--ink);
  }
  .alt-yazi__ozet {
    font: 400 14px/1.46 var(--serif);
    color: var(--muted);
  }

  /* SAĞ SÜTUN */
  .sag {
    border-left: 1px solid var(--line-strong);
    padding-left: 24px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }
  .bolum-baslik {
    font: 600 11.5px/1 var(--mono);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--ink);
    padding-bottom: 7px;
    border-bottom: 2px solid var(--accent);
    margin-bottom: 10px;
  }
  .kisa-liste {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 11px;
  }
  .kisa-oge {
    padding-bottom: 10px;
    border-bottom: 1px solid var(--line);
  }
  .kisa-oge--foto {
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }
  .kisa-oge__img {
    width: 52px;
    height: 52px;
    flex: none;
    object-fit: cover;
    display: block;
    border: 1px solid var(--line-strong);
    margin-top: 2px;
    filter: contrast(1.03) saturate(0.92);
  }
  .kisa-oge__govde {
    min-width: 0;
    flex: 1;
  }
  .kisa-oge:last-child { border-bottom: 0; padding-bottom: 0; }
  .kisa-oge__h {
    font: 600 15.5px/1.28 var(--serif);
    color: var(--ink);
  }
  .kutu-grup {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .kutu-kart {
    background: var(--paper-deep);
    border: 1px solid var(--line-strong);
    border-left: 3px solid var(--gold);
    padding: 10px 12px;
  }
  .kutu-kart__etiket {
    font: 600 9.5px/1.2 var(--mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 4px;
  }
  .kutu-kart__h {
    font: 700 14.5px/1.26 var(--serif);
    color: var(--ink);
  }
  .kutu-kart__ozet {
    margin-top: 4px;
    font: 400 12.5px/1.4 var(--serif);
    color: var(--muted);
  }

  /* YOUTUBE BÖLÜMÜ */
  .videolar {
    padding: 16px 0 14px;
    border-bottom: 1px solid var(--line-strong);
  }
  .videolar__ust {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 12px;
  }
  .videolar__baslik {
    font: 600 12px/1 var(--mono);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--ink);
  }
  .videolar__not {
    font: 400 11px/1 var(--mono);
    color: var(--muted);
  }
  .video-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  .video-kart__medya {
    position: relative;
    margin-bottom: 8px;
  }
  .video-kart__medya img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    display: block;
    border: 1px solid var(--line-strong);
  }
  .video-kart__rozet {
    position: absolute;
    left: 6px;
    bottom: 6px;
    background: rgba(24, 22, 20, 0.88);
    color: #f3ede0;
    font: 600 9px/1 var(--mono);
    letter-spacing: 0.08em;
    padding: 4px 6px;
  }
  .video-kart__kanal {
    font: 600 10px/1.2 var(--mono);
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 4px;
  }
  .video-kart__h {
    font: 600 14.5px/1.25 var(--serif);
    color: var(--ink);
  }

  /* KULÜP & DERNEK ETKİNLİKLERİ ŞERİDİ */
  .etkinlik-serit {
    padding: 12px 0 14px;
    border-bottom: 1px solid var(--line);
  }
  .etkinlik-serit__ust {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 10px;
  }
  .etkinlik-serit__baslik {
    font: 700 12.5px/1.2 var(--mono);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent);
  }
  .etkinlik-serit__alt {
    font: 500 10.5px/1.2 var(--mono);
    color: var(--muted);
  }
  .etkinlik-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }
  .etk-kart {
    min-width: 0;
    padding-left: 12px;
    border-left: 2.5px solid var(--accent);
  }
  .etk-kart--foto {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  .etk-kart__img {
    width: 78px;
    aspect-ratio: 4 / 5;
    flex: none;
    object-fit: cover;
    display: block;
    border: 1px solid var(--line-strong);
    filter: contrast(1.03) saturate(0.94);
  }
  .etk-kart__govde {
    min-width: 0;
    flex: 1;
  }
  .etk-kart__h {
    font: 700 14.5px/1.25 var(--serif);
    color: var(--ink);
    margin-bottom: 4px;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .etk-kart__kurum {
    font: 500 11.5px/1.3 var(--sans);
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ALT KÜNYE */
  .alt-bilgi {
    padding-top: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font: 500 11px/1.3 var(--mono);
    letter-spacing: 0.05em;
    color: var(--muted);
  }
  .alt-bilgi strong { color: var(--ink); }
</style>
</head>
<body>
  <main class="sayfa">
    <header>
      <div class="ust-serit">
        <span>HAFTALIK DİJİTAL BASKI</span>
        <span>TÜRKİYE RPG &amp; FRP TOPLULUĞU</span>
        <span>ÜCRETSİZ TOPLULUK GAZETESİ</span>
      </div>
      <div class="masthead">
        <svg class="d20" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true">
          <polygon points="32,4 58,19 58,45 32,60 6,45 6,19"/>
          <polygon points="32,12 49,42 15,42"/>
          <line x1="32" y1="4" x2="32" y2="12"/>
          <line x1="58" y1="19" x2="32" y2="12"/>
          <line x1="6" y1="19" x2="32" y2="12"/>
          <line x1="58" y1="45" x2="49" y2="42"/>
          <line x1="6" y1="45" x2="15" y2="42"/>
          <line x1="32" y1="60" x2="49" y2="42"/>
          <line x1="32" y1="60" x2="15" y2="42"/>
          <text x="32" y="36" text-anchor="middle" font-family="Martian Mono, monospace" font-size="11" font-weight="700" fill="currentColor" stroke="none">20</text>
        </svg>
        <h1 class="masthead__baslik">RPG Community Bülteni</h1>
      </div>
      <div class="dateline">
        <span><b>${esc(haftaAraligi(tarih))}</b></span>
        <span>${kaynakWeb} WEB · ${kaynakYt} YOUTUBE · ${kulupSayisi} KULÜP</span>
        <span class="url">RPGCOMMUNITY.LIVE/BULTEN</span>
      </div>
    </header>

    <section class="govde">
      <div class="sol">
        ${mansetHtml}
        <div class="alt-manset">
          ${altMansetHtml}
        </div>
      </div>
      <aside class="sag">
        <h2 class="bolum-baslik">Kısa Haberler</h2>
        <ul class="kisa-liste">
          ${kisaHtml}
        </ul>
      </aside>
    </section>

    ${etkinliklerHtml}

    <section class="videolar">
      <div class="videolar__ust">
        <h2 class="videolar__baslik">Haftanın Türkçe FRP Videoları</h2>
        <span class="videolar__not">Bağımsız içerik üreticileri · Tamamı rpgcommunity.live/bulten adresinde</span>
      </div>
      <div class="video-grid">
        ${videoHtml}
      </div>
    </section>

    <footer class="alt-bilgi">
      <span>Tüm haber ve video bağlantıları: <strong>https://rpgcommunity.live/bulten/</strong></span>
      <span>Discord: <strong>discord.gg/W9HGQgy</strong></span>
    </footer>
  </main>
</body>
</html>`;
}

function tarayiciBul() {
  const adaylar = [
    process.env.CHROME_PATH,
    // Linux / GitHub Actions
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    // Windows
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    // macOS
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean);

  for (const yol of adaylar) {
    if (existsSync(yol)) return yol;
  }
  throw new Error('Headless Chrome veya Edge bulunamadı. CHROME_PATH ortam değişkenini tanımlayın.');
}

export function gazetePngUret({
  outPath = 'shots/haftalik-gazete.png',
  htmlPath = 'shots/haftalik-gazete.html',
  tarih = new Date(),
} = {}) {
  const bulten = jsonOku('data/bulten.json', { haberler: [], videolar: [] });
  const etkinlikler = jsonOku('data/bulten-etkinlikler.json', []);
  const duyurularVeri = jsonOku('data/duyurular.json', { mesajlar: [] });
  const kulupler = jsonOku('data/kulupler.json', []);
  const kulupSayisi = (Array.isArray(kulupler) ? kulupler : []).filter((k) => /instagram\.com\//i.test(k?.iletisim || '')).length || 65;

  const haberler = Array.isArray(bulten?.haberler) ? bulten.haberler : [];
  const gorselli = haberler.filter((h) => h.gorsel).sort((a, b) => alakaPuani(b) - alakaPuani(a));
  const manset = gorselli[0] || haberler[0] || null;

  const html = gazeteHtmlUret({
    bulten,
    etkinlikler,
    duyurular: duyurularVeri.mesajlar || [],
    kulupSayisi,
    tarih,
  });

  const tamHtml = resolve(htmlPath);
  const tamOut = resolve(outPath);
  mkdirSync(dirname(tamHtml), { recursive: true });
  mkdirSync(dirname(tamOut), { recursive: true });
  writeFileSync(tamHtml, html, 'utf8');

  const tarayici = tarayiciBul();
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--force-device-scale-factor=1.5',
    '--window-size=1200,1360',
    '--virtual-time-budget=8000',
    `--screenshot=${tamOut}`,
    pathToFileURL(tamHtml).href,
  ];
  execFileSync(tarayici, args, { stdio: 'pipe', timeout: 45000 });
  return { outPath: tamOut, htmlPath: tamHtml, bulten, manset, etkinlikSayisi: Array.isArray(etkinlikler) ? etkinlikler.length : 0 };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const outArg = process.argv.find((a) => a.startsWith('--out='))?.slice(6);
  const htmlArg = process.argv.find((a) => a.startsWith('--html='))?.slice(7);
  const { outPath } = gazetePngUret({
    ...(outArg ? { outPath: outArg } : {}),
    ...(htmlArg ? { htmlPath: htmlArg } : {}),
  });
  console.log(`Haftalık gazete PNG üretildi: ${outPath}`);
}
