import { describe, expect, it } from 'vitest';
import { seed } from '../../shared/model';
import { cylinderVisible, flattenPath, interpolateDoc, outlinePlacement, transformOutline } from './geometry';
import type { Shape } from '../../shared/fonts';

describe('continuous outline geometry', () => {
  it('adaptively flattens curves and keeps separate closed contours for holes', () => {
    const contours = flattenPath('M0 0C0 100 100 100 100 0Z M25 25Q50 60 75 25Z', 1);
    expect(contours).toHaveLength(2);
    expect(contours[0].length).toBeGreaterThan(5);
    expect(contours[0][0]).toEqual(contours[0].at(-1));
    expect(contours[1][0]).toEqual(contours[1].at(-1));
  });

  it('maps upper and lower seal arcs with upright opposing tangents', () => {
    const d = seed('mix').a; d.fx = 'seal'; d.p.topRadius = 55; d.p.bottomRadius = 75;
    const upper = transformOutline('M0 0L10 0L10 10Z', { x: 0, y: 0 }, 'seal', d, 100);
    const lower = transformOutline('M0 0L10 0L10 10Z', { x: 0, y: 0 }, 'seal', { ...d, p: { ...d.p, radius: 75, topRadius: 75, start: 90, bend: -1 } }, 100);
    for (const [start, bend] of [[-90, 1], [90, -1]]) {
      const path = transformOutline('M0 0L0 -10L5 -10Z', { x: 50, y: 0 }, 'seal',
        { ...d, p: { ...d.p, start, bend } }, 100);
      const [base, ascender] = flattenPath(path)[0];
      expect(ascender.y).toBeLessThan(base.y);
    }
    expect(upper).toContain('M'); expect(lower).toContain('M');
    // At the center, each arc stays at its requested radius in the square coordinate system.
    const upperCenter = transformOutline('M0 0L1 0Z', { x: 50, y: 0 }, 'seal',
      { ...d, p: { ...d.p, start: -90, bend: 1 } }, 100);
    const lowerCenter = transformOutline('M0 0L1 0Z', { x: 50, y: 0 }, 'seal',
      { ...d, p: { ...d.p, topRadius: 75, start: 90, bend: -1 } }, 100);
    const point = (path: string) => flattenPath(path)[0][0];
    expect(Math.hypot(point(upperCenter).x - 240, point(upperCenter).y - 180)).toBeCloseTo(55, 2);
    expect(Math.hypot(point(lowerCenter).x - 240, point(lowerCenter).y - 180)).toBeCloseTo(75, 2);
  });

  it('projects baseline and sampled path with run baseline, row offsets and curve parameters', () => {
    const d = seed('en').a; d.fx = 'wave'; d.p.amplitude = 24; d.p.wavelength = 90;
    const run = { ...d.en, baseline: 13, width: 120 };
    const shape: Shape = { width: 80, tags: [], warnings: [], glyphs: [] };
    const a = outlinePlacement(shape, run, d, 'en', { centerX: 210, centerY: 165 });
    const b = outlinePlacement(shape, { ...run, baseline: 23 }, { ...d, p: { ...d.p, amplitude: 38 } }, 'en', { centerX: 210, centerY: 165 });
    expect(a.width).toBe(96);
    expect(a.baselineD).not.toBe(b.baselineD);
    expect(a.pathD).not.toBe(b.pathD);
    const first = flattenPath(`${a.baselineD}Z`)[0][0];
    // Guides center on centerX ± (shape.width * scaleX) / 2 = 210 ± (80 * 1.2) / 2 = 162..258.
    expect(first.x).toBeCloseTo(162, 3);
    const expectedY = 165 + run.baseline + d.p.amplitude * Math.sin((2 * Math.PI / d.p.wavelength) * (-a.width / 2) + (d.p.phase || 0) * Math.PI / 180);
    expect(first.y).toBeCloseTo(expectedY, 3);
    expect(first.y).not.toBe(165);
  });

  it('keeps straight projected path endpoints exact and centered', () => {
    const d = seed('en').a; d.fx = 'straight';
    const place = outlinePlacement({ width: 80, tags: [], warnings: [], glyphs: [] }, { ...d.en, width: 125, baseline: 8 }, d, 'en', { centerX: 200, centerY: 170 });
    expect(place.width).toBe(100);
    const points = flattenPath(`${place.pathD}Z`)[0];
    // Endpoints span centerX ± (shape.width * scaleX) / 2 = 200 ± (80 * 1.25) / 2 = 150..250.
    expect(points[0]).toEqual({ x: 150, y: 178 });
    expect(points.at(-2)).toEqual({ x: 250, y: 178 });
    expect((points[0].x + points.at(-2)!.x) / 2).toBe(200);
  });

  it('demonstrates the y=150 baseline in a 200-unit viewBox and compares sampled projections', () => {
    const opts = { width: 200, height: 200, centerX: 100, centerY: 100 };
    const shape: Shape = {
      width: 80,
      tags: [],
      warnings: [],
      glyphs: [{ id: 1, cluster: 0, path: 'M0 0L8 0L8 -10Z', x: 0, y: 0, dx: 0, dy: 0, advance: 80 }],
    };

    const straightDoc = seed('en').a;
    straightDoc.fx = 'straight';
    const run = { ...straightDoc.en, width: 125, baseline: 50 }; // centerY (100) + baseline (50) = y 150
    const straight = outlinePlacement(shape, run, straightDoc, 'en', opts);
    expect(straight.width).toBe(100);
    expect(straight.baselineD).toBe(straight.pathD);
    const straightPts = flattenPath(`${straight.pathD}Z`)[0].slice(0, -1);
    expect(straightPts.length).toBeGreaterThanOrEqual(17);
    expect(straightPts[0]).toEqual({ x: 50, y: 150 });
    expect(straightPts.at(-1)).toEqual({ x: 150, y: 150 });
    for (const pt of straightPts) {
      expect(pt.y).toBe(150);
    }
    const glyphStart = flattenPath(straight.paths[0].d)[0][0];
    expect(glyphStart).toEqual({ x: 50, y: 150 });

    // Compare the same 200-unit y=150 baseline under a curved wave projection.
    const waveDoc = structuredClone(straightDoc);
    waveDoc.fx = 'wave';
    waveDoc.p.amplitude = 20;
    waveDoc.p.wavelength = 100;
    waveDoc.p.phase = 0;
    const wave = outlinePlacement(shape, run, waveDoc, 'en', opts);
    const wavePts = flattenPath(`${wave.pathD}Z`)[0].slice(0, -1);
    expect(wavePts.length).toBe(straightPts.length);
    for (let i = 0; i < wavePts.length; i++) {
      expect(wavePts[i].x).toBeCloseTo(straightPts[i].x, 3);
      const dx = wavePts[i].x - opts.centerX;
      const expectedY = 150 + 20 * Math.sin((2 * Math.PI / 100) * dx);
      expect(wavePts[i].y).toBeCloseTo(expectedY, 2);
    }
    const maxVerticalDelta = Math.max(...wavePts.map((pt, i) => Math.abs(pt.y - straightPts[i].y)));
    expect(maxVerticalDelta).toBeCloseTo(20, 1);
  });

  it('keeps glyph advances and shape width fixed while changing a projection', () => {
    const d = seed('en').a; d.fx = 'arc';
    const shape: Shape = { width: 90, tags: [], warnings: [], glyphs: [
      { id: 1, cluster: 0, path: 'M0 0L10 0L10 10Z', x: 0, y: 0, dx: 0, dy: 0, advance: 20 },
      { id: 2, cluster: 1, path: 'M0 0L10 0L10 10Z', x: 20, y: 0, dx: 0, dy: 0, advance: 30 },
    ] };
    const placed = outlinePlacement(shape, d.en, d, 'en');
    expect(placed.width).toBe(90);
    expect(placed.paths.map(g => g.advance)).toEqual([20, 30]);
  });

  it('applies motion, diagonal, vertical, perspective and ribbon parameters', () => {
    const d = seed('en').b;
    const project = (fx: typeof d.fx, patch = {}) => transformOutline('M0 0L10 0L10 -10Z',
      { x: 13, y: 0 }, fx, { ...d, p: { ...d.p, ...patch } }, 100);
    expect(project('vertical')).not.toBe(project('straight'));
    for (const fx of ['diagonal', 'perspective'] as const) {
      expect(project(fx, { angle: 30 })).not.toBe(project(fx));
    }
    for (const key of ['phase', 'amplitude', 'handle1', 'handle2']) {
      expect(project('ribbon', { [key]: 45 })).not.toBe(project('ribbon'));
    }
    expect(project('motion', { amplitude: 0 })).not.toBe(project('motion'));
  });

  it('clips cylinder glyphs on the back and guards perspective scale', () => {
    const d = seed('en').a; d.p.cylinderRadius = 70; d.p.cylinderRotation = 0;
    expect(cylinderVisible(0, 400, d)).toBe(false);
    expect(cylinderVisible(200, 400, d)).toBe(true);
    d.fx = 'perspective'; d.p.perspective = 900;
    const mapped = transformOutline('M0 0L10 0L10 10Z', { x: 500, y: 0 }, d.fx, d, 100);
    expect(mapped).not.toMatch(/NaN|Infinity/);
  });

  it('interpolates exact motion endpoints and leaves source strings intact', () => {
    const a = seed('en').a, b = structuredClone(a); a.p.radius = 55; b.p.radius = 75; b.en.size = 92;
    expect(interpolateDoc(a, b, 0).p.radius).toBe(55);
    const end = interpolateDoc(a, b, 1);
    expect(end.p.radius).toBe(75); expect(end.en.size).toBe(92); expect(end.en.text).toBe(a.en.text);
  });
});
