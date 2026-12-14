// Tarayıcıda resmî doldurulabilir D&D 5e Character Sheet PDF'ini (5E_CharacterSheet_Fillable.pdf)
// pdf-lib ile canlı doldurur ve indirir.

const PDF_LIB_CDN = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/+esm';

// PDF gömülü Helvetica (WinAnsi) fontu ğ/ş/ı/İ karakterlerini desteklemez;
// okunabilirliğini kaybetmeden WinAnsi-güvenli ASCII karşılıklarına çevirir.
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
async function loadPdfLib() {
  if (!pdfLibCache) pdfLibCache = await import(PDF_LIB_CDN);
  return pdfLibCache;
}

export async function resmi5ePdfIndir(k, sablonUrl = '../../assets/pdf/5E_CharacterSheet_Fillable.pdf') {
  const [{ PDFDocument }, res] = await Promise.all([loadPdfLib(), fetch(sablonUrl)]);
  if (!res.ok) throw new Error('5e PDF şablonu yüklenemedi.');
  const bytes = await res.arrayBuffer();
  const pdfDoc = await PDFDocument.load(bytes);
  const form = pdfDoc.getForm();

  const setText = (name, val) => {
    try { form.getTextField(name).setText(winAnsi(val)); } catch {}
  };
  const setCheck = (name, checked) => {
    if (!checked) return;
    try { form.getCheckBox(name).check(); } catch {}
  };

  const ad = k.ad || 'Adsiz Karakter';
  const seviye = k.seviye || 1;
  setText('CharacterName', ad);
  setText('CharacterName 2', ad);
  setText('ClassLevel', `${k.sinif.ad} ${seviye}`);
  setText('Race ', k.irk.ad);
  setText('Background', k.gecmis?.ad || '');
  setText('XP', '0');
  setText('ProfBonus', fmt(k.uzmanlik ?? 2));
  setText('AC', String(k.zs));
  setText('Initiative', fmt(k.modlar?.ÇEV ?? 0));
  setText('Speed', `${String(k.hiz).replace('.', ',')} m`);
  setText('HPMax', String(k.cp));
  setText('HPCurrent', String(k.cp));
  setText('HDTotal', String(seviye));
  setText('HD', `${seviye}d${k.sinif.zar || 8}`);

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
    setText(wpnFields[i][0], (w.ad || '').slice(0, 14));
    setText(wpnFields[i][1], w.isabet || w.saldiri || '');
    setText(wpnFields[i][2], (w.hasar || '').slice(0, 14));
  });

  // Ekipman, Özellikler, Diller
  const ekipman = Array.isArray(k.ekipman?.liste) ? k.ekipman.liste.join('\n') : '';
  setText('Equipment', ekipman);
  const ozellikler = [
    ...(Array.isArray(k.ozellikler) ? k.ozellikler : []),
    ...(Array.isArray(k.irk?.ozellik) ? k.irk.ozellik : []),
  ].map((o) => `- ${typeof o === 'string' ? o : (o.ad ? `${o.ad}: ${o.metin || ''}` : '')}`).filter(Boolean).join('\n');
  setText('Features and Traits', ozellikler);
  const diller = Array.isArray(k.diller) ? `Diller: ${k.diller.join(', ')}` : '';
  setText('ProficienciesLang', diller);

  // 3. Sayfa: Büyüler
  if (k.buyu) {
    setText('Spellcasting Class 2', k.sinif.ad);
    setText('SpellcastingAbility 2', k.buyu.yetenek || '');
    setText('SpellSaveDC  2', String(k.buyu.zd || ''));
    setText('SpellAtkBonus 2', fmt(k.buyu.saldiri ?? 0));
    if (k.buyu.yuva) {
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

  const outBytes = await pdfDoc.save();
  const blob = new Blob([outBytes], { type: 'application/pdf' });
  const dosya = `5e-${winAnsi(ad).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'karakter'}.pdf`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = dosya;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return dosya;
}
