// Topluluk katkıları: senaryo gönderimi ve masa günlüğü. Metin üretir ve doğrular; gönderim e-postayla yapılır,
// site hiçbir şeyi sunucuya yollamaz. Yayınlanan kayıtlar data/topluluk-senaryolari.json ve data/masa-gunlukleri.json içindedir.

export const EPOSTA = 'rpgcommunitytr@gmail.com';
export const MAILTO_SINIR = 1800; // kodlanmış gövde bu sınırı aşarsa gövde e-postaya yapıştırılır

const t = (s) => String(s ?? '').trim();
const satirlar = (s) => t(s).split(/\r?\n/).map((x) => x.trim()).filter(Boolean);

export const SENARYO_ALANLARI = ['baslik', 'yazar', 'sistem', 'seviye', 'sure', 'oyuncu', 'oynanma', 'ozet', 'sahneler', 'ipucu'];

// Senaryo: yazar adı (rumuz olabilir) zorunlu, en az 3 sahne, en az bir kez oynatılmış, iki onay kutusu
export function senaryoDogrula(v) {
  const h = [];
  if (t(v.baslik).length < 3) h.push('Senaryoya bir başlık ver');
  if (t(v.yazar).length < 2) h.push('Yazar adını ya da rumuzunu yaz');
  if (!t(v.sistem)) h.push('Oyun sistemini yaz');
  if (t(v.ozet).length < 40) h.push('Özeti en az iki cümle yaz');
  if (satirlar(v.sahneler).length < 3) h.push('En az 3 sahne yaz, her sahne ayrı satırda');
  const oynanma = Number(v.oynanma);
  if (!Number.isInteger(oynanma) || oynanma < 1) h.push('Bu senaryoyu en az bir kez oynatmış olmalısın');
  if (!v.onayYazar) h.push('Metnin sana ait olduğunu onayla');
  if (!v.onayLisans) h.push('CC BY 4.0 ile yayınlanmasına izin verdiğini onayla');
  return h;
}

export function senaryoMetni(v) {
  const s = [];
  s.push(`# ${t(v.baslik)}`);
  s.push('');
  s.push(`- Yazar: ${t(v.yazar)}`);
  s.push(`- Sistem: ${t(v.sistem)}`);
  if (t(v.seviye)) s.push(`- Seviye ya da güçlük: ${t(v.seviye)}`);
  if (t(v.sure)) s.push(`- Süre: ${t(v.sure)}`);
  if (t(v.oyuncu)) s.push(`- Oyuncu sayısı: ${t(v.oyuncu)}`);
  s.push(`- Kaç kez oynatıldı: ${Number(v.oynanma) || 0}`);
  s.push('- Lisans: CC BY 4.0 (yazar onayladı)');
  s.push('');
  s.push('## Özet');
  s.push(t(v.ozet));
  s.push('');
  s.push('## Sahneler');
  satirlar(v.sahneler).forEach((x, i) => s.push(`${i + 1}. ${x}`));
  if (t(v.ipucu)) { s.push(''); s.push('## Masada bana işe yarayan'); s.push(t(v.ipucu)); }
  return s.join('\n');
}

export function gunlukDogrula(v) {
  const h = [];
  if (t(v.yazar).length < 2) h.push('Yazar adını ya da rumuzunu yaz');
  if (!t(v.sistem)) h.push('Oyun sistemini yaz');
  const oyuncu = Number(v.oyuncu);
  if (!Number.isInteger(oyuncu) || oyuncu < 1 || oyuncu > 20) h.push('Oyuncu sayısını 1 ile 20 arasında yaz');
  if (t(v.ozet).length < 40) h.push('Ne oynandığını en az iki cümleyle anlat');
  if (t(v.isledi).length < 10) h.push('İşe yarayan bir şey yaz');
  if (t(v.tutmadi).length < 10) h.push('İşe yaramayan bir şey yaz, bu günlüğün en değerli kısmı');
  if (!v.onay) h.push('Yayınlanmasına izin verdiğini onayla');
  return h;
}

export function gunlukMetni(v) {
  return [
    `# Masa günlüğü: ${t(v.sistem)}`,
    '',
    `- Yazar: ${t(v.yazar)}`,
    `- Oyuncu sayısı: ${Number(v.oyuncu) || 0}`,
    t(v.sure) ? `- Süre: ${t(v.sure)}` : null,
    '- Lisans: CC BY 4.0 (yazar onayladı)',
    '',
    '## Ne oynandı',
    t(v.ozet),
    '',
    '## İşe yarayan',
    t(v.isledi),
    '',
    '## İşe yaramayan',
    t(v.tutmadi),
    t(v.tavsiye) ? '' : null,
    t(v.tavsiye) ? '## Bir sonraki GM\'e tavsiye' : null,
    t(v.tavsiye) ? t(v.tavsiye) : null,
  ].filter((x) => x !== null).join('\n');
}

// mailto bağlantısı: gövde uzunsa yalnızca konu ve yapıştırma notu gider
export function mailtoUret(konu, govde) {
  const k = encodeURIComponent(konu);
  const g = encodeURIComponent(govde);
  if (g.length <= MAILTO_SINIR) return { href: `mailto:${EPOSTA}?subject=${k}&body=${g}`, tam: true };
  return { href: `mailto:${EPOSTA}?subject=${k}&body=${encodeURIComponent('Taslağı kopyalayıp buraya yapıştır.')}`, tam: false };
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Yayınlanmış kayıtların kartları (JSON dosyasından)
export function yayinlananSenaryolar(liste) {
  const l = (Array.isArray(liste) ? liste : []).filter((x) => x && t(x.ad) && t(x.yazar));
  if (!l.length) return '<li><span class="rows__name">İlk senaryo senin olsun</span><p>Henüz yayınlanmış topluluk senaryosu yok. Oynattığın bir macerayı gönder, yazar adınla yayınlanır.</p><span class="rows__value">Boş</span></li>';
  return l.map((x) => `<li><span class="rows__name">${esc(x.ad)}</span><p>${esc(x.ozet)}<br><span class="muted">${esc(x.yazar)} · ${esc(x.sistem)}${x.oynanma ? ` · ${esc(x.oynanma)} kez oynatıldı` : ''}</span></p><span class="rows__value">${esc(x.seviye || x.sure || '')}</span></li>`).join('');
}
export function yayinlananGunlukler(liste) {
  const l = (Array.isArray(liste) ? liste : []).filter((x) => x && t(x.yazar) && t(x.sistem));
  if (!l.length) return '<li><span class="rows__name">İlk günlük senin olsun</span><p>Henüz yayınlanmış masa günlüğü yok. Oynadığın oturumu anlat, özellikle neyin işe yaramadığını.</p><span class="rows__value">Boş</span></li>';
  return l.map((x) => `<li><span class="rows__name">${esc(x.sistem)}</span><p><b>İşe yaradı:</b> ${esc(x.isledi)}<br><b>Yaramadı:</b> ${esc(x.tutmadi)}<br><span class="muted">${esc(x.yazar)} · ${esc(x.oyuncu)} oyuncu</span></p><span class="rows__value">${esc(x.sure || '')}</span></li>`).join('');
}
