// Soruşturma, İpucu Ağı & Suç Mahalli Üretici (Üç İpucu Kuralı)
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
  ['Kâtip Selim', 'Borç defterinde açık var; o gece binada son görülen kişi.', 'Mürekkep lekesi ve sahte imza.'],
  ['Muhafız Defne', 'Nöbet değişimini 15 dakika erken yaptı; ailesi tehdit altında.', 'Çizmesinde nadir bir çamur izi var.'],
  ['Tüccar Orhan', 'Kurbanla iki gün önce yüksek sesle tartıştı.', 'Yanında anahtar kopyası kalıbı taşıyor.'],
  ['Simyacı Mira', 'Kullanılan madde yalnızca onun dükkânında satılıyor.', 'Defterinden iki sayfa yırtılmış.'],
  ['Kervancı Kadir', 'Sabah ilk gemiyle şehirden ayrılmaya hazırlanıyor.', 'Cebinde şifreli bir buluşma notu var.'],
];

const IPUCLARI = [
  'Fiziksel İz: Kapı eşiğinde yalnızca doğu rıhtımında bulunan kırmızı kil parçası kalmış (Araştırma ZD 12).',
  'Tanık İfadesi: Karşı handaki çırak gece yarısı pelerinli birinin arka geçitten çıktığını görmüş (İkna ZD 13).',
  'Belge / Kayıt: Yarı yanmış bir makbuzda saat 01:00 için kiralanmış bir sandala ait mühür okunuyor (Tarih/Araştırma ZD 13).',
  'Tıbbi / Büyü İzi: Olay yerinde hafif acı badem kokusu ve silinmiş bir tebeşir çemberi var (Tıp/Arcana ZD 14).',
  'Çelişkili İfade: Şüphelilerden biri o saatte yağmur yağdığını söylüyor ama hava o gece açıktı (İç Görü ZD 12).',
];

const YANILTICI = [
  'Olay yerinde bulunan gümüş düğme aslında geçen hafta başka bir konuk tarafından düşürülmüş.',
  'Şüphelilerden biri masum ama kendi küçük kaçakçılığını saklamak için yalan söylüyor.',
  'Kapıdaki kırık kilit suçu saklamak için sonradan içeriden bozulmuş.',
];

export function gizemUret({ tur = 'cinayet', rng = Math.random } = {}) {
  const seciliSupheliler = [...SUPHELILER].sort(() => rng() - 0.5).slice(0, 3);
  const failIdx = Math.floor(rng() * seciliSupheliler.length);
  const ipuclari = [...IPUCLARI].sort(() => rng() - 0.5).slice(0, 3);
  return {
    turAd: GIZEM_TUR[tur] || GIZEM_TUR.cinayet,
    vaka: sec(OLAYLAR[tur] || OLAYLAR.cinayet, rng),
    supheliler: seciliSupheliler.map(([ad, gerekce, iz], i) => ({ ad, gerekce, iz, fail: i === failIdx })),
    ipuclari,
    yaniltici: sec(YANILTICI, rng),
  };
}

export function gizemHtml(g) {
  return `<article class="ui ui-panel statblock">
  <p class="statblock__name">Soruşturma Dosyası</p>
  <p class="statblock__type">${esc(g.turAd)} · Üç İpucu Kuralı</p>
  <p><b>Olay.</b> ${esc(g.vaka)}</p>
  <h3>3 Şüpheli</h3>
  ${g.supheliler.map((s) => `<p><b>${esc(s.ad)}${s.fail ? ' (Gerçek Fail — GM Notu)' : ''}.</b> ${esc(s.gerekce)} <i>İz:</i> ${esc(s.iz)}</p>`).join('')}
  <h3>3 Bağımsız İpucu</h3>
  <ul style="margin:6px 0 10px;padding-left:1.2rem;">${g.ipuclari.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  <p><b>Yanıltıcı İz (Red Herring).</b> ${esc(g.yaniltici)}</p>
</article>`;
}

export function gizemMetin(g) {
  return [
    `# Soruşturma Dosyası (${g.turAd})`,
    `Olay: ${g.vaka}`,
    '',
    'Şüpheliler:',
    ...g.supheliler.map((s) => `- ${s.ad}${s.fail ? ' (FAİL)' : ''}: ${s.gerekce} | İz: ${s.iz}`),
    '',
    '3 Bağımsız İpucu:',
    ...g.ipuclari.map((x) => `- ${x}`),
    '',
    `Yanıltıcı İz: ${g.yaniltici}`,
  ].join('\n');
}
