import { describe, expect, it } from 'vitest';
import en from '@/i18n/en';
import ar from '@/i18n/ar';
import { PMB_ALERT_CODES, bmiOf, pmbAlerts, type PmbCardLike } from './postmenopause';

const card = (o: Partial<PmbCardLike> = {}): PmbCardLike => ({
  bp_systolic: null, bp_diastolic: null, risk_factors: [], bleeding_history: null, lower_tract: null, tvs_endometrium_mm: null, dexa_t_score: null, ...o,
});
const fu = (visit_date: string, o: Record<string, unknown> = {}) => ({ visit_date, bleeding_status: null, endometrium_mm: null, next_visit: null, bp_systolic: null, bp_diastolic: null, ...o });
const codes = (x: { code: string }[]) => x.map((y) => y.code);
const today = '2026-11-29';

describe('PMB card alerts', () => {
  it('no card, no alerts', () => expect(pmbAlerts(null, [], today)).toEqual([]));
  it('bleeding with endometrium > 4 mm → sampling', () => {
    expect(pmbAlerts(card({ bleeding_history: 'spotting', tvs_endometrium_mm: 6 }), [], today)[0]).toMatchObject({ code: 'pmb_thick_endometrium', severity: 'critical' });
  });
  it('≤ 4 mm: low risk once, further evaluation if bleeding recurs', () => {
    expect(codes(pmbAlerts(card({ bleeding_history: 'x', tvs_endometrium_mm: 3 }), [], today))).toEqual(['pmb_thin_endometrium']);
    expect(codes(pmbAlerts(card({ bleeding_history: 'x', tvs_endometrium_mm: 3 }), [fu('2026-11-20', { bleeding_status: 'spotting', endometrium_mm: 3.5 })], today)))
      .toEqual(['pmb_persistent_bleeding']);
  });
  it('latest follow-up measurement wins and stopped bleeding quietens', () => {
    expect(codes(pmbAlerts(card({ tvs_endometrium_mm: 3 }), [fu('2026-11-20', { bleeding_status: 'bleeding', endometrium_mm: 7 })], today))).toEqual(['pmb_thick_endometrium']);
  });
  it('lesion, tamoxifen, risk factors, bone density, BP, overdue visit', () => {
    const r = pmbAlerts(card({ bleeding_history: 'x', tvs_endometrium_mm: 3, lower_tract: 'lesion', risk_factors: ['tamoxifen_estrogen', 'obesity', 'diabetes'],
      dexa_t_score: -2.6, bp_systolic: 150, bp_diastolic: 95 }), [], today);
    expect(codes(r)).toEqual(['pmb_thin_endometrium', 'pmb_tamoxifen', 'pmb_lesion_biopsy', 'pmb_risk_factors', 'osteoporosis', 'gyn_hypertension']);
    expect(codes(pmbAlerts(card({ dexa_t_score: -1.8 }), [fu('2026-10-01', { next_visit: '2026-11-01' })], today))).toEqual(['osteopenia', 'pmb_followup_due']);
  });
  it('BMI', () => expect(bmiOf(88, 160)).toBe(34.4));
  it('every alert has English and Arabic text', () => {
    expect(PMB_ALERT_CODES.filter((c) => !(c in en.ob.alerts) || !(c in ar.ob.alerts))).toEqual([]);
  });
});
