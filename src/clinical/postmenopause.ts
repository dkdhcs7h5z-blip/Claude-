/**
 * Post-menopause & PMB card — decision support (clinic card protocol box, after UpToDate):
 *   • Evaluate both endometrium (TVS stripe ≤ 4 mm vs endometrial biopsy) and cervix
 *     (biopsy any visible lesion even if the Pap is normal).
 *   • Persistent / recurrent bleeding needs further evaluation (hysteroscopy + D&C or
 *     saline infusion sonography) even if a prior biopsy was benign or the TVUS ≤ 4 mm.
 *   • Proliferative / secretory endometrium: look for exogenous estrogen, obesity or an
 *     estrogen-producing tumour (clinician reads the pathology; not automated here).
 * Bone density (WHO): T-score ≤ −2.5 osteoporosis; −1.0 to −2.5 osteopenia.
 */
import type { AlertCode, ClinicalAlert } from './obstetricRisk';

export const PMB_ALERT_CODES = [
  'pmb_persistent_bleeding', 'pmb_lesion_biopsy', 'pmb_tamoxifen', 'pmb_risk_factors', 'osteoporosis', 'osteopenia', 'pmb_followup_due',
] as const;
const a = (code: (typeof PMB_ALERT_CODES)[number] | AlertCode, severity: ClinicalAlert['severity'], values?: ClinicalAlert['values']): ClinicalAlert =>
  ({ code: code as AlertCode, severity, ...(values ? { values } : {}) });

export interface PmbCardLike {
  bp_systolic: number | null; bp_diastolic: number | null; risk_factors: string[]; bleeding_history: string | null;
  lower_tract: string | null; tvs_endometrium_mm: number | null; dexa_t_score: number | null;
}
export interface PmbFollowupLike {
  visit_date: string; bleeding_status: string | null; endometrium_mm: number | null; next_visit: string | null;
  bp_systolic: number | null; bp_diastolic: number | null;
}

const bleeding = (s: string | null | undefined) => !!s && s !== 'none';

export function pmbAlerts(card: PmbCardLike | null, followups: PmbFollowupLike[], today: string): ClinicalAlert[] {
  if (!card) return [];
  const out: ClinicalAlert[] = [];
  const fu = [...followups].sort((x, y) => x.visit_date.localeCompare(y.visit_date));
  const last = fu.at(-1);
  // latest endometrial thickness: last follow-up that measured it, else the card
  const et = [...fu].reverse().find((f) => f.endometrium_mm != null)?.endometrium_mm ?? card.tvs_endometrium_mm;
  const bleedNow = last ? bleeding(last.bleeding_status) : !!card.bleeding_history?.trim();
  const bleedingVisits = fu.filter((f) => bleeding(f.bleeding_status)).length + (card.bleeding_history?.trim() ? 1 : 0);

  if (bleedNow || bleedingVisits > 0) {
    if (et != null && et > 4) out.push(a('pmb_thick_endometrium', 'critical', { et }));
    else if (bleedingVisits >= 2 && bleedNow) out.push(a('pmb_persistent_bleeding', 'warning'));
    else if (et != null) out.push(a('pmb_thin_endometrium', 'info', { et }));
    else out.push(a('pmb_needs_assessment', 'warning'));
    if (card.risk_factors.includes('tamoxifen_estrogen')) out.push(a('pmb_tamoxifen', 'warning'));
  }
  if (card.lower_tract === 'lesion') out.push(a('pmb_lesion_biopsy', 'warning'));
  const rf = card.risk_factors.filter((r) => r !== 'tamoxifen_estrogen' || !bleedNow).length;
  if (rf >= 2) out.push(a('pmb_risk_factors', 'info', { n: card.risk_factors.length }));
  if (card.dexa_t_score != null) {
    if (card.dexa_t_score <= -2.5) out.push(a('osteoporosis', 'warning', { t: card.dexa_t_score }));
    else if (card.dexa_t_score < -1) out.push(a('osteopenia', 'info', { t: card.dexa_t_score }));
  }
  const bp = last?.bp_systolic != null ? last : card;
  if (bp.bp_systolic != null && bp.bp_diastolic != null && (bp.bp_systolic >= 140 || bp.bp_diastolic >= 90)) {
    out.push(a('gyn_hypertension', 'warning', { bp: `${bp.bp_systolic}/${bp.bp_diastolic}` }));
  }
  if (last?.next_visit && last.next_visit < today) out.push(a('pmb_followup_due', 'info', { date: last.next_visit }));
  return out;
}

export const bmiOf = (kg: number | null | undefined, cm: number | null | undefined) =>
  kg && cm ? Math.round((kg / (cm / 100) ** 2) * 10) / 10 : null;
