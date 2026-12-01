/**
 * Lab report text → structured results.
 *
 * Works line by line on OCR text: finds a known test name, then the first number
 * after it (the value), an optional unit, and a reference range "low – high".
 * The clinician always reviews the pre-filled values before saving.
 */
import { LAB_CATALOG, labDef } from './labs';

export interface ParsedLab { code: string; value: number; unit: string | null; low: number | null; high: number | null; line: string }

/** Order matters: more specific names first (17-OH progesterone before progesterone, HbA1c before Hb). */
const NAMES: Array<[string, RegExp]> = [
  ['oh17_progesterone', /17\s*[-‐–]?\s*(?:OH|hydroxy)\s*-?\s*progesterone|17\s*-?\s*OHP\b/i],
  ['hba1c', /\bHb\s*A\s*[1lI]\s*c\b|\bA[1lI]c\b|glyc(?:at|osyl)ated\s+h(?:a)?emoglobin/i],
  ['fasting_glucose', /fasting\s+(?:blood\s+|plasma\s+)?(?:glucose|sugar)|\bF\.?B\.?[SG]\b|glucose\s*\(?fasting/i],
  ['free_t4', /free\s*T\s*4|\bF\s*T\s*4\b|free\s+thyroxine/i],
  ['tsh', /\bTSH\b|thyroid\s+stimulating/i],
  ['amh', /\bAMH\b|anti[\s-]*m[uü]e?llerian/i],
  ['fsh', /\bFSH\b|follicle\s+stimulating/i],
  ['lh', /\bLH\b(?!\s*[:/]\s*FSH)|luteini[sz]ing\s+hormone/i],
  ['estradiol', /o?estradiol|\bE\s*2\b/i],
  ['progesterone', /progesterone|\bP\s*4\b/i],
  ['prolactin', /prolactin|\bPRL\b/i],
  ['beta_hcg', /(?:beta|β|b)[\s-]*h?CG|\bhCG\b|human\s+chorionic/i],
  ['shbg', /\bSHBG\b|sex\s+hormone\s+binding/i],
  ['dheas', /\bDHEA[\s-]*S(?:O4)?\b|dehydroepiandrosterone\s+sulph?fate/i],
  ['testosterone', /testosterone/i],
  ['vitamin_d', /vit(?:amin)?\.?\s*D|25\s*[-(]?\s*OH|25[\s-]*hydroxy/i],
  ['ca125', /\bCA\s*[-‐ ]?\s*125\b/i],
  ['he4', /\bHE\s*4\b/i],
  ['ferritin', /ferritin/i],
  ['hemoglobin', /h(?:a)?emoglobin(?!\s*A[1lI]c)|\bHGB\b|\bHb\b(?!\s*A\s*[1lI])/i],
];

const NUM = String.raw`(\d{1,6}(?:[.,]\d{1,4})?)`;
const UNIT = /^\s*(mIU\/mL|mIU\/L|µIU\/mL|uIU\/mL|IU\/L|IU\/mL|mU\/L|U\/mL|ng\/mL|ng\/dL|pg\/mL|pmol\/L|nmol\/L|µmol\/L|umol\/L|mmol\/L|mmol\/mol|mg\/dL|g\/dL|g\/L|µg\/L|ug\/L|%)/i;
const toNum = (s: string) => Number(s.replace(',', '.'));

/** Common OCR slips: "7:2" → "7.2", "mlU/mL" → "mIU/mL", "ulU" → "uIU". */
export function normaliseOcrLine(line: string): string {
  return line
    .replace(/(\d):(\d)/g, '$1.$2')
    .replace(/\b([mµu])[lI1i]U\//g, '$1IU/')
    .replace(/[|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** A range far from the usual one (e.g. "40-56" for 4.0–5.6 after lost decimals) is dropped. */
function plausibleRange(code: string, low: number, high: number): boolean {
  if (!(low < high)) return false;
  const d = labDef(code);
  if (!d || d.low == null || d.high == null) return true;
  return high / d.high < 5 && d.high / high < 5;
}

export function parseLabText(text: string): ParsedLab[] {
  const out = new Map<string, ParsedLab>();
  for (const raw of text.split(/\r?\n/)) {
    const line = normaliseOcrLine(raw);
    if (line.length < 3) continue;
    for (const [code, re] of NAMES) {
      const m = re.exec(line);
      if (!m) continue;
      // drop bracketed abbreviations after the name, e.g. "Estradiol (E2)", "Vitamin D (25-OH)"
      const rest = line.slice(m.index + m[0].length).replace(/\([^)]*\)/g, ' ');
      // value: first number after the name that is not part of a range
      const vm = new RegExp(`(?:^|[^\\d.,-])${NUM}(?!\\s*[-–]\\s*\\d)`).exec(rest);
      if (!vm) break;
      const value = toNum(vm[1]);
      // skip an abnormal-result flag between value and unit ("14.8 H mIU/mL")
      const after = rest.slice(vm.index + vm[0].length).replace(/^\s*(?:[HL]|\*+|↑|↓)(?=\s)/, '');
      const um = UNIT.exec(after);
      const rm = new RegExp(`${NUM}\\s*[-–]\\s*${NUM}`).exec(rest.slice(vm.index + vm[0].length));
      const range = rm && plausibleRange(code, toNum(rm[1]), toNum(rm[2])) ? [toNum(rm[1]), toNum(rm[2])] : null;
      if (!out.has(code) && Number.isFinite(value)) {
        out.set(code, { code, value, unit: um ? um[1] : null, low: range?.[0] ?? null, high: range?.[1] ?? null, line });
      }
      break; // one test per line
    }
  }
  return [...out.values()];
}

/** First date on the report (dd/mm/yyyy, dd-mm-yyyy or yyyy-mm-dd) as ISO, if plausible. */
export function parseReportDate(text: string, today: string): string | null {
  const iso = /(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(text);
  const dmy = /\b(\d{1,2})[-/.](\d{1,2})[-/.](20\d{2})\b/.exec(text);
  let y: number, mo: number, d: number;
  if (iso) [y, mo, d] = [Number(iso[1]), Number(iso[2]), Number(iso[3])];
  else if (dmy) [d, mo, y] = [Number(dmy[1]), Number(dmy[2]), Number(dmy[3])];
  else return null;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const s = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  return s <= today ? s : null;
}

export const KNOWN_LAB_CODES = LAB_CATALOG.map((l) => l.code);
