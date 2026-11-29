import { HAZIR_KARAKTERLER, ORNEK_MACERA, esc } from '../../assets/tools/baslangic.js';
import { DURUMLAR_SRD, YORGUNLUK } from '../../assets/tools/durumlar.js';

const paket = document.getElementById('gmc-paket');
paket.innerHTML = `
  <div class="gm-sayfa">
    <h2>Sayfa 1 · Masa Güvenliği (X-Kartı) ve 0. Oturum</h2>
    <div class="gm-xkart">
      <p class="gm-xkart__x">X</p>
      <p><b>X-Kartı (Masa Güvenliği)</b></p>
      <p><small>Herhangi bir sahne rahatsız ederse bu karta dokun. Açıklama istenmez; sahne hemen kesilir veya değiştirilir.</small></p>
    </div>
    <h3>0. Oturum Hızlı Kontrol</h3>
    <ul>
      <li><b>Süre:</b> Başlangıç, mola ve bitiş saatini en başta netleştir.</li>
      <li><b>Açık Kapı:</b> İsteyen istediği an mola verebilir.</li>
      <li><b>İlk kural:</b> Yeni oyuncular yalnızca karakterinin ne yapmak istediğini söyler; zarları GM yönlendirir.</li>
    </ul>
  </div>
  <div class="gm-sayfa">
    <h2>Sayfa 2 · İlk Macera: ${esc(ORNEK_MACERA.ad)}</h2>
    <p><b>Özet:</b> ${esc(ORNEK_MACERA.ozet)}</p>
    ${ORNEK_MACERA.sahneler.map((s) => `<h3>${esc(s.ad)} (${esc(s.yer)})</h3><p>${esc(s.metin)}</p>`).join('')}
    <p><b>GM İpucu:</b> ${esc(ORNEK_MACERA.ipucu)}</p>
  </div>
  <div class="gm-sayfa">
    <h2>Sayfa 3 · 4 Hazır 1. Seviye SRD Karakter</h2>
    ${HAZIR_KARAKTERLER.map((k) => `<h3>${esc(k.ad)} — ${esc(k.alt)}</h3>
      <p><b>ZS:</b> ${esc(k.zs)} · <b>CP:</b> ${esc(k.cp)} · <b>Hız:</b> ${esc(k.hiz)}<br>
      <b>GÜÇ</b> ${esc(k.yetenek.guc)} · <b>ÇEV</b> ${esc(k.yetenek.cev)} · <b>DAY</b> ${esc(k.yetenek.day)} · <b>ZEK</b> ${esc(k.yetenek.zek)} · <b>BİL</b> ${esc(k.yetenek.bil)} · <b>KAR</b> ${esc(k.yetenek.kar)}<br>
      <b>Saldırı:</b> ${esc(k.saldiri)}<br>
      <b>Özellikler:</b> ${esc(k.ozellik)}</p>`).join('')}
  </div>
  <div class="gm-sayfa">
    <h2>Sayfa 4 · 14 SRD Durum ve Yorgunluk Özeti</h2>
    <ul>${DURUMLAR_SRD.map((d) => `<li><b>${esc(d.ad)}:</b> ${esc(d.etki)}</li>`).join('')}</ul>
    <p><b>Yorgunluk (1–6):</b> ${YORGUNLUK.map((y) => `${y.seviye}) ${esc(y.etki)}`).join(' · ')}.</p>
  </div>`;

document.getElementById('gmc-yazdir')?.addEventListener('click', () => window.print());
