-- =============================================================================
-- Post-menopause & PMB card tests
-- =============================================================================
\set QUIET on
set client_min_messages = warning;
create temp table px (k text primary key, id uuid);
grant select, insert on px to authenticated;

select tst.as('00000000-0000-0000-0000-0000000000a3'); set role authenticated;
select tst.lives($q$with c as (insert into public.pmb_cards (patient_id, clinic_id, card_date, weight_kg, height_cm, bp_systolic, bp_diastolic,
  menopause_age, menopause_type, parity, risk_factors, bleeding_history, precipitating, medications, lower_tract, etiologies, tvs_endometrium_mm, dexa_t_score)
  values ('00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-00000000c11a', current_date - 10, 88, 160, 150, 92,
          51, 'natural', 3, '{obesity,diabetes}', 'Spotting for 2 weeks', '{vaginal_dryness}', '{mht}', 'normal', '{atrophy,polyps}', 6.5, -2.7)
  returning id) insert into px select 'card', id from c$q$, 'consultant records a PMB card');
select tst.ok((select recorded_by = '00000000-0000-0000-0000-0000000000a3' from public.pmb_cards where id = (select id from px where k = 'card')),
  'author stamped');
select tst.throws($q$insert into public.pmb_cards (patient_id, clinic_id, risk_factors)
  values ('00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-00000000c11a', '{smoking}')$q$, 'unknown risk factor rejected');
select tst.throws($q$insert into public.pmb_cards (patient_id, clinic_id, bp_systolic)
  values ('00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-00000000c11a', 140)$q$, 'BP needs both values');
select tst.throws($q$insert into public.pmb_cards (patient_id, clinic_id, card_date)
  values ('00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-00000000c11a', current_date + 1)$q$, 'future card date rejected');
select tst.lives($q$insert into public.pmb_followups (card_id, patient_id, clinic_id, visit_date, bleeding_status, endometrium_mm, plan, next_visit)
  values ((select id from px where k = 'card'), '00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-00000000c11a',
          current_date - 2, 'spotting', 6.8, 'Hysteroscopy + D&C', current_date + 14)$q$, 'follow-up visit recorded');
select tst.throws($q$insert into public.pmb_followups (card_id, patient_id, clinic_id, visit_date, next_visit)
  values ((select id from px where k = 'card'), '00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-00000000c11a',
          current_date, current_date - 1)$q$, 'next visit must follow the visit');
select tst.throws($q$insert into public.pmb_followups (card_id, patient_id, clinic_id)
  values ((select id from px where k = 'card'), '00000000-0000-0000-0000-0000000000f3', '00000000-0000-0000-0000-00000000c11b')$q$,
  'follow-up must belong to a card of the same patient');
reset role;
select tst.ok((select 'gynecology' = any (specialties) from public.patients where id = '00000000-0000-0000-0000-0000000000f1'), 'patient tagged with gynecology');

select tst.as('00000000-0000-0000-0000-0000000000a6'); set role authenticated;
select tst.eq(tst.n($q$select 1 from public.pmb_cards where patient_id = '00000000-0000-0000-0000-0000000000f1'$q$), 0, 'other clinic cannot read PMB cards');
reset role;
set role anon;
select tst.throws($q$select count(*) from public.pmb_followups$q$, 'anonymous cannot read PMB follow-ups');
reset role;

-- document context (ultrasound images per specialty)
select tst.as('00000000-0000-0000-0000-0000000000a3'); set role authenticated;
select tst.lives($q$insert into public.documents (patient_id, clinic_id, storage_path, file_name, mime_type, size_bytes, category, context)
  values ('00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-00000000c11a',
          '00000000-0000-0000-0000-00000000c11a/00000000-0000-0000-0000-0000000000f1/' || gen_random_uuid() || '-tvs.jpg',
          'tvs.jpg', 'image/jpeg', 120000, 'ultrasound', 'postmenopause')$q$, 'ultrasound image tagged with its specialty');
select tst.throws($q$insert into public.documents (patient_id, clinic_id, storage_path, file_name, mime_type, size_bytes, category, context)
  values ('00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-00000000c11a',
          '00000000-0000-0000-0000-00000000c11a/00000000-0000-0000-0000-0000000000f1/' || gen_random_uuid() || '-x.jpg',
          'x.jpg', 'image/jpeg', 1000, 'ultrasound', 'cardiology')$q$, 'unknown document context rejected');
reset role;
