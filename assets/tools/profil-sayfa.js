import {
  ROLLER, SISTEMLER, aktifKullanici, okuJson, profilOku, profilYaz,
  istatistikTopla, seviyeHesapla, rozetlerHesapla, oyuncuKartiPngIndir,
  discordProfilMetni, bulutDurumDinle, bulutaKaydet, buluttanIndir,
  bulutSil, cikisYap, girisModaliAc,
} from './bulut-hesap.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

if ($('pr-rol') && $('pr-sistem')) {
  $('pr-rol').innerHTML = ROLLER.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
  $('pr-sistem').innerHTML = SISTEMLER.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
}

function profilCiz(user) {
  if (!$('h')) return;
  const pr = profilOku();
  const st = istatistikTopla();
  const sv = seviyeHesapla(st, !!user);
  const roz = rozetlerHesapla(st, !!user);
  const meta = user?.user_metadata || {};
  const ad = meta.full_name || meta.name || meta.preferred_username || 'Yerel Oyuncu Profilim';

  $('h').textContent = ad;
  $('pr-seviye-ust').textContent = `SEVİYE ${sv.seviye} · ${sv.unvan.toUpperCase()} (${sv.xp} XP)`;
  $('pr-xp-dolgu').style.width = `${sv.yuzde}%`;
  $('pr-alt').textContent = (user ? 'Bulut eşitleme aktif (RLS) · ' : 'Yerel tarayıcı profili · ') + `${pr.rol} · Favori: ${pr.sistem}` + (pr.not ? ` · "${pr.not}"` : '');

  const av = $('pr-avatar');
  if (/^https:\/\//.test(meta.avatar_url || '')) {
    av.innerHTML = `<img src="${esc(meta.avatar_url)}" alt="" style="width:100%;height:100%;border-radius:999px;object-fit:cover;">`;
  } else {
    av.textContent = ad.trim().charAt(0).toUpperCase() || 'R';
  }

  $('pr-giris-btn').textContent = user ? 'Çıkış Yap' : 'Discord / Google ile Bağla';
  $('pr-giris-btn').dataset.mod = user ? 'cikis' : 'giris';
  $('pr-indir').hidden = !user;
  $('pr-sil').hidden = !user;
  $('pr-rol').value = pr.rol;
  $('pr-sistem').value = pr.sistem;
  $('pr-not').value = pr.not;

  $('pr-statlar').innerHTML = [
    ['../araclar/karakter/', st.karakter, 'Karakter'],
    ['../araclar/buyuler/', st.buyu, 'Büyü Kitabı'],
    ['../araclar/canta/', st.canta, 'Masa Çantam'],
    ['../kulliyat/', st.oynanan, 'Oynanan RPG'],
    ['../bestiyer/', st.deste, 'Bestiyer Deste'],
    ['../araclar/', st.fav, 'Favori Araç'],
  ].map(([u, d, t]) => `<a class="bh-stat" href="${u}"><b>${d}</b><span>${t}</span></a>`).join('');

  $('pr-rozet-say').textContent = `${roz.filter((r) => r.acik).length}/${roz.length}`;
  $('pr-rozetler').innerHTML = roz.map((r) => `<span class="bh-rozet${r.acik ? '' : ' kilitli'}">${r.acik ? '✓ ' : '○ '}${esc(r.ad)}</span>`).join('');

  const kar = okuJson('rpgc.karakter.v1', []);
  $('pr-karakterler').innerHTML = Array.isArray(kar) && kar.length
    ? kar.slice(0, 8).map((k) => `<a class="pr-chip" href="../araclar/karakter/">${esc(k.ad || 'Adsız')} · ${esc(k.sinif || '')}</a>`).join('')
    : '<span class="t-small muted">Henüz kayıtlı karakter yok.</span>';

  const buyu = okuJson('rpgcommunity-buyu-kitabi-v1', []);
  $('pr-buyuler').innerHTML = Array.isArray(buyu) && buyu.length
    ? buyu.slice(0, 12).map((b) => `<a class="pr-chip" href="../araclar/buyuler/">${esc(b)}</a>`).join('')
    : '<span class="t-small muted">Büyü kitabın boş.</span>';

  const canta = okuJson('rpgcommunity-canta-v1', []);
  const deste = okuJson('rpgcommunity-bestiyer-deste-v1', []);
  const karma = [
    ...(Array.isArray(canta) ? canta.slice(0, 6).map((c) => `<a class="pr-chip" href="../araclar/canta/">${esc(c.ad || c.id)}</a>`) : []),
    ...(Array.isArray(deste) ? deste.slice(0, 6).map((sl) => `<a class="pr-chip" href="../bestiyer/${esc(sl)}/">${esc(sl)}</a>`) : []),
  ];
  $('pr-canta').innerHTML = karma.length ? karma.join('') : '<span class="t-small muted">Masa Çantam ve Bestiyer desten boş.</span>';
}

$('pr-giris-btn')?.addEventListener('click', () => {
  if ($('pr-giris-btn').dataset.mod === 'cikis') cikisYap();
  else girisModaliAc();
});
$('pr-png-btn')?.addEventListener('click', () => {
  oyuncuKartiPngIndir();
  $('pr-durum').textContent = '✓ Oyuncu kartın PNG olarak indirildi.';
});
$('pr-discord-kopya')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(discordProfilMetni());
    $('pr-durum').textContent = '✓ Profil özetin Discord biçiminde panoya kopyalandı.';
  } catch {
    $('pr-durum').textContent = 'Pano izni yok.';
  }
});
$('pr-kaydet')?.addEventListener('click', async () => {
  profilYaz({ rol: $('pr-rol').value, sistem: $('pr-sistem').value, not: $('pr-not').value });
  const msg = await bulutaKaydet(false);
  $('pr-durum').textContent = msg === 'Önce Discord veya Google ile giriş yap.'
    ? '✓ Profil yerel tarayıcıya kaydedildi (bulut için giriş yapabilirsin).'
    : msg;
  profilCiz(aktifKullanici());
});
$('pr-indir')?.addEventListener('click', async () => { $('pr-durum').textContent = await buluttanIndir(true); });
$('pr-sil')?.addEventListener('click', async () => { $('pr-durum').textContent = await bulutSil(); });
$('pr-ayar-form')?.addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });

bulutDurumDinle(profilCiz);
