// Kullanım: node tools/denetle-a11y.mjs  →  tüm HTML sayfalarında erişilebilirlik (WCAG AA) temel denetimi yapar.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const KOKLER = ['index.html', '404.html', 'araclar', 'bestiyer', 'kulliyat', 'kulupler', 'gizlilik', 'hakkinda', 'efsaneler', 'site-haritasi'];

function topla(yol, sonuc = []) {
  const st = statSync(yol);
  if (st.isFile() && yol.endsWith('.html')) sonuc.push(yol);
  else if (st.isDirectory()) {
    for (const ad of readdirSync(yol)) topla(join(yol, ad), sonuc);
  }
  return sonuc;
}

const hatalar = [];
let sayfa = 0;

for (const dosya of KOKLER.flatMap((k) => topla(k))) {
  if (dosya.endsWith('uygulama.html')) continue;
  sayfa++;
  const html = readFileSync(dosya, 'utf8');
  const temiz = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

  if (!/<html\b[^>]*\blang="tr"/i.test(temiz)) {
    hatalar.push(`${dosya}: <html lang="tr"> eksik`);
  }
  if (!/<main\b[^>]*\bid="top"/i.test(temiz)) {
    hatalar.push(`${dosya}: <main id="top"> eksik`);
  }

  // Başlık hiyerarşisi: h1 -> h2 -> h3 (atlama yok)
  const basliklar = [...temiz.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  let onceki = 0;
  for (const sev of basliklar) {
    if (onceki > 0 && sev > onceki + 1) {
      hatalar.push(`${dosya}: başlık seviyesi atlandı (h${onceki} → h${sev})`);
      break;
    }
    onceki = sev;
  }

  // Etkileşimli düğmelerde metin veya aria-label kontrolü
  for (const m of temiz.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    const attr = m[1];
    const ic = m[2].replace(/<[^>]+>/g, '').trim();
    if (!ic && !/\baria-label=/i.test(attr)) {
      hatalar.push(`${dosya}: erişilebilir etiketi olmayan <button>`);
    }
  }
}

if (hatalar.length) {
  console.error(`A11y denetimi başarısız (${hatalar.length} sorun):\n` + hatalar.join('\n'));
  process.exit(1);
}
console.log(`A11y denetimi geçti (${sayfa} sayfa, 0 sorun)`);
