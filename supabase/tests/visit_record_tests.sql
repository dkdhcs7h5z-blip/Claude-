-- =============================================================================
-- Antenatal visit record: complaint and GA saved per visit date; migration log
-- =============================================================================
\set QUIET on
set client_min_messages = warning;
create temp table vr (k text primary key, id uuid);
grant select, insert on vr to authenticated;
-- synthetic fixture: clinic-A patient with an LMP 100 days ago
with p as (insert into public.patients (clinic_id, mrn, first_name_en, last_name_en, date_of_birth, visibility, specialties)
  values ('00000000-0000-0000-0000-00000000c11a', 'A-VR1', 'Visit', 'Test', '1992-01-01', 'clinic', '{obstetrics}') returning id)
insert into vr select 'pt', id from p;
with g as (insert into public.pregnancies (patient_id, clinic_id, lmp)
  values ((select id from vr where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', current_date - 100) returning id)
insert into vr select 'preg', id from g;

select tst.ok((select count(*) >= 16 and bool_and(name <> '') from private.schema_migrations) and exists (select 1 from private.schema_migrations where version = '20261126000016'), 'every migration is recorded in the migration log');

select tst.as('00000000-0000-0000-0000-0000000000a4'); set role authenticated;
select tst.lives($q$insert into vr select 'v_past', public.record_antenatal_visit((select id from vr where k = 'preg'),
  jsonb_build_object('visit_date', current_date - 14, 'bp_systolic', 118, 'bp_diastolic', 76),
  '{"chief_complaint": "Lower back pain"}')$q$, 'visit recorded on an earlier date with the patient complaint');
select tst.lives($q$insert into vr select 'v_today', public.record_antenatal_visit((select id from vr where k = 'preg'),
  '{"weight_kg": 70}', '{"chief_complaint": "No complaints"}')$q$, 'second visit recorded today');
reset role;
select tst.eq((select ga_days from public.antenatal_visits where id = (select id from vr where k = 'v_past')),
  (select ga_days - 14 from public.antenatal_visits where id = (select id from vr where k = 'v_today')),
  'each visit stores the GA of its own date');
select tst.ok((select visit_date = current_date - 14 from public.antenatal_visits where id = (select id from vr where k = 'v_past')),
  'visit keeps its own date');
select tst.ok((select e.chief_complaint = 'Lower back pain' and e.encounter_at::date = current_date - 14
               from public.antenatal_visits v join public.encounters e on e.id = v.encounter_id
               where v.id = (select id from vr where k = 'v_past')), 'complaint and date saved on the visit encounter');

select tst.as('00000000-0000-0000-0000-0000000000a4'); set role authenticated;
select tst.throws($q$select public.record_antenatal_visit((select id from vr where k = 'preg'),
  jsonb_build_object('visit_date', current_date - 200))$q$, 'visit before the pregnancy began is rejected');
select tst.lives($q$update public.antenatal_visits set visit_date = visit_date - 7 where id = (select id from vr where k = 'v_past')$q$,
  'visit date can be corrected while in draft');
reset role;
select tst.eq((select ga_days from public.antenatal_visits where id = (select id from vr where k = 'v_past')),
  (select ga_days - 21 from public.antenatal_visits where id = (select id from vr where k = 'v_today')),
  'GA follows a corrected visit date');
set role authenticated;
select tst.throws($q$select * from private.schema_migrations$q$, 'staff cannot read the migration log');
reset role;
