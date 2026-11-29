import { KONULAR, DURUMLAR, VARSAYILAN_SECIMLER, HAZIR_KARAKTERLER, ORNEK_MACERA_2, ORNEK_MACERA_3, ORNEK_MACERA_4, ORNEK_MACERA_5, sozlesmeMetin, sozlesmeHtml, karakterHtml, karakterMetin, maceraMetin } from '../../assets/tools/baslangic.js';

const $ = (id) => document.getElementById(id);
const DEPO = 'rpgcommunity-baslangic-v1';

const konularEl = $('g-konular');
konularEl.innerHTML = KONULAR.map((k) => `<div class="field"><label for="gk-${k.id}">${k.ad}</label>
<select id="gk-${k.id}" name="k_${k.id}">${Object.entries(DURUMLAR).map(([v, ad]) => `<option value="${v}">${ad}</option>`).join('')}</select></div>`).join('');

function oku() {
  const secimler = {};
  for (const k of KONULAR) secimler[k.id] = $(`gk-${k.id}`).value;
  return {
    masa: $('g-masa').value,
    xKart: $('g-xkart').checked,
    acikKapi: $('g-acikkapi').checked,
    secimler,
    notlar: $('g-notlar').value,
  };
}

function yaz(veri) {
  $('g-masa').value = veri.masa ?? '';
  $('g-xkart').checked = veri.xKart ?? true;
  $('g-acikkapi').checked = veri.acikKapi ?? true;
  $('g-notlar').value = veri.notlar ?? '';
  for (const k of KONULAR) {
    const v = veri.secimler?.[k.id] ?? VARSAYILAN_SECIMLER[k.id] ?? 'serbest';
    $(`gk-${k.id}`).value = DURUMLAR[v] ? v : 'serbest';
  }
}

function guncelle() {
  const veri = oku();
  $('ozet-kart').innerHTML = sozlesmeHtml(veri);
  try { localStorage.setItem(DEPO, JSON.stringify(veri)); } catch {}
}

try {
  const kayitli = JSON.parse(localStorage.getItem(DEPO) || 'null');
  yaz(kayitli || { secimler: VARSAYILAN_SECIMLER });
} catch {
  yaz({ secimler: VARSAYILAN_SECIMLER });
}
guncelle();

$('guvenlik-form').addEventListener('input', guncelle);
$('guvenlik-form').addEventListener('change', guncelle);
$('guvenlik-form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });

$('g-sifirla').addEventListener('click', () => {
  yaz({ masa: '', xKart: true, acikKapi: true, secimler: VARSAYILAN_SECIMLER, notlar: '' });
  guncelle();
  $('g-durum').textContent = 'Varsayılan ayarlara dönüldü.';
});

$('g-kopyala').addEventListener('click', async () => {
  const metin = sozlesmeMetin(oku());
  try {
    await navigator.clipboard.writeText(metin);
    $('g-durum').textContent = 'Güvenlik özeti panoya kopyalandı.';
  } catch {
    $('g-durum').textContent = 'Pano izni yok; özeti metin olarak seçip kopyalayabilirsin.';
  }
});

$('g-yazdir').addEventListener('click', () => window.print());

const izgara = $('karakter-izgara');
if (izgara) {
  izgara.innerHTML = HAZIR_KARAKTERLER.map((k) => `<div class="span-6">${karakterHtml(k)}</div>`).join('');
  izgara.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-karakter]');
    if (!btn) return;
    const k = HAZIR_KARAKTERLER.find((x) => x.id === btn.dataset.karakter);
    if (!k) return;
    try {
      await navigator.clipboard.writeText(karakterMetin(k));
      $('k-durum').textContent = `${k.ad} karakter özeti panoya kopyalandı.`;
    } catch {
      $('k-durum').textContent = 'Pano izni yok; karakter bilgilerini ekrandan kopyalayabilirsin.';
    }
  });
}

$('m-kopyala')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(maceraMetin());
    $('m-durum').textContent = 'Kış Gecesi Hanı özeti panoya kopyalandı.';
  } catch {
    $('m-durum').textContent = 'Pano izni yok; özeti ekrandan kopyalayabilirsin.';
  }
});

$('m2-kopyala')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(maceraMetin(ORNEK_MACERA_2));
    $('m2-durum').textContent = 'Kuru Çeşme\'nin Sırrı özeti panoya kopyalandı.';
  } catch {
    $('m2-durum').textContent = 'Pano izni yok; özeti ekrandan kopyalayabilirsin.';
  }
});

$('m3-kopyala')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(maceraMetin(ORNEK_MACERA_3));
    $('m3-durum').textContent = 'Bozkırın Altındaki Kurgan özeti panoya kopyalandı.';
  } catch {
    $('m3-durum').textContent = 'Pano izni yok; özeti ekrandan kopyalayabilirsin.';
  }
});

$('m4-kopyala')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(maceraMetin(ORNEK_MACERA_4));
    $('m4-durum').textContent = 'Sisli Kıyının Feneri özeti panoya kopyalandı.';
  } catch {
    $('m4-durum').textContent = 'Pano izni yok.';
  }
});

$('m5-kopyala')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(maceraMetin(ORNEK_MACERA_5));
    $('m5-durum').textContent = 'Taş Köprünün Altındaki Yemin özeti panoya kopyalandı.';
  } catch {
    $('m5-durum').textContent = 'Pano izni yok.';
  }
});
