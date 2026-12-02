-- =============================================================================
-- Allergies, problem list, medications, staff tasks, quick phrases
--   a3 consultant A · a4 resident A · a5 nurse A · a6 consultant B · a8 read-only A
-- =============================================================================
\set QUIET on
set client_min_messages = warning;
create temp table cs (k text primary key, id uuid);
grant select, insert on cs to authenticated;
with p as (insert into public.patients (clinic_id, mrn, first_name_en, last_name_en, date_of_birth, visibility, specialties, no_known_allergies)
  values ('00000000-0000-0000-0000-00000000c11a', 'A-CS1', 'Summary', 'Test', '1990-05-05', 'clinic', '{gynecology}', true) returning id)
insert into cs select 'pt', id from p;
insert into cs select 'other_preg', id from public.pregnancies
  where patient_id <> (select id from cs where k = 'pt') limit 1;

-- allergies ------------------------------------------------------------------
select tst.as('00000000-0000-0000-0000-0000000000a4'); set role authenticated;
select tst.lives($q$with a as (insert into public.patient_allergies (patient_id, clinic_id, substance, category, reaction, severity)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'Penicillin', 'drug', 'Urticaria', 'moderate') returning id)
  insert into cs select 'allergy', id from a$q$, 'resident records an allergy');
reset role;
select tst.ok((select not no_known_allergies from public.patients where id = (select id from cs where k = 'pt')),
  'an active allergy clears "no known allergies"');
select tst.ok((select recorded_by = '00000000-0000-0000-0000-0000000000a4' from public.patient_allergies where id = (select id from cs where k = 'allergy')),
  'allergy author stamped');
set role authenticated;
select tst.throws($q$insert into public.patient_allergies (patient_id, clinic_id, substance, severity)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'Latex', 'fatal')$q$, 'unknown severity rejected');
select tst.throws($q$insert into public.patient_allergies (patient_id, clinic_id, substance)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', '  ')$q$, 'blank substance rejected');
select tst.lives($q$update public.patient_allergies set status = 'entered_in_error' where id = (select id from cs where k = 'allergy')$q$,
  'wrong entry marked entered-in-error');
select tst.throws($q$delete from public.patient_allergies where id = (select id from cs where k = 'allergy')$q$, 'allergies cannot be deleted');
select tst.throws($q$update public.patient_allergies set patient_id = '00000000-0000-0000-0000-0000000000f1' where id = (select id from cs where k = 'allergy')$q$,
  'allergy cannot move to another patient');
reset role;
select tst.as('00000000-0000-0000-0000-0000000000a6'); set role authenticated;
select tst.eq(tst.n($q$select 1 from public.patient_allergies where patient_id = (select id from cs where k = 'pt')$q$), 0, 'other clinic cannot read allergies');
select tst.throws($q$insert into public.patient_allergies (patient_id, clinic_id, substance)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11b', 'Aspirin')$q$, 'other clinic cannot add allergies');
reset role;
select tst.as('00000000-0000-0000-0000-0000000000a8'); set role authenticated;
select tst.throws($q$insert into public.patient_allergies (patient_id, clinic_id, substance)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'Aspirin')$q$, 'read-only staff cannot add allergies');
reset role;

-- problems & medications ----------------------------------------------------------
select tst.as('00000000-0000-0000-0000-0000000000a3'); set role authenticated;
select tst.lives($q$insert into public.patient_problems (patient_id, clinic_id, icd10_code, description, onset_date)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'E28.2', 'Polycystic ovarian syndrome', current_date - 400)$q$,
  'problem with ICD-10 code recorded');
select tst.lives($q$insert into public.patient_problems (patient_id, clinic_id, description)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'Migraine')$q$, 'problem without a code recorded');
select tst.throws($q$insert into public.patient_problems (patient_id, clinic_id, icd10_code, description)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'pcos', 'PCOS')$q$, 'malformed ICD-10 code rejected');
select tst.throws($q$insert into public.patient_problems (patient_id, clinic_id, description, status)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'Anaemia', 'resolved')$q$, 'resolved problem needs a resolution date');
select tst.throws($q$insert into public.patient_problems (patient_id, clinic_id, pregnancy_id, description)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', (select id from cs where k = 'other_preg'), 'GDM')$q$,
  'problem cannot link to another patient''s pregnancy');
select tst.lives($q$insert into public.patient_medications (patient_id, clinic_id, name, dose, route, frequency, start_date)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'Metformin', '500 mg', 'oral', 'twice daily', current_date - 30)$q$,
  'medication recorded');
select tst.throws($q$insert into public.patient_medications (patient_id, clinic_id, name, start_date, stop_date, status)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'Folic acid', current_date - 5, current_date - 10, 'stopped')$q$,
  'stop date before start date rejected');
select tst.throws($q$insert into public.patient_medications (patient_id, clinic_id, name, route)
  values ((select id from cs where k = 'pt'), '00000000-0000-0000-0000-00000000c11a', 'Iron', 'by mouth')$q$, 'unknown route rejected');
reset role;

-- tasks ------------------------------------------------------------------------
select tst.as('00000000-0000-0000-0000-0000000000a3'); set role authenticated;
select tst.lives($q$with x as (insert into public.clinic_tasks (clinic_id, patient_id, title, assigned_to, due_date, priority)
  values ('00000000-0000-0000-0000-00000000c11a', (select id from cs where k = 'pt'), 'Call with HbA1c result',
          '00000000-0000-0000-0000-0000000000a5', current_date + 2, 'urgent') returning id)
  insert into cs select 'task', id from x$q$, 'consultant assigns a task to a nurse');
select tst.throws($q$insert into public.clinic_tasks (clinic_id, title, assigned_to)
  values ('00000000-0000-0000-0000-00000000c11a', 'Wrong clinic', '00000000-0000-0000-0000-0000000000a6')$q$,
  'task cannot be assigned to staff of another clinic');
reset role;
select tst.as('00000000-0000-0000-0000-0000000000a5'); set role authenticated;
select tst.lives($q$update public.clinic_tasks set status = 'done' where id = (select id from cs where k = 'task')$q$, 'nurse completes the task');
reset role;
select tst.ok((select completed_by = '00000000-0000-0000-0000-0000000000a5' and completed_at is not null and created_by = '00000000-0000-0000-0000-0000000000a3'
               from public.clinic_tasks where id = (select id from cs where k = 'task')), 'completion and author stamped');
select tst.as('00000000-0000-0000-0000-0000000000a5'); set role authenticated;
select tst.lives($q$update public.clinic_tasks set status = 'open' where id = (select id from cs where k = 'task')$q$, 'task reopened');
reset role;
select tst.ok((select completed_at is null and completed_by is null from public.clinic_tasks where id = (select id from cs where k = 'task')),
  'reopening clears completion');
select tst.as('00000000-0000-0000-0000-0000000000a6'); set role authenticated;
select tst.eq(tst.n($q$select 1 from public.clinic_tasks where id = (select id from cs where k = 'task')$q$), 0, 'other clinic cannot see the task');
reset role;

-- quick phrases --------------------------------------------------------------------
select tst.as('00000000-0000-0000-0000-0000000000a3'); set role authenticated;
select tst.lives($q$insert into public.quick_phrases (field, phrase) values ('plan', 'Review in 2 weeks with results')$q$, 'clinician saves a quick phrase');
reset role;
select tst.as('00000000-0000-0000-0000-0000000000a4'); set role authenticated;
select tst.eq(tst.n($q$select 1 from public.quick_phrases$q$), 0, 'quick phrases are private to their owner');
select tst.throws($q$insert into public.quick_phrases (owner_id, phrase) values ('00000000-0000-0000-0000-0000000000a3', 'x')$q$,
  'cannot create phrases for someone else');
reset role;
set role anon;
select tst.throws($q$select count(*) from public.patient_allergies$q$, 'anonymous cannot read allergies');
reset role;
