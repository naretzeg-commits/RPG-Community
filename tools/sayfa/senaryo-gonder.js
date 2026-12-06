import { EPOSTA, yayinlananSenaryolar } from '../../assets/tools/katki.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

$('sg-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  if ($('sg-honey').value) return;

  const yazar = $('sg-yazar').value.trim();
  const tur = $('sg-tur').value.trim();
  const baslik = $('sg-baslik').value.trim();
  const sistem = $('sg-sistem').value.trim();
  const iletisim = $('sg-iletisim').value.trim();
  const icerik = $('sg-icerik').value.trim();

  const hatalar = [];
  if (yazar.length < 2) hatalar.push('Adın veya Discord rumuzun gerekli.');
  if (baslik.length < 3) hatalar.push('Kısa bir başlık yaz.');
  if (icerik.length < 10) hatalar.push('İçerik ya da dosya linkini yaz (en az 10 karakter).');
  if ($('sg-onay') && !$('sg-onay').checked) hatalar.push('Telif hakkı (FSEK) ve KVKK onay kutucuğunu işaretlemelisin.');

  $('sg-hata').hidden = !hatalar.length;
  if (hatalar.length) {
    $('sg-hata').innerHTML = `<b>Eksik alanlar:</b><ul>${hatalar.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`;
    return;
  }

  const btn = $('sg-gonder-btn');
  btn.disabled = true;
  btn.textContent = 'Gönderiliyor...';

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(EPOSTA)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `[RPG Community · ${tur}] ${baslik}`,
        _template: 'table',
        _captcha: 'false',
        Yazar: yazar,
        Tur: tur,
        Baslik: baslik,
        Sistem: sistem || 'Belirtilmedi',
        Iletisim: iletisim || 'Belirtilmedi',
        Icerik: icerik,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === 'false') throw new Error(data.message || 'Sunucu yanıt vermedi.');

    $('sg-form').hidden = true;
    $('sg-hata').hidden = true;
    $('sg-durum').textContent = `✓ Gönderildi! "${baslik}" doğrudan ${EPOSTA} adresine iletildi. İnceleyip en kısa sürede siteye ekleyeceğiz.`;
    $('sg-sonuc').hidden = false;
    window.rpgYasalLog?.('post_create', { target_type: 'post', metadata: { tur, sistem: sistem || null } });
  } catch (err) {
    $('sg-hata').hidden = false;
    const yedekGovde = [`Yazar: ${yazar}`, `Tür: ${tur}`, `Başlık: ${baslik}`, `Sistem: ${sistem || 'Belirtilmedi'}`, `İletişim: ${iletisim || 'Belirtilmedi'}`, '', icerik].join('\n').slice(0, 1400);
    $('sg-hata').innerHTML = `<b>Şu an doğrudan gönderilemedi:</b> ${esc(err.message || 'Bağlantı hatası')}. Kısa süre sonra tekrar dene ya da <a class="link" href="mailto:${esc(EPOSTA)}?subject=${encodeURIComponent(`[${tur}] ${baslik}`)}&body=${encodeURIComponent(yedekGovde)}">e-posta ile gönder</a>.`;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Doğrudan Gönder';
  }
});

$('sg-yeni').addEventListener('click', () => {
  $('sg-form').reset();
  $('sg-form').hidden = false;
  $('sg-sonuc').hidden = true;
  $('sg-yazar').focus();
});

fetch('../../data/topluluk-senaryolari.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => { $('sg-raf').innerHTML = yayinlananSenaryolar(d?.senaryolar); })
  .catch(() => { $('sg-raf').innerHTML = yayinlananSenaryolar([]); });
