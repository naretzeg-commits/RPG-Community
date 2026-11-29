// Oyuncu Oturum Notu ve Grup Ganimet Bölüştürücü (1 ap = 10 gp = 100 bp).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function ganimetBol({ altin = 0, gumus = 0, bakir = 0, kisi = 4 } = {}) {
  const n = Math.max(1, Math.min(20, Number(kisi) || 1));
  const toplamBakir = Math.max(0, Math.floor(Number(altin) || 0) * 100 + Math.floor(Number(gumus) || 0) * 10 + Math.floor(Number(bakir) || 0));
  const kisiBakir = Math.floor(toplamBakir / n);
  const artan = toplamBakir % n;
  const parcala = (bp) => ({ ap: Math.floor(bp / 100), gp: Math.floor((bp % 100) / 10), bp: bp % 10 });
  return { kisi: n, toplamBakir, kisiBasi: parcala(kisiBakir), artan: parcala(artan) };
}

export function oyuncuNotuMetin({ karakter = 'Karakter', notlar = '', envanter = '', bolum = null } = {}) {
  const b = bolum || ganimetBol({});
  return [
    `# ${karakter.trim() || 'Karakter'} — Oyuncu Oturum Notu`,
    '',
    `Ganimet paylaşımı (${b.kisi} kişi): Kişi başı ${b.kisiBasi.ap} ap, ${b.kisiBasi.gp} gp, ${b.kisiBasi.bp} bp (artan: ${b.artan.ap} ap, ${b.artan.gp} gp, ${b.artan.bp} bp)`,
    '',
    '## Çanta ve Eşyalar',
    envanter.trim() || '-',
    '',
    '## Oturum Notları',
    notlar.trim() || '-',
  ].join('\n');
}
