// Galeri düğmesi yalnızca oynanabilir bir sahnedeyken keşif taşır.
const sahneler = new WeakMap();

export function fenerBagla(dugme, veri) {
  if (!dugme) return;
  sahneler.set(dugme, veri);
  dugme.title = 'Fenerle ara · ' + dugme.title;
  dugme.setAttribute('aria-label', 'Fenerle iz sür. ' + dugme.getAttribute('aria-label'));
  dugme.querySelector('span').textContent = 'Fenerle ara';
  dugme.classList.add('fener-var');
  const svg = dugme.querySelector('svg');
  if (svg) {
    svg.setAttribute('viewBox', '0 0 512 512');
    svg.setAttribute('fill', 'currentColor');
    svg.removeAttribute('stroke');
    svg.innerHTML = '<use href="../../img/sahne/game-icons.svg#lantern"/>';
  }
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
        <button type="button" class="fener-ses" aria-pressed="false" aria-label="Yakınlık sesi" title="İze yaklaştıkça ses incelir">Ses</button>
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
    sesTusu.hidden = tam || !Baglam;
    git.textContent = tam && muhur && !oyun.kazanildi ? 'Mührü aç →' : 'Konuş →';
    yazi.replaceChildren();
    const bas = document.createElement('b');
    bas.textContent = sayi + '/' + adet + '  ·  ' + (secili < 0 ? 'Fenerle iz sür' : replik[1]);
    yazi.append(bas, document.createTextNode(secili < 0
      ? 'Feneri sürükle veya yön tuşlarıyla parıltıya götür. Sesi açarsan ize yaklaştıkça daha ince bir tını duyarsın.'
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
      if (ses) cinla(0,true);
      else oyun.ses?.(sayi);
    }
    secili = i;
    goster();
  }
  let fx = 50, fy = 50, ses, sonVurus = -1;
  const sesTusu = bul('.fener-ses');
  const Baglam = window.AudioContext || window.webkitAudioContext;
  function sustur() {
    ses?.close().catch(() => {});
    ses = null;
    sonVurus = -1;
    sesTusu.setAttribute('aria-pressed','false');
  }
  pencere.addEventListener('close', sustur, {once:true});
  function cinla(mesafe, bulundu = false) {
    if (!ses || ses.state === 'closed') return;
    const t = ses.currentTime;
    const yakin = Math.max(0, 1 - mesafe / (alan.clientWidth * .65));
    if (!bulundu && t - sonVurus < .38 - .27*yakin) return;
    sonVurus = t;
    const ton = ses.createOscillator(), gain = ses.createGain();
    ton.frequency.value = bulundu ? 880 : 220 * 2 ** (Math.round(yakin*12)/12);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.055,t+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.19);
    ton.connect(gain).connect(ses.destination);
    ton.start(t);
    ton.stop(t+.2);
  }
  sesTusu.onclick = () => {
    if (ses) { sustur(); return; }
    try {
      ses = new Baglam();
      const aktif = ses;
      ses.resume().catch(() => { if (ses === aktif) sustur(); });
      sesTusu.setAttribute('aria-pressed','true');
      ara(fx,fy,false);
    } catch { sustur(); sesTusu.hidden = true; }
  };
  function aydinlat(x,y) {
    fx = Math.max(0,Math.min(100,x));
    fy = Math.max(0,Math.min(100,y));
    alan.style.setProperty('--fx',fx+'%');
    alan.style.setProperty('--fy',fy+'%');
  }
  function ara(x,y,topla) {
    if (sayi === adet || saha.classList.contains('fener-kapali')) return;
    aydinlat(x,y);
    const [a,b] = konum[sayi];
    const uzaklik = Math.hypot((fx-a)*alan.clientWidth/100,(fy-b)*alan.clientHeight/100);
    izler[sayi].classList.toggle('sicak', uzaklik < Math.max(50,alan.clientWidth*.12));
    if (topla && uzaklik < 24) yakala(sayi);
    else cinla(uzaklik);
  }
  const yonler = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0]};
  pencere.addEventListener('keydown', e => {
    if (!Object.hasOwn(yonler,e.key) || e.altKey || e.ctrlKey || e.metaKey ||
        sayi === adet || saha.classList.contains('fener-kapali')) return;
    e.preventDefault();
    const [x,y] = yonler[e.key];
    const adim = e.shiftKey ? 6 : 20;
    ara(fx+x*adim*100/alan.clientWidth,fy+y*adim*100/alan.clientHeight,true);
  });
  function tara(e) {
    if (sayi === adet || (e.pointerType !== 'mouse' && e.pointerId !== isaretci)) return;
    const rect = alan.getBoundingClientRect();
    ara(100*(e.clientX-rect.left)/rect.width,100*(e.clientY-rect.top)/rect.height,e.pointerId === isaretci);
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
    yazi.replaceChildren();
    const bas = document.createElement('b');
    bas.textContent = sayi + '/' + adet + '  ·  İpucu';
    yazi.append(bas, document.createTextNode('Fener ' + (sayi + 1) + '. ize çevrildi — parıltıya tıkla veya Enter’a bas.'));
  };
  mod.onclick = () => {
    const kapali = saha.classList.toggle('fener-kapali');
    if (kapali) sustur();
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
