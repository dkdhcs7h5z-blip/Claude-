import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { CalendarPlus, ClipboardList, Pencil } from 'lucide-react';
import { api } from '@/data';
import { Alert, Badge, Button, Card, EmptyState, Field, Input, Modal, Spinner, Textarea } from '@/components/ui';
import type { Patient, PmbCard as PmbCardT, PmbCardInput, PmbFollowup, PmbFollowupInput } from '@/data/types';
import { bmiOf, pmbAlerts } from '@/clinical/postmenopause';
import { todayIso } from '@/clinical/obstetrics';
import { formatDate } from '@/lib/format';
import { useLang } from '@/lib/queries';
import { num, orNull, str } from '@/modules/obstetrics/formUtils';
import { AlertList } from '@/modules/obstetrics/AlertList';
import { BoolField, ChipSelect, EnumField, NumField, boolOrNull, boolStr } from './fields';

const RISK = ['obesity', 'diabetes', 'hypertension', 'tamoxifen_estrogen', 'family_history'];
const PRECIP = ['intercourse', 'trauma', 'vaginal_dryness'];
const ASSOC = ['pain', 'fever', 'bladder_bowel'];
const MEDS = ['mht', 'anticoagulants', 'herbal'];
const GSM = ['hot_flashes', 'dyspareunia', 'incontinence_prolapse'];
const ETIOLOGY = ['atrophy', 'polyps', 'fibroids_adenomyosis', 'hyperplasia', 'carcinoma', 'cervical_upper_ca', 'infection_radiation', 'adjacent_organ'];
const SERIOUS = ['hyperplasia', 'carcinoma', 'cervical_upper_ca'];
const LABS = ['lab_cbc', 'lab_glucose', 'lab_lipids', 'lab_thyroid', 'lab_bone', 'lab_other'] as const;
const LAB_LABEL: Record<(typeof LABS)[number], string> = { lab_cbc: 'cbc', lab_glucose: 'glucose', lab_lipids: 'lipids', lab_thyroid: 'thyroid', lab_bone: 'bone', lab_other: 'other' };

function useInvalidate(patientId: string) {
  const qc = useQueryClient();
  return () => {
    for (const k of [['gyn', patientId], ['patient', patientId], ['pmb-worklist']]) void qc.invalidateQueries({ queryKey: k });
  };
}

function emptyCard(menopauseAge: number | null): PmbCardInput {
  return {
    card_date: todayIso(), weight_kg: null, height_cm: null, bp_systolic: null, bp_diastolic: null, skin_ecchymosis: null, menopause_age: menopauseAge,
    menopause_type: null, parity: null, risk_factors: [], bleeding_history: null, precipitating: [], associated_symptoms: [], medications: [], gsm_vms: [],
    lower_tract: null, lower_tract_note: null, uterus_exam: null, etiologies: [], tvs_endometrium_mm: null, endometrial_biopsy: null,
    cervical_evaluation: null, sis_hysteroscopy: null, mammogram: null, dexa_t_score: null, lab_cbc: null, lab_glucose: null, lab_lipids: null,
    lab_thyroid: null, lab_bone: null, lab_other: null, notes: null,
  };
}

/** Card form state and fields (sections 1–3), shared by the card modal and the patient form. */
export function usePmbCardForm({ card, menopauseAge }: { card: PmbCardT | null; menopauseAge: number | null }) {
  const { t } = useTranslation();
  const init = card ?? emptyCard(menopauseAge);
  const [f, setF] = useState(() => Object.fromEntries(Object.entries(init).map(([k, v]) => [k, Array.isArray(v) ? v : typeof v === 'boolean' ? boolStr(v) : str(v as never)])) as Record<string, string | string[]>);
  const s = (k: string) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  const arr = (k: string) => (v: string[]) => setF((x) => ({ ...x, [k]: v }));
  const v = (k: string) => (f[k] as string) ?? '';
  const a = (k: string) => (f[k] as string[]) ?? [];
  const text = (k: string) => orNull(v(k).trim());
  const build = (): PmbCardInput => ({
    card_date: v('card_date') || todayIso(), weight_kg: num(v('weight_kg')), height_cm: num(v('height_cm')),
    bp_systolic: num(v('bp_systolic')), bp_diastolic: num(v('bp_diastolic')), skin_ecchymosis: boolOrNull(v('skin_ecchymosis')),
    menopause_age: num(v('menopause_age')), menopause_type: orNull(v('menopause_type')), parity: num(v('parity')), risk_factors: a('risk_factors'),
    bleeding_history: text('bleeding_history'), precipitating: a('precipitating'), associated_symptoms: a('associated_symptoms'), medications: a('medications'),
    gsm_vms: a('gsm_vms'), lower_tract: orNull(v('lower_tract')), lower_tract_note: text('lower_tract_note'), uterus_exam: text('uterus_exam'),
    etiologies: a('etiologies'), tvs_endometrium_mm: num(v('tvs_endometrium_mm')), endometrial_biopsy: text('endometrial_biopsy'),
    cervical_evaluation: text('cervical_evaluation'), sis_hysteroscopy: text('sis_hysteroscopy'), mammogram: text('mammogram'),
    dexa_t_score: num(v('dexa_t_score')), lab_cbc: text('lab_cbc'), lab_glucose: text('lab_glucose'), lab_lipids: text('lab_lipids'),
    lab_thyroid: text('lab_thyroid'), lab_bone: text('lab_bone'), lab_other: text('lab_other'), notes: text('notes'),
  });
  const bmi = bmiOf(num(v('weight_kg')), num(v('height_cm')));
  const fs = 'space-y-3 rounded-lg border border-slate-200 p-3';
  const lg = 'px-1 text-sm font-semibold text-slate-700';
  const fields = (
    <>
      <fieldset className={fs}>
        <legend className={lg}>{t('gyn.pmb.s1')}</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Field label={t('gyn.pmb.cardDate')}><Input type="date" dir="ltr" value={v('card_date')} max={todayIso()} onChange={(e) => s('card_date')(e.target.value)} /></Field>
          <NumField label={t('gyn.pmb.weight')} value={v('weight_kg')} onChange={s('weight_kg')} min={25} max={300} step={0.1} />
          <Field label={t('gyn.pmb.height')} help={bmi ? `${t('gyn.pmb.bmi')} ${bmi}` : undefined}>
            <Input type="number" dir="ltr" min={100} max={230} step={0.1} value={v('height_cm')} onChange={(e) => s('height_cm')(e.target.value)} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <NumField label={`${t('gyn.pmb.bp')} ↑`} value={v('bp_systolic')} onChange={s('bp_systolic')} min={60} max={260} />
            <NumField label={`${t('gyn.pmb.bp')} ↓`} value={v('bp_diastolic')} onChange={s('bp_diastolic')} min={30} max={160} />
          </div>
          <BoolField label={t('gyn.pmb.skin')} value={v('skin_ecchymosis')} onChange={s('skin_ecchymosis')} />
          <NumField label={t('gyn.pmb.menopauseAge')} value={v('menopause_age')} onChange={s('menopause_age')} min={20} max={70} />
          <EnumField label={t('gyn.pmb.menopauseType')} value={v('menopause_type')} onChange={s('menopause_type')} values={['natural', 'surgical', 'poi', 'radiation_chemo']} ns="gyn.pmbMenopauseTypeV" />
          <NumField label={t('gyn.pmb.parity')} value={v('parity')} onChange={s('parity')} max={25} />
        </div>
        <ChipSelect legend={t('gyn.pmb.riskFactors')} values={RISK} selected={a('risk_factors')} onChange={arr('risk_factors')} ns="gyn.pmbRiskV" />
      </fieldset>

      <fieldset className={fs}>
        <legend className={lg}>{t('gyn.pmb.s2a')}</legend>
        <Field label={t('gyn.pmb.bleeding')}><Textarea value={v('bleeding_history')} onChange={(e) => s('bleeding_history')(e.target.value)} /></Field>
        <ChipSelect legend={t('gyn.pmb.precipitating')} values={PRECIP} selected={a('precipitating')} onChange={arr('precipitating')} ns="gyn.pmbPrecipitatingV" />
        <ChipSelect legend={t('gyn.pmb.associated')} values={ASSOC} selected={a('associated_symptoms')} onChange={arr('associated_symptoms')} ns="gyn.pmbAssociatedV" />
        <ChipSelect legend={t('gyn.pmb.medications')} values={MEDS} selected={a('medications')} onChange={arr('medications')} ns="gyn.pmbMedicationV" />
        <ChipSelect legend={t('gyn.pmb.gsmVms')} values={GSM} selected={a('gsm_vms')} onChange={arr('gsm_vms')} ns="gyn.pmbGsmV" />
      </fieldset>

      <fieldset className={fs}>
        <legend className={lg}>{t('gyn.pmb.s2b')}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <EnumField label={t('gyn.pmb.lowerTract')} value={v('lower_tract')} onChange={s('lower_tract')} values={['normal', 'lesion']} ns="gyn.pmbLowerTractV" />
          <Field label={t('gyn.pmb.lowerTractNote')}><Input value={v('lower_tract_note')} onChange={(e) => s('lower_tract_note')(e.target.value)} /></Field>
        </div>
        <Field label={t('gyn.pmb.uterus')}><Input value={v('uterus_exam')} onChange={(e) => s('uterus_exam')(e.target.value)} /></Field>
        <ChipSelect legend={t('gyn.pmb.etiologies')} values={ETIOLOGY} selected={a('etiologies')} onChange={arr('etiologies')} ns="gyn.pmbEtiologyV" />
      </fieldset>

      <fieldset className={fs}>
        <legend className={lg}>{t('gyn.pmb.s3')}</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <NumField label={t('gyn.pmb.tvs')} value={v('tvs_endometrium_mm')} onChange={s('tvs_endometrium_mm')} max={60} step={0.1} />
          <Field label={t('gyn.pmb.biopsy')}><Input value={v('endometrial_biopsy')} onChange={(e) => s('endometrial_biopsy')(e.target.value)} /></Field>
          <Field label={t('gyn.pmb.cervix')}><Input value={v('cervical_evaluation')} onChange={(e) => s('cervical_evaluation')(e.target.value)} /></Field>
          <Field label={t('gyn.pmb.sis')}><Input value={v('sis_hysteroscopy')} onChange={(e) => s('sis_hysteroscopy')(e.target.value)} /></Field>
          <Field label={t('gyn.pmb.mammogram')}><Input value={v('mammogram')} onChange={(e) => s('mammogram')(e.target.value)} /></Field>
          <NumField label={t('gyn.pmb.dexa')} value={v('dexa_t_score')} onChange={s('dexa_t_score')} min={-6} max={4} step={0.1} />
          {LABS.map((k) => (
            <Field key={k} label={t(`gyn.pmb.${LAB_LABEL[k]}`)}><Input value={v(k)} onChange={(e) => s(k)(e.target.value)} /></Field>
          ))}
        </div>
      </fieldset>
      <Field label={t('ob.visit.notes')}><Textarea value={v('notes')} onChange={(e) => s('notes')(e.target.value)} /></Field>
    </>
  );
  return { build, fields };
}

function CardModal({ patient, card, menopauseAge, onClose }: { patient: Patient; card: PmbCardT | null; menopauseAge: number | null; onClose: () => void }) {
  const { t } = useTranslation();
  const invalidate = useInvalidate(patient.id);
  const [error, setError] = useState<string | null>(null);
  const { build, fields } = usePmbCardForm({ card, menopauseAge });
  const save = useMutation({
    mutationFn: () => api.savePmbCard(patient.id, build(), card?.id),
    onSuccess: () => { invalidate(); onClose(); },
    onError: (e) => setError((e as Error).message),
  });
  return (
    <Modal wide open onClose={onClose} title={card ? t('gyn.pmb.edit') : t('gyn.pmb.title')}
      footer={<>
        <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
        <Button loading={save.isPending} onClick={() => { setError(null); save.mutate(); }}>{t('common.save')}</Button>
      </>}>
      {error && <Alert tone="error">{error}</Alert>}
      {fields}
    </Modal>
  );
}

/** PMB follow-up visit fields, shared by the follow-up modal and the patient form. */
export function usePmbFollowupForm(visit: PmbFollowup | null) {
  const { t } = useTranslation();
  const [f, setF] = useState({
    date: visit?.visit_date ?? todayIso(), sys: str(visit?.bp_systolic), dia: str(visit?.bp_diastolic), bleeding: str(visit?.bleeding_status),
    symptoms: str(visit?.symptoms_exam), et: str(visit?.endometrium_mm), tvs: str(visit?.tvs_findings), plan: str(visit?.plan), next: str(visit?.next_visit),
  });
  const s = (k: keyof typeof f) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  const build = (): PmbFollowupInput => ({
    visit_date: f.date, bp_systolic: num(f.sys), bp_diastolic: num(f.dia), bleeding_status: orNull(f.bleeding), symptoms_exam: orNull(f.symptoms.trim()),
    endometrium_mm: num(f.et), tvs_findings: orNull(f.tvs.trim()), plan: orNull(f.plan.trim()), next_visit: orNull(f.next),
  });
  const hasData = [f.sys, f.dia, f.bleeding, f.symptoms, f.et, f.tvs, f.plan, f.next].some((x) => x.trim() !== '');
  const fields = (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Field label={t('gyn.pmb.date')}><Input type="date" dir="ltr" value={f.date} max={todayIso()} onChange={(e) => s('date')(e.target.value)} /></Field>
        <NumField label={`${t('gyn.pmb.bp')} ↑`} value={f.sys} onChange={s('sys')} min={60} max={260} />
        <NumField label={`${t('gyn.pmb.bp')} ↓`} value={f.dia} onChange={s('dia')} min={30} max={160} />
        <EnumField label={t('gyn.pmb.bleedingStatus')} value={f.bleeding} onChange={s('bleeding')} values={['none', 'spotting', 'bleeding', 'heavy']} ns="gyn.pmbBleedingV" />
      </div>
      <Field label={t('gyn.pmb.symptoms')}><Textarea value={f.symptoms} onChange={(e) => s('symptoms')(e.target.value)} /></Field>
      <div className="grid gap-3 sm:grid-cols-3">
        <NumField label={t('gyn.pmb.endometrium')} value={f.et} onChange={s('et')} max={60} step={0.1} />
        <div className="sm:col-span-2"><Field label={t('gyn.pmb.tvsFindings')}><Input value={f.tvs} onChange={(e) => s('tvs')(e.target.value)} /></Field></div>
      </div>
      <Field label={t('gyn.pmb.plan')}><Textarea value={f.plan} onChange={(e) => s('plan')(e.target.value)} /></Field>
      <Field label={t('gyn.pmb.nextVisit')}><Input type="date" dir="ltr" value={f.next} min={f.date} onChange={(e) => s('next')(e.target.value)} /></Field>
    </>
  );
  return { build, hasData, fields };
}

function FollowupModal({ patientId, cardId, visit, onClose }: { patientId: string; cardId: string; visit: PmbFollowup | null; onClose: () => void }) {
  const { t } = useTranslation();
  const invalidate = useInvalidate(patientId);
  const [error, setError] = useState<string | null>(null);
  const { build, fields } = usePmbFollowupForm(visit);
  const save = useMutation({
    mutationFn: () => api.recordPmbFollowup(cardId, build(), visit?.id),
    onSuccess: () => { invalidate(); onClose(); },
    onError: (e) => setError((e as Error).message),
  });
  return (
    <Modal wide open onClose={onClose} title={visit ? t('gyn.pmb.editVisit') : t('gyn.pmb.addVisit')}
      footer={<>
        <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
        <Button loading={save.isPending} onClick={() => { setError(null); save.mutate(); }}>{t('common.save')}</Button>
      </>}>
      {error && <Alert tone="error">{error}</Alert>}
      {fields}
    </Modal>
  );
}

const Item = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="min-w-0"><dt className="text-xs text-slate-500">{label}</dt><dd className="text-sm font-medium text-slate-800">{children ?? '—'}</dd></div>
);

export function PmbCardSection({ patient, cards, followups, menopauseAge, canWrite }: {
  patient: Patient; cards: PmbCardT[]; followups: PmbFollowup[]; menopauseAge: number | null; canWrite: boolean;
}) {
  const { t } = useTranslation();
  const lang = useLang();
  const [modal, setModal] = useState<null | 'card' | 'visit' | { visit: PmbFollowup }>(null);
  const card = cards.at(-1) ?? null;
  const visits = card ? followups.filter((f) => f.card_id === card.id) : [];
  const alerts = pmbAlerts(card, visits, todayIso());
  const chips = (vals: string[], ns: string, red: string[] = []) => vals.length
    ? <span className="flex flex-wrap gap-1">{vals.map((x) => <Badge key={x} tone={red.includes(x) ? 'red' : 'slate'}>{t(`${ns}.${x}`)}</Badge>)}</span> : '—';
  const bmi = card ? bmiOf(card.weight_kg, card.height_cm) : null;
  const sec = 'text-xs font-semibold uppercase tracking-wide text-brand-800';

  return (
    <Card title={<span className="inline-flex items-center gap-2"><ClipboardList className="h-4 w-4 text-brand-700" />{t('gyn.pmb.title')}</span>}
      actions={canWrite && (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant={card ? 'secondary' : 'primary'} icon={<Pencil className="h-3.5 w-3.5" />} onClick={() => setModal('card')}>
            {card ? t('gyn.pmb.edit') : t('gyn.pmb.start')}
          </Button>
          {card && <Button size="sm" icon={<CalendarPlus className="h-3.5 w-3.5" />} onClick={() => setModal('visit')}>{t('gyn.pmb.addVisit')}</Button>}
        </div>
      )}>
      {!card ? <EmptyState title={t('gyn.pmb.none')} /> : (
        <div className="space-y-5">
          {alerts.length > 0 && <AlertList alerts={alerts} />}

          <section className="space-y-2">
            <p className={sec}>{t('gyn.pmb.s1')}</p>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Item label={t('gyn.pmb.cardDate')}>{formatDate(card.card_date, lang)}</Item>
              <Item label={`${t('gyn.pmb.bmi')} / ${t('gyn.pmb.weight')}`}>{card.weight_kg != null ? <span className="ltr-num">{bmi ?? '—'} / {card.weight_kg}</span> : null}</Item>
              <Item label={t('gyn.pmb.bp')}>{card.bp_systolic != null ? <span className="ltr-num">{card.bp_systolic}/{card.bp_diastolic}</span> : null}</Item>
              <Item label={t('gyn.pmb.skin')}>{card.skin_ecchymosis == null ? null : card.skin_ecchymosis ? t('common.yes') : t('common.no')}</Item>
              <Item label={t('gyn.pmb.menopauseAge')}>{card.menopause_age}</Item>
              <Item label={t('gyn.pmb.menopauseType')}>{card.menopause_type && t(`gyn.pmbMenopauseTypeV.${card.menopause_type}`)}</Item>
              <Item label={t('gyn.pmb.parity')}>{card.parity}</Item>
              <Item label={t('gyn.pmb.riskFactors')}>{chips(card.risk_factors, 'gyn.pmbRiskV')}</Item>
            </dl>
          </section>

          <section className="space-y-2">
            <p className={sec}>{t('gyn.pmb.s2')}</p>
            <div className="grid gap-3 md:grid-cols-2">
              <dl className="space-y-2 rounded-lg bg-blue-50/50 p-3 ring-1 ring-inset ring-blue-100">
                <p className="text-xs font-semibold text-slate-600">{t('gyn.pmb.s2a')}</p>
                <Item label={t('gyn.pmb.bleeding')}>{card.bleeding_history}</Item>
                <Item label={t('gyn.pmb.precipitating')}>{chips(card.precipitating, 'gyn.pmbPrecipitatingV')}</Item>
                <Item label={t('gyn.pmb.associated')}>{chips(card.associated_symptoms, 'gyn.pmbAssociatedV')}</Item>
                <Item label={t('gyn.pmb.medications')}>{chips(card.medications, 'gyn.pmbMedicationV')}</Item>
                <Item label={t('gyn.pmb.gsmVms')}>{chips(card.gsm_vms, 'gyn.pmbGsmV')}</Item>
              </dl>
              <dl className="space-y-2 rounded-lg bg-red-50/40 p-3 ring-1 ring-inset ring-red-100">
                <p className="text-xs font-semibold text-slate-600">{t('gyn.pmb.s2b')}</p>
                <Item label={t('gyn.pmb.lowerTract')}>{card.lower_tract && <>{t(`gyn.pmbLowerTractV.${card.lower_tract}`)}{card.lower_tract_note && ` · ${card.lower_tract_note}`}</>}</Item>
                <Item label={t('gyn.pmb.uterus')}>{card.uterus_exam}</Item>
                <Item label={t('gyn.pmb.etiologies')}>{chips(card.etiologies, 'gyn.pmbEtiologyV', SERIOUS)}</Item>
              </dl>
            </div>
          </section>

          <section className="space-y-2">
            <p className={sec}>{t('gyn.pmb.s3')}</p>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <Item label={t('gyn.pmb.tvs')}>{card.tvs_endometrium_mm != null && <span className={card.tvs_endometrium_mm > 4 ? 'font-semibold text-red-700' : ''}>{card.tvs_endometrium_mm}</span>}</Item>
              <Item label={t('gyn.pmb.biopsy')}>{card.endometrial_biopsy}</Item>
              <Item label={t('gyn.pmb.cervix')}>{card.cervical_evaluation}</Item>
              <Item label={t('gyn.pmb.sis')}>{card.sis_hysteroscopy}</Item>
              <Item label={t('gyn.pmb.mammogram')}>{card.mammogram}</Item>
              <Item label={t('gyn.pmb.dexa')}>{card.dexa_t_score}</Item>
              {LABS.map((k) => <Item key={k} label={t(`gyn.pmb.${LAB_LABEL[k]}`)}>{card[k]}</Item>)}
            </dl>
            <p className="rounded-lg border-s-4 border-amber-500 bg-amber-50 p-3 text-xs text-amber-900">{t('gyn.pmb.protocol')}</p>
          </section>

          <section className="space-y-2">
            <p className={sec}>{t('gyn.pmb.s4')}</p>
            {!visits.length ? <p className="text-sm text-slate-500">{t('gyn.pmb.noVisits')}</p> : (
              <div className="relative -mx-4 overflow-x-auto sm:-mx-5">
                <table className="min-w-full divide-y divide-slate-100 text-sm">
                  <thead className="bg-slate-50"><tr>
                    {[t('gyn.pmb.date'), t('gyn.pmb.symptoms'), t('gyn.pmb.tvsFindings'), t('gyn.pmb.plan'), t('gyn.pmb.nextVisit'), ''].map((h, i) => <th key={i} className="table-th">{h}</th>)}
                  </tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {[...visits].reverse().map((x) => (
                      <tr key={x.id}>
                        <td className="table-td whitespace-nowrap">{formatDate(x.visit_date, lang)}</td>
                        <td className="table-td">
                          {x.bp_systolic != null && <span className="ltr-num block text-xs text-slate-500">{x.bp_systolic}/{x.bp_diastolic}</span>}
                          {x.bleeding_status && <Badge tone={x.bleeding_status === 'none' ? 'green' : 'amber'}>{t(`gyn.pmbBleedingV.${x.bleeding_status}`)}</Badge>}
                          {x.symptoms_exam && <span className="block">{x.symptoms_exam}</span>}
                        </td>
                        <td className="table-td">
                          {x.endometrium_mm != null && <span className={`ltr-num block font-semibold ${x.endometrium_mm > 4 ? 'text-red-700' : ''}`}>ET {x.endometrium_mm} mm</span>}
                          {x.tvs_findings}
                        </td>
                        <td className="table-td">{x.plan ?? '—'}</td>
                        <td className="table-td whitespace-nowrap">{formatDate(x.next_visit, lang)}</td>
                        <td className="table-td">{canWrite && <Button size="sm" variant="ghost" aria-label={t('gyn.pmb.editVisit')} icon={<Pencil className="h-3.5 w-3.5" />} onClick={() => setModal({ visit: x })} />}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
      {modal === 'card' && <CardModal patient={patient} card={card} menopauseAge={menopauseAge} onClose={() => setModal(null)} />}
      {modal === 'visit' && card && <FollowupModal patientId={patient.id} cardId={card.id} visit={null} onClose={() => setModal(null)} />}
      {modal && typeof modal === 'object' && card && <FollowupModal patientId={patient.id} cardId={card.id} visit={modal.visit} onClose={() => setModal(null)} />}
    </Card>
  );
}

/** Post-menopause section of the patient file (uses the gynecology record). */
export function PostMenopauseSection({ patient, canWrite }: { patient: Patient; canWrite: boolean }) {
  const q = useQuery({ queryKey: ['gyn', patient.id], queryFn: () => api.getGynDetail(patient.id) });
  if (q.isLoading || !q.data) return <Spinner />;
  return <PmbCardSection patient={patient} cards={q.data.pmb_cards} followups={q.data.pmb_followups}
    menopauseAge={q.data.profile?.menopause_age ?? null} canWrite={canWrite} />;
}
