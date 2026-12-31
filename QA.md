# ORBIT release QA — 2026-12-31

## Release build and shipped assets

- Single build (`npm run build`: `tsc --noEmit && vite build && node scripts/static-entry.mjs`) exited 0.
- Shipped bundle in `dist/assets/`: `index-CPudl-BR.js` (433,331 bytes) and `index-DuWrwoKX.css` (61,657 bytes).
- `dist/index.html` (609 bytes) references `./assets/index-CPudl-BR.js` and `./assets/index-DuWrwoKX.css`.
- Root static route entries `index.html`, `en/index.html`, `ar/index.html`, `mix/index.html`, and `lab/index.html` (617 bytes each) all reference `/dist/assets/index-CPudl-BR.js` and `/dist/assets/index-DuWrwoKX.css`, verified on disk by `scripts/static-entry.mjs`.

## Release gates

- `node --check` — **PASS** on `main.js`, `scripts/static-entry.mjs`, `scripts/check-links.mjs`, `scripts/fonts.mjs`, and `dist/assets/index-CPudl-BR.js`.
- `npx tsc --noEmit` — **PASS** (0 errors).
- `npm test` — **PASS**, 4 test files, **39 passed / 39 total** (`shared/shape.test.ts` 9, `shared/elongation.test.ts` 7, `features/proof/geometry.test.ts` 9, `shared/model.test.ts` 14).
- `npm run e2e` — **PASS**, Playwright ran 32 tests across `chromium-desktop` (1280×720) and `chromium-mobile` (375×812, 3× DPR): **29 passed, 3 skipped, 0 failed**. The three skips are the intentionally desktop-only/mobile-only scenarios.
- Headless rendered self-check — **PASS** (`verify_and_screenshot.py ... --fast`): `ok=true`, `text_len=3931`, `has_interactive_app=true`, 0 console/page errors (desktop & mobile), 0 broken images, 0 replacement glyphs, no horizontal overflow (`preview_desktop.png` 1440×900, 196,630 bytes).

## Section 7 — pass/fail evidence (verified on this release)

1. **PASS — banned strings.** `1-2: banned strings absent and Arabic copy table restored` passed in desktop and mobile Chromium; no banned strings present on `/en`, `/mix`, or `/ar`.
2. **PASS — `/ar` copy.** Verified in `1-2` on both projects: Arabic lesson labels, counts, study description, prompt, and brief copy all match.
3. **PASS — seal geometry and radius scrub.** `3-4: seal geometry, 64/240 ring sizes, scrub B only, overlay legend and blind mode` passed on both projects: 64 px and 240 px rings render within ±1 CSS px and scrubbing B leaves A unchanged.
4. **PASS — overlay, blind mode, exact critique.** Verified in `3-4` on both projects: Overlay renders one A/B legend without duplicate captions, blind mode hides values/critique until reveal, and the example critique matches verbatim.
5. **PASS — `/mix` gate and narrow rows.** `5: /mix gate sign keeps B-12 -> under cover/swap and 320px narrow tests stay intact` passed on both projects; `B-12 →` remains legible under cover/swap and 320 px narrow rows stay on one line without overflow.
6. **PASS — `/en` WAVE specimen.** `6: /en WAVE alone, same scale, straight and crest, movable crest, WA/AV/VE prompt` passed on both projects.
7. **PASS — `/ar` enlarged cards.** `7: /ar 4 enlarged cards with single highlight, two vocalised lines, Noto Naskh Arabic arc brief` passed on both projects.
8. **PASS — viewport layout, nonmodal panel, Arabic input & dock restoration.** `8 & 12: phone 375x812 & desktop 1280x720 workspace layout + evidence screenshots` and `mobile drawer opens, closes with Escape, and returns focus` passed. At 375×812 with Controls open: `aside.rail.is-open` renders as a nonmodal `region` (no `aria-modal`), moves entry focus inside the panel on open, hides `.mobile-dock`, leaves `>= 8 px` clearance below `#proof-b` and `.proof-ring`, allows Arabic text entry in `#ctl-text-ar`, tab switching, and external `#seal-radius` adjustment, and restores `.mobile-dock` and trigger focus on Close or Escape (`scrollWidth=375`).
9. **PASS — lesson focus handoff.** `9: lesson open and back focus handoff` passed on desktop (skipped on mobile as desktop-only).
10. **PASS — edit, validation, PNG dimensions/pixels, failure after Undo, JSON round-trip.** `10: tatweel preservation, live guides, PNG export (3 modes), failure after Undo, JSON round-trip` passed on desktop (skipped on mobile as desktop-only). PNG exports in Split, Single, and Overlay all passed PNG signature, exact `960×720` (4:3) IHDR dimensions, and rendered ink-pixel checks on both A and B halves. Malformed mode-only JSON imports are rejected with an error banner while preserving the current pair.
11. **PASS — routes, keyboard, scripts, lessons, motion.** Direct route loads/reloads, root redirect and history navigation, Arabic shaping/bidi/reduced-motion, and all 24 lesson actions passed on both projects.
12. **PASS — evidence screenshots inspected.** Inspected all three Playwright screenshots regenerated from this release plus the headless desktop capture:
    - [mobile-375x812-controls.png](test-results/evidence/mobile-375x812-controls.png) — 1125×2436 px (375×812 @ 3× DPR), 175,903 bytes: full circular B proof and Radius slider clear above the open Controls panel; English and Arabic textareas unobstructed with no dock overlay.
    - [mobile-375x812-lab.png](test-results/evidence/mobile-375x812-lab.png) — 1125×2436 px (375×812 @ 3× DPR), 197,337 bytes: B proof first, Radius prompt above proof, collapsed Guides & tools, bottom dock visible.
    - [desktop-1280x720-lab.png](test-results/evidence/desktop-1280x720-lab.png) — 1280×720 px, 142,219 bytes: 3-column workspace with both proof cards and inspector unclipped.

## Geometry note

### Mobile drawer and proof stage geometry
At `max-width: 960px`, `.studio-workspace` uses a vertical flex column (`100dvh` shell) where `.proof-stage` flexes into the remaining height (`flex: 1 1 0; min-height: 0`), the open proof SVG is capped at `max-height: min(21dvh, 172px)`, and `aside.rail.is-open` / `aside.inspector.is-open` takes `flex: 0 0 42dvh` (`max-height: 44dvh`). Hiding `.mobile-dock` (`display: none` and `hidden`) while `data-drawer` is open removes it from layout and hit testing so it cannot cover `#ctl-text-ar` or panel controls, while keeping `#proof-b` and `.proof-ring` fully above the drawer with more than 8 px clearance.

### Outline and baseline projection geometry
`outlinePlacement` in `features/proof/geometry.ts` scales glyph widths by `scaleX = clamp(run.width / 100, 0.35, 2.5)` and centers the projected baseline and path on `centerX ± (shape.width * scaleX) / 2` (yielding `x = 162..258` for `centerX = 210, width = 80, scaleX = 1.2` and `x = 150..250` for `centerX = 200, width = 80, scaleX = 1.25`). In a 200-unit square viewBox (`width = 200, height = 200, centerX = 100, centerY = 100`) with `baseline = 50`, every sampled point of the straight `baselineD`/`pathD` and the glyph origin projects onto `y = 150` across `x = 50..150`, while a curved `wave` projection on the same 200-unit baseline samples `y = 150 + amplitude * sin((2π / wavelength) * (x - 100))` at matching `x` coordinates (verified in `features/proof/geometry.test.ts`).
