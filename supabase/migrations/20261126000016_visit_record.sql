-- =============================================================================
-- 0016  Migration tracking + antenatal visit record
--   * private.schema_migrations: which migration files have been applied to this
--     database (the live project was migrated by hand until now).
--   * Antenatal visits: the gestational age of every visit is computed from the
--     pregnancy dating on the visit date and stored with the visit; a visit dated
--     before the pregnancy began or beyond 45 weeks is rejected with a clear message.
--   * The patient's complaint for the visit is kept on the visit's encounter
--     (encounters.chief_complaint), as for every other specialty.
-- =============================================================================

create table if not exists private.schema_migrations (
  version     text primary key,
  name        text not null,
  applied_at  timestamptz not null default now()
);
revoke all on private.schema_migrations from public;

insert into private.schema_migrations (version, name) values
  ('20261126000001', 'core_identity'),
  ('20261126000002', 'patients_clinical'),
  ('20261126000003', 'research'),
  ('20261126000004', 'authorization_rls'),
  ('20261126000005', 'audit_and_rpc'),
  ('20261126000006', 'storage'),
  ('20261126000007', 'obstetrics'),
  ('20261126000008', 'obstetrics_extended'),
  ('20261126000009', 'gynecology'),
  ('20261126000010', 'gynecology_extended'),
  ('20261126000011', 'fertility'),
  ('20261126000012', 'fetal_medicine'),
  ('20261126000013', 'staff_access'),
  ('20261126000014', 'pmb_card'),
  ('20261126000015', 'document_context'),
  ('20261126000016', 'visit_record')
on conflict (version) do nothing;

create or replace function private.antenatal_visit_rules()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_preg_patient uuid;
  v_enc_patient  uuid;
  v_enc_spec     public.specialty;
  v_ga           smallint;
begin
  select patient_id into v_preg_patient from public.pregnancies where id = new.pregnancy_id;
  if v_preg_patient is distinct from new.patient_id then
    raise exception 'Visit patient does not match the pregnancy' using errcode = '23514';
  end if;

  if tg_op = 'UPDATE' then
    if new.pregnancy_id <> old.pregnancy_id or new.encounter_id <> old.encounter_id
       or new.patient_id <> old.patient_id then
      raise exception 'Visit links are immutable' using errcode = '42501';
    end if;
    if not private.is_server_context()
       and private.encounter_status(old.encounter_id) in ('signed', 'amended') then
      raise exception 'This visit is signed; record an amendment instead' using errcode = '42501';
    end if;
  else
    select e.patient_id, e.specialty into v_enc_patient, v_enc_spec
    from public.encounters e where e.id = new.encounter_id;
    if v_enc_patient is distinct from new.patient_id or v_enc_spec <> 'obstetrics' then
      raise exception 'Visit must link to an obstetric encounter of the same patient' using errcode = '23514';
    end if;
    if not private.is_server_context() then
      new.created_by := auth.uid();
    end if;
  end if;

  -- GA at the visit date, from the pregnancy dating; stored with the visit
  v_ga := private.pregnancy_ga_days(new.pregnancy_id, new.visit_date);
  if v_ga is not null and v_ga < 0 then
    raise exception 'Visit date is before the start of this pregnancy (check the visit date or LMP/EDD)' using errcode = '22023';
  end if;
  if v_ga is not null and v_ga > 315 then
    raise exception 'Gestational age on the visit date is beyond 45 weeks (check the visit date or LMP/EDD)' using errcode = '22023';
  end if;
  new.ga_days := v_ga;
  return new;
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
