// Soruşturma, İpucu Ağı & Suç Mahalli Üretici — Üç İpucu Kuralı + Fail-İpucu Çizgesi.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sec = (a, rng) => a[Math.floor(rng() * a.length)];

export const GIZEM_TUR = {
  cinayet: 'Kilitli Oda / Cinayet',
  hirsizlik: 'Kayıp Emanet / Soygun',
  kayip: 'Kayıp Kişi / Sırra Kadem',
  komplo: 'Şehir İçi Komplo / Sabotaj',
};

const OLAYLAR = {
  cinayet: ['Tüccar loncasının başkanı kilitli çalışma odasında ölü bulundu.', 'Eski kütüphaneci gece vardiyasında nadir bir elyazmasının başında zehirlendi.', 'Sınır garnizonunun komutanı şölen gecesi kule balkonunda bıçaklandı.'],
  hirsizlik: ['Şehir mührü, nöbetçiler kapıdayken kasadan sessizce çalındı.', 'Kervansaraydaki mühürlü sandık sabah boş bulundu; kilit hiç zorlanmamış.', 'Tapınağın gümüş kandili ayin öncesi kayboldu.'],
  kayip: ['Ünlü haritacı son keşif defterini masada açık bırakıp ortadan kayboldu.', 'Valinin genç danışmanı gece yarısı limana indikten sonra bir daha görülmedi.', 'Demirci ustasının çırağı atölyeyi kilitlemeden kayıplara karıştı.'],
  komplo: ['Şehir su sarnıcına uyku otu karıştırılmaya çalışıldı.', 'İki rakip beyliğin barış belgesindeki mühür sahtesiyle değiştirildi.', 'Limandaki üç tahıl gemisinin halatları aynı gece kesildi.'],
};

const SUPHELILER = [
  ['Kâtip Selim', 'Borç defterinde açık var; o gece binada son görülen kişi.', 'Mürekkep lekesi ve sahte imza.', '23:30 sonrası evde olduğunu söylüyor (tek tanık yok).'],
  ['Muhafız Defne', 'Nöbet değişimini 15 dakika erken yaptı; ailesi tehdit altında.', 'Çizmesinde nadir bir çamur izi var.', 'Kule devriyesinde olduğunu iddia ediyor.'],
  ['Tüccar Orhan', 'Kurbanla iki gün önce yüksek sesle tartıştı.', 'Yanında anahtar kopyası kalıbı taşıyor.', 'Handa zar oynadığını söylüyor (iki kişi doğruluyor ama 20 dk kayıp).'],
  ['Simyacı Mira', 'Kullanılan madde yalnızca onun dükkânında satılıyor.', 'Defterinden iki sayfa yırtılmış.', 'Atölyede gece nöbeti tuttuğunu belirtiyor.'],
  ['Kervancı Kadir', 'Sabah ilk gemiyle şehirden ayrılmaya hazırlanıyor.', 'Cebinde şifreli bir buluşma notu var.', 'Liman iskelesinde yük saydığını söylüyor.'],
];

const YANILTICI = [
  'Olay yerinde bulunan gümüş düğme aslında geçen hafta başka bir konuk tarafından düşürülmüş.',
  'Şüphelilerden biri masum ama kendi küçük kaçakçılığını saklamak için yalan söylüyor.',
  'Kapıdaki kırık kilit suçu saklamak için sonradan içeriden bozulmuş.',
];

export function gizemUret({ tur = 'cinayet', rng = Math.random } = {}) {
  const seciliSupheliler = [...SUPHELILER].sort(() => rng() - 0.5).slice(0, 3);
  const failIdx = Math.floor(rng() * seciliSupheliler.length);
  const supheliler = seciliSupheliler.map(([ad, gerekce, iz, mazeret], i) => ({
    ad, gerekce, iz, mazeret, fail: i === failIdx,
  }));
  const fail = supheliler[failIdx];
  // 3 bağımsız ipucu doğrudan failin izine ve mazeret çelişkisine bağlanır
  const ipuclari = [
    `Fiziksel İz (Araştırma ZD 12): Olay yerinde "${fail.iz.toLowerCase()}" ile birebir örtüşen taze bir kalıntı bulunur.`,
    `Tanık / Sosyal İpucu (İkna veya İç Görü ZD 13): ${fail.ad} için verilen mazerette ("${fail.mazeret}") 20 dakikalık açıklanamayan bir boşluk saptanır.`,
    `Belge / Kayıt (Tarih veya Araştırma ZD 13): Yarı yanmış bir makbuzda saat 01:00 için arka kapıdan geçiş kaydı ve failin baş harfleri okunur.`,
  ];
  return {
    turAd: GIZEM_TUR[tur] || GIZEM_TUR.cinayet,
    vaka: sec(OLAYLAR[tur] || OLAYLAR.cinayet, rng),
    supheliler,
    ipuclari,
    yaniltici: sec(YANILTICI, rng),
    gerilimSaati: '4 Dilim (Her başarısız sahne veya uzun dinlenme 1 dilim ilerletir; 4/4 olunca fail izini kaybettirir).',
  };
}

export function gizemHtml(g) {
  const svg = `<svg viewBox="0 0 420 96" role="img" aria-label="Üç ipucu ve şüpheli ilişki ağı" style="width:100%;height:auto;display:block;margin:8px 0 12px;">
    <line x1="80" y1="24" x2="210" y2="72" stroke="#e4002b" stroke-width="1.6"/>
    <line x1="210" y1="24" x2="210" y2="72" stroke="#e4002b" stroke-width="1.6"/>
    <line x1="340" y1="24" x2="210" y2="72" stroke="#e4002b" stroke-width="1.6"/>
    ${[['Fiziksel (ZD 12)', 80], ['Tanık (ZD 13)', 210], ['Belge (ZD 13)', 340]].map(([t, x]) => `
      <rect x="${x - 58}" y="8" width="116" height="28" rx="7" fill="rgba(148,163,184,.14)" stroke="rgba(148,163,184,.55)"/>
      <text x="${x}" y="25" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">${t}</text>`).join('')}
    <rect x="128" y="60" width="164" height="30" rx="8" fill="rgba(228,0,43,.16)" stroke="#e4002b" stroke-width="1.6"/>
    <text x="210" y="79" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">GERÇEK ÇÖZÜM / FAİL</text>
  </svg>`;
  return `<article class="ui ui-panel statblock">
  <p class="statblock__name">Soruşturma Dosyası</p>
  <p class="statblock__type">${esc(g.turAd)} · Üç İpucu Kuralı</p>
  ${svg}
  <p><b>Olay.</b> ${esc(g.vaka)}</p>
  ${g.gerilimSaati ? `<p class="t-small muted"><b>Gerilim Saati:</b> ${esc(g.gerilimSaati)}</p>` : ''}
  <h3>3 Şüpheli</h3>
  ${g.supheliler.map((s) => `<p><b>${esc(s.ad)}${s.fail ? ' (Gerçek Fail — GM Notu)' : ''}.</b> ${esc(s.gerekce)} <i>İz:</i> ${esc(s.iz)}${s.mazeret ? ` <i>Mazeret:</i> ${esc(s.mazeret)}` : ''}</p>`).join('')}
  <h3>3 Bağımsız İpucu</h3>
  <ul style="margin:6px 0 10px;padding-left:1.2rem;">${g.ipuclari.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  <p><b>Yanıltıcı İz (Red Herring).</b> ${esc(g.yaniltici)}</p>
</article>`;
}

export function gizemMetin(g) {
  return [
    `# Soruşturma Dosyası (${g.turAd})`,
    `Olay: ${g.vaka}`,
    ...(g.gerilimSaati ? [`Gerilim Saati: ${g.gerilimSaati}`] : []),
    '',
    'Şüpheliler:',
    ...g.supheliler.map((s) => `- ${s.ad}${s.fail ? ' (FAİL)' : ''}: ${s.gerekce} | İz: ${s.iz}${s.mazeret ? ` | Mazeret: ${s.mazeret}` : ''}`),
    '',
    '3 Bağımsız İpucu:',
    ...g.ipuclari.map((x) => `- ${x}`),
    '',
    `Yanıltıcı İz: ${g.yaniltici}`,
  ].join('\n');
}
