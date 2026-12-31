import { describe, expect, it } from 'vitest';
import { defaults, seed } from './model';
import {
  ELONGATION_COUNT_KEY,
  ELONGATION_INDEX_KEY,
  clearElongationProvenance,
  findArabicJoinIndices,
  getElongationLevel,
  hasGeneratedElongation,
  resetArabicElongation,
  setArabicElongation,
} from './elongation';

describe('reversible Arabic elongation', () => {
  it('cycles 0 -> 1 -> 2 -> 3 -> 2 -> 1 -> 0 while preserving authored text byte-exact', () => {
    const authored = 'مَوْجَة';
    let text = authored;
    let p = { ...defaults };

    expect(getElongationLevel(text, p)).toBe(0);
    expect(hasGeneratedElongation(text, p)).toBe(false);

    for (const level of [1, 2, 3, 2, 1]) {
      const next = setArabicElongation(text, p, level);
      text = next.text;
      p = next.p;
      expect(getElongationLevel(text, p)).toBe(level);
      expect(hasGeneratedElongation(text, p)).toBe(true);
      expect((text.match(/\u0640/g) || []).length).toBe(level);
    }

    const backToZero = setArabicElongation(text, p, 0);
    expect(backToZero.text).toBe(authored);
    expect(backToZero.p[ELONGATION_INDEX_KEY]).toBeUndefined();
    expect(backToZero.p[ELONGATION_COUNT_KEY]).toBeUndefined();
    expect(getElongationLevel(backToZero.text, backToZero.p)).toBe(0);
  });

  it('preserves multiple pre-existing U+0640 tatweels across 0 -> 3 -> 0 and reset', () => {
    const authored = 'مــَوْجَـة';
    const step3 = setArabicElongation(authored, { ...defaults }, 3);
    expect(getElongationLevel(step3.text, step3.p)).toBe(3);
    expect((step3.text.match(/\u0640/g) || []).length).toBe(6);

    const reset = resetArabicElongation(step3.text, step3.p);
    expect(reset.text).toBe(authored);
    expect(reset.p[ELONGATION_INDEX_KEY]).toBeUndefined();
    expect(reset.p[ELONGATION_COUNT_KEY]).toBeUndefined();
  });

  it('respects vocalisation marks and keeps diacritics attached to their base letter', () => {
    const authored = 'مِلْح';
    const indices = findArabicJoinIndices(authored);
    expect(indices).toEqual([2, 4]);

    const res = setArabicElongation(authored, { ...defaults }, 2);
    expect(res.text).toBe('مِلْــح');
    expect(resetArabicElongation(res.text, res.p).text).toBe(authored);
  });

  it('skips invalid joins such as non-joining hamza, right-joining letters, and Lam-Alef', () => {
    expect(findArabicJoinIndices('دَار')).toEqual([]);
    expect(findArabicJoinIndices('لَا')).toEqual([]);
    expect(findArabicJoinIndices('شَيْء')).toEqual([2]);

    const noJoin = setArabicElongation('دَار', { ...defaults }, 2);
    expect(noJoin.text).toBe('دَار');
    expect(noJoin.p[ELONGATION_INDEX_KEY]).toBeUndefined();
    expect(noJoin.p[ELONGATION_COUNT_KEY]).toBeUndefined();
  });

  it('treats legacy projects with U+0640 and absent provenance as authored', () => {
    const legacy = seed('ar');
    legacy.b.ar.text = 'مـَوْجــَة';
    expect(getElongationLevel(legacy.b.ar.text, legacy.b.p)).toBe(0);
    expect(hasGeneratedElongation(legacy.b.ar.text, legacy.b.p)).toBe(false);

    const reset = resetArabicElongation(legacy.b.ar.text, legacy.b.p);
    expect(reset.text).toBe('مـَوْجــَة');
  });

  it('clears stale provenance on manual replacement and validates provenance on reset', () => {
    const elongated = setArabicElongation('مَوْجَة', { ...defaults }, 2);
    const manuallyReplacedText = 'قَمَر';
    const clearedP = clearElongationProvenance(elongated.p);
    expect(clearedP[ELONGATION_INDEX_KEY]).toBeUndefined();
    expect(clearedP[ELONGATION_COUNT_KEY]).toBeUndefined();

    // Even if stale provenance remained, reset validates before removing characters.
    const validatedReset = resetArabicElongation(manuallyReplacedText, elongated.p);
    expect(validatedReset.text).toBe('قَمَر');
    expect(validatedReset.p[ELONGATION_INDEX_KEY]).toBeUndefined();
    expect(validatedReset.p[ELONGATION_COUNT_KEY]).toBeUndefined();
  });

  it('supports atomic undo snapshots and JSON serialization resume', () => {
    const initial = seed('ar');
    const snapshot0 = structuredClone(initial.b);
    const applied = setArabicElongation(snapshot0.ar.text, snapshot0.p, 2);
    const snapshot1 = {
      ...snapshot0,
      ar: { ...snapshot0.ar, text: applied.text },
      p: applied.p,
    };

    const resumed = JSON.parse(JSON.stringify(snapshot1)) as typeof snapshot1;
    expect(getElongationLevel(resumed.ar.text, resumed.p)).toBe(2);

    const restored = resetArabicElongation(resumed.ar.text, resumed.p);
    expect(restored.text).toBe(snapshot0.ar.text);
    expect(restored.p).toEqual(snapshot0.p);

    // Simulating undo back to snapshot0 restores both text and absent provenance.
    expect(getElongationLevel(snapshot0.ar.text, snapshot0.p)).toBe(0);
  });
});
