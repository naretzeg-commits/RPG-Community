// D&D 5e SRD 5.1 (CC BY 4.0) temel büyüler hızlı başvuru listesi (Seviye 0–3, 40 büyü).

export const SINIFLAR = ['Tümü', 'Büyücü', 'Rahip', 'Ozan', 'Druid', 'Paladin', 'Korucu', 'Sihirbaz', 'Büyübağlı'];

export const BUYULER = [
  // Küçük büyüler (Seviye 0)
  { en: 'Fire Bolt', tr: 'Ateş Oku', sev: 0, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '36 m menzilde büyü saldırısı; isabette 1d10 ateş hasarı (seviyeyle artar).' },
  { en: 'Mage Hand', tr: 'Büyücü Eli', sev: 0, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '9 m içinde 4,5 kg\'a kadar nesne taşıyan hayalet el çağırır; saldıramaz.' },
  { en: 'Light', tr: 'Işık', sev: 0, sinif: ['Büyücü', 'Rahip', 'Ozan', 'Sihirbaz'], odak: false, rituel: false, ozet: 'Dokunulan nesne 1 saat boyunca 6 m parlak, 6 m loş ışık saçar.' },
  { en: 'Sacred Flame', tr: 'Kutsal Alev', sev: 0, sinif: ['Rahip'], odak: false, rituel: false, ozet: '18 m içinde ÇEV kurtarması başarısızsa 1d8 ışıldayan hasar; siper korumaz.' },
  { en: 'Guidance', tr: 'Kılavuzluk', sev: 0, sinif: ['Rahip', 'Druid'], odak: true, rituel: false, ozet: 'Dokunulan hedef 1 dakika içinde bir yetenek testine +1d4 ekler.' },
  { en: 'Eldritch Blast', tr: 'Esrarengiz Işın', sev: 0, sinif: ['Büyübağlı'], odak: false, rituel: false, ozet: '36 m menzilde kuvvet ışını; isabette 1d10 kuvvet hasarı (seviyeyle ışın sayısı artar).' },
  { en: 'Minor Illusion', tr: 'Küçük Yanılsama', sev: 0, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '9 m içinde 1 dakika süren bir ses veya 1,5 m küplük hareketsiz görüntü yaratır.' },
  { en: 'Prestidigitation', tr: 'El Hüneri', sev: 0, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: 'Küçük duyusal efektler: kıvılcım, temizleme, ısıtma, tat veya küçük işaret.' },
  { en: 'Ray of Frost', tr: 'Buz Işını', sev: 0, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '18 m menzilde 1d8 soğuk hasarı ve hedefin hızını 3 m azaltır.' },
  { en: 'Vicious Mockery', tr: 'Keskin Alay', sev: 0, sinif: ['Ozan'], odak: false, rituel: false, ozet: '18 m içinde BİL kurtarması başarısızsa 1d4 psişik hasar ve sonraki saldırıda dezavantaj.' },

  // 1. Seviye
  { en: 'Magic Missile', tr: 'Büyülü Ok', sev: 1, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '36 m içinde ıskalamayan 3 kuvvet oku; her biri 1d4+1 kuvvet hasarı verir.' },
  { en: 'Shield', tr: 'Kalkan', sev: 1, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: 'Tepkiyle sonraki turuna kadar +5 ZS ve Büyülü Ok\'a bağışıklık.' },
  { en: 'Mage Armor', tr: 'Büyücü Zırhı', sev: 1, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: 'Zırhsız hedefe 8 saat boyunca 13 + ÇEV temel ZS verir.' },
  { en: 'Cure Wounds', tr: 'Yara İyileştir', sev: 1, sinif: ['Rahip', 'Ozan', 'Druid', 'Paladin', 'Korucu'], odak: false, rituel: false, ozet: 'Dokunulan canlıya 1d8 + büyü yeteneği düzenleyicisi kadar can puanı yeniler.' },
  { en: 'Healing Word', tr: 'İyileştirici Söz', sev: 1, sinif: ['Rahip', 'Ozan', 'Druid'], odak: false, rituel: false, ozet: 'Ek eylemle 18 m içindeki bir canlıya 1d4 + büyü düzenleyicisi can yeniler.' },
  { en: 'Bless', tr: 'Kutsama', sev: 1, sinif: ['Rahip', 'Paladin'], odak: true, rituel: false, ozet: '3 müttefik 1 dakika boyunca saldırı zarlarına ve kurtarma atışlarına +1d4 ekler.' },
  { en: 'Guiding Bolt', tr: 'Kılavuz Işın', sev: 1, sinif: ['Rahip'], odak: false, rituel: false, ozet: '36 m menzilde 4d6 ışıldayan hasar ve hedefe yapılacak sonraki saldırıya avantaj.' },
  { en: 'Sleep', tr: 'Uyku', sev: 1, sinif: ['Büyücü', 'Ozan', 'Sihirbaz'], odak: false, rituel: false, ozet: '27 m içinde 5d8 can puanı toplamına kadar canlıyı 1 dakika uyutur.' },
  { en: 'Detect Magic', tr: 'Büyü Sezme', sev: 1, sinif: ['Büyücü', 'Rahip', 'Ozan', 'Druid', 'Paladin', 'Korucu', 'Sihirbaz'], odak: true, rituel: true, ozet: '10 dakika boyunca 9 m içindeki büyü varlığını ve okulunu sezer.' },
  { en: 'Identify', tr: 'Tanımlama', sev: 1, sinif: ['Büyücü', 'Ozan'], odak: false, rituel: true, ozet: 'Dokunulan büyülü eşyanın özelliklerini ve kullanım koşullarını ortaya çıkarır.' },
  { en: 'Burning Hands', tr: 'Yanan Eller', sev: 1, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '4,5 m koni içinde ÇEV kurtarması başarısızsa 3d6 ateş hasarı (başarılıda yarısı).' },
  { en: 'Thunderwave', tr: 'Gök Gürültüsü Dalgası', sev: 1, sinif: ['Büyücü', 'Ozan', 'Druid', 'Sihirbaz'], odak: false, rituel: false, ozet: '4,5 m küpte DAY kurtarması başarısızsa 2d8 gök gürültüsü hasarı ve 3 m itme.' },
  { en: 'Entangle', tr: 'Dolaştırma', sev: 1, sinif: ['Druid'], odak: true, rituel: false, ozet: '6 m karede sarmaşıklar çıkar; GÜÇ kurtarması başarısız olanlar kısıtlanır.' },
  { en: 'Faerie Fire', tr: 'Peri Ateşi', sev: 1, sinif: ['Ozan', 'Druid'], odak: true, rituel: false, ozet: '6 m küpte hedefleri ışıkla işaretler; görünmezliği bozar ve saldırılara avantaj verir.' },

  // 2. Seviye
  { en: 'Misty Step', tr: 'Sis Adımı', sev: 2, sinif: ['Büyücü', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: 'Ek eylemle görebildiğin 9 m içindeki boş bir noktaya ışınlanırsın.' },
  { en: 'Invisibility', tr: 'Görünmezlik', sev: 2, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: true, rituel: false, ozet: 'Dokunulan hedef 1 saat görünmez olur; saldırı veya büyü yapınca biter.' },
  { en: 'Hold Person', tr: 'Kişiyi Tutma', sev: 2, sinif: ['Büyücü', 'Rahip', 'Ozan', 'Druid', 'Sihirbaz', 'Büyübağlı'], odak: true, rituel: false, ozet: '18 m içindeki insansı BİL kurtarmasında başarısızsa felç olur.' },
  { en: 'Spiritual Weapon', tr: 'Ruhani Silah', sev: 2, sinif: ['Rahip'], odak: false, rituel: false, ozet: 'Ek eylemle 1 dakika süren uçan silah yaratır; 1d8 + büyü düzenleyicisi kuvvet hasarı.' },
  { en: 'Pass without Trace', tr: 'İz Bırakmadan Geçiş', sev: 2, sinif: ['Druid', 'Korucu'], odak: true, rituel: false, ozet: '9 m içindeki müttefiklere 1 saat boyunca Gizlilik testlerinde +10 bonus.' },
  { en: 'Web', tr: 'Örümcek Ağı', sev: 2, sinif: ['Büyücü', 'Sihirbaz'], odak: true, rituel: false, ozet: '6 m küpte yapışkan ağ örer; ÇEV kurtarması başarısız olanlar kısıtlanır.' },
  { en: 'Shatter', tr: 'Parçalama', sev: 2, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '3 m yarıçaplı kürede DAY kurtarması başarısızsa 3d8 gök gürültüsü hasarı.' },
  { en: 'Lesser Restoration', tr: 'Küçük Yenilenme', sev: 2, sinif: ['Rahip', 'Ozan', 'Druid', 'Paladin', 'Korucu'], odak: false, rituel: false, ozet: 'Dokunulan canlıdan bir hastalık ya da körlük, sağırlık, felç, zehirlenme durumunu kaldırır (can puanı yenilemez).' },

  // 3. Seviye
  { en: 'Fireball', tr: 'Ateş Topu', sev: 3, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '45 m menzil, 6 m yarıçaplı kürede ÇEV kurtarması başarısızsa 8d6 ateş hasarı.' },
  { en: 'Counterspell', tr: 'Karşı Büyü', sev: 3, sinif: ['Büyücü', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: 'Tepkiyle 18 m içinde yapılan 3. seviye ve altı bir büyüyü anında bozar.' },
  { en: 'Dispel Magic', tr: 'Büyü Bozma', sev: 3, sinif: ['Büyücü', 'Rahip', 'Ozan', 'Druid', 'Paladin', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '36 m içindeki bir hedefte bulunan 3. seviye ve altı büyü etkilerini sonlandırır.' },
  { en: 'Fly', tr: 'Uçuş', sev: 3, sinif: ['Büyücü', 'Sihirbaz', 'Büyübağlı'], odak: true, rituel: false, ozet: 'Dokunulan hedef 10 dakika boyunca 18 m uçuş hızı kazanır.' },
  { en: 'Haste', tr: 'Hız', sev: 3, sinif: ['Büyücü', 'Sihirbaz'], odak: true, rituel: false, ozet: 'Hız ikiye katlanır, +2 ZS, ÇEV kurtarmasına avantaj ve her tur fazladan bir eylem.' },
  { en: 'Revivify', tr: 'Diriltme', sev: 3, sinif: ['Rahip', 'Paladin'], odak: false, rituel: false, ozet: 'Son 1 dakika içinde ölmüş bir canlıyı 1 can puanıyla hayata döndürür (300 altınlık elmas).' },
  { en: 'Spirit Guardians', tr: 'Ruh Muhafızlar', sev: 3, sinif: ['Rahip'], odak: true, rituel: false, ozet: '4,5 m çevrende ruhlar döner; düşmanların hızı yarılanır ve BİL kurtarmasında 3d8 hasar alır.' },
  { en: 'Hypnotic Pattern', tr: 'Hipnotik Desen', sev: 3, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: true, rituel: false, ozet: '9 m küpte BİL kurtarması başarısız olan canlılar 1 dakika büyülenir ve etkisiz kalır.' },
  { en: 'Lightning Bolt', tr: 'Şimşek Oku', sev: 3, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '30 m uzunluğunda 1,5 m genişliğinde hatta ÇEV kurtarması başarısızsa 8d6 yıldırım hasarı.' },
  { en: 'Leomund\'s Tiny Hut', tr: 'Küçük Kubbe (Tiny Hut)', sev: 3, sinif: ['Büyücü', 'Ozan'], odak: false, rituel: true, ozet: '8 saat boyunca 9 canlıyı hava ve dış saldırılardan koruyan 3 m yarıçaplı kubbe kurar.' },
  { en: 'Sending', tr: 'Mesaj Gönderme', sev: 3, sinif: ['Büyücü', 'Rahip', 'Ozan'], odak: false, rituel: false, ozet: 'Tanıdığın bir canlıya mesafe sınırı olmadan 25 kelimelik zihinsel mesaj gönderir; anında yanıt alabilir.' },
  { en: 'Tongues', tr: 'Diller', sev: 3, sinif: ['Büyücü', 'Rahip', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '1 saat boyunca dokunulan canlı konuşulan her dili anlar ve herkes tarafından anlaşılır.' },
  { en: 'Speak with Dead', tr: 'Ölüyle Konuşma', sev: 3, sinif: ['Rahip', 'Ozan'], odak: false, rituel: false, ozet: 'Bir cesede 10 dakika içinde en fazla 5 soru sormanı sağlar; yalnızca yaşadığında bildiklerini yanıtlar.' },
  { en: 'Water Breathing', tr: 'Su Altında Nefes', sev: 3, sinif: ['Büyücü', 'Druid', 'Korucu', 'Sihirbaz'], odak: false, rituel: true, ozet: 'En fazla 10 canlı 24 saat boyunca su altında nefes alabilir.' },
  { en: 'Slow', tr: 'Yavaşlatma', sev: 3, sinif: ['Büyücü', 'Sihirbaz'], odak: true, rituel: false, ozet: 'En fazla 6 hedefin hızı yarılanır, -2 ZS ve ÇEV kurtarması, tepki alamaz.' },
  { en: 'Call Lightning', tr: 'Yıldırım Çağırma', sev: 3, sinif: ['Druid'], odak: true, rituel: false, ozet: '10 dakika boyunca her tur eylemle bir noktaya yıldırım indirir (ÇEV kurtarması, 3d10 yıldırım).' },

  // 4. Seviye (16 büyü)
  { en: 'Polymorph', tr: 'Biçim Değiştirme', sev: 4, sinif: ['Büyücü', 'Ozan', 'Druid', 'Sihirbaz'], odak: true, rituel: false, ozet: 'Hedefi 1 saat boyunca kendi seviyesine/CR\'sine kadar bir hayvana dönüştürür (isteksizse BİL kurtarması).' },
  { en: 'Dimension Door', tr: 'Boyut Kapısı', sev: 4, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '150 m içindeki bildiğin veya tarif ettiğin bir noktaya yanında 1 istekli canlıyla anında ışınlanırsın.' },
  { en: 'Greater Invisibility', tr: 'Büyük Görünmezlik', sev: 4, sinif: ['Büyücü', 'Ozan', 'Sihirbaz'], odak: true, rituel: false, ozet: '1 dakika görünmezlik sağlar; saldırı veya büyü yapılsa bile bozulmaz.' },
  { en: 'Banishment', tr: 'Sürgün', sev: 4, sinif: ['Büyücü', 'Rahip', 'Paladin', 'Sihirbaz', 'Büyübağlı'], odak: true, rituel: false, ozet: 'KAR kurtarmasında başarısız olan hedefi 1 dakika başka bir düzleme sürer.' },
  { en: 'Wall of Fire', tr: 'Ateş Duvarı', sev: 4, sinif: ['Büyücü', 'Druid', 'Sihirbaz'], odak: true, rituel: false, ozet: '18 m uzunluğunda alev duvarı örer; içinden geçen veya sıcak tarafında kalanlar 5d8 ateş hasarı alır.' },
  { en: 'Ice Storm', tr: 'Buz Fırtınası', sev: 4, sinif: ['Büyücü', 'Druid', 'Sihirbaz'], odak: false, rituel: false, ozet: '6 m yarıçaplı silindirde ÇEV kurtarması başarısızsa 2d8 ezici ve 4d6 soğuk hasarı; zemin zorlu arazi olur.' },
  { en: 'Blight', tr: 'Soldurma', sev: 4, sinif: ['Büyücü', 'Druid', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '9 m içindeki hedef DAY kurtarmasında başarısızsa 8d8 nekrotik hasar alır (bitkilere azami hasar).' },
  { en: 'Death Ward', tr: 'Ölüm Koruması', sev: 4, sinif: ['Rahip', 'Paladin'], odak: false, rituel: false, ozet: '8 saat boyunca hedef 0 CP\'ye düşecek olursa bunun yerine 1 CP\'de kalır.' },
  { en: 'Freedom of Movement', tr: 'Hareket Özgürlüğü', sev: 4, sinif: ['Rahip', 'Ozan', 'Druid', 'Korucu'], odak: false, rituel: false, ozet: '1 saat boyunca zorlu arazi, felç ve kısıtlama etkileri hedefi yavaşlatmaz.' },
  { en: 'Stoneskin', tr: 'Taş Deri', sev: 4, sinif: ['Büyücü', 'Druid', 'Korucu', 'Sihirbaz'], odak: true, rituel: false, ozet: '1 saat boyunca büyüsüz ezici, delici ve kesici hasarlara direnç verir.' },
  { en: 'Confusion', tr: 'Kafa Karışıklığı', sev: 4, sinif: ['Büyücü', 'Ozan', 'Druid', 'Sihirbaz'], odak: true, rituel: false, ozet: '3 m yarıçapta BİL kurtarması başarısız olan hedefler her tur rastgele davranır.' },
  { en: 'Locate Creature', tr: 'Canlı Bulma', sev: 4, sinif: ['Büyücü', 'Rahip', 'Ozan', 'Druid', 'Paladin', 'Korucu'], odak: true, rituel: false, ozet: '300 m içindeki tanıdık bir canlının veya türün yönünü 1 saat boyunca sezmeni sağlar.' },
  { en: 'Arcane Eye', tr: 'Gizemli Göz', sev: 4, sinif: ['Büyücü'], odak: true, rituel: false, ozet: '1 saat boyunca yönlendirebildiğin görünmez, karanlık görüşlü bir keşif gözü yaratır.' },
  { en: 'Black Tentacles', tr: 'Kara Dokunaçlar', sev: 4, sinif: ['Büyücü'], odak: true, rituel: false, ozet: '6 m karede dokunaçlar çıkar; ÇEV kurtarması başarısız olanlar kısıtlanır ve 3d6 ezici hasar alır.' },
  { en: 'Divination', tr: 'Kehanet', sev: 4, sinif: ['Rahip', 'Druid'], odak: false, rituel: true, ozet: 'Gelecek 7 gün içindeki belirli bir eylem hakkında kısa ve doğru bir işaret alırsın.' },
  { en: 'Conjure Woodland Beings', tr: 'Orman Varlıkları Çağırma', sev: 4, sinif: ['Druid', 'Korucu'], odak: true, rituel: false, ozet: '1 saat boyunca sana yardım eden peri varlıkları çağırır.' },

  // 5. Seviye (16 büyü)
  { en: 'Cone of Cold', tr: 'Soğuk Konisi', sev: 5, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '18 m koni içinde DAY kurtarması başarısızsa 8d8 soğuk hasarı (başarılıda yarısı).' },
  { en: 'Hold Monster', tr: 'Canavarı Tutma', sev: 5, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: true, rituel: false, ozet: '27 m içindeki herhangi bir canlı (ölümsüz hariç) BİL kurtarmasında başarısızsa felç olur.' },
  { en: 'Greater Restoration', tr: 'Büyük İyileştirme', sev: 5, sinif: ['Rahip', 'Ozan', 'Druid'], odak: false, rituel: false, ozet: 'Büyülenme, taşlaşma, lanet, yetenek düşüşü veya yorgunluk düzeyini kaldırır (100 altınlık elmas tozu).' },
  { en: 'Raise Dead', tr: 'Ölüyü Diriltme', sev: 5, sinif: ['Rahip', 'Ozan', 'Paladin'], odak: false, rituel: false, ozet: 'Son 10 gün içinde ölmüş bir canlıyı 1 CP ile hayata döndürür (500 altınlık elmas).' },
  { en: 'Mass Cure Wounds', tr: 'Toplu Yara İyileştirme', sev: 5, sinif: ['Rahip', 'Ozan', 'Druid'], odak: false, rituel: false, ozet: '9 m yarıçaptaki en fazla 6 canlıya 3d8 + büyü düzenleyicisi kadar can yeniler.' },
  { en: 'Wall of Force', tr: 'Kuvvet Duvarı', sev: 5, sinif: ['Büyücü'], odak: true, rituel: false, ozet: '10 dakika boyunca fiziksel olarak yıkılamayan görünmez kuvvet duvarı veya kubbe oluşturur.' },
  { en: 'Wall of Stone', tr: 'Taş Duvar', sev: 5, sinif: ['Büyücü', 'Druid', 'Sihirbaz'], odak: true, rituel: false, ozet: '10 dakika odaklanılırsa kalıcı hale gelen gerçek taş paneller yükseltir.' },
  { en: 'Telekinesis', tr: 'Telekinezi', sev: 5, sinif: ['Büyücü', 'Sihirbaz'], odak: true, rituel: false, ozet: '10 dakika boyunca 450 kg\'a kadar nesneleri veya canlıları zihin gücüyle 9 m hareket ettirir.' },
  { en: 'Teleportation Circle', tr: 'Işınlanma Çemberi', sev: 5, sinif: ['Büyücü', 'Ozan', 'Sihirbaz'], odak: false, rituel: false, ozet: '1 tur boyunca mührünü bildiğin kalıcı bir ışınlanma çemberine açılan geçit kurar.' },
  { en: 'Scrying', tr: 'Uzaktan Gözetleme', sev: 5, sinif: ['Büyücü', 'Rahip', 'Ozan', 'Druid', 'Büyübağlı'], odak: true, rituel: false, ozet: '10 dakika boyunca aynı düzlemdeki bir canlıyı veya yeri görünmez sensörle izlersin (BİL kurtarması).' },
  { en: 'Animate Objects', tr: 'Nesneleri Canlandırma', sev: 5, sinif: ['Büyücü', 'Ozan', 'Sihirbaz'], odak: true, rituel: false, ozet: '1 dakika boyunca en fazla 10 büyüsüz nesneyi canlandırıp emrinle saldırtırsın.' },
  { en: 'Cloudkill', tr: 'Ölüm Bulutu', sev: 5, sinif: ['Büyücü', 'Sihirbaz'], odak: true, rituel: false, ozet: '6 m yarıçaplı zehirli sis oluşturur; içindekiler DAY kurtarmasında 5d8 zehir hasarı alır.' },
  { en: 'Dominate Person', tr: 'Kişiye Hükmetme', sev: 5, sinif: ['Büyücü', 'Ozan', 'Sihirbaz'], odak: true, rituel: false, ozet: '18 m içindeki insansı BİL kurtarmasında başarısızsa 1 dakika telepatik komutlarına uyar.' },
  { en: 'Flame Strike', tr: 'Alev Sütunu', sev: 5, sinif: ['Rahip'], odak: false, rituel: false, ozet: '3 m yarıçaplı göksel alev sütunu: ÇEV kurtarması başarısızsa 4d6 ateş ve 4d6 ışıldayan hasar.' },
  { en: 'Legend Lore', tr: 'Efsane Bilgisi', sev: 5, sinif: ['Büyücü', 'Rahip', 'Ozan'], odak: false, rituel: false, ozet: 'Ünlü bir kişi, yer veya büyülü nesne hakkında unutulmuş hikâyeleri ve gerçekleri ortaya çıkarır.' },
  { en: 'Modify Memory', tr: 'Hafıza Değiştirme', sev: 5, sinif: ['Büyücü', 'Ozan'], odak: true, rituel: false, ozet: 'BİL kurtarmasında başarısız olan hedefin son 24 saatteki 10 dakikalık bir anısını değiştirir.' },

  // 6. Seviye (12 büyü)
  { en: 'Chain Lightning', tr: 'Zincirleme Yıldırım', sev: 6, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '45 m içindeki bir hedefe ve çevresindeki 3 hedefe daha sıçrayan 10d8 yıldırım hasarı (ÇEV kurtarması).' },
  { en: 'Disintegrate', tr: 'Parçalama', sev: 6, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: 'Yeşil ışın ÇEV kurtarmasını geçemeyene 10d6+40 kuvvet hasarı verir; 0 CP\'de hedef toza dönüşür.' },
  { en: 'Heal', tr: 'Tam Şifa', sev: 6, sinif: ['Rahip', 'Druid'], odak: false, rituel: false, ozet: '18 m içindeki bir canlıya anında 70 CP iyileştirir ve körlük, sağırlık ile hastalıkları bitirir.' },
  { en: 'Heroes\' Feast', tr: 'Kahramanlar Şöleni', sev: 6, sinif: ['Rahip', 'Druid'], odak: false, rituel: false, ozet: '12 canlıya 24 saat boyunca zehir/korku bağışıklığı, BİL kurtarma avantajı ve +2d10 azami CP verir.' },
  { en: 'Globe of Invulnerability', tr: 'Dokunulmazlık Küresi', sev: 6, sinif: ['Büyücü', 'Sihirbaz'], odak: true, rituel: false, ozet: '3 m yarıçaplı küre içindekileri 5. seviye ve altı tüm büyülerden korur.' },
  { en: 'Sunbeam', tr: 'Güneş Işını', sev: 6, sinif: ['Büyücü', 'Druid', 'Sihirbaz'], odak: true, rituel: false, ozet: '18 m çizgide DAY kurtarması başarısızsa 6d8 ışıldayan hasar ve 1 tur körlük; her tur yinelenebilir.' },
  { en: 'True Seeing', tr: 'Gerçek Görme', sev: 6, sinif: ['Büyücü', 'Rahip', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '1 saat boyunca 36 m gerçek görme (truesight): görünmezleri, yanılsamaları ve gizli kapıları görür.' },
  { en: 'Wall of Ice', tr: 'Buz Duvarı', sev: 6, sinif: ['Büyücü'], odak: true, rituel: false, ozet: 'Kalın buz duvarı veya kubbe oluşturur; kırıldığında içinden geçenler soğuk hasarı alır.' },
  { en: 'Wind Walk', tr: 'Rüzgâr Yürüyüşü', sev: 6, sinif: ['Druid'], odak: false, rituel: false, ozet: '10 müttefiki 8 saat boyunca 90 m uçma hızına sahip bulut biçimine dönüştürür.' },
  { en: 'Word of Recall', tr: 'Dönüş Sözü', sev: 6, sinif: ['Rahip'], odak: false, rituel: false, ozet: 'Seni ve 5 müttefikini önceden belirlenmiş güvenli tapınağa anında ışınlar.' },
  { en: 'Mass Suggestion', tr: 'Toplu Telkin', sev: 6, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '18 m içindeki en fazla 12 canlıya 24 saat süren makul bir davranış telkin eder (BİL kurtarması).' },
  { en: 'Harm', tr: 'Ağır Yara', sev: 6, sinif: ['Rahip'], odak: false, rituel: false, ozet: '18 m içindeki hedef DAY kurtarmasında 14d6 nekrotik hasar alır (en az 1 CP bırakır).' },

  // 7. Seviye (10 büyü)
  { en: 'Teleport', tr: 'Işınlanma', sev: 7, sinif: ['Büyücü', 'Ozan', 'Sihirbaz'], odak: false, rituel: false, ozet: 'Seni ve 8 gönüllü canlıyı aynı düzlemdeki bilinen herhangi bir konuma anında taşır.' },
  { en: 'Plane Shift', tr: 'Düzlem Geçişi', sev: 7, sinif: ['Büyücü', 'Rahip', 'Druid', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: 'Seni ve en fazla 8 canlıyı başka bir varoluş düzlemine geçirir.' },
  { en: 'Forcecage', tr: 'Kuvvet Kafesi', sev: 7, sinif: ['Büyücü', 'Ozan', 'Büyübağlı'], odak: false, rituel: false, ozet: '1 saat boyunca odaklanma gerektirmeyen, fiziksel olarak aşılamaz görünmez kafes oluşturur.' },
  { en: 'Finger of Death', tr: 'Ölüm Parmağı', sev: 7, sinif: ['Büyücü', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '18 m içindeki hedef DAY kurtarmasında 7d8+30 nekrotik hasar alır.' },
  { en: 'Fire Storm', tr: 'Ateş Fırtınası', sev: 7, sinif: ['Rahip', 'Druid', 'Sihirbaz'], odak: false, rituel: false, ozet: 'On adet 3 m\'lik küp alanda ÇEV kurtarması başarısızsa 7d10 ateş hasarı.' },
  { en: 'Resurrection', tr: 'Diriliş', sev: 7, sinif: ['Rahip', 'Ozan'], odak: false, rituel: false, ozet: 'En fazla 100 yıl önce ölmüş (yaşlılık hariç) bir canlıyı tam canla geri döndürür (1.000 altınlık elmas).' },
  { en: 'Reverse Gravity', tr: 'Yerçekimini Tersine Çevirme', sev: 7, sinif: ['Büyücü', 'Druid', 'Sihirbaz'], odak: true, rituel: false, ozet: '15 m yarıçaplı silindirde yerçekimi tersine döner; sabitlenmeyen her şey 30 m yukarı düşer.' },
  { en: 'Prismatic Spray', tr: 'Prizmatik Saçılım', sev: 7, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '18 m koni içinde her hedefe rastgele renkli 10d6 element hasarı veya özel etki uygular.' },
  { en: 'Etherealness', tr: 'Eterik Geçiş', sev: 7, sinif: ['Büyücü', 'Rahip', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '8 saat boyunca Eterik Düzlem\'e geçerek duvarların içinden görünmezce ilerlersin.' },
  { en: 'Simulacrum', tr: 'Kopya Beden', sev: 7, sinif: ['Büyücü'], odak: false, rituel: false, ozet: 'Kar ve buzdan bir canlının yarı canlı, emirlerine uyan büyülü bir kopyasını yaratır.' },

  // 8. Seviye (10 büyü)
  { en: 'Antimagic Field', tr: 'Büyüsüzlük Alanı', sev: 8, sinif: ['Büyücü', 'Rahip'], odak: true, rituel: false, ozet: '3 m yarıçaplı kürede 1 saat boyunca tüm büyüler ve büyülü eşyalar geçici olarak işlevsizleşir.' },
  { en: 'Dominate Monster', tr: 'Canavara Hükmetme', sev: 8, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: true, rituel: false, ozet: '18 m içindeki herhangi bir canlı BİL kurtarmasında başarısızsa 1 saat emirlerine uyar.' },
  { en: 'Earthquake', tr: 'Deprem', sev: 8, sinif: ['Rahip', 'Druid', 'Sihirbaz'], odak: true, rituel: false, ozet: '30 m yarıçapta şiddetli sarsıntı, yarıklar ve yapılara ağır yıkım hasarı verir.' },
  { en: 'Feeblemind', tr: 'Zihin Köreltme', sev: 8, sinif: ['Büyücü', 'Ozan', 'Druid', 'Büyübağlı'], odak: false, rituel: false, ozet: '45 m içindeki hedef 4d6 psişik hasar alır; ZEK kurtarması başarısızsa ZEK ve KAR 1\'e düşer.' },
  { en: 'Holy Aura', tr: 'Kutsal Hale', sev: 8, sinif: ['Rahip'], odak: true, rituel: false, ozet: '9 m içindeki müttefiklere tüm kurtarma atışlarında avantaj, düşman saldırılarına dezavantaj verir.' },
  { en: 'Maze', tr: 'Labirent', sev: 8, sinif: ['Büyücü'], odak: true, rituel: false, ozet: 'Hedefi kurtarma atışı olmadan 10 dakika boyunca boyutlararası labirente hapseder (ZD 20 ZEK ile çıkılır).' },
  { en: 'Mind Blank', tr: 'Zihin Kalkanı', sev: 8, sinif: ['Büyücü', 'Ozan'], odak: false, rituel: false, ozet: '24 saat boyunca psişik hasara, zihin okumaya, büyülenmeye ve kehanet büyülerine tam bağışıklık.' },
  { en: 'Power Word Stun', tr: 'Güç Sözü: Sersemlet', sev: 8, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '150 veya daha az CP\'ye sahip hedef kurtarma atışı olmadan sersemler (tur sonu DAY kurtarması).' },
  { en: 'Sunburst', tr: 'Güneş Patlaması', sev: 8, sinif: ['Büyücü', 'Druid', 'Sihirbaz'], odak: false, rituel: false, ozet: '18 m yarıçapta DAY kurtarması başarısızsa 12d6 ışıldayan hasar ve 1 dakika körlük.' },
  { en: 'Clone', tr: 'Yedek Beden', sev: 8, sinif: ['Büyücü'], odak: false, rituel: false, ozet: 'Mühürlü kapta 120 günde olgunlaşan bir yedek beden yetiştirir; ölüm anında ruh ona geçer.' },

  // 9. Seviye (8 büyü)
  { en: 'Wish', tr: 'Dilek', sev: 9, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '8. seviye ve altı herhangi bir büyüyü anında kopyalar veya gerçekliği yeniden şekillendirir.' },
  { en: 'Meteor Swarm', tr: 'Meteor Yağmuru', sev: 9, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: 'Dört ayrı 12 m yarıçaplı noktaya meteor düşer; ÇEV kurtarmasında 20d6 ateş + 20d6 ezici hasar.' },
  { en: 'Power Word Kill', tr: 'Güç Sözü: Ölüm', sev: 9, sinif: ['Büyücü', 'Ozan', 'Sihirbaz', 'Büyübağlı'], odak: false, rituel: false, ozet: '18 m içinde 100 veya daha az CP\'ye sahip hedef kurtarma atışı olmadan anında ölür.' },
  { en: 'Time Stop', tr: 'Zamanı Durdurma', sev: 9, sinif: ['Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: 'Başkalarına zarar vermeden art arda 1d4+1 tur boyunca tek başına eylem yaparsın.' },
  { en: 'True Resurrection', tr: 'Gerçek Diriliş', sev: 9, sinif: ['Rahip', 'Druid'], odak: false, rituel: false, ozet: '200 yıl içinde ölmüş canlıyı bedeni olmasa bile tam sağlığıyla geri döndürür (25.000 altınlık elmas).' },
  { en: 'Foresight', tr: 'Öngörü', sev: 9, sinif: ['Büyücü', 'Ozan', 'Druid', 'Büyübağlı'], odak: false, rituel: false, ozet: '8 saat boyunca gafil avlanamazsın; tüm saldırı, yetenek ve kurtarma atışların avantajlı olur.' },
  { en: 'Gate', tr: 'Boyut Kapısı', sev: 9, sinif: ['Büyücü', 'Rahip', 'Sihirbaz'], odak: true, rituel: false, ozet: '1 dakika boyunca başka bir düzleme doğrudan açılan büyük bir geçit kurar.' },
  { en: 'Mass Heal', tr: 'Toplu Tam Şifa', sev: 9, sinif: ['Rahip'], odak: false, rituel: false, ozet: '18 m içindeki dilediğin müttefikler arasında toplam 700 CP iyileştirme dağıtır ve hastalıkları giderir.' },
  // Druid ve Büyübağlı için eklenenler (SRD 5.1)
  { en: 'Druidcraft', tr: 'Druid Sanatı', sev: 0, sinif: ['Druid'], odak: false, rituel: false, ozet: '9 m içinde küçük bir doğa etkisi: ertesi günün hava tahmini, bir çiçeği açtırmak, zararsız duyusal bir belirti ya da mum, meşale ve küçük kamp ateşini yakıp söndürmek.' },
  { en: 'Mending', tr: 'Onarım', sev: 0, sinif: ['Büyücü', 'Druid', 'Ozan', 'Rahip', 'Sihirbaz'], odak: false, rituel: false, ozet: 'Dokunulan nesnedeki tek bir kırık ya da yırtığı (en fazla 30 cm) iz bırakmadan onarır; büyüsünü geri getirmez.' },
  { en: 'Poison Spray', tr: 'Zehir Püskürtmesi', sev: 0, sinif: ['Büyübağlı', 'Büyücü', 'Druid', 'Sihirbaz'], odak: false, rituel: false, ozet: '3 m içinde görebildiğin yaratık DAY kurtarması yapar; başarısızsa 1d12 zehir hasarı (seviyeyle artar).' },
  { en: 'Produce Flame', tr: 'Alev Üretimi', sev: 0, sinif: ['Druid'], odak: false, rituel: false, ozet: 'Elinde 10 dakika yanan bir alev belirir (3 m parlak, 3 m loş ışık); 9 m içindeki hedefe büyü saldırısıyla fırlatırsan isabette 1d8 ateş hasarı verir.' },
  { en: 'Resistance', tr: 'Direnç', sev: 0, sinif: ['Druid', 'Rahip'], odak: true, rituel: false, ozet: 'Dokunduğun gönüllü yaratık, seçtiği bir kurtarma zarına d4 ekleyebilir (tek kullanım, en çok 1 dakika).' },
  { en: 'Shillelagh', tr: 'Sopa Büyüsü', sev: 0, sinif: ['Druid'], odak: false, rituel: false, ozet: 'Elindeki sopa ya da değneğin zarı d8 olur, büyülü sayılır ve saldırı ile hasarda GÜÇ yerine büyü yeteneğin kullanılır (1 dakika).' },
  { en: 'Animal Friendship', tr: 'Hayvan Dostluğu', sev: 1, sinif: ['Druid', 'Korucu', 'Ozan'], odak: false, rituel: false, ozet: '9 m içinde Zekâsı 3 ya da altı olan bir canavar (hayvan) BİL kurtarmasında başarısızsa 24 saat boyunca seni dost bilir.' },
  { en: 'Charm Person', tr: 'İnsan Büyüleme', sev: 1, sinif: ['Büyübağlı', 'Büyücü', 'Druid', 'Ozan', 'Sihirbaz'], odak: false, rituel: false, ozet: '9 m içindeki bir insansı BİL kurtarması yapar (siz savaşıyorsanız avantajla); başarısızsa 1 saat seni dost bilir, büyü bitince büyülendiğini anlar.' },
  { en: 'Create or Destroy Water', tr: 'Su Yarat ya da Yok Et', sev: 1, sinif: ['Druid', 'Rahip'], odak: false, rituel: false, ozet: '9 m içinde yaklaşık 38 litre temiz su yaratır ya da yok eder; istersen 9 m\'lik küp alana yağmur yağdırır ya da oradaki sisi dağıtır.' },
  { en: 'Detect Poison and Disease', tr: 'Zehir ve Hastalık Sezme', sev: 1, sinif: ['Druid', 'Korucu', 'Paladin', 'Rahip'], odak: true, rituel: true, ozet: '10 dakika boyunca (konsantrasyon, ritüel) 9 m içindeki zehirleri, zehirli yaratıkları ve hastalıkları ve türlerini sezersin.' },
  { en: 'Fog Cloud', tr: 'Sis Bulutu', sev: 1, sinif: ['Büyücü', 'Druid', 'Korucu', 'Sihirbaz'], odak: true, rituel: false, ozet: '36 m içinde 6 m yarıçaplı bir sis küresi yaratır; alan görüşü ağır biçimde kapatır (1 saat, konsantrasyon).' },
  { en: 'Goodberry', tr: 'Hayırlı Meyve', sev: 1, sinif: ['Druid', 'Korucu'], odak: false, rituel: false, ozet: 'On adede kadar büyülü meyve belirir; her biri yenince 1 can puanı yeniler ve bir günlük besin sağlar, 24 saatte etkisini yitirir.' },
  { en: 'Jump', tr: 'Zıplama', sev: 1, sinif: ['Büyücü', 'Druid', 'Korucu', 'Sihirbaz'], odak: false, rituel: false, ozet: 'Dokunduğun yaratığın zıplama mesafesi 1 dakika boyunca üç katına çıkar.' },
  { en: 'Longstrider', tr: 'Uzun Adım', sev: 1, sinif: ['Büyücü', 'Druid', 'Korucu', 'Ozan'], odak: false, rituel: false, ozet: 'Dokunduğun yaratığın hızı 1 saat boyunca 3 m artar.' },
  { en: 'Purify Food and Drink', tr: 'Yiyecek ve İçeceği Arındırma', sev: 1, sinif: ['Druid', 'Paladin', 'Rahip'], odak: false, rituel: true, ozet: '1,5 m yarıçaplı alandaki büyülü olmayan yiyecek ve içeceği zehir ve hastalıktan arındırır (ritüel).' },
  { en: 'Speak with Animals', tr: 'Hayvanlarla Konuşma', sev: 1, sinif: ['Druid', 'Korucu', 'Ozan'], odak: false, rituel: true, ozet: '10 dakika boyunca (ritüel) canavarlarla (hayvanlarla) anlaşırsın; yakın çevre ve gördükleri şeyler hakkında bilgi verebilirler.' },
  { en: 'Chill Touch', tr: 'Ölüm Soğuğu', sev: 0, sinif: ['Büyübağlı', 'Büyücü', 'Sihirbaz'], odak: false, rituel: false, ozet: '36 m menzilde büyü saldırısı; isabette 1d8 ölüm (necrotic) hasarı verir ve hedef bir sonraki turuna kadar can puanı yenileyemez (seviyeyle artar).' },
  { en: 'True Strike', tr: 'İsabetli Vuruş', sev: 0, sinif: ['Büyübağlı', 'Büyücü', 'Ozan', 'Sihirbaz'], odak: true, rituel: false, ozet: '9 m içindeki bir hedefe odaklanırsın; sonraki turunda ona ilk saldırı zarını avantajla atarsın (konsantrasyon, 1 tur).' },
  { en: 'Comprehend Languages', tr: 'Dilleri Anlama', sev: 1, sinif: ['Büyübağlı', 'Büyücü', 'Ozan', 'Sihirbaz'], odak: false, rituel: true, ozet: '1 saat boyunca (ritüel) duyduğun her konuşma dilini ve dokunduğun yazıyı anlarsın; şifreli metinleri çözmez.' },
  { en: 'Expeditious Retreat', tr: 'Hızlı Geri Çekilme', sev: 1, sinif: ['Büyübağlı', 'Büyücü', 'Sihirbaz'], odak: true, rituel: false, ozet: '10 dakika boyunca (konsantrasyon) her turunda ek eylemle (bonus eylem) Koşma (Dash) yapabilirsin.' },
  { en: 'Hellish Rebuke', tr: 'Cehennem Cezası', sev: 1, sinif: ['Büyübağlı'], odak: false, rituel: false, ozet: 'Sana hasar veren yaratık (18 m içinde, reaksiyon) ÇEV kurtarması yapar; başarısızsa 2d10 ateş hasarı, başarırsa yarısı.' },
  { en: 'Illusory Script', tr: 'Sahte Yazı', sev: 1, sinif: ['Büyübağlı', 'Büyücü', 'Ozan'], odak: false, rituel: true, ozet: 'Yazdığın yazı, seçtiklerin dışındaki herkese anlaşılmaz ya da başka bir mesaj gibi görünür (10 gün, ritüel).' },
  { en: 'Protection from Evil and Good', tr: 'Kötülükten ve İyilikten Korunma', sev: 1, sinif: ['Büyübağlı', 'Büyücü', 'Paladin', 'Rahip'], odak: true, rituel: false, ozet: 'Dokunduğun gönüllü yaratığa karşı sapkınlar, göksel varlıklar, elementaller, periler, iblisler ve ölümsüzler dezavantajla saldırır; yaratık onlar tarafından büyülenemez, korkutulamaz, ele geçirilemez (10 dakika, konsantrasyon).' },
  { en: 'Unseen Servant', tr: 'Görünmez Hizmetkâr', sev: 1, sinif: ['Büyübağlı', 'Büyücü', 'Ozan'], odak: false, rituel: true, ozet: '18 m içinde 1 saatliğine (ritüel) basit işler yapan görünmez, akılsız bir güç yaratır: ZS 10, 1 CP, saldıramaz, 4,5 m hareket edip nesnelerle etkileşir.' },
];

const KATLA = { ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' };
const duzelt = (s) => String(s ?? '').replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => KATLA[c]).toLowerCase().trim();

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function suz({ sorgu = '', seviye = 'hepsi', sinif = 'Tümü', odak = false, rituel = false } = {}) {
  const q = duzelt(sorgu);
  return BUYULER.filter((b) => {
    if (seviye !== 'hepsi' && b.sev !== Number(seviye)) return false;
    if (sinif && sinif !== 'Tümü' && !b.sinif.includes(sinif)) return false;
    if (odak && !b.odak) return false;
    if (rituel && !b.rituel) return false;
    if (!q) return true;
    return duzelt(`${b.en} ${b.tr} ${b.ozet} ${b.sinif.join(' ')}`).includes(q);
  });
}

const zarla = (metin, ad) => esc(metin).replace(/\b(\d*d(?:4|6|8|10|12|20|100)(?:\s*[+-]\s*\d+)?)\b/gi, (_, z) => `<button type="button" class="hz-chip" data-hz-zar="${z.replace(/\s+/g, '')}" data-hz-ad="${esc(ad)}">${z}</button>`);

export function buyuSatirHtml(b, secili = false) {
  const etiket = [b.sev === 0 ? 'Küçük büyü' : `${b.sev}. seviye`, b.odak ? 'Odaklanma' : '', b.rituel ? 'Ritüel' : ''].filter(Boolean).join(' · ');
  const etiketBtn = secili ? `${b.tr} sepetten çıkar` : `${b.tr} sepete ekle`;
  return `<li class="bu-satir${secili ? ' is-secili' : ''}" data-kitap="${esc(b.en)}" role="button" tabindex="0" aria-pressed="${secili ? 'true' : 'false'}"><span class="rows__name">${esc(b.tr)} <span class="muted">(${esc(b.en)})</span></span><p>${zarla(b.ozet, b.tr)} <span class="muted">${esc(b.sinif.join(', '))} · ${esc(etiket)}</span></p><span class="rows__value"><button type="button" class="bu-sepet-btn${secili ? ' is-secili' : ''}" data-kitap="${esc(b.en)}" title="${esc(secili ? 'Sepetten çıkar' : 'Sepete ekle')}" aria-label="${esc(etiketBtn)}">${secili ? '🛒 ✓' : '🛒'}</button></span></li>`;
}

export function buyuKitabiHtml(seciliAdlar) {
  const secilenler = BUYULER.filter((b) => seciliAdlar.includes(b.en)).sort((a, b) => a.sev - b.sev || a.tr.localeCompare(b.tr, 'tr'));
  return `<article class="rapor" id="buyu-kitabim">
<h2>Büyü Listem (${secilenler.length} büyü)</h2>
${secilenler.length ? secilenler.map((b) => `<p><b>${esc(b.tr)} (${esc(b.en)})</b> — <i>${b.sev === 0 ? 'Küçük büyü' : b.sev + '. seviye'}${b.odak ? ', Odaklanma' : ''}${b.rituel ? ', Ritüel' : ''}</i><br>${zarla(b.ozet, b.tr)}</p>`).join('') : '<p>Soldaki herhangi bir büyüye tıklayarak listene ve üstteki Sepete ekleyebilirsin; ardından tek tıkla A4 yazdır veya Discord\'a kopyala.</p>'}
</article>`;
}
