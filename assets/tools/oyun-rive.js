// Rive (@rive-app/canvas, MIT) 2D karakter animasyon adaptörü.
// Bir NPC veya sahne için .riv dosyası verildiğinde 60fps etkileşimli portreye yükseltir.

let rivePromise = null;

export function riveYukle(kok = '../../') {
  if (typeof window !== 'undefined' && window.rive) return Promise.resolve(window.rive);
  if (rivePromise) return rivePromise;
  rivePromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = kok + 'assets/vendor/rive.min.js';
    s.async = true;
    s.onload = () => (window.rive ? resolve(window.rive) : reject(new Error('rive yüklenemedi')));
    s.onerror = () => reject(new Error('rive.min.js ağ hatası'));
    document.head.append(s);
  });
  return rivePromise;
}

export async function rivePortreBagla(kapsayici, { src, stateMachines = 'State Machine 1', kok = '../../' } = {}) {
  if (!kapsayici || !src) return null;
  const riveLib = await riveYukle(kok);
  const tuval = document.createElement('canvas');
  tuval.className = 'rive-portre';
  tuval.width = 300;
  tuval.height = 300;
  tuval.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;';
  kapsayici.append(tuval);
  const ornek = new riveLib.Rive({
    src,
    canvas: tuval,
    autoplay: true,
    stateMachines,
    onLoad: () => ornek.resizeDrawingSurfaceToCanvas(),
  });
  return {
    temizle() {
      try { ornek.cleanup(); } catch {}
      tuval.remove();
    },
  };
}
