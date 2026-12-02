import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Camera, ImagePlus, Plus, Save, X } from 'lucide-react';
import { api } from '@/data';
import { useAuth } from '@/auth/AuthProvider';
import { Alert, Badge, Button, Card, Checkbox, Field, Input, PageHeader, Select, Spinner, Textarea } from '@/components/ui';
import { SPECIALTIES, type PatientInput, type Pregnancy, type PregnancyInput, type Specialty } from '@/data/types';
import { usePregnancyForm } from '@/modules/obstetrics/PregnancyFormModal';
import { usePmbCardForm, usePmbFollowupForm } from '@/modules/gynecology/PmbCard';
import { useAntenatalVisitForm } from '@/modules/obstetrics/VisitFormModal';
import { AllergyFields, allergyInput, allergyText, emptyAllergy, usePatientSummary, type AllergyDraft } from '@/modules/summary/ClinicalSummary';
import { saveLabEntry, useLabEntry } from '@/modules/gynecology/Assessments';
import { prepareImage } from '@/lib/images';
import type { AntenatalVisitInput, DocumentContext, EncounterNarrative, LabResultInput, PmbCard, PmbCardInput, PmbFollowupInput } from '@/data/types';
import { clinicName } from '@/lib/format';
import { useClinics, useLang } from '@/lib/queries';
import { patientCan } from '@/rbac/access';

const empty = (clinicId: string): PatientInput => ({
  clinic_id: clinicId, mrn: '', first_name_en: '', last_name_en: '', first_name_ar: '', last_name_ar: '',
  date_of_birth: '', national_id: '', phone: '', email: '', address: '', nationality: '', marital_status: null,
  blood_group: null, rh_factor: null, emergency_contact_name: '', emergency_contact_phone: '', specialties: [],
  visibility: 'clinic', primary_physician_id: null, research_consent: false, research_consent_at: null, notes: '', no_known_allergies: false,
});

/** Empty strings → null so the database stores real NULLs. */
function normalize(v: PatientInput): PatientInput {
  const out = { ...v } as Record<string, unknown>;
  for (const [k, val] of Object.entries(out)) if (typeof val === 'string' && val.trim() === '') out[k] = null;
  return out as unknown as PatientInput;
}

function generateMrn(code: string): string {
  return `${code}-${String(Date.now()).slice(-6)}`;
}

interface VisitHandle { hasData: boolean; payload: AntenatalVisitInput; narrative: EncounterNarrative; isPrivate: boolean; validate: () => void }
interface PregnancyHandle { ready: boolean; build: (patientId: string) => PregnancyInput; visit: VisitHandle | null }

/** Today's antenatal visit (vital signs, fetal checks, urine, Hb). Keyed by plurality so the fetus rows match. */
function VisitPart({ pregnancy, handle }: {
  pregnancy: Pick<Pregnancy, 'plurality' | 'edd' | 'lmp' | 'cycle_length_days'>; handle: React.MutableRefObject<VisitHandle | null>;
}) {
  const { t } = useTranslation();
  const v = useAntenatalVisitForm({ pregnancy, visit: null });
  handle.current = { hasData: v.hasData, payload: v.payload, narrative: v.narrative, isPrivate: v.isPrivate, validate: v.validate };
  return (
    <Card title={t('patients.todayVisit')}>
      <div className="space-y-4">
        <p className="text-sm text-slate-500">{t('patients.todayVisitHelp')}</p>
        {v.fields}
      </div>
    </Card>
  );
}

/** The current pregnancy and today's visit, edited together with the patient (obstetrics patients). */
function PregnancySection({ dob, clinicId, pregnancy, handle }: {
  dob: string; clinicId: string; pregnancy: Pregnancy | null; handle: React.MutableRefObject<PregnancyHandle | null>;
}) {
  const { t } = useTranslation();
  const { f, dating, buildInput, fields } = usePregnancyForm({ dob, clinicId, pregnancy });
  const visitRef = useRef<VisitHandle | null>(null);
  // read the visit part at save time (it renders after this component)
  handle.current = { ready: !!dating, build: buildInput, get visit() { return visitRef.current; } };
  const plurality = Number(f.plurality) || 1;
  const forVisit = pregnancy ?? { plurality, edd: dating?.edd ?? null, lmp: null, cycle_length_days: 28 };
  return (
    <>
      <Card title={pregnancy ? t('ob.edit') : t('ob.register')}>
        <div className="space-y-4">
          {!pregnancy && <p className="text-sm text-slate-500">{t('patients.pregnancyOptional')}</p>}
          {fields}
        </div>
      </Card>
      <VisitPart key={plurality} pregnancy={forVisit} handle={visitRef} />
    </>
  );
}

interface PmbHandle { card: () => PmbCardInput; followup: { hasData: boolean; build: () => PmbFollowupInput } | null }

/** Post-menopause & PMB card and today's follow-up visit, edited together with the patient. */
function PmbSection({ card, handle }: { card: PmbCard | null; handle: React.MutableRefObject<PmbHandle | null> }) {
  const { t } = useTranslation();
  const { build, fields } = usePmbCardForm({ card, menopauseAge: null });
  const fu = usePmbFollowupForm(null);
  handle.current = { card: build, followup: { hasData: fu.hasData, build: fu.build } };
  return (
    <>
      <Card title={t('gyn.pmb.title')}>
        <div className="space-y-4">{fields}</div>
      </Card>
      <Card title={t('gyn.pmb.addVisit')}>
        <div className="space-y-4">
          <p className="text-sm text-slate-500">{t('patients.todayVisitHelp')}</p>
          {fu.fields}
        </div>
      </Card>
    </>
  );
}

/** Allergies: "no known allergies" or rows to add; saved with the patient. */
function AllergiesSection({ patientId, nka, onNka, rows, onRows }: {
  patientId: string | null; nka: boolean; onNka: (v: boolean) => void; rows: AllergyDraft[]; onRows: (r: AllergyDraft[]) => void;
}) {
  const { t } = useTranslation();
  const existing = usePatientSummary(patientId ?? '', !!patientId);
  const active = existing.data?.allergies.filter((a) => a.status === 'active') ?? [];
  const hasAny = active.length > 0 || rows.some((r) => r.substance.trim());
  return (
    <Card title={t('cs.allergies.title')}>
      <div className="space-y-3">
        {!!active.length && (
          <ul className="flex flex-wrap gap-1.5">
            {active.map((a) => <li key={a.id}><Badge tone="red">{allergyText(a, t)}</Badge></li>)}
          </ul>
        )}
        {!hasAny && <Checkbox label={t('cs.allergies.nkaConfirm')} checked={nka} onChange={onNka} />}
        {rows.map((r, i) => (
          <div key={i} className="rounded-lg border border-red-100 bg-red-50/40 p-3">
            <AllergyFields value={r} onChange={(v) => onRows(rows.map((x, j) => (j === i ? v : x)))} />
            <Button type="button" size="sm" variant="ghost" className="mt-1" onClick={() => onRows(rows.filter((_, j) => j !== i))}>{t('common.delete')}</Button>
          </div>
        ))}
        <Button type="button" size="sm" variant="secondary" icon={<Plus className="h-3.5 w-3.5" />}
          onClick={() => { onNka(false); onRows([...rows, emptyAllergy()]); }}>{t('cs.allergies.add')}</Button>
      </div>
    </Card>
  );
}

interface LabHandle { hasData: boolean; build: () => LabResultInput[]; report: File | null; date: string }

function LabsSection({ handle }: { handle: React.MutableRefObject<LabHandle | null> }) {
  const { t } = useTranslation();
  const entry = useLabEntry();
  handle.current = { hasData: entry.hasData || !!entry.report, build: entry.build, report: entry.report, date: entry.date };
  return <Card title={t('gyn.labs.title')}><div className="space-y-4">{entry.fields}</div></Card>;
}

/** Ultrasound images picked or photographed now; uploaded when the patient is saved. */
function ImagesSection({ files, onChange, contexts, context, onContext }: {
  files: File[]; onChange: (f: File[]) => void; contexts: DocumentContext[]; context: DocumentContext; onContext: (c: DocumentContext) => void;
}) {
  const { t } = useTranslation();
  const camRef = useRef<HTMLInputElement>(null);
  const pickRef = useRef<HTMLInputElement>(null);
  const [previews, setPreviews] = useState<string[]>([]);
  useEffect(() => {
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [files]);
  const add = (list: FileList | null) => onChange([...files, ...[...(list ?? [])].filter((f) => f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name))]);
  return (
    <Card title={t('usImages.title')}>
      <div className="space-y-3">
        <div className="flex flex-wrap items-end gap-2">
          {contexts.length > 1 && (
            <Field label={t('patients.imagesFor')}>
              <Select value={context} onChange={(e) => onContext(e.target.value as DocumentContext)}>
                {contexts.map((c) => <option key={c} value={c}>{t(`patients.tabs.${c}`)}</option>)}
              </Select>
            </Field>
          )}
          <Button type="button" icon={<Camera className="h-4 w-4" />} onClick={() => camRef.current?.click()}>{t('usImages.camera')}</Button>
          <Button type="button" variant="secondary" icon={<ImagePlus className="h-4 w-4" />} onClick={() => pickRef.current?.click()}>{t('usImages.add')}</Button>
          <input ref={camRef} type="file" accept="image/*" capture="environment" className="hidden" aria-label={t('usImages.camera')} onChange={(e) => { add(e.target.files); e.target.value = ''; }} />
          <input ref={pickRef} type="file" accept="image/*,.heic,.heif" multiple className="hidden" aria-label={t('usImages.add')} onChange={(e) => { add(e.target.files); e.target.value = ''; }} />
        </div>
        {!files.length ? <p className="text-sm text-slate-500">{t('usImages.none')}</p> : (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {previews.map((u, i) => (
              <div key={u} className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
                <img src={u} alt="" className="aspect-[4/3] w-full object-cover" />
                <button type="button" aria-label={t('usImages.remove')} onClick={() => onChange(files.filter((_, j) => j !== i))}
                  className="absolute end-1 top-1 rounded-full bg-white/90 p-1 text-slate-700 shadow"><X className="h-3.5 w-3.5" /></button>
              </div>
            ))}
          </div>
        )}
        {files.length > 0 && <p className="text-xs text-slate-500">{t('patients.imagesOnSave', { n: files.length })}</p>}
      </div>
    </Card>
  );
}

export function PatientFormPage() {
  const { id } = useParams();
  const editing = !!id;
  const { t } = useTranslation();
  const lang = useLang();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { access, activeClinicId, user, can } = useAuth();

  const allClinics = useClinics();
  // The owner can register patients in every clinic, member or not.
  const creatable = access?.is_super_admin
    ? (allClinics.data ?? []).filter((c) => c.is_active).map((c) => ({ clinic_id: c.id, clinic_code: c.code, clinic_name_en: c.name_en, clinic_name_ar: c.name_ar }))
    : (access?.memberships ?? []).filter((m) => m.permissions.includes('patient.create'));
  const defaultClinic = creatable.find((m) => m.clinic_id === activeClinicId)?.clinic_id ?? creatable[0]?.clinic_id ?? '';

  const existing = useQuery({ queryKey: ['patient', id], queryFn: () => api.getPatient(id!), enabled: editing });
  const clinical = useQuery({ queryKey: ['clinical', id], queryFn: () => api.getPatientClinical(id!), enabled: editing });
  const activePregnancy = clinical.data?.pregnancies.find((g) => g.status === 'active') ?? null;
  const pregnancyRef = useRef<PregnancyHandle | null>(null);
  const gyn = useQuery({ queryKey: ['gyn', id], queryFn: () => api.getGynDetail(id!), enabled: editing });
  const pmbCard = gyn.data?.pmb_cards.at(-1) ?? null;
  const pmbRef = useRef<PmbHandle | null>(null);
  const labRef = useRef<LabHandle | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [allergyRows, setAllergyRows] = useState<AllergyDraft[]>([]);
  const [imageContext, setImageContext] = useState<DocumentContext | null>(null);
  const [pmbChecked, setPmbChecked] = useState(false);
  const pmbOn = pmbChecked || !!pmbCard;
  const [form, setForm] = useState<PatientInput>(() => empty(defaultClinic));
  useEffect(() => {
    if (!editing && !form.clinic_id && defaultClinic) setForm((f) => ({ ...f, clinic_id: defaultClinic }));
  }, [editing, form.clinic_id, defaultClinic]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (existing.data) {
      const { id: _i, created_at: _c, updated_at: _u, deleted_at: _d, created_by: _b, ...rest } = existing.data;
      setForm({ ...empty(rest.clinic_id), ...rest });
    }
  }, [existing.data]);

  useEffect(() => {
    if (!editing && !form.mrn && form.clinic_id) {
      const code = creatable.find((m) => m.clinic_id === form.clinic_id)?.clinic_code ?? 'MRN';
      setForm((f) => ({ ...f, mrn: generateMrn(code) }));
    }
  }, [editing, form.clinic_id, form.mrn, creatable]);

  const set = <K extends keyof PatientInput>(k: K, v: PatientInput[K]) => setForm((f) => ({ ...f, [k]: v }));
  const canShare = editing && existing.data
    ? patientCan(access, existing.data, [], 'patient.share') || existing.data.primary_physician_id === user?.id
    : true;

  const save = useMutation({
    mutationFn: async () => {
      const v = normalize(form);
      if (v.visibility === 'private' && !v.primary_physician_id) v.primary_physician_id = user!.id;
      if (v.research_consent && !v.research_consent_at) v.research_consent_at = new Date().toISOString();
      if (!v.research_consent) v.research_consent_at = null;
      const saved = editing ? await api.updatePatient(id!, v) : await api.createPatient(v);
      // everything entered on the same page is saved after the patient; problems are reported together
      const problems: string[] = [];
      const attempt = async (label: string, fn: () => Promise<unknown>) => {
        try { await fn(); } catch (e) { problems.push(`${label}: ${(e as Error).message}`); }
      };
      const ph = v.specialties.includes('obstetrics') ? pregnancyRef.current : null;
      let pregnancyId = activePregnancy?.id ?? null;
      let pregnancyClinic = activePregnancy?.clinic_id ?? saved.clinic_id;
      if (ph?.ready) {
        await attempt(t('ob.register'), async () => {
          const input = { ...ph.build(saved.id), ...(activePregnancy ? {} : { clinic_id: saved.clinic_id }) };
          const g = activePregnancy ? await api.updatePregnancy(activePregnancy.id, input) : await api.createPregnancy(input);
          pregnancyId = g.id; pregnancyClinic = g.clinic_id;
        });
      }
      if (ph?.visit?.hasData && pregnancyId) {
        const vh = ph.visit;
        await attempt(t('patients.todayVisit'), async () => {
          vh.validate();
          await api.recordAntenatalVisit(pregnancyId!, vh.payload, { ...vh.narrative, is_private: vh.isPrivate, clinic_id: pregnancyClinic });
        });
      } else if (ph?.visit?.hasData) {
        problems.push(`${t('patients.todayVisit')}: ${t('ob.dating.incomplete')}`);
      }
      if (pmbOn && pmbRef.current) {
        const pmb = pmbRef.current;
        await attempt(t('gyn.pmb.title'), async () => {
          const cardId = await api.savePmbCard(saved.id, pmb.card(), pmbCard?.id);
          if (pmb.followup?.hasData) await api.recordPmbFollowup(cardId, pmb.followup.build());
        });
      }
      for (const a of allergyRows.filter((r) => r.substance.trim())) {
        await attempt(t('cs.allergies.title'), () => api.addAllergy(saved.id, allergyInput(a)));
      }
      const lab = labRef.current;
      const ctx: DocumentContext = imageContext ?? (v.specialties[0] as DocumentContext | undefined) ?? 'gynecology';
      if (lab?.hasData) await attempt(t('gyn.labs.title'), () => saveLabEntry(saved, lab, ctx, t('gyn.labs.reportImage')));
      for (const file of images) {
        await attempt(t('usImages.title'), async () => api.uploadDocument(saved, await prepareImage(file), { category: 'ultrasound', context: ctx }));
      }
      if (problems.length) window.alert(`${t('patients.partlySaved')}\n${problems.join('\n')}`);
      return saved;
    },
    onSuccess: (p) => {
      for (const key of [['patients'], ['patient', p.id], ['clinical', p.id], ['pregnancy'], ['ob-worklist'], ['dashboard'], ['gyn', p.id], ['pmb-worklist'], ['documents', p.id], ['summary', p.id]]) {
        void qc.invalidateQueries({ queryKey: key });
      }
      navigate(`/patients/${p.id}`);
    },
    onError: (e) => setError((e as Error).message),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const hasFirst = form.first_name_en?.trim() || form.first_name_ar?.trim();
    const hasLast = form.last_name_en?.trim() || form.last_name_ar?.trim();
    if (!hasFirst || !hasLast) { setError(t('patients.nameRequired')); return; }
    save.mutate();
  };

  if (editing && (existing.isLoading || clinical.isLoading || gyn.isLoading)) return <Spinner />;
  if (editing && !existing.data) return <Alert tone="error">{t('patients.notFound')}</Alert>;
  if (!editing && !can('patient.create')) return <Alert tone="error">{t('errors.forbidden')}</Alert>;

  const contexts: DocumentContext[] = [...form.specialties.filter((x) => x !== 'gynecology' || !pmbOn), ...(pmbOn ? ['postmenopause' as const, 'gynecology' as const] : [])];
  const toggleSpecialty = (s: Specialty) =>
    set('specialties', form.specialties.includes(s) ? form.specialties.filter((x) => x !== s) : [...form.specialties, s]);

  return (
    <form onSubmit={submit} className="space-y-6">
      <PageHeader title={editing ? t('patients.edit') : t('patients.new')}
        actions={<>
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>{t('common.cancel')}</Button>
          <Button type="submit" loading={save.isPending} icon={<Save className="h-4 w-4" />}>{t('common.save')}</Button>
        </>} />

      {error && <Alert tone="error">{error}</Alert>}

      <Card title={t('patients.sections.identity')}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label={t('common.clinic')} required>
            <Select value={form.clinic_id} onChange={(e) => setForm((f) => ({ ...f, clinic_id: e.target.value, mrn: editing ? f.mrn : '' }))}
              disabled={editing} required>
              {(editing ? access?.memberships ?? [] : creatable).map((m) => (
                <option key={m.clinic_id} value={m.clinic_id}>{clinicName({ name_en: m.clinic_name_en, name_ar: m.clinic_name_ar }, lang)}</option>
              ))}
              {editing && !access?.memberships.some((m) => m.clinic_id === form.clinic_id) && <option value={form.clinic_id}>—</option>}
            </Select>
          </Field>
          <Field label={t('patients.mrn')} required>
            <Input value={form.mrn} onChange={(e) => set('mrn', e.target.value)} required dir="ltr" maxLength={40} />
          </Field>
          <Field label={t('patients.dob')} required>
            <Input type="date" value={form.date_of_birth} onChange={(e) => set('date_of_birth', e.target.value)} required
              max={new Date().toISOString().slice(0, 10)} dir="ltr" />
          </Field>
          <Field label={t('patients.firstNameAr')}>
            <Input value={form.first_name_ar ?? ''} onChange={(e) => set('first_name_ar', e.target.value)} dir="rtl" lang="ar" />
          </Field>
          <Field label={t('patients.lastNameAr')}>
            <Input value={form.last_name_ar ?? ''} onChange={(e) => set('last_name_ar', e.target.value)} dir="rtl" lang="ar" />
          </Field>
          <Field label={t('patients.nationalId')}>
            <Input value={form.national_id ?? ''} onChange={(e) => set('national_id', e.target.value)} dir="ltr" autoComplete="off" />
          </Field>
          <Field label={t('patients.firstNameEn')}>
            <Input value={form.first_name_en ?? ''} onChange={(e) => set('first_name_en', e.target.value)} dir="ltr" lang="en" />
          </Field>
          <Field label={t('patients.lastNameEn')}>
            <Input value={form.last_name_en ?? ''} onChange={(e) => set('last_name_en', e.target.value)} dir="ltr" lang="en" />
          </Field>
          <Field label={t('patients.nationality')}>
            <Input value={form.nationality ?? ''} onChange={(e) => set('nationality', e.target.value)} />
          </Field>
          <Field label={t('patients.maritalStatus')}>
            <Select value={form.marital_status ?? ''} onChange={(e) => set('marital_status', (e.target.value || null) as PatientInput['marital_status'])}>
              <option value="">—</option>
              {(['single', 'married', 'divorced', 'widowed'] as const).map((m) => <option key={m} value={m}>{t(`patients.marital.${m}`)}</option>)}
            </Select>
          </Field>
        </div>
      </Card>

      <Card title={t('patients.sections.contact')}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label={t('patients.phone')}><Input type="tel" value={form.phone ?? ''} onChange={(e) => set('phone', e.target.value)} dir="ltr" /></Field>
          <Field label={t('patients.email')}><Input type="email" value={form.email ?? ''} onChange={(e) => set('email', e.target.value)} dir="ltr" /></Field>
          <Field label={t('patients.address')}><Input value={form.address ?? ''} onChange={(e) => set('address', e.target.value)} /></Field>
          <Field label={t('patients.emergencyName')}><Input value={form.emergency_contact_name ?? ''} onChange={(e) => set('emergency_contact_name', e.target.value)} /></Field>
          <Field label={t('patients.emergencyPhone')}><Input type="tel" value={form.emergency_contact_phone ?? ''} onChange={(e) => set('emergency_contact_phone', e.target.value)} dir="ltr" /></Field>
        </div>
      </Card>

      <Card title={t('patients.sections.medical')}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label={t('patients.bloodGroup')}>
            <Select value={form.blood_group ?? ''} onChange={(e) => set('blood_group', (e.target.value || null) as PatientInput['blood_group'])}>
              <option value="">—</option>{(['A', 'B', 'AB', 'O'] as const).map((b) => <option key={b}>{b}</option>)}
            </Select>
          </Field>
          <Field label={t('patients.rh')}>
            <Select value={form.rh_factor ?? ''} onChange={(e) => set('rh_factor', (e.target.value || null) as PatientInput['rh_factor'])}>
              <option value="">—</option>
              <option value="positive">{t('patients.rhValue.positive')}</option>
              <option value="negative">{t('patients.rhValue.negative')}</option>
            </Select>
          </Field>
        </div>
        <div className="mt-4">
          <p className="label">{t('patients.specialties')}</p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {SPECIALTIES.map((s) => (
              <Checkbox key={s} label={t(`specialty.${s}`)} checked={form.specialties.includes(s)} onChange={() => toggleSpecialty(s)} />
            ))}
            <Checkbox label={t('nav.postmenopause')} checked={pmbOn} disabled={!!pmbCard}
              onChange={(v) => {
                setPmbChecked(v);
                // the card belongs to the gynecology record
                if (v && !form.specialties.includes('gynecology')) set('specialties', [...form.specialties, 'gynecology']);
              }} />
          </div>
        </div>
      </Card>

      {form.specialties.includes('obstetrics') && (
        <PregnancySection key={activePregnancy?.id ?? 'new'} dob={form.date_of_birth} clinicId={form.clinic_id}
          pregnancy={activePregnancy} handle={pregnancyRef} />
      )}

      {pmbOn && <PmbSection key={pmbCard?.id ?? 'new'} card={pmbCard} handle={pmbRef} />}

      <AllergiesSection patientId={editing ? id! : null} nka={form.no_known_allergies} onNka={(v) => set('no_known_allergies', v)}
        rows={allergyRows} onRows={setAllergyRows} />
      <LabsSection handle={labRef} />
      <ImagesSection files={images} onChange={setImages} context={imageContext ?? (contexts[0] ?? 'gynecology')} onContext={setImageContext}
        contexts={contexts.length ? contexts : ['gynecology']} />

      <Card title={t('patients.sections.access')}>
        <div className="space-y-4">
          <Field label={t('patients.visibility')}
            help={form.visibility === 'private' ? t('patients.visibilityPrivateHelp') : t('patients.visibilityClinicHelp')}>
            <Select value={form.visibility} disabled={!canShare}
              onChange={(e) => {
                const v = e.target.value as PatientInput['visibility'];
                setForm((f) => ({ ...f, visibility: v, primary_physician_id: v === 'private' ? f.primary_physician_id ?? user!.id : f.primary_physician_id }));
              }}>
              <option value="clinic">{t('patients.visibilityClinic')}</option>
              <option value="private">{t('patients.visibilityPrivate')}</option>
            </Select>
          </Field>
          <Checkbox label={t('patients.researchConsent')} help={t('patients.researchConsentHelp')}
            checked={form.research_consent} onChange={(v) => set('research_consent', v)} />
          <Field label={t('patients.notes')}>
            <Textarea value={form.notes ?? ''} onChange={(e) => set('notes', e.target.value)} />
          </Field>
        </div>
      </Card>
    </form>
  );
}
