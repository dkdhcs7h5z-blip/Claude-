import { describe, expect, it } from 'vitest';
import { ICD10_COMMON, ICD10_PATTERN } from './icd10';

describe('ICD-10 pick-list', () => {
  it('every code is well formed and listed once, with both languages', () => {
    const codes = ICD10_COMMON.map((x) => x.code);
    expect(new Set(codes).size).toBe(codes.length);
    for (const x of ICD10_COMMON) {
      expect(x.code).toMatch(ICD10_PATTERN);
      expect(x.en.trim()).not.toBe('');
      expect(x.ar.trim()).not.toBe('');
    }
  });
  it('the pattern matches the database check', () => {
    for (const ok of ['O24.4', 'Z34', 'N95.0', 'O36.5']) expect(ok).toMatch(ICD10_PATTERN);
    for (const bad of ['o24.4', 'O2', 'PCOS', 'O24.', '024.4']) expect(bad).not.toMatch(ICD10_PATTERN);
  });
});
