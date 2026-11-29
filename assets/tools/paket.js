// Tek Tıkla Hazır Tema Başlangıç Paketi Üretici (Kasaba + Dükkân + Yolculuk + Tasvir + 3 Bestiyer Varlığı).
import { kasabaUret } from './kasaba.js';
import { dukkanUret } from './dukkan.js';
import { yolculukUret } from './yolculuk.js';
import { tasvirUret } from './tasvir.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const TEMA_PAKETLERI = [
  { id: 'anadolu', ad: 'Anadolu Bozkırı', mitolojiler: ['Türk ve Anadolu'], arazi: 'Bozkır ve Yayla', mevsim: 'Sonbahar', mekan: 'Bozkır ve Yayla', olcek: 'Kasaba (500–2.000 kişi)' },
  { id: 'kuzey', ad: 'Kuzey Fırtınası (İskandinav)', mitolojiler: ['İskandinav'], arazi: 'Dağ Geçidi', mevsim: 'Kış', mekan: 'Han ve Kervansaray', olcek: 'Sınır Kalesi (300–900 kişi)' },
  { id: 'japon', ad: 'Sisli Japon Köyü (Yokai)', mitolojiler: ['Japon (Yokai)'], arazi: 'Orman ve Vadi', mevsim: 'Sonbahar', mekan: 'Orman ve Vadi', olcek: 'Köy (80–250 kişi)' },
  { id: 'kelt', ad: 'Kelt Kıyısı ve Sis', mitolojiler: ['Kelt'], arazi: 'Kıyı ve Deniz', mevsim: 'İlkbahar', mekan: 'Liman ve Kıyı', olcek: 'Liman Kenti (3.000–8.000 kişi)' },
  { id: 'col', ad: 'Antik Çöl (Mısır & Mezopotamya)', mitolojiler: ['Mısır', 'Mezopotamya'], arazi: 'Bozkır ve Yayla', mevsim: 'Yaz', mekan: 'Antik Harabe', olcek: 'Kasaba (500–2.000 kişi)' },
];

export function paketUret({ temaId = 'anadolu', bestiyer = [], rng = Math.random } = {}) {
  const tema = TEMA_PAKETLERI.find((t) => t.id === temaId) || TEMA_PAKETLERI[0];
  const havuz = bestiyer.filter((v) => tema.mitolojiler.includes(v.mitoloji));
  const kopya = [...(havuz.length ? havuz : bestiyer)];
  const varliklar = [];
  for (let i = 0; i < Math.min(3, kopya.length); i++) {
    varliklar.push(kopya.splice(Math.floor(rng() * kopya.length), 1)[0]);
  }
  return {
    tema,
    kasaba: kasabaUret({ olcek: tema.olcek, rng }),
    dukkan: dukkanUret({ tur: 'Han ve Kervansaray', rng }),
    yolculuk: yolculukUret({ arazi: tema.arazi, mevsim: tema.mevsim, rng }),
    tasvir: tasvirUret({ mekan: tema.mekan, rng }),
    varliklar,
  };
}

export function paketMarkdown(p) {
  return [
    `# Hazır Tema Paketi: ${p.tema.ad}`,
    '',
    `## 1. Yerleşim: ${p.kasaba.ad} (${p.kasaba.olcek})`,
    `Yönetim: ${p.kasaba.yonetim} | Ekonomi: ${p.kasaba.ekonomi}`,
    `Yerel gerilim: ${p.kasaba.gerilim}`,
    `Kancalar:\n- ${p.kasaba.kancalar.join('\n- ')}`,
    '',
    `## 2. Konaklama / Han: ${p.dukkan.ad}`,
    `İşletmeci: ${p.dukkan.tuccar.ad} (İkna ZD ${p.dukkan.tuccar.zd}) — ${p.dukkan.tuccar.kisilik}`,
    `GM Sırrı: ${p.dukkan.tuccar.sir}`,
    '',
    `## 3. Açılış Sahnesi Tasviri (${p.tasvir.mekan})`,
    p.tasvir.paragraf,
    `Atmosfer: ${p.tasvir.atmosfer}`,
    '',
    `## 4. Yolculuk Olayı: ${p.yolculuk.baslik} (${p.yolculuk.mevsim})`,
    p.yolculuk.sahne,
    `Seçenek: ${p.yolculuk.secenek}`,
    '',
    '## 5. Bölgeye Özgü 3 Bestiyer Varlığı',
    ...p.varliklar.map((v) => `- **${v.ad}** (${v.mitoloji}, Zorluk ${v.cr}): ${v.ozet}`),
  ].join('\n');
}

export function paketHtml(p) {
  return `<article class="rapor">
<h1>Hazır Tema Paketi: ${esc(p.tema.ad)}</h1>
<h2>1. Merkez Yerleşim: ${esc(p.kasaba.ad)}</h2>
<p><b>Ölçek:</b> ${esc(p.kasaba.olcek)} · <b>Yönetim:</b> ${esc(p.kasaba.yonetim)} · <b>Ekonomi:</b> ${esc(p.kasaba.ekonomi)}</p>
<p><b>Yerel gerilim:</b> ${esc(p.kasaba.gerilim)}</p>
<ul>${p.kasaba.kancalar.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>
<h2>2. Han ve İşletmeci: ${esc(p.dukkan.ad)}</h2>
<p><b>${esc(p.dukkan.tuccar.ad)}</b> (Pazarlık ZD ${p.dukkan.tuccar.zd}): ${esc(p.dukkan.tuccar.kisilik)} <b>Sır:</b> ${esc(p.dukkan.tuccar.sir)}</p>
<h2>3. Masada Okunacak Sahne Tasviri</h2>
<p>${esc(p.tasvir.paragraf)}</p>
<p><small><b>Atmosfer:</b> ${esc(p.tasvir.atmosfer)}</small></p>
<h2>4. Yolculuk Olayı: ${esc(p.yolculuk.baslik)}</h2>
<p>${esc(p.yolculuk.sahne)} <b>Seçenek:</b> ${esc(p.yolculuk.secenek)}</p>
<h2>5. Bu Temaya Özgü 3 Bestiyer Varlığı</h2>
<ul>${p.varliklar.map((v) => `<li><a class="link" href="../../bestiyer/${esc(v.slug)}/"><b>${esc(v.ad)}</b></a> (${esc(v.mitoloji)}, Zorluk ${esc(v.cr)}): ${esc(v.ozet)}</li>`).join('')}</ul>
</article>`;
}
