// İsteğe bağlı Discord & Google bulut senkronizasyonu ayarları (Supabase).
// UYARI: Buraya YALNIZCA "Project URL" ve "anon / publishable" anahtarını yaz.
// "service_role" (gizli admin) anahtarını ASLA frontend koduna veya GitHub'a koyma!
// Kurulum adımları için: supabase/KURULUM.md

export const SUPABASE_URL = '';
export const SUPABASE_ANON_KEY = '';

export const bulutHazir = () =>
  /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(SUPABASE_URL.trim()) &&
  SUPABASE_ANON_KEY.trim().length > 20;
