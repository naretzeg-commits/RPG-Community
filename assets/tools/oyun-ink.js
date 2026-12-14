// Inkle Ink / inkjs (MIT) tarayıcı adaptörü.
// assets/vendor/ink.min.js betiğini yalnızca ihtiyaç duyulduğunda bir kez yükler.

let inkPromise = null;

export function inkYukle(kok = '../../') {
  if (typeof window !== 'undefined' && window.inkjs) return Promise.resolve(window.inkjs);
  if (inkPromise) return inkPromise;
  inkPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = kok + 'assets/vendor/ink.min.js';
    s.async = true;
    s.onload = () => (window.inkjs ? resolve(window.inkjs) : reject(new Error('inkjs yüklenemedi')));
    s.onerror = () => reject(new Error('ink.min.js ağ hatası'));
    document.head.append(s);
  });
  return inkPromise;
}

export async function inkOykusuBaslat(inkKaynak, kok = '../../') {
  const inkjs = await inkYukle(kok);
  const story = typeof inkKaynak === 'string' && !inkKaynak.trim().startsWith('{')
    ? new inkjs.Compiler(inkKaynak).Compile()
    : new inkjs.Story(inkKaynak);

  return {
    story,
    ilerle() {
      const satirlar = [];
      const etiketler = [];
      while (story.canContinue) {
        const metin = story.Continue().trim();
        if (metin) satirlar.push(metin);
        if (story.currentTags?.length) etiketler.push(...story.currentTags);
      }
      return {
        satirlar,
        etiketler,
        secimler: story.currentChoices.map((c) => ({ index: c.index, metin: c.text })),
        bitti: !story.canContinue && story.currentChoices.length === 0,
      };
    },
    sec(index) {
      story.ChooseChoiceIndex(index);
      return this.ilerle();
    },
  };
}
