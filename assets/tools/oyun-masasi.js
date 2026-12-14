import { fenerAc } from './oyun-feneri.js';
import { ESERLER } from './sahne-sanati.js';

const metin = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function pul(simge) {
  return `<svg viewBox="0 0 96 96" class="masa-pul" aria-hidden="true" focusable="false"><use href="../../img/sahne/emanetler.svg#${metin(simge)}"/></svg>`;
}

// Aynı kararın iki kumandası var. Oyun durumu ve zar yalnızca sayfanın kendi akışında değişir.
export function hamleler(hamle, secenekler, secili = -1) {
  return `<div class="masa-hamleler" role="group" aria-label="Sahnedeki nesnelerle oyna">${secenekler.map((sec, i) => {
    if (sec.gizli) return '';
    const [simge, ad] = hamle[i];
    const etiket = sec.metin || sec.etiket;
    return `<button type="button" class="masa-hamle" data-hamle="${i}" style="--sira:${i}"${sec.kilit ? ' disabled' : ''}
      aria-label="${i+1}. ${metin(ad)}. ${metin(etiket)}"${sec.metin ? ` aria-pressed="${i === secili}"` : ''}
      title="${metin(sec.kilit || etiket)}">
      <span class="masa-tas">${pul(sec.kilit ? 'kilit' : simge)}</span>
      <span class="masa-fiil"><span>${i+1}</span> ${metin(ad)}</span>
    </button>`;
  }).join('')}</div>`;
}

export function sanatTusu(id) {
  const ad = ESERLER[id].sanatci;
  return `<button type="button" class="masa-eser" data-eser="${metin(id)}" aria-haspopup="dialog"
    aria-label="Resmi büyüt ve künyeyi aç. ${metin(ad)}" title="${metin(ad)} · Tam resmi gör">
    <svg viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/></svg>
    <span>${metin(ad.split(/ [·/] /)[0])}</span></button>`;
}

function eserAc(dugme) {
  const eser = ESERLER[dugme.dataset.eser];
  if (!eser) return;
  const pencere = document.createElement('dialog');
  pencere.className = 'masa-galeri';
  pencere.setAttribute('aria-labelledby', 'masa-baslik');
  pencere.innerHTML = `<form method="dialog"><button class="masa-kapat" autofocus aria-label="Resmi kapat">×</button></form>
    <img alt="${metin(eser.ad)}" src="${metin(eser.gorsel)}">
    <div><b id="masa-baslik">${metin(eser.ad)}</b> · <a target="_blank" rel="noopener noreferrer" href="${metin(eser.kaynak)}">${metin(eser.sanatci)} ↗</a>
    <br>${eser.lisansUrl ? `<a target="_blank" rel="noopener noreferrer" href="${metin(eser.lisansUrl)}">${metin(eser.lisans)}</a>` : 'Kamu malı'}
    · ${eser.gorsel.endsWith('.webp') ? 'WebP kopyası. ' : ''}Kadraj ve ışık yalnızca sahnede değişir.</div>`;
  pencere.addEventListener('click', e => {
    if (e.target === pencere) pencere.close();
  });
  pencere.addEventListener('close', () => {
    pencere.remove();
    dugme.focus({ preventScroll: true });
  }, { once: true });
  fenerAc(pencere, dugme, pul);
  document.body.append(pencere);
  pencere.showModal();
}

export function masaBagla(alan, secici) {
  parcaTasima(alan);
  alan.addEventListener('click', e => {
    const alanResim = e.target.closest('.kt-sahne-kapak,.vn-oyun-resmi,.vn-sahne--secim');
    const arkaPlan = !e.target.closest('button,a,.kt-masa-sonuc,h2,p,.vn-kayit-serit');
    const eser = e.target.closest('[data-eser]') || (arkaPlan && alanResim?.querySelector('[data-eser]'));
    if (eser) eserAc(eser);
  });
  // Metin seçeneği ve resmi hem klavyeyle hem işaretçiyle birlikte vurgula.
  function vurgula(el) {
    const hedef = el?.closest?.(secici + ',[data-hamle]');
    const tuslar = [...alan.querySelectorAll(secici)];
    const nesneler = [...alan.querySelectorAll('[data-hamle]')];
    const sira = hedef?.hasAttribute('data-hamle') ? nesneler.indexOf(hedef) : tuslar.indexOf(hedef);
    for (const dizi of [tuslar, nesneler]) {
      dizi.forEach((b, i) => b.classList.toggle('masa-vurgu', i === sira));
    }
  }
  for (const olay of ['pointerover', 'focusin', 'pointerout', 'focusout']) {
    alan.addEventListener(olay, e => {
      if (!e.target.closest(secici + ',[data-hamle]')) return;
      if (e.relatedTarget?.closest?.(secici + ',[data-hamle]') === e.target.closest(secici + ',[data-hamle]')) return;
      vurgula(olay.endsWith('out') ? e.relatedTarget : e.target);
    });
  }
}

// Aynı düğme dokunma, klavye veya parçayı ortaya bırakma ile çalışır.
// Dikey kaydırma tarayıcıya aittir. Dışarı bırakmak kararı değiştirmez.
function parcaTasima(alan) {
  let tutulan = null;
  let tikYut = false;
  function temizle() {
    if (!tutulan) return;
    const { zemin, hedef } = tutulan;
    tutulan = null;
    if (!hedef) return;
    zemin.classList.remove('masa-tasiniyor');
    hedef.remove();
    tikYut = true;
  }
  function ortada(e, b) {
    return Math.abs(e.clientX-b.left-b.width/2) < Math.min(87,b.width*.19)
      && e.clientY >= b.top && e.clientY <= b.bottom;
  }
  alan.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    temizle();
    tikYut = false;
    const tus = e.target.closest('.masa-hamle:enabled');
    if (!tus) return;
    const zemin = tus.closest('.vn-oyun-resmi,.kt-sahne-kapak');
    if (!zemin) return;
    tus.setPointerCapture(e.pointerId);
    tutulan = { tus, zemin, id:e.pointerId, x:e.clientX, y:e.clientY };
  });
  alan.addEventListener('pointermove', e => {
    if (tutulan?.id !== e.pointerId) return;
    const { tus, zemin, x, y } = tutulan;
    const b = zemin.getBoundingClientRect();
    if (!tutulan.hedef) {
      if (Math.hypot(e.clientX-x,e.clientY-y)<10) return;
      const hedef = document.createElement('span');
      hedef.className = 'masa-hedef';
      hedef.setAttribute('aria-hidden', 'true');
      hedef.innerHTML = '<span class="masa-yuva"></span><span class="masa-aciklama"></span>';
      hedef.lastElementChild.textContent = tus.title;
      const kopya = tus.querySelector('.masa-pul').cloneNode(true);
      hedef.append(kopya);
      zemin.classList.add('masa-tasiniyor');
      zemin.append(hedef);
      Object.assign(tutulan, { hedef, kopya });
    }
    const icinde = ortada(e,b);
    tutulan.hedef.classList.toggle('masa-yerinde', icinde);
    const sol = icinde ? b.width/2 : Math.max(19,Math.min(e.clientX-b.left,b.width-19));
    const ust = icinde ? b.height*.32 : e.clientY-b.top;
    tutulan.kopya.style.transform = `translate(${sol}px,${ust}px) translate(-50%,-50%)`;
  });
  alan.addEventListener('pointerup', e => {
    if (tutulan?.id !== e.pointerId) return;
    const { tus, zemin, hedef } = tutulan;
    const uygula = hedef && ortada(e,zemin.getBoundingClientRect());
    temizle();
    if (uygula && tus.isConnected) tus.click();
  });
  // İşaretçi bırakıldığında tarayıcının ürettiği ek tıklamayı tüket.
  alan.addEventListener('click', e => {
    if (tikYut && e.detail > 0) {
      tikYut = false;
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
  for (const olay of ['pointercancel','lostpointercapture']) {
    alan.addEventListener(olay, e => { if (tutulan?.id === e.pointerId) temizle(); });
  }
  alan.addEventListener('keydown', e => { if (e.key === 'Escape') temizle(); });
}
