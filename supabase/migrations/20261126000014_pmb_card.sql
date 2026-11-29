-- =============================================================================
-- 0014  Post-menopause & PMB card (Dr. Hajer's clinic card)
--   pmb_cards       basic data & risk factors, targeted bleeding history,
--                   pelvic exam & differential, diagnostic evaluation
--   pmb_followups   follow-up visits: symptoms/exam, TVS/pathology, plan, next visit
-- =============================================================================

create table public.pmb_cards (
  id                   uuid primary key default gen_random_uuid(),
  patient_id           uuid not null references public.patients (id),
  clinic_id            uuid not null references public.clinics (id),
  card_date            date not null default current_date,
  -- 1. basic information & initial examination
  weight_kg            numeric(5, 1) check (weight_kg between 25 and 300),
  height_cm            numeric(4, 1) check (height_cm between 100 and 230),
  bp_systolic          smallint check (bp_systolic between 60 and 260),
  bp_diastolic         smallint check (bp_diastolic between 30 and 160),
  skin_ecchymosis      boolean,
  menopause_age        smallint check (menopause_age between 20 and 70),
  menopause_type       text check (menopause_type in ('natural', 'surgical', 'poi', 'radiation_chemo')),
  parity               smallint check (parity between 0 and 25),
  risk_factors         text[] not null default '{}' check (risk_factors <@ array[
                         'obesity', 'diabetes', 'hypertension', 'tamoxifen_estrogen', 'family_history']),
  -- 2A. targeted history
  bleeding_history     text,
  precipitating        text[] not null default '{}' check (precipitating <@ array['intercourse', 'trauma', 'vaginal_dryness']),
  associated_symptoms  text[] not null default '{}' check (associated_symptoms <@ array['pain', 'fever', 'bladder_bowel']),
  medications          text[] not null default '{}' check (medications <@ array['mht', 'anticoagulants', 'herbal']),
  gsm_vms              text[] not null default '{}' check (gsm_vms <@ array['hot_flashes', 'dyspareunia', 'incontinence_prolapse']),
  -- 2B. pelvic exam & differential etiology
  lower_tract          text check (lower_tract in ('normal', 'lesion')),
  lower_tract_note     text,
  uterus_exam          text,
  etiologies           text[] not null default '{}' check (etiologies <@ array[
                         'atrophy', 'polyps', 'fibroids_adenomyosis', 'hyperplasia', 'carcinoma', 'cervical_upper_ca',
                         'infection_radiation', 'adjacent_organ']),
  -- 3. diagnostic evaluation
  tvs_endometrium_mm   numeric(4, 1) check (tvs_endometrium_mm between 0 and 60),
  endometrial_biopsy   text,
  cervical_evaluation  text,
  sis_hysteroscopy     text,
  mammogram            text,
  dexa_t_score         numeric(3, 1) check (dexa_t_score between -6 and 4),
  lab_cbc              text,
  lab_glucose          text,
  lab_lipids           text,
  lab_thyroid          text,
  lab_bone             text,
  lab_other            text,
  notes                text,
  recorded_by          uuid references public.profiles (id) default auth.uid(),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  constraint pmb_card_not_future check (card_date <= current_date),
  constraint pmb_card_bp_pair check ((bp_systolic is null) = (bp_diastolic is null) and (bp_systolic is null or bp_systolic > bp_diastolic))
);

create table public.pmb_followups (
  id               uuid primary key default gen_random_uuid(),
  card_id          uuid not null references public.pmb_cards (id) on delete cascade,
  patient_id       uuid not null references public.patients (id),
  clinic_id        uuid not null references public.clinics (id),
  visit_date       date not null default current_date,
  bp_systolic      smallint check (bp_systolic between 60 and 260),
  bp_diastolic     smallint check (bp_diastolic between 30 and 160),
  bleeding_status  text check (bleeding_status in ('none', 'spotting', 'bleeding', 'heavy')),
  symptoms_exam    text,
  endometrium_mm   numeric(4, 1) check (endometrium_mm between 0 and 60),
  tvs_findings     text,
  plan             text,
  next_visit       date,
  recorded_by      uuid references public.profiles (id) default auth.uid(),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint pmb_fu_not_future check (visit_date <= current_date),
  constraint pmb_fu_next_after check (next_visit is null or next_visit > visit_date),
  constraint pmb_fu_bp_pair check ((bp_systolic is null) = (bp_diastolic is null) and (bp_systolic is null or bp_systolic > bp_diastolic))
);

create index pmb_cards_patient_idx on public.pmb_cards (patient_id, card_date);
create index pmb_followups_card_idx on public.pmb_followups (card_id, visit_date);

create or replace function private.pmb_rules()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_table_name = 'pmb_followups'
     and not exists (select 1 from public.pmb_cards c
                     where c.id = (to_jsonb(new) ->> 'card_id')::uuid and c.patient_id = new.patient_id) then
    raise exception 'Follow-up must belong to a card of the same patient' using errcode = '23514';
  end if;
  if tg_op = 'UPDATE' then
    if new.patient_id <> old.patient_id
       or (tg_table_name = 'pmb_followups' and (to_jsonb(new) ->> 'card_id') <> (to_jsonb(old) ->> 'card_id')) then
      raise exception 'Record links are immutable' using errcode = '42501';
    end if;
  elsif not private.is_server_context() then
    new := jsonb_populate_record(new, jsonb_build_object('recorded_by', auth.uid()));
  end if;
  return new;
end;
$$;

create or replace function private.pmb_tag_patient()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.patients
     set specialties = array_append(specialties, 'gynecology'::public.specialty)
   where id = new.patient_id and not ('gynecology' = any (specialties));
  return new;
end;
$$;

do $$
declare
  t text;
begin
  foreach t in array array['pmb_cards', 'pmb_followups'] loop
    execute format('create trigger %I before insert or update on public.%I for each row execute function private.pmb_rules()', t || '_rules', t);
    execute format('create trigger %I before update on public.%I for each row execute function private.touch_updated_at()', t || '_touch', t);
    execute format('create trigger %I after insert on public.%I for each row execute function private.pmb_tag_patient()', t || '_tag', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update on public.%I to authenticated', t);
    execute format('create trigger %I after insert or update or delete on public.%I for each row execute function private.audit_row_change()', t || '_audit', t);
    execute format($p$create policy %I on public.%I for select to authenticated using (private.can(patient_id, 'clinical.read'))$p$, t || '_select', t);
    execute format($p$create policy %I on public.%I for insert to authenticated
      with check (private.can(patient_id, 'clinical.write') and private.is_clinic_member(clinic_id))$p$, t || '_insert', t);
    execute format($p$create policy %I on public.%I for update to authenticated
      using (private.can(patient_id, 'clinical.write')) with check (private.can(patient_id, 'clinical.write'))$p$, t || '_update', t);
  end loop;
end;
$$;

revoke execute on all functions in schema private from public, anon;
grant execute on all functions in schema private to authenticated;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on all functions in schema private to service_role;
  end if;
end;
$$;
