// Kritik Vuruş, Iskalama & Yaban Büyü Masası — Ağırlıklı Şiddet ve Kural Etiketi Motoru.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const KRITIK_MOD = {
  yakin20: 'Kritik Vuruş — Yakın Dövüş (Doğal 20)',
  menzil20: 'Kritik Vuruş — Menzilli / Büyü (Doğal 20)',
  iskala1: 'Kritik Iskalama — Taktiksel Aksilik (Doğal 1)',
  yaban: 'Yaban Büyü Dalgası (Wild Magic)',
};

// [Başlık, Açıklama, Şiddet, Süre/Kural, Ağırlık]
const TABLO = {
  yakin20: [
    ['Zırh Boşluğu', 'Çift hasar zarına ek olarak hedefin zırh kayışı kopar; bir sonraki saldırıya karşı ZS −1 (tur sonuna kadar).', 'Taktiksel', '1 tur', 14],
    ['Sarsıcı Darbe', 'Hedef dengesini kaybeder: DAY kurtarma ZD 13 başarısız olursa yere devrilir.', 'Ağır', 'DAY ZD 13', 12],
    ['Silah Saptırma', 'Darbenin şiddetiyle rakibin tepkisi bozulur; bu tur Fırsat Saldırısı yapamaz.', 'Taktiksel', '1 tur', 14],
    ['Kanamalı Yara', 'Hedef sonraki turunun başında 1d4 ek hasar alır (herhangi bir iyileştirme kanamayı durdurur).', 'Ağır', 'İyileşene dek', 10],
    ['Geri İtme', 'Hedef 1,5 metre (1 kare) geri savrulur ve arkasındaki engelle çarpışabilir.', 'Hafif', 'Anlık', 15],
    ['Moral Kırıcı Vuruş', 'Yakındaki en zayıf düşman gözünü kaçırır; bir sonraki saldırısında dezavantajlı olur.', 'Taktiksel', 'Sonraki saldırı', 12],
    ['Kalkan Yaran', 'Rakibin siper veya kalkan duruşu açılır; müttefikinin sıradaki yakın saldırısı avantajlıdır.', 'Ağır', '1 saldırı', 11],
    ['Keskin Refleks', 'Saldırı sonrası 1,5 metre fırsat saldırısı tetiklemeden pozisyon değiştirebilirsin.', 'Hafif', 'Anlık', 12],
  ],
  menzil20: [
    ['Tam Zayıf Nokta', 'Atış doğrudan eklem/siper aralığına gider; yarım siper bonusunu yok sayar ve ek +1d4 hasar verir.', 'Ağır', 'Anlık +1d4', 14],
    ['Saplanan Mermi', 'Hedefin hızı bir sonraki turunun sonuna kadar 3 metre azalır.', 'Taktiksel', '1 tur', 16],
    ['Sektirme / Kıvılcım', 'Hedeften seken kıvılcım veya şarapnel, 1,5 m yanındaki bir başka düşmana 1d4 hasar verir.', 'Taktiksel', 'Anlık 1d4', 15],
    ['Konsantrasyon Bozucu', 'Hedef büyüye konsantreyse konsantrasyon kurtarmasını dezavantajlı atar.', 'Ağır', 'Konsantrasyon', 12],
    ['Görüşü Kapatma', 'Toz, kıvılcım veya ok başlığı hedefin gözünü alır; sonraki saldırısı dezavantajlıdır.', 'Taktiksel', '1 saldırı', 15],
    ['İtici Patlama', 'Büyü veya okun gücü hedefi 3 metre geri iter (GÜÇ ZD 13 direnir).', 'Ağır', 'GÜÇ ZD 13', 12],
  ],
  iskala1: [
    ['Açık Bıraktın', 'Dengen kayar; bir sonraki yakın düşman saldırısı sana karşı avantajlı olur.', 'Ağır', '1 saldırı', 12],
    ['Sıkışan Hamle', 'Silahın kalkanına, pelerinine veya duvara takılır; bu tur Ek Eylem kullanamazsın.', 'Taktiksel', 'Bu tur', 16],
    ['Kayan Zemin', 'Adımın boşa düşer; hareket hızın bu tur yarıya iner.', 'Hafif', 'Bu tur', 18],
    ['Kıvılcım / Geri Tepme', 'Menzilli veya büyü saldırısında yay teli elini yakar ya da büyü kıvılcımı 1d4 hasar verir.', 'Taktiksel', '1d4 hasar', 14],
    ['Yere Düşen Nesne', 'Kemerindeki küçük bir eşya (meşale, iksir kesesi vb.) ayağının dibine düşer.', 'Hafif', 'Etkileşim', 18],
    ['Çınlayan Darbe', 'Vuruş taşa veya metale çarpar; çıkan gürültü yakın odadaki düşmanları uyarabilir.', 'Taktiksel', 'Ses / Algı', 14],
  ],
  yaban: [
    ['Mavi Kıvılcım Yağmuru', '6 metre çevredeki tüm meşaleler ve fenerler mavi alevle parlar; 1 dakika boyunca loş ışık parlak olur.', 'Hafif', '1 dakika', 15],
    ['Hafif Yerçekimi', '1 tur boyunca zıplama mesafen iki katına çıkar; düşme hasarı yarılanır.', 'Taktiksel', '1 tur', 14],
    ['Görünmez Yankı', 'Söylediğin her cümle 1 dakika boyunca 1 saniye gecikmeli fısıltı gibi yankılanır.', 'Hafif', '1 dakika', 16],
    ['Canlandırıcı Dalga', 'Kendin ve 3 m içindeki bir müttefik 1d6 geçici can puanı kazanır.', 'Taktiksel', 'Geçici CP', 13],
    ['Kısa Sis Bulutu', 'Ayaklarının dibinde 3 m yarıçaplı yoğun sis oluşur (2 tur sürer).', 'Taktiksel', '2 tur', 14],
    ['Rastgele Işınlanma', 'İstediğin 4,5 metre içindeki boş bir kareye anında ışınlanırsın.', 'Ağır', 'Anlık', 10],
    ['Tüy Yağmuru', 'Odada parlak tüyler savrulur; gizlilik testleri 1 tur boyunca dezavantajlı olur.', 'Hafif', '1 tur', 15],
    ['Şanslı Kıvılcım', 'Büyünün enerjisi sana geri döner; bir sonraki kurtarma zarında +1d4 bonus kazanırsın.', 'Ağır', '1 kurtarma', 11],
  ],
};

export function kritikCek({ mod = 'yakin20', rng = Math.random } = {}) {
  const havuz = TABLO[mod] || TABLO.yakin20;
  const toplamW = havuz.reduce((s, x) => s + x[4], 0);
  let r = rng() * toplamW;
  let idx = 0;
  for (let i = 0; i < havuz.length; i++) {
    r -= havuz[i][4];
    if (r <= 0) { idx = i; break; }
  }
  const [baslik, aciklama, siddet, sure] = havuz[idx];
  return {
    mod,
    modAd: KRITIK_MOD[mod] || KRITIK_MOD.yakin20,
    no: idx + 1,
    toplam: havuz.length,
    baslik,
    aciklama,
    siddet,
    sure,
  };
}

export function kritikHtml(k) {
  const renk = k.siddet === 'Ağır' ? '#e4002b' : k.siddet === 'Taktiksel' ? '#f59e0b' : '#22c55e';
  return `<article class="ui ui-panel statblock">
  <p class="statblock__name">${esc(k.baslik)}</p>
  <p class="statblock__type">${esc(k.modAd)} · Sonuç #${k.no}/${k.toplam}</p>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 10px;">
    <span style="padding:2px 9px;border-radius:999px;font-size:.76rem;font-weight:700;border:1px solid ${renk};color:${renk};">Şiddet: ${esc(k.siddet || 'Taktiksel')}</span>
    <span style="padding:2px 9px;border-radius:999px;font-size:.76rem;font-weight:700;border:1px solid rgba(148,163,184,.5);">Kural / Süre: ${esc(k.sure || '1 tur')}</span>
  </div>
  <p>${esc(k.aciklama)}</p>
</article>`;
}

export function kritikMetin(k) {
  return `**${k.baslik}** (${k.modAd} #${k.no} · ${k.siddet || 'Taktiksel'} / ${k.sure || '1 tur'})\n${k.aciklama}`;
}
