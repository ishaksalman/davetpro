-- =============================================================================
-- DavetPro · Push bildirim zamanlayıcısı (BİR KEZ, elle çalıştırılır)
--
-- Migration DEĞİL: içinde gizli anahtar var ve pg_cron / pg_net yalnızca
-- Supabase'de bulunuyor (PGlite testlerinde yok). Supabase › SQL Editor'de
-- çalıştırın.
--
-- NEDEN VERCEL CRON DEĞİL: Vercel'in ücretsiz planı cron'u günde bire
-- sınırlıyor. Yeni talep bildirimi ve kullanıcının seçtiği sabah/akşam saati
-- için birkaç dakikada bir tetik gerekiyor. pg_cron her planda var.
--
-- NEDEN GITHUB ACTIONS DEĞİL: zamanlanmış iş 10-20 dakika gecikebiliyor,
-- yoğun saatlerde hiç çalışmayabiliyor.
--
-- Önce: Vercel ortam değişkenlerinde CRON_SECRET tanımlı olmalı (abonelik
-- hatırlatması zaten kullanıyor). Aşağıdaki <CRON_SECRET> yerine AYNI değeri
-- yazın. Değer Vault'ta şifreli duruyor; bu dosyaya yazıp commit'lemeyin.
-- =============================================================================

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Anahtar Vault'ta. Değiştirmek için: select vault.update_secret(id, '<yeni>') ...
select vault.create_secret('<CRON_SECRET>', 'cron_secret', 'Vercel /api/cron/* Bearer anahtarı');

-- Varsa eski işi kaldır, 5 dakikada bir çağır.
select cron.unschedule('davetpro-bildirimler')
 where exists (select 1 from cron.job where jobname = 'davetpro-bildirimler');

select cron.schedule(
  'davetpro-bildirimler',
  '*/5 * * * *',
  $$
  select net.http_get(
    url     := 'https://www.davetpro.com/api/cron/bildirimler',
    headers := jsonb_build_object(
      'Authorization',
      'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'cron_secret')
    ),
    timeout_milliseconds := 55000
  );
  $$
);

-- Kontrol:
--   select * from cron.job_run_details where jobid = (select jobid from cron.job where jobname = 'davetpro-bildirimler') order by start_time desc limit 5;
--   select status_code, content from net._http_response order by created desc limit 5;
-- Durdurmak için:
--   select cron.unschedule('davetpro-bildirimler');
