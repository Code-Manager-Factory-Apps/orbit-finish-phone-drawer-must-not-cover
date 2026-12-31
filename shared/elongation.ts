import type { Map } from './model';

export const ELONGATION_INDEX_KEY = 'elongationIndex';
export const ELONGATION_COUNT_KEY = 'elongationCount';
export const MAX_ELONGATION_LEVEL = 3;

const TATWEEL = '\u0640';

const DUAL_JOINING_AR = new Set(
  'بتثجحخسشصضطظعغفقكلمنهيئپچگکیکڤڨڠڭ'.split(''),
);

const RIGHT_JOINING_AR = new Set(
  'اأإآٱدذرزوؤةىژڑڈٹ'.split(''),
);

const ALEF_FORMS = new Set('اأإآٱ'.split(''));
const ARABIC_MARK_RE = /^[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]$/;

function isJoiningAfter(ch: string): boolean {
  return DUAL_JOINING_AR.has(ch) || RIGHT_JOINING_AR.has(ch);
}

function charStep(text: string, index: number): number {
  const cp = text.codePointAt(index);
  return cp !== undefined && cp > 0xffff ? 2 : 1;
}

/** Returns valid UTF-16 insertion indices after a dual-joining Arabic letter and its marks. */
export function findArabicJoinIndices(text: string): number[] {
  const direct: number[] = [];
  const withTatweel: number[] = [];
  let i = 0;

  while (i < text.length) {
    const step = charStep(text, i);
    const ch = text.slice(i, i + step);

    if (!DUAL_JOINING_AR.has(ch)) {
      i += step;
      continue;
    }

    let j = i + step;
    while (j < text.length) {
      const mStep = charStep(text, j);
      const mCh = text.slice(j, j + mStep);
      if (!ARABIC_MARK_RE.test(mCh)) break;
      j += mStep;
    }

    if (j < text.length) {
      const nStep = charStep(text, j);
      const nextCh = text.slice(j, j + nStep);
      const isLamAlef = ch === 'ل' && ALEF_FORMS.has(nextCh);
      if (!isLamAlef && isJoiningAfter(nextCh)) {
        direct.push(j);
      } else if (nextCh === TATWEEL) {
        withTatweel.push(j);
      }
    }

    i += step;
  }

  return direct.length > 0 ? direct : withTatweel;
}

function readValidProvenance(
  text: string,
  p: Map,
): { index: number; count: number } | null {
  const index = p[ELONGATION_INDEX_KEY];
  const count = p[ELONGATION_COUNT_KEY];
  if (
    typeof index !== 'number' ||
    typeof count !== 'number' ||
    !Number.isInteger(index) ||
    !Number.isInteger(count) ||
    index < 0 ||
    count <= 0 ||
    index + count > text.length
  ) {
    return null;
  }
  if (text.slice(index, index + count) !== TATWEEL.repeat(count)) {
    return null;
  }
  return { index, count };
}

export function clearElongationProvenance(p: Map): Map {
  if (!(ELONGATION_INDEX_KEY in p) && !(ELONGATION_COUNT_KEY in p)) {
    return p;
  }
  const next = { ...p };
  delete next[ELONGATION_INDEX_KEY];
  delete next[ELONGATION_COUNT_KEY];
  return next;
}

export function hasGeneratedElongation(text: string, p: Map): boolean {
  return readValidProvenance(text, p) !== null;
}

export function getElongationLevel(text: string, p: Map): number {
  const prov = readValidProvenance(text, p);
  if (!prov) return 0;
  return Math.max(0, Math.min(MAX_ELONGATION_LEVEL, prov.count));
}

export function resetArabicElongation(
  text: string,
  p: Map,
): { text: string; p: Map } {
  const prov = readValidProvenance(text, p);
  const nextText = prov
    ? text.slice(0, prov.index) + text.slice(prov.index + prov.count)
    : text;
  return {
    text: nextText,
    p: clearElongationProvenance(p),
  };
}

export function setArabicElongation(
  text: string,
  p: Map,
  level: number,
): { text: string; p: Map } {
  const clamped = Math.max(0, Math.min(MAX_ELONGATION_LEVEL, Math.round(level)));
  const base = resetArabicElongation(text, p);
  if (clamped <= 0) {
    return base;
  }

  const joinIndices = findArabicJoinIndices(base.text);
  if (joinIndices.length === 0) {
    return base;
  }

  const insertAt = joinIndices[Math.floor(joinIndices.length / 2)];
  const nextText =
    base.text.slice(0, insertAt) +
    TATWEEL.repeat(clamped) +
    base.text.slice(insertAt);

  return {
    text: nextText,
    p: {
      ...base.p,
      [ELONGATION_INDEX_KEY]: insertAt,
      [ELONGATION_COUNT_KEY]: clamped,
    },
  };
}
