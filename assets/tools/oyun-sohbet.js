import { fenerBagla } from './oyun-feneri.js';
import { MUHURLER, izSur } from './oyun-muhru.js';
import { BULGULAR, ARKA_YUZ } from './oyun-bulgulari.js';
import { pul } from './oyun-masasi.js';
import { REPLIKLER, ilkSoz } from './oyun-replikleri.js';
import { PSIKOLOJI, SES_RENK } from './oyun-psikoloji.js';
import { rivePortreBagla } from './oyun-rive.js';

// Hyptosis, 200 Free Lorestrome Portraits (2017), CC0.
// Kaynak 6 × 36 atlas. Satır sırasındaki 300 px kareler ayrı WebP dosyalarıdır.
const kaynak = 'https://opengameart.org/content/200-free-lorestrome-portraits';
const yuz = i => '../../img/sahne/konusma/' + i + '.webp';
const sakin = () => document.documentElement.classList.contains('az-hareket')
  || matchMedia('(prefers-reduced-motion: reduce)').matches;

export function konustur(sahne, id, oyun = {}) {
  const replik = REPLIKLER[id];
  if (!sahne || !replik) return;
  const [resim, ad] = replik;
  const soz = ilkSoz(id, oyun.onceki || (() => undefined));
  const davet = document.createElement('button');
  davet.type = 'button';
  davet.className = 'sohbet-davet';
  davet.setAttribute('aria-haspopup', 'dialog');
  davet.setAttribute('aria-label', ad + ' ile konuş. ' + soz);
  davet.title = ad + ' ile konuş';
  davet.innerHTML = '<i aria-hidden="true"></i><b>Konuş</b><span></span>';
  davet.firstChild.style.backgroundImage = 'url("' + yuz(resim) + '")';
  davet.lastChild.textContent = soz;
  const etiket = sahne.querySelector('.kt-sahne-etiket');
  if (etiket) etiket.insertBefore(davet, etiket.querySelector('.masa-eser'));
  else sahne.append(davet);

  const muhur = oyun.kazan && MUHURLER[id];
  const sorulan = new Set();
  const adet = (replik.length - 3) / 2;
  if (Number.isInteger(oyun.fener) && oyun.fener <= adet) {
    for (let i=0; i<oyun.fener; i++) sorulan.add(3+2*i);
  }
  fenerBagla(sahne.querySelector('[data-eser]'), { id, replik, davet, sorulan, oyun, muhur });
  if (muhur && !oyun.kazanildi) {
    davet.classList.add('iz-var');
    davet.title += ' · Sır mührü';
  }
  if (oyun.hatira) {
    davet.lastChild.textContent = oyun.hatira.ad + ' · Göster';
    davet.classList.add('iz-var');
    davet.setAttribute('aria-label', ad + ' ile konuş. ' + oyun.hatira.ad + ' sende.');
  }
  davet.addEventListener('click', () => {
    const secimler = [...sahne.querySelectorAll('button[data-hamle]')];
    sohbetAc(id, davet, replik, soz, sorulan, sahne.querySelector('img'), secimler, muhur, oyun);
  });
}

function sohbetAc(id, davet, replik, soz, sorulan, fon, secimler, muhur, oyun) {
  const [resim, ad] = replik;
  const kutu = document.createElement('dialog');
  kutu.className = 'oyun-sohbet';
  kutu.setAttribute('aria-labelledby', 'sohbet-ad');
  kutu.innerHTML = `
    <div class="sohbet-ic">
      <div class="sohbet-yuz">
        <img alt="" src="${yuz(resim)}" width="300" height="300">
        <a href="${kaynak}" target="_blank" rel="noopener noreferrer" title="200 Free Lorestrome Portraits · CC0 · WebP">Hyptosis ↗</a>
      </div>
      <div class="sohbet-metin">
        <div class="sohbet-ust">
          <h2 id="sohbet-ad"></h2>
          <button type="button" class="sohbet-ses" aria-pressed="false" hidden>Ses</button>
          <button type="button" class="sohbet-kapat" aria-label="Konuşmayı kapat">×</button>
        </div>
        <p class="sohbet-soz" role="status" aria-atomic="true"></p>
        <div class="sohbet-ic-ses" aria-live="polite" hidden></div>
        <div class="sohbet-gozlem" hidden></div>
        <div class="sohbet-sorular"></div>
        <div class="sohbet-son">
          <button type="button" class="iz-ac" hidden></button>
          <button type="button" class="sohbet-hamle"></button>
        </div>
      </div>
    </div>`;
  const bul = s => kutu.querySelector(s);
  bul('#sohbet-ad').textContent = ad;
  bul('.sohbet-ic').style.setProperty('--yer', 'url("' + fon.src + '")');
  const metin = bul('.sohbet-soz');
  const icSesEl = bul('.sohbet-ic-ses');
  const gozlemEl = bul('.sohbet-gozlem');
  const sorular = bul('.sohbet-sorular');
  const psi = PSIKOLOJI[id] || null;
  let dikkat = 2;
  const bakilan = new Set();

  function icSesGoster(etiket, durumYazi, cumle, renk) {
    icSesEl.replaceChildren();
    icSesEl.style.setProperty('--ses-renk', renk || '#c8a872');
    const bas = document.createElement('b');
    bas.textContent = durumYazi ? `${etiket} [${durumYazi}]` : etiket;
    const p = document.createElement('span');
    p.textContent = ' — ' + cumle;
    icSesEl.append(bas, p);
    icSesEl.hidden = false;
  }

  function gozlemCiz() {
    if (!psi?.belirti) { gozlemEl.hidden = true; return; }
    gozlemEl.hidden = karar || inceliyor;
    gozlemEl.replaceChildren();
    const sayac = document.createElement('span');
    sayac.className = 'sohbet-dikkat';
    sayac.textContent = `Dikkat: ${dikkat}/2`;
    gozlemEl.append(sayac);
    const etiketler = [['gozler', 'Gözler', 'eye-plain'], ['eller', 'Eller', 'hand'], ['nefes', 'Nefes', 'breath']];
    for (const [k, label, ikon] of etiketler) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sohbet-goz-btn' + (bakilan.has(k) ? ' bakildi' : '');
      b.innerHTML = `<svg viewBox="0 0 512 512" width="13" height="13" fill="currentColor" aria-hidden="true" style="vertical-align:-2px;margin-right:4px;"><use href="../../img/sahne/game-icons.svg#${ikon}"/></svg>${label}`;
      b.disabled = !bakilan.has(k) && dikkat <= 0;
      b.onclick = () => {
        if (!bakilan.has(k)) {
          if (dikkat <= 0) return;
          bakilan.add(k);
          dikkat--;
        }
        tepki('incele', ad);
        icSesGoster('GÖZLEM · ' + label.toUpperCase(), '', psi.belirti[k], '#d4b483');
        gozlemCiz();
      };
      gozlemEl.append(b);
    }
  }
  const hamle = bul('.sohbet-hamle');
  const ses = bul('.sohbet-ses');
  const sentez = window.speechSynthesis;
  let seslendiren, okuma, yazi, karar = false;
  let tiklama, sonHece = 0;
  const SesBaglami = window.AudioContext || window.webkitAudioContext;
  let simdi = soz;

  function sesleriBul() {
    seslendiren = sentez?.getVoices().find(v => v.localService && /^tr(-|_|$)/i.test(v.lang));
    ses.hidden = !seslendiren && (!SesBaglami || sakin());
    ses.title = seslendiren ? 'Bu cihazdaki Türkçe sesle dinle' : 'Replik yazılırken kısa oyun sesleri çal';
    if (ses.getAttribute('aria-pressed') !== 'true') ses.textContent = seslendiren ? 'Dinle' : 'Yazı sesi';
  }
  // Cihazda Türkçe konuşma yoksa, sözcüklerin ritmine göre hafif bir oyun sesi.
  function hece(n) {
    if (!tiklama || seslendiren || ses.getAttribute('aria-pressed') !== 'true' || n - sonHece < 4) return;
    if (!/[aeıioöuü]/i.test(simdi.slice(n - 2, n))) return;
    sonHece = n;
    const t = tiklama.currentTime;
    const nota = tiklama.createOscillator();
    const sesDuzeyi = tiklama.createGain();
    nota.type = 'triangle';
    const frekans = 160 + resim % 11 * 13 + n % 5 * 9;
    nota.frequency.setValueAtTime(frekans, t);
    nota.frequency.linearRampToValueAtTime(frekans * .8, t + .055);
    sesDuzeyi.gain.setValueAtTime(0, t);
    sesDuzeyi.gain.linearRampToValueAtTime(.034, t + .006);
    sesDuzeyi.gain.exponentialRampToValueAtTime(.0001, t + .06);
    nota.connect(sesDuzeyi).connect(tiklama.destination);
    nota.start(t);
    nota.stop(t + .065);
  }
  function sustur() {
    if (okuma && (sentez.speaking || sentez.pending)) sentez.cancel();
    okuma = null;
  }
  function seslendir() {
    sustur();
    if (!seslendiren || ses.hidden || ses.getAttribute('aria-pressed') !== 'true') return;
    okuma = new SpeechSynthesisUtterance(simdi);
    okuma.voice = seslendiren;
    const bu = okuma;
    bu.onend = bu.onerror = () => { if (okuma === bu) okuma = null; };
    okuma.lang = 'tr-TR';
    okuma.rate = .96;
    sentez.speak(okuma);
  }
  sesleriBul();
  sentez?.addEventListener('voiceschanged', sesleriBul);
  ses.onclick = () => {
    const acik = ses.getAttribute('aria-pressed') !== 'true';
    ses.setAttribute('aria-pressed', String(acik));
    if (acik) {
      ses.textContent = 'Sustur';
      if (SesBaglami) {
        try {
          tiklama ??= new SesBaglami();
          if (tiklama.state === 'suspended') tiklama.resume().catch(() => {});
        } catch { if (!seslendiren) { ses.hidden = true; return; } }
      }
      konus(simdi);
    } else {
      sustur();
      sesleriBul();
    }
  };
  function bitir() {
    cancelAnimationFrame(yazi);
    yazi = 0;
    const surcme = psi?.surcme;
    if (surcme && simdi.includes(surcme[0]) && simdi.includes(surcme[2])) {
      const idx = simdi.indexOf(surcme[2]);
      metin.replaceChildren(
        document.createTextNode(simdi.slice(0, idx)),
        Object.assign(document.createElement('del'), { className: 'sohbet-surcme', textContent: surcme[1] }),
        document.createTextNode(' ' + simdi.slice(idx)),
      );
    } else {
      metin.textContent = simdi;
    }
    kutu.classList.remove('sohbet-anlatiyor');
  }
  function konus(cumle) {
    cancelAnimationFrame(yazi);
    sonHece = 0;
    simdi = cumle;
    metin.setAttribute('aria-label', bul('#sohbet-ad').textContent + '. ' + simdi);
    seslendir();
    if (sakin()) { bitir(); return; }
    kutu.classList.add('sohbet-anlatiyor');
    const akis = document.createElement('span');
    akis.setAttribute('aria-hidden', 'true');
    const kalan = document.createElement('span');
    kalan.style.visibility = 'hidden';
    metin.replaceChildren(akis, kalan);
    const basla = performance.now();
    function yaz() {
      const n = Math.ceil((performance.now() - basla) / 22);
      if (n >= simdi.length) { bitir(); return; }
      hece(n);
      akis.textContent = simdi.slice(0, n);
      kalan.textContent = simdi.slice(n);
      yazi = requestAnimationFrame(yaz);
    }
    yaz();
  }

  function dugme(yazi, sec) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = yazi;
    b.onclick = sec;
    sorular.append(b);
    return b;
  }
  const iz = bul('.iz-ac');
  const ic = bul('.sohbet-ic');
  function izGuncelle() {
    const m = muhur || oyun.hatira;
    iz.hidden = !m || karar || inceliyor;
    if (iz.hidden) return;
    const toplamSoru = (replik.length - 3) / 2;
    iz.disabled = Boolean(muhur && (sorulan.size < toplamSoru || oyun.kazanildi));
    iz.classList.toggle('iz-alindi', Boolean(oyun.kazanildi));
    const etiket = oyun.hatira ? m.ad + ' · Göster' : oyun.kazanildi ? 'Mühür açıldı'
      : iz.disabled ? 'Sır mührü · ' + sorulan.size + '/3' : 'Mührü aç';
    iz.innerHTML = pul(iz.disabled && !oyun.kazanildi ? 'kilit' : m.simge);
    iz.append(etiket);
  }
  iz.onclick = () => {
    sustur();
    bitir();
    if (oyun.hatira) { tepki('yakin'); konus(oyun.hatira.yanki); return; }
    ic.hidden = true;
    izSur(kutu, muhur, oyun, bitti => {
      ic.hidden = false;
      karar = bitti;
      ciz();
    });
  };
  const ipucu = BULGULAR[id] ? id : oyun.izKaynak;
  const veri = BULGULAR[ipucu];
  const devam = id !== ipucu;
  let inceliyor = false, ters = false;
  const nesne = document.createElement('button');
  nesne.type = 'button';
  nesne.className = 'sohbet-nesne';
  const secildi = () => oyun.izSecimi === 0 || oyun.izSecimi === 1;
  function tepki(his, anlatan = ad) {
    kutu.dataset.his = his;
    bul('#sohbet-ad').textContent = anlatan;
    if (!sakin()) {
      const mesafe = his === 'gergin' ? -9 : 5;
      bul('.sohbet-yuz img').animate([
        { translate:'0 0' }, { translate:mesafe + 'px 2px', offset:.28 }, { translate:'0 0' },
      ], {duration:his === 'gergin' ? 380 : 720, easing:'ease-out'});
    }
    if (!tiklama || ses.getAttribute('aria-pressed') !== 'true') return;
    const temel = 196 + resim % 5 * 18;
    const aralik = his === 'gergin' ? [1,.94,.66] : his === 'yakin' ? [1,1.25,1.5] : [1,2];
    aralik.forEach((oran, i) => {
      const t = tiklama.currentTime + i * .092;
      const ton = tiklama.createOscillator(), gain = tiklama.createGain();
      ton.frequency.value = temel * oran;
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(.043,t+.017);
      gain.gain.exponentialRampToValueAtTime(.0001,t+.32);
      ton.connect(gain).connect(tiklama.destination);
      ton.start(t);
      ton.stop(t+.33);
    });
  }
  function izle() {
    if (secildi()) {
      tepki(oyun.izSecimi ? 'gergin' : 'yakin', devam && !MUHURLER[ipucu].donus ? 'İzin devamı' : ad);
      konus(veri[2 + oyun.izSecimi][devam ? 2 : 1]);
    } else {
      if (inceliyor) {
        ters = !ters;
        const [simge, ipucuMetni] = ARKA_YUZ[ipucu];
        nesne.innerHTML = pul(ters ? simge : MUHURLER[ipucu].simge) + '<span>Çevir</span>';
        if (!sakin()) nesne.animate([{transform:'rotateY(-90deg)'},{transform:'rotateY(0deg)'}], {duration:280});
        tepki('incele', veri[0]);
        konus(ters ? ipucuMetni : veri[1]);
        return;
      }
      inceliyor = true;
      ters = false;
      tepki('incele', veri[0]);
      konus(veri[1]);
    }
    ciz();
  }
  if (veri && (devam ? secildi() : oyun.izKaydet)) {
    nesne.innerHTML = pul(MUHURLER[ipucu].simge) + '<span></span>';
    nesne.onclick = izle;
    bul('.sohbet-yuz').append(nesne);
    nesne.title = veri[0] + ' (I)';
    nesne.setAttribute('aria-keyshortcuts', 'i');
  }
  function sor(i) {
    tepki(i === 7 ? 'gergin' : sorulan.size ? 'yakin' : 'incele');
    sorulan.add(i);
    konus(replik[i + 1]);
    const sesVeri = psi?.sesler?.[i];
    if (sesVeri) {
      const [sesAd, tuttu, sesMetin] = sesVeri;
      icSesGoster(sesAd, tuttu ? 'Başarılı' : 'Başarısız', sesMetin, SES_RENK[sesAd]);
    } else {
      icSesEl.hidden = true;
    }
    ciz();
  }
  function ciz() {
    sorular.replaceChildren();
    izGuncelle();
    gozlemCiz();
    nesne.hidden = karar;
    nesne.classList.toggle('inceleniyor', inceliyor);
    if (!inceliyor && ters) {
      ters = false;
      nesne.innerHTML = pul(MUHURLER[ipucu].simge) + '<span></span>';
    }
    if (nesne.lastChild) nesne.lastChild.textContent = inceliyor ? 'Çevir' : devam ? 'İzi takip et' : secildi() ? 'Hatırla' : 'İncele';
    if (inceliyor) {
      hamle.textContent = '← Konuşmaya dön';
      for (const i of [0,1]) {
        const [eylem, cevap] = veri[2+i];
        dugme(eylem, () => {
          inceliyor = false;
          oyun.izSecimi = i;
          oyun.izKaydet(i, veri[0] + ' · ' + eylem + ' — ' + cevap);
          izle();
        });
      }
      sorular.firstChild.focus({preventScroll:true});
      kutu.scrollTop = 0;
      return;
    }
    hamle.textContent = karar ? '← Konuşmaya dön' : 'Hamleni seç →';
    if (karar) {
      for (const sec of secimler) {
        const b = dugme(sec.title, () => {
          kutu.close();
          if (sec.isConnected && !sec.disabled) sec.click();
        });
        b.disabled = sec.disabled;
      }
    } else {
      for (let i = 3; i < replik.length; i += 2) {
        if (i === 7 && !(sorulan.has(3) && sorulan.has(5))) continue;
        const b = dugme(replik[i], () => sor(i));
        b.classList.toggle('sohbet-soruldu', sorulan.has(i));
        if (i === 7) b.classList.add('sohbet-yuzles');
      }
    }
    const yeni = sorular.querySelector('button:enabled:not(.sohbet-soruldu)') ||
      (!iz.hidden && !iz.disabled ? iz : hamle);
    yeni.focus({ preventScroll:true });
    if (kutu.scrollHeight > kutu.clientHeight) kutu.scrollTop = 0;
  }
  hamle.onclick = () => {
    bitir();
    if (inceliyor) { inceliyor = false; konus(soz); }
    else karar = !karar;
    delete kutu.dataset.his;
    bul('#sohbet-ad').textContent = ad;
    ciz();
  };
  bul('.sohbet-kapat').onclick = () => kutu.close();
  kutu.addEventListener('click', e => {
    if (e.target === kutu) kutu.close();
    else if (!e.target.closest('button,a') && yazi) bitir();
  });
  kutu.addEventListener('keydown', e => {
    e.stopPropagation();
    if (ic.hidden) return;
    if (e.repeat) { if ([' ', 'Enter'].includes(e.key)) e.preventDefault(); return; }
    if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
    if ((e.code === 'KeyI' || e.key.toLowerCase() === 'i') && nesne.isConnected && !nesne.hidden) { e.preventDefault(); nesne.click(); }
    else if (e.key === ' ' && yazi) { e.preventDefault(); bitir(); }
    else if (/^[1-4]$/.test(e.key)) {
      e.preventDefault();
      sorular.children[Number(e.key) - 1]?.click();
    }
  });
  let riveOrnek = null;
  if (oyun.rive) {
    rivePortreBagla(bul('.sohbet-yuz'), { src: oyun.rive }).then((r) => { riveOrnek = r; }).catch(() => {});
  }
  function kapat() {
    riveOrnek?.temizle();
    if (oyun.kazanildi) davet.classList.remove('iz-var');
    cancelAnimationFrame(yazi);
    sustur();
    tiklama?.close().catch(() => {});
    sentez?.removeEventListener('voiceschanged', sesleriBul);
    window.removeEventListener('pagehide', kapat);
    kutu.remove();
  }
  window.addEventListener('pagehide', kapat);
  kutu.addEventListener('close', kapat, { once:true });
  document.body.append(kutu);
  kutu.showModal();
  konus(soz);
  ciz();
}
