// D&D 5e SRD 5.1 (CC BY 4.0) temel ekipman, silah ve zırh rehberi.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const KATEGORILER = [
  'Tümü',
  'Basit Silah',
  'Savaş Silahı',
  'Zırh ve Kalkan',
  'Macera Ekipmanı',
];

export const EKIPMANLAR = [
  // Basit Silahlar
  { ad: 'Hançer', kat: 'Basit Silah', fiyat: '2 ap', agirlik: '0,5 kg', ozellik: '1d4 delici · İnce, hafif, fırlatılabilir (6/18 m)' },
  { ad: 'Sopa (Gürz)', kat: 'Basit Silah', fiyat: '1 gp', agirlik: '1 kg', ozellik: '1d4 ezici · Hafif' },
  { ad: 'Büyük Sopa', kat: 'Basit Silah', fiyat: '2 gp', agirlik: '5 kg', ozellik: '1d8 ezici · İki elli' },
  { ad: 'El Baltası', kat: 'Basit Silah', fiyat: '5 ap', agirlik: '1 kg', ozellik: '1d6 kesici · Hafif, fırlatılabilir (6/18 m)' },
  { ad: 'Cirit', kat: 'Basit Silah', fiyat: '5 gp', agirlik: '1 kg', ozellik: '1d6 delici · Fırlatılabilir (9/36 m)' },
  { ad: 'Hafif Çekiç', kat: 'Basit Silah', fiyat: '2 ap', agirlik: '1 kg', ozellik: '1d4 ezici · Hafif, fırlatılabilir (6/18 m)' },
  { ad: 'Topuz', kat: 'Basit Silah', fiyat: '5 ap', agirlik: '2 kg', ozellik: '1d6 ezici · Tek elli' },
  { ad: 'Asa', kat: 'Basit Silah', fiyat: '2 gp', agirlik: '2 kg', ozellik: '1d6 ezici · Çok yönlü (1d8)' },
  { ad: 'Mızrak', kat: 'Basit Silah', fiyat: '1 ap', agirlik: '1,5 kg', ozellik: '1d6 delici · Fırlatılabilir (6/18 m), çok yönlü (1d8)' },
  { ad: 'Kısa Yay', kat: 'Basit Silah', fiyat: '25 ap', agirlik: '1 kg', ozellik: '1d6 delici · Cephane (24/96 m), iki elli' },
  { ad: 'Hafif Arbalet', kat: 'Basit Silah', fiyat: '25 ap', agirlik: '2,5 kg', ozellik: '1d8 delici · Cephane (24/96 m), doldurmalı, iki elli' },
  { ad: 'Sapan', kat: 'Basit Silah', fiyat: '1 gp', agirlik: '—', ozellik: '1d4 ezici · Cephane (9/36 m)' },
  // Savaş Silahları
  { ad: 'Savaş Baltası', kat: 'Savaş Silahı', fiyat: '10 ap', agirlik: '2 kg', ozellik: '1d8 kesici · Çok yönlü (1d10)' },
  { ad: 'Büyük Balta', kat: 'Savaş Silahı', fiyat: '30 ap', agirlik: '3,5 kg', ozellik: '1d12 kesici · Ağır, iki elli' },
  { ad: 'Büyük Kılıç', kat: 'Savaş Silahı', fiyat: '50 ap', agirlik: '3 kg', ozellik: '2d6 kesici · Ağır, iki elli' },
  { ad: 'Uzun Kılıç', kat: 'Savaş Silahı', fiyat: '15 ap', agirlik: '1,5 kg', ozellik: '1d8 kesici · Çok yönlü (1d10)' },
  { ad: 'Kısa Kılıç', kat: 'Savaş Silahı', fiyat: '10 ap', agirlik: '1 kg', ozellik: '1d6 delici · İnce, hafif' },
  { ad: 'Meç (Rapier)', kat: 'Savaş Silahı', fiyat: '25 ap', agirlik: '1 kg', ozellik: '1d8 delici · İnce' },
  { ad: 'Pala (Scimitar)', kat: 'Savaş Silahı', fiyat: '25 ap', agirlik: '1,5 kg', ozellik: '1d6 kesici · İnce, hafif' },
  { ad: 'Savaş Çekici', kat: 'Savaş Silahı', fiyat: '15 ap', agirlik: '1 kg', ozellik: '1d8 ezici · Çok yönlü (1d10)' },
  { ad: 'Balyoz (Maul)', kat: 'Savaş Silahı', fiyat: '10 ap', agirlik: '5 kg', ozellik: '2d6 ezici · Ağır, iki elli' },
  { ad: 'Teber (Halberd)', kat: 'Savaş Silahı', fiyat: '20 ap', agirlik: '3 kg', ozellik: '1d10 kesici · Ağır, uzun erim (3 m), iki elli' },
  { ad: 'Uzun Yay', kat: 'Savaş Silahı', fiyat: '50 ap', agirlik: '1 kg', ozellik: '1d8 delici · Cephane (45/180 m), ağır, iki elli' },
  { ad: 'Ağır Arbalet', kat: 'Savaş Silahı', fiyat: '50 ap', agirlik: '9 kg', ozellik: '1d10 delici · Cephane (30/120 m), ağır, doldurmalı, iki elli' },
  // Zırh ve Kalkan
  { ad: 'Deri Zırh (Hafif)', kat: 'Zırh ve Kalkan', fiyat: '10 ap', agirlik: '5 kg', ozellik: 'ZS 11 + ÇEV · Gizlilik cezası yok' },
  { ad: 'Çivili Deri Zırh (Hafif)', kat: 'Zırh ve Kalkan', fiyat: '45 ap', agirlik: '6,5 kg', ozellik: 'ZS 12 + ÇEV · Gizlilik cezası yok' },
  { ad: 'Post Zırh (Orta)', kat: 'Zırh ve Kalkan', fiyat: '10 ap', agirlik: '6 kg', ozellik: 'ZS 12 + ÇEV (en çok +2)' },
  { ad: 'Zincir Gömlek (Orta)', kat: 'Zırh ve Kalkan', fiyat: '50 ap', agirlik: '10 kg', ozellik: 'ZS 13 + ÇEV (en çok +2) · Gizlilik cezası yok' },
  { ad: 'Pullu Zırh (Orta)', kat: 'Zırh ve Kalkan', fiyat: '50 ap', agirlik: '22,5 kg', ozellik: 'ZS 14 + ÇEV (en çok +2) · Gizlilik dezavantaj' },
  { ad: 'Göğüs Zırhı (Orta)', kat: 'Zırh ve Kalkan', fiyat: '400 ap', agirlik: '10 kg', ozellik: 'ZS 14 + ÇEV (en çok +2) · Gizlilik cezası yok' },
  { ad: 'Yarım Plaka (Orta)', kat: 'Zırh ve Kalkan', fiyat: '750 ap', agirlik: '20 kg', ozellik: 'ZS 15 + ÇEV (en çok +2) · Gizlilik dezavantaj' },
  { ad: 'Zincir Zırh (Ağır)', kat: 'Zırh ve Kalkan', fiyat: '75 ap', agirlik: '27,5 kg', ozellik: 'ZS 16 · Güç 13 gerekir · Gizlilik dezavantaj' },
  { ad: 'Şerit Zırh (Ağır)', kat: 'Zırh ve Kalkan', fiyat: '200 ap', agirlik: '30 kg', ozellik: 'ZS 17 · Güç 15 gerekir · Gizlilik dezavantaj' },
  { ad: 'Tam Plaka (Ağır)', kat: 'Zırh ve Kalkan', fiyat: '1.500 ap', agirlik: '32,5 kg', ozellik: 'ZS 18 · Güç 15 gerekir · Gizlilik dezavantaj' },
  { ad: 'Kalkan', kat: 'Zırh ve Kalkan', fiyat: '10 ap', agirlik: '3 kg', ozellik: '+2 ZS · Tek elde taşınır' },
  // Macera Ekipmanı
  { ad: 'Sırt Çantası', kat: 'Macera Ekipmanı', fiyat: '2 ap', agirlik: '2,5 kg', ozellik: '15 kg veya 30 litreye kadar eşya taşır' },
  { ad: 'Kenevir Halat (15 m)', kat: 'Macera Ekipmanı', fiyat: '1 ap', agirlik: '5 kg', ozellik: '2 can puanı, koparmak için ZD 17 Güç testi' },
  { ad: 'İpek Halat (15 m)', kat: 'Macera Ekipmanı', fiyat: '10 ap', agirlik: '2,5 kg', ozellik: '2 can puanı, koparmak için ZD 17 Güç testi' },
  { ad: 'Meşale', kat: 'Macera Ekipmanı', fiyat: '1 bp', agirlik: '0,5 kg', ozellik: '1 saat yanar · 6 m parlak, +6 m loş ışık' },
  { ad: 'Kapaklı Fener', kat: 'Macera Ekipmanı', fiyat: '5 ap', agirlik: '1 kg', ozellik: '1 şişe yağ ile 6 saat · 9 m parlak, +9 m loş ışık' },
  { ad: 'Kuru Kumanya (1 gün)', kat: 'Macera Ekipmanı', fiyat: '5 gp', agirlik: '1 kg', ozellik: 'Kuruyemiş, peksimet ve kurutulmuş et' },
  { ad: 'Su Tulumu', kat: 'Macera Ekipmanı', fiyat: '2 gp', agirlik: '2,5 kg (dolu)', ozellik: 'Yaklaşık 2 litre su alır' },
  { ad: 'Şifacı Çantası', kat: 'Macera Ekipmanı', fiyat: '5 ap', agirlik: '1,5 kg', ozellik: '10 kullanım · Canı 0 olanı zar atmadan dengeler' },
  { ad: 'İyileştirme İksiri', kat: 'Macera Ekipmanı', fiyat: '50 ap', agirlik: '0,25 kg', ozellik: 'Eylemle içilir · 2d4 + 2 can puanı iyileştirir' },
  { ad: 'Hırsız Aletleri', kat: 'Macera Ekipmanı', fiyat: '25 ap', agirlik: '0,5 kg', ozellik: 'Kilit açma ve tuzak etkisizleştirme (uzmanlık gerektirir)' },
  { ad: 'Tırmanma Kancası', kat: 'Macera Ekipmanı', fiyat: '2 ap', agirlik: '2 kg', ozellik: 'Halat ucuna bağlanır, yüksek çıkıntılara tutunur' },
  { ad: 'Levye', kat: 'Macera Ekipmanı', fiyat: '2 ap', agirlik: '2,5 kg', ozellik: 'Kaldıraç uygulanabilen Güç testlerinde avantaj verir' },
  { ad: 'İki Kişilik Çadır', kat: 'Macera Ekipmanı', fiyat: '2 ap', agirlik: '10 kg', ozellik: 'Basit branda barınak, iki kişi sığar' },
  { ad: 'Kav Kutusu', kat: 'Macera Ekipmanı', fiyat: '5 gp', agirlik: '0,5 kg', ozellik: 'Çakmaktaşı ve kav; meşaleyi tek eylemle yakar' },
  { ad: 'Kâşif Paketi', kat: 'Macera Ekipmanı', fiyat: '10 ap', agirlik: '29,5 kg', ozellik: 'Çanta, uyku tulumu, yemek takımı, kav kutusu, 10 meşale, 10 gün kumanya, su tulumu, 15 m halat' },
];

export function ekipmanSuz({ kat = 'Tümü', ara = '' } = {}) {
  const q = ara.trim().toLocaleLowerCase('tr');
  return EKIPMANLAR.filter((e) => {
    if (kat && kat !== 'Tümü' && e.kat !== kat) return false;
    if (q) {
      const metin = `${e.ad} ${e.kat} ${e.fiyat} ${e.ozellik}`.toLocaleLowerCase('tr');
      if (!metin.includes(q)) return false;
    }
    return true;
  });
}

export function ekipmanSatirHtml(e) {
  return `<li><span class="rows__name">${esc(e.ad)}</span><p>${esc(e.ozellik)} <span class="muted">(${esc(e.kat)} · ${esc(e.agirlik)})</span></p><span class="rows__value">${esc(e.fiyat)}</span></li>`;
}
