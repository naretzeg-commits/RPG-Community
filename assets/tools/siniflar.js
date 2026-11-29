// D&D 5e SRD 5.1 (CC BY 4.0) 12 temel sınıf Türkçe başvuru verisi.

export const ROLLER = ['Tümü', 'Ön saf', 'Destek', 'Büyücü', 'Keşif ve gizlilik'];

export const SINIFLAR = [
  { en: 'Barbarian', tr: 'Barbar', rol: 'Ön saf', canZari: 'd12', ana: 'Güç', kurtarma: 'GÜÇ, DAY', zirh: 'Hafif, orta zırh, kalkan', gorsel: 'barbar.jpg', ozet: 'Öfke (Rage) ile fiziksel hasara direnç kazanır, en yüksek can puanına sahip ön saf savaşçısıdır.', kime: 'Doğrudan öne atılıp yüksek hasar almak ve vermek isteyenlere.' },
  { en: 'Bard', tr: 'Ozan', rol: 'Destek', canZari: 'd8', ana: 'Karizma', kurtarma: 'ÇEV, KAR', zirh: 'Hafif zırh', gorsel: 'ozan.jpg', ozet: 'Ozan İlhamı ile müttefiklere zar bonusu verir; çok yönlü büyüler ve yüksek sosyal beceriler taşır.', kime: 'Konuşmayı, iknayı ve takım arkadaşlarını güçlendirmeyi sevenlere.' },
  { en: 'Cleric', tr: 'Rahip', rol: 'Destek', canZari: 'd8', ana: 'Bilgelik', kurtarma: 'BİL, KAR', zirh: 'Hafif, orta zırh, kalkan', gorsel: 'rahip.jpg', ozet: 'İyileştirme, koruma ve ilahi büyülerle grubu ayakta tutar; zırhlı olduğu için ön safta da durabilir.', kime: 'Hem büyü yapıp hem grubu koruyup iyileştirmek isteyenlere.' },
  { en: 'Druid', tr: 'Druid', rol: 'Destek', canZari: 'd8', ana: 'Bilgelik', kurtarma: 'ZEK, BİL', zirh: 'Hafif, orta zırh, kalkan (metal dışı)', gorsel: 'druid.jpg', ozet: 'Doğa büyüleri ve Vahşi Biçim (hayvana dönüşme) ile keşif, alan kontrolü ve iyileştirme yapar.', kime: 'Doğa teması ve hayvana dönüşerek farklı roller üstlenmek isteyenlere.' },
  { en: 'Fighter', tr: 'Savaşçı', rol: 'Ön saf', canZari: 'd10', ana: 'Güç veya Çeviklik', kurtarma: 'GÜÇ, DAY', zirh: 'Tüm zırhlar ve kalkanlar', gorsel: 'savasci.jpg', ozet: 'Dövüş Stili, İkinci Nefes ve Eylem Patlaması ile her silah türünde güvenilir, öğrenmesi en kolay sınıf.', kime: 'İlk kez oynayanlara ve saf dövüş ustalığı arayanlara.' },
  { en: 'Monk', tr: 'Keşiş', rol: 'Keşif ve gizlilik', canZari: 'd8', ana: 'Çeviklik ve Bilgelik', kurtarma: 'GÜÇ, ÇEV', zirh: 'Zırhsız Savunma', gorsel: 'kesis.jpg', ozet: 'Zırhsız yüksek hareket hızı, çıplak elle ardışık saldırılar ve Ki puanlarıyla çevik dövüşür.', kime: 'Savaş alanında hızla yer değiştirip dövüş sanatları oynamak isteyenlere.' },
  { en: 'Paladin', tr: 'Paladin', rol: 'Ön saf', canZari: 'd10', ana: 'Güç ve Karizma', kurtarma: 'BİL, KAR', zirh: 'Tüm zırhlar ve kalkanlar', gorsel: 'paladin.jpg', ozet: 'Ağır zırh, El Koyma ile iyileştirme ve İlahi Darbe (Divine Smite) ile patlayıcı yakın dövüş hasarı.', kime: 'Hem tanklık yapıp hem iyileştirme ve güçlü tek darbe isteyenlere.' },
  { en: 'Ranger', tr: 'Korucu', rol: 'Keşif ve gizlilik', canZari: 'd10', ana: 'Çeviklik ve Bilgelik', kurtarma: 'GÜÇ, ÇEV', zirh: 'Hafif, orta zırh, kalkan', gorsel: 'korucu.jpg', ozet: 'İz sürme, menzilli okçuluk, doğa büyüleri ve yaban ortamında hayatta kalma uzmanı.', kime: 'Okçu, izci ve doğa rehberi karakter kurmak isteyenlere.' },
  { en: 'Rogue', tr: 'Düzenbaz', rol: 'Keşif ve gizlilik', canZari: 'd8', ana: 'Çeviklik', kurtarma: 'ÇEV, ZEK', zirh: 'Hafif zırh', gorsel: 'duzenbaz.jpg', ozet: 'Sinsi Saldırı ile yüksek tek hedef hasarı; tuzak, kilit açma ve gizlilikte grubun gözü kulağıdır.', kime: 'Kurnazlık, gizlilik ve beceri testlerinde parlamak isteyenlere.' },
  { en: 'Sorcerer', tr: 'Sihirbaz', rol: 'Büyücü', canZari: 'd6', ana: 'Karizma', kurtarma: 'DAY, KAR', zirh: 'Yok', gorsel: 'efsuncu.jpg', ozet: 'Doğuştan gelen büyü gücü ve Metabüyü ile büyülerini hızlandırır, uzatır veya ikizler.', kime: 'Az ama güçlü büyüleri esnek biçimde büküp patlatmak isteyenlere.' },
  { en: 'Warlock', tr: 'Büyübağlı', rol: 'Büyücü', canZari: 'd8', ana: 'Karizma', kurtarma: 'BİL, KAR', zirh: 'Hafif zırh', gorsel: 'kara-buyucu.jpg', ozet: 'Kısa dinlenmede yenilenen büyü yuvaları, Esrarengiz Işın ve kadim bir varlıkla yapılan anlaşma.', kime: 'Karanlık/gizemli hikâye ve kısa dinlenmede yenilenen büyü isteyenlere.' },
  { en: 'Wizard', tr: 'Büyücü', rol: 'Büyücü', canZari: 'd6', ana: 'Zekâ', kurtarma: 'ZEK, BİL', zirh: 'Yok', gorsel: 'buyucu.jpg', ozet: 'En geniş büyü listesine ve ritüel esnekliğine sahip bilgin; her duruma uygun bir büyüsü vardır.', kime: 'Plan yapmayı, büyü kitabı toplamayı ve alan kontrolünü sevenlere.' },
];

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function sinifSuz(rol = 'Tümü') {
  return !rol || rol === 'Tümü' ? SINIFLAR : SINIFLAR.filter((s) => s.rol === rol);
}

export function sinifKartHtml(s) {
  return `<div class="span-6"><div class="ui ui-panel statblock">
<img class="sinif-gorsel" src="../../img/pd/${esc(s.gorsel)}" alt="${esc(s.tr)} (${esc(s.en)}) klasik kamu malı illüstrasyonu" width="520" height="320" loading="lazy">
<p class="statblock__name">${esc(s.tr)} <span class="muted">(${esc(s.en)})</span></p>
<p class="statblock__type">${esc(s.rol)} · Can zarı: ${esc(s.canZari)}</p>
<dl class="statblock__core">
  <div><dt>Birincil</dt><dd>${esc(s.ana)}</dd></div>
  <div><dt>Kurtarma</dt><dd>${esc(s.kurtarma)}</dd></div>
  <div><dt>Zırh</dt><dd>${esc(s.zirh)}</dd></div>
</dl>
<p>${esc(s.ozet)}</p>
<p class="t-small muted"><b>Kime uygun?</b> ${esc(s.kime)}</p>
</div></div>`;
}
