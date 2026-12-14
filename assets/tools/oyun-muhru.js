import { pul } from './oyun-masasi.js';

// İlk üç simge hikâyedeki sırayı, son üçü çemberin diğer yuvalarını belirler.
export const MUHURLER = {
  'kis-hani/giris': {
    ad: 'Kırağı anahtarı', simge: 'anahtar', dizi: ['kilit','ates','iz','saat','kapi','fener'],
    iz: ['Islık nereden geldi?', 'Hancı anahtarı neyle ısıttı?', 'Karda kendinden ne buldu?'],
    acildi: 'Anahtarın dişlerindeki buz eridi. Bu kez ıslık kesildi.',
  },
  'kayip-muhur/giris': {
    ad: 'Mumlu iplik', simge: 'ferman', dizi: ['canta','kilit','iz','sikke','tac','terazi'],
    iz: ['Kâtip, ulağın hangi eşyasını dikmişti?', 'Kâtibin kapısını ne koruyordu?', 'Kerim Ağa eşikte ne bıraktı?'],
    acildi: 'Mumdaki çizgi artık seçiliyor. Eşikteki tabanın aynısı.',
  },
  'kizkalesi/giris': {
    ad: 'Zümrüt pul', simge: 'tilsim', dizi: ['fener','sikke','yilan','kalp','kalkan','tuy'],
    iz: ['Suyun altında hangi ışık yandı?', 'Yolcu dönüş için ne verdi?', 'Balıkçının küreğine ne sarıldı?'],
    acildi: 'Pul avucunda ısındı. Sisin içinden bir anlığına kıyı göründü.',
  },
  'bozkir/giris': {
    ad: 'Gümüş nal', simge: 'nal', dizi: ['damla','iz','nal','anahtar','fener','kitap'],
    iz: ['Tulumlardaki içeceği bul.', 'Tulpar’ı ele veren neydi?', 'Topallayan Tulpar’ın toynağında parlayan ne?'],
    acildi: 'Toprağa kulağını dayadığında aksayan bir dörtnal duyuyorsun.',
  },
  'pf2e-kopru/giris': {
    ad: 'Köprü perçini', simge: 'cark', dizi: ['duduk','cark','sikke','harita','ay','saat'],
    iz: ['Öncü hangi aletle işaret verirdi?', 'Köprünün ustasını simgeleyen metal düzeneği bul.', 'Ustaların yarım kalan payı neydi?'],
    acildi: 'Perçindeki küçük damga, kervanın hesabını kimin tuttuğunu gösteriyor.',
  },
  'fate-galata/giris': {
    ad: 'Kayıp yıldız', simge: 'yildiz', dizi: ['saat','yildiz','sikke','fener','kapi','telsiz'],
    iz: ['Levon’un elinden hangi eşya gitti?', 'Pirinç gökte hangisi eksik?', 'Eksik yıldızı yerine koymak için ne ödenmeliydi?'],
    acildi: 'Pirinç gök döndü. Yıldızın boş bıraktığı yer bir adres çizdi.',
  },
  'cthulhu-fener/giris': {
    ad: 'Sekiz saniyelik yankı', simge: 'telsiz', dizi: ['telsiz','saat','kapi','kamera','sise','kitap'],
    iz: ['Nevin ikinci sesi nereden aldı?', 'İstasyonda ne durdu?', 'Öteki ses neyin açılmasını istiyor?'],
    acildi: 'Cızırtının içinden sekiz saniye sonrasını duyuyorsun.',
  },
  'vampire-beyoglu/giris': {
    ad: 'Kayıp negatif', simge: 'kamera', dizi: ['kamera','ferman','maske','cark','ekmek','fener'],
    iz: ['Boşluğu yakalayan aygıtı bul.', 'Mert hangi kanıtı çoğalttı? Kâğıt simgesini seç.', 'Başkasının adıyla konuşanın yüzüne ne takarsın?'],
    acildi: 'Işığa tutunca camda ikinci bir yüz beliriyor. Arayanın kim olduğunu biliyorsun.',
  },
  'han-kuryesi': {
    ad: 'Kırlangıç mührü', simge: 'tuy', dizi: ['canta','ferman','yuzuk','sikke','saat','kilit'],
    iz: ['Muhafız neyi almak istiyor?', 'Üç isim nereye yazılmış?', 'Muhafızın elindeki eşya neydi?'],
    acildi: 'İdil avucuna bir tüy çizdi. “Bir baloda üç vuruş duyarsan bu işareti göster.”',
    donus: 'gece-sarayi', yanki: 'İdil elindeki tüyü görünce yere üç kez vurdu. Aşağıdan aynı ritimle cevap geldi. “Babam hâlâ hayatta!”',
  },
  'gece-nobeti': {
    ad: 'Çift gölge', simge: 'ay', dizi: ['iz','fener','ay','cark','saat','sikke'],
    iz: ['İzcinin karda geride bıraktığını bul.', 'Nara hangi ışığı söndürdü?', 'Geriye hangi ışık kaldı?'],
    acildi: 'Gölgelerden biri ayağına tutundu. Nara, “Mezarlığa kadar peşimizi bırakmaz,” diyor.',
    donus: 'kemik-bekci', yanki: 'İkinci gölgen bekçinin önünde diz çöktü. Nara, “Şimdi hatırladım, kapıda beni bekleyen kız kardeşimdi,” diye fısıldadı.',
  },
  'antik-vadi': {
    ad: 'Pınar taşı', simge: 'sise', dizi: ['ates','ekmek','damla','maske','kapi','telsiz'],
    iz: ['Dün vadide ne yakmışsınız?', 'Asra yola çıkmadan neyi saydı?', 'Çaydanlıkta ne kaynıyor?'],
    acildi: 'Çaydanlığın dibinden küçük bir taş düştü. Taşın içinde altı kişilik bir sofra var.',
    donus: 'tuhaf-ev', yanki: 'Asra taşı masaya bıraktı. Aynadaki altıncı kişi el salladı. “O benim. Vadide kalmışım.”',
  },
  'seytan-gecidi': {
    ad: 'Eşik rünü', simge: 'kapi', dizi: ['fener','kapi','anahtar','sikke','tuy','saat'],
    iz: ['Neva hangi ışığı yana tutmanı istedi?', 'İki yönde okunan yazı neyin üzerindeydi?', 'Tozun içinde neyin şekli belirdi?'],
    acildi: 'Rün bileğine geçti. Neva gülümsedi. “Artık yanına gelemeyeceğim kadar uzak bir yer yok.”',
    donus: 'dar-gecit-savasi', yanki: 'Bileğindeki rün parladı. Neva taşların arasından elini uzattı. “Kapının öbür ucunda sen vardın!”',
  },
};

const ADLAR = {
  nal:'Nal', yuzuk:'Yüzük', damla:'Su', duduk:'Düdük', yildiz:'Yıldız', yilan:'Yılan', kilit:'Kilit', ates:'Ateş', iz:'Ayak izi', saat:'Saat', kapi:'Kapı', fener:'Fener',
  canta:'Çanta', sikke:'Sikke', tac:'Taç', terazi:'Terazi', ay:'Ay', kalp:'Kalp',
  kalkan:'Kalkan', tuy:'Tüy', sise:'Şişe', anahtar:'Anahtar', kitap:'Kitap', can:'Çan',
  cark:'Çark', harita:'Harita', telsiz:'Telsiz', kamera:'Fotoğraf makinesi', maske:'Maske',
  ferman:'Belge', ekmek:'Ekmek',
};

export function muhurKazan(durum) {
  const yer = durum.senaryoId + '/' + durum.sahneId;
  const m = MUHURLER[yer];
  if (!m || durum.bayraklar.sirMuhru || durum.bitti) return null;
  const esya = { id:'sir-muhru', ad:m.ad, tip:'bonus', deger:1, aciklama:'Sıradaki zar sınamasına +1 destek.' };
  return {
    ...durum, bayraklar:{ ...durum.bayraklar, sirMuhru:true },
    envanter:[...durum.envanter, esya],
    gunluk:[...durum.gunluk, { tur:durum.gunluk.length, sahneId:durum.sahneId, tip:'esya', metin:m.ad + ' bulundu. ' + m.acildi }],
  };
}

export function hatiraBul(id, kazanilan) {
  return Object.values(MUHURLER).find(m => m.donus === id && kazanilan.includes(m));
}

export function pulSirasi(m) {
  // Altı köşede üç farklı başlangıç ve iki yön. Aynı kilit tekrar açıldığında yerler değişmez.
  const sekiller = [[0,4,1,3,5,2],[5,1,3,0,2,4],[1,3,2,5,0,4],[2,4,0,3,1,5],[4,2,3,1,5,0],[3,0,5,2,4,1]];
  return sekiller[Object.values(MUHURLER).indexOf(m) % sekiller.length].map(i => m.dizi[i]);
}

// Bir hareketle çizmek, tek tek dokunmak ve tuşla seçmek aynı yolu izler.
const noktalar = Array.from({ length:6 }, (_, i) => {
  const aci = i * Math.PI / 3;
  return [150 + 108 * Math.sin(aci), 150 - 108 * Math.cos(aci)].map(Math.round);
});
const cevre = Array.from({ length:60 }, (_, i) =>
  `<path transform="rotate(${i * 6} 150 150)" d="M150 8v${i % 5 ? 4 : 11}"/>`).join('');

export function izSur(kutu, m, oyun, don) {
  const simgeler = pulSirasi(m);
  const alan = document.createElement('div');
  alan.className = 'iz-oyun';
  alan.innerHTML = `
    <div class="iz-cember">
      <svg class="iz-hat" viewBox="0 0 300 300" aria-hidden="true">
        <circle cx="150" cy="150" r="146" stroke-width="2"/>
        <circle cx="150" cy="150" r="131"/>
        <circle cx="150" cy="150" r="84"/>
        <circle cx="150" cy="150" r="77" stroke-dasharray="1 5"/>
        <g>${cevre}</g>
        <path opacity=".36" d="M150 42 244 204 56 204ZM244 96 150 258 56 96Z"/>
        <path d="M150 96 162 138 204 150 162 162 150 204 138 162 96 150 138 138Z" fill="#8064363d"/>
        <circle cx="150" cy="150" r="32" fill="#0b181e"/>
        <polyline class="iz-yol"/><line class="iz-uc"/>
      </svg>
      <span class="iz-odul">${pul(m.simge)}</span>
      ${noktalar.map(([x,y],i) =>
        `<button type="button" class="iz-tas" style="left:${x/3}%;top:${y/3}%" aria-keyshortcuts="${i+1}" aria-label="${i+1}. ${ADLAR[simgeler[i]]}" title="${ADLAR[simgeler[i]]}">${pul(simgeler[i])}<b>${i+1}</b></button>`
      ).join('')}
    </div>
    <div class="iz-metin">
      <p class="iz-ust"></p><h3></h3>
      <div class="iz-oyuklar" aria-hidden="true"><i></i><i></i><i></i></div>
      <p class="iz-soru" role="status" aria-atomic="true"></p>
      <p class="iz-tarif"></p>
      <div class="iz-alt">
        <button type="button" class="iz-yardim">İpucu</button>
        <button type="button" class="iz-geri">← Konuşmaya dön</button>
      </div>
    </div>`;
  const bul = s => alan.querySelector(s);
  const pano = bul('.iz-cember');
  pano.setAttribute('role','group');
  pano.setAttribute('aria-label', 'Sır mührü. 1 ile 6 arasındaki tuşlarla işaret seç.');
  bul('.iz-soru').id = 'iz-soru';
  pano.setAttribute('aria-describedby', 'iz-soru');
  const sor = bul('.iz-soru');
  const geri = bul('.iz-geri');
  const ipucu = bul('.iz-yardim');
  const yol = bul('.iz-yol');
  const uc = bul('.iz-uc');
  const kartlar = [...alan.querySelectorAll('.iz-tas')];
  const oyuklar = [...alan.querySelectorAll('.iz-oyuklar i')];
  const yolum = [];
  let parmak = null, son = -1;
  const tamam = () => yolum.length === 3;
  const siradaki = () => m.dizi[yolum.length];
  const duyur = () => { sor.textContent = m.iz[yolum.length]; };
  function temizle() {
    parmak = null;
    son = -1;
    uc.removeAttribute('x1');
    uc.style.visibility = 'hidden';
  }
  function yardim() {
    const i = simgeler.indexOf(siradaki());
    kartlar[i].classList.add('iz-ipucu');
    sor.textContent = m.iz[yolum.length] + '  ' + (i+1) + ' · ' + ADLAR[simgeler[i]];
  }
  function sec(i) {
    if (tamam() || yolum.includes(i)) return;
    if (simgeler[i] !== siradaki()) {
      sor.textContent = ADLAR[simgeler[i]] + ' uyuşmuyor. ' + m.iz[yolum.length];
      kartlar[i].classList.add('iz-hata');
      return;
    }
    const b = kartlar[i];
    b.classList.remove('iz-ipucu');
    b.classList.add('iz-secili');
    b.setAttribute('aria-disabled','true');
    b.setAttribute('aria-label', ADLAR[simgeler[i]] + ' · bulundu');
    oyuklar[yolum.length].innerHTML = pul(simgeler[i]);
    alan.querySelectorAll('.iz-hata').forEach(el => el.classList.remove('iz-hata'));
    yolum.push(i);
    const cizgi = yolum.map(n => noktalar[n]);
    if (tamam()) cizgi.push(cizgi[0]);
    yol.setAttribute('points', cizgi.join(' '));
    if (!tamam()) { oyun.ses?.(yolum.length); duyur(); return; }
    temizle();
    alan.classList.add('iz-tamam');
    bul('.iz-ust').textContent = 'Mühür açıldı';
    sor.textContent = m.acildi;
    ipucu.hidden = true;
    bul('.iz-tarif').textContent = oyun.kazan(m);
    oyun.kazanildi = true;
    if (oyun.hazirla) {
      ipucu.hidden = false;
      ipucu.textContent = 'Şimdi hazırla';
      ipucu.onclick = () => {
        if (!oyun.hazirla()) return;
        ipucu.hidden = true;
        bul('.iz-tarif').textContent = 'Sıradaki zar sınamasına +1 destek hazır.';
        geri.focus({ preventScroll:true });
      };
    }
    geri.textContent = 'Hamleni seç →';
    geri.focus({ preventScroll:true });
  }
  function hareket(e) {
    if (parmak !== e.pointerId || tamam()) return;
    const r = pano.getBoundingClientRect();
    const x = (e.clientX - r.left) * 300 / r.width;
    const y = (e.clientY - r.top) * 300 / r.height;
    const i = noktalar.findIndex(([a,b]) => Math.hypot(x-a,y-b) < 30);
    if (i !== -1 && i !== son) sec(i);
    son = i;
    if (tamam() || !yolum.length) return;
    const [a,b] = noktalar[yolum.at(-1)];
    uc.style.visibility = 'visible';
    for (const [k,v] of Object.entries({ x1:a,y1:b,x2:x,y2:y })) uc.setAttribute(k,v);
  }
  pano.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0 || tamam()) return;
    parmak = e.pointerId;
    pano.setPointerCapture(parmak);
    hareket(e);
  };
  pano.onpointermove = hareket;
  pano.onpointerup = e => { hareket(e); if (e.pointerId === parmak) temizle(); };
  pano.onlostpointercapture = pano.onpointercancel = e => { if (e.pointerId === parmak) temizle(); };
  kartlar.forEach((b,i) => { b.onclick = e => { if (!e.detail) sec(i); }; });
  alan.onkeydown = e => {
    if (e.repeat && [' ', 'Enter'].includes(e.key)) { e.preventDefault(); return; }
    if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
    if (/^[1-6]$/.test(e.key)) { e.preventDefault(); if (!e.repeat) sec(Number(e.key)-1); }
  };
  ipucu.onclick = yardim;
  geri.onclick = () => { alan.remove(); don(tamam()); };
  bul('.iz-ust').textContent = 'Sır mührü';
  bul('h3').textContent = m.ad;
  bul('.iz-tarif').textContent = 'Üç işareti sırayla seç veya parmağınla birleştir.';
  duyur();
  kutu.append(alan);
  kartlar[0].focus({ preventScroll:true });
  kutu.scrollTop = 0;
}
