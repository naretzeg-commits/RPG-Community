// Gece Kapısı — ayrıştırılmış oyun istemcisi
import { GECE_KAPISI_INK, GECE_KAPISI_BELGELER, GECE_KAPISI_CAPRAZ, GECE_KAPISI_BEKLEME, KARAKTER_META, rastgeleGeceSec } from './gece-kapisi-ink.js?v=6';
import { inkOykusuBaslat } from './oyun-ink.js';
import { pixiSahneKur } from './oyun-pixi.js';
import { ortamAyarla, ortamDurdur, ortamSessizlik, icSesStereoTon, miriltiKonus, miriltiDurdur, gerilimAyarla, kapiRitmiCal, surguSesiCal, kibritSesiCal, foleyCal, sinemaSars } from './oyun-sinema.js';

const $ = (id) => document.getElementById(id);
const haptik = (p) => { try { navigator.vibrate?.(p); } catch {} };
const SES_RENK = { 'ŞÜPHE': '#8aa4b8', 'İÇGÜDÜ': '#c26b5c', 'VİCDAN': '#8fa88b', 'ESKİ BİLGİ': '#c8a872' };
const SES_PAN = { 'ŞÜPHE': -0.55, 'İÇGÜDÜ': 0.55, 'VİCDAN': -0.35, 'ESKİ BİLGİ': 0.35 };
const SONLAR_DEPO = 'rpgcommunity-gece-kapisi-sonlar-v1';
const SON_GECE_DEPO = 'rpgcommunity-gece-kapisi-son-gece-v1';
const REKOR_DEPO = 'rpgcommunity-gece-kapisi-rekor-v1';
const ORIJINAL_BASLIK = document.title;
const azHareket = () => document.documentElement.classList.contains('az-hareket') || matchMedia('(prefers-reduced-motion: reduce)').matches;

let oyun = null;
let pixiOrnek = null;
let sesAcik = true;
let sonAtmosfer = 'mesale';
let aktifYazici = null;
let aktifKarakter = 'anlatici';
let sonGerilim = 0.15;
let sonGeceIdx = -1;
let geceDagilim = null;
let sonBaslik = '';
let delikZamanlayici = 0;
let beklemeZamanlayici = 0;
let karartmaZamanlayici = 0;
let kandilOlayZamanlayici = 0;
let kandilOlayiOldu = false;
let oncekiYenilgiHatirlandi = false;
let kapidaTaklitVar = false;
let sonsuzDurum = null;
const cozulmusBelgeler = new Set();
const acilmisBelgeler = new Set();
const sorulmusCapraz = new Set();
const cepNotlari = [];
const oyuncuEtiketleri = {};
const emanetler = { tuz: true, ayna: true, yag: true };

function rekorAl() {
  try { return Number(localStorage.getItem(REKOR_DEPO)) || 0; } catch { return 0; }
}
function rekorKaydet(v) {
  const eski = rekorAl();
  const yeni = Math.max(eski, v);
  try { localStorage.setItem(REKOR_DEPO, String(yeni)); } catch {}
  return yeni;
}
function gercekSelimIceride() {
  return Boolean(!sonsuzDurum && oyun?.story?.variablesState?.['selim_iceride'] && !oyun?.story?.variablesState?.['selim_taklit']);
}
function gercekSezgiIceride() {
  return Boolean(!sonsuzDurum && oyun?.story?.variablesState?.['zubeyde_iceride'] && !oyun?.story?.variablesState?.['zubeyde_taklit']);
}
function gercekKorumaIceride() {
  return Boolean(!sonsuzDurum && oyun?.story?.variablesState?.['bekir_iceride'] && !oyun?.story?.variablesState?.['bekir_taklit']);
}

function vakitKarartmaGoster(baslikMetin) {
  if (azHareket()) return;
  const k = $('gk-karartma');
  if (!k) return;
  clearTimeout(karartmaZamanlayici);
  const kisa = (baslikMetin || '').split('—')[0].trim() || baslikMetin;
  $('gk-karartma-ust').textContent = sonsuzDurum ? 'BİTMİYOR · BİTMİYOR · BİTMİYOR' : 'GECE KAPISI';
  $('gk-karartma-bas').textContent = kisa;
  k.hidden = false;
  karartmaZamanlayici = setTimeout(() => { k.hidden = true; }, 1150);
}

function kandilSondurPlanla(vakit) {
  clearTimeout(kandilOlayZamanlayici);
  if (kandilOlayiOldu || azHareket() || (vakit !== 3 && vakit !== 4)) return;
  kandilOlayZamanlayici = setTimeout(() => {
    if (kandilOlayiOldu || document.hidden || $('gk-delik-btn').hidden) return;
    kandilOlayiOldu = true;
    $('gk-kibrit-katman').hidden = false;
    if (sesAcik) ortamSessizlik(1800);
    kapiRitmiCal('zubeyde', true, sesAcik);
    haptik([30, 50, 30]);
  }, 6200);
}

function kibritCak() {
  const k = $('gk-kibrit-katman');
  if (!k || k.hidden) return;
  k.hidden = true;
  kibritSesiCal(sesAcik);
  pixiOrnek?.korkuDarbesi(0.5, 160);
}

function cepNotEkle(metin) {
  if (!metin || cepNotlari.includes(metin)) return;
  cepNotlari.push(metin);
  cepDefterCiz();
}

function cepDefterCiz() {
  const panel = $('gk-cep-panel');
  if (!panel) return;
  $('gk-cep-kural').textContent = geceDagilim?.yaniltici?.not || '';
  const liste = $('gk-cep-liste');
  liste.replaceChildren();
  const etiketSirasi = ['belirsiz', 'insan', 'taklit'];
  const etiketMetni = { belirsiz: '?', insan: 'İnsan', taklit: 'Taklitçi' };
  for (const z of aktifZiyaretciler()) {
    const durum = oyuncuEtiketleri[z.key] || 'belirsiz';
    const row = document.createElement('div');
    row.className = 'gk-cep-satir';
    const adSpan = document.createElement('span');
    adSpan.textContent = `${z.vakit}. ${z.ad}`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gk-cep-tag';
    btn.dataset.durum = durum;
    btn.textContent = etiketMetni[durum];
    btn.onclick = () => {
      const sonraki = etiketSirasi[(etiketSirasi.indexOf(durum) + 1) % etiketSirasi.length];
      oyuncuEtiketleri[z.key] = sonraki;
      cepDefterCiz();
    };
    row.append(adSpan, btn);
    liste.append(row);
  }
  const notEl = $('gk-cep-notlar');
  notEl.innerHTML = cepNotlari.length
    ? cepNotlari.map((n) => `<div>${n}</div>`).join('')
    : '<div style="opacity:.6;">Henüz kayıtlı kanıt yok. İnceleme, belge, emanet veya çapraz sorgu notları buraya düşer.</div>';

  // 5 Şafak Sonu koleksiyonu
  let acilanlar = [];
  try { acilanlar = JSON.parse(localStorage.getItem(SONLAR_DEPO) || '[]'); } catch {}
  if (!Array.isArray(acilanlar)) acilanlar = [];
  const tumSonlar = [
    { ad: 'Şafak Tanığı', ipucu: 'Yalnızca insanları içeri al' },
    { ad: 'Boş Ocak', ipucu: 'Kimseye güvenme' },
    { ad: 'Kanlı Eşik', ipucu: 'Bir taklitçi ve gerçek avcı' },
    { ad: 'İçerideki Ses', ipucu: 'Yanlış kapıyı aç' },
    { ad: 'Geçidin Yeni Hancısı', ipucu: '2. Geceyi kusursuz bitir' },
  ];
  let sonKutu = panel.querySelector('.gk-cep-sonlar');
  if (!sonKutu) {
    sonKutu = document.createElement('div');
    sonKutu.className = 'gk-cep-sonlar';
    panel.append(sonKutu);
  }
  sonKutu.innerHTML = `<div class="gk-cep-sonlar-bas">Şafak Sonları (${acilanlar.length} / 5)</div>` +
    tumSonlar.map((s) => {
      const varMi = acilanlar.includes(s.ad);
      return `<div class="gk-cep-son${varMi ? ' acik' : ''}">${varMi ? '✓ ' + s.ad : '· ??? — ' + s.ipucu}</div>`;
    }).join('') +
    `<button type="button" class="gk-cep-mod-btn" id="gk-sonsuz-baslat">❄ Bitmeyen Tipi (Sonsuz Mod · Rekor: ${rekorAl()} Vakit)</button>`;
  sonKutu.querySelector('#gk-sonsuz-baslat').onclick = () => {
    cepAcKapa(false);
    sonsuzModBaslat();
  };
}

function beklemeDurdur() {
  clearTimeout(beklemeZamanlayici);
  beklemeZamanlayici = 0;
}

function beklemeKur(vakit, belgeVeri) {
  beklemeDurdur();
  const veri = belgeVeri ? GECE_KAPISI_BEKLEME[belgeVeri.karakter] : null;
  if (!veri || !belgeVeri) return;
  beklemeZamanlayici = setTimeout(() => {
    if (document.hidden || $('gk-delik-btn').hidden) return;
    const defter = $('gk-defter');
    const tur = document.createElement('div');
    tur.className = 'gk-tur';
    const metin = belgeVeri.taklitMi ? veri.taklit : veri.insan;
    const p = document.createElement('p');
    if (!belgeVeri.taklitMi) {
      p.className = `tip-${belgeVeri.karakter}`;
      kapiRitmiCal(belgeVeri.karakter, false, sesAcik);
    }
    tur.append(p);
    defter.append(tur);
    ritimliYaz(p, metin, belgeVeri.taklitMi ? 'anlatici' : belgeVeri.karakter, belgeVeri.taklitMi);
    defter.scrollTop = defter.scrollHeight;
    cepNotEkle(`${vakit}. Vakit (Bekleme): ${belgeVeri.taklitMi ? '18 sn hiç üşümedi/titremedi.' : 'Soğuktan öksürüp sabırsızlandı.'}`);
  }, 18000);
}

function caprazAlaniCiz(vakit, goster) {
  const btn = $('gk-capraz-btn');
  const belge = goster ? vakitBelgesiAl(vakit) : null;
  const veri = belge ? GECE_KAPISI_CAPRAZ[belge.karakter] : null;
  if (!veri || !belge || sorulmusCapraz.has(vakit)) {
    btn.hidden = true;
    return;
  }
  btn.hidden = false;
  btn.textContent = veri.soru;
  btn.onclick = () => {
    sorulmusCapraz.add(vakit);
    btn.hidden = true;
    foleyCal('secim', sesAcik, '../../../');
    const defter = $('gk-defter');
    const tur = document.createElement('div');
    tur.className = 'gk-tur';
    const p = document.createElement('p');
    p.className = `tip-${belge.karakter}`;
    const cevap = belge.taklitMi ? veri.taklit : veri.insan;
    tur.append(p);
    if (belge.taklitMi) {
      tur.append(icSesKutusu(`ŞÜPHE [Çapraz Sorgu]: ${veri.taklitIpucu}`));
      pixiOrnek?.korkuDarbesi(0.75, 200);
      cepNotEkle(`${vakit}. Vakit (Sorgu): ${veri.taklitIpucu}`);
    } else {
      cepNotEkle(`${vakit}. Vakit (Sorgu): Önceki ziyaretçi hakkında tutarlı cevap verdi.`);
    }
    defter.append(tur);
    ritimliYaz(p, cevap, belge.karakter, belge.taklitMi);
    defter.scrollTop = defter.scrollHeight;
  };
}

function aktifZiyaretciler() {
  if (!geceDagilim?.vakitKarakter) {
    return [KARAKTER_META.selim, KARAKTER_META.zubeyde, KARAKTER_META.bekir, KARAKTER_META.yusuf];
  }
  const vakitler = geceDagilim.ikinciGece ? [1, 2, 3, 4, 5] : [1, 2, 3, 4];
  return vakitler.map((v) => KARAKTER_META[geceDagilim.vakitKarakter[v]]);
}

function ikinciGeceAcikMi() {
  try {
    const k = JSON.parse(localStorage.getItem(SONLAR_DEPO) || '[]');
    return Array.isArray(k) && (k.includes('Şafak Tanığı') || k.includes('Geçidin Yeni Hancısı'));
  } catch { return false; }
}

function vakitBelgesiAl(vakit) {
  if (!geceDagilim?.vakitKarakter) return null;
  const karId = geceDagilim.vakitKarakter[vakit];
  const kok = GECE_KAPISI_BELGELER[karId];
  const meta = KARAKTER_META[karId];
  if (!kok || !meta) return null;
  const taklitMi = Boolean(geceDagilim[meta.key]);
  const varyant = taklitMi ? kok.taklit : kok.insan;
  return {
    karakter: kok.karakter,
    ad: kok.ad,
    taklitMi,
    gerilim: taklitMi ? kok.gerilim.taklit : kok.gerilim.insan,
    ...varyant,
  };
}

function hotspotlariGuncelle(secimler = []) {
  const kutu = $('gk-hotspots');
  if (!kutu) return;
  for (const btn of kutu.querySelectorAll('.gk-hotspot')) {
    const anahtar = btn.dataset.incele;
    const eslesen = secimler.find((c) => c.metin.toLowerCase().includes(anahtar));
    btn.disabled = !eslesen;
    btn.onclick = eslesen ? () => {
      foleyCal('secim', sesAcik, '../../../');
      odakUygula(eslesen.metin);
      sahneCiz(oyun.sec(eslesen.index));
    } : null;
  }
}

// Kandil Yağı (+1 Dikkat) veya Belge İncele (-1 Dikkat) sonrası Ink seçim listesini ve hotspot'ları senkronlar
function secimleriYenile(vakit) {
  if (!oyun?.story || !vakit) return;
  try {
    oyun.story.ChoosePathString(`kapi_${vakit}_secim`);
    const adim = oyun.ilerle();
    const secEl = $('gk-secimler');
    secEl.replaceChildren();
    const alSecim = adim.secimler.find((c) => c.metin.includes('Sürgüyü çek'));
    const kilitleSecim = adim.secimler.find((c) => c.metin.includes('Sürgüyü it'));
    const normalSecimler = (alSecim && kilitleSecim)
      ? adim.secimler.filter((c) => c !== alSecim && c !== kilitleSecim)
      : adim.secimler;
    normalSecimler.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'gk-sec';
      b.innerHTML = `<span>${i + 1}.</span><span></span>`;
      incelemeEtiketi(b, c.metin);
      b.onclick = () => {
        foleyCal('secim', sesAcik, '../../../');
        odakUygula(c.metin);
        sahneCiz(oyun.sec(c.index));
      };
      secEl.append(b);
    });
    hotspotlariGuncelle(normalSecimler);
    if (alSecim && kilitleSecim) surguKur(alSecim, kilitleSecim);
  } catch {}
}

function ocakIziCiz() {
  const alan = $('gk-ocak-iz');
  const vars = oyun?.story?.variablesState;
  if (!alan || !vars) return;
  const vakit = Number(vars['vakit']) || 1;
  const iceridekiler = aktifZiyaretciler().filter((z) => Boolean(vars[`${z.key}_iceride`]));
  if (!iceridekiler.length) { alan.hidden = true; return; }
  const taklitVar = iceridekiler.some((z) => Boolean(vars[`${z.key}_taklit`]));
  alan.hidden = false;
  alan.innerHTML = iceridekiler.map((z) => {
    const kayip = vakit >= 3 && taklitVar && !vars[`${z.key}_taklit`] && z.vakit <= 2;
    const koruma = z.key === 'bekir' && !vars['bekir_taklit'];
    return `<span class="gk-ocak-tag${kayip ? ' kayip' : ''}${koruma ? ' koruma' : ''}">${z.ad}${koruma ? ' · Tek Kurşun' : ''}</span>`;
  }).join('');
}

function sonKaydet(sonAd) {
  let kume = [];
  try { kume = JSON.parse(localStorage.getItem(SONLAR_DEPO) || '[]'); } catch {}
  if (!Array.isArray(kume)) kume = [];
  if (sonAd && !kume.includes(sonAd)) kume.push(sonAd);
  try { localStorage.setItem(SONLAR_DEPO, JSON.stringify(kume)); } catch {}
  try { if (sonAd) localStorage.setItem(SON_GECE_DEPO, sonAd); } catch {}
  return kume.length;
}

function sonMuhruIndir(sonAd) {
  const vars = oyun?.story?.variablesState;
  const c = document.createElement('canvas');
  c.width = 960; c.height = 540;
  const ctx = c.getContext('2d');
  if (!ctx) return;

  // Koyu parşömen zemin + ince pirinç çerçeve
  const gr = ctx.createLinearGradient(0, 0, 0, 540);
  gr.addColorStop(0, '#161210');
  gr.addColorStop(1, '#0b090b');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 960, 540);

  ctx.strokeStyle = 'rgba(200,168,114,0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 912, 492);
  ctx.strokeStyle = 'rgba(200,168,114,0.18)';
  ctx.lineWidth = 1;
  ctx.strokeRect(32, 32, 896, 476);

  ctx.fillStyle = '#c8a872';
  ctx.font = '600 14px monospace';
  ctx.fillText('RPG COMMUNITY · GECE KAPISI · ŞAFAK KAYDI', 56, 72);

  ctx.fillStyle = '#ede3d2';
  ctx.font = '600 42px Georgia, serif';
  ctx.fillText(sonAd || 'Şafak', 56, 128);

  ctx.strokeStyle = 'rgba(200,168,114,0.28)';
  ctx.beginPath(); ctx.moveTo(56, 152); ctx.lineTo(904, 152); ctx.stroke();

  let y = 195;
  const liste = aktifZiyaretciler();
  const adimY = liste.length > 4 ? 50 : 58;
  for (const z of liste) {
    const iceride = Boolean(vars?.[`${z.key}_iceride`]);
    const taklit = Boolean(vars?.[`${z.key}_taklit`]);
    ctx.fillStyle = '#ede3d2';
    ctx.font = '600 20px Georgia, serif';
    ctx.fillText(`${z.vakit}. Vakit · ${z.ad}`, 56, y);

    ctx.fillStyle = taklit ? '#d47070' : '#9ab896';
    ctx.font = '600 15px monospace';
    ctx.fillText(taklit ? 'GERÇEK: TAKLİTÇİ' : 'GERÇEK: İNSAN', 470, y);

    ctx.fillStyle = '#c8a872';
    ctx.fillText(iceride ? 'KARAR: İÇERİ ALDIN' : 'KARAR: KİLİTLEDİN', 690, y);
    y += adimY;
  }

  // Balmumu mühür
  ctx.fillStyle = '#7a2226';
  ctx.beginPath(); ctx.arc(846, 94, 34, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c8a872'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(846, 94, 28, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#f3d9a8';
  ctx.font = '700 11px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ŞAFAK', 846, 98);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#9d907e';
  ctx.font = '400 13px monospace';
  ctx.fillText('rpgcommunity.live/araclar/ilk-oyun/gece-kapisi/', 56, 488);

  const a = document.createElement('a');
  a.download = `gece-kapisi-${(sonAd || 'safak').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
  a.href = c.toDataURL('image/png');
  a.click();
}

function odakSifirla() {
  clearTimeout(delikZamanlayici);
  $('gk-sol').classList.remove('gk-odak');
  $('gk-portre-kap').classList.remove('zoom-goz', 'zoom-nefes', 'zoom-el', 'zoom-golge', 'gk-goz-dayadi');
  $('gk-odak-etiket').hidden = true;
}

function delikAc(acik) {
  const kap = $('gk-portre-kap');
  const btn = $('gk-delik-btn');
  if (btn.hidden) return;
  clearTimeout(delikZamanlayici);
  kap.classList.toggle('gk-aralik-acik', acik);
  kap.classList.toggle('gk-aralik-kapali', !acik);
  btn.classList.toggle('aktif', acik);
  // Mobilde buton metnini açık/kapalı göster
  const dokunmatik = matchMedia('(pointer: coarse)').matches;
  btn.textContent = acik
    ? (dokunmatik ? 'Deliği Kapat' : 'Delikten Bakılıyor...')
    : (dokunmatik ? 'Delikten Bak (Dokun)' : 'Delikten Bak (Basılı Tut / Space)');
  if (acik) {
    const vakit = Number(oyun?.story?.variablesState?.['vakit']) || 1;
    const belge = vakitBelgesiAl(vakit);
    if (belge?.taklitMi) {
      delikZamanlayici = setTimeout(() => {
        if (!btn.classList.contains('aktif')) return;
        kap.classList.add('gk-goz-dayadi');
        foleyCal('darbe', sesAcik, '../../../');
        if (sesAcik) ortamSessizlik(1200);
        pixiOrnek?.korkuDarbesi(1.3, 320);
        sinemaSars($('gk-sol'));
        haptik([25, 40, 35]);
        const defter = $('gk-defter');
        const tur = document.createElement('div');
        tur.className = 'gk-tur';
        tur.append(icSesKutusu('İÇGÜDÜ [Uyarı]: Deliğe çok uzun baktın — karşıdaki gözünü doğrudan aralığa dayadı.'));
        defter.append(tur);
        defter.scrollTop = defter.scrollHeight;
      }, 2400);
    }
  } else {
    kap.classList.remove('gk-goz-dayadi');
  }
}

function emanetBarCiz(vakit, goster) {
  const kap = $('gk-emanet-kap');
  const bar = $('gk-emanet-bar');
  bar.replaceChildren();
  const belge = goster ? vakitBelgesiAl(vakit) : null;
  if (!belge) { kap.hidden = true; bar.hidden = true; return; }
  kap.hidden = false;
  const kalanAdet = Object.values(emanetler).filter(Boolean).length;
  $('gk-emanet-sayi').textContent = `${kalanAdet} / 3 ${bar.hidden ? '▾' : '▴'}`;

  const tanimlar = [
    { id: 'tuz', ad: 'Kaya Tuzu', alt: 'Eşiğe serp (1 hak)' },
    { id: 'ayna', ad: 'Kırık Ayna', alt: 'Yansımaya bak (1 hak)' },
    { id: 'yag', ad: 'Kandil Yağı', alt: '+1 Dikkat (1 hak)' },
  ];
  for (const e of tanimlar) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-emanet';
    b.disabled = !emanetler[e.id];
    b.innerHTML = `${e.ad}<small>${emanetler[e.id] ? e.alt : 'Tükendi'}</small>`;
    b.onclick = () => {
      if (!emanetler[e.id]) return;
      emanetler[e.id] = false;
      const defter = $('gk-defter');
      const tur = document.createElement('div');
      tur.className = 'gk-tur';

      if (e.id === 'yag') {
        if (sonsuzDurum) {
          sonsuzDurum.dikkat += 1;
        } else {
          const mevcut = Number(oyun.story.variablesState['dikkat'] ?? 0);
          oyun.story.variablesState['dikkat'] = mevcut + 1;
        }
        foleyCal('secim', sesAcik, '../../../');
        tur.append(icSesKutusu('ESKİ BİLGİ [Kandil Yağı]: Fitile taze yağ döktün — alev yeniden canlandı (+1 Dikkat).'));
        defter.append(tur);
        diegeticHudCiz();
        belgeAlaniCiz(vakit, true);
        if (sonsuzDurum) sonsuzSecimleriCiz();
        else secimleriYenile(vakit);
      } else if (e.id === 'tuz') {
        foleyCal(belge.taklitMi ? 'darbe' : 'secim', sesAcik, '../../../');
        if (belge.taklitMi) {
          if (sesAcik) ortamSessizlik(1200);
          pixiOrnek?.korkuDarbesi(1.15, 260);
          sinemaSars($('gk-sol'));
          tur.append(metinNode('Eşiğin altına bir avuç kaya tuzu serptin. Karşındaki tek bir adım geri sıçradı — sanki kor ateşten sakınıyor.'));
          tur.append(icSesKutusu('ESKİ BİLGİ [Kaya Tuzu]: Kesin sonuç. Tuzdan irkilen şey insan değildir.'));
          cepNotEkle(`${vakit}. Vakit (Kaya Tuzu): Tuzdan geri sıçradı — TAKLİTÇİ.`);
        } else {
          tur.append(metinNode('Eşiğin altına kaya tuzu serptin. "Tuz mu serptin? Bu soğukta aklını mı kaçırdın!" diye bağırdı ama ayağını geri çekmedi.'));
          tur.append(icSesKutusu('VİCDAN [Kaya Tuzu]: Tuzdan hiç etkilenmedi — karşındaki gerçek bir insan.'));
          cepNotEkle(`${vakit}. Vakit (Kaya Tuzu): Hiç etkilenmedi — İNSAN.`);
        }
        defter.append(tur);
      } else if (e.id === 'ayna') {
        foleyCal(belge.taklitMi ? 'darbe' : 'secim', sesAcik, '../../../');
        if (belge.taklitMi) {
          if (sesAcik) ortamSessizlik(1100);
          pixiOrnek?.korkuDarbesi(1.1, 240);
          tur.append(metinNode('Kırık aynayı kapı aralığından uzattın. Yüzü aynada bir saniye geç belirdi — ardından cam kendi kendine ince bir sesle çatladı.'));
          tur.append(icSesKutusu('ŞÜPHE [Kırık Ayna]: Geciken yansıma... Karşındaki bir taklitçi.'));
          cepNotEkle(`${vakit}. Vakit (Kırık Ayna): Yansıması gecikti, cam çatladı — TAKLİTÇİ.`);
        } else {
          tur.append(metinNode('Kırık aynayı aralığa tuttun. Donmuş yüzü ve ağzından çıkan buğu aynada anında, eksiksiz yansıdı.'));
          tur.append(icSesKutusu('ESKİ BİLGİ [Kırık Ayna]: Yansıması temiz ve gecikmesiz.'));
          cepNotEkle(`${vakit}. Vakit (Kırık Ayna): Yansıma temiz — İNSAN.`);
        }
        defter.append(tur);
      }
      defter.scrollTop = defter.scrollHeight;
      emanetBarCiz(vakit, true);
    };
    bar.append(b);
  }
}

function odakUygula(metin) {
  const m = metin.toLowerCase();
  odakSifirla();
  let cls = '', label = '';
  if (m.includes('gözlerine')) { cls = 'zoom-goz'; label = 'Gözetleme · Gözler'; }
  else if (m.includes('nefesini')) { cls = 'zoom-nefes'; label = 'Gözetleme · Nefes'; }
  else if (m.includes('ellerine')) { cls = 'zoom-el'; label = 'Gözetleme · Eller'; }
  else if (m.includes('gölgesine')) { cls = 'zoom-golge'; label = 'Gözetleme · Eşik & Gölge'; }
  if (cls) {
    $('gk-sol').classList.add('gk-odak');
    $('gk-portre-kap').classList.add(cls);
    $('gk-odak-etiket').textContent = label;
    $('gk-odak-etiket').hidden = false;
    if (sesAcik) ortamSessizlik(900);
  }
}

// Seçimler yerleşince yeni turun başını göster. Eski satırlar yukarı kaydırılabilir.
function turuGoster(defter) {
  if (!matchMedia('(max-width:860px), (max-height:600px) and (max-width:1024px)').matches) {
    defter.scrollTop = defter.scrollHeight;
    return;
  }
  requestAnimationFrame(() => {
    const tur = defter.lastElementChild;
    if (!tur) return;
    defter.parentElement.scrollTop = 0;
    defter.scrollTop += tur.getBoundingClientRect().top - defter.getBoundingClientRect().top;
  });
}

function incelemeEtiketi(b, metin) {
  // Ink parantez içinde kalan hakkı verir. Her incelemenin bedeli sabit.
  const ad = metin.replace(/\s*\(\d+ Dikkat\)$/, '');
  b.lastChild.textContent = ad;
  if (ad === metin) return;
  const kisa = document.createElement('span');
  kisa.className = 'gk-kisa';
  kisa.textContent = ad.startsWith('Göz') ? 'Gözler' : ad.startsWith('El') ? 'Eller'
    : ad.startsWith('Nefes') ? 'Nefes' : 'Gölge';
  b.append(kisa);
  const bedel = document.createElement('span');
  bedel.className = 'gk-bedel';
  bedel.textContent = '−1 dikkat';
  b.append(bedel);
  b.setAttribute('aria-label', ad + ', 1 dikkat harcar');
}

function diegeticHudCiz() {
  const hak = sonsuzDurum?.dikkat ?? oyun?.story?.variablesState?.['dikkat'] ?? 2;
  $('gk-kalan').textContent = 'Kalan dikkat ' + hak;
  if (sonsuzDurum) {
    const d = sonsuzDurum.dikkat;
    $('gk-mumlar').innerHTML = `<span style="color:#e4cfa6;font-weight:700;">${sonsuzDurum.vakit}. Vakit</span>`;
    $('gk-alevler').innerHTML = Array.from({ length: Math.max(2, d) }, (_, i) => i + 1).map((x) =>
      `<span class="gk-kandil${x > d ? ' sondu' : ''}"></span>`
    ).join('');
    return;
  }
  const vakit = Number(oyun?.story?.variablesState?.['vakit']) || 1;
  const dikkat = Number(oyun?.story?.variablesState?.['dikkat'] ?? 2);
  const mumlar = geceDagilim?.ikinciGece ? [1, 2, 3, 4, 5] : [1, 2, 3, 4];
  const mumBoy = [18, 16, 13, 11, 9];
  $('gk-mumlar').innerHTML = mumlar.map((v, i) =>
    `<span class="gk-mum${v < vakit ? ' sondu' : ''}" style="height:${mumBoy[i]}px"></span>`
  ).join('');
  const maxDikkat = Math.max(2, dikkat);
  $('gk-alevler').innerHTML = Array.from({ length: maxDikkat }, (_, i) => i + 1).map((d) =>
    `<span class="gk-kandil${d > dikkat ? ' sondu' : ''}"></span>`
  ).join('');
}

function metinNode(satir) {
  const p = document.createElement('p');
  const parcalar = satir.split(/(~~[^~]+~~)/g);
  for (const parca of parcalar) {
    if (parca.startsWith('~~') && parca.endsWith('~~')) {
      const del = document.createElement('del');
      del.className = 'gk-surcme';
      del.textContent = parca.slice(2, -2);
      p.append(del);
    } else if (parca) {
      p.append(document.createTextNode(parca));
    }
  }
  return p;
}

function ritimliYaz(p, tamMetin, karakter = 'anlatici', bozuk = false) {
  if (tamMetin.trim().startsWith('"') || karakter !== 'anlatici') {
    miriltiKonus(karakter, tamMetin, sesAcik, bozuk);
  }
  if (azHareket() || tamMetin.includes('~~')) {
    const node = metinNode(tamMetin);
    if (p.className) node.className = p.className;
    p.replaceWith(node);
    return;
  }
  let i = 0;
  let bitti = false;
  const tamamla = () => {
    if (bitti) return;
    bitti = true;
    p.textContent = tamMetin;
    miriltiDurdur();
  };
  aktifYazici = tamamla;
  const adim = () => {
    if (bitti) return;
    i += 2;
    if (i >= tamMetin.length) {
      bitti = true;
      p.textContent = tamMetin;
      return;
    }
    p.textContent = tamMetin.slice(0, i);
    const sonKarakter = tamMetin[i - 1];
    const gecikme = (sonKarakter === '.' || sonKarakter === '—' || sonKarakter === '…') ? 160 : 20;
    setTimeout(adim, gecikme);
  };
  adim();
}

function icSesKutusu(govde) {
  const m = govde.match(/^([^:]+):(.*)$/);
  const div = document.createElement('div');
  div.className = 'gk-ses';
  const ad = m ? m[1].trim() : 'İÇ SES';
  const anahtar = Object.keys(SES_RENK).find((k) => ad.startsWith(k));
  div.style.setProperty('--ses-r', SES_RENK[anahtar] || '#c8a872');
  const b = document.createElement('b');
  b.textContent = ad;
  div.append(b, document.createTextNode(m ? ' — ' + m[2].trim() : govde));
  icSesStereoTon(SES_PAN[anahtar] ?? 0, sesAcik);
  return div;
}

function belgeAlaniCiz(vakit, goster) {
  const alan = $('gk-belge-alan');
  alan.replaceChildren();
  const belge = goster ? vakitBelgesiAl(vakit) : null;
  if (!belge || cozulmusBelgeler.has(vakit)) {
    alan.hidden = true;
    return;
  }
  alan.hidden = false;
  const acildiMi = acilmisBelgeler.has(vakit);
  const bedavaSelim = gercekSelimIceride();
  const acBtn = document.createElement('button');
  acBtn.type = 'button';
  acBtn.className = 'gk-belge-btn';
  acBtn.innerHTML = `<span>Belge: ${belge.baslik}</span><span>${acildiMi ? 'Tekrar aç · ücretsiz ▾' : bedavaSelim ? 'Selim · ücretsiz ▾' : 'İncele · −1 dikkat ▾'}</span>`;

  const kutu = document.createElement('div');
  kutu.className = 'gk-belge-kutu';
  kutu.hidden = true;

  const bas = document.createElement('div');
  bas.className = 'gk-belge-baslik';
  bas.textContent = belge.baslik;
  const alt = document.createElement('div');
  alt.className = 'gk-belge-alt';
  alt.textContent = belge.alt;
  const not = document.createElement('div');
  not.className = 'gk-celiski-not';
  not.textContent = 'Şüpheli gördüğün satıra dokun.';
  kutu.append(bas, alt);

  let celiskiBtn = null;
  for (const s of belge.satirlar) {
    const sb = document.createElement('button');
    sb.type = 'button';
    sb.className = 'gk-belge-satir';
    sb.textContent = s.metin;
    sb.onclick = () => {
      foleyCal('secim', sesAcik, '../../../');
      if (s.celiski) {
        sb.classList.add('yakalandi');
        not.textContent = 'Kanıt işaretlendi.';
        if (!celiskiBtn) {
          celiskiBtn = document.createElement('button');
          celiskiBtn.type = 'button';
          celiskiBtn.className = 'gk-celiski-btn';
          celiskiBtn.textContent = belge.celiskiButon;
          celiskiBtn.onclick = () => {
            cozulmusBelgeler.add(vakit);
            alan.hidden = true;
            foleyCal(belge.korku ? 'darbe' : 'secim', sesAcik, '../../../');
            if (belge.korku) {
              if (sesAcik) ortamSessizlik(1300);
              pixiOrnek?.korkuDarbesi(1.25, 290);
              sinemaSars($('gk-sol'));
              sonGerilim = 0.96;
              gerilimAyarla(sonGerilim, sesAcik);
            }
            const defter = $('gk-defter');
            const tur = document.createElement('div');
            tur.className = 'gk-tur';
            const p = document.createElement('p');
            p.className = `tip-${belge.karakter}`;
            tur.append(p);
            tur.append(icSesKutusu(belge.icSes));
            defter.append(tur);
            ritimliYaz(p, belge.celiskiSonuc, belge.karakter, belge.korku);
            cepNotEkle(`${vakit}. Vakit (Belge): ${belge.korku ? 'Yalan yakalandı — TAKLİTÇİ.' : 'Belge doğrulandı.'}`);
            defter.scrollTop = defter.scrollHeight;
          };
          kutu.append(celiskiBtn);
        }
      } else {
        sb.classList.add('temiz');
        not.textContent = 'Bu satırda doğrudan bir çelişki yok — diğer satırlara bak.';
      }
    };
    kutu.append(sb);
  }
  kutu.append(not);

  acBtn.onclick = () => {
    if (!acilmisBelgeler.has(vakit)) {
      if (!gercekSelimIceride()) {
        const kalan = sonsuzDurum ? sonsuzDurum.dikkat : Number(oyun?.story?.variablesState?.['dikkat'] ?? 0);
        if (kalan <= 0) {
          acBtn.lastElementChild.textContent = '1 dikkat gerekli';
          return;
        }
        if (sonsuzDurum) sonsuzDurum.dikkat = kalan - 1;
        else oyun.story.variablesState['dikkat'] = kalan - 1;
      }
      acilmisBelgeler.add(vakit);
      diegeticHudCiz();
      if (sonsuzDurum) sonsuzSecimleriCiz();
      else secimleriYenile(vakit);
    }
    kutu.hidden = !kutu.hidden;
    if (!kutu.hidden) {
      const panel = alan.closest('.gk-panel');
      if (panel.clientHeight) panel.scrollTop += alan.getBoundingClientRect().top - panel.getBoundingClientRect().top;
    }
    acBtn.lastElementChild.textContent = kutu.hidden ? 'Tekrar aç · ücretsiz ▾' : 'Kapat ▴';
    foleyCal('secim', sesAcik, '../../../');
  };
  alan.append(acBtn, kutu);
}

async function atmosferYenile(tur) {
  sonAtmosfer = tur || 'kar';
  pixiOrnek?.temizle();
  pixiOrnek = await pixiSahneKur($('gk-sol'), { tur: sonAtmosfer, kok: '../../../', shaderBg: true });
  $('gk-motor').textContent = pixiOrnek?.durum === 'webgl-shader'
    ? 'inkjs · PixiJS GLSL Kandil · Kenney CC0'
    : pixiOrnek ? 'inkjs · PixiJS WebGL · Kenney CC0' : 'inkjs · Canvas 2D';
  if (sesAcik) {
    ortamAyarla(true, sonAtmosfer);
    gerilimAyarla(sonGerilim, true);
  }
}

function surguKur(alSecim, kilitleSecim) {
  const alan = $('gk-surgu-alan');
  alan.replaceChildren();
  const kutu = document.createElement('div');
  kutu.className = 'gk-surgu-kutu';
  kutu.innerHTML = `
    <div class="gk-surgu-ust">
      <button type="button" class="gk-surgu-sol">← Kapıyı Kilitle</button>
      <span style="color:#9d907e;">Demir Sürgüyü Kaydır</span>
      <button type="button" class="gk-surgu-sag">İçeri Al →</button>
    </div>
    <div class="gk-surgu-ray" role="slider" tabindex="0" aria-label="Demir sürgü: sola kilitle, sağa içeri al" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0">
      <span class="gk-surgu-kol">⊞ SÜRGÜ</span>
    </div>`;
  alan.append(kutu);

  const ray = kutu.querySelector('.gk-surgu-ray');
  const kol = kutu.querySelector('.gk-surgu-kol');
  const sec = (secim) => {
    odakSifirla();
    sahneCiz(oyun.sec(secim.index));
  };
  kutu.querySelector('.gk-surgu-sol').onclick = () => sec(kilitleSecim);
  kutu.querySelector('.gk-surgu-sag').onclick = () => sec(alSecim);

  let tutuldu = false, basX = 0, oran = 0;
  const guncelle = (o) => {
    const eski = oran;
    oran = Math.max(-1, Math.min(1, o));
    kol.style.left = `${50 + oran * 32}%`;
    kol.textContent = oran < -0.55 ? '← KİLİTLE' : oran > 0.55 ? 'İÇERİ AL →' : '⊞ SÜRGÜ';
    kol.classList.toggle('esik-kilit', oran <= -0.65);
    kol.classList.toggle('esik-ac', oran >= 0.65);
    if (Math.abs(oran - eski) > 0.04) surguSesiCal(oran, sesAcik);
  };
  ray.addEventListener('pointerdown', (e) => {
    tutuldu = true;
    basX = e.clientX;
    kol.classList.add('surukleniyor');
    ray.setPointerCapture(e.pointerId);
  });
  ray.addEventListener('pointermove', (e) => {
    if (!tutuldu) return;
    const w = Math.max(120, ray.clientWidth * 0.42);
    guncelle((e.clientX - basX) / w);
  });
  const birak = () => {
    if (!tutuldu) return;
    tutuldu = false;
    kol.classList.remove('surukleniyor');
    if (oran <= -0.68) sec(kilitleSecim);
    else if (oran >= 0.68) sec(alSecim);
    else guncelle(0);
  };
  ray.addEventListener('pointerup', birak);
  ray.addEventListener('pointercancel', birak);
  ray.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); sec(kilitleSecim); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); sec(alSecim); }
  });
}

function sahneCiz(adim) {
  if (aktifYazici) { aktifYazici(); aktifYazici = null; }
  const defter = $('gk-defter');
  const secEl = $('gk-secimler');
  $('gk-surgu-alan').replaceChildren();
  secEl.replaceChildren();

  // Önceki turları soluklaştır (Disco Elysium akan defter)
  for (const el of defter.querySelectorAll('.gk-tur')) el.classList.add('eski');

  const turEl = document.createElement('div');
  turEl.className = 'gk-tur';

  let yeniAtmosfer = null;
  let yeniKapi = false;
  for (const tag of adim.etiketler) {
    if (tag.startsWith('BASLIK:')) { $('gk-baslik').textContent = tag.slice(7).trim(); yeniKapi = true; }
    else if (tag.startsWith('PORTRE:')) {
      const id = tag.slice(7).trim();
      $('gk-portre').src = `../../../img/sahne/konusma/${id}.webp`;
      $('gk-portre-kap').hidden = false;
      odakSifirla();
    } else if (tag.startsWith('ATMOSFER:')) yeniAtmosfer = tag.slice(9).trim();
    else if (tag.startsWith('FOLEY:')) {
      const f = tag.slice(6).trim();
      foleyCal(f, sesAcik, '../../../');
      if (f === 'darbe' || f === 'kapiKapat') sinemaSars($('gk-sol'));
    } else if (tag.startsWith('SON:')) {
      sonBaslik = tag.slice(4).trim();
      const rozet = document.createElement('span');
      rozet.className = 'gk-son-rozet';
      rozet.textContent = 'SON · ' + sonBaslik;
      turEl.append(rozet);
    }
  }
  if (yeniKapi) {
    // Yeni kapıda defteri sade tut, en çok son 2 tur kalsın
    while (defter.children.length > 1) defter.firstElementChild.remove();
  }

  const vakit = Number(oyun?.story?.variablesState?.['vakit']) || 1;
  const belgeVeri = vakitBelgesiAl(vakit);
  const kapiSahnesiMi = Boolean(adim.secimler.find((c) => c.metin.includes('Sürgüyü çek')));
  kapidaTaklitVar = Boolean(kapiSahnesiMi && belgeVeri?.taklitMi && !adim.bitti);
  if (yeniKapi && belgeVeri && !adim.bitti && kapiSahnesiMi) {
    vakitKarartmaGoster($('gk-baslik').textContent);
    if (vakit >= 3 && gercekSezgiIceride()) {
      oyun.story.variablesState['dikkat'] = Number(oyun.story.variablesState['dikkat'] ?? 2) + 1;
      turEl.append(icSesKutusu('VİCDAN [Ocak Desteği]: İçerideki yolcu kandilin fitilini tazeledi (+1 Dikkat).'));
    }
    aktifKarakter = belgeVeri.karakter;
    sonGerilim = belgeVeri.gerilim;
    gerilimAyarla(sonGerilim, sesAcik);
    kapiRitmiCal(belgeVeri.karakter, belgeVeri.taklitMi, sesAcik);
    const kap = $('gk-portre-kap');
    kap.classList.add('gk-aralik-kapali');
    kap.classList.remove('gk-aralik-acik', 'gk-goz-dayadi');
    kap.classList.toggle('gk-usume', !belgeVeri.taklitMi);
    const buguVar = !belgeVeri.taklitMi || geceDagilim?.yaniltici?.id === 'nefes';
    $('gk-bugu').classList.toggle('aktif', buguVar);
    $('gk-delik-btn').hidden = false;
    beklemeKur(vakit, belgeVeri);
    kandilSondurPlanla(vakit);
  } else if (adim.bitti || !kapiSahnesiMi) {
    beklemeDurdur();
    $('gk-delik-btn').hidden = true;
    $('gk-bugu').classList.remove('aktif');
    $('gk-portre-kap').classList.remove('gk-aralik-kapali', 'gk-aralik-acik', 'gk-goz-dayadi', 'gk-usume');
    if (adim.bitti) {
      aktifKarakter = 'anlatici';
      sonGerilim = 0.08;
      gerilimAyarla(sonGerilim, sesAcik);
    }
  }

  let yalanVar = false;
  adim.satirlar.forEach((s, idx) => {
    if (s.includes('~~')) yalanVar = true;
    const diyalog = s.trim().startsWith('"') || s.includes('~~');
    const p = document.createElement('p');
    if (diyalog && aktifKarakter !== 'anlatici') p.className = `tip-${aktifKarakter}`;
    turEl.append(p);
    if (idx === adim.satirlar.length - 1) {
      ritimliYaz(p, s, diyalog ? aktifKarakter : 'anlatici', Boolean(belgeVeri?.korku && diyalog));
    } else {
      const node = metinNode(s);
      if (p.className) node.className = p.className;
      p.replaceWith(node);
    }
  });
  if (yalanVar) {
    if (sesAcik) ortamSessizlik(1200);
    pixiOrnek?.korkuDarbesi(0.9, 240);
  }

  for (const tag of adim.etiketler) {
    if (!tag.startsWith('SES:')) continue;
    turEl.append(icSesKutusu(tag.slice(4).trim()));
  }

  // Meta-korku: geçen gece "İçerideki Ses" ile yenildiysen ilk taklitçi bunu hatırlar
  if (yeniKapi && kapiSahnesiMi && belgeVeri?.taklitMi && !oncekiYenilgiHatirlandi) {
    let sonGece = '';
    try { sonGece = localStorage.getItem(SON_GECE_DEPO) || ''; } catch {}
    if (sonGece === 'İçerideki Ses') {
      oncekiYenilgiHatirlandi = true;
      const metaP = document.createElement('p');
      metaP.className = `tip-${belgeVeri.karakter}`;
      metaP.style.opacity = '.82';
      metaP.textContent = '"Geçen gece de sürgüyü çekmiştin... yine açacaksın."';
      turEl.append(metaP);
    }
  }

  // Giriş ekranında 3 maddelik sade Nöbet Talimatı (mantığı 5 saniyede anlatır)
  const girisEkraniMi = !adim.bitti && adim.secimler.some((c) => c.metin.includes('ilk kapıya yaklaş'));
  if (girisEkraniMi) {
    const talimat = document.createElement('div');
    talimat.className = 'gk-talimat-kart';
    talimat.innerHTML = `
      <div class="gk-talimat-bas">Nöbet Talimatı · Nasıl Oynanır?</div>
      <p class="gk-talimat-madde"><b>1. Amaç:</b> Şafağa kadar kapıya gelenlerden <em>gerçek insanları içeri al</em>, insan kılığına girmiş <em>taklitçileri dışarıda kilitle</em>.</p>
      <p class="gk-talimat-madde"><b>2. İnceleme:</b> Her kapıda <em>2 dikkat</em> hakkın var. <b>Delikten bakmak ücretsiz.</b> Göz, el, nefes veya gölgeyi incelemek 1 dikkat harcar. Belgeyi ilk kez açmak da 1 dikkat harcar.</p>
      <p class="gk-talimat-madde"><b>3. Karar:</b> Alttaki <b>Demir Sürgüyü</b> sola çek (<em>Kilitle</em>) veya sağa çek (<em>İçeri Al</em>). Zorlanırsan gece boyu tek kullanımlık <b>Eşik Emanetleri</b>ni kullan.</p>`;
    turEl.append(talimat);
  }

  defter.append(turEl);
  turuGoster(defter);
  diegeticHudCiz();
  ocakIziCiz();

  if (adim.bitti) {
    belgeAlaniCiz(vakit, false);
    emanetBarCiz(vakit, false);
    caprazAlaniCiz(vakit, false);
    const toplamSon = sonKaydet(sonBaslik);
    const vars = oyun?.story?.variablesState;
    const kart = document.createElement('div');
    kart.className = 'gk-kimlik-kart';
    kart.innerHTML = `<div class="gk-kimlik-bas"><span>Bu Gecenin Gerçek Kimlikleri</span><span>Keşfedilen Sonlar: ${toplamSon} / 5</span></div>`;
    const liste = document.createElement('div');
    liste.className = 'gk-kimlik-liste';
    for (const z of aktifZiyaretciler()) {
      const taklit = Boolean(vars?.[`${z.key}_taklit`]);
      const iceride = Boolean(vars?.[`${z.key}_iceride`]);
      const satir = document.createElement('div');
      satir.className = 'gk-kimlik-satir';
      satir.innerHTML = `<span>${z.ad} <span style="opacity:.62;">(${iceride ? 'İçeri aldın' : 'Kilitledin'})</span></span><span class="gk-kimlik-etiket ${taklit ? 'taklit' : 'insan'}">${taklit ? 'Taklitçi' : 'İnsan'}</span>`;
      liste.append(satir);
    }
    kart.append(liste);
    turEl.append(kart);
    defter.scrollTop = defter.scrollHeight;

    const aksiyon = document.createElement('div');
    aksiyon.className = 'gk-son-aksiyonlar';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-sec';
    b.innerHTML = '<span>↺</span><span>Yeni Gece Başlat (Taklitçiler Yeniden Dağılır)</span>';
    b.onclick = () => baslat(false);
    aksiyon.append(b);
    if (ikinciGeceAcikMi()) {
      const b2 = document.createElement('button');
      b2.type = 'button';
      b2.className = 'gk-sec';
      b2.innerHTML = '<span>☽</span><span>2. Gece: Kayıp Hancı (5 Kapı)</span>';
      b2.onclick = () => baslat(true);
      aksiyon.append(b2);
    }
    const bSonsuz = document.createElement('button');
    bSonsuz.type = 'button';
    bSonsuz.className = 'gk-sec';
    bSonsuz.innerHTML = `<span>❄</span><span>Bitmeyen Tipi (Rekor: ${rekorAl()} Vakit)</span>`;
    bSonsuz.onclick = sonsuzModBaslat;
    aksiyon.append(bSonsuz);
    const pngBtn = document.createElement('button');
    pngBtn.type = 'button';
    pngBtn.className = 'gk-sec';
    pngBtn.innerHTML = '<span>⤓</span><span>Şafak Mührünü İndir (PNG)</span>';
    pngBtn.onclick = () => sonMuhruIndir(sonBaslik);
    aksiyon.append(pngBtn);
    secEl.append(aksiyon);
  } else {
    const alSecim = adim.secimler.find((c) => c.metin.includes('Sürgüyü çek'));
    const kilitleSecim = adim.secimler.find((c) => c.metin.includes('Sürgüyü it'));
    const kapiMod = Boolean(alSecim && kilitleSecim);
    belgeAlaniCiz(vakit, kapiMod);
    emanetBarCiz(vakit, kapiMod);
    caprazAlaniCiz(vakit, kapiMod);
    const normalSecimler = kapiMod
      ? adim.secimler.filter((c) => c !== alSecim && c !== kilitleSecim)
      : adim.secimler;

    normalSecimler.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'gk-sec';
      b.innerHTML = `<span>${i + 1}.</span><span></span>`;
      incelemeEtiketi(b, c.metin);
      b.onclick = () => {
        foleyCal('secim', sesAcik, '../../../');
        odakUygula(c.metin);
        sahneCiz(oyun.sec(c.index));
      };
      secEl.append(b);
    });

    if (alSecim && kilitleSecim) surguKur(alSecim, kilitleSecim);
    hotspotlariGuncelle(normalSecimler);
  }

  if (yeniAtmosfer && yeniAtmosfer !== sonAtmosfer) atmosferYenile(yeniAtmosfer);
}

async function baslat(ikinciGece = false) {
  sonsuzDurum = null;
  kandilOlayiOldu = false;
  clearTimeout(kandilOlayZamanlayici);
  $('gk-kibrit-katman').hidden = true;
  $('gk-defter').innerHTML = '<div class="gk-tur"><p style="opacity:.7;">Ink anlatı motoru hazırlanıyor...</p></div>';
  odakSifirla();
  beklemeDurdur();
  cozulmusBelgeler.clear();
  acilmisBelgeler.clear();
  sorulmusCapraz.clear();
  cepNotlari.length = 0;
  for (const k of Object.keys(oyuncuEtiketleri)) delete oyuncuEtiketleri[k];
  oncekiYenilgiHatirlandi = false;
  kapidaTaklitVar = false;
  emanetler.tuz = true; emanetler.ayna = true; emanetler.yag = true;
  aktifKarakter = 'anlatici';
  sonGerilim = 0.15;
  sonBaslik = '';
  let aday = rastgeleGeceSec(undefined, Boolean(ikinciGece));
  if (aday.indeks === sonGeceIdx) aday = rastgeleGeceSec(sonGeceIdx + 1, Boolean(ikinciGece));
  geceDagilim = aday;
  sonGeceIdx = aday.indeks;

  const uyari = $('gk-uyari-serit');
  uyari.textContent = geceDagilim.yaniltici.not;
  uyari.hidden = false;
  cepDefterCiz();

  oyun = await inkOykusuBaslat(GECE_KAPISI_INK, '../../../');
  oyun.story.variablesState['ikinci_gece'] = geceDagilim.ikinciGece;
  oyun.story.variablesState['yaniltici'] = geceDagilim.yaniltici.id;
  oyun.story.variablesState['kapi2_kim'] = geceDagilim.kapi2;
  oyun.story.variablesState['kapi3_kim'] = geceDagilim.kapi3;
  oyun.story.variablesState['kapi4_kim'] = geceDagilim.kapi4;
  oyun.story.variablesState['selim_taklit'] = geceDagilim.selim;
  oyun.story.variablesState['zubeyde_taklit'] = geceDagilim.zubeyde;
  oyun.story.variablesState['bekir_taklit'] = geceDagilim.bekir;
  oyun.story.variablesState['yusuf_taklit'] = geceDagilim.yusuf;
  oyun.story.variablesState['hanci_taklit'] = geceDagilim.hanci;

  $('gk-defter').replaceChildren();
  sahneCiz(oyun.ilerle());
  await atmosferYenile('mesale');
}

// 3. Mod: Bitmeyen Tipi — tekrar etmeyen zengin havuz (karakter bazlı giriş + 4'er inceleme varyantı)
const sonSecilenMetin = new Map();
function havuzdanSec(anahtar, liste) {
  if (!liste?.length) return '';
  const onceki = sonSecilenMetin.get(anahtar);
  const adaylar = liste.length > 1 ? liste.filter((x) => x !== onceki) : liste;
  const secilen = adaylar[Math.floor(Math.random() * adaylar.length)];
  sonSecilenMetin.set(anahtar, secilen);
  return secilen;
}

// Giriş replikleri insan ve taklitçi arasında ORTAKTIR — oyuncu giriş cümlesinden kimliği çözemez!
const SONSUZ_GIRISLER = {
  selim:   ['"Kervan geçitte dağıldı, defter donmadan içeri girmem gerek!"', '"Ellerim tutmuyor, lonca kesem buz kesti — aç şu sürgüyü!"', '"Beni tanımadın mı? Kâtip Selim... Ayaz dinmiyor, içeri al!"', '"Kapının önünde dondum, bir köşede soluklanayım yeter."'],
  zubeyde: ['"Evladım, üst yaylada doğumdan döndüm, dizlerim tutmuyor..."', '"Bir tas sıcak su yeter, karın içinde iki saat yürüdüm..."', '"Evladım, fırtınada yolumu şaşırdım, sürgüyü açar mısın?"', '"Kapının arkasında ışık gördüm, ne olur bu ayazda bırakma."'],
  dervis:  ['"Gözüm görmez bekçi, tipi yolu sildi — bir köşede ısınayım."', '"Asam buza saplandı, elimi hissetmiyorum. Allah rızası için aç."', '"Ocağın kokusunu duydum bekçi, sabaha kadar eşikte bile otururum."', '"Fırtına dağı kapattı, tek sığınak bu han kaldı..."'],
  bekir:   ['"Aç! İki ayaklı şeyler peşimde, tüfeğimde tek fişek kaldı!"', '"Kolum parçalandı, kanım donmadan içeri girmem gerek!"', '"Dışarıda ne olduğunu görmedin — sürgüyü çek, birlikte bekleyelim!"', '"Geçitte kurt değil bunlar! Aç şu tahtayı yoksa ikimiz de biteriz!"'],
  kenan:   ['"Beylik postası! Atım uçuruma kaydı, donuyorum!"', '"Mektup elimden düşmeden içeri almazsan işimiz biter!"', '"Yaralıyım, kolumu hissetmiyorum — sürgüyü aç!"', '"İki saattir tipide koşuyorum, sadece bir ateş başı yeter."'],
  yusuf:   ['"Usta! Tuz çuvalıyla köprüde mahsur kaldım, parmaklarım morardı!"', '"Usta, üşüdüm... Sürgüyü açar mısın?"', '"Dışarıda tuhaf sesler var, ne olur içeri al!"', '"Üç notalı ıslığımı duydun, değil mi? İçeri girip ısınayım..."'],
  leyla:   ['"Düğün arabamız devrildi, duvağım buz tuttu — donuyorum!"', '"Kimseyi bulamadım, ayaklarımı hissetmiyorum, ne olur aç!"', '"Fırtınada herkes dağıldı, tek başıma kaldım — sürgüyü aç..."', '"İçerisi sıcak mı? Ayazda daha fazla duramayacağım..."'],
  hanci:   ['"Evlat, odunluk kirişi çöktü! Zor çıktım, aç da ocağa varayım!"', '"Kendi hanımın kapısında donacağım, sürgüyü çek evlat!"', '"Odunluğun kapısı üstüme kapandı, saatlerdir dışarıdayım!"', '"Beni tanıyamadın mı? Aç kapıyı, fırtına dinmiyor."'],
};

const SONSUZ_IPUCLARI = {
  goz: {
    insan: [
      'Göz bebekleri kandil alevinde hızla küçüldü; göz akları rüzgârdan kıpkırmızı ve yaşlı.',
      'Işığı yaklaştırınca gözlerini kısıp elini yüzüne siper etti, kirpiklerinde kırağı eriyor.',
      'Korkuyla arkasına dönüp karanlığı yokladı; göz kapakları soğuktan titriyor.',
      'Gözlerinin kenarında donmuş yaş izi var; bakışları telaşlı ama tamamen canlı.',
    ],
    taklit: [
      'Göz bebekleri ışığa hiç tepki vermedi — iki kara kuyu gibi sabit bakıyor, bir kez bile kırpmadı.',
      'Kandili sağa sola oynattın ama göz kapakları taş gibi hareketsiz kaldı.',
      'Gözünün akında soluk, donuk bir zar parladı; ışığı yansıtmak yerine içine çekiyor.',
      'Gülümsemeye çalışırken gözleri hiç değişmedi — iki cam bilye gibi boş bakıyor.',
    ],
  },
  el: {
    insan: [
      'Parmakları soğuktan morarmış, istemsizce titriyor; tırnak dipleri çatlak.',
      'Avuç içleri soğuktan şişmiş ve kızarmış, eldiveninin dikişleri kardan ıslanmış.',
      'Ellerini ağzına götürüp ısıtmaya çalışıyor; eklemleri kıpkırmızı.',
      'Parmak uçları ayazdan çatlamış, bileğinde taze çizik ve kan pıhtısı var.',
    ],
    taklit: [
      'Eldivensiz ama parmakları mermer gibi soluk, tek bir morarma ya da titreme yok.',
      'Parmak boğumları olması gerekenden hafifçe uzun; teni balmumu gibi pürüzsüz.',
      'Tırnakları tertemiz ve kuru — sanki fırtınanın içinden hiç geçmemiş.',
      'Eli kapı pervazında taş gibi sabit duruyor; ayazda tek bir damar bile büzüşmemiş.',
    ],
  },
  nefes: {
    insan: [
      'Her nefesinde ağzından yoğun beyaz buhar çıkıyor, dişleri birbirine vuruyor.',
      'Hırıltılı, kesik kesik soluyor; öksürürken sıcak buhar yüzüne çarpıyor.',
      'Körük gibi nefes alıp veriyor, soğuk havada kalın beyaz buğu bulutu yükseliyor.',
      'Burnunu çekip titrek bir nefes verdi; yakasının üstünde eriyen buhar izi var.',
    ],
    taklit: [
      'Kusursuz konuşuyor ama ayazda dudaklarından tek bir damla buğu çıkmıyor.',
      'Konuşurken göğsü hiç inip kalkmıyor — ses sanki boğazından değil, aralıktan geliyor.',
      'Sesi bir cümle içinde iki ayrı perdede kırıldı; nefesi tamamen soğuk ve sessiz.',
      'Kelimeleri pürüzsüz diziyor ama ciğerinden tek bir nefes hışırtısı duyulmuyor.',
    ],
  },
  golge: {
    insan: [
      'Kandil aleviyle birebir oynayan tek bir insan gölgesi; çizmelerinde eriyen kar var.',
      'Eşikte ıslak çizme izi ve arkasında karda uzanan düzensiz ayak izleri görünüyor.',
      'Paltosunun eteği dizine kadar donmuş karla ağırlaşmış; gölgesi normal düşüyor.',
      'Kandili kaydırdığında gölgesi anında aynı yöne döndü, eşikte eriyen kar suyu birikmiş.',
    ],
    taklit: [
      'Gölgesi kandile geç tepki verdi ve omuz hizası kendisinden bir karış uzun düştü.',
      'Çizmelerinin altı kupkuru; arkasındaki karda tek bir ayak izi bile uzanmıyor.',
      'Kandilin ışığında gölgesi eşikte ikiye bölünüyor — arkada tavanı aşan ince bir karaltı.',
      'Gölgesi pervaza doğru ters uzuyor — sanki ışık onun arkasından vuruyor.',
    ],
  },
};

function sonsuzSecimleriCiz() {
  if (!sonsuzDurum) return;
  const s = sonsuzDurum;
  const secEl = $('gk-secimler');
  secEl.replaceChildren();
  const maddeler = [
    { id: 'goz', etiket: 'Gözlerine bak', anahtar: 'gözlerine' },
    { id: 'el', etiket: 'Ellerine bak', anahtar: 'ellerine' },
    { id: 'nefes', etiket: 'Nefesini dinle', anahtar: 'nefesini' },
    { id: 'golge', etiket: 'Eşikteki gölgesine bak', anahtar: 'gölgesine' },
  ];
  const aktifSecimler = [];
  maddeler.forEach((m) => {
    if (s.dikkat <= 0 || s.bakilan.has(m.id)) return;
    const metin = `${m.etiket} (${s.dikkat} Dikkat)`;
    aktifSecimler.push({ metin, id: m.id });
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gk-sec';
    b.innerHTML = `<span>${aktifSecimler.length}.</span><span></span>`;
    incelemeEtiketi(b, metin);
    b.onclick = () => sonsuzIncele(m.id, metin);
    secEl.append(b);
  });
  const kutu = $('gk-hotspots');
  if (kutu) {
    for (const btn of kutu.querySelectorAll('.gk-hotspot')) {
      const m = maddeler.find((x) => x.anahtar === btn.dataset.incele);
      const uygun = m && s.dikkat > 0 && !s.bakilan.has(m.id);
      btn.disabled = !uygun;
      btn.onclick = uygun ? () => sonsuzIncele(m.id, `${m.etiket} (${s.dikkat} Dikkat)`) : null;
    }
  }
}

function sonsuzIncele(id, metin) {
  if (!sonsuzDurum || sonsuzDurum.dikkat <= 0 || sonsuzDurum.bakilan.has(id)) return;
  sonsuzDurum.dikkat -= 1;
  sonsuzDurum.bakilan.add(id);
  foleyCal('secim', sesAcik, '../../../');
  odakUygula(metin);
  const defter = $('gk-defter');
  const tur = document.createElement('div');
  tur.className = 'gk-tur';
  const p = document.createElement('p');
  const sonuc = havuzdanSec(
    `${id}_${sonsuzDurum.taklit ? 't' : 'i'}`,
    sonsuzDurum.taklit ? SONSUZ_IPUCLARI[id].taklit : SONSUZ_IPUCLARI[id].insan
  );
  tur.append(p);
  defter.append(tur);
  ritimliYaz(p, sonuc, 'anlatici', false);
  turuGoster(defter);
  diegeticHudCiz();
  sonsuzSecimleriCiz();
}

function sonsuzTurAc() {
  const s = sonsuzDurum;
  odakSifirla();
  beklemeDurdur();
  cozulmusBelgeler.clear();
  acilmisBelgeler.clear();
  sorulmusCapraz.clear();
  s.dikkat = 2;
  s.bakilan = new Set();

  // Her 3 vakitte bir tükenen emanet yenilenir
  if (s.vakit > 1 && (s.vakit - 1) % 3 === 0) {
    const tukenen = Object.keys(emanetler).find((k) => !emanetler[k]);
    if (tukenen) emanetler[tukenen] = true;
  }

  const havuz = Object.keys(KARAKTER_META);
  let kar = havuz[Math.floor(Math.random() * havuz.length)];
  if (kar === s.sonKar) kar = havuz[(havuz.indexOf(kar) + 1) % havuz.length];
  s.sonKar = kar;
  s.taklit = Math.random() < 0.5;
  const meta = KARAKTER_META[kar];
  const belge = GECE_KAPISI_BELGELER[kar];

  geceDagilim = {
    indeks: 0,
    ikinciGece: false,
    vakitKarakter: { [s.vakit]: kar },
    [meta.key]: s.taklit,
    yaniltici: { id: 'yok', ad: 'Yok', not: `Bitmeyen Tipi · Rekorun: ${rekorAl()} Vakit · Arka arkaya 2 masumu çevirme, tek taklitçiyi içeri alma.` },
  };
  $('gk-uyari-serit').textContent = geceDagilim.yaniltici.not;
  $('gk-uyari-serit').hidden = false;

  const baslik = `${s.vakit}. Vakit · Bitmeyen Tipi — ${meta.ad}`;
  $('gk-baslik').textContent = baslik;
  vakitKarartmaGoster(baslik);
  $('gk-portre').src = `../../../img/sahne/konusma/${meta.portre}.webp`;
  $('gk-portre-kap').hidden = false;
  $('gk-portre-kap').classList.add('gk-aralik-kapali');
  $('gk-portre-kap').classList.remove('gk-aralik-acik', 'gk-goz-dayadi');
  $('gk-portre-kap').classList.toggle('gk-usume', !s.taklit);
  $('gk-bugu').classList.toggle('aktif', !s.taklit);
  $('gk-delik-btn').hidden = false;
  kapidaTaklitVar = s.taklit;

  kapiRitmiCal(kar, s.taklit, sesAcik);
  sonGerilim = Math.min(0.95, 0.35 + s.vakit * 0.06);
  gerilimAyarla(sonGerilim, sesAcik);

  const defter = $('gk-defter');
  for (const el of defter.querySelectorAll('.gk-tur')) el.classList.add('eski');
  while (defter.children.length > 1) defter.firstElementChild.remove();
  const tur = document.createElement('div');
  tur.className = 'gk-tur';
  const p = document.createElement('p');
  p.className = `tip-${kar}`;
  const girisHavuz = SONSUZ_GIRISLER[kar] || ['"Sürgüyü aç..."'];
  const giris = havuzdanSec(`giris_${kar}`, girisHavuz);
  tur.append(p);
  defter.append(tur);
  ritimliYaz(p, giris, kar, s.taklit);
  turuGoster(defter);

  diegeticHudCiz();
  emanetBarCiz(s.vakit, true);
  belgeAlaniCiz(s.vakit, true);
  caprazAlaniCiz(s.vakit, false);
  sonsuzSecimleriCiz();
  beklemeKur(s.vakit, vakitBelgesiAl(s.vakit));

  // Demir sürgü sonsuz mod kararı
  const kararVer = (al) => {
    beklemeDurdur();
    odakSifirla();
    foleyCal(al ? 'kapiAc' : 'kapiKapat', sesAcik, '../../../');
    if (al && s.taklit) {
      sonsuzBitir(`Yanlış kapıyı açtın — ${meta.ad} bir taklitçiydi.`);
      return;
    }
    if (!al && !s.taklit) {
      s.ardisikMasum += 1;
      if (s.ardisikMasum >= 2) {
        sonsuzBitir(`İki masum insanı art arda ayazda bıraktın. Vicdan ve soğuk hanı yuttu.`);
        return;
      }
    } else {
      s.ardisikMasum = 0;
    }
    s.vakit += 1;
    rekorKaydet(s.vakit - 1);
    sonsuzTurAc();
  };

  const alan = $('gk-surgu-alan');
  alan.replaceChildren();
  const kutu = document.createElement('div');
  kutu.className = 'gk-surgu-kutu';
  kutu.innerHTML = `
    <div class="gk-surgu-ust">
      <button type="button" class="gk-surgu-sol">← Kapıyı Kilitle</button>
      <span style="color:#9d907e;">Demir Sürgüyü Kaydır</span>
      <button type="button" class="gk-surgu-sag">İçeri Al →</button>
    </div>
    <div class="gk-surgu-ray" role="slider" tabindex="0" aria-label="Demir sürgü">
      <span class="gk-surgu-kol">⊞ SÜRGÜ</span>
    </div>`;
  alan.append(kutu);
  kutu.querySelector('.gk-surgu-sol').onclick = () => kararVer(false);
  kutu.querySelector('.gk-surgu-sag').onclick = () => kararVer(true);
  const ray = kutu.querySelector('.gk-surgu-ray');
  const kol = kutu.querySelector('.gk-surgu-kol');
  let tutuldu = false, basX = 0, oran = 0;
  const guncelle = (o) => {
    const eski = oran;
    oran = Math.max(-1, Math.min(1, o));
    kol.style.left = `${50 + oran * 32}%`;
    kol.textContent = oran < -0.55 ? '← KİLİTLE' : oran > 0.55 ? 'İÇERİ AL →' : '⊞ SÜRGÜ';
    kol.classList.toggle('esik-kilit', oran <= -0.65);
    kol.classList.toggle('esik-ac', oran >= 0.65);
    if (Math.abs(oran - eski) > 0.04) surguSesiCal(oran, sesAcik);
  };
  ray.addEventListener('pointerdown', (e) => { tutuldu = true; basX = e.clientX; kol.classList.add('surukleniyor'); ray.setPointerCapture(e.pointerId); });
  ray.addEventListener('pointermove', (e) => { if (tutuldu) guncelle((e.clientX - basX) / Math.max(120, ray.clientWidth * 0.42)); });
  const birak = () => { if (!tutuldu) return; tutuldu = false; kol.classList.remove('surukleniyor'); if (oran <= -0.68) kararVer(false); else if (oran >= 0.68) kararVer(true); else guncelle(0); };
  ray.addEventListener('pointerup', birak);
  ray.addEventListener('pointercancel', birak);
}

function sonsuzBitir(sebep) {
  const skor = Math.max(0, (sonsuzDurum?.vakit || 1) - 1);
  const rekor = rekorKaydet(skor);
  sonsuzDurum = null;
  kapidaTaklitVar = false;
  $('gk-delik-btn').hidden = true;
  $('gk-emanet-kap').hidden = true;
  $('gk-belge-alan').hidden = true;
  $('gk-surgu-alan').replaceChildren();
  pixiOrnek?.korkuDarbesi(1.2, 300);
  sinemaSars($('gk-sol'));
  haptik([40, 50, 40]);

  const defter = $('gk-defter');
  const tur = document.createElement('div');
  tur.className = 'gk-tur';
  tur.innerHTML = `<span class="gk-son-rozet">BİTMEYEN TİPİ · ${skor} VAKİT (REKOR: ${rekor})</span><p>${sebep}</p>`;
  defter.append(tur);
  defter.scrollTop = defter.scrollHeight;

  const secEl = $('gk-secimler');
  secEl.replaceChildren();
  const b1 = document.createElement('button');
  b1.type = 'button'; b1.className = 'gk-sec';
  b1.innerHTML = '<span>❄</span><span>Bitmeyen Tipi Tekrar Dene</span>';
  b1.onclick = sonsuzModBaslat;
  const b2 = document.createElement('button');
  b2.type = 'button'; b2.className = 'gk-sec';
  b2.innerHTML = '<span>↺</span><span>Hikâye Moduna Dön</span>';
  b2.onclick = () => baslat(false);
  secEl.append(b1, b2);
}

async function sonsuzModBaslat() {
  kandilOlayiOldu = false;
  emanetler.tuz = true; emanetler.ayna = true; emanetler.yag = true;
  cepNotlari.length = 0;
  sonsuzDurum = { vakit: 1, dikkat: 2, ardisikMasum: 0, sonKar: '', taklit: false, bakilan: new Set() };
  $('gk-defter').replaceChildren();
  $('gk-ocak-iz').hidden = true;
  sonsuzTurAc();
  await atmosferYenile('kar');
}

$('gk-emanet-ac').addEventListener('click', () => {
  const bar = $('gk-emanet-bar');
  bar.hidden = !bar.hidden;
  $('gk-emanet-ac').setAttribute('aria-expanded', bar.hidden ? 'false' : 'true');
  const kalan = Object.values(emanetler).filter(Boolean).length;
  $('gk-emanet-sayi').textContent = `${kalan} / 3 ${bar.hidden ? '▾' : '▴'}`;
});
$('gk-kibrit-btn').addEventListener('click', kibritCak);

const cepAcKapa = (ac) => {
  const p = $('gk-cep-panel');
  const durum = typeof ac === 'boolean' ? ac : p.hidden;
  p.hidden = !durum;
  $('gk-cep-btn').setAttribute('aria-expanded', durum ? 'true' : 'false');
  if (durum) cepDefterCiz();
};
$('gk-cep-btn').addEventListener('click', () => cepAcKapa());
$('gk-cep-kapat').addEventListener('click', () => cepAcKapa(false));

document.addEventListener('visibilitychange', () => {
  if (document.hidden && kapidaTaklitVar) {
    document.title = 'KAPIYI AÇ';
  } else if (!document.hidden && document.title !== ORIJINAL_BASLIK) {
    setTimeout(() => { document.title = ORIJINAL_BASLIK; }, 750);
  }
});

const delikBtn = $('gk-delik-btn');
const portreKap = $('gk-portre-kap');
$('gk-sol').addEventListener('contextmenu', (e) => e.preventDefault());
portreKap.addEventListener('pointermove', (e) => {
  const r = portreKap.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const x = Math.max(8, Math.min(92, ((e.clientX - r.left) / r.width) * 100));
  const y = Math.max(8, Math.min(92, ((e.clientY - r.top) / r.height) * 100));
  portreKap.style.setProperty('--lx', x.toFixed(1) + '%');
  portreKap.style.setProperty('--ly', y.toFixed(1) + '%');
}, { passive: true });
delikBtn.addEventListener('contextmenu', (e) => e.preventDefault());
delikBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (e.pointerType === 'touch') {
    delikAc(!delikBtn.classList.contains('aktif'));
  } else {
    delikAc(true);
  }
});
['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => delikBtn.addEventListener(ev, (e) => {
  if (e.pointerType !== 'touch') delikAc(false);
}));
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !$('gk-kibrit-katman').hidden) {
    e.preventDefault();
    kibritCak();
  } else if (e.code === 'Space' && !e.repeat && !delikBtn.hidden && document.activeElement?.tagName !== 'BUTTON') {
    e.preventDefault();
    delikAc(true);
  } else if (e.code === 'KeyD' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    cepAcKapa();
  } else if (e.key === 'Escape' && !$('gk-cep-panel').hidden) {
    cepAcKapa(false);
  }
});
document.addEventListener('keyup', (e) => { if (e.code === 'Space') delikAc(false); });

$('gk-defter').addEventListener('click', () => { if (aktifYazici) { aktifYazici(); aktifYazici = null; } });
$('gk-ses').addEventListener('click', () => {
  sesAcik = !sesAcik;
  $('gk-ses').setAttribute('aria-pressed', sesAcik ? 'true' : 'false');
  $('gk-ses').textContent = sesAcik ? 'Ses: Açık' : 'Ses: Kapalı';
  if (sesAcik) {
    ortamAyarla(true, sonAtmosfer);
    gerilimAyarla(sonGerilim, true);
  } else {
    ortamDurdur();
  }
});
$('gk-bastan').addEventListener('click', () => baslat(false));
document.addEventListener('keydown', (e) => {
  if (/^[1-6]$/.test(e.key)) $('gk-secimler').children[Number(e.key) - 1]?.click();
});
window.addEventListener('pagehide', () => { ortamDurdur(); pixiOrnek?.temizle(); });

baslat();
