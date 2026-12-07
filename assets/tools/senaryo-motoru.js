// Gerçek Dallanan Durum Makinesi Motoru (HP/CP, envanter, itibar, bayraklar, geri alma, localStorage kayıt, çoklu son).
import { sistemZarAt, sistemZarCoz } from './sistem-motoru.js';

export const MOTOR_SURUM = 2;

const klonla = (v) => JSON.parse(JSON.stringify(v));

function listeYap(v) {
  if (!v) return [];
  return Array.isArray(v) ? v : [v];
}

function esyaNormalle(e) {
  if (typeof e === 'string') return { id: e, ad: e, tip: 'ipucu' };
  return {
    id: e.id || e.ad,
    ad: e.ad || e.id,
    tip: e.tip || 'ipucu', // 'sifa' | 'bonus' | 'ipucu' | 'anahtar'
    deger: Number.isFinite(e.deger) ? e.deger : 0,
    aciklama: e.aciklama || '',
  };
}

export function durumBaslat(senaryo, rol) {
  const maxCp = rol?.cp ?? senaryo?.baslangicCp ?? 10;
  const baslangicEnvanter = listeYap(senaryo?.baslangicEnvanter).map(esyaNormalle);
  const rolEsyalari = listeYap(rol?.baslangicEsya).map(esyaNormalle);
  const envanter = [];
  const gorulen = new Set();
  for (const e of [...baslangicEnvanter, ...rolEsyalari]) {
    if (!gorulen.has(e.id)) {
      gorulen.add(e.id);
      envanter.push(e);
    }
  }
  const itibar = { ...(senaryo?.baslangicItibar || {}) };
  const baslangicSahne = senaryo?.baslangicSahne || 'giris';

  return {
    surum: MOTOR_SURUM,
    senaryoId: senaryo.id,
    sistemId: senaryo.sistem || '5e',
    rolId: rol?.id || 'gezgin',
    rol: rol ? klonla(rol) : { id: 'gezgin', ad: 'Gezgin', cp: maxCp, bonus: { guc: 1, cev: 1, zek: 1, bil: 1, kar: 1 } },
    sahneId: baslangicSahne,
    cp: maxCp,
    maxCp,
    envanter,
    bayraklar: { ...(senaryo?.baslangicBayraklar || {}) },
    itibar,
    aktifBonus: 0,
    atisSayisi: 0,
    basariSayisi: 0,
    kritikSayisi: 0,
    felaketSayisi: 0,
    ziyaretEdilen: [baslangicSahne],
    gunluk: [
      {
        tur: 0,
        sahneId: baslangicSahne,
        tip: 'baslangic',
        metin: `${senaryo.ad} — ${rol?.ad || 'Gezgin'} olarak yola çıktın.`,
      },
    ],
    gecmis: [],
    bitti: false,
    sonId: null,
  };
}

export function esyaVarMi(durum, esyaId) {
  return (durum.envanter || []).some((e) => e.id === esyaId);
}

export function secenekDurumu(durum, secenek) {
  const eksikler = [];
  for (const eid of listeYap(secenek.gerekliEsya)) {
    if (!esyaVarMi(durum, eid)) eksikler.push(`Eşya gerekli: ${secenek.gerekliEsyaAd || eid}`);
  }
  for (const b of listeYap(secenek.gerekliBayrak)) {
    if (!durum.bayraklar?.[b]) eksikler.push(secenek.kilitMetin || 'Önceki bir keşif gerekli');
  }
  for (const b of listeYap(secenek.yasakBayrak)) {
    if (durum.bayraklar?.[b]) return { gorunur: false, acik: false, neden: 'Bu yol kapandı' };
  }
  if (secenek.minItibar) {
    for (const [k, minVal] of Object.entries(secenek.minItibar)) {
      if ((durum.itibar?.[k] ?? 0) < minVal) {
        eksikler.push(secenek.kilitMetin || `${k} itibarı yetersiz (${durum.itibar?.[k] ?? 0}/${minVal})`);
      }
    }
  }
  if (secenek.maxItibar) {
    for (const [k, maxVal] of Object.entries(secenek.maxItibar)) {
      if ((durum.itibar?.[k] ?? 0) > maxVal) {
        eksikler.push(secenek.kilitMetin || `${k} itibarı çok yüksek`);
      }
    }
  }
  if (secenek.gerekliRol && durum.rolId !== secenek.gerekliRol) {
    eksikler.push(secenek.kilitMetin || `Yalnızca ${secenek.gerekliRol} rolüne açık`);
  }

  const acik = eksikler.length === 0;
  const gizle = Boolean(secenek.kilitliyseGizle && !acik);
  const avantajEsya = listeYap(secenek.avantajEsya).find((eid) => esyaVarMi(durum, eid)) || null;
  const avantajBayrak = listeYap(secenek.avantajBayrak).find((b) => Boolean(durum.bayraklar?.[b])) || null;
  const otomatikBonus = (avantajEsya ? (secenek.avantajBonus ?? 2) : 0) + (avantajBayrak ? (secenek.avantajBayrakBonus ?? 2) : 0);

  return {
    gorunur: !gizle,
    acik,
    neden: eksikler[0] || '',
    avantajEsya,
    avantajBayrak,
    otomatikBonus,
  };
}

export function esyaKullan(durum, esyaId) {
  const idx = (durum.envanter || []).findIndex((e) => e.id === esyaId);
  if (idx < 0) return { durum, kullanildi: false, mesaj: 'Eşya çantada bulunamadı.' };
  const esya = durum.envanter[idx];
  if (esya.tip !== 'sifa' && esya.tip !== 'bonus') {
    return { durum, kullanildi: false, mesaj: `${esya.ad} ilgili sahnede kendiliğinden devreye girer.` };
  }
  const yeni = klonla(durum);
  yeni.envanter.splice(idx, 1);
  let mesaj = '';
  if (esya.tip === 'sifa') {
    const onceki = yeni.cp;
    yeni.cp = Math.min(yeni.maxCp, yeni.cp + (esya.deger || 3));
    mesaj = `${esya.ad} kullanıldı (${onceki} → ${yeni.cp}/${yeni.maxCp}).`;
  } else {
    yeni.aktifBonus = (yeni.aktifBonus || 0) + (esya.deger || 2);
    mesaj = `${esya.ad} hazırlandı: sıradaki zarda +${esya.deger || 2}.`;
  }
  yeni.gunluk.push({ tur: yeni.gunluk.length, sahneId: yeni.sahneId, tip: 'esya', metin: mesaj });
  return { durum: yeni, kullanildi: true, mesaj };
}

function itibarUygula(hedef, degisim) {
  if (!degisim || typeof degisim !== 'object') return [];
  const notlar = [];
  for (const [k, d] of Object.entries(degisim)) {
    if (!Number.isFinite(d) || d === 0) continue;
    hedef[k] = (hedef[k] ?? 0) + d;
    notlar.push(`${k} ${d > 0 ? '+' : ''}${d}`);
  }
  return notlar;
}

export function secenekUygula(senaryo, durum, secenekId, disAtis = null) {
  const sahne = senaryo.sahneler[durum.sahneId];
  if (!sahne) throw new Error(`Geçersiz sahne: ${durum.sahneId}`);
  const secenek = (sahne.secenekler || []).find((o) => o.id === secenekId);
  if (!secenek) throw new Error(`Geçersiz seçenek: ${secenekId} (${durum.sahneId})`);

  const kontrol = secenekDurumu(durum, secenek);
  if (!kontrol.acik) {
    return { durum, engellendi: true, neden: kontrol.neden };
  }

  // Geri alma için anlık kopya (gecmis hariç iç içe büyümemesi için düz kopya)
  const anlik = {
    sahneId: durum.sahneId,
    cp: durum.cp,
    envanter: klonla(durum.envanter),
    bayraklar: klonla(durum.bayraklar),
    itibar: klonla(durum.itibar),
    aktifBonus: durum.aktifBonus,
    atisSayisi: durum.atisSayisi,
    basariSayisi: durum.basariSayisi,
    kritikSayisi: durum.kritikSayisi,
    felaketSayisi: durum.felaketSayisi,
    ziyaretEdilen: [...durum.ziyaretEdilen],
    gunlukUzunluk: durum.gunluk.length,
    bitti: durum.bitti,
    sonId: durum.sonId,
  };

  const yeni = klonla(durum);
  yeni.gecmis = [...(durum.gecmis || []).slice(-19), anlik];

  const sisId = senaryo.sistem || durum.sistemId || '5e';
  const toplamEkBonus = (yeni.aktifBonus || 0) + kontrol.otomatikBonus;
  yeni.aktifBonus = 0;

  let zarSonuc;
  if (secenek.zarYok) {
    zarSonuc = {
      sistem: sisId,
      zarYok: true,
      basarili: true,
      kritik: false,
      felaket: false,
      hasar: secenek.hasar || 0,
      ozet: 'Karar (Zarsız)',
      sonucMetin: secenek.sonuc || secenek.basari || '',
      gmDers: secenek.gmDers || '',
    };
  } else {
    const rol = yeni.rol;
    const sanalRol = toplamEkBonus
      ? { ...rol, bonus: { ...rol.bonus, [secenek.yetenek]: (rol.bonus?.[secenek.yetenek] ?? 0) + toplamEkBonus } }
      : rol;
    const hamAtis = disAtis !== null
      ? disAtis
      : sistemZarAt(sisId, Math.max(3, 4 + Math.max(0, sanalRol.bonus?.[secenek.yetenek] ?? 0)), 2);
    zarSonuc = sistemZarCoz(sisId, sanalRol, secenek, hamAtis);
    yeni.atisSayisi += 1;
    if (zarSonuc.basarili) yeni.basariSayisi += 1;
    if (zarSonuc.kritik) yeni.kritikSayisi += 1;
    if (zarSonuc.felaket) yeni.felaketSayisi += 1;
  }

  // Envanter harcama
  for (const eid of listeYap(secenek.esyaHarca)) {
    const i = yeni.envanter.findIndex((e) => e.id === eid);
    if (i >= 0) yeni.envanter.splice(i, 1);
  }

  // Envanter kazanma
  const kazanilanEsyalar = [
    ...listeYap(secenek.esyaEkle),
    ...listeYap(zarSonuc.basarili ? secenek.esyaEkleBasari : secenek.esyaEkleBasarisiz),
  ].map(esyaNormalle);
  const eklenenAdlar = [];
  for (const e of kazanilanEsyalar) {
    if (!yeni.envanter.some((x) => x.id === e.id)) {
      yeni.envanter.push(e);
      eklenenAdlar.push(e.ad);
    }
  }

  // Bayraklar
  for (const b of listeYap(secenek.bayrak)) yeni.bayraklar[b] = true;
  if (zarSonuc.basarili) {
    for (const b of listeYap(secenek.bayrakBasari)) yeni.bayraklar[b] = true;
  } else {
    for (const b of listeYap(secenek.bayrakBasarisiz)) yeni.bayraklar[b] = true;
  }
  for (const b of listeYap(secenek.bayrakKaldir)) delete yeni.bayraklar[b];

  // İtibar değişimi
  const itibarNotlari = [
    ...itibarUygula(yeni.itibar, secenek.itibar),
    ...itibarUygula(yeni.itibar, zarSonuc.basarili ? secenek.itibarBasari : secenek.itibarBasarisiz),
  ];

  // Can / kaynak değişimi
  let cpDegisim = 0;
  if (zarSonuc.hasar > 0) cpDegisim -= zarSonuc.hasar;
  if (zarSonuc.felaket && secenek.hasarFelaket) cpDegisim -= secenek.hasarFelaket;
  if (zarSonuc.basarili && secenek.sifaBasari) cpDegisim += secenek.sifaBasari;
  if (Number.isFinite(secenek.cpDegisim)) cpDegisim += secenek.cpDegisim;

  const yenilgiDestekli = Boolean(senaryo.yenilgiSahnesi && senaryo.sahneler[senaryo.yenilgiSahnesi]);
  yeni.cp = Math.max(yenilgiDestekli ? 0 : 1, Math.min(yeni.maxCp, yeni.cp + cpDegisim));

  // Gerçek dallanan hedef sahne seçimi
  let sonrakiId = secenek.sonraki;
  if (zarSonuc.kritik && secenek.sonrakiKritik) sonrakiId = secenek.sonrakiKritik;
  else if (zarSonuc.felaket && secenek.sonrakiFelaket) sonrakiId = secenek.sonrakiFelaket;
  else if (zarSonuc.basarili && secenek.sonrakiBasari) sonrakiId = secenek.sonrakiBasari;
  else if (!zarSonuc.basarili && secenek.sonrakiBasarisiz) sonrakiId = secenek.sonrakiBasarisiz;

  if (yeni.cp <= 0 && yenilgiDestekli) {
    sonrakiId = senaryo.yenilgiSahnesi;
  }

  // Dinamik son yönlendirme (sahne bir 'sonSecici' işlevi/tablosu taşıyorsa)
  const hedefSahne = senaryo.sahneler[sonrakiId];
  if (hedefSahne?.sonYonlendir && typeof hedefSahne.sonYonlendir === 'function') {
    const yon = hedefSahne.sonYonlendir(yeni);
    if (yon && senaryo.sahneler[yon]) sonrakiId = yon;
  }

  const nihaiSahne = senaryo.sahneler[sonrakiId];
  yeni.sahneId = sonrakiId;
  yeni.ziyaretEdilen.push(sonrakiId);
  if (nihaiSahne && (nihaiSahne.bitis || !nihaiSahne.secenekler?.length)) {
    yeni.bitti = true;
    yeni.sonId = sonrakiId;
  }

  const etkiler = [];
  if (eklenenAdlar.length) etkiler.push(`Eşya: +${eklenenAdlar.join(', ')}`);
  if (itibarNotlari.length) etkiler.push(`İtibar: ${itibarNotlari.join(', ')}`);
  if (cpDegisim !== 0) etkiler.push(`Kaynak: ${cpDegisim > 0 ? '+' : ''}${cpDegisim}`);
  if (secenek.etki) etkiler.push(secenek.etki + (zarSonuc.basarili ? '' : ' (Bedelli)'));

  const temizEtiket = String(secenek.etiket || '').replace(/\s*\([^)]+\)\s*$/, '');
  yeni.gunluk.push({
    tur: yeni.gunluk.length,
    sahneId: durum.sahneId,
    tip: secenek.zarYok ? 'karar' : 'zar',
    secim: temizEtiket,
    ozet: zarSonuc.ozet,
    basarili: zarSonuc.basarili,
    etkiler,
    metin: `${temizEtiket} → ${zarSonuc.ozet}`,
  });

  return {
    durum: yeni,
    engellendi: false,
    zarSonuc: {
      ...zarSonuc,
      ekBonus: toplamEkBonus,
      otomatikBonus: kontrol.otomatikBonus,
      avantajEsya: kontrol.avantajEsya,
      sonraki: sonrakiId,
      eklenenAdlar,
      itibarNotlari,
      cpDegisim,
      etkiler,
    },
  };
}

export function geriAl(durum) {
  if (!durum?.gecmis?.length) return { durum, geriAlindi: false };
  const yeni = klonla(durum);
  const onceki = yeni.gecmis.pop();
  yeni.sahneId = onceki.sahneId;
  yeni.cp = onceki.cp;
  yeni.envanter = onceki.envanter;
  yeni.bayraklar = onceki.bayraklar;
  yeni.itibar = onceki.itibar;
  yeni.aktifBonus = onceki.aktifBonus;
  yeni.atisSayisi = onceki.atisSayisi;
  yeni.basariSayisi = onceki.basariSayisi;
  yeni.kritikSayisi = onceki.kritikSayisi;
  yeni.felaketSayisi = onceki.felaketSayisi;
  yeni.ziyaretEdilen = onceki.ziyaretEdilen;
  yeni.gunluk = yeni.gunluk.slice(0, onceki.gunlukUzunluk);
  yeni.bitti = onceki.bitti;
  yeni.sonId = onceki.sonId;
  return { durum: yeni, geriAlindi: true };
}

export function durumSerilestir(durum) {
  return JSON.stringify({ ...durum, surum: MOTOR_SURUM });
}

export function durumYukle(metin, senaryo) {
  if (!metin) return null;
  try {
    const d = typeof metin === 'string' ? JSON.parse(metin) : metin;
    if (!d || d.surum !== MOTOR_SURUM || d.senaryoId !== senaryo.id) return null;
    if (!senaryo.sahneler?.[d.sahneId]) return null;
    return d;
  } catch {
    return null;
  }
}

export function grafDogrula(senaryo) {
  const hatalar = [];
  const baslangic = senaryo.baslangicSahne || 'giris';
  const sahneler = senaryo.sahneler || {};
  if (!sahneler[baslangic]) {
    return { gecerli: false, hatalar: [`${senaryo.id}: başlangıç sahnesi '${baslangic}' yok`], sonlar: [], ulasilabilir: 0, dallanmaSayisi: 0 };
  }

  const hedefler = (o) => [o.sonraki, o.sonrakiBasari, o.sonrakiBasarisiz, o.sonrakiKritik, o.sonrakiFelaket].filter(Boolean);
  const ziyaret = new Set([baslangic]);
  const kuyruk = [baslangic];
  let dallanmaSayisi = 0;

  while (kuyruk.length) {
    const id = kuyruk.shift();
    const s = sahneler[id];
    const secenekler = s.secenekler || [];
    const sahneHedefSeti = new Set();
    for (const o of secenekler) {
      const hs = hedefler(o);
      if (!hs.length) hatalar.push(`${senaryo.id}/${id}/${o.id}: hedef sahne yok`);
      for (const h of hs) {
        sahneHedefSeti.add(h);
        if (!sahneler[h]) {
          hatalar.push(`${senaryo.id}/${id}/${o.id} -> '${h}' tanımlı değil`);
        } else if (!ziyaret.has(h)) {
          ziyaret.add(h);
          kuyruk.push(h);
        }
      }
    }
    if (sahneHedefSeti.size >= 2) dallanmaSayisi++;
  }

  if (senaryo.yenilgiSahnesi) {
    if (!sahneler[senaryo.yenilgiSahnesi]) {
      hatalar.push(`${senaryo.id}: yenilgiSahnesi '${senaryo.yenilgiSahnesi}' tanımlı değil`);
    } else {
      ziyaret.add(senaryo.yenilgiSahnesi);
    }
  }

  const sonlar = [...ziyaret].filter((id) => {
    const s = sahneler[id];
    return s && (s.bitis || !s.secenekler?.length);
  });

  const erisilmez = Object.keys(sahneler).filter((id) => !ziyaret.has(id));
  for (const id of erisilmez) hatalar.push(`${senaryo.id}: '${id}' sahnesine hiçbir yoldan ulaşılamıyor`);

  return {
    gecerli: hatalar.length === 0,
    hatalar,
    sonlar,
    ulasilabilir: ziyaret.size,
    dallanmaSayisi,
  };
}
