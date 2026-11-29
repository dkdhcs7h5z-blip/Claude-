-- =============================================================================
-- 0015  Document context: which specialty section an image belongs to
--       (ultrasound images are shown inside each specialty of the patient file)
-- =============================================================================
alter table public.documents
  add column context text check (context in ('obstetrics', 'gynecology', 'postmenopause', 'infertility', 'fetal_medicine'));

create index documents_patient_context_idx on public.documents (patient_id, category, context) where deleted_at is null;
