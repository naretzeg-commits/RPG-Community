# Supabase İsteğe Bağlı Discord & Google Giriş Kurulum Rehberi (5 Dakika)

Bu kurulum **GitHub Pages (statik site)** üzerinde sıfır backend ile çalışır. Kullanıcılar giriş yapmadan sitenin tamamını kullanmaya devam eder; isteyenler **Discord** veya **Google** ile bağlanıp karakterlerini, Masa Çantam'ı, Büyü Kitabı'nı ve Külliyat profilini cihazlar arasında eşitleyebilir.

## 1. Supabase Projesi Oluştur (Ücretsiz)
1. [supabase.com](https://supabase.com) üzerinden ücretsiz bir proje oluştur (bölge: **Frankfurt / Central EU** önerilir).
2. Sol menüden **SQL Editor → New Query** aç, [schema.sql](schema.sql) dosyasının tamamını yapıştırıp **Run** düğmesine bas.
3. Sol menüden **Advisors → Security Advisor**'ı kontrol et: `kullanici_verisi` tablosunda **0 uyarı** görünmeli.

## 2. Redirect URL Kilidini Ayarla (Token Güvenliği)
1. **Authentication → URL Configuration** bölümüne gir.
2. **Site URL:** `https://naretzeg-commits.github.io/RPG-Community/`
3. **Redirect URLs** listesine yalnızca şu iki adresi ekle:
   - `https://naretzeg-commits.github.io/RPG-Community/**`
   - `http://localhost:8080/**` *(sadece yerel test için; yayına aldıktan sonra kaldırabilirsin)*

## 3. Discord & Google OAuth Aç (Şifresiz Güvenli Giriş)
1. **Authentication → Providers → Email** bölümünde *Enable Email provider* seçeneğini **kapat** (şifre saklamamak için).
2. **Discord:**
   - [discord.com/developers/applications](https://discord.com/developers/applications) → *New Application* → **OAuth2** bölümünden *Client ID* ve *Client Secret* al.
   - Discord *Redirects* kutusuna Supabase'in verdiği Callback URL'yi (`https://<PROJE-ID>.supabase.co/auth/v1/callback`) ekle.
   - Supabase **Authentication → Providers → Discord** içine yapıştırıp aç.
3. **Google (Gmail):**
   - [console.cloud.google.com](https://console.cloud.google.com) → *APIs & Services → Credentials → OAuth client ID (Web)* oluştur.
   - Authorized redirect URI olarak yine `https://<PROJE-ID>.supabase.co/auth/v1/callback` ekle.
   - Supabase **Authentication → Providers → Google** içine yapıştırıp aç.

## 4. Siteye Bağla (Sadece `anon` Anahtarı!)
1. Supabase **Project Settings → API** sayfasından:
   - `Project URL`
   - `anon` / `publishable` anahtarını kopyala.
   - **UYARI:** `service_role` anahtarını **ASLA** kopyalama veya GitHub'a yükleme!
2. [assets/tools/bulut-ayar.js](../assets/tools/bulut-ayar.js) dosyasını açıp `SUPABASE_URL` ve `SUPABASE_ANON_KEY` alanlarına yapıştır.
3. `node tools/hepsi.mjs` çalıştırıp GitHub'a gönder — tüm sayfalarda Discord & Google ile Giriş anında aktif olur.
