import { MUHURLER, izSur } from './oyun-muhru.js';
import { pul } from './oyun-masasi.js';
import { REPLIKLER, ilkSoz } from './oyun-replikleri.js';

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
    sohbetAc(davet, replik, soz, sorulan, sahne.querySelector('img'), secimler, muhur, oyun);
  });
}

function sohbetAc(davet, replik, soz, sorulan, fon, secimler, muhur, oyun) {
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
  const sorular = bul('.sohbet-sorular');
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
      if (!seslendiren && SesBaglami) {
        try {
          tiklama ??= new SesBaglami();
          if (tiklama.state === 'suspended') tiklama.resume().catch(() => {});
        } catch { ses.hidden = true; return; }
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
    metin.textContent = simdi;
    kutu.classList.remove('sohbet-anlatiyor');
  }
  function konus(cumle) {
    cancelAnimationFrame(yazi);
    sonHece = 0;
    simdi = cumle;
    metin.setAttribute('aria-label', ad + '. ' + simdi);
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
    iz.hidden = !m || karar;
    if (iz.hidden) return;
    iz.disabled = Boolean(muhur && (!sorulan.has(7) || oyun.kazanildi));
    iz.classList.toggle('iz-alindi', Boolean(oyun.kazanildi));
    const etiket = oyun.hatira ? m.ad + ' · Göster' : oyun.kazanildi ? 'Mühür açıldı'
      : iz.disabled ? 'Sır mührü · ' + sorulan.size + '/3' : 'Mührü aç';
    iz.innerHTML = pul(iz.disabled && !oyun.kazanildi ? 'kilit' : m.simge);
    iz.append(etiket);
  }
  iz.onclick = () => {
    sustur();
    bitir();
    if (oyun.hatira) { konus(oyun.hatira.yanki); return; }
    ic.hidden = true;
    izSur(kutu, muhur, oyun, bitti => {
      ic.hidden = false;
      karar = bitti;
      ciz();
    });
  };
  function sor(i) {
    sorulan.add(i);
    konus(replik[i + 1]);
    ciz();
  }
  function ciz() {
    sorular.replaceChildren();
    izGuncelle();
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
  hamle.onclick = () => { bitir(); karar = !karar; ciz(); };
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
    if (e.key === ' ' && yazi) { e.preventDefault(); bitir(); }
    else if (/^[1-4]$/.test(e.key)) {
      e.preventDefault();
      sorular.children[Number(e.key) - 1]?.click();
    }
  });
  function kapat() {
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
