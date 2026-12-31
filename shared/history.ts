import { useCallback, useEffect, useMemo, useState } from 'react';
import { seed, type Doc, type Mode, type Pair } from './model';

const DRAFT_PREFIX = 'orbit:draft:';
const HISTORY_LIMIT = 120;
interface HistoryState { pair: Pair; past: Pair[]; future: Pair[] }
const clone = <T,>(value: T): T => structuredClone(value);
const validPair = (x: unknown): x is Pair => {
  if (!x || typeof x !== 'object') return false;
  const p = x as Partial<Pair>;
  return !!p.a && !!p.b && typeof p.critique === 'string';
};

function readDraft(mode: Mode): Pair {
  try {
    const raw = localStorage.getItem(`${DRAFT_PREFIX}${mode}`);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (validPair(parsed) && parsed.a.mode === mode && parsed.b.mode === mode) return parsed;
    }
  } catch { /* a damaged or unavailable draft starts from a clean seed */ }
  return seed(mode);
}

export function useProject(mode: Mode) {
  const [history, setHistory] = useState<HistoryState>(() => ({ pair: readDraft(mode), past: [], future: [] }));

  useEffect(() => {
    setHistory(current => current.pair.b.mode === mode ? current : { pair: readDraft(mode), past: [], future: [] });
  }, [mode]);

  useEffect(() => {
    if (history.pair.a.mode !== mode || history.pair.b.mode !== mode) return;
    try { localStorage.setItem(`${DRAFT_PREFIX}${mode}`, JSON.stringify(history.pair)); }
    catch { /* private browsing and quota limits must not break editing */ }
  }, [history.pair, mode]);

  const commit = useCallback((make: (current: Pair) => Pair) => {
    setHistory(current => {
      const next = clone(make(current.pair));
      if (JSON.stringify(next) === JSON.stringify(current.pair)) return current;
      return { pair: next, past: [...current.past, clone(current.pair)].slice(-HISTORY_LIMIT), future: [] };
    });
  }, []);

  const edit = useCallback((patch: Partial<Doc>) => commit(current => ({ ...current, b: { ...current.b, ...patch } })), [commit]);
  const load = useCallback((pair: Pair) => {
    if (!validPair(pair)) throw new TypeError('Project must contain A and B documents and a critique.');
    setHistory({ pair: clone(pair), past: [], future: [] });
  }, []);
  const act = useCallback((op: 'pin' | 'swap' | 'undo' | 'redo' | 'reset' | 'fail') => {
    if (op === 'undo') {
      setHistory(current => current.past.length ? {
        pair: { ...current.past[current.past.length - 1], failure: current.pair.failure }, past: current.past.slice(0, -1), future: [{ ...clone(current.pair), failure: current.pair.failure }, ...current.future],
      } : current);
    } else if (op === 'redo') {
      setHistory(current => current.future.length ? {
        pair: { ...current.future[0], failure: current.pair.failure }, past: [...current.past, { ...clone(current.pair), failure: current.pair.failure }].slice(-HISTORY_LIMIT), future: current.future.slice(1),
      } : current);
    } else if (op === 'pin') commit(current => ({ ...current, a: clone(current.b), failure: undefined }));
    else if (op === 'swap') commit(current => ({ ...current, a: current.b, b: current.a, failure: undefined }));
    else if (op === 'fail') setHistory(current => current.pair.failure ? current : { ...current, pair: { ...current.pair, failure: clone(current.pair.b) } });
    else commit(() => seed(mode));
  }, [commit, mode]);
  const critique = useCallback((value: string) => commit(current => ({ ...current, critique: value })), [commit]);

  return useMemo(() => ({ pair: history.pair, edit, load, act, critique, canUndo: history.past.length > 0, canRedo: history.future.length > 0 }), [history, edit, load, act, critique]);
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const show = (value: unknown) => typeof value === 'string' ? value || '(empty)' : JSON.stringify(value);
const title = (key: string) => key.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());

/** Describe the first marked failure against the restored B, or pinned A if B is unchanged. */
export function failureChanges(pair: Pair): string[] {
  const failure = pair.failure;
  if (!failure) return [];
  const baseline = same(failure, pair.b) ? pair.a : pair.b;
  const changes: string[] = [];
  const add = (label: string, before: unknown, after: unknown) => {
    if (!same(before, after)) changes.push(`${label}: ${show(before)} → ${show(after)}`);
  };
  add('Treatment', baseline.fx, failure.fx);
  for (const key of [...new Set([...Object.keys(baseline.p), ...Object.keys(failure.p)])].sort())
    add(`Treatment ${title(key)}`, baseline.p[key], failure.p[key]);
  for (const script of ['en', 'ar'] as const) {
    for (const key of ['text', 'font', 'size', 'weight', 'width', 'leading', 'baseline', 'tracking'] as const)
      add(`${script.toUpperCase()} ${title(key)}`, baseline[script][key], failure[script][key]);
    for (const field of ['pairs', 'axes', 'features'] as const) {
      const before = baseline[script][field], after = failure[script][field];
      for (const key of [...new Set([...Object.keys(before), ...Object.keys(after)])].sort())
        add(`${script.toUpperCase()} ${title(field)} ${key}`, before[key], after[key]);
    }
  }
  return changes;
}
