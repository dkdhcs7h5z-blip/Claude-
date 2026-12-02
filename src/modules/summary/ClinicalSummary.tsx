import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, CheckCircle2, Pill, Plus, Stethoscope, XCircle } from 'lucide-react';
import { api } from '@/data';
import { useAuth } from '@/auth/AuthProvider';
import { Alert, Badge, Button, Card, Checkbox, Field, Input, Modal, Select } from '@/components/ui';
import type {
  AllergyCategory, AllergySeverity, MedicationRoute, Patient, PatientAllergy, PatientMedication, PatientProblem, PatientSummary,
} from '@/data/types';
import { ICD10_COMMON, ICD10_PATTERN } from '@/clinical/icd10';
import { todayIso } from '@/clinical/obstetrics';
import { formatDate } from '@/lib/format';
import { useLang } from '@/lib/queries';

const CATEGORIES: AllergyCategory[] = ['drug', 'food', 'latex', 'environmental', 'other'];
const SEVERITIES: AllergySeverity[] = ['mild', 'moderate', 'severe', 'anaphylaxis'];
const ROUTES: MedicationRoute[] = ['oral', 'iv', 'im', 'sc', 'vaginal', 'topical', 'inhaled', 'rectal', 'other'];
const orNull = (s: string) => (s.trim() ? s.trim() : null);

export function usePatientSummary(patientId: string, enabled = true) {
  return useQuery({ queryKey: ['summary', patientId], queryFn: () => api.getPatientSummary(patientId), enabled: enabled && !!patientId });
}

/** The clinic a new entry is written under: the patient's clinic when the user works there, else the active clinic. */
export function useWriteClinic(patient: Pick<Patient, 'clinic_id'>) {
  const { access, activeClinicId } = useAuth();
  if (access?.is_super_admin || access?.memberships.some((m) => m.clinic_id === patient.clinic_id)) return patient.clinic_id;
  return activeClinicId ?? access?.memberships[0]?.clinic_id ?? patient.clinic_id;
}

export function allergyText(a: PatientAllergy, t: (k: string) => string) {
  return `${a.substance}${a.severity ? ` (${t(`cs.allergies.severityV.${a.severity}`)})` : ''}`;
}

/** Red strip at the top of the patient file: active allergies, NKA, or "not recorded yet". */
export function AllergyBanner({ patient, summary }: { patient: Pick<Patient, 'no_known_allergies'>; summary: PatientSummary | undefined }) {
  const { t } = useTranslation();
  if (!summary) return null;
  const active = summary.allergies.filter((a) => a.status === 'active');
  if (active.length) {
    const severe = active.some((a) => a.severity === 'severe' || a.severity === 'anaphylaxis');
    return (
      <div role="alert" className={`flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg px-3 py-2 text-sm font-medium ${severe ? 'bg-red-700 text-white' : 'bg-red-50 text-red-800 ring-1 ring-inset ring-red-200'}`}>
        <AlertTriangle className="h-4 w-4 shrink-0" />
        <span className="font-bold">{t('cs.allergies.banner')}:</span>
        <span>{active.map((a) => allergyText(a, t)).join(' · ')}</span>
      </div>
    );
  }
  if (patient.no_known_allergies) {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800 ring-1 ring-inset ring-emerald-200">
        <CheckCircle2 className="h-4 w-4" />{t('cs.allergies.nka')}
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800 ring-1 ring-inset ring-amber-200">
      <AlertTriangle className="h-4 w-4" />{t('cs.allergies.unknown')}
    </div>
  );
}

function RowActions({ children }: { children: React.ReactNode }) {
  return <div className="flex shrink-0 flex-wrap gap-1">{children}</div>;
}

export function ClinicalSummaryCard({ patient, activePregnancyId, canWrite, canUpdatePatient }: {
  patient: Patient; activePregnancyId: string | null; canWrite: boolean; canUpdatePatient: boolean;
}) {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const q = usePatientSummary(patient.id);
  const clinicId = useWriteClinic(patient);
  const [modal, setModal] = useState<'allergy' | 'problem' | 'med' | null>(null);
  const [showResolved, setShowResolved] = useState(false);
  const [showStopped, setShowStopped] = useState(false);
  const refresh = () => {
    void qc.invalidateQueries({ queryKey: ['summary', patient.id] });
    void qc.invalidateQueries({ queryKey: ['patient', patient.id] });
  };
  const act = useMutation({
    mutationFn: (fn: () => Promise<void>) => fn(),
    onSuccess: refresh,
  });
  const markError = (fn: () => Promise<void>) => { if (window.confirm(t('cs.errorConfirm'))) act.mutate(fn); };
  const s = q.data;
  const activeAllergies = s?.allergies.filter((a) => a.status === 'active') ?? [];
  const problems = s?.problems ?? [];
  const meds = s?.medications ?? [];
  const resolved = problems.filter((p) => p.status === 'resolved');
  const stopped = meds.filter((m) => m.status === 'stopped');
  const errBtn = (fn: () => Promise<void>) => (
    <Button size="sm" variant="ghost" icon={<XCircle className="h-3.5 w-3.5" />} aria-label={t('cs.error')} title={t('cs.error')} onClick={() => markError(fn)} />
  );

  return (
    <Card title={t('cs.title')}>
      {act.error && <Alert tone="error">{(act.error as Error).message}</Alert>}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* allergies */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-red-800"><AlertTriangle className="h-4 w-4" />{t('cs.allergies.title')}</h3>
            {canWrite && <Button size="sm" variant="secondary" icon={<Plus className="h-3.5 w-3.5" />} onClick={() => setModal('allergy')} aria-label={t('cs.allergies.add')}>{t('cs.add')}</Button>}
          </div>
          <ul className="space-y-1.5">
            {s?.allergies.map((a) => (
              <li key={a.id} className={`flex items-start justify-between gap-2 rounded-md px-2 py-1.5 text-sm ${a.status === 'active' ? 'bg-red-50' : 'bg-slate-50 text-slate-500 line-through'}`}>
                <div className="min-w-0">
                  <p className="font-semibold">{a.substance} {a.severity && <Badge tone={a.severity === 'mild' ? 'amber' : 'red'}>{t(`cs.allergies.severityV.${a.severity}`)}</Badge>}</p>
                  <p className="text-xs text-slate-600">{t(`cs.allergies.categoryV.${a.category}`)}{a.reaction ? ` · ${a.reaction}` : ''}</p>
                </div>
                {canWrite && (
                  <RowActions>
                    <Button size="sm" variant="ghost" onClick={() => act.mutate(() => api.updateAllergy(a.id, { status: a.status === 'active' ? 'inactive' : 'active' }))}>
                      {a.status === 'active' ? t('cs.allergies.inactive') : t('cs.allergies.reactivate')}
                    </Button>
                    {errBtn(() => api.updateAllergy(a.id, { status: 'entered_in_error' }))}
                  </RowActions>
                )}
              </li>
            ))}
          </ul>
          {!activeAllergies.length && (
            <div className="mt-2">
              {canUpdatePatient ? (
                <Checkbox label={t('cs.allergies.nkaConfirm')} checked={patient.no_known_allergies}
                  onChange={(v) => act.mutate(() => api.setNoKnownAllergies(patient.id, v))} />
              ) : (
                <p className="text-sm text-slate-500">{patient.no_known_allergies ? t('cs.allergies.nka') : t('cs.allergies.none')}</p>
              )}
            </div>
          )}
        </div>

        {/* problems */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-800"><Stethoscope className="h-4 w-4" />{t('cs.problems.title')}</h3>
            {canWrite && <Button size="sm" variant="secondary" icon={<Plus className="h-3.5 w-3.5" />} onClick={() => setModal('problem')} aria-label={t('cs.problems.add')}>{t('cs.add')}</Button>}
          </div>
          {!problems.length && <p className="text-sm text-slate-500">{t('cs.problems.none')}</p>}
          <ul className="space-y-1.5">
            {problems.filter((p) => p.status === 'active' || showResolved).map((p) => (
              <li key={p.id} className={`flex items-start justify-between gap-2 rounded-md px-2 py-1.5 text-sm ${p.status === 'active' ? 'bg-slate-50' : 'text-slate-500'}`}>
                <div className="min-w-0">
                  <p className="font-medium">{p.icd10_code && <span className="ltr-num me-1.5 rounded bg-brand-50 px-1 text-xs font-semibold tracking-wide text-brand-800">{p.icd10_code}</span>}{p.description}</p>
                  <p className="text-xs text-slate-500">
                    {p.onset_date && `${t('cs.problems.onset')} ${formatDate(p.onset_date, lang)}`}
                    {p.resolved_date && ` · ${t('cs.problems.resolvedOn')} ${formatDate(p.resolved_date, lang)}`}
                    {p.pregnancy_id && p.pregnancy_id === activePregnancyId && ` · ${t('cs.problems.thisPregnancy')}`}
                  </p>
                </div>
                {canWrite && p.status === 'active' && (
                  <RowActions>
                    <Button size="sm" variant="ghost" onClick={() => act.mutate(() => api.updateProblem(p.id, { status: 'resolved', resolved_date: todayIso() }))}>{t('cs.problems.resolve')}</Button>
                    {errBtn(() => api.updateProblem(p.id, { status: 'entered_in_error' }))}
                  </RowActions>
                )}
              </li>
            ))}
          </ul>
          {!!resolved.length && (
            <button type="button" className="mt-1 text-xs font-medium text-brand-700 hover:underline" onClick={() => setShowResolved((x) => !x)}>
              {t('cs.problems.showResolved', { count: resolved.length })}
            </button>
          )}
        </div>

        {/* medications */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-800"><Pill className="h-4 w-4" />{t('cs.meds.title')}</h3>
            {canWrite && <Button size="sm" variant="secondary" icon={<Plus className="h-3.5 w-3.5" />} onClick={() => setModal('med')} aria-label={t('cs.meds.add')}>{t('cs.add')}</Button>}
          </div>
          {!meds.length && <p className="text-sm text-slate-500">{t('cs.meds.none')}</p>}
          <ul className="space-y-1.5">
            {meds.filter((m) => m.status === 'active' || showStopped).map((m) => (
              <li key={m.id} className={`flex items-start justify-between gap-2 rounded-md px-2 py-1.5 text-sm ${m.status === 'active' ? 'bg-slate-50' : 'text-slate-500'}`}>
                <div className="min-w-0">
                  <p className="font-medium">{medText(m, t)}</p>
                  <p className="text-xs text-slate-500">
                    {m.indication}{m.start_date && `${m.indication ? ' · ' : ''}${t('cs.meds.start')} ${formatDate(m.start_date, lang)}`}
                    {m.stop_date && ` · ${t('cs.meds.stoppedOn')} ${formatDate(m.stop_date, lang)}`}
                  </p>
                </div>
                {canWrite && m.status === 'active' && (
                  <RowActions>
                    <Button size="sm" variant="ghost" onClick={() => act.mutate(() => api.updateMedication(m.id, { status: 'stopped', stop_date: todayIso() }))}>{t('cs.meds.stop')}</Button>
                    {errBtn(() => api.updateMedication(m.id, { status: 'entered_in_error' }))}
                  </RowActions>
                )}
              </li>
            ))}
          </ul>
          {!!stopped.length && (
            <button type="button" className="mt-1 text-xs font-medium text-brand-700 hover:underline" onClick={() => setShowStopped((x) => !x)}>
              {t('cs.meds.showStopped', { count: stopped.length })}
            </button>
          )}
        </div>
      </div>

      {modal === 'allergy' && <AllergyModal onClose={() => setModal(null)} onSave={async (a) => { await api.addAllergy(patient.id, a, clinicId); refresh(); }} />}
      {modal === 'problem' && <ProblemModal activePregnancyId={activePregnancyId} onClose={() => setModal(null)}
        onSave={async (p) => { await api.addProblem(patient.id, p, clinicId); refresh(); }} />}
      {modal === 'med' && <MedicationModal activePregnancyId={activePregnancyId} onClose={() => setModal(null)}
        onSave={async (m) => { await api.addMedication(patient.id, m, clinicId); refresh(); }} />}
    </Card>
  );
}

export function medText(m: Pick<PatientMedication, 'name' | 'dose' | 'route' | 'frequency'>, t: (k: string) => string) {
  return [m.name, m.dose, m.route ? t(`cs.meds.routeV.${m.route}`) : null, m.frequency].filter(Boolean).join(' · ');
}

function SaveModal({ title, onClose, onSave, children }: { title: string; onClose: () => void; onSave: () => Promise<void>; children: React.ReactNode }) {
  const { t } = useTranslation();
  const m = useMutation({ mutationFn: onSave, onSuccess: onClose });
  return (
    <Modal open onClose={onClose} title={title}
      footer={<>
        <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
        <Button loading={m.isPending} onClick={() => m.mutate()}>{t('common.save')}</Button>
      </>}>
      {m.error && <Alert tone="error">{(m.error as Error).message}</Alert>}
      {children}
    </Modal>
  );
}

/** Allergy fields; also used by the patient form. */
export interface AllergyDraft { substance: string; category: AllergyCategory; severity: string; reaction: string }
export const emptyAllergy = (): AllergyDraft => ({ substance: '', category: 'drug', severity: '', reaction: '' });
export const allergyInput = (d: AllergyDraft) => ({
  substance: d.substance.trim(), category: d.category, severity: (d.severity || null) as AllergySeverity | null, reaction: orNull(d.reaction),
});
export function AllergyFields({ value, onChange }: { value: AllergyDraft; onChange: (v: AllergyDraft) => void }) {
  const { t } = useTranslation();
  const set = <K extends keyof AllergyDraft>(k: K, v: AllergyDraft[K]) => onChange({ ...value, [k]: v });
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label={t('cs.allergies.substance')} required><Input value={value.substance} onChange={(e) => set('substance', e.target.value)} /></Field>
      <Field label={t('cs.allergies.category')}>
        <Select value={value.category} onChange={(e) => set('category', e.target.value as AllergyCategory)}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{t(`cs.allergies.categoryV.${c}`)}</option>)}
        </Select>
      </Field>
      <Field label={t('cs.allergies.severity')}>
        <Select value={value.severity} onChange={(e) => set('severity', e.target.value)}>
          <option value="">—</option>
          {SEVERITIES.map((c) => <option key={c} value={c}>{t(`cs.allergies.severityV.${c}`)}</option>)}
        </Select>
      </Field>
      <Field label={t('cs.allergies.reaction')}><Input value={value.reaction} onChange={(e) => set('reaction', e.target.value)} /></Field>
    </div>
  );
}

function AllergyModal({ onClose, onSave }: { onClose: () => void; onSave: (a: ReturnType<typeof allergyInput>) => Promise<void> }) {
  const { t } = useTranslation();
  const [d, setD] = useState(emptyAllergy);
  return (
    <SaveModal title={t('cs.allergies.add')} onClose={onClose} onSave={() => {
      if (!d.substance.trim()) return Promise.reject(new Error(t('cs.allergies.substance')));
      return onSave(allergyInput(d));
    }}>
      <AllergyFields value={d} onChange={setD} />
    </SaveModal>
  );
}

function ProblemModal({ activePregnancyId, onClose, onSave }: {
  activePregnancyId: string | null; onClose: () => void; onSave: (p: Parameters<typeof api.addProblem>[1]) => Promise<void>;
}) {
  const { t } = useTranslation();
  const lang = useLang();
  const [code, setCode] = useState('');
  const [desc, setDesc] = useState('');
  const [onset, setOnset] = useState('');
  const [linkPreg, setLinkPreg] = useState(!!activePregnancyId);
  const groups = ['obstetric', 'gynecology', 'fertility', 'menopause', 'general'] as const;
  return (
    <SaveModal title={t('cs.problems.add')} onClose={onClose} onSave={() => {
      const c = code.trim().toUpperCase();
      if (!desc.trim()) return Promise.reject(new Error(t('cs.problems.description')));
      if (c && !ICD10_PATTERN.test(c)) return Promise.reject(new Error(t('cs.problems.badCode')));
      return onSave({ icd10_code: c || null, description: desc.trim(), onset_date: onset || null, notes: null,
        pregnancy_id: linkPreg ? activePregnancyId : null });
    }}>
      <Field label={t('cs.problems.pick')}>
        <Select value="" onChange={(e) => {
          const hit = ICD10_COMMON.find((x) => x.code === e.target.value);
          if (hit) { setCode(hit.code); setDesc(lang === 'ar' ? hit.ar : hit.en); }
        }}>
          <option value="">—</option>
          {groups.map((g) => (
            <optgroup key={g} label={g}>
              {ICD10_COMMON.filter((x) => x.group === g).map((x) => <option key={x.code} value={x.code}>{x.code} — {lang === 'ar' ? x.ar : x.en}</option>)}
            </optgroup>
          ))}
        </Select>
      </Field>
      <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
        <Field label={t('cs.problems.code')}><Input dir="ltr" value={code} placeholder="O24.4" onChange={(e) => setCode(e.target.value.toUpperCase())} /></Field>
        <Field label={t('cs.problems.description')} required><Input value={desc} onChange={(e) => setDesc(e.target.value)} /></Field>
      </div>
      <p className="-mt-2 text-xs text-slate-500">{t('cs.problems.codeHelp')}</p>
      <Field label={t('cs.problems.onset')}><Input type="date" dir="ltr" max={todayIso()} value={onset} onChange={(e) => setOnset(e.target.value)} /></Field>
      {activePregnancyId && <Checkbox label={t('cs.problems.thisPregnancy')} checked={linkPreg} onChange={setLinkPreg} />}
    </SaveModal>
  );
}

function MedicationModal({ activePregnancyId, onClose, onSave }: {
  activePregnancyId: string | null; onClose: () => void; onSave: (m: Parameters<typeof api.addMedication>[1]) => Promise<void>;
}) {
  const { t } = useTranslation();
  const [f, setF] = useState({ name: '', dose: '', route: 'oral', frequency: '', indication: '', start: todayIso() });
  const [linkPreg, setLinkPreg] = useState(!!activePregnancyId);
  const set = (k: keyof typeof f, v: string) => setF((x) => ({ ...x, [k]: v }));
  return (
    <SaveModal title={t('cs.meds.add')} onClose={onClose} onSave={() => {
      if (!f.name.trim()) return Promise.reject(new Error(t('cs.meds.name')));
      return onSave({ name: f.name.trim(), dose: orNull(f.dose), route: (f.route || null) as MedicationRoute | null, frequency: orNull(f.frequency),
        indication: orNull(f.indication), start_date: f.start || null, notes: null, pregnancy_id: linkPreg ? activePregnancyId : null });
    }}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={t('cs.meds.name')} required><Input value={f.name} onChange={(e) => set('name', e.target.value)} /></Field>
        <Field label={t('cs.meds.dose')}><Input value={f.dose} placeholder="5 mg" onChange={(e) => set('dose', e.target.value)} /></Field>
        <Field label={t('cs.meds.route')}>
          <Select value={f.route} onChange={(e) => set('route', e.target.value)}>
            <option value="">—</option>
            {ROUTES.map((r) => <option key={r} value={r}>{t(`cs.meds.routeV.${r}`)}</option>)}
          </Select>
        </Field>
        <Field label={t('cs.meds.frequency')}><Input value={f.frequency} onChange={(e) => set('frequency', e.target.value)} /></Field>
        <Field label={t('cs.meds.indication')}><Input value={f.indication} onChange={(e) => set('indication', e.target.value)} /></Field>
        <Field label={t('cs.meds.start')}><Input type="date" dir="ltr" max={todayIso()} value={f.start} onChange={(e) => set('start', e.target.value)} /></Field>
      </div>
      {activePregnancyId && <Checkbox label={t('cs.problems.thisPregnancy')} checked={linkPreg} onChange={setLinkPreg} />}
    </SaveModal>
  );
}

export type { PatientProblem };
