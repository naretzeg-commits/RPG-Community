// Kritik Vuruş, Iskalama & Yaban Büyü Masası (D&D 5e / FRP)
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const KRITIK_MOD = {
  yakin20: 'Kritik Vuruş — Yakın Dövüş (Doğal 20)',
  menzil20: 'Kritik Vuruş — Menzilli / Büyü (Doğal 20)',
  iskala1: 'Kritik Iskalama — Taktiksel Aksilik (Doğal 1)',
  yaban: 'Yaban Büyü Dalgası (Wild Magic)',
};

const TABLO = {
  yakin20: [
    ['Zırh Boşluğu', 'Çift hasar zarına ek olarak hedefin zırh kayışı kopar; bir sonraki saldırıya karşı ZS −1 (tur sonuna kadar).'],
    ['Sarsıcı Darbe', 'Hedef dengesini kaybeder: DAY kurtarma ZD 13 başarısız olursa yere devrilir.'],
    ['Silah Saptırma', 'Darbenin şiddetiyle rakibin tepkisi bozulur; bu tur Fırsat Saldırısı yapamaz.'],
    ['Kanamalı Yara', 'Hedef sonraki turunun başında 1d4 ek hasar alır (herhangi bir iyileştirme kanamayı durdurur).'],
    ['Geri İtme', 'Hedef 1,5 metre (1 kare) geri savrulur ve arkasındaki engelle çarpışabilir.'],
    ['Moral Kırıcı Vuruş', 'Yakındaki en zayıf düşman gözünü kaçırır; bir sonraki saldırısında dezavantajlı olur.'],
    ['Kalkan Yaran', 'Rakibin siper veya kalkan duruşu açılır; müttefikinin sıradaki yakın saldırısı avantajlıdır.'],
    ['Keskin Refleks', 'Saldırı sonrası 1,5 metre fırsat saldırısı tetiklemeden pozisyon değiştirebilirsin.'],
  ],
  menzil20: [
    ['Tam Zayıf Nokta', 'Atış doğrudan eklem/siper aralığına gider; yarım siper bonusunu yok sayar ve ek +1d4 hasar verir.'],
    ['Saplanan Mermi', 'Hedefin hızı bir sonraki turunun sonuna kadar 3 metre azalır.'],
    ['Sektirme / Kıvılcım', 'Hedeften seken kıvılcım veya şarapnel, 1,5 m yanındaki bir başka düşmana 1d4 hasar verir.'],
    ['Konsantrasyon Bozucu', 'Hedef büyüye konsantreyse konsantrasyon kurtarmasını dezavantajlı atar.'],
    ['Görüşü Kapatma', 'Toz, kıvılcım veya ok başlığı hedefin gözünü alır; sonraki saldırısı dezavantajlıdır.'],
    ['İtici Patlama', 'Büyü veya okun gücü hedefi 3 metre geri iter (GÜÇ ZD 13 direnir).'],
  ],
  iskala1: [
    ['Açık Bıraktın', 'Dengen kayar; bir sonraki yakın düşman saldırısı sana karşı avantajlı olur.'],
    ['Sıkışan Hamle', 'Silahın kalkanına, pelerinine veya duvara takılır; bu tur Ek Eylem kullanamazsın.'],
    ['Kayan Zemin', 'Adımın boşa düşer; hareket hızın bu tur yarıya iner.'],
    ['Kıvılcım / Geri Tepme', 'Menzilli veya büyü saldırısında yay teli elini yakar ya da büyü kıvılcımı 1d4 hasar verir.'],
    ['Yere Düşen Nesne', 'Kemerindeki küçük bir eşya (meşale, iksir kesesi vb.) ayağının dibine düşer.'],
    ['Çınlayan Darbe', 'Vuruş taşa veya metale çarpar; çıkan gürültü yakın odadaki düşmanları uyarabilir.'],
  ],
  yaban: [
    ['Mavi Kıvılcım Yağmuru', '6 metre çevredeki tüm meşaleler ve fenerler mavi alevle parlar; 1 dakika boyunca loş ışık parlak olur.'],
    ['Hafif Yerçekimi', '1 tur boyunca zıplama mesafen iki katına çıkar; düşme hasarı yarılanır.'],
    ['Görünmez Yankı', 'Söylediğin her cümle 1 dakika boyunca 1 saniye gecikmeli fısıltı gibi yankılanır.'],
    ['Canlandırıcı Dalga', 'Kendin ve 3 m içindeki bir müttefik 1d6 geçici can puanı kazanır.'],
    ['Kısa Sis Bulutu', 'Ayaklarının dibinde 3 m yarıçaplı yoğun sis oluşur (2 tur sürer).'],
    ['Rastgele Işınlanma', 'İstediğin 4,5 metre içindeki boş bir kareye anında ışınlanırsın.'],
    ['Tüy Yağmuru', 'Odada parlak tüyler savrulur; gizlilik testleri 1 tur boyunca dezavantajlı olur.'],
    ['Şanslı Kıvılcım', 'Büyünün enerjisi sana geri döner; bir sonraki kurtarma zarında +1d4 bonus kazanırsın.'],
  ],
};

export function kritikCek({ mod = 'yakin20', rng = Math.random } = {}) {
  const havuz = TABLO[mod] || TABLO.yakin20;
  const idx = Math.floor(rng() * havuz.length);
  const [baslik, aciklama] = havuz[idx];
  return {
    mod,
    modAd: KRITIK_MOD[mod] || KRITIK_MOD.yakin20,
    no: idx + 1,
    toplam: havuz.length,
    baslik,
    aciklama,
  };
}

export function kritikHtml(k) {
  return `<article class="ui ui-panel statblock">
  <p class="statblock__name">${esc(k.baslik)}</p>
  <p class="statblock__type">${esc(k.modAd)} · Sonuç #${k.no}/${k.toplam}</p>
  <p>${esc(k.aciklama)}</p>
</article>`;
}

export function kritikMetin(k) {
  return `**${k.baslik}** (${k.modAd} #${k.no})\n${k.aciklama}`;
}
