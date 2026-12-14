// Galeri düğmesi yalnızca oynanabilir bir sahnedeyken keşif taşır.
const sahneler = new WeakMap();

export function fenerBagla(dugme, veri) {
  if (!dugme) return;
  sahneler.set(dugme, veri);
  dugme.title = 'Fenerle ara · ' + dugme.title;
  dugme.setAttribute('aria-label', 'Fenerle iz sür. ' + dugme.getAttribute('aria-label'));
  dugme.querySelector('span').textContent = 'Fenerle ara';
  dugme.classList.add('fener-var');
  dugme.querySelector('svg').innerHTML = '<path stroke-linejoin="round" d="M9 6V4a3 3 0 0 1 6 0v2M5 9l4-3h6l4 3H5Zm2 1 1 9h8l1-9M6 22h12M12 12v4"/>';
}

// Bir sonraki iz öncekinden uzakta, kapatma düğmesinden ve kenarlardan içeride.
export function izKonumlari(id) {
  let n = 0;
  for (const c of id) n = (n * 31 + c.charCodeAt(0)) >>> 0;
  const x = n % 15, y = (n >>> 6) % 18;
  const yol = [[14+x,28+y],[72+x,68-y],[45+y/2,80-x]];
  if (n & 128) for (const nokta of yol) nokta[0] = 100 - nokta[0];
  if (yol[0][0] > 70) yol[0][1] = 48;
  return n & 256 ? yol.reverse() : yol;
}

export function fenerAc(pencere, dugme, pul) {
  const veri = sahneler.get(dugme);
  if (!veri) return;
  const { id, replik, davet, sorulan, oyun, muhur } = veri;
  const adet = (replik.length - 3) / 2;
  const konum = izKonumlari(id);
  const simgeler = muhur?.dizi || ['iz','fener','anahtar'];
  const resim = pencere.querySelector('img');
  const saha = document.createElement('section');
  saha.className = 'fener-saha';
  saha.setAttribute('aria-label', 'Fenerle iz sür');
  saha.innerHTML = `
    <section class="fener-alan">
      <i class="fener-sis"></i>
      <svg class="fener-yol" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline/></svg>
    </section>
    <section class="fener-alt">
      <p role="status" aria-atomic="true"></p>
      <section class="fener-tuslar">
        <button type="button" class="fener-mod">Resmi gör</button>
        <button type="button" class="fener-yardim">İpucu</button>
        <button type="button" class="fener-git"></button>
      </section>
    </section>`;
  resim.replaceWith(saha);
  const bul = s => saha.querySelector(s);
  const alan = bul('.fener-alan'), yazi = bul('p'), git = bul('.fener-git');
  const mod = bul('.fener-mod'), yardim = bul('.fener-yardim');
  alan.prepend(resim);
  const izler = Array.from({length:adet}, (_,i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fener-iz';
    b.style.left = konum[i][0] + '%';
    b.style.top = konum[i][1] + '%';
    b.setAttribute('aria-label', (i+1) + '. izi incele');
    b.innerHTML = pul(simgeler[i]);
    alan.append(b);
    b.onclick = () => yakala(i);
    return b;
  });
  let sayi = Number.isInteger(oyun.fener) && oyun.fener >= 0 && oyun.fener <= adet ? oyun.fener : 0;
  let secili = sayi - 1;
  let isaretci;
  alan.addEventListener('focusin', e => {
    const i = izler.indexOf(e.target);
    if (i >= 0 && e.target.matches(':focus-visible')) aydinlat(...konum[i]);
  });
  function goster() {
    const tam = sayi === adet;
    saha.classList.toggle('fener-tam', tam);
    bul('polyline').setAttribute('points', konum.slice(0,sayi).map(p=>p.join(',')).join(' '));
    izler.forEach((b,i) => {
      b.hidden = i > sayi;
      b.classList.toggle('bulundu',i < sayi);
      b.classList.toggle('dinlenen',i === secili);
      if (i < sayi) b.setAttribute('aria-label', replik[3+2*i] + ' Tekrar oku');
    });
    yardim.hidden = tam;
    git.textContent = tam && muhur && !oyun.kazanildi ? 'Mührü aç →' : 'Konuş →';
    yazi.replaceChildren();
    const bas = document.createElement('b');
    bas.textContent = sayi + '/' + adet + '  ·  ' + (secili < 0 ? 'Fenerle iz sür' : replik[1]);
    yazi.append(bas, document.createTextNode(secili < 0
      ? 'Işığı gezdir. Parıltıyı bulunca üstüne dokun veya parmağını üzerinden geçir.'
      : replik[3+2*secili] + ' — ' + replik[4+2*secili]));
  }
  // İzden sıçrayan kıvılcımlar sıradaki yöne süzülür. Son izde halka kapanır.
  function kivilcim(i) {
    if (document.documentElement.classList.contains('az-hareket') ||
        matchMedia('(prefers-reduced-motion: reduce)').matches || !alan.animate) return;
    const [x,y] = konum[i], son = sayi === adet;
    const [a,b] = son ? [x,y] : konum[sayi];
    const dx = (a-x)*alan.clientWidth/100, dy = (b-y)*alan.clientHeight/100;
    for (let j=0; j<14; j++) {
      const parca = document.createElement('i');
      parca.className = 'fener-kor';
      parca.style.left = x+'%';
      parca.style.top = y+'%';
      alan.append(parca);
      const aci = j*Math.PI/7, r = (son ? 72 : 26) + j%4*6;
      const vx = r*Math.cos(aci), vy = r*Math.sin(aci);
      const anim = parca.animate([
        {transform:'translate(0,0)',opacity:0},
        {transform:'translate('+vx+'px,'+vy+'px)',opacity:1,offset:.34},
        {transform:'translate('+(son ? vx*1.3 : dx*.78)+'px,'+(son ? vy*1.3+18 : dy*.78)+'px)',opacity:0},
      ], {duration:700+j%4*70,delay:j*13,easing:'ease-out'});
      anim.onfinish = anim.oncancel = () => parca.remove();
    }
  }
  function yakala(i) {
    if (i > sayi) return;
    if (i === sayi) {
      sorulan.add(3+2*i);
      oyun.fener = ++sayi;
      oyun.fenerKaydet?.(sayi);
      kivilcim(i);
      oyun.ses?.(sayi);
    }
    secili = i;
    goster();
  }
  function aydinlat(x,y) {
    alan.style.setProperty('--fx',x+'%');
    alan.style.setProperty('--fy',y+'%');
  }
  function tara(e) {
    if (sayi === adet || (e.pointerType !== 'mouse' && e.pointerId !== isaretci)) return;
    const rect = alan.getBoundingClientRect();
    const x = e.clientX-rect.left, y = e.clientY-rect.top;
    aydinlat(100*x/rect.width,100*y/rect.height);
    const [a,b] = konum[sayi];
    const uzaklik = Math.hypot(x-rect.width*a/100,y-rect.height*b/100);
    izler[sayi].classList.toggle('sicak', uzaklik < Math.max(50,rect.width*.12));
    if (e.pointerId === isaretci && uzaklik < 24) yakala(sayi);
  }
  alan.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0 || sayi === adet || e.target.closest('button')) return;
    isaretci = e.pointerId;
    alan.setPointerCapture(isaretci);
    tara(e);
  };
  alan.onpointermove = tara;
  alan.onlostpointercapture = () => { isaretci = undefined; };
  alan.ondragstart = e => e.preventDefault();
  yardim.onclick = () => {
    if (sayi >= adet) return;
    aydinlat(...konum[sayi]);
    izler[sayi].classList.add('sicak');
    izler[sayi].focus({preventScroll:true});
  };
  mod.onclick = () => {
    const kapali = saha.classList.toggle('fener-kapali');
    mod.textContent = kapali ? 'Fenerle ara' : 'Resmi gör';
  };
  git.onclick = () => {
    const ac = sayi === adet && muhur && !oyun.kazanildi;
    pencere.addEventListener('close', () => {
      if (!davet.isConnected) return;
      davet.click();
      if (ac) document.querySelector('dialog.oyun-sohbet[open] .iz-ac:enabled')?.click();
    }, {once:true});
    pencere.close();
  };
  goster();
}
