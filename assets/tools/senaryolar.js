// Hazır Türkçe senaryo kütüphanesi: yalnızca açık lisanslı, insan yazımı maceraların çevirisi.
import { esc } from './baslangic.js';
import { CAS1 } from './senaryo-cas1.js';
import { CAS2 } from './senaryo-cas2.js';
import { CAS3 } from './senaryo-cas3.js';
import { CAS4 } from './senaryo-cas4.js';
export { INTERAKTIF_SENARYOLAR } from './senaryolar-interaktif.js';

export const SENARYO_SISTEMLER = ['Tümü', 'Cairn'];

export const ACIK_KAYNAK_SENARYOLAR = [
  {
    ad: "M1: Kal-Tazur'un Hazinesinin Peşinde (Türkçe)",
    sistem: 'Dehlizler & Devler (B/X OSR)',
    lisans: 'Ücretsiz / Türkçe',
    yazar: 'Savaş Masası',
    ozet: 'Dehlizler & Devler için hazırlanmış, iki katlı ve 34 odalı Türkçe başlangıç zindanı. Özellikle ilk kez Hakemlik yapacaklar için sadeleştirilmiş ve yeni gruplarla test edilmiştir.',
    url: 'https://savasmasasi.itch.io/m1-kal-tazur',
  },
  {
    ad: 'Cairn Resmi Macera ve Zindan Arşivi',
    sistem: 'Cairn (OSR)',
    lisans: 'CC BY-SA 4.0',
    yazar: 'Yochai Gal & Cairn Topluluğu',
    ozet: 'Onlarca topluluk yapımı kısa zindan, macera dönüştürmeleri ve açık kaynak OSR senaryosu. Tamamen ücretsiz ve uyarlanabilir.',
    url: 'https://cairnrpg.com/adventures/',
  },
  {
    ad: 'One-Page Dungeon Contest Arşivi',
    sistem: 'Sistemden Bağımsız',
    lisans: 'CC BY-SA 3.0 / 4.0',
    yazar: 'Yıllık Topluluk Yarışması',
    ozet: 'Her yıl düzenlenen yarışmadan yüzlerce tek sayfalık, haritalı ve insan eliyle tasarlanmış mikro zindan. Her sisteme kolayca uyarlanır.',
    url: 'https://www.dungeoncontest.com/',
  },
  {
    ad: 'Basic Fantasy RPG Macera Modülleri',
    sistem: 'Basic Fantasy (OSR / B/X)',
    lisans: 'OGL 1.0a veya CC BY-SA (modüle göre değişir)',
    yazar: 'Chris Gonnerman & Topluluk',
    ozet: 'The Chaotic Caves ve Morgansfort dahil seviyelere göre sıralanmış onlarca klasik zindan ve vahşi doğa modülü; ücretsiz PDF ve açık kaynak dosyalar.',
    url: 'https://www.basicfantasy.org/downloads.html',
  },
  {
    ad: 'Mausritter: Stumpsville & Honey in the Rafters',
    sistem: 'Mausritter',
    lisans: 'CC BY 4.0 / Ücretsiz',
    yazar: 'Isaac Williams (Losing Games)',
    ozet: 'Ödüllü ücretsiz temel kurallar içindeki Stumpsville başlangıç yerleşimi ve 2 sayfalık broşür zindan Honey in the Rafters.',
    url: 'https://mausritter.com/',
  },
  {
    ad: 'Ironsworn Ücretsiz Kural ve Başlangıç Paketi',
    sistem: 'Ironsworn (Solo / Co-op)',
    lisans: 'CC BY 4.0',
    yazar: 'Shawn Tomkin',
    ozet: 'Tek başına veya GM olmadan oynanabilen 270+ sayfalık ödüllü temel kitap, varlık kartları ve başlangıç araçları tamamen ücretsiz.',
    url: 'https://www.ironswornrpg.com/downloads',
  },
  {
    ad: 'Fate SRD ve Açık Kaynak Şablonlar',
    sistem: 'Fate Core / Condensed',
    lisans: 'CC BY 3.0',
    yazar: 'Evil Hat Productions & Topluluk',
    ozet: 'Fate Condensed, Fate Core ve Fate System Toolkit açık kuralları ile ücretsiz karakter, fraksiyon ve senaryo şablonları.',
    url: 'https://fate-srd.com/downloads',
  },
];

const katla = (s) => String(s ?? '')
  .replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => ({ ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' }[c]))
  .toLowerCase()
  .trim();

export const SENARYOLAR = [CAS1, CAS2, CAS3, CAS4];

// Bölüm içeriğini düz metne çevirir (arama ve Markdown için)
const duzYazi = (s) => String(s).replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*|(?<![\wÇĞİÖŞÜçğıöşü])_|_(?![\wÇĞİÖŞÜçğıöşü])/g, '');
const ogeler = (l) => l.flatMap((o) => (typeof o === 'string' ? [o] : [o.m, ...(o.alt || [])]));
function parcalar(b) {
  return (b.icerik || []).flatMap((p) => (typeof p === 'string' ? [p] : Array.isArray(p) ? ogeler(p) : p.tablo ? [...p.tablo.baslik, ...p.tablo.satirlar.flat()] : []));
}

export function senaryoSuz(liste = SENARYOLAR, { sistem = 'Tümü', ara = '' } = {}) {
  const q = katla(ara);
  return liste.filter((s) => {
    if (sistem && sistem !== 'Tümü' && s.sistem !== sistem) return false;
    if (!q) return true;
    const metin = katla([
      s.ad, s.orijinalAd, s.sistem, s.seviye, s.tur, s.ozet, s.ipucu,
      ...s.sahneler.map((x) => `${x.ad} ${x.yer} ${x.metin}`),
      ...(s.bolumler || []).flatMap((b) => [b.baslik, ...parcalar(b).map(duzYazi)]),
    ].filter(Boolean).join(' '));
    return metin.includes(q);
  });
}

const kunye = (s) => (s.yazar ? `Yazar: ${s.yazar}. Lisans: ${s.lisans}.` : `Lisans: ${s.lisans}.`);

export function senaryoMarkdown(s) {
  const md = [
    `# ${s.ad}`,
    '',
    `- **Sistem:** ${s.sistem}`,
    `- **Seviye / Ölçek:** ${s.seviye}`,
    `- **Oyuncu:** ${s.oyuncu}`,
    `- **Süre:** ${s.sure}`,
    `- **Tür:** ${s.tur}`,
    `- **Lisans:** ${s.lisans}`,
    ...(s.yazar ? [`- **Yazar:** ${s.yazar}`] : []),
    ...(s.kaynakUrl ? [`- **Kaynak:** ${s.kaynakUrl}`] : []),
    `- **Durum:** ${s.oynanma > 0 ? s.oynanma + ' kez oynandı' : 'henüz oynanıp denenmedi, zorluk ve süre tahminidir'}`,
    '',
  ];
  if (s.bolumler) {
    md.push(s.ozet, '');
    for (const b of s.bolumler) {
      md.push(`## ${b.baslik}`, '');
      for (const p of b.icerik || []) {
        if (typeof p === 'string') md.push(duzYazi(p), '');
        else if (Array.isArray(p)) {
          for (const o of p) {
            if (typeof o === 'string') md.push(`- ${duzYazi(o)}`);
            else md.push(`- ${duzYazi(o.m)}`, ...(o.alt || []).map((a) => `  - ${duzYazi(a)}`));
          }
          md.push('');
        } else if (p.tablo) {
          md.push(`| ${p.tablo.baslik.join(' | ')} |`, `|${p.tablo.baslik.map(() => ' --- ').join('|')}|`,
            ...p.tablo.satirlar.map((r) => `| ${r.map(duzYazi).join(' | ')} |`), '');
        }
      }
    }
  } else {
    md.push('## Sahneler', '', ...s.sahneler.flatMap((x) => [`### ${x.ad} — ${x.yer}`, '', x.metin, '']));
  }
  md.push('## GM Notu', '', s.ipucu);
  if (s.ceviri) md.push('', '## Çeviri notu', '', `Bu metin RPG Community tarafından yapay zekâ desteğiyle Türkçeye çevrilmiştir; hata olabilir. ${kunye(s)} Aynı lisansla paylaşılır.`);
  return md.join('\n');
}

// Satır içi biçim: **kalın**, _eğik_, [metin](bağlantı). Önce kaçışlanır; yalnızca http(s) ve sayfa içi # bağlantıları geçer.
function satir(t) {
  return esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^\wÇĞİÖŞÜçğıöşü])_(.+?)_(?![\wÇĞİÖŞÜçğıöşü])/g, '$1<i>$2</i>')
    .replace(/\[([^\]]+)\]\(((?:https:\/\/|#)[^)\s]+)\)/g, (_, m, u) => `<a class="link" href="${u}"${u[0] === '#' ? '' : ' rel="noopener" target="_blank"'}>${m}</a>`);
}

function bolumHtml(b) {
  const parca = (b.icerik || []).map((p) => {
    if (typeof p === 'string') return `<p>${satir(p)}</p>`;
    if (Array.isArray(p)) return `<ul>${p.map((o) => (typeof o === 'string'
      ? `<li>${satir(o)}</li>`
      : `<li>${satir(o.m)}${o.alt?.length ? `<ul>${o.alt.map((a) => `<li>${satir(a)}</li>`).join('')}</ul>` : ''}</li>`)).join('')}</ul>`;
    if (p.tablo) return `<table><thead><tr>${p.tablo.baslik.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${p.tablo.satirlar.map((r) => `<tr>${r.map((c) => `<td>${satir(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    return '';
  }).join('');
  return `<h3${b.id ? ` id="${esc(b.id)}"` : ''}>${esc(b.baslik)}</h3>${parca}`;
}

export function senaryoHtml(s, yol = '../') {
  const rel = (u) => (u.startsWith('../') && yol !== '../' ? yol + u.slice(3) : u);
  const baglar = (s.araclar || [])
    .map(([ad, url]) => `<a class="link" href="${esc(rel(url))}">${esc(ad)}</a>`)
    .join(' · ');
  const metaParcalar = [s.seviye, s.oyuncu, s.sure, s.tur].filter((v) => v && !/kaynakta belirtilmemiş/i.test(v));
  const kaynak = s.kaynakUrl ? `<p class="t-small muted">${s.yazar ? `Yazar: ${esc(s.yazar)}. ` : ''}<a class="link" href="${esc(s.kaynakUrl)}" rel="noopener" target="_blank">Özgün metin</a>${s.orijinalAd ? ` (${esc(s.orijinalAd)})` : ''}.${s.ceviri ? ' Türkçe çeviri RPG Community tarafından yapay zekâ desteğiyle hazırlandı, hata olabilir; aynı lisansla paylaşılır.' : ''}</p>` : '';
  return `<article class="rapor" id="senaryo-rapor">
<h2>${esc(s.ad)}</h2>
<p class="t-small"><b>${esc(s.sistem)}</b>${metaParcalar.length ? ' · ' + metaParcalar.map(esc).join(' · ') : ''}</p>
<p class="t-small muted">Lisans: ${esc(s.lisans)}</p>
${kaynak}
${s.oynanma > 0 ? `<p class="t-small"><b>Durum:</b> ${esc(s.oynanma)} kez oynandı.</p>` : `<p class="efsane__saygi"><b>Durum:</b> Bu senaryo henüz bir masada oynanıp denenmedi, zorluk ve süre tahminidir. Oynatırsan <a class="link" href="${esc(yol)}masa-gunlugu/">masa günlüğü</a> yazarak ne işe yaradığını bize bildir.</p>`}
<p>${esc(s.ozet)}</p>
${s.bolumler ? s.bolumler.map(bolumHtml).join('') : s.sahneler.map((x) => `<h3>${esc(x.ad)} <span class="muted">(${esc(x.yer)})</span></h3><p>${esc(x.metin)}</p>`).join('')}
<h3>GM Notu</h3>
<p>${esc(s.ipucu)}</p>
${baglar ? `<p class="t-small"><b>İlgili site araçları:</b> ${baglar}</p>` : ''}
</article>`;
}
