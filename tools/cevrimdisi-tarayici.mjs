// Proje kökünden çalıştırıp yazdırılan adresi tarayıcıda aç.
import {createServer} from 'node:http';

import {readFileSync} from 'node:fs';
import {extname,resolve,sep} from 'node:path';

import {once} from 'node:events';

let kesik = false;
const sayfa = `<!doctype html><meta charset="utf-8"><iframe></iframe><script>
const f=document.querySelector('iframe');
async function ac(yol){
  const hazir=new Promise(r=>f.onload=r);
  f.src=yol;
  await hazir;
}
(async()=>{
  await ac('/bulten/?sehir=Ankara');
  await navigator.serviceWorker.ready;
  await fetch('/kes');
  await ac('/bulten/?sehir=Bursa#etk-h');
  for(let i=0;i<60;i++){
    const d=f.contentDocument;
    if(d?.querySelector('#bl-etk-sehir')?.value==='Bursa' &&
       d.querySelector('#bl-harita').pathname==='/kulupler/bursa/' &&
       !d.querySelector('#bl-kayit').hidden && !d.querySelector('#bl-filtre').hidden) return 'OK';
    await new Promise(r=>setTimeout(r,50));
  }
  throw Error(f.contentDocument?.title+' / '+f.contentDocument?.querySelector('#bl-etk-alan')?.innerText);
})().catch(String).then(s=>{document.title=s;return fetch('/sonuc',{method:'POST',body:s})});
</script>`;
let bitir, hata;
const promise=new Promise((ok,fail)=>{bitir=ok; hata=fail;});
const sunucu=createServer((req,res)=>{
  const yol=new URL(req.url,'http://localhost').pathname;
  if(yol==='/sonuc'){
    let sonuc='';
    req.on('data',d=>sonuc+=d).on('end',()=>{res.end();bitir(sonuc)});
    return;
  }
  if(kesik) return req.socket.destroy();
  if(yol==='/kes'){kesik=true;return res.end();}
  res.setHeader('Cache-Control','no-store');
  if(yol==='/deneme'){res.setHeader('Content-Type','text/html');return res.end(sayfa);}
  const dosya=resolve('.'+yol+(yol.endsWith('/')?'index.html':''));
  if(!dosya.startsWith(resolve('.')+sep)) return res.end();
  try{
    const veri=readFileSync(dosya);
    res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json'})[extname(dosya)]||'application/octet-stream');
    res.end(veri);
  }catch{res.writeHead(404).end();}
});
sunucu.listen(0,'127.0.0.1');
await once(sunucu,'listening');
console.log('http://localhost:'+sunucu.address().port+'/deneme');
const timer=setTimeout(()=>hata(Error('Zaman aşımı, ağ kesildi mi? '+kesik)),60000);
try{
  const sonuc=await promise;
  if(!kesik || sonuc!=='OK') throw Error(sonuc);
  console.log('İlk ziyaretten sonra çevrimdışı şehir değişimi geçti.');
}finally{
  clearTimeout(timer);
  sunucu.close();
  sunucu.closeAllConnections();
}
