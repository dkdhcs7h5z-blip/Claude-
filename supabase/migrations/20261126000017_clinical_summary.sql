-- =============================================================================
-- 0017  Patient clinical summary & clinic workflow
--   patient_allergies    allergies and intolerances (+ patients.no_known_allergies)
--   patient_problems     diagnosis / problem list, optional ICD-10 (WHO) code
--   patient_medications  current and past medications
--   clinic_tasks         staff tasks (follow up a result, call a patient, …)
--   quick_phrases        each clinician's own reusable text for notes
-- Records are never deleted: a wrong entry is marked 'entered_in_error'.
-- =============================================================================

alter table public.patients add column no_known_allergies boolean not null default false;

create table public.patient_allergies (
  id           uuid primary key default gen_random_uuid(),
  patient_id   uuid not null references public.patients (id),
  clinic_id    uuid not null references public.clinics (id),
  substance    text not null check (length(btrim(substance)) between 1 and 200),
  category     text not null default 'drug' check (category in ('drug', 'food', 'latex', 'environmental', 'other')),
  reaction     text,
  severity     text check (severity in ('mild', 'moderate', 'severe', 'anaphylaxis')),
  status       text not null default 'active' check (status in ('active', 'inactive', 'entered_in_error')),
  noted_on     date not null default current_date check (noted_on <= current_date),
  recorded_by  uuid references public.profiles (id) default auth.uid(),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table public.patient_problems (
  id             uuid primary key default gen_random_uuid(),
  patient_id     uuid not null references public.patients (id),
  clinic_id      uuid not null references public.clinics (id),
  pregnancy_id   uuid references public.pregnancies (id),
  icd10_code     text check (icd10_code ~ '^[A-Z][0-9]{2}(\.[0-9A-Z]{1,4})?$'),
  description    text not null check (length(btrim(description)) between 1 and 300),
  onset_date     date check (onset_date <= current_date),
  resolved_date  date,
  status         text not null default 'active' check (status in ('active', 'resolved', 'entered_in_error')),
  notes          text,
  recorded_by    uuid references public.profiles (id) default auth.uid(),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  constraint problems_resolved_after check (resolved_date is null or onset_date is null or resolved_date >= onset_date),
  constraint problems_resolved_dated check (status <> 'resolved' or resolved_date is not null)
);

create table public.patient_medications (
  id            uuid primary key default gen_random_uuid(),
  patient_id    uuid not null references public.patients (id),
  clinic_id     uuid not null references public.clinics (id),
  pregnancy_id  uuid references public.pregnancies (id),
  name          text not null check (length(btrim(name)) between 1 and 200),
  dose          text,
  route         text check (route in ('oral', 'iv', 'im', 'sc', 'vaginal', 'topical', 'inhaled', 'rectal', 'other')),
  frequency     text,
  indication    text,
  start_date    date check (start_date <= current_date),
  stop_date     date,
  status        text not null default 'active' check (status in ('active', 'stopped', 'entered_in_error')),
  notes         text,
  recorded_by   uuid references public.profiles (id) default auth.uid(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint medications_stop_after check (stop_date is null or start_date is null or stop_date >= start_date),
  constraint medications_stopped_dated check (status <> 'stopped' or stop_date is not null)
);

create index patient_allergies_patient_idx on public.patient_allergies (patient_id);
create index patient_problems_patient_idx on public.patient_problems (patient_id);
create index patient_medications_patient_idx on public.patient_medications (patient_id);

-- shared rules: links immutable, author stamped, pregnancy (if any) of the same patient
create or replace function private.summary_rules()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_preg uuid := nullif(to_jsonb(new) ->> 'pregnancy_id', '')::uuid;
begin
  if v_preg is not null and not exists (
       select 1 from public.pregnancies g where g.id = v_preg and g.patient_id = new.patient_id) then
    raise exception 'Linked pregnancy must belong to the same patient' using errcode = '23514';
  end if;
  if tg_op = 'UPDATE' then
    if new.patient_id <> old.patient_id or new.recorded_by is distinct from old.recorded_by then
      raise exception 'Record links are immutable' using errcode = '42501';
    end if;
  elsif not private.is_server_context() then
    new := jsonb_populate_record(new, jsonb_build_object('recorded_by', auth.uid()));
  end if;
  return new;
end;
$$;

-- recording an active allergy clears "no known allergies"
create or replace function private.allergy_clears_nka()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status = 'active' then
    update public.patients set no_known_allergies = false where id = new.patient_id and no_known_allergies;
  end if;
  return new;
end;
$$;

do $$
declare
  t text;
begin
  foreach t in array array['patient_allergies', 'patient_problems', 'patient_medications'] loop
    execute format('create trigger %I before insert or update on public.%I for each row execute function private.summary_rules()', t || '_rules', t);
    execute format('create trigger %I before update on public.%I for each row execute function private.touch_updated_at()', t || '_touch', t);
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

create trigger patient_allergies_nka after insert or update on public.patient_allergies
  for each row execute function private.allergy_clears_nka();

-- ---------------------------------------------------------------------------
-- Staff tasks
-- ---------------------------------------------------------------------------
create table public.clinic_tasks (
  id            uuid primary key default gen_random_uuid(),
  clinic_id     uuid not null references public.clinics (id),
  patient_id    uuid references public.patients (id),
  title         text not null check (length(btrim(title)) between 1 and 200),
  details       text,
  assigned_to   uuid references public.profiles (id),
  due_date      date,
  priority      text not null default 'routine' check (priority in ('routine', 'urgent')),
  status        text not null default 'open' check (status in ('open', 'done', 'cancelled')),
  created_by    uuid references public.profiles (id) default auth.uid(),
  completed_by  uuid references public.profiles (id),
  completed_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index clinic_tasks_open_idx on public.clinic_tasks (clinic_id, status, due_date);
create index clinic_tasks_assignee_idx on public.clinic_tasks (assigned_to, status);

create or replace function private.task_rules()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.assigned_to is not null and not exists (
       select 1 from public.clinic_memberships m
       where m.user_id = new.assigned_to and m.clinic_id = new.clinic_id and m.is_active) then
    raise exception 'Tasks can only be assigned to staff of the same clinic' using errcode = '23514';
  end if;
  if tg_op = 'UPDATE' then
    if new.clinic_id <> old.clinic_id or new.patient_id is distinct from old.patient_id
       or new.created_by is distinct from old.created_by then
      raise exception 'Task links are immutable' using errcode = '42501';
    end if;
  elsif not private.is_server_context() then
    new.created_by := auth.uid();
  end if;
  if new.status = 'done' and (tg_op = 'INSERT' or old.status <> 'done') then
    new.completed_at := now();
    new.completed_by := auth.uid();
  elsif new.status <> 'done' then
    new.completed_at := null;
    new.completed_by := null;
  end if;
  return new;
end;
$$;

create trigger clinic_tasks_rules before insert or update on public.clinic_tasks
  for each row execute function private.task_rules();
create trigger clinic_tasks_touch before update on public.clinic_tasks
  for each row execute function private.touch_updated_at();
create trigger clinic_tasks_audit after insert or update or delete on public.clinic_tasks
  for each row execute function private.audit_row_change();
alter table public.clinic_tasks enable row level security;
revoke all on public.clinic_tasks from anon;
grant select, insert, update on public.clinic_tasks to authenticated;
create policy clinic_tasks_select on public.clinic_tasks for select to authenticated
  using (private.is_clinic_member(clinic_id) and (patient_id is null or private.can(patient_id, 'clinical.read')));
create policy clinic_tasks_insert on public.clinic_tasks for insert to authenticated
  with check (private.is_clinic_member(clinic_id) and (patient_id is null or private.can(patient_id, 'clinical.read')));
create policy clinic_tasks_update on public.clinic_tasks for update to authenticated
  using (private.is_clinic_member(clinic_id) and (patient_id is null or private.can(patient_id, 'clinical.read')))
  with check (private.is_clinic_member(clinic_id) and (patient_id is null or private.can(patient_id, 'clinical.read')));

-- ---------------------------------------------------------------------------
-- Quick phrases (personal; no patient data)
-- ---------------------------------------------------------------------------
create table public.quick_phrases (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references public.profiles (id) default auth.uid(),
  field       text not null default 'any' check (field in ('any', 'complaint', 'assessment', 'plan')),
  phrase      text not null check (length(btrim(phrase)) between 1 and 1000),
  created_at  timestamptz not null default now()
);
create index quick_phrases_owner_idx on public.quick_phrases (owner_id);
alter table public.quick_phrases enable row level security;
revoke all on public.quick_phrases from anon;
grant select, insert, update, delete on public.quick_phrases to authenticated;
create policy quick_phrases_own on public.quick_phrases for all to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

insert into private.schema_migrations (version, name) values ('20261126000017', 'clinical_summary')
on conflict (version) do nothing;

revoke execute on all functions in schema private from public, anon;
grant execute on all functions in schema private to authenticated;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on all functions in schema private to service_role;
  end if;
end;
$$;
