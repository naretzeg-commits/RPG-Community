// Tarayıcıda resmî doldurulabilir karakter kağıdı PDF'lerini
// (D&D 5e, Cairn, Fate Condensed, Dehlizler & Devler) pdf-lib ile canlı doldurur ve indirir.

const PDF_LIB_CDN = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/+esm';
const FONTKIT_CDN = 'https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/+esm';
const TR_FONT_URL = '../../assets/pdf/tr-font.ttf';

// Font yüklenemezse WinAnsi fallback; font yüklendiyse tam Türkçe Unicode korunur.
function winAnsi(s) {
  return String(s ?? '')
    .replace(/ğ/g, 'g').replace(/Ğ/g, 'G')
    .replace(/ş/g, 's').replace(/Ş/g, 'S')
    .replace(/ı/g, 'i').replace(/İ/g, 'I')
    .replace(/–|—/g, '-')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/·/g, '|')
    .replace(/[^\x09\x0A\x0D\x20-\xFF]/g, '');
}

function temizMetin(s, unicode) {
  const str = String(s ?? '').replace(/–|—/g, '-').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/·/g, '|');
  return unicode ? str : winAnsi(str);
}

const fmt = (n) => (Number(n) >= 0 ? `+${Number(n)}` : `${Number(n)}`);

const ST_MAP = {
  GÜÇ: ['ST Strength', 'Check Box 11'],
  ÇEV: ['ST Dexterity', 'Check Box 18'],
  DAY: ['ST Constitution', 'Check Box 19'],
  ZEK: ['ST Intelligence', 'Check Box 20'],
  BİL: ['ST Wisdom', 'Check Box 21'],
  KAR: ['ST Charisma', 'Check Box 22'],
};

const SKILL_MAP = {
  Acrobatics: ['Acrobatics', 'Check Box 23'],
  'Animal Handling': ['Animal', 'Check Box 24'],
  Arcana: ['Arcana', 'Check Box 25'],
  Athletics: ['Athletics', 'Check Box 26'],
  Deception: ['Deception ', 'Check Box 27'],
  History: ['History ', 'Check Box 28'],
  Insight: ['Insight', 'Check Box 29'],
  Intimidation: ['Intimidation', 'Check Box 30'],
  Investigation: ['Investigation ', 'Check Box 31'],
  Medicine: ['Medicine', 'Check Box 32'],
  Nature: ['Nature', 'Check Box 33'],
  Perception: ['Perception ', 'Check Box 34'],
  Performance: ['Performance', 'Check Box 35'],
  Persuasion: ['Persuasion', 'Check Box 36'],
  Religion: ['Religion', 'Check Box 37'],
  'Sleight of Hand': ['SleightofHand', 'Check Box 38'],
  Stealth: ['Stealth ', 'Check Box 39'],
  Survival: ['Survival', 'Check Box 40'],
};

let pdfLibCache = null;
let trFontAssetsCache = null;

async function loadPdfLib() {
  if (!pdfLibCache) pdfLibCache = await import(PDF_LIB_CDN);
  return pdfLibCache;
}

async function loadTrFontAssets() {
  if (!trFontAssetsCache) {
    trFontAssetsCache = Promise.all([
      import(FONTKIT_CDN).then((m) => m.default || m),
      fetch(TR_FONT_URL).then((r) => (r.ok ? r.arrayBuffer() : null)),
    ]).catch(() => [null, null]);
  }
  return trFontAssetsCache;
}

export async function resmi5ePdfIndir(k, sablonUrl = '../../assets/pdf/5E_CharacterSheet_Fillable.pdf?v=2') {
  const { setText, setCheck, kaydetVeIndir } = await pdfSablonYukle(sablonUrl);

  const ad = k.ad || 'Adsız Karakter';
  const seviye = k.seviye || 1;
  const ekSev = k.ekSinif && k.ekSeviye > 0 ? k.ekSeviye : 0;
  const sinifEtiket = ekSev > 0
    ? `${k.sinif.ad} ${seviye} / ${k.ekSinif.ad} ${ekSev}`
    : `${k.sinif.ad} ${seviye}`;
  setText('CharacterName', ad);
  setText('CharacterName 2', ad);
  setText('ClassLevel', sinifEtiket);
  setText('Race ', k.irk.ad);
  setText('Background', typeof k.gecmis === 'string' ? k.gecmis : (k.gecmis?.ad || ''));
  setText('XP', '0');
  setText('ProfBonus', fmt(k.uzmanlik ?? 2));
  setText('AC', String(k.zs));
  setText('Initiative', fmt(k.modlar?.ÇEV ?? 0));
  setText('Speed', `${String(k.hiz).replace('.', ',')} m`);
  setText('HPMax', String(k.cp));
  setText('HPCurrent', String(k.cp));
  setText('HDTotal', String(seviye + ekSev));
  setText('HD', ekSev > 0 ? `${seviye}d${k.sinif.zar || 8}+${ekSev}d${k.ekSinif.zar || 8}` : `${seviye}d${k.sinif.zar || 8}`);

  // 6 Temel Yetenek
  setText('STR', String(k.puan.GÜÇ)); setText('STRmod', fmt(k.modlar.GÜÇ));
  setText('DEX', String(k.puan.ÇEV)); setText('DEXmod ', fmt(k.modlar.ÇEV));
  setText('CON', String(k.puan.DAY)); setText('CONmod', fmt(k.modlar.DAY));
  setText('INT', String(k.puan.ZEK)); setText('INTmod', fmt(k.modlar.ZEK));
  setText('WIS', String(k.puan.BİL)); setText('WISmod', fmt(k.modlar.BİL));
  setText('CHA', String(k.puan.KAR)); setText('CHamod', fmt(k.modlar.KAR));

  // Kurtarma Atışları
  for (const st of k.kurtarma || []) {
    const m = ST_MAP[st.yetenek];
    if (!m) continue;
    setText(m[0], fmt(st.bonus));
    setCheck(m[1], st.usta);
  }

  // 18 Beceri + Pasif Algı
  let pasif = 10 + (k.modlar?.BİL ?? 0);
  for (const b of k.beceriler || []) {
    const m = SKILL_MAP[b.en || b.id];
    if (!m) continue;
    setText(m[0], fmt(b.bonus));
    setCheck(m[1], b.usta);
    if ((b.en || b.id) === 'Perception') pasif = 10 + b.bonus;
  }
  setText('Passive', String(pasif));

  // Silahlar / Saldırılar
  const saldirilar = Array.isArray(k.saldirilar) ? k.saldirilar : [];
  const wpnFields = [
    ['Wpn Name', 'Wpn1 AtkBonus', 'Wpn1 Damage'],
    ['Wpn Name 2', 'Wpn2 AtkBonus ', 'Wpn2 Damage '],
    ['Wpn Name 3', 'Wpn3 AtkBonus  ', 'Wpn3 Damage '],
  ];
  saldirilar.slice(0, 3).forEach((w, i) => {
    const adKisa = String(w.ad || '').replace(/\s*\([^)]*\)/g, '').trim().slice(0, 14);
    const atk = w.isabet != null ? String(w.isabet) : (w.saldiri != null ? fmt(w.saldiri) : '');
    const hasar = w.hasar || (w.hasarZar ? `${w.hasarZar}${w.hasarMod ? fmt(w.hasarMod) : ''} ${String(w.hasarTur || '').slice(0, 6)}`.trim() : '');
    setText(wpnFields[i][0], adKisa, 8.5);
    setText(wpnFields[i][1], atk, 9);
    setText(wpnFields[i][2], hasar.slice(0, 16), 8);
  });

  // Ekipman, Özellikler, Diller
  const ekipman = Array.isArray(k.ekipman?.liste) ? k.ekipman.liste.map((x) => `- ${x}`).join('\n') : '';
  setText('Equipment', ekipman, 8.5);
  const ozListe = [
    ...(Array.isArray(k.sinif?.ozellikler) ? k.sinif.ozellikler : []),
    ...(Array.isArray(k.irk?.ozellikler) ? k.irk.ozellikler : []),
    ...(Array.isArray(k.ozellikler) ? k.ozellikler : []),
    ...(Array.isArray(k.altSinif?.ozellikler)
      ? k.altSinif.ozellikler.filter(([sv]) => sv <= seviye).map(([sv, m]) => `${sv}. sv: ${m}`)
      : []),
    ...(ekSev > 0 && Array.isArray(k.ekSinif?.ozellikler)
      ? k.ekSinif.ozellikler.map((m) => `[${k.ekSinif.ad}] ${m}`)
      : []),
  ].map((o) => `- ${typeof o === 'string' ? o : (o.ad ? `${o.ad}: ${o.metin || ''}` : '')}`).filter(Boolean).join('\n');
  setText('Features and Traits', ozListe, 8);
  const diller = [
    Array.isArray(k.diller) && k.diller.length ? `Diller: ${k.diller.join(', ')}` : '',
    k.zirhEgitimi ? `Zırh: ${k.zirhEgitimi}` : '',
    k.karanlik ? `Karanlık görüş: ${k.karanlik} m` : '',
  ].filter(Boolean).join('\n');
  setText('ProficienciesLang', diller, 8.5);

  // 3. Sayfa: Büyüler (1–9. seviye tüm yuvalar)
  if (k.buyu) {
    setText('Spellcasting Class 2', k.sinif.ad);
    setText('SpellcastingAbility 2', k.buyu.yetenek || '');
    setText('SpellSaveDC  2', String(k.buyu.zd || ''));
    setText('SpellAtkBonus 2', fmt(k.buyu.saldiri ?? 0));
    if (Array.isArray(k.buyu.yuvalar) && k.buyu.yuvalar.length) {
      k.buyu.yuvalar.slice(0, 9).forEach((adet, idx) => {
        if (adet > 0) {
          setText(`SlotsTotal ${19 + idx}`, String(adet));
          setText(`SlotsRemaining ${19 + idx}`, '0');
        }
      });
    } else if (k.buyu.yuva) {
      setText('SlotsTotal 19', String(k.buyu.yuva));
      setText('SlotsRemaining 19', '0');
    }
    const cantripFields = ['Spells 1014', 'Spells 1016', 'Spells 1017', 'Spells 1018', 'Spells 1019', 'Spells 1020', 'Spells 1021', 'Spells 1022'];
    (k.buyu.secili?.hile || []).slice(0, cantripFields.length).forEach((b, i) => {
      setText(cantripFields[i], b.tr ? `${b.en} (${b.tr})` : b.en);
    });
    const lvl1Fields = ['Spells 1015', 'Spells 1023', 'Spells 1024', 'Spells 1025', 'Spells 1026', 'Spells 1027', 'Spells 1028', 'Spells 1029'];
    (k.buyu.secili?.seviye1 || []).slice(0, lvl1Fields.length).forEach((b, i) => {
      setText(lvl1Fields[i], b.tr ? `${b.en} (${b.tr})` : b.en);
    });
  }

  return kaydetVeIndir(`5e-${slugla(ad)}.pdf`);
}

function slugla(ad) {
  return winAnsi(ad).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'karakter';
}

function pdfIndirTetikle(outBytes, dosya) {
  const blob = new Blob([outBytes], { type: 'application/pdf' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = dosya;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return dosya;
}

async function pdfSablonYukle(sablonUrl) {
  const [{ PDFDocument }, res, [fontkit, fontBytes]] = await Promise.all([
    loadPdfLib(),
    fetch(sablonUrl),
    loadTrFontAssets(),
  ]);
  if (!res.ok) throw new Error('Resmî PDF şablonu yüklenemedi.');
  const pdfDoc = await PDFDocument.load(await res.arrayBuffer());
  let trFont = null;
  if (fontkit && fontBytes) {
    try {
      pdfDoc.registerFontkit(fontkit);
      trFont = await pdfDoc.embedFont(fontBytes, { subset: true });
    } catch {
      trFont = null;
    }
  }
  const form = pdfDoc.getForm();
  const setText = (name, val, fontSize) => {
    try {
      const f = form.getTextField(name);
      if (fontSize) { try { f.setFontSize(fontSize); } catch {} }
      f.setText(temizMetin(val, Boolean(trFont)));
    } catch {}
  };
  const setCheck = (name, checked) => {
    if (!checked) return;
    try { form.getCheckBox(name).check(); } catch {}
  };
  const kaydetVeIndir = async (dosya) => {
    if (trFont) {
      try { form.updateFieldAppearances(trFont); } catch {}
    }
    return pdfIndirTetikle(await pdfDoc.save(), dosya);
  };
  return { pdfDoc, form, setText, setCheck, kaydetVeIndir };
}

export async function resmiCairnPdfIndir(c, sablonUrl = '../../assets/pdf/Cairn_Character_Sheet_Fillable.pdf') {
  const { setText, kaydetVeIndir } = await pdfSablonYukle(sablonUrl);
  const ad = c.ad || 'Adsız';
  setText('Name', c.gecmis ? `${ad} (${c.gecmis})` : ad);
  setText('STR Current', String(c.guc));
  setText('STR Max', String(c.guc));
  setText('DEX Current', String(c.cev));
  setText('DEX Max', String(c.cev));
  setText('WIL Current', String(c.ira));
  setText('WIL Max', String(c.ira));
  setText('HP Current', String(c.kp));
  setText('HP Max', String(c.kp));
  const zirhMatch = String(c.zirh || '').match(/(\d+)\s*Z[ıi]rh/i);
  setText('Armor', zirhMatch ? zirhMatch[1] : '0');
  setText('GP', String(c.altin ?? 0));

  const esyalar = [c.silah, c.zirh, ...(Array.isArray(c.esya) ? c.esya : [])].filter(Boolean);
  esyalar.slice(0, 10).forEach((item, idx) => {
    setText(`Slot${idx + 1}`, item);
  });
  setText('Notes', [
    c.gecmis ? `Geçmiş: ${c.gecmis}` : '',
    c.ozellik ? `Özellik: ${c.ozellik}` : '',
  ].filter(Boolean).join('\n'));

  return kaydetVeIndir(`cairn-${slugla(ad)}.pdf`);
}

const FATE_SKILL_MAP = {
  'Bilgi': 'Skill Academics',
  'Atletizm': 'Skill Athletics',
  'Hırsızlık': 'Skill Burglary',
  'Temaslar': 'Skill Contacts',
  'Zanaat': 'Skill Crafts',
  'Aldatma': 'Skill Deceive',
  'Sürüş': 'Skill Drive',
  'Empati': 'Skill Empathy',
  'Çatışma': 'Skill Fight',
  'Araştırma': 'Skill Investigate',
  'Mühendislik': 'Skill Lore',
  'Dikkat': 'Skill Notice',
  'Vücut': 'Skill Physique',
  'Kışkırtma': 'Skill Provoke',
  'İletişim': 'Skill Rapport',
  'Kaynaklar': 'Skill Resources',
  'Nişancılık': 'Skill Shoot',
  'Gizlilik': 'Skill Stealth',
  'İrade': 'Skill Will',
};

export async function resmiFatePdfIndir(k, sablonUrl = '../../assets/pdf/Fate_Condensed_Character_Sheet_Fillable.pdf') {
  const { setText, kaydetVeIndir } = await pdfSablonYukle(sablonUrl);
  const ad = k.ad || 'Yeni Karakter';
  setText('Character Name', ad);
  setText('Aspect High Concept', k.anaKavram || '');
  setText('Aspect Trouble', k.sorun || '');
  setText('Aspect Relationship', k.bag || '');
  setText('Stunts', k.numara || '');
  setText('Refresh', String(k.yenileme ?? 3));

  const seviyeler = [
    ['arti4', '4'],
    ['arti3', '3'],
    ['arti2', '2'],
    ['arti1', '1'],
  ];
  for (const [key, val] of seviyeler) {
    for (const beceri of k.piramit?.[key] || []) {
      const alan = FATE_SKILL_MAP[beceri];
      if (alan) setText(alan, val);
    }
  }

  return kaydetVeIndir(`fate-${slugla(ad)}.pdf`);
}

function bxModHesap(p) {
  if (p <= 3) return -3;
  if (p <= 5) return -2;
  if (p <= 8) return -1;
  if (p <= 12) return 0;
  if (p <= 15) return 1;
  if (p <= 17) return 2;
  return 3;
}

const DEHLIZLER_HEDEF_DP = {
  savasci: '2000', ruhban: '1500', buyucu: '2500', hirsiz: '1200',
  cuce: '2200', elf: '4000', bucukluk: '2000',
};

export async function resmiDehlizlerPdfIndir(k, sablonUrl = '../../assets/pdf/Dehlizler_ve_Devler_Karakter_Kagidi_Fillable.pdf') {
  const { setText, setCheck, kaydetVeIndir } = await pdfSablonYukle(sablonUrl);
  const ad = k.ad || 'Maceracı';
  const o = k.ozellikler || {};
  const mKuv = bxModHesap(o.KUV ?? 10);
  const mZek = bxModHesap(o.ZEK ?? 10);
  const mBil = bxModHesap(o.BİL ?? 10);
  const mCev = bxModHesap(o.ÇEV ?? 10);
  const mBun = bxModHesap(o.BÜN ?? 10);
  const mKar = bxModHesap(o.KAR ?? 10);

  setText('Ad', ad);
  setText('Taraf', k.taraf || 'Tarafsızlık');
  setText('Sinif', k.sinif?.ad || '');
  setText('Seviye', '1');
  setText('Tecrube', '0');
  setText('TecrubeHedef', DEHLIZLER_HEDEF_DP[k.sinif?.id] || '2000');

  setText('KUV', String(o.KUV ?? 10));
  setText('ZEK', String(o.ZEK ?? 10));
  setText('BIL', String(o.BİL ?? 10));
  setText('CEV', String(o.ÇEV ?? 10));
  setText('BUN', String(o.BÜN ?? 10));
  setText('KAR', String(o.KAR ?? 10));

  setText('KUV_Dovus', fmt(mKuv));
  setText('KUV_Hasar', fmt(mKuv));
  setText('KUV_Kapi', `${Math.max(1, Math.min(5, 2 + mKuv))}/6`);
  setText('ZEK_Diller', String(Math.max(0, mZek)));
  setText('BIL_Buyu', fmt(mBil));
  setText('CEV_ZS', fmt(mCev));
  setText('CEV_Atis', fmt(mCev));
  setText('CEV_Oncelik', fmt(mCev));
  setText('BUN_Can', fmt(mBun));
  setText('KAR_Tepki', fmt(mKar));
  setText('KAR_Yardimci', String(Math.max(1, 4 + mKar)));
  setText('KAR_Sadakat', String(Math.max(4, 7 + mKar)));

  const zirhStr = String(k.sinif?.zirh || '');
  const agir = /Örgü|Levha/i.test(zirhStr);
  setText('Hareket', agir ? '27m' : '36m');
  setText('Karsilasma', agir ? '9m' : '12m');
  setText('ZS', String(k.zsInen ?? 9));
  setText('Kalkan', /Kalkan/i.test(zirhStr) ? '-1' : '0');
  setText('CP', String(k.cp ?? 1));
  setText('CP_Azami', String(k.cp ?? 1));

  setText('Silahlar', String(k.silah || '').replace(/\s+ve\s+/i, '\n'));
  setText('Diller', k.diller || 'Kamuca');

  if (/Levha/i.test(zirhStr)) setCheck('Zirh_Levha', true);
  else if (/Örgü/i.test(zirhStr)) setCheck('Zirh_Orgu', true);
  else if (/Deri/i.test(zirhStr)) setCheck('Zirh_Deri', true);
  else setCheck('Zirh_Zirhsiz', true);

  setText('BuyuluEsyalar', k.sinif?.ozellik || '');
  setText('BuyuDefteri', (k.sinif?.id === 'buyucu' || k.sinif?.id === 'elf') ? '1. Seviye: 1 Kadim Büyü (Hakem ile belirlenir)' : '-');
  setText('Techizat', [zirhStr, ...(Array.isArray(k.esya) ? k.esya : [])].filter(Boolean).join('\n'));
  setText('Ganimet', `${k.servet ?? 0} as\n(Altın Sikke)`);

  const kurt = String(k.sinif?.kurtulma || '').match(/\d+/g) || [];
  if (kurt.length >= 5) {
    setText('Kurtulma_Olum', kurt[0]);
    setText('Kurtulma_Asa', kurt[1]);
    setText('Kurtulma_Felc', kurt[2]);
    setText('Kurtulma_Ejderha', kurt[3]);
    setText('Kurtulma_Buyu', kurt[4]);
  }

  return kaydetVeIndir(`dehlizler-${slugla(ad)}.pdf`);
}
