import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Doc, Run } from '../../shared/model';
import { shape, type Shape } from '../../shared/fonts';
import { cylinderVisible, flattenPath, interpolateDoc, outlinePlacement, transformOutline } from './geometry';
import './proof.css';

type Props = { d: Doc; t?: number; guides?: string[]; highlight?: string };
type Lines = Shape[];
type Shaped = { key: string; en: Lines; ar: Lines; destination: Shape | null; warnings: string[] };

const GATE_LESSON = 'brief-mix-sign';
const GATE_DESTINATION = 'B-12 →';
const SEAL_GLYPH_SCALE = 0.42;
const NON_JOINING_ARABIC = new Set(['ا', 'أ', 'إ', 'آ', 'د', 'ذ', 'ر', 'ز', 'و', 'ؤ', 'ة', 'ى', 'ء']);

const empty: Shaped = { key: '', en: [], ar: [], destination: null, warnings: [] };

function splitLines(run: Run, stacked: boolean): string[] {
  return stacked ? run.text.trim().split(/\s+/) : run.text.split(/\r?\n/);
}

function shapeLines(run: Run, script: 'en' | 'ar', stacked: boolean, seal: boolean): Promise<Lines> {
  const effectiveRun = seal ? { ...run, size: run.size * SEAL_GLYPH_SCALE } : run;
  return Promise.all(splitLines(effectiveRun, stacked).map((text) => shape({ ...effectiveRun, text }, script)));
}

async function shapeGateDestination(enRun: Run): Promise<Shape> {
  const baseRun: Run = {
    ...enRun,
    text: GATE_DESTINATION,
    size: 24,
    weight: enRun.weight || 500,
    width: 100,
    leading: 1.2,
    baseline: 0,
    tracking: 0,
    pairs: {},
  };
  const primary = await shape(baseRun, 'en');
  if (primary.glyphs.length > 0 && !primary.glyphs.some((g) => g.id === 0)) {
    return primary;
  }
  return shape({ ...baseRun, font: 'Inter' }, 'en');
}

function filterGateInline(inline: string, doc: Doc, enOn: boolean, arOn: boolean): string {
  const trimmed = inline.trim();
  if (!trimmed) return '';
  const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let filtered = trimmed.replace(/B-12\s*→?|→/g, '');
  const enLabel = doc.en.text.trim() || 'Gate';
  const arLabel = doc.ar.text.trim() || 'بوابة';
  if (!enOn || enLabel === 'Gate') {
    filtered = filtered.replace(new RegExp(`\\b${escapeRe(enLabel)}\\b`, 'gi'), '');
  }
  if (!arOn || arLabel === 'بوابة') {
    filtered = filtered.replace(new RegExp(escapeRe(arLabel), 'g'), '');
  }
  filtered = filtered
    .replace(/\s*·\s*(?:·\s*)+/g, ' · ')
    .replace(/^\s*·\s*|\s*·\s*$/g, '')
    .trim();
  return filtered;
}

function outlineBounds(paths: string[]): { minX: number; minY: number; maxX: number; maxY: number } | null {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const d of paths) {
    if (!d) continue;
    for (const contour of flattenPath(d)) {
      for (const pt of contour) {
        if (pt.x < minX) minX = pt.x;
        if (pt.y < minY) minY = pt.y;
        if (pt.x > maxX) maxX = pt.x;
        if (pt.y > maxY) maxY = pt.y;
      }
    }
  }
  if (!Number.isFinite(minX)) return null;
  return { minX, minY, maxX, maxY };
}

function arabicJoinTicks(
  lineText: string,
  paths: ReturnType<typeof outlinePlacement>['paths'],
  run: Run,
  projected: Doc,
  totalWidth: number,
  opts: { centerX: number; centerY: number; scaleX: number },
): string {
  const baseGlyphs = paths.filter((g) => g.advance > 0 && !/\s/.test(lineText[g.cluster] || ''));
  const ticks: string[] = [];
  for (let i = 0; i < baseGlyphs.length - 1; i++) {
    const left = baseGlyphs[i];
    const right = baseGlyphs[i + 1];
    if (left.cluster === right.cluster) continue;
    const chLeft = lineText[left.cluster] || '';
    const chRight = lineText[right.cluster] || '';
    // In RTL visual order, `right` precedes `left` logically; a join exists if `right` can join leftwards.
    if (right.cluster < left.cluster && !NON_JOINING_ARABIC.has(chRight) && /[\u0600-\u06FF]/.test(chLeft) && /[\u0600-\u06FF]/.test(chRight)) {
      const joinX = left.x + left.advance;
      const tick = transformOutline('M0 -5L0 5', { x: joinX, y: run.baseline }, projected.fx, projected, totalWidth, opts);
      if (tick) ticks.push(tick);
    }
  }
  return ticks.join('');
}

function specimen(
  script: 'en' | 'ar',
  lines: Lines,
  doc: Doc,
  guides: string[],
  highlight?: string,
) {
  const rawRun = doc[script];
  const p = doc.p;
  const seal = doc.fx === 'seal';
  const lower = seal && script === 'en';
  const run = seal ? { ...rawRun, size: rawRun.size * SEAL_GLYPH_SCALE } : rawRun;
  const mixed = doc.mode === 'mix' && !!doc.en.text && !!doc.ar.text && !seal;
  const stacked = doc.fx === 'vertical' && !p.view;
  const rotated = doc.fx === 'vertical' && !stacked;
  const side = mixed && (doc.layout === 'side' || rotated);
  const first = doc.layout === 'ar' || doc.layout === 'stack' ? 'ar' : 'en';
  const sign = script === first ? -1 : 1;
  const height = run.size * run.leading;
  const gap = height * (stacked ? p.lineGap : 1);
  const box = side ? 210 : rotated ? 300 : 416;
  const width = Math.max(...lines.map((line) => line.width), 1) * run.width / 100;
  const maxScale = highlight ? 2.2 : 1;
  const fit = seal
    ? Math.min(1, 96 / (Math.max(p.topRadius, p.bottomRadius, p.radius, 55) + run.size * 0.85))
    : Math.min(maxScale, box / width, (mixed && !side ? 140 : 310) / (gap * (lines.length - 1) + height));
  const originX = seal ? 100 : 240;
  const originY = seal ? 100 : 180;
  const cx = originX + (side ? sign * 114 : 0);
  const cy = originY + (mixed && !side ? sign * (height * 0.68 + gap * (lines.length - 1) / 2) * fit : 0);
  const alignment = (doc.align === 'center' ? 0 : doc.align === 'start' ? -1 : 1) * (script === 'ar' ? -1 : 1);
  const sealRadius = Math.max(24, Math.abs((lower ? p.bottomRadius : p.topRadius) ?? p.radius ?? 55));
  const projected: Doc = seal
    ? { ...doc, p: { ...p, topRadius: sealRadius, start: lower ? 90 : -90, bend: lower ? -1 : 1 } }
    : stacked
      ? { ...doc, fx: 'straight' }
      : doc;
  const lineTexts = splitLines(run, stacked);
  const scaleX = Math.max(0.35, Math.min(2.5, run.width / 100));

  const allGlyphPaths: string[] = [];
  const baselinePaths: string[] = [];
  const curvePaths: string[] = [];
  const joinPaths: string[] = [];

  const lineNodes = lines.map((data, i) => {
    const total = data.width * run.width / 100;
    const align = seal ? 0 : alignment * Math.max(0, box / fit - total) / 2;
    const row = (i - (lines.length - 1) / 2) * gap;
    const centerX = originX + (rotated ? row : align);
    const centerY = originY + (rotated ? align : row) + (seal || rotated || doc.fx === 'arc' ? 0 : run.size * 0.32 + (run.leading - 1.25) * run.size / 2);
    const place = outlinePlacement(data, run, projected, script, { centerX, centerY });

    if (guides.includes('baseline') && place.baselineD) baselinePaths.push(place.baselineD);
    if (guides.includes('path') && place.pathD) curvePaths.push(place.pathD);
    if (guides.includes('joins') && script === 'ar') {
      const jt = arabicJoinTicks(lineTexts[i] ?? '', place.paths, run, projected, place.width, { centerX, centerY, scaleX });
      if (jt) joinPaths.push(jt);
    }

    const visibleGlyphs = place.paths.filter((g) => !(doc.fx === 'cylinder' && !cylinderVisible(g.x + g.advance / 2, total, doc)));
    for (const g of visibleGlyphs) {
      if (g.d) allGlyphPaths.push(g.d);
    }

    const clusterGroups: { cluster: number; paths: typeof place.paths }[] = [];
    for (const g of visibleGlyphs) {
      const last = clusterGroups[clusterGroups.length - 1];
      if (last && last.cluster === g.cluster) {
        last.paths.push(g);
      } else {
        clusterGroups.push({ cluster: g.cluster, paths: [g] });
      }
    }

    const lineText = lineTexts[i] ?? '';
    return (
      <g key={i}>
        {clusterGroups.map((group) => {
          const isHighlighted = !!highlight && lineText.slice(group.cluster).startsWith(highlight);
          const rendered = group.paths.map((g, j) => (g.d ? <path key={j} d={g.d} /> : null));
          if (isHighlighted) {
            return (
              <g key={`c-${group.cluster}`} className="proof-highlight" data-cluster={group.cluster}>
                {rendered}
              </g>
            );
          }
          return <React.Fragment key={`c-${group.cluster}`}>{rendered}</React.Fragment>;
        })}
      </g>
    );
  });

  const bounds = guides.includes('bounds') ? outlineBounds(allGlyphPaths) : null;
  const a = p.depthAngle * Math.PI / 180;
  const shade = 0.5 + 0.32 * Math.cos(a - p.light * Math.PI / 180);
  const copy = doc.fx === 'overlap' && (
    <g className="proof-ghost" fill="#283dd5" opacity={p.opacity} transform={`translate(${p.offsetX} ${p.offsetY})`}>
      {lineNodes}
    </g>
  );

  return (
    <g
      className={`proof-run proof-${script}`}
      lang={script}
      direction={script === 'ar' ? 'rtl' : 'ltr'}
      transform={`translate(${cx} ${cy}) scale(${fit}) translate(-${originX} -${originY})`}
    >
      <g className="proof-outline" fill={doc.ink} fillRule="evenodd">
        {doc.fx === 'extrusion' && (
          <g fill="#283dd5" opacity={shade}>
            {Array.from({ length: Math.ceil(p.depth) }, (_, i) => (
              <g key={i} transform={`translate(${(p.depth - i) * Math.cos(a)} ${(p.depth - i) * Math.sin(a)})`}>
                {lineNodes}
              </g>
            ))}
          </g>
        )}
        {!p.layer && copy}
        {lineNodes}
        {!!p.layer && copy}
      </g>
      {guides.includes('baseline') && baselinePaths.map((bd, i) => (
        <path key={`b-${i}`} className="proof-guide" data-guide="baseline" d={bd} />
      ))}
      {guides.includes('path') && curvePaths.map((pd, i) => (
        <path key={`p-${i}`} className="proof-guide" data-guide="path" d={pd} />
      ))}
      {guides.includes('joins') && joinPaths.map((jd, i) => (
        <path key={`j-${i}`} className="proof-guide proof-joins" data-guide="joins" d={jd} />
      ))}
      {bounds && (
        <rect
          className="proof-bounds"
          data-guide="bounds"
          x={bounds.minX}
          y={bounds.minY}
          width={Math.max(1, bounds.maxX - bounds.minX)}
          height={Math.max(1, bounds.maxY - bounds.minY)}
        />
      )}
    </g>
  );
}

function renderDestination(destination: Shape, doc: Doc) {
  const straightDoc: Doc = { ...doc, fx: 'straight' };
  const destRun: Run = { ...doc.en, text: GATE_DESTINATION, size: 24, width: 100, baseline: 0, leading: 1.2, tracking: 0, pairs: {} };
  const place = outlinePlacement(destination, destRun, straightDoc, 'en', { centerX: 240, centerY: 292 });
  return (
    <g className="proof-destination" lang="en" direction="ltr" aria-label={GATE_DESTINATION} fill={doc.ink} fillRule="evenodd">
      {place.paths.map((g, i) => (g.d ? <path key={i} d={g.d} /> : null))}
    </g>
  );
}

export function Proof({ d, t = 0, guides = [], highlight }: Props) {
  const [shaped, setShaped] = useState<Shaped>(empty);
  const [pending, setPending] = useState(true);
  const version = useRef(0);
  const clipId = React.useId();
  const stacked = d.fx === 'vertical' && !d.p.view;
  const sealMode = d.fx === 'seal';
  const isGate = d.lesson === GATE_LESSON;
  const shapeKey = useMemo(
    () => JSON.stringify([d.en, d.ar, stacked, sealMode, isGate]),
    [d.en, d.ar, stacked, sealMode, isGate],
  );

  const resolved = useMemo(() => {
    if (d.fx !== 'motion') return d;
    const start = { ...d, p: { ...d.p, amplitude: d.p.startAmplitude ?? 0, phase: d.p.startPhase ?? 0 } };
    const easing = (['linear', 'ease', 'ease-in', 'ease-out'] as const)[d.p.easing ?? 1];
    return { ...d, p: interpolateDoc(start, d, t, easing).p };
  }, [d, t]);

  useEffect(() => {
    const id = ++version.current;
    let alive = true;
    setPending(true);
    Promise.all([
      shapeLines(d.en, 'en', stacked, sealMode),
      shapeLines(d.ar, 'ar', stacked, sealMode),
      isGate ? shapeGateDestination(d.en) : Promise.resolve(null),
    ]).then(([en, ar, destination]) => {
      if (!alive || id !== version.current) return;
      setShaped({
        key: shapeKey,
        en,
        ar,
        destination,
        warnings: [...en, ...ar, ...(destination ? [destination] : [])].flatMap((line) => line.warnings),
      });
      setPending(false);
    }).catch((err) => {
      if (!alive || id !== version.current) return;
      setShaped({
        key: shapeKey,
        en: [],
        ar: [],
        destination: null,
        warnings: [err instanceof Error ? err.message : String(err)],
      });
      setPending(false);
    });
    return () => { alive = false; };
  }, [d.en, d.ar, stacked, sealMode, isGate, shapeKey]);

  const seal = resolved.fx === 'seal';
  const enOn = resolved.mode !== 'ar' && !!resolved.en.text;
  const arOn = resolved.mode !== 'en' && !!resolved.ar.text;
  const ready = !pending && shaped.key === shapeKey && shaped.en.length > 0 && shaped.ar.length > 0 && (!isGate || !!shaped.destination);
  const inlineText = isGate ? filterGateInline(resolved.inline, resolved, enOn, arOn) : resolved.inline;
  const accessibleName = [
    enOn ? resolved.en.text : '',
    arOn ? resolved.ar.text : '',
    isGate ? GATE_DESTINATION : '',
    inlineText,
  ].filter(Boolean).join(' · ');

  const warnings = [...shaped.warnings];
  if (resolved.fx === 'cylinder' && [...shaped.en, ...shaped.ar].some((line) => line.glyphs.some((g) => !cylinderVisible(g.x + g.advance / 2, line.width, resolved)))) {
    warnings.push('Cylinder clips glyphs behind its silhouette.');
  }

  const vw = seal ? 200 : 480;
  const vh = seal ? 200 : 360;
  const cx = seal ? 100 : 240;
  const cy = seal ? 100 : 180;

  return (
    <section className="proof" aria-label="Typography proof" data-fx={resolved.fx}>
      <svg className="proof-svg" data-ready={ready ? 'true' : 'false'} viewBox={`0 0 ${vw} ${vh}`} role="img" aria-label={accessibleName}>
        <rect className="proof-paper" width={vw} height={vh} rx="8" fill={resolved.paper} />
        {guides.includes('grid') && (
          <g className="proof-grid" data-guide="grid" data-fixed="true" aria-label="Fixed construction grid">
            <title>Fixed construction grid</title>
            {Array.from({ length: seal ? 11 : 19 }, (_, i) => (
              <path key={`v${i}`} d={`M${i * (seal ? 20 : 25.25)} 0V${vh}`} />
            ))}
            {Array.from({ length: seal ? 11 : 15 }, (_, i) => (
              <path key={`h${i}`} d={`M0 ${i * (seal ? 20 : 25.7)}H${vw}`} />
            ))}
          </g>
        )}
        {guides.includes('circle') && (
          <g data-guide="circle" data-fixed="true" aria-label="Fixed construction circle">
            <title>Fixed construction circle</title>
            <circle className="proof-ring proof-guide-fixed" fill="none" stroke={resolved.ink} cx={cx} cy={cy} r={seal ? 80 : 110} />
          </g>
        )}
        {resolved.fx === 'cylinder' && (
          <defs>
            <clipPath id={clipId}>
              <rect
                x={240 - Math.max(30, Math.abs(resolved.p.cylinderRadius || 110))}
                y="40"
                width={2 * Math.max(30, Math.abs(resolved.p.cylinderRadius || 110))}
                height="280"
              />
            </clipPath>
          </defs>
        )}
        <g clipPath={resolved.fx === 'cylinder' ? `url(#${clipId})` : undefined}>
          {ready && enOn && specimen('en', shaped.en, resolved, guides, highlight)}
          {ready && arOn && specimen('ar', shaped.ar, resolved, guides, highlight)}
        </g>
        {ready && isGate && shaped.destination && renderDestination(shaped.destination, resolved)}
        {resolved.grid.length > 0 && (
          <g aria-label="Square Kufi" fill={resolved.ink} transform={`translate(12 12) scale(${resolved.p.gridSnap / 2})`}>
            {resolved.grid.map((cell) => {
              const [x, y] = cell.split(',').map(Number);
              return <rect key={cell} x={x} y={y} width="1" height="1" />;
            })}
          </g>
        )}
        {inlineText && (
          <text className="proof-inline" x={cx} y={seal ? 182 : 334} textAnchor="middle">
            <tspan>{inlineText.replace(/B-12/g, '\u2066B-12\u2069')}</tspan>
          </text>
        )}
        {seal && <circle className="proof-ring" fill="none" stroke={resolved.ink} cx="100" cy="100" r="99.7" />}
        {seal && <circle className="proof-lock-dot" cx="100" cy="100" r="2.5" />}
        {resolved.fx === 'extrusion' && <path fill="none" stroke="#e4fc67" className="proof-light" d="M60 45h22" transform={`rotate(${resolved.p.light} 60 45)`} />}
        {resolved.fx === 'cylinder' && <path fill="none" stroke="#283dd5" className="proof-silhouette" d="M240 65A115 115 0 0 1 240 295" />}
        {!ready && (
          <text className="proof-status" x={cx} y={cy} textAnchor="middle">
            {resolved.mode === 'ar' ? 'جارٍ تشكيل النص…' : 'Shaping…'}
          </text>
        )}
        {warnings.length > 0 && (
          <g className="proof-warnings">
            <title>{warnings.join(' ')}</title>
            <text x="16" y={vh - 16}>{warnings.length} coverage / clipping warning{warnings.length === 1 ? '' : 's'}</text>
          </g>
        )}
      </svg>
      {warnings.length > 0 && (
        <ul className="proof-warning-list" aria-live="polite">
          {warnings.map((w, i) => <li key={`${i}-${w}`}>{w}</li>)}
        </ul>
      )}
    </section>
  );
}
