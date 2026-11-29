import { HAZIR_KARAKTERLER, esc } from '../../assets/tools/baslangic.js';

const $ = (id) => document.getElementById(id);

function sablon(tur) {
  if (tur === 'xkart') {
    return `<article class="rapor" id="baski-alani" style="text-align:center;">
<p style="font-size:6rem; font-weight:700; line-height:1; margin:24px 0 12px; letter-spacing:-0.04em;">X</p>
<h1>X-KARTI</h1>
<p><b>Herhangi bir sahne seni rahatsız ederse bu karta dokun.</b></p>
<p>Açıklama yapmak zorunda değilsin. Oyun durur, sahne hemen kesilir veya değiştirilir ve kimseye soru sorulmaz.</p>
<p><small>X-Kartı: John Stavropoulos (CC BY-SA 3.0) · RPG Community</small></p>
</article>`;
  }
  if (tur === 'hizli') {
    return `<article class="rapor" id="baski-alani">
<h1>D&amp;D 5e SRD — Yeni Oyuncu Masa Kartı</h1>
<h2>1. Temel Zar (d20 Testi)</h2>
<p><b>1d20 + Yetenek Düzenleyicisi + Uzmanlık Bonusu</b> (uzmansan). Sonuç Zorluk Derecesine (ZD) eşit veya yüksekse başarılısın.</p>
<h2>2. Avantaj ve Dezavantaj</h2>
<p><b>Avantaj:</b> İki d20 at, büyüğünü al. <b>Dezavantaj:</b> İki d20 at, küçüğünü al. İkisi aynı anda varsa birbirini götürür.</p>
<h2>3. Savaş Turun (6 Saniye)</h2>
<ul>
  <li><b>Hareket:</b> Hızın kadar hareket et (saldırı öncesi ve sonrasına bölebilirsin).</li>
  <li><b>Eylem (1 kez):</b> Saldırı, Büyü Yap, Depar (2× hareket), Kaçınma (sana saldırılar dezavantajlı), Geri Çekil (fırsat saldırısı yemezsin), Yardım (müttefike avantaj), Saklan.</li>
  <li><b>Ek Eylem:</b> Yalnızca özel bir özelliğin veya büyün söylüyorsa.</li>
  <li><b>Tepki (tur dışında 1 kez):</b> Fırsat saldırısı veya Kalkan gibi tepki büyüleri.</li>
</ul>
<h2>4. Dinlenme</h2>
<p><b>Kısa Dinlenme (1 saat):</b> Can zarı harcayarak iyileşirsin. <b>Uzun Dinlenme (8 saat):</b> Can puanları ve çoğu kaynak yenilenir.</p>
<p><small>Wizards of the Coast LLC — SRD 5.1 (CC BY 4.0) · RPG Community</small></p>
</article>`;
  }
  if (tur === 'karakter') {
    return `<article class="rapor" id="baski-alani">
<h1>Hazır 1. Seviye SRD Karakterler (Kes &amp; Dağıt)</h1>
${HAZIR_KARAKTERLER.map((k) => `<div style="border-top:1px solid #b9b5aa; padding-top:12px; margin-top:12px;">
<h2>${esc(k.ad)} — ${esc(k.alt)}</h2>
<p><b>ZS:</b> ${esc(k.zs)} · <b>CP:</b> ${esc(k.cp)} · <b>Hız:</b> ${esc(k.hiz)} · <b>Uzmanlık:</b> +2</p>
<p><b>Kurtarma:</b> ${esc(k.kurtarma)} · <b>Saldırı:</b> ${esc(k.saldiri)}</p>
<p><b>Özellikler:</b> ${esc(k.ozellik)}</p>
</div>`).join('')}
</article>`;
  }
  return `<article class="rapor" id="baski-alani" style="text-align:center; padding-block:48px;">
<p style="font-size:1.1rem; margin-bottom:8px;"><b>${esc($('yz-kulup').value)}</b></p>
<h1 style="font-size:3rem; margin:12px 0;">${esc($('yz-masa').value)}</h1>
<p style="font-size:1.3rem;"><b>${esc($('yz-sistem').value)}</b></p>
<p style="margin-top:24px;">${esc($('yz-not').value)}</p>
</article>`;
}

function ciz() {
  const tur = $('yz-tur').value;
  $('yz-tabela-alan').hidden = tur !== 'tabela';
  $('yz-onizleme').innerHTML = sablon(tur);
}

$('yazdir-form').addEventListener('input', ciz);
$('yazdir-form').addEventListener('change', ciz);
$('yazdir-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('yz-bas').addEventListener('click', () => window.print());
ciz();
