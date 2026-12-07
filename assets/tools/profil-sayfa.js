import {
  ROLLER, SISTEMLER, AVATARLAR, ARCANE_URL, aktifKullanici, okuJson, profilOku, profilYaz,
  discordUyeOku, istatistikTopla, seviyeHesapla, rozetlerHesapla, oyuncuKartiPngIndir,
  discordProfilMetni, bulutDurumDinle, bulutaKaydet, buluttanIndir,
  bulutSil, hesabiKaliciSil, cikisYap, girisModaliAc, hesapBagla, buildKoduUret, buildKoduYukle, oturumuBaslat,
} from './bulut-hesap.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let rolSozluk = {};
fetch('../data/discord-roller.json').then((r) => (r.ok ? r.json() : null)).then((d) => {
  if (d?.roller) { rolSozluk = d.roller; profilCiz(aktifKullanici()); }
}).catch(() => {});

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
  const ozelAv = pr.avatar ? '../' + pr.avatar : '';
  const avSrc = ozelAv || (/^https:\/\//.test(meta.avatar_url || '') ? meta.avatar_url : '');
  if (avSrc) {
    av.innerHTML = `<img src="${esc(avSrc)}" alt="" style="width:100%;height:100%;border-radius:999px;object-fit:cover;">`;
    av.querySelector('img')?.addEventListener('error', () => {
      av.textContent = ad.trim().charAt(0).toUpperCase() || 'R';
    }, { once: true });
  } else {
    av.textContent = ad.trim().charAt(0).toUpperCase() || 'R';
  }
  const avSec = $('pr-avatar-sec');
  if (avSec) {
    avSec.innerHTML = AVATARLAR.map((a) => {
      const aktif = pr.avatar === a.id;
      const ic = a.id
        ? `<img src="../${esc(a.id)}" alt="${esc(a.ad)}" style="width:36px;height:36px;border-radius:999px;object-fit:cover;background:rgba(255,255,255,.08);">`
        : `<span style="width:36px;height:36px;border-radius:999px;display:grid;place-items:center;background:rgba(255,255,255,.08);font-weight:700;">${esc(ad.trim().charAt(0).toUpperCase() || 'R')}</span>`;
      return `<button type="button" data-pr-av="${esc(a.id)}" title="${esc(a.ad)}" aria-pressed="${aktif ? 'true' : 'false'}" style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 4px;border-radius:999px;border:1.5px solid ${aktif ? '#e4002b' : 'rgba(255,255,255,.16)'};background:${aktif ? 'rgba(228,0,43,.18)' : 'transparent'};color:inherit;font:600 12px/1 system-ui,sans-serif;cursor:pointer;">${ic}<span>${esc(a.ad)}</span></button>`;
    }).join('');
  }

  $('pr-giris-btn').textContent = user ? 'Çıkış Yap' : 'Discord / Google ile Bağla';
  $('pr-giris-btn').dataset.mod = user ? 'cikis' : 'giris';
  $('pr-indir').hidden = !user;
  $('pr-sil').hidden = !user;
  if ($('pr-hesap-sil')) $('pr-hesap-sil').hidden = !user;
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
  $('pr-rozetler').innerHTML = roz.map((r) => `<span class="bh-rozet${r.acik ? '' : ' kilitli'}" style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 8px;"><img src="../${esc(r.ikon)}" alt="" width="24" height="34" style="height:34px;width:auto;object-fit:contain;${r.acik ? '' : 'filter:grayscale(1);opacity:.38;'}"><span>${esc(r.ad)}</span></span>`).join('')
    + '<p class="t-small muted" style="width:100%;margin:8px 0 0;">Rozet madalyaları ve rütbe nişanları: Abdullah Zübeyr Akyüz</p>';

  const dk = $('pr-discord-kutu');
  if (dk) {
    const du = discordUyeOku();
    const kimlikler = (user?.identities || []).map((i) => i.provider);
    const discordBagli = kimlikler.includes('discord');
    const googleBagli = kimlikler.includes('google');
    const baglaBtnler = user
      ? `<div class="btn-row" style="margin-top:10px;">${!discordBagli ? '<button type="button" class="btn btn--primary btn--discord" data-pr-bagla="discord">Discord Hesabını Bağla</button>' : '<button type="button" class="btn btn--secondary" data-pr-bagla="discord">Discord Rollerini Yenile</button>'}${!googleBagli ? '<button type="button" class="btn btn--secondary" data-pr-bagla="google">Google (Gmail) Bağla</button>' : ''}</div>`
      : '';
    if (du?.uye) {
      let katilim = '';
      if (du.katilim) {
        try { katilim = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long' }).format(new Date(du.katilim)) + ' tarihinden beri üye'; } catch {}
      }
      const eslesen = (du.roller || [])
        .map((id) => rolSozluk[id])
        .filter((r) => r && !/[\u2063\u2002\u2003\u2800]{2,}|^[─━═\-_\s]+$/.test(r.ad))
        .sort((a, b) => (b.sira || 0) - (a.sira || 0));
      const RUTBE = ['Pleb', 'Adventurer', 'Gladiator', 'Guardian', 'Knight', 'Noble', 'Wizard', 'Wiseman', 'Elder'];
      let rutbe = -1;
      eslesen.forEach((r) => {
        const i = RUTBE.findIndex((x) => r.ad.trim().toLowerCase().startsWith(x.toLowerCase() + ' ') || r.ad.trim().toLowerCase() === x.toLowerCase());
        if (i > rutbe && (i !== 6 || /🧙‍♂️/.test(r.ad))) rutbe = i;
      });
      const rutbeHtml = rutbe >= 0
        ? `<div style="display:flex;align-items:center;gap:10px;margin:10px 0 0;"><img src="../img/sanat/rutbe-${rutbe + 1}.png" alt="${esc(RUTBE[rutbe])} rütbe nişanı" width="44" height="36" style="height:36px;width:auto;object-fit:contain;"><div><p class="t-small" style="margin:0;"><b>Discord Rütbesi:</b> ${esc(RUTBE[rutbe])} <span class="muted">(${rutbe + 1}/${RUTBE.length})</span></p></div></div><div style="height:6px;border-radius:99px;background:rgba(255,255,255,.1);margin-top:6px;overflow:hidden;"><div style="height:100%;width:${Math.round(((rutbe + 1) / RUTBE.length) * 100)}%;background:#e4002b;"></div></div><p class="t-small muted" style="margin:4px 0 0;">Rütbe, sunucudaki Arcane seviye rolünden gelir; tam seviye sayın için Arcane sıralamasına bak.</p>`
        : '';
      const gecerliRenk = (c, yedek) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : yedek);
      const rozetHtml = eslesen.length
        ? eslesen.map((r) => `<span class="pr-chip" style="border-color:${gecerliRenk(r.renk, '#5865F2')};color:${gecerliRenk(r.renk, '#f1efec')};font-weight:700;">${esc(r.ad)}</span>`).join('')
        : `<span class="pr-chip">✓ Doğrulanmış Sunucu Üyesi (${(du.roller || []).length} Discord rolü)</span>`;
      dk.innerHTML = `<p style="margin:0;font-size:14px;"><b>${esc(du.nick || ad)}</b>${katilim ? ` <span class="t-small muted">· ${esc(katilim)}</span>` : ''}</p><div class="pr-chipler" style="margin-top:8px;">${rozetHtml}<a class="pr-chip" href="${ARCANE_URL}" target="_blank" rel="noopener">Arcane XP Sıralamamı Gör ↗</a></div>${rutbeHtml}${baglaBtnler}`;
    } else if (du && du.uye === false) {
      dk.innerHTML = `<p class="t-small muted" style="margin:0;">Discord hesabın henüz RPG Community sunucusunda görünmüyor. <a class="link" href="https://discord.gg/W9HGQgy" rel="noopener">Sunucuya katıl</a> ve tekrar bağla.</p>${baglaBtnler}`;
    } else {
      dk.innerHTML = `<p class="t-small muted" style="margin:0;">${user ? 'Hesabına Discord bağlayarak sunucu rollerini, takma adını ve katılım tarihini profiline aktarabilirsin.' : 'Discord ile giriş yaptığında sunucu üyeliğin, takma adın, katılım tarihin ve özel sunucu rollerin otomatik eşitlenir.'} <a class="link" href="${ARCANE_URL}" target="_blank" rel="noopener">Arcane XP Sıralaması</a></p>${baglaBtnler}`;
    }
  }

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
    ...(Array.isArray(deste) ? deste.filter((sl) => typeof sl === 'string' && /^[a-z0-9-]+$/.test(sl)).slice(0, 6).map((sl) => `<a class="pr-chip" href="../bestiyer/${esc(sl)}/">${esc(sl)}</a>`) : []),
  ];
  $('pr-canta').innerHTML = karma.length ? karma.join('') : '<span class="t-small muted">Masa Çantam ve Bestiyer desten boş.</span>';
}

$('pr-giris-btn')?.addEventListener('click', () => {
  if ($('pr-giris-btn').dataset.mod === 'cikis') cikisYap();
  else girisModaliAc();
});
$('pr-png-btn')?.addEventListener('click', async () => {
  $('pr-durum').textContent = 'Oyuncu kartı hazırlanıyor...';
  await oyuncuKartiPngIndir();
  $('pr-durum').textContent = '✓ Koleksiyonluk oyuncu kartın PNG (1200×630) olarak indirildi.';
});
$('pr-discord-kopya')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(discordProfilMetni());
    $('pr-durum').textContent = '✓ Profil özetin Discord biçiminde panoya kopyalandı.';
  } catch {
    $('pr-durum').textContent = 'Pano izni yok.';
  }
});
$('pr-avatar-sec')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-pr-av]');
  if (!b) return;
  profilYaz({ avatar: b.dataset.prAv });
  profilCiz(aktifKullanici());
  $('pr-durum').textContent = '✓ Profil avatarın güncellendi.';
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
$('pr-hesap-sil')?.addEventListener('click', async () => { $('pr-durum').textContent = await hesabiKaliciSil(); });
$('pr-discord-kutu')?.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-pr-bagla]');
  if (!b) return;
  $('pr-durum').textContent = await hesapBagla(b.dataset.prBagla);
});
$('pr-ayar-form')?.addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); });
$('pr-kod-uret')?.addEventListener('click', async () => {
  const r = await buildKoduUret();
  if (!r.ok) { $('pr-durum').textContent = r.mesaj; return; }
  if ($('pr-kod-alan')) $('pr-kod-alan').value = r.kod;
  try { await navigator.clipboard.writeText(r.kod); $('pr-durum').textContent = `✓ Build kodu (${r.gruplar} veri grubu) üretildi ve panoya kopyalandı!`; }
  catch { $('pr-durum').textContent = `✓ Build kodu üretildi (${r.kod.length} karakter) — kutudan kopyalayabilirsin.`; }
});
$('pr-kod-link')?.addEventListener('click', async () => {
  const r = await buildKoduUret();
  if (!r.ok) { $('pr-durum').textContent = r.mesaj; return; }
  if ($('pr-kod-alan')) $('pr-kod-alan').value = r.kod;
  const link = `${location.origin}${location.pathname}#kod=${r.kod}`;
  try { await navigator.clipboard.writeText(link); $('pr-durum').textContent = '✓ Paylaşılabilir Build Linki panoya kopyalandı! Arkadaşına atabilirsin.'; }
  catch { $('pr-durum').textContent = 'Link hazır — kodu kutudan kopyalayabilirsin.'; }
});
$('pr-kod-yukle')?.addEventListener('click', async () => {
  const ham = ($('pr-kod-alan')?.value || '').trim();
  const kod = ham.includes('#kod=') ? ham.split('#kod=').pop() : ham;
  const r = await buildKoduYukle(kod);
  $('pr-durum').textContent = r.mesaj;
  if (r.ok) {
    if (location.hash.startsWith('#kod=')) history.replaceState(null, '', location.pathname);
    profilCiz(aktifKullanici());
  }
});

if (location.hash.startsWith('#kod=RPGC')) {
  const gelen = decodeURIComponent(location.hash.slice(5));
  if ($('pr-kod-alan')) $('pr-kod-alan').value = gelen;
  if ($('pr-durum')) $('pr-durum').textContent = 'Paylaşılan Build Kodu algılandı! Yüklemek için aşağıdaki "Yapıştırılan Kodu Yükle" butonuna bas.';
}

bulutDurumDinle(profilCiz);
oturumuBaslat();
