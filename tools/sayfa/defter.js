import { TURLER_DEFTER, akademikYil, donemdekiler, ozet, raporMetin, raporHtml, wordBelgesi, csv, basvuruBlogu, dogrula, gecerliTarih, tarihUzun } from '../../assets/tools/defter.js';

const $ = (id) => document.getElementById(id);
const ANAHTAR = 'rpgc.defter.v1';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let veri = { kulup: '', etkinlikler: [] };
try { veri = dogrula(JSON.parse(localStorage.getItem(ANAHTAR) || 'null')) ?? veri; } catch { /* depolama yok ya da bozuk: boş defterle başla */ }
const sakla = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(veri)); } catch { $('durum').textContent = 'Tarayıcı kayıt yapmaya izin vermiyor: yedek indir.'; } };

$('e-tur').innerHTML = TURLER_DEFTER.map((t) => `<option>${esc(t)}</option>`).join('');
const yil = akademikYil();
$('donem-bas').value = yil.bas; $('donem-bit').value = yil.bit; $('k-ad').value = veri.kulup;
let tumunu = false;

const yeniId = () => (crypto.randomUUID ? crypto.randomUUID() : `e-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
const donem = () => ({ bas: $('donem-bas').value, bit: $('donem-bit').value });
const indir = (blob, ad) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ad; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
const dosyaAdi = (s) => String(s || 'kulup').toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'kulup';
const kopyala = async (metin, ad) => {
  try { await navigator.clipboard.writeText(metin); } catch { const t = document.createElement('textarea'); t.value = metin; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
  $('durum').textContent = `${ad} kopyalandı.`;
};

function ciz() {
  const { bas, bit } = donem();
  const gecerli = gecerliTarih(bas) && gecerliTarih(bit) && bas <= bit;
  const dondekiler = gecerli ? donemdekiler(veri.etkinlikler, bas, bit) : [];
  const gorunen = tumunu ? [...veri.etkinlikler].sort((a, b) => b.tarih.localeCompare(a.tarih)) : dondekiler;
  const o = ozet(dondekiler);
  $('ozet-satiri').textContent = gecerli
    ? `Dönemde ${o.toplam} etkinlik${o.sayiliEtkinlik ? `, toplam ${o.katilim} katılım` : ''}.`
    : 'Dönem tarihleri geçersiz: bitiş, başlangıçtan önce olamaz.';
  $('liste').innerHTML = gorunen.length ? gorunen.map((e) => {
    const duyuru = new URLSearchParams({ baslik: e.baslik, tur: e.tur, tarih: e.tarih, yer: e.yer, aciklama: e.ozet.slice(0, 200), kulup: veri.kulup });
    return `<li data-id="${esc(e.id)}"><div><b>${esc(e.baslik)}</b></div><div class="t-small muted">${esc(tarihUzun(e.tarih))}, ${esc(e.tur)}${e.yer ? `, ${esc(e.yer)}` : ''}${Number.isFinite(e.katilimci) ? `, ${e.katilimci} kişi` : ''}</div>${e.ozet ? `<div class="t-small">${esc(e.ozet)}</div>` : ''}
<div class="defter-eylem"><button type="button" data-eylem="duzenle">Düzenle</button><a href="../duyuru/?${esc(duyuru.toString())}">Duyuru hazırla</a><button type="button" data-eylem="basvuru">Başvuru metni</button><button type="button" data-eylem="sil">Sil</button></div></li>`;
  }).join('') : `<li class="muted">${veri.etkinlikler.length ? 'Seçili dönemde kayıtlı etkinlik yok.' : 'Henüz etkinlik kaydı yok. Soldaki formdan ilk etkinliği ekle.'}</li>`;
  const disarida = veri.etkinlikler.length - dondekiler.length;
  const not = $('gizli-not');
  not.hidden = !(disarida > 0 || tumunu);
  not.innerHTML = tumunu ? 'Bütün kayıtlar gösteriliyor. <button type="button" id="donemi-goster">Sadece dönemi göster</button>' : `Dönem dışında ${disarida} kayıt var. <button type="button" id="tumunu-goster">Tümünü göster</button>`;
  $('rapor').innerHTML = gecerli ? raporHtml(veri.kulup, bas, bit, dondekiler) : '<p>Dönem tarihlerini düzelt.</p>';
}

function formuTemizle() {
  $('defter-form').reset(); $('e-id').value = ''; $('kaydet').textContent = 'Deftere kaydet'; $('vazgec').hidden = true;
  for (const h of document.querySelectorAll('.field__error')) h.hidden = true;
}

$('defter-form').addEventListener('submit', (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  const f = e.target.elements, baslik = f.baslik.value.trim(), tarih = f.tarih.value;
  $('e-baslik-h').hidden = !!baslik; if (baslik) f.baslik.removeAttribute('aria-invalid'); else f.baslik.setAttribute('aria-invalid', 'true');
  $('e-tarih-h').hidden = gecerliTarih(tarih); if (gecerliTarih(tarih)) f.tarih.removeAttribute('aria-invalid'); else f.tarih.setAttribute('aria-invalid', 'true');
  if (!baslik) return f.baslik.focus();
  if (!gecerliTarih(tarih)) return f.tarih.focus();
  const k = f.katilimci.value.replace(/\D/g, '');
  const kayit = { id: f.id.value || yeniId(), baslik, tarih, tur: f.tur.value, yer: f.yer.value.trim(), katilimci: k === '' ? null : Number(k), ozet: f.ozet.value.trim() };
  const temiz = dogrula({ etkinlikler: [kayit] }).etkinlikler[0];
  const var_ = veri.etkinlikler.findIndex((x) => x.id === temiz.id);
  if (var_ >= 0) veri.etkinlikler[var_] = temiz; else veri.etkinlikler.push(temiz);
  sakla(); formuTemizle(); ciz();
  $('durum').textContent = var_ >= 0 ? 'Etkinlik güncellendi.' : 'Etkinlik deftere kaydedildi.';
});
$('vazgec').addEventListener('click', () => { formuTemizle(); $('durum').textContent = ''; });

$('liste').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-eylem]');
  if (!b) return;
  const li = b.closest('li'), kayit = veri.etkinlikler.find((x) => x.id === li.dataset.id);
  if (!kayit) return;
  if (b.dataset.eylem === 'duzenle') {
    const f = $('defter-form').elements;
    f.id.value = kayit.id; f.baslik.value = kayit.baslik; f.tur.value = kayit.tur; f.tarih.value = kayit.tarih; f.yer.value = kayit.yer;
    f.katilimci.value = Number.isFinite(kayit.katilimci) ? kayit.katilimci : ''; f.ozet.value = kayit.ozet;
    $('kaydet').textContent = 'Değişikliği kaydet'; $('vazgec').hidden = false; f.baslik.focus(); $('durum').textContent = 'Düzenleniyor: değişikliği kaydetmeyi unutma.';
  } else if (b.dataset.eylem === 'basvuru') {
    kopyala(basvuruBlogu(kayit, veri.kulup), 'Başvuru metni');
  } else if (b.dataset.eylem === 'sil') {
    if (b.dataset.onay) { veri.etkinlikler = veri.etkinlikler.filter((x) => x.id !== kayit.id); sakla(); ciz(); $('durum').textContent = 'Etkinlik silindi.'; return; }
    b.dataset.onay = '1'; b.textContent = 'Silmeyi onayla';
    setTimeout(() => { if (b.isConnected) { delete b.dataset.onay; b.textContent = 'Sil'; } }, 4000);
  }
});
document.addEventListener('click', (e) => {
  if (e.target.id === 'tumunu-goster') { tumunu = true; ciz(); }
  if (e.target.id === 'donemi-goster') { tumunu = false; ciz(); }
});

$('k-ad').addEventListener('input', () => { veri.kulup = $('k-ad').value.trim().slice(0, 90); sakla(); ciz(); });
for (const id of ['donem-bas', 'donem-bit']) $(id).addEventListener('input', ciz);

$('yedek-indir').addEventListener('click', () => {
  indir(new Blob([JSON.stringify({ surum: 1, ...veri }, null, 2)], { type: 'application/json' }), `etkinlik-defteri-yedek-${new Date().toISOString().slice(0, 10)}.json`);
  $('durum').textContent = 'Yedek indirildi.';
});
$('yedek-yukle').addEventListener('click', () => $('yedek-dosya').click());
$('yedek-dosya').addEventListener('change', async (e) => {
  const dosya = e.target.files[0]; e.target.value = '';
  if (!dosya) return;
  if (dosya.size > 5_000_000) { $('durum').textContent = 'Dosya çok büyük, yedek dosyası olmayabilir.'; return; }
  let yeni = null;
  try { yeni = dogrula(JSON.parse(await dosya.text())); } catch { /* aşağıda hata verilir */ }
  if (!yeni) { $('durum').textContent = 'Bu dosya bir etkinlik defteri yedeği gibi görünmüyor.'; return; }
  if (!confirm(`${yeni.etkinlikler.length} etkinlik yüklenecek ve mevcut ${veri.etkinlikler.length} kaydın yerine geçecek. Devam edilsin mi?`)) return;
  veri = yeni; $('k-ad').value = veri.kulup; sakla(); ciz(); $('durum').textContent = `${yeni.etkinlikler.length} etkinlik yüklendi.`;
});
$('csv-indir').addEventListener('click', () => {
  const { bas, bit } = donem();
  indir(new Blob([csv(donemdekiler(veri.etkinlikler, bas, bit))], { type: 'text/csv;charset=utf-8' }), `etkinlikler-${dosyaAdi(veri.kulup)}.csv`);
  $('durum').textContent = 'Seçili dönemin etkinlikleri indirildi.';
});

const raporVerisi = () => { const { bas, bit } = donem(); return [veri.kulup, bas, bit, donemdekiler(veri.etkinlikler, bas, bit)]; };
$('yazdir').addEventListener('click', () => window.print());
$('word').addEventListener('click', () => {
  indir(new Blob(['﻿', wordBelgesi(...raporVerisi())], { type: 'application/msword' }), `faaliyet-raporu-${dosyaAdi(veri.kulup)}.doc`);
  $('durum').textContent = 'Word belgesi indirildi.';
});
$('rapor-kopya').addEventListener('click', () => kopyala(raporMetin(...raporVerisi()), 'Rapor metni'));

// duyuru sayfasından gelen bilgiyle formu doldur ("?ekle=1&baslik=...")
const q = new URLSearchParams(location.search);
if (q.get('ekle')) {
  const f = $('defter-form').elements;
  if (q.get('baslik')) f.baslik.value = q.get('baslik').slice(0, 120);
  if (TURLER_DEFTER.includes(q.get('tur'))) f.tur.value = q.get('tur');
  if (gecerliTarih(q.get('tarih') || '')) f.tarih.value = q.get('tarih');
  if (q.get('yer')) f.yer.value = q.get('yer').slice(0, 120);
  if (q.get('ozet')) f.ozet.value = q.get('ozet').slice(0, 1200);
  if (q.get('kulup') && !veri.kulup) { veri.kulup = q.get('kulup').slice(0, 90); $('k-ad').value = veri.kulup; sakla(); }
  $('durum').textContent = 'Duyuru bilgisi forma aktarıldı: katılımcı sayısını ve özeti ekleyip kaydet.';
}
ciz();
