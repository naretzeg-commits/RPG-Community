import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const olay = {}, depo = new Map(), silinen = [];
const scope = 'https://test.invalid/site/';
let bagli = true, hataKodu = 0;
const cache = {
  add: async yol => {
    const url = new URL(yol,scope);
    const dosya = url.pathname.slice(new URL(scope).pathname.length);
    depo.set(url.href,new Response(readFileSync(dosya.endsWith('/') ? dosya+'index.html' : dosya)));
  },
  addAll: yollar => Promise.all(yollar.map(cache.add)),
  put: (k,v) => depo.set(k.url || k,v),
  match: k => depo.get(k.url || k) instanceof Response ? depo.get(k.url || k).clone() : depo.get(k.url || k),
};
runInNewContext(readFileSync('sw.js','utf8'), {
  URL, Response, Headers,
  self: {
    skipWaiting(){}, location: new URL(scope), registration: {scope}, clients: {claim(){}},
    addEventListener: (ad,fn) => { olay[ad] = fn; },
  },
  caches: {
    open: async () => cache, keys: async () => ['diger','rpg-community-eski'],
    delete: k => silinen.push(k),
  },
  fetch: async req => {
    if (hataKodu) return new Response(null,{status:hataKodu});
    if (!bagli) throw Error();
    return {ok:true, type:'basic', clone: () => req.url};
  },
});

async function getir(yol,mode='navigate') {
  let yanit;
  const isler = [];
  olay.fetch({
    request:{url:new URL(yol,scope).href,method:'GET',mode},
    waitUntil: p => isler.push(p), respondWith: p => { yanit = p; },
  });
  await Promise.all(isler);
  return yanit;
}

let kurulum;
olay.install({waitUntil:p => {kurulum=p;}});
await kurulum;
bagli=false;
const html=await (await getir('bulten/?sehir=Bursa')).text();
assert.match(html,/id="bl-kayit"/);
const js=html.match(/src="\.\.\/(assets\/tools\/bulten-sayfa\.js[^"]*)"/)[1];
for(const yol of [js,'assets/tools/etkinlik.js','assets/tools/kulup-illeri.js','page.css']) {
  assert.ok((await getir(yol,'cors')).ok,yol);
}
const liste=await getir('data/bulten-etkinlikler.json','cors');
assert.equal(liste.headers.get('X-RPG-Cache'),'offline');
assert.deepEqual(await liste.json(),JSON.parse(readFileSync('data/bulten-etkinlikler.json','utf8')));
bagli=true;
const yol = 'data/bulten-etkinlikler.json';
hataKodu=503;
assert.equal((await getir(yol,'cors')).headers.get('X-RPG-Cache'),'offline');
assert.equal(await (await getir('bulten/?sehir=Ankara')).text(),html);
assert.ok((await getir(js,'cors')).ok);
assert.equal((await getir('diger.css','cors')).status,503);
hataKodu=404;
assert.equal((await getir('bulten/')).status,404);
assert.equal((await getir(yol,'cors')).status,404);
depo.clear();
hataKodu=503;
assert.equal((await getir(yol,'cors')).status,503);
hataKodu=0;
bagli=true;
let temizlik;
olay.activate({waitUntil:p => { temizlik=p; }});
await temizlik;
assert.deepEqual(silinen,['rpg-community-eski']);
await getir('bulten/?sehir=Bursa');
assert.ok(depo.has(scope+'bulten/'));
await getir('data/liste.json?v=2','cors');
assert.equal(depo.size,2);
bagli=false;
assert.equal(await getir('bulten/?sehir=Ankara'),scope+'bulten/?sehir=Bursa');
assert.equal(await getir('data/liste.json?v=2','cors'),scope+'data/liste.json?v=2');
assert.equal((await getir('data/liste.json?v=1','cors')).type,'error');
assert.equal(await getir('https://other.invalid/'),undefined);
console.log('Çevrimdışı bülten ve önbellek testleri geçti.');
