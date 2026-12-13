import { execFileSync } from 'node:child_process';
execFileSync(process.execPath,['--check','assets/tools/bulten-sayfa.js']);
import assert from 'node:assert/strict';
import { say, filtrele, yalın } from '../assets/tools/etkinlik.js';
import sehirler from '../assets/tools/kulup-illeri.js';
import { readFileSync, existsSync } from 'node:fs';

const veri = [{sehir:'Van / İzmir', kurum:'Çığ', baslik:'Dune'}, {sehir:'İzmir', baslik:'Dune'}, {sehir:'Silvan'}, {}];
assert.equal(filtrele(veri,'Van','').length,1);
assert.equal(filtrele(veri,'İzmir','cig DUNE').length,1);
assert.equal(filtrele(veri,'','dune').length,2);
assert.equal(filtrele(veri,'','').length,4);
assert.equal(yalın('ISPARTA İzMİR'),'isparta izmir');
assert.equal(new Map(say(veri,[['Bursa']])).get('Bursa'),0);
const liste = JSON.parse(readFileSync('data/bulten-etkinlikler.json','utf8'));
for (const [il,n] of say(liste,sehirler)) assert.equal(filtrele(liste,il,'').length,n);
for (const [il,slug] of sehirler) {
  assert.ok(existsSync('kulupler/' + slug + '/index.html'));
  assert.ok(readFileSync('kulupler/' + slug + '/index.html','utf8').includes('?sehir=' + encodeURIComponent(il) + '#etk-h'));
}
// Gerçek bülten işleyicisini küçük bir DOM taklidiyle çalıştır.
import {runInNewContext} from 'node:vm';
const html = readFileSync('bulten/index.html','utf8');
const kaynak = readFileSync('assets/tools/bulten-sayfa.js','utf8');
const dugumler = {};
function $(id) {
  if(id==='bl-etk-daha') return null;
  assert.ok(html.includes('id="' + id + '"'),id);
  return dugumler[id] ??= {hidden:true, value:'', replaceChildren(){}, querySelector(){return null;}};
}
let online, veriDurumu = 'offline', istek = 0;
const ortam = {
  $, sehirler, say, filtrele, yalın, URLSearchParams, URL,
  esc:String, fmtTarih:String, Option:class {},
  location:new URL('file:///bulten/?sehir=Ankara'),
  window:{addEventListener(ad,fn){if(ad==='online') online=fn;}},
  async fetch(){
    istek++;
    if(veriDurumu==='hata') throw Error();
    return Response.json([{sehir:'Bursa',baslik:'Dune '+veriDurumu}],
      {headers:{'X-RPG-Cache':veriDurumu}});
  }
};
runInNewContext(kaynak.slice(kaynak.indexOf('function etkinlikleriBaslat()')),ortam);
const bekle = () => new Promise(ok=>setImmediate(ok));
await bekle();
assert.equal($('bl-etk-sehir').value,'Ankara');
assert.equal($('bl-guncelle').hidden,false);
$('bl-etk-sehir').value='Bursa';
$('bl-etk-ara').value='dune';
$('bl-etk-ara').oninput();
const eski=$('bl-etk-alan').innerHTML;
assert.match(eski,/Dune offline/);
veriDurumu='hata';
await $('bl-guncelle').onclick();
assert.equal($('bl-etk-alan').innerHTML,eski);
veriDurumu='yeni';
online();
online();
await bekle();
assert.match($('bl-etk-alan').innerHTML,/Dune yeni/);
assert.equal($('bl-etk-sehir').value,'Bursa');
assert.equal($('bl-etk-ara').value,'dune');
assert.equal($('bl-guncelle').hidden,true);
online();
assert.equal(istek,3);
console.log('Etkinlik filtresi, il bağlantıları ve yeniden bağlanma geçti.');
