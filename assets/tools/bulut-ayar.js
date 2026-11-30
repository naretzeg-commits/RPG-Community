// İsteğe bağlı Discord & Google bulut senkronizasyonu ayarları (Supabase).
// UYARI: Buraya YALNIZCA "Project URL" ve "anon / publishable" anahtarını yaz.
// "service_role / secret" anahtarını ASLA frontend koduna veya GitHub'a koyma!
// Kurulum adımları için: supabase/KURULUM.md

export const SUPABASE_URL = 'https://jmaqhfpyzbuwfzzqiepx.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable__T6Lj2wxVtvRxgbL8OazpA_zMvW_qFP';

export const bulutHazir = () =>
  /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(SUPABASE_URL.trim()) &&
  SUPABASE_ANON_KEY.trim().length > 20;
