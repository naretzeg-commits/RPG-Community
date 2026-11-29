// Yazılı RP (Discord, Telegram, Facebook) şablon ve biçimlendirici mantığı.

function kalin(metin, platform) {
  if (platform === 'discord') return `**${metin}**`;
  if (platform === 'telegram') return `**${metin}**`;
  return metin.toLocaleUpperCase('tr');
}

function baslik(metin, platform) {
  if (platform === 'discord') return `### ${metin}`;
  if (platform === 'telegram') return `**${metin}**`;
  return `=== ${metin.toLocaleUpperCase('tr')} ===`;
}

export function karakterKarti({ ad = '', unvan = '', yas = '', koken = '', gorunus = '', kisilik = '', gecmis = '', platform = 'discord' } = {}) {
  const satir = (etiket, deger) => (deger?.trim() ? `${kalin(etiket + ':', platform)} ${deger.trim()}` : null);
  const ust = ad.trim() ? `${ad.trim()}${unvan.trim() ? ' — ' + unvan.trim() : ''}` : 'Karakter Kartı';
  return [
    baslik(ust, platform),
    satir('Yaş / Köken', [yas.trim(), koken.trim()].filter(Boolean).join(' · ')),
    satir('Görünüş', gorunus),
    satir('Kişilik ve Hedef', kisilik),
    satir('Geçmiş', gecmis),
  ].filter(Boolean).join('\n');
}

export function turHamlesi({ taraf = '', tur = '1', ekonomi = '', diplomasi = '', askeri = '', icisleri = '', gizli = '', platform = 'discord' } = {}) {
  const ust = `${taraf.trim() || 'Taraf Adı'} — Tur ${tur.trim() || '1'} Hamlesi`;
  const blok = (bas, val) => (val?.trim() ? `\n${kalin(bas, platform)}\n${val.trim()}` : '');
  const govde = [
    baslik(ust, platform),
    blok('Ekonomi ve Yatırım', ekonomi),
    blok('Diplomasi', diplomasi),
    blok('Askeriye ve Hareket', askeri),
    blok('İç İşleri ve Reform', icisleri),
    gizli?.trim() ? `\n${kalin('Gizli Hamle (Yalnızca GM)', platform)}\n${platform === 'discord' ? `||${gizli.trim()}||` : gizli.trim()}` : '',
  ].filter(Boolean).join('\n');
  return govde.trim();
}

export function rpIlani({ ad = '', tur = 'Ülke / Devlet Yönetimi RP', donem = '', platformAdi = 'Discord', ozet = '', kural = '', baglanti = '', platform = 'discord' } = {}) {
  const ust = ad.trim() || 'Yeni Yazılı RP Sunucusu';
  return [
    baslik(ust, platform),
    `${kalin('Tür:', platform)} ${tur.trim()}`,
    donem.trim() ? `${kalin('Dönem / Evren:', platform)} ${donem.trim()}` : '',
    `${kalin('Platform:', platform)} ${platformAdi.trim()}`,
    ozet.trim() ? `\n${ozet.trim()}` : '',
    kural.trim() ? `\n${kalin('Temel Kurallar:', platform)}\n${kural.trim()}` : '',
    baglanti.trim() ? `\n${kalin('Katılım:', platform)} ${baglanti.trim()}` : '',
  ].filter(Boolean).join('\n');
}

export function antlasma({ baslikMetin = '', taraflar = '', sure = '', maddeler = '', muhur = '', platform = 'discord' } = {}) {
  const ust = baslikMetin.trim() || 'Diplomasi Antlaşması / Ferman';
  const mad = String(maddeler || '').split('\n').map((x) => x.trim()).filter(Boolean);
  return [
    baslik(ust, platform),
    taraflar.trim() ? `${kalin('Taraflar:', platform)} ${taraflar.trim()}` : '',
    sure.trim() ? `${kalin('Geçerlilik:', platform)} ${sure.trim()}` : '',
    mad.length ? `\n${kalin('Maddeler:', platform)}\n${mad.map((m, i) => `${i + 1}. ${m}`).join('\n')}` : '',
    muhur.trim() ? `\n${kalin('İmza / Mühür:', platform)} ${muhur.trim()}` : '',
  ].filter(Boolean).join('\n');
}

export function turOzeti({ tur = '1', tarih = '', olaylar = '', sonuclar = '', siradaki = '', platform = 'discord' } = {}) {
  const ust = `Tur ${tur.trim() || '1'} Özeti${tarih.trim() ? ' — ' + tarih.trim() : ''}`;
  const liste = (s) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean).map((x) => `- ${x}`).join('\n');
  return [
    baslik(ust, platform),
    olaylar.trim() ? `\n${kalin('Öne Çıkan Olaylar:', platform)}\n${liste(olaylar)}` : '',
    sonuclar.trim() ? `\n${kalin('Sonuçlar ve Değişimler:', platform)}\n${liste(sonuclar)}` : '',
    siradaki.trim() ? `\n${kalin('Sonraki Tur Beklentisi:', platform)}\n${siradaki.trim()}` : '',
  ].filter(Boolean).join('\n');
}
