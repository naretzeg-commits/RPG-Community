// Görsel katman rastgele sayı üretmez. Yere oturan yüz her zaman kaydedilen zardır.
const dizi = (n, fn) => Array.from({ length:n }, (_, i) => fn(i));
const nokta = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const fark = (a,b) => a.map((v,i) => v-b[i]);
const birim = v => { const boy = Math.hypot(...v); return v.map(t => t/boy); };
const carpim = ([x,y,z],[a,b,c]) => [y*c-z*b,z*a-x*c,x*b-y*a];
const ortala = p => [0,1,2].map(i => p.reduce((n,v) => n+v[i],0)/p.length);
const { cos, sin, PI } = Math;

function kalip(n) {
  const kup = n === 6;
  const h = n === 10 ? Math.tan(PI/10)**2 : Math.sqrt(.2);
  const r = n === 10 ? .92 : Math.sqrt(.8);
  const v = kup
    ? dizi(8, i => birim([i&1 ? 1 : -1, i&2 ? 1 : -1, i&4 ? -1 : 1]))
    : [...dizi(10, i => [cos(i*PI/5)*r, sin(i*PI/5)*r, i%2 ? -h : h]), [0,0,1], [0,0,-1]];
  // İki kutup ve şaşırtmalı iki beşgen, d20'de üçgen, d10'da deltoid yüzler oluşturur.
  const yuzler = kup
    ? [[2,3,1,0],[4,5,7,6],[1,5,4,0],[6,7,3,2],[0,4,6,2],[7,5,1,3]]
    : dizi(n, i => {
      const t = i % 10, kutup = 10 + t%2;
      if (n === 10) return [kutup,t,(t+1)%10,(t+2)%10];
      return i<10 ? [kutup,t,(t+2)%10] : [t,(t+9)%10,(t+1)%10];
    });
  const yuz = yuzler.map(ids => {
    const p = ids.map(i=>v[i]);
    const merkez = ortala(p);
    let z = birim(carpim(fark(p[1],p[0]),fark(p[2],p[1])));
    if (nokta(z,merkez)<0) z = z.map(t => -t);
    const y = birim(fark(kup ? ortala(p.slice(0,2)) : p[0],merkez));
    return { ids, merkez, x:carpim(y,z), y, z };
  });
  const hizala = p => [nokta(p,yuz[0].x),-nokta(p,yuz[0].y),nokta(p,yuz[0].z)];
  return {
    koseler:v.map(hizala),
    yuzler:yuz.map(f => ({ ids:f.ids, merkez:hizala(f.merkez), x:hizala(f.x), y:hizala(f.y), z:hizala(f.z) })),
  };
}

const sekiller = new Map([6,10,20].map(n => [n,kalip(n)]));
const renkler = {
  nar:    [351,76,37,'#ffc584'],
  safir:  [213,70,37,'#a8e7ff'],
  yesim:  [178,69,28,'#a8ffed'],
  gece:   [252,29,25,'#dbcef8'],
  aclik:  [354,92,42,'#ffb9ab'],
};

// İlk yüz atıştan önce boş kalır. Yüzdelik zarda 00 ve 0 birlikte 100 eder.
export function zarlar(sistem, sonuc = null, bonus = 0) {
  if (sistem === 'fate') return (sonuc?.zarlar || dizi(4,()=>null)).map(t => ({
    n:6, renk:'safir', deger:t == null ? null : t>0 ? '+' : t<0 ? '−' : '0',
  }));
  if (sistem === 'vampire') {
    const siyah = sonuc?.normaller || dizi(2+Math.max(0,bonus),()=>null);
    const kirmizi = sonuc?.acliklar || [null,null];
    return [...siyah,...kirmizi].map((t,i) => ({n:10, renk:i<siyah.length?'gece':'aclik', deger:t}));
  }
  if (sistem === 'd100') {
    const v = sonuc?.d20;
    return [
      {n:10, renk:'yesim', deger:v==null ? null : Math.floor(v%100/10)+'0', onlar:true},
      {n:10, renk:'gece', deger:v==null ? null : v%10, birler:true},
    ];
  }
  return [{n:20, renk:sistem === 'pf2e' ? 'safir' : 'nar', deger:sonuc?.d20 ?? null}];
}

export function zarAlani(liste, atilabilir = false) {
  const etiket = liste.map(d => (d.renk === 'aclik' ? 'Açlık ' : '') + (d.deger ?? '?')).join(', ');
  const degerler = liste.map(d => `<span class="vn-kup${d.renk==='aclik'?' vn-kup--aclik':''}">${d.deger ?? '?'}</span>`).join('');
  const yuzey = `<canvas aria-hidden="true"></canvas><span class="masa-zar-deger" aria-hidden="true">${degerler}</span>`;
  if (!atilabilir) return `<div class="masa-zar" role="img" aria-label="Zar yüzleri: ${etiket}">${yuzey}</div>`;
  return `<button type="button" class="masa-zar" data-zar-tut aria-label="Zarı at. Tıkla veya sürükleyip bırak.">${yuzey}</button>`;
}

function eksenler(ax,ay,az) {
  const a=cos(ax), b=sin(ax), c=cos(ay), d=sin(ay), e=cos(az), f=sin(az);
  return ([x,y,z]) => {
    const u=a*y-b*z, v=b*y+a*z, s=c*x+d*v;
    return [e*s-f*u,f*s+e*u,c*v-d*x];
  };
}

function yazi(zar,i) {
  if (i===0) return zar.deger ?? '?';
  if (zar.n===6) {
    const isaret = ['+', '−', '0'];
    return isaret[(Math.max(0, isaret.indexOf(zar.deger))+i)%3];
  }
  if (zar.onlar) return (Number(zar.deger||0)/10+i)%10+'0';
  if (zar.birler) return (Number(zar.deger)+i)%10;
  return (Number(zar.deger||1)+i*7-1)%zar.n+1;
}

function kupCiz(ctx, zar, yaricap, acilar) {
  const [x0,y0,z0] = acilar;
  const dondur = zar.n === 6 ? eksenler(x0+.32,y0-.26,z0) : eksenler(x0,y0,z0);
  const {koseler, yuzler} = sekiller.get(zar.n);
  const [h,s,l,kenar] = renkler[zar.renk];
  const izd = ([x,y,z]) => [x * yaricap/(1-z*.13), y * yaricap/(1-z*.13)];
  const p = koseler.map(v=>izd(dondur(v)));
  ctx.lineJoin = 'round';
  for(let i=0;i<yuzler.length;i++) {
    const yuz = yuzler[i], n = dondur(yuz.z);
    const merkez = dondur(yuz.merkez);
    if(n[2] <= .13*nokta(merkez,n)) continue;
    const [x,y] = izd(merkez);
    const isik = nokta(n,[-.4,-.68,.64]);
    const parlaklik = Math.max(9,l-15+isik*28);
    const g = ctx.createLinearGradient(x-yaricap*.35,y-yaricap*.36,x+yaricap*.33,y+yaricap*.43);
    g.addColorStop(0,`hsl(${h+9} ${s}% ${parlaklik+14}%)`);
    g.addColorStop(.63,`hsl(${h} ${s}% ${parlaklik}%)`);
    g.addColorStop(1,`hsl(${h-10} ${s}% ${parlaklik*.67}%)`);
    ctx.beginPath();
    for(const j of yuz.ids) ctx.lineTo(...p[j]);
    ctx.closePath();
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = '#100917'; ctx.lineWidth = Math.max(1.7,yaricap*.056); ctx.stroke();
    ctx.strokeStyle = kenar; ctx.lineWidth = Math.max(.85,yaricap*.024); ctx.stroke();
    if (n[2]<.32) continue;
    const u=dondur(yuz.x), v=dondur(yuz.y);
    const yaz = String(yazi(zar,i));
    const boy = (zar.n===6 ? .97 : zar.n===10 ? .64 : .49) * (i === 0 ? 1 : .79);
    ctx.save();
    ctx.clip();
    ctx.transform(u[0],u[1],-v[0],-v[1],x,y);
    ctx.font = 'bold ' + (yaricap*boy) + 'px Georgia, serif';
    ctx.fillStyle = '#2c1226';
    ctx.fillText(yaz,0,1.3,yaricap*boy*1.12);
    ctx.fillStyle = '#fff5db';
    ctx.fillText(yaz,0,0,yaricap*boy*1.12);
    if (yaz==='6' || yaz==='9') ctx.fillRect(-yaricap*boy*.19,yaricap*boy*.42,yaricap*boy*.38,1);
    ctx.restore();
  }
}

// Yüzey tek bir sahneye aittir. Aynı çizici sonuç ve önizlemede de kullanılır.
export function zarCizici(kutu, liste) {
  const alan = kutu.querySelector('.masa-zar');
  const tuval = alan.querySelector('canvas');
  const c = tuval.getContext('2d');
  if (!c) return () => {};
  const w = alan.clientWidth, h = alan.clientHeight;
  const oran = Math.min(2,window.devicePixelRatio || 1);
  tuval.width = Math.round(w*oran);
  tuval.height = Math.round(h*oran);
  c.scale(oran,oran);
  c.textAlign='center'; c.textBaseline='middle';
  alan.classList.add('cizildi');
  const satir = liste.length>4 && w/liste.length<58 ? 2 : 1;
  const sutun = Math.ceil(liste.length/satir);
  const r = Math.min(49,h/(2.75*satir),w/(2.63*sutun));
  return ({dx=0,dy=0,donus=0,sicrama=0}={}) => {
    c.clearRect(0,0,w,h);
    liste.forEach((zar,i) => {
      const kac = i<sutun ? sutun : liste.length-sutun;
      const kayma = Math.min(Math.abs(dx), Math.max(0, w/2-((kac-1)*1.175+1.12)*r));
      const x=w/2+(i%sutun-(kac-1)/2)*r*2.35+Math.sign(dx)*kayma;
      const y=h/2+((i<sutun?0:1)-(satir-1)/2)*r*2.35+dy;
      const tepe = r*sicrama;
      c.beginPath();
      c.ellipse(x,y+r*.8,r*(.83+sicrama*.14),r*.17,0,0,2*PI);
      c.fillStyle='rgba(0,0,0,'+(.78-sicrama*.6)+')'; c.fill();
      c.save();
      c.translate(x, Math.min(h-r, Math.max(r*(1+sicrama*.18), y-tepe)));
      const yon = i%2===0 ? 1 : -1;
      kupCiz(c,zar,r*(1+sicrama*.18),[donus*(1+i*.047),donus*yon*.74,donus*.21*yon]);
      c.restore();
    });
  };
}

export function zarTut(kutu, ciz, at, hareketKis) {
  const tus = kutu.querySelector('[data-zar-tut]');
  let bas = null;
  tus.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || bas) return;
    bas = { id:e.pointerId, x:e.clientX, y:e.clientY };
    tus.setPointerCapture(e.pointerId);
  });
  const sinirla = (n,r) => Math.min(r,Math.max(-r,n));
  function kayma(e) {
    return {dx:sinirla(e.clientX-bas.x,tus.clientWidth*.17), dy:sinirla(e.clientY-bas.y,18)};
  }
  tus.addEventListener('pointermove', e => {
    if (!bas || bas.id !== e.pointerId || hareketKis()) return;
    const {dx,dy} = kayma(e);
    ciz({dx,dy,donus:dx*.026+dy*.018,sicrama:.09});
  });
  tus.addEventListener('lostpointercapture', () => {
    if (bas) { bas=null; ciz(); }
  });
  tus.addEventListener('pointerup', e => {
    if (!bas || bas.id !== e.pointerId) return;
    const {dx,dy} = kayma(e);
    bas = null;
    // Kısa dokunuşun click olayını tarayıcı yönetir.
    if (Math.hypot(dx,dy)>5) at({dx,dy});
    else ciz();
  });
  tus.addEventListener('click', () => at());
}

// Dönüş ve iki kısa sekme. Arka plana geçince bekletmeden sabit sonucu göster.
export function zarYuvarla(ciz, itme, vurus, bitti, hareketKis) {
  const {dx=0,dy=0} = itme;
  const yon = dx>0 ? -1 : 1;
  const hiz = Math.min(1,Math.hypot(dx,dy)/70);
  const s = performance.now();
  const sure = 690+hiz*145;
  let kare, darbe = 0;
  function dur() {
    cancelAnimationFrame(kare);
    document.removeEventListener('visibilitychange',ilerle);
  }
  function ilerle() {
    const t = (performance.now()-s)/sure;
    if (t>=1 || document.hidden || hareketKis()) {
      dur();
      bitti();
      return;
    }
    const bolum = t<.58 ? 0 : t<.86 ? 1 : 2;
    if (bolum>darbe) { darbe=bolum; vurus(); }
    const u = (t-[0,.58,.86][bolum])/[.58,.28,.14][bolum];
    const z = 4*u*(1-u)*[.43,.17,.055][bolum];
    const kalan = (1-t)**2;
    ciz({
      dx:dx*kalan+yon*(16+hiz*12)*sin(t*PI*2)*(1-t),
      dy:dy*kalan,
      sicrama:z,
      donus:yon*(PI*3.6+hiz*4)*kalan,
    });
    kare=requestAnimationFrame(ilerle);
  }
  document.addEventListener('visibilitychange',ilerle);
  kare=requestAnimationFrame(ilerle);
  return dur;
}
