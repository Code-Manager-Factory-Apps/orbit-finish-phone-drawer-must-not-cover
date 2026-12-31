export type Mode = 'en' | 'ar' | 'mix';
export type Fx = 'straight' | 'diagonal' | 'vertical' | 'arc' | 'seal' | 'wave' | 'ribbon' | 'perspective' | 'cylinder' | 'extrusion' | 'overlap' | 'motion';
export type Map = Record<string, number>;

export interface Run {
  text: string;
  font: string;
  size: number;
  weight: number;
  width: number;
  leading: number;
  baseline: number;
  tracking: number;
  pairs: Map;
  axes: Map;
  features: Map;
}

export interface Doc {
  mode: Mode;
  en: Run;
  ar: Run;
  fx: Fx;
  p: Map;
  ink: string;
  paper: string;
  align: 'start' | 'center' | 'end';
  layout: 'en' | 'ar' | 'stack' | 'side';
  inline: string;
  grid: string[];
  lesson: string;
}

export interface Pair {
  a: Doc;
  b: Doc;
  failure?: Doc;
  critique: string;
}

export interface Preset { doc: Doc; focus: string }
export interface Clock { t: number; playing: boolean; loop: boolean }
export interface Editor {
  d: Doc;
  set: (patch: Partial<Doc>) => void;
  script: 'en' | 'ar';
  setScript: (s: 'en' | 'ar') => void;
  insert: (s: string) => void;
  clock: Clock;
  tick: (patch: Partial<Clock>) => void;
}

/** Treatment parameters are numeric so controls, history and project files share one exact representation. */
export const defaults: Map = {
  angle: 0, radius: 110, start: -90, amplitude: 18, wavelength: 160, phase: 0,
  topRadius: 110, bottomRadius: 110, bend: 1, perspective: 0.18, cylinderRadius: 110,
  cylinderRotation: 0, depth: 12, depthAngle: 45, light: 315, opacity: 0.65,
  offsetX: 8, offsetY: 8, duration: 1800, hold: 500, zoom: 1, gridSnap: 10,
  handle1: 0, handle2: 0, layer: 0, startAmplitude: 0, startPhase: 0, easing: 1, lineGap: 1.4, magnification: 1, view: 1,
};

const MODES = new Set<Mode>(['en', 'ar', 'mix']);
const FX_SET = new Set<Fx>([
  'straight', 'diagonal', 'vertical', 'arc', 'seal', 'wave',
  'ribbon', 'perspective', 'cylinder', 'extrusion', 'overlap', 'motion',
]);
const ALIGNS = new Set<Doc['align']>(['start', 'center', 'end']);
const LAYOUTS = new Set<Doc['layout']>(['en', 'ar', 'stack', 'side']);

export const PARAM_BOUNDS: Record<string, readonly [number, number]> = {
  angle: [-360, 360],
  radius: [24, 300],
  start: [-360, 360],
  amplitude: [-120, 120],
  wavelength: [8, 500],
  phase: [-360, 360],
  topRadius: [24, 300],
  bottomRadius: [24, 300],
  bend: [-3, 3],
  perspective: [-0.85, 0.85],
  cylinderRadius: [30, 300],
  cylinderRotation: [-360, 360],
  depth: [0, 64],
  depthAngle: [-360, 360],
  light: [-360, 360],
  opacity: [0, 1],
  offsetX: [-120, 120],
  offsetY: [-120, 120],
  duration: [200, 10000],
  hold: [0, 5000],
  zoom: [0.25, 4],
  gridSnap: [1, 64],
  handle1: [-150, 150],
  handle2: [-150, 150],
  layer: [0, 1],
  startAmplitude: [-120, 120],
  startPhase: [-360, 360],
  easing: [0, 3],
  lineGap: [0.5, 4],
  magnification: [0.25, 4],
  view: [0, 1],
  elongationIndex: [0, 10000],
  elongationCount: [0, 3],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function inRange(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
}

function isNumericMap(value: unknown, min: number, max: number): value is Map {
  if (!isRecord(value)) return false;
  return Object.values(value).every((v) => inRange(v, min, max));
}

export function isValidRun(value: unknown): value is Run {
  if (!isRecord(value)) return false;
  return (
    typeof value.text === 'string' &&
    typeof value.font === 'string' &&
    inRange(value.size, 6, 400) &&
    inRange(value.weight, 100, 1000) &&
    inRange(value.width, 25, 250) &&
    inRange(value.leading, 0.5, 5) &&
    inRange(value.baseline, -200, 200) &&
    inRange(value.tracking, -100, 200) &&
    isNumericMap(value.pairs, -200, 200) &&
    isNumericMap(value.axes, -1000, 10000) &&
    isNumericMap(value.features, 0, 100)
  );
}

export function isValidParams(value: unknown): value is Map {
  if (!isRecord(value)) return false;
  for (const key of Object.keys(defaults)) {
    const bounds = PARAM_BOUNDS[key];
    if (!bounds || !inRange(value[key], bounds[0], bounds[1])) return false;
  }
  for (const [key, num] of Object.entries(value)) {
    const bounds = PARAM_BOUNDS[key];
    if (!bounds || !inRange(num, bounds[0], bounds[1])) return false;
  }
  return true;
}

export function isValidDoc(value: unknown): value is Doc {
  if (!isRecord(value)) return false;
  return (
    typeof value.mode === 'string' && MODES.has(value.mode as Mode) &&
    typeof value.fx === 'string' && FX_SET.has(value.fx as Fx) &&
    typeof value.align === 'string' && ALIGNS.has(value.align as Doc['align']) &&
    typeof value.layout === 'string' && LAYOUTS.has(value.layout as Doc['layout']) &&
    typeof value.ink === 'string' && value.ink.trim().length > 0 &&
    typeof value.paper === 'string' && value.paper.trim().length > 0 &&
    typeof value.inline === 'string' &&
    typeof value.lesson === 'string' &&
    Array.isArray(value.grid) && value.grid.every((cell) => typeof cell === 'string') &&
    isValidRun(value.en) &&
    isValidRun(value.ar) &&
    isValidParams(value.p)
  );
}

export function isValidPair(value: unknown): value is Pair {
  if (!isRecord(value)) return false;
  if (typeof value.critique !== 'string') return false;
  if (!isValidDoc(value.a) || !isValidDoc(value.b)) return false;
  if (value.a.mode !== value.b.mode) return false;
  if (value.failure !== undefined && (!isValidDoc(value.failure) || value.failure.mode !== value.a.mode)) {
    return false;
  }
  return true;
}

const run = (text: string, font: string, size: number, weight: number): Run => ({
  text, font, size, weight, width: 100, leading: 1.25, baseline: 0, tracking: 0,
  pairs: {}, axes: {}, features: {},
});

function makeDoc(mode: Mode, blank = false): Doc {
  const enText = blank || mode === 'ar' ? '' : mode === 'mix' ? 'WAVE' : 'WAVE';
  const arText = blank || mode === 'en' ? '' : mode === 'mix' ? 'مَوْجَة' : 'مَوْجَة';
  return {
    mode,
    en: run(enText, mode === 'mix' ? 'IBM Plex Sans' : 'Bodoni Moda', mode === 'mix' ? 56 : 76, 500),
    ar: run(arText, mode === 'mix' ? 'IBM Plex Sans Arabic' : 'IBM Plex Sans Arabic', mode === 'mix' ? 54 : 62, 500),
    fx: blank ? 'straight' : 'seal',
    p: { ...defaults, ...(mode === 'en' || mode === 'ar' ? { radius: 55, topRadius: 55, bottomRadius: 55 } : {}) },
    ink: '#101331', paper: '#FAF9F4', align: 'center', layout: mode === 'ar' ? 'ar' : mode === 'mix' ? 'stack' : 'en',
    inline: '', grid: [], lesson: mode === 'mix' ? 'circular-wordmark' : '',
  };
}

export function seed(mode: Mode, blank = false): Pair {
  const a = makeDoc(mode, blank);
  const b = structuredClone(a);
  a.p.radius = a.p.topRadius = a.p.bottomRadius = 55;
  b.p.radius = b.p.topRadius = b.p.bottomRadius = 75;
  if (!blank) { a.lesson = 'circular-wordmark'; b.lesson = 'circular-wordmark'; }
  return { a, b, critique: '' };
}
