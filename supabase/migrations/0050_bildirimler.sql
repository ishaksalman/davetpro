-- =============================================================================
-- DavetPro · 0050 · Push bildirimleri
--
-- Üç tablo ve bir seçim fonksiyonu:
--
--   push_devices        Kullanıcının telefonları (Expo push token).
--   notification_prefs  Grup bazında aç/kapa ve sabah/akşam saati.
--   notification_log    Gönderilenler. Aynı bildirim ikinci kez gitmesin.
--
--   notification_candidates(p_now)  "Şu an kime ne gitmeli?" sorusunun cevabı.
--
-- NEDEN SEÇİM SQL'DE: kurallar (vade, bakiye, program, talep, opsiyon,
-- sözleşme, teslim) tamamen veriye dayanıyor ve finans görünürlüğü gibi
-- kısıtlar zaten burada. Fonksiyon saati parametre alıyor; PGlite testinde
-- "pazartesi 08:05" gibi anlar sabitlenip denetlenebiliyor. Metni oluşturmak
-- ve göndermek sunucu rotasının işi (src/app/api/cron/bildirimler).
--
-- NEDEN KUYRUK TABLOSU YOK: zamanlayıcı birkaç dakikada bir çalışıyor ve
-- notification_log'da olmayanı gönderiyor. Yeni talep de bu yolla, en geç
-- bir sonraki turda gidiyor. Trigger + kuyruk aynı işi daha çok parçayla
-- yapardı.
--
-- Saatler işletme saatine göre (Europe/Istanbul; src/lib/time.ts ile aynı).
-- =============================================================================

-- --- Cihazlar ----------------------------------------------------------------

create table if not exists public.push_devices (
  id          uuid primary key default gen_random_uuid(),
  business_id uuid not null default public.current_business_id()
                references public.businesses (id) on delete cascade,
  user_id     uuid not null default auth.uid()
                references public.profiles (id) on delete cascade,
  -- Expo push token. Bir telefon aynı anda tek hesaba bağlı: başka kullanıcı
  -- aynı cihazda oturum açınca satır ona geçiyor (register_push_device).
  token       text not null unique check (length(token) between 10 and 300),
  platform    text not null check (platform in ('ios', 'android')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (id, business_id)
);

create index if not exists push_devices_user_idx on public.push_devices (user_id);

alter table public.push_devices enable row level security;
alter table public.push_devices force row level security;

drop policy if exists push_devices_select on public.push_devices;
drop policy if exists push_devices_delete on public.push_devices;
create policy push_devices_select on public.push_devices for select to authenticated
  using (user_id = auth.uid() and business_id = public.current_business_id());
create policy push_devices_delete on public.push_devices for delete to authenticated
  using (user_id = auth.uid());
-- Ekleme/güncelleme yalnızca register_push_device üzerinden: token başka
-- kullanıcıdaysa RLS onu göstermez, düz upsert çakışmada takılırdı.

grant select, delete on public.push_devices to authenticated;

drop trigger if exists push_devices_set_updated_at on public.push_devices;
create trigger push_devices_set_updated_at before update on public.push_devices
  for each row execute function public.set_updated_at();

create or replace function public.register_push_device(p_token text, p_platform text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $fn$
declare
  v_business uuid := public.current_business_id();
begin
  if v_business is null then
    raise exception 'Bildirim için önce bir işletmeye bağlı olmalısınız.'
      using errcode = 'insufficient_privilege';
  end if;
  insert into public.push_devices (business_id, user_id, token, platform)
  values (v_business, auth.uid(), btrim(p_token), p_platform)
  on conflict (token) do update
    set business_id = excluded.business_id,
        user_id     = excluded.user_id,
        platform    = excluded.platform,
        updated_at  = now();
end;
$fn$;

create or replace function public.unregister_push_device(p_token text)
returns void
language sql
security definer
set search_path = public, pg_temp
as $fn$
  delete from public.push_devices where token = btrim(p_token) and user_id = auth.uid();
$fn$;

revoke execute on function public.register_push_device(text, text) from public;
revoke execute on function public.unregister_push_device(text) from public;
grant execute on function public.register_push_device(text, text) to authenticated;
grant execute on function public.unregister_push_device(text) to authenticated;

-- --- Tercihler ---------------------------------------------------------------
-- Satır yoksa her şey açık, sabah 08, akşam 20 (fonksiyondaki coalesce'ler).

create table if not exists public.notification_prefs (
  user_id      uuid primary key default auth.uid()
                 references public.profiles (id) on delete cascade,
  business_id  uuid not null default public.current_business_id()
                 references public.businesses (id) on delete cascade,
  -- Vade, gecikme, açık bakiye, haftalık tahsilat. Finans göremeyene hiç gitmez.
  odeme        boolean not null default true,
  -- Günün ve ertesi günün programı, 7 gün kala, haftalık özet.
  program      boolean not null default true,
  -- Yeni talep, yanıtsız talep, dolmak üzere olan opsiyon.
  talep        boolean not null default true,
  -- Sözleşmesiz rezervasyon, teslim (fotoğrafçı).
  takip        boolean not null default true,
  morning_hour smallint not null default 8  check (morning_hour between 6 and 11),
  evening_hour smallint not null default 20 check (evening_hour between 17 and 22),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (user_id, business_id)
);

alter table public.notification_prefs enable row level security;
alter table public.notification_prefs force row level security;

drop policy if exists notification_prefs_select on public.notification_prefs;
drop policy if exists notification_prefs_insert on public.notification_prefs;
drop policy if exists notification_prefs_update on public.notification_prefs;
create policy notification_prefs_select on public.notification_prefs for select to authenticated
  using (user_id = auth.uid() and business_id = public.current_business_id());
create policy notification_prefs_insert on public.notification_prefs for insert to authenticated
  with check (user_id = auth.uid() and business_id = public.current_business_id());
create policy notification_prefs_update on public.notification_prefs for update to authenticated
  using (user_id = auth.uid() and business_id = public.current_business_id())
  with check (user_id = auth.uid() and business_id = public.current_business_id());

grant select, insert, update on public.notification_prefs to authenticated;

drop trigger if exists notification_prefs_set_updated_at on public.notification_prefs;
create trigger notification_prefs_set_updated_at before update on public.notification_prefs
  for each row execute function public.set_updated_at();

-- --- Gönderim kaydı ----------------------------------------------------------
-- Yalnızca sunucu (service_role) okur/yazar; istemciye hiçbir izin yok.
-- dedup_key bildirimin kimliği: "vade_3:<rezervasyon>:<vade>" gibi. Vade
-- tarihi değişirse yeni anahtar, yeni hatırlatma.

create table if not exists public.notification_log (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  dedup_key  text not null,
  kind       text not null,
  sent_at    timestamptz not null default now(),
  primary key (user_id, dedup_key)
);

create index if not exists notification_log_sent_idx on public.notification_log (sent_at);

alter table public.notification_log enable row level security;
alter table public.notification_log force row level security;
grant select, insert, delete on public.notification_log to service_role;
grant select, delete on public.push_devices to service_role;

-- --- Seçim -------------------------------------------------------------------
--
-- Zaman pencereleri:
--   sabah  kullanıcının saati ile +2 saat arası (08 seçtiyse 08:00–10:59).
--          Pencere, sabah haberinin öğleden sonra "Günaydın" diye
--          gelmemesi için; zamanlayıcı birkaç tur kaçırsa bile yakalıyor.
--   akşam  aynı mantık, akşam saatiyle.
--   gündüz 08:00–21:59. Yeni talep ve opsiyon anlık ama gece uyandırmaz;
--          gece gelen talep sabah 08'de gider.

create or replace function public.notification_candidates(p_now timestamptz default now())
returns table (user_id uuid, kind text, dedup_key text, payload jsonb)
language sql
stable
security definer
set search_path = public, pg_temp
as $fn$
with ctx as (
  select
    (p_now at time zone 'Europe/Istanbul')::date                    as today,
    extract(hour from p_now at time zone 'Europe/Istanbul')::int    as hour,
    extract(isodow from p_now at time zone 'Europe/Istanbul')::int  as dow
),
r as (
  select
    p.id                                                as user_id,
    p.business_id,
    b.business_type::text                               as bt,
    (p.role in ('owner', 'manager') or p.can_view_finance) as finance,
    coalesce(np.odeme, true)                            as odeme,
    coalesce(np.program, true)                          as program,
    coalesce(np.talep, true)                            as talep,
    coalesce(np.takip, true)                            as takip,
    ctx.hour between coalesce(np.morning_hour, 8)  and coalesce(np.morning_hour, 8) + 2  as morning,
    ctx.hour between coalesce(np.evening_hour, 20) and coalesce(np.evening_hour, 20) + 2 as evening,
    ctx.hour between 8 and 21                           as daytime
  from public.profiles p
  join public.businesses b on b.id = p.business_id
  cross join ctx
  left join public.notification_prefs np on np.user_id = p.id
  where p.is_active
    and exists (select 1 from public.push_devices d where d.user_id = p.id)
    -- Erişimi bitmiş işletmeye hatırlatma gitmez: uygulama zaten kilitli.
    and not exists (
      select 1 from public.subscriptions s
       where s.business_id = b.id and s.access_until < p_now
    )
),
-- İptal edilmemiş işler, müşteri adıyla.
ev as (
  select x.id, x.business_id, x.event_date, x.start_time, x.end_time, x.status,
         x.organization_type::text as type, x.created_at, x.delivery_status,
         x.delivery_due_date, c.full_name as customer
    from public.reservations x
    join public.customers c on c.id = x.customer_id
   where x.status <> 'iptal_edildi'
),
-- Açık bakiyeli işler. reservation_financials ile aynı hesap; görünüm
-- security_invoker olduğu için burada (servis bağlamında) açıkça yazıldı.
bal as (
  select ev.*, rp.due_date,
         rp.net_amount - coalesce((
           select sum(pm.amount) from public.payments pm
            where pm.reservation_id = ev.id and pm.voided_at is null
         ), 0) as balance
    from ev
    join public.reservation_pricing rp on rp.reservation_id = ev.id
),
item as (
  select ev.*, jsonb_build_object(
           'id', ev.id, 'customer', ev.customer, 'type', ev.type,
           'date', ev.event_date,
           'start', to_char(ev.start_time, 'HH24:MI'),
           'end', to_char(ev.end_time, 'HH24:MI')) as j
    from ev
),
c as (
  -- 1) Günün programı (sabah)
  select r.user_id, 'program_bugun'::text as kind,
         'program_bugun:' || ctx.today as dedup_key,
         jsonb_build_object('bt', r.bt, 'items', d.items) as payload
    from r cross join ctx
    join lateral (
      select jsonb_agg(i.j order by i.start_time) as items
        from item i where i.business_id = r.business_id and i.event_date = ctx.today
    ) d on d.items is not null
   where r.program and r.morning

  union all
  -- 2) Ertesi günün programı (akşam)
  select r.user_id, 'program_yarin', 'program_yarin:' || (ctx.today + 1),
         jsonb_build_object('bt', r.bt, 'items', d.items)
    from r cross join ctx
    join lateral (
      select jsonb_agg(i.j order by i.start_time) as items
        from item i where i.business_id = r.business_id and i.event_date = ctx.today + 1
    ) d on d.items is not null
   where r.program and r.evening

  union all
  -- 3) 7 gün kala (sabah)
  select r.user_id, 'hafta_kaldi', 'hafta_kaldi:' || i.id || ':' || i.event_date,
         jsonb_build_object('bt', r.bt) || i.j
    from r cross join ctx
    join item i on i.business_id = r.business_id and i.event_date = ctx.today + 7
   where r.program and r.morning and i.status = 'kesinlesti'

  union all
  -- 4) Haftalık özet (pazartesi sabahı). Tahsilat kısmı yalnızca finans görene.
  select r.user_id, 'haftalik_ozet', 'haftalik_ozet:' || ctx.today,
         jsonb_build_object(
           'bt', r.bt,
           'count', w.cnt,
           'expected', case when r.finance and r.odeme then w.expected end)
    from r cross join ctx
    join lateral (
      select
        (select count(*) from ev
          where ev.business_id = r.business_id
            and ev.event_date between ctx.today and ctx.today + 6) as cnt,
        (select sum(b.balance) from bal b
          where b.business_id = r.business_id and b.balance > 0
            and b.due_date between ctx.today and ctx.today + 6) as expected
    ) w on w.cnt > 0 or (r.finance and r.odeme and w.expected > 0)
   where r.program and r.morning and ctx.dow = 1

  union all
  -- 5) Vade: 3 gün kala, bugün, 1 ve 7 gün gecikmiş (sabah, finans)
  select r.user_id,
         case when b.due_date > ctx.today then 'vade_yaklasiyor'
              when b.due_date = ctx.today then 'vade_bugun'
              else 'vade_gecti' end,
         'vade:' || (b.due_date - ctx.today) || ':' || b.id || ':' || b.due_date,
         jsonb_build_object('bt', r.bt, 'id', b.id, 'customer', b.customer,
           'type', b.type, 'amount', b.balance, 'due', b.due_date,
           'days', b.due_date - ctx.today)
    from r cross join ctx
    join bal b on b.business_id = r.business_id
   where r.odeme and r.finance and r.morning and b.balance > 0
     and b.due_date - ctx.today in (3, 0, -1, -7)

  union all
  -- 6) İş 3 gün sonra, bakiye kapanmadı (sabah, finans)
  select r.user_id, 'bakiye_acik', 'bakiye_acik:' || b.id || ':' || b.event_date,
         jsonb_build_object('bt', r.bt, 'id', b.id, 'customer', b.customer,
           'type', b.type, 'amount', b.balance, 'date', b.event_date)
    from r cross join ctx
    join bal b on b.business_id = r.business_id
   where r.odeme and r.finance and r.morning and b.balance > 0
     and b.status = 'kesinlesti' and b.event_date = ctx.today + 3

  union all
  -- 7) Yeni talep (gündüz, anlık). Kendi girdiği talep için bildirim almaz.
  --    12 saatlik geriye bakış: gece gelen talep sabah gider; ilk kurulumda
  --    eski talepler topluca gitmez.
  select r.user_id, 'yeni_talep', 'yeni_talep:' || l.id,
         jsonb_build_object('bt', r.bt, 'id', l.id, 'customer', c.full_name,
           'type', l.organization_type::text, 'date', l.event_date,
           'source', l.source::text)
    from r
    join public.leads l on l.business_id = r.business_id
    join public.customers c on c.id = l.customer_id
   where r.talep and r.daytime
     and l.created_at > p_now - interval '12 hours'
     and l.status not in ('kazanildi', 'kaybedildi')
     and l.created_by is distinct from r.user_id

  union all
  -- 8) Dünkü talep hâlâ "yeni" (sabah)
  select r.user_id, 'talep_yanitsiz', 'talep_yanitsiz:' || l.id,
         jsonb_build_object('bt', r.bt, 'id', l.id, 'customer', c.full_name,
           'type', l.organization_type::text, 'date', l.event_date)
    from r cross join ctx
    join public.leads l on l.business_id = r.business_id
    join public.customers c on c.id = l.customer_id
   where r.talep and r.morning and l.status = 'yeni'
     and (l.created_at at time zone 'Europe/Istanbul')::date = ctx.today - 1

  union all
  -- 9) Opsiyon 24 saat içinde düşüyor (gündüz)
  select r.user_id, 'opsiyon_doluyor', 'opsiyon_doluyor:' || h.id || ':' || h.expires_at,
         jsonb_build_object('bt', r.bt, 'id', h.lead_id, 'customer', c.full_name,
           'date', h.event_date,
           'expires', to_char(h.expires_at at time zone 'Europe/Istanbul', 'YYYY-MM-DD"T"HH24:MI'))
    from r
    join public.venue_holds h on h.business_id = r.business_id
    join public.leads l on l.id = h.lead_id
    join public.customers c on c.id = l.customer_id
   where r.talep and r.daytime and h.status = 'aktif'
     and h.expires_at > p_now and h.expires_at <= p_now + interval '24 hours'

  union all
  -- 10) 3 gündür sözleşmesiz (sabah). Sözleşmeyi yalnızca finans gören görür (RLS).
  select r.user_id, 'sozlesme_yok', 'sozlesme_yok:' || e.id,
         jsonb_build_object('bt', r.bt) || i.j
    from r cross join ctx
    join ev e on e.business_id = r.business_id
    join item i on i.id = e.id
   where r.takip and r.finance and r.morning
     and e.status = 'kesinlesti' and e.event_date >= ctx.today
     and (e.created_at at time zone 'Europe/Istanbul')::date = ctx.today - 3
     and not exists (
       select 1 from public.contracts k
        where k.reservation_id = e.id and k.status <> 'iptal'
     )

  union all
  -- 11) Teslim (fotoğrafçı, sabah): hedef yarın, hedef dün geçti ya da
  --     hedef yoksa çekimin üzerinden 7 gün geçti.
  select r.user_id, t.kind, t.kind || ':' || e.id || ':' || coalesce(e.delivery_due_date, e.event_date),
         jsonb_build_object('bt', r.bt, 'due', e.delivery_due_date) || i.j
    from r cross join ctx
    join ev e on e.business_id = r.business_id
    join item i on i.id = e.id
    cross join lateral (
      select case
        when e.delivery_due_date = ctx.today + 1 then 'teslim_yarin'
        when e.delivery_due_date = ctx.today - 1 then 'teslim_gecti'
        when e.delivery_due_date is null and e.event_date = ctx.today - 7 then 'teslim_bekliyor'
      end as kind
    ) t
   where r.takip and r.morning and r.bt = 'fotografci' and t.kind is not null
     and e.delivery_status is distinct from 'teslim_edildi'
)
select c.user_id, c.kind, c.dedup_key, c.payload
  from c
 where not exists (
   select 1 from public.notification_log g
    where g.user_id = c.user_id and g.dedup_key = c.dedup_key
 );
$fn$;

revoke execute on function public.notification_candidates(timestamptz) from public;
grant execute on function public.notification_candidates(timestamptz) to service_role;

comment on function public.notification_candidates(timestamptz) is
  'Şu an gönderilmesi gereken push bildirimleri (kullanıcı, tür, tekil anahtar, veri). '
  'Yalnızca sunucu çağırır: /api/cron/bildirimler.';
