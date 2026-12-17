import { PGlite } from '@electric-sql/pglite'
import { btree_gist } from '@electric-sql/pglite/contrib/btree_gist'
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto'
import fs from 'node:fs'
import path from 'node:path'

// Push bildirimi seçimi (0050): kime, ne zaman, hangi bildirim gider.
// "Şimdi" parametreyle sabitleniyor: 2030-01-07 pazartesi, Türkiye saati.

const HERE = path.dirname(new URL(import.meta.url).pathname)
const MIG = path.join(HERE, '..', 'migrations')
const db = await PGlite.create({ extensions: { btree_gist, pgcrypto } })
let pass = 0, fail = 0
const ok = (m) => { pass++; console.log(`  \x1b[32m✓\x1b[0m ${m}`) }
const bad = (m, e) => { fail++; console.log(`  \x1b[31m✗\x1b[0m ${m}\n      ${e}`) }
const step = async (n, fn) => { try { await fn(); ok(n) } catch (e) { bad(n, e.message) } }
const expectFail = async (n, fn, match) => {
  try { await fn(); bad(n, 'hata bekleniyordu') } catch (e) { e.message.includes(match) ? ok(`${n} (engellendi)`) : bad(n, e.message) }
}
const as = async (uid) => { await db.exec('reset role'); await db.query(`select set_config('test.uid', $1, false)`, [uid ?? '']); await db.exec('set role authenticated') }
const sup = async () => { await db.exec('reset role'); await db.query(`select set_config('test.uid', '', false)`) }
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m ?? ''} beklenen ${JSON.stringify(b)}, bulunan ${JSON.stringify(a)}`) }

console.log('\n\x1b[1mPush bildirimleri (0050)\x1b[0m')
await db.exec(fs.readFileSync(path.join(HERE, 'supabase-stub.sql'), 'utf8'))
for (const f of fs.readdirSync(MIG).sort()) await db.exec(fs.readFileSync(path.join(MIG, f), 'utf8'))

const U = {
  ownerA: '11111111-1111-1111-1111-111111111111',
  staffA: '33333333-3333-3333-3333-333333333333',
  ownerB: '22222222-2222-2222-2222-222222222222',
  quiet:  '55555555-5555-5555-5555-555555555555',
}
await sup()
for (const [k, v] of Object.entries(U)) await db.query('insert into auth.users (id, email) values ($1, $2)', [v, `${k}@t.local`])
await as(U.ownerA); await db.query(`select create_business_with_owner('A Salon', 'A Sahip')`)
await as(U.ownerB); await db.query(`select create_business_with_owner('B Stüdyo', 'B Sahip')`)
await sup()
const bizA = (await db.query(`select business_id from profiles where id=$1`, [U.ownerA])).rows[0].business_id
const bizB = (await db.query(`select business_id from profiles where id=$1`, [U.ownerB])).rows[0].business_id
await db.query(`update businesses set business_type = 'fotografci' where id = $1`, [bizB])
await db.query(`insert into profiles (id, business_id, full_name, role) values ($1,$2,'Personel','staff')`, [U.staffA, bizA])
// Cihazı olmayan kullanıcı: hiçbir şey almamalı.
await db.query(`insert into profiles (id, business_id, full_name, role) values ($1,$2,'Sessiz','manager')`, [U.quiet, bizA])
// Abonelik gerçek "bugün"e göre açılıyor; test 2030'da geçtiği için uzatılıyor.
await db.query(`update subscriptions set access_until = '2099-01-01'`)

// --- Cihazlar ----------------------------------------------------------------
await step('kullanıcılar cihazını kaydeder', async () => {
  await as(U.ownerA); await db.query(`select register_push_device('ExponentPushToken[ownerA]', 'ios')`)
  await as(U.staffA); await db.query(`select register_push_device('ExponentPushToken[staffA]', 'android')`)
  await as(U.ownerB); await db.query(`select register_push_device('ExponentPushToken[ownerB]', 'ios')`)
  await sup()
  eq((await db.query(`select count(*)::int c from push_devices`)).rows[0].c, 3)
})
await step('aynı kayıt ikinci kez satır açmaz', async () => {
  await as(U.ownerA); await db.query(`select register_push_device('ExponentPushToken[ownerA]', 'ios')`)
  await sup(); eq((await db.query(`select count(*)::int c from push_devices`)).rows[0].c, 3)
})
await step('personel yalnızca kendi cihazını görür', async () => {
  await as(U.staffA)
  eq((await db.query(`select token from push_devices`)).rows.map((r) => r.token), ['ExponentPushToken[staffA]'])
})
await expectFail('istemci cihaz satırı doğrudan ekleyemez',
  async () => { await as(U.staffA); await db.query(`insert into push_devices (token, platform) values ('ExponentPushToken[sahte]', 'ios')`) },
  'permission denied')
await expectFail('istemci seçim fonksiyonunu çağıramaz',
  async () => { await as(U.ownerA); await db.query(`select * from notification_candidates()`) }, 'permission denied')
await expectFail('istemci gönderim kaydını okuyamaz',
  async () => { await as(U.ownerA); await db.query(`select * from notification_log`) }, 'permission denied')
await expectFail('işletmesi olmayan kullanıcı cihaz kaydedemez',
  async () => { await as('99999999-9999-9999-9999-999999999999'); await db.query(`select register_push_device('ExponentPushToken[yok]', 'ios')`) },
  'işletmeye bağlı')

// --- Veri --------------------------------------------------------------------
await sup()
const venueA = (await db.query(`insert into venues (business_id, name) values ($1, 'Balo') returning id`, [bizA])).rows[0].id
const venueB = (await db.query(`insert into venues (business_id, name) values ($1, 'Plato') returning id`, [bizB])).rows[0].id
const cust = async (biz, name) => (await db.query(`insert into customers (business_id, full_name, phone) values ($1,$2,'05320000000') returning id`, [biz, name])).rows[0].id
const res = async (biz, venue, c, date, s, e, type, extra = {}) => {
  const r = (await db.query(
    `insert into reservations (business_id, venue_id, customer_id, event_date, start_time, end_time, organization_type, created_at, delivery_due_date)
     values ($1,$2,$3,$4,$5,$6,$7, coalesce($8::timestamptz, now()), $9) returning id`,
    [biz, venue, c, date, s, e, type, extra.created ?? null, extra.deliveryDue ?? null])).rows[0].id
  if (extra.net) {
    await db.query(
      `insert into reservation_pricing (business_id, reservation_id, package_amount, gross_amount, discount_amount, due_date)
       values ($1,$2,$3,$3,0,$4)
       on conflict (reservation_id) do update set package_amount = $3, gross_amount = $3, due_date = $4`,
      [biz, r, extra.net, extra.due ?? null])
  }
  if (extra.paid) await db.query(`insert into payments (business_id, reservation_id, customer_id, amount) values ($1,$2,$3,$4)`, [biz, r, c, extra.paid])
  return r
}

const ayse = await cust(bizA, 'Ayşe Kaya')
const rBugun = await res(bizA, venueA, ayse, '2030-01-07', '19:00', '23:00', 'nisan')
const rYarin = await res(bizA, venueA, ayse, '2030-01-08', '14:00', '18:00', 'kina')
const rHafta = await res(bizA, venueA, ayse, '2030-01-14', '19:00', '23:00', 'dugun')
const rBakiye = await res(bizA, venueA, ayse, '2030-01-10', '19:00', '23:00', 'dugun', { net: 20000, paid: 5000, due: '2030-01-10' })
const rGecti = await res(bizA, venueA, ayse, '2030-02-01', '19:00', '23:00', 'dugun', { net: 10000, due: '2030-01-06', created: '2030-01-04 12:00+03' })
// İptal edilen iş hiçbir bildirime girmez.
const rIptal = await res(bizA, venueA, ayse, '2030-01-07', '10:00', '12:00', 'soz', { net: 5000, due: '2030-01-07' })
await db.query(`update reservations set status = 'iptal_edildi' where id = $1`, [rIptal])

const lYeni = (await db.query(`insert into leads (business_id, customer_id, status, created_at, organization_type) values ($1,$2,'yeni','2030-01-07 07:00+03','dugun') returning id`, [bizA, ayse])).rows[0].id
const lDun = (await db.query(`insert into leads (business_id, customer_id, status, created_at) values ($1,$2,'yeni','2030-01-06 15:00+03') returning id`, [bizA, ayse])).rows[0].id
const lSahip = (await db.query(`insert into leads (business_id, customer_id, status, created_at, created_by) values ($1,$2,'teklif_verildi','2030-01-07 07:30+03',$3) returning id`, [bizA, ayse, U.ownerA])).rows[0].id
const hold = (await db.query(
  `insert into venue_holds (business_id, lead_id, venue_id, event_date, start_time, end_time, expires_at)
   values ($1,$2,$3,'2030-03-01','19:00','23:00','2030-01-07 20:00+03') returning id`, [bizA, lYeni, venueA])).rows[0].id

const bCust = await cust(bizB, 'Can Demir')
const rTeslimYarin = await res(bizB, venueB, bCust, '2029-12-20', '10:00', '12:00', 'dis_cekim', { deliveryDue: '2030-01-08' })
const rTeslimHedefsiz = await res(bizB, venueB, bCust, '2029-12-31', '10:00', '12:00', 'portre')
const rTeslimEdildi = await res(bizB, venueB, bCust, '2029-12-31', '14:00', '16:00', 'portre')
await db.query(`update reservations set delivery_status = 'teslim_edildi' where id = $1`, [rTeslimEdildi])

const SABAH = '2030-01-07 08:05+03'
const AKSAM = '2030-01-07 20:10+03'
const GECE = '2030-01-07 03:00+03'
const candidates = async (now) => (await db.query(`select * from notification_candidates($1)`, [now])).rows
const kindsOf = (rows, uid) => rows.filter((r) => r.user_id === uid).map((r) => r.kind).sort()
const one = (rows, uid, kind) => {
  const f = rows.filter((r) => r.user_id === uid && r.kind === kind)
  if (f.length !== 1) throw new Error(`${kind}: 1 bekleniyordu, ${f.length} bulundu`)
  return f[0]
}

await sup()
const sabah = await candidates(SABAH)

await step('sahip sabah tüm grupları alır', () => eq(kindsOf(sabah, U.ownerA), [
  'bakiye_acik', 'hafta_kaldi', 'haftalik_ozet', 'opsiyon_doluyor', 'program_bugun',
  'sozlesme_yok', 'talep_yanitsiz', 'vade_gecti', 'vade_yaklasiyor', 'yeni_talep',
]))
await step('finans göremeyen personele para ve sözleşme bildirimi gitmez', () => eq(kindsOf(sabah, U.staffA), [
  'hafta_kaldi', 'haftalik_ozet', 'opsiyon_doluyor', 'program_bugun', 'talep_yanitsiz', 'yeni_talep', 'yeni_talep',
]))
await step('cihazı olmayana bildirim yok', () => eq(kindsOf(sabah, U.quiet), []))
await step('günün programı iptal edileni içermez, saat ve tür taşır', () => {
  const p = one(sabah, U.ownerA, 'program_bugun').payload
  eq(p.items.map((i) => [i.start, i.end, i.type, i.customer]), [['19:00', '23:00', 'nisan', 'Ayşe Kaya']])
  eq(p.bt, 'salon')
})
await step('haftalık özet: tahsilat tutarı yalnızca finans görene', () => {
  const o = one(sabah, U.ownerA, 'haftalik_ozet').payload
  const s = one(sabah, U.staffA, 'haftalik_ozet').payload
  eq([o.count, Number(o.expected)], [3, 15000])
  eq([s.count, s.expected], [3, null])
})
await step('vade 3 gün kala: kalan bakiye tutarı', () => {
  const p = one(sabah, U.ownerA, 'vade_yaklasiyor').payload
  eq([p.id, Number(p.amount), p.days], [rBakiye, 15000, 3])
})
await step('vade geçti: gün sayısı negatif', () => {
  const p = one(sabah, U.ownerA, 'vade_gecti').payload
  eq([p.id, p.days], [rGecti, -1])
})
await step('bakiye açık: iş 3 gün sonra', () => eq(one(sabah, U.ownerA, 'bakiye_acik').payload.id, rBakiye))
await step('7 gün kala', () => eq(one(sabah, U.ownerA, 'hafta_kaldi').payload.id, rHafta))
await step('yeni talep: kendi girdiği talep kendisine gelmez', () => {
  eq(sabah.filter((r) => r.user_id === U.ownerA && r.kind === 'yeni_talep').map((r) => r.payload.id), [lYeni])
  eq(sabah.filter((r) => r.user_id === U.staffA && r.kind === 'yeni_talep').map((r) => r.payload.id).sort(), [lYeni, lSahip].sort())
})
await step('dünkü yanıtsız talep', () => eq(one(sabah, U.ownerA, 'talep_yanitsiz').payload.id, lDun))
await step('opsiyon 24 saat içinde düşüyor', () => {
  const p = one(sabah, U.ownerA, 'opsiyon_doluyor').payload
  eq([p.id, p.expires], [lYeni, '2030-01-07T20:00'])
})
await step('3 gündür sözleşmesiz', () => eq(one(sabah, U.ownerA, 'sozlesme_yok').payload.id, rGecti))
await step('fotoğrafçı: teslim yarın ve hedefsiz bekleyen; teslim edilen hariç', () => {
  eq(kindsOf(sabah, U.ownerB), ['teslim_bekliyor', 'teslim_yarin'])
  eq(one(sabah, U.ownerB, 'teslim_yarin').payload.id, rTeslimYarin)
  eq(one(sabah, U.ownerB, 'teslim_bekliyor').payload.id, rTeslimHedefsiz)
})
await step('salonda teslim bildirimi yok', () => {
  if (sabah.some((r) => r.kind.startsWith('teslim') && r.user_id !== U.ownerB)) throw new Error('salona teslim bildirimi çıktı')
})

await step('akşam: ertesi günün programı, sabah bildirimleri yok', async () => {
  const aksam = await candidates(AKSAM)
  eq(one(aksam, U.ownerA, 'program_yarin').payload.items.map((i) => i.type), ['kina'])
  if (aksam.some((r) => r.kind === 'program_bugun' || r.kind.startsWith('vade'))) throw new Error('sabah bildirimi akşam çıktı')
})
await step('gece: hiçbir bildirim yok (yeni talep sabahı bekler)', async () => {
  eq((await candidates(GECE)).length, 0)
})
await step('gönderilen bildirim tekrar seçilmez', async () => {
  const p = one(sabah, U.ownerA, 'program_bugun')
  await db.query(`insert into notification_log (user_id, dedup_key, kind) values ($1,$2,$3)`, [U.ownerA, p.dedup_key, p.kind])
  const again = await candidates(SABAH)
  if (again.some((r) => r.user_id === U.ownerA && r.kind === 'program_bugun')) throw new Error('tekrar seçildi')
  if (!again.some((r) => r.user_id === U.staffA && r.kind === 'program_bugun')) throw new Error('başka kullanıcının bildirimi de düştü')
})
await step('vade tarihi değişince yeni hatırlatma doğar', async () => {
  const p = one(sabah, U.ownerA, 'vade_yaklasiyor')
  await db.query(`insert into notification_log (user_id, dedup_key, kind) values ($1,$2,$3)`, [U.ownerA, p.dedup_key, p.kind])
  await db.query(`update reservation_pricing set due_date = '2030-01-09' where reservation_id = $1`, [rBakiye])
  const later = await candidates('2030-01-06 08:05+03')
  eq(one(later, U.ownerA, 'vade_yaklasiyor').payload.due, '2030-01-09')
  await db.query(`update reservation_pricing set due_date = '2030-01-10' where reservation_id = $1`, [rBakiye])
})

// --- Tercihler ---------------------------------------------------------------
await step('personel kendi tercihini kaydeder', async () => {
  await as(U.staffA)
  await db.query(`insert into notification_prefs (program, morning_hour) values (false, 9)`)
  eq((await db.query(`select program, morning_hour from notification_prefs`)).rows, [{ program: false, morning_hour: 9 }])
})
await step('uygulamanın upsert\'i ikinci kez güncelleme yapar', async () => {
  await as(U.staffA)
  const up = `insert into notification_prefs (user_id, odeme, program, talep, takip, morning_hour, evening_hour)
              values ($1, true, false, true, true, 9, $2)
              on conflict (user_id) do update set program = excluded.program, morning_hour = excluded.morning_hour, evening_hour = excluded.evening_hour`
  await db.query(up, [U.staffA, 21])
  await db.query(up, [U.staffA, 20])
  eq((await db.query(`select program, morning_hour, evening_hour from notification_prefs`)).rows, [{ program: false, morning_hour: 9, evening_hour: 20 }])
})
await step('personel başkasının tercihini göremez', async () => {
  await as(U.ownerA)
  eq((await db.query(`select count(*)::int c from notification_prefs`)).rows[0].c, 0)
})
await expectFail('başkası adına tercih yazılamaz',
  async () => { await as(U.ownerA); await db.query(`insert into notification_prefs (user_id, program) values ($1, false)`, [U.staffA]) },
  'row-level security')
await expectFail('sabah saati aralık dışında olamaz',
  async () => { await as(U.ownerA); await db.query(`insert into notification_prefs (morning_hour) values (3)`) },
  'check constraint')
await step('program kapalı ve sabah 09: 08:05\'te personele program/sabah bildirimi yok', async () => {
  await sup()
  const rows = await candidates(SABAH)
  eq(kindsOf(rows, U.staffA), ['opsiyon_doluyor', 'yeni_talep', 'yeni_talep'])
  const dokuz = await candidates('2030-01-07 09:05+03')
  if (dokuz.some((r) => r.user_id === U.staffA && r.kind === 'program_bugun')) throw new Error('program kapalıyken geldi')
  if (!dokuz.some((r) => r.user_id === U.staffA && r.kind === 'talep_yanitsiz')) throw new Error('09:05 sabah bildirimi gelmedi')
})
await step('sabah penceresi dışında (11:05 ≥ 08+3) sabah bildirimi yok', async () => {
  const rows = await candidates('2030-01-07 11:05+03')
  if (rows.some((r) => r.user_id === U.ownerA && r.kind === 'vade_gecti')) throw new Error('pencere dışı gönderim')
})

// --- Cihaz el değiştirir, abonelik biter ------------------------------------
await step('aynı telefonda başka kullanıcı oturum açınca cihaz ona geçer', async () => {
  await as(U.ownerB); await db.query(`select register_push_device('ExponentPushToken[staffA]', 'android')`)
  await sup()
  eq((await db.query(`select user_id, business_id from push_devices where token = 'ExponentPushToken[staffA]'`)).rows,
    [{ user_id: U.ownerB, business_id: bizB }])
  eq(kindsOf(await candidates(SABAH), U.staffA), [])
})
await step('oturum kapanınca cihaz silinir', async () => {
  await as(U.ownerB); await db.query(`select unregister_push_device('ExponentPushToken[staffA]')`)
  await sup(); eq((await db.query(`select count(*)::int c from push_devices where user_id = $1`, [U.ownerB])).rows[0].c, 1)
})
await step('erişim süresi biten işletmeye bildirim gitmez', async () => {
  await db.query(`update subscriptions set access_until = '2030-01-01' where business_id = $1`, [bizB])
  eq(kindsOf(await candidates(SABAH), U.ownerB), [])
})

console.log(`\n${pass} geçti, ${fail} başarısız\n`)
process.exit(fail ? 1 : 0)
