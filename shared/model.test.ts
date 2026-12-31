// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { defaults, seed, type Mode, type Pair } from './model';
import { failureChanges, useProject } from './history';
import { download, names, read, remove, reopen, save } from './archive';

let host: HTMLDivElement;
let root: Root;
let current: ReturnType<typeof useProject>;
function Harness({ mode }: { mode: Mode }) {
  current = useProject(mode);
  return null;
}
function mount(mode: Mode) {
  host = document.createElement('div'); document.body.append(host); root = createRoot(host);
  act(() => root.render(React.createElement(Harness, { mode })));
}
afterEach(() => { if (root) act(() => root.unmount()); host?.remove(); });
beforeEach(() => {
  (globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  const entries = new Map<string, string>();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: (key: string, value: string) => { entries.set(key, String(value)); },
    removeItem: (key: string) => { entries.delete(key); },
    clear: () => { entries.clear(); },
  } });
  indexedDB.deleteDatabase('keyval-store');
});

describe('ORBIT project model', () => {
  it('keeps an explicit load across a mode change and saves the loaded draft', () => {
    mount('en');
    const imported = seed('ar');
    imported.b.ar.text = 'بوابة';
    act(() => {
      root.render(React.createElement(Harness, { mode: 'ar' }));
      current.load(imported);
    });
    expect(current.pair).toEqual(imported);
    expect(JSON.parse(localStorage.getItem('orbit:draft:ar')!)).toEqual(imported);
  });

  it('creates exact 55 and 75 unit circular seal seeds', () => {
    const pair = seed('mix');
    expect(pair.a.p.radius).toBe(55);
    expect(pair.b.p.radius).toBe(75);
    expect(seed('en').a.p.radius).toBe(55);
    expect(seed('ar').b.p.radius).toBe(75);
    expect(pair.a.en.text).toBe('WAVE');
    expect(pair.a.ar.text).toBe('مَوْجَة');
  });

  it('keeps script modes isolated and blank canvases script clean', () => {
    expect(seed('en', true).b.ar.text).toBe('');
    expect(seed('ar', true).b.en.text).toBe('');
    expect(seed('mix', true).b.en.text).toBe('');
    mount('en');
    act(() => current.edit({ en: { ...current.pair.b.en, text: 'TIDE' } }));
    act(() => root.render(React.createElement(Harness, { mode: 'ar' })));
    expect(current.pair.b.ar.text).toBe('مَوْجَة');
    act(() => current.edit({ ar: { ...current.pair.b.ar, text: 'نَجْم' } }));
    act(() => root.render(React.createElement(Harness, { mode: 'en' })));
    expect(current.pair.b.en.text).toBe('TIDE');
    act(() => root.render(React.createElement(Harness, { mode: 'ar' })));
    expect(current.pair.b.ar.text).toBe('نَجْم');
  });

  it('keeps the first failure annotation outside undo and redo history', () => {
    mount('en');
    const original = current.pair.b;
    act(() => current.edit({ p: { ...current.pair.b.p, amplitude: 75.25 } }));
    act(() => current.act('fail'));
    expect(current.pair.failure?.p.amplitude).toBe(75.25);
    act(() => current.act('undo'));
    expect(current.pair.b.p.amplitude).toBe(defaults.amplitude);
    expect(current.pair.failure?.p.amplitude).toBe(75.25);
    expect(failureChanges(current.pair)).toContain(`Treatment Amplitude: ${defaults.amplitude} → 75.25`);
    act(() => current.act('redo'));
    expect(current.pair.b.p.amplitude).toBe(75.25);
    expect(current.pair.failure?.p.amplitude).toBe(75.25);
    expect(original.p.amplitude).toBe(defaults.amplitude);
  });

  it('compares against pinned A when the restored B is the marked failure itself', () => {
    mount('en');
    act(() => current.edit({ en: { ...current.pair.b.en, text: 'WAVE' }, p: { ...current.pair.b.p, amplitude: 31 } }));
    act(() => current.act('fail'));
    const sameB = { ...current.pair, failure: structuredClone(current.pair.b) };
    expect(failureChanges(sameB)).toContain(`Treatment Amplitude: ${sameB.a.p.amplitude} → 31`);
    expect(failureChanges({ ...current.pair, failure: undefined })).toEqual([]);
  });

  it('accepts an older draft without a failure annotation', () => {
    const old = seed('en');
    localStorage.setItem('orbit:draft:en', JSON.stringify(old));
    mount('en');
    expect(current.pair).toEqual(old);
    act(() => current.act('fail'));
    expect(current.pair.failure).toEqual(current.pair.b);
  });

  it('pins, swaps and resets whole documents without mutating earlier snapshots', () => {
    mount('en');
    act(() => current.edit({ en: { ...current.pair.b.en, text: 'BEND' } }));
    act(() => current.act('pin'));
    expect(current.pair.a.en.text).toBe('BEND');
    act(() => current.edit({ en: { ...current.pair.b.en, text: 'WARP' } }));
    act(() => current.act('swap'));
    expect(current.pair.a.en.text).toBe('WARP');
    expect(current.pair.b.en.text).toBe('BEND');
    act(() => current.act('reset'));
    expect(current.pair).toEqual(seed('en'));
  });
});

describe('project archive', () => {
  it('round trips editable JSON and does not embed private font bytes or references', async () => {
    const pair = seed('mix'); pair.b.en.font = 'data:font/woff2;base64,c2VjcmV0';
    const click = HTMLAnchorElement.prototype.click;
    let exported: Blob | undefined;
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: (blob: Blob) => { exported = blob; return 'blob:orbit-test'; } });
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: () => {} });
    let href = '';
    HTMLAnchorElement.prototype.click = function () { href = this.href; };
    try {
      await download('json', pair);
      expect(href).toBe('blob:orbit-test');
      const file = new File([exported!], 'project.json', { type: 'application/json' });
      Object.defineProperty(file, 'text', { value: () => new Promise<string>((resolve, reject) => {
        const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(reader.error); reader.readAsText(exported!);
      }) });
      const imported = await read(file);
      expect(imported.b.en.font).toBe('Local font — reselect after import');
      expect(JSON.stringify(imported)).not.toContain('c2VjcmV0');
      expect(imported.b.ar.text).toBe(pair.b.ar.text);
    } finally {
      await new Promise(resolve => setTimeout(resolve, 5));
      HTMLAnchorElement.prototype.click = click;
      delete (URL as unknown as { createObjectURL?: unknown }).createObjectURL;
      delete (URL as unknown as { revokeObjectURL?: unknown }).revokeObjectURL;
    }
  });

  it('reads version 1 JSON while preserving authored text, critique and failure', async () => {
    const pair = seed('mix');
    pair.b.en.text = 'ORBITAL'; pair.b.ar.text = 'بَوَّابَة'; pair.critique = 'The second line reads more clearly.';
    pair.failure = structuredClone(pair.b); pair.failure.p.amplitude = 42;
    const file = new File([JSON.stringify({ format: 'orbit-project', version: 1, pair })], 'legacy.json');
    Object.defineProperty(file, 'text', { value: async () => JSON.stringify({ format: 'orbit-project', version: 1, pair }) });
    expect(await read(file)).toEqual(pair);
  });

  it('requires both ready proof SVGs for PNG output instead of drawing fallback text', async () => {
    await expect(download('png', seed('en'))).rejects.toThrow('ready SVG proofs for both A and B');
  });

  it('exports square and 4:3 SVGs contained in their paper slots with artwork paint preserved', async () => {
    const pair = seed('en'); pair.a.paper = '#fffefa'; pair.b.paper = '#f2f4ff';
    const parseSvg = (content: string) => new DOMParser().parseFromString(content, 'image/svg+xml').documentElement as unknown as SVGSVGElement;
    const a = parseSvg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" data-ready="true"><defs><linearGradient id="g"><stop stop-color="#101331"/></linearGradient></defs><circle r="80" fill="url(#g)"/><path data-guide="bounds" d="M0 0"/><text class="proof-selectable" opacity="0">ghost</text></svg>');
    const b = parseSvg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" data-ready="true"><rect width="480" height="360" fill="#283dd5"/><g data-hidden="true"><text>hidden</text></g></svg>');
    const originalImage = globalThis.Image;
    const originalContext = HTMLCanvasElement.prototype.getContext;
    const originalToBlob = HTMLCanvasElement.prototype.toBlob;
    const originalCreate = URL.createObjectURL, originalRevoke = URL.revokeObjectURL;
    const originalClick = HTMLAnchorElement.prototype.click;
    const draws: number[][] = [], fills: string[] = [], serializations: string[] = [];
    class ImmediateImage {
      onload: (() => void) | null = null; onerror: (() => void) | null = null;
      set src(value: string) { serializations.push(decodeURIComponent(value.split(',')[1])); this.onload?.(); }
    }
    Object.defineProperty(globalThis, 'Image', { configurable: true, value: ImmediateImage });
    HTMLCanvasElement.prototype.getContext = (() => ({
      set fillStyle(value: string) { fills.push(value); }, fillRect() {}, drawImage: (...args: unknown[]) => draws.push(args.slice(1) as number[]),
    }) as unknown as CanvasRenderingContext2D) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.toBlob = ((callback: BlobCallback) => callback(new Blob(['png'], { type: 'image/png' }))) as typeof HTMLCanvasElement.prototype.toBlob;
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: () => 'blob:png-test' });
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: () => {} });
    HTMLAnchorElement.prototype.click = function () {};
    try {
      await download('png', pair, [a, b]);
      await new Promise(resolve => setTimeout(resolve, 5));
      expect(draws).toEqual([[0, 120, 480, 480], [480, 180, 480, 360]]);
      expect(fills).toEqual(['#fffefa', '#f2f4ff']);
      expect(serializations[0]).toContain('<defs');
      expect(serializations[0]).not.toContain('data-guide');
      expect(serializations[0]).not.toContain('ghost');
      expect(serializations[1]).not.toContain('hidden');
    } finally {
      Object.defineProperty(globalThis, 'Image', { configurable: true, value: originalImage });
      HTMLCanvasElement.prototype.getContext = originalContext;
      HTMLCanvasElement.prototype.toBlob = originalToBlob;
      if (originalCreate) Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: originalCreate }); else delete (URL as unknown as { createObjectURL?: unknown }).createObjectURL;
      if (originalRevoke) Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: originalRevoke }); else delete (URL as unknown as { revokeObjectURL?: unknown }).revokeObjectURL;
      HTMLAnchorElement.prototype.click = originalClick;
    }
  });

  it('saves, lists, reopens and removes named IndexedDB projects', async () => {
    const pair = seed('ar'); pair.critique = 'Clear at a glance.';
    await save('Arabic seal', pair);
    expect(await names()).toContain('Arabic seal');
    expect(await reopen('Arabic seal')).toEqual(pair);
    await remove('Arabic seal');
    expect(await names()).not.toContain('Arabic seal');
    await expect(reopen('Arabic seal')).rejects.toThrow('not found');
  });

  it('rejects malformed imports and reports corrupt archive entries', async () => {
    const asFile = (raw: string) => {
      const f = new File([raw], 'bad.json');
      Object.defineProperty(f, 'text', { value: async () => raw });
      return f;
    };
    await expect(read(asFile('{broken'))).rejects.toThrow('not valid');
    await expect(read(asFile('{"pair":{"a":{},"b":{},"critique":""}}'))).rejects.toThrow('valid ORBIT');
    await expect(read(asFile('{"pair":{"a":{"mode":"mix"},"b":{"mode":"mix"},"critique":""}}'))).rejects.toThrow('valid ORBIT');

    const mismatchedModes = seed('mix');
    mismatchedModes.b.mode = 'en';
    await expect(read(asFile(JSON.stringify({ pair: mismatchedModes })))).rejects.toThrow('valid ORBIT');

    const missingRadius = seed('mix');
    delete (missingRadius.b.p as Record<string, unknown>).radius;
    await expect(read(asFile(JSON.stringify({ pair: missingRadius })))).rejects.toThrow('valid ORBIT');

    const outOfBounds = seed('mix');
    outOfBounds.b.p.radius = 9999;
    await expect(read(asFile(JSON.stringify({ pair: outOfBounds })))).rejects.toThrow('valid ORBIT');

    const badRun = seed('en');
    badRun.b.en.size = -10;
    await expect(read(asFile(JSON.stringify({ pair: badRun })))).rejects.toThrow('valid ORBIT');

    const badFailure = seed('en');
    badFailure.failure = { ...seed('ar').b };
    await expect(read(asFile(JSON.stringify({ pair: badFailure })))).rejects.toThrow('valid ORBIT');

    await save('damaged', seed('en'));
    const { set } = await import('idb-keyval');
    await set('orbit:archive:project:damaged', { broken: true });
    await expect(reopen('damaged')).rejects.toThrow('damaged');
  });

  it('falls back to a clean seed for damaged drafts and keeps current pair when load rejects invalid data', () => {
    localStorage.setItem('orbit:draft:mix', JSON.stringify({ a: { mode: 'mix' }, b: { mode: 'mix' }, critique: '' }));
    mount('mix');
    expect(current.pair).toEqual(seed('mix'));

    act(() => current.edit({ en: { ...current.pair.b.en, text: 'KEEP' } }));
    const before = structuredClone(current.pair);
    const bad = seed('mix');
    bad.b.p.radius = 0;
    expect(() => act(() => current.load(bad))).toThrow();
    expect(() => act(() => current.load({ a: { mode: 'mix' }, b: { mode: 'mix' }, critique: '' } as unknown as Pair))).toThrow();
    expect(current.pair).toEqual(before);
  });
});
