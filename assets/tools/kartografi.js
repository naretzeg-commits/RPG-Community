// Modüler Prosedürel Kartografi Motoru — Ana Kayıt Defteri (Facade)
export { STILLER, seedSayi } from './kartografi/cekirdek.js?v=4';
import { bolgeUret, KITA_KATEGORILER } from './kartografi/kita.js?v=4';
import { sehirUret, SEHIR_KATEGORILER } from './kartografi/sehir.js?v=4';
import { koyUret, KOY_KATEGORILER } from './kartografi/koy.js?v=4';
import { magaraUret, MAGARA_KATEGORILER } from './kartografi/magara.js?v=4';
import { zindanUret, ZINDAN_KATEGORILER } from './kartografi/zindan.js?v=4';
import { binaUret, BINA_KATEGORILER } from './kartografi/bina.js?v=4';

export { bolgeUret, sehirUret, koyUret, magaraUret, zindanUret, binaUret };

export const MOD_KATEGORILER = {
  bolge: KITA_KATEGORILER,
  sehir: SEHIR_KATEGORILER,
  koy: KOY_KATEGORILER,
  magara: MAGARA_KATEGORILER,
  zindan: ZINDAN_KATEGORILER,
  bina: BINA_KATEGORILER,
};

export function kartografiUret({ mod = 'zindan', seed = Date.now(), stil = 'parsomen', boyut = 'orta', kategori = 'rastgele', gorunum = 'magara', kat = 'zemin', esya = true } = {}) {
  if (mod === 'bolge') return bolgeUret({ seed, stil, kategori });
  if (mod === 'sehir') return sehirUret({ seed, stil, boyut, kategori });
  if (mod === 'koy') return koyUret({ seed, stil, boyut, kategori });
  if (mod === 'magara') return magaraUret({ seed, stil, gorunum, kategori });
  if (mod === 'bina') return binaUret({ seed, stil, boyut, kategori, kat, esya });
  return zindanUret({ seed, stil, boyut, kategori });
}
