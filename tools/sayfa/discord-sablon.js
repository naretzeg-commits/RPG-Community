const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const SABLON = {
  masaustu: {
    kanallar: ['#duyurular-ve-kurallar', '#hos-geldin-ve-roller', '#genel-sohbet', '#masa-ilanlari', '#karakter-kagitlari', '#oturum-ozetleri', '#gm-notlari (özel)', 'Sesli: Masa 1 · Masa 2 · Mola Odası'],
    roller: ['Yönetici', 'Oyun Yöneticisi (GM)', 'Oyuncu', 'Yeni Başlayan', 'One-Shot Bildirimi'],
    kurallar: ['1. Saygı ve güvenlik: Tüm masalarda X-Kartı ve Açık Kapı kuralı geçerlidir.', '2. Oyun içi (IC) çatışma oyun dışına (OOC) taşınmaz.', '3. Katılamayacağın oturumu en az 24 saat önceden GM\'e bildir.', '4. Korsan dosya paylaşımı ve reklam yasaktır.'],
  },
  yazili: {
    kanallar: ['#evren-ve-kurallar', '#duyurular-ve-zaman-cizelgesi', '#harita-ve-bolgeler', '#ulke-ve-karakter-kartlari', '#tur-hamleleri (IC)', '#diplomasi-ve-antlasmalar (IC)', '#gm-sonuclari', '#ooc-sohbet'],
    roller: ['Baş GM', 'Yardımcı GM', 'Hükümdar / Oyuncu', 'İzleyici', 'Tur Hatırlatma'],
    kurallar: ['1. Godmodding (başkasının karakteri/ülkesi adına sonuç yazma) ve metagaming yasaktır.', '2. Tur hamleleri belirlenen süre içinde (ör. 48 saat) #tur-hamleleri kanalına yazılır.', '3. Anlaşmazlıklarda son söz GM heyetinindir; tartışmalar OOC kanalında saygıyla yürütülür.', '4. Gerçek dünya siyaseti ve hakaret kesinlikle yasaktır.'],
  },
};

function metin(ad, tur) {
  const s = SABLON[tur] || SABLON.masaustu;
  return [
    `**${ad} — Discord Sunucu Kurulum Şablonu**`,
    '',
    '**Önerilen Kanallar:**',
    ...s.kanallar.map((k) => `• ${k}`),
    '',
    '**Önerilen Roller:**',
    s.roller.join(' · '),
    '',
    '**Sabitlenecek Temel Kurallar:**',
    ...s.kurallar,
  ].join('\n');
}

function ciz() {
  const ad = $('ds-ad').value.trim() || 'FRP Sunucusu';
  const tur = $('ds-tur').value;
  const s = SABLON[tur] || SABLON.masaustu;
  $('ds-kart').innerHTML = `
    <h2>${esc(ad)} — Kurulum Planı</h2>
    <h3>Kanallar</h3><ul>${s.kanallar.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>
    <h3>Roller</h3><p>${esc(s.roller.join(' · '))}</p>
    <h3>Sabitlenecek Kurallar</h3><ul>${s.kurallar.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>`;
}

$('ds-form').addEventListener('input', ciz);
$('ds-form').addEventListener('change', ciz);
$('ds-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('ds-kopyala').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(metin($('ds-ad').value.trim() || 'FRP Sunucusu', $('ds-tur').value)); $('ds-durum').textContent = 'Discord kurulum şablonu panoya kopyalandı.'; }
  catch { $('ds-durum').textContent = 'Pano izni yok.'; }
});
ciz();
