import { describe, expect, it } from 'vitest';
import { KNOWN_LAB_CODES, parseLabText, parseReportDate } from './labOcr';

const report = `
AL-SHIFA LABORATORY            Date: 24/11/2026
Patient: XXXX                  Age: 34 Y
Test                Result     Unit      Reference Range
FSH                 7.2        mIU/mL    3.5 - 12.5
LH                  14.8 H     mIU/mL    2.4 - 12.6
LH/FSH ratio        2.06
Estradiol (E2)      185        pmol/L    46 - 607
Anti-Mullerian Hormone (AMH)   1,6   ng/mL
Prolactin           612        mIU/L     102 - 496
TSH                 5.9        uIU/mL    0.27 - 4.2
Free T4             14.1       pmol/L    12 - 22
HbA1c               6.1        %         4.0 - 5.6
Hemoglobin          10.4       g/dL      12.0 - 15.5
Vitamin D (25-OH)   38         nmol/L    50 - 125
CA-125              21         U/mL      0 - 35
17-OH Progesterone  3.1        nmol/L
`;

describe('lab report parsing', () => {
  const r = parseLabText(report);
  const by = (c: string) => r.find((x) => x.code === c);
  it('finds each test with value, unit and range', () => {
    expect(by('fsh')).toMatchObject({ value: 7.2, unit: 'mIU/mL', low: 3.5, high: 12.5 });
    expect(by('lh')).toMatchObject({ value: 14.8, unit: 'mIU/mL', low: 2.4, high: 12.6 });
    expect(by('estradiol')).toMatchObject({ value: 185, unit: 'pmol/L' });
    expect(by('amh')).toMatchObject({ value: 1.6, unit: 'ng/mL', low: null });
    expect(by('tsh')).toMatchObject({ value: 5.9, unit: 'uIU/mL', low: 0.27, high: 4.2 });
    expect(by('free_t4')?.value).toBe(14.1);
    expect(by('hba1c')).toMatchObject({ value: 6.1, unit: '%' });
    expect(by('hemoglobin')).toMatchObject({ value: 10.4, unit: 'g/dL' });
    expect(by('vitamin_d')?.value).toBe(38);
    expect(by('ca125')).toMatchObject({ value: 21, high: 35 });
  });
  it('keeps specific names apart (17-OH progesterone, HbA1c vs Hb, LH/FSH ratio)', () => {
    expect(by('oh17_progesterone')?.value).toBe(3.1);
    expect(by('progesterone')).toBeUndefined();
    expect(r.filter((x) => x.code === 'lh')).toHaveLength(1);
    expect(r.every((x) => KNOWN_LAB_CODES.includes(x.code))).toBe(true);
  });
  it('reads the report date', () => {
    expect(parseReportDate(report, '2026-12-01')).toBe('2026-11-24');
    expect(parseReportDate('Collected 2026-10-03 08:00', '2026-12-01')).toBe('2026-10-03');
    expect(parseReportDate('no date here', '2026-12-01')).toBeNull();
    expect(parseReportDate('31/12/2026', '2026-12-01')).toBeNull();
  });

  it('tolerates typical OCR slips', () => {
    const noisy = parseLabText('FSH 7:2 mlU/mL 3.5-12.5\nHbAlc 6.1 % 40-56\nTSH 5.9 ulU/mL 0.27-4.2');
    expect(noisy.find((x) => x.code === 'fsh')).toMatchObject({ value: 7.2, unit: 'mIU/mL', low: 3.5, high: 12.5 });
    expect(noisy.find((x) => x.code === 'hba1c')).toMatchObject({ value: 6.1, low: null, high: null });
    expect(noisy.find((x) => x.code === 'tsh')).toMatchObject({ value: 5.9, unit: 'uIU/mL' });
  });
});
