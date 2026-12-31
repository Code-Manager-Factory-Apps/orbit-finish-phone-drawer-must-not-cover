# ORBIT release QA — 2026-12-31

## Release gates

- `npm test` — **PASS**, 4 test files, **37 passed / 37 total**.
- `npm run check` — **PASS**, `links=42/42`, TypeScript check exited 0 (0 errors).
- `npm run build` — **PASS**, TypeScript + Vite + static-entry exited 0. Refreshed `dist/` and root static route entries `index.html`, `en/index.html`, `ar/index.html`, `mix/index.html`, and `lab/index.html` (633 bytes each; `dist/index.html` 625 bytes).
- `npm run e2e` — **PASS**, Playwright ran 32 tests across chromium-desktop (1280×720) and chromium-mobile (375×812): **29 passed, 3 skipped, 0 failed**. The three skips are the intentionally desktop-only/mobile-only scenarios.
- Quick rendered self-check — **PASS** (`verify_and_screenshot.py ... --fast`): `ok=true`, no console/page errors, no broken images, no horizontal overflow, no replacement glyphs, interactive app present.

## Section 7 — pass/fail evidence

1. **PASS — banned strings.** `1-2: banned strings absent and Arabic copy table restored` passed in desktop and mobile Chromium; no banned strings found by the correction check.
2. **PASS — `/ar` copy.** Same correction check passed on both projects; the required Arabic lesson labels, counts, study description, prompt, and brief copy are covered by the route copy assertions.
3. **PASS — seal geometry and radius scrub.** `3-4: seal geometry, 64/240 ring sizes, scrub B only, overlay legend and blind mode` passed on desktop and mobile; both 64 and 240 rings rendered and scrubbing changed B while A stayed fixed.
4. **PASS — overlay, blind mode, exact critique.** The same `3-4` scenario passed on both projects: Overlay and blind state rendered, and the critique prompt matched its expected text.
5. **PASS — `/mix` gate and narrow rows.** `5: /mix gate sign keeps B-12 -> under cover/swap and 320px narrow tests stay intact` passed on desktop and mobile. `B-12 →` remained legible in English-covered, Arabic-covered, and swapped order states; both 320 px language rows stayed on one line.
6. **PASS — `/en` WAVE specimen.** `6: /en WAVE alone, same scale, straight and crest, movable crest, WA/AV/VE prompt` passed on both projects: WAVE is the specimen text, crest movement works, and the WA/AV/VE prompt is present.
7. **PASS — `/ar` enlarged cards.** `7: /ar 4 enlarged cards with single highlight, two vocalised lines, Noto Naskh Arabic arc brief` passed on both projects: four enlarged cards, one marker per cluster, two vocalised lines, and the Noto Naskh brief are present.
8. **PASS — viewport layout.** `8 & 12: phone 375x812 & desktop 1280x720 workspace layout + evidence screenshots` passed in both projects. At mobile 375×812 with Controls open: `#proof-b` = `{x:12,y:215.3,w:351,h:205.9}` (bottom 421.2), `.proof-ring` = `{x:102.5,y:244.3,w:170,h:170}` (bottom 414.4), `aside.rail.is-open` = `{x:0,y:471,w:375,h:341}`; proof-to-drawer clearance is **49.8 px**, and `.mobile-dock` is `display:none` / 0×0. Mobile `scrollWidth=375`. With drawer closed, the dock is `{x:0,y:753.4,w:375,h:58.6}` and `scrollWidth=375`. Desktop 1280×720: `#proof-b` = `{x:632,y:293.5,w:332,h:354.2}`, `.proof-ring` = `{x:643.9,y:327.5,w:308.3,h:308.3}`; dock is hidden and document width is 1280.
9. **PASS — lesson focus handoff.** `9: lesson open and back focus handoff` passed on desktop. Its mobile project is intentionally skipped because the scenario is desktop-only.
10. **PASS — edit and export behavior.** `10: tatweel preservation, live guides, PNG export (3 modes), failure after Undo, JSON round-trip` passed on desktop. It covered tatweel retention, guides based on rendered type, PNG output in Split/Single/Overlay, a marked failure that survives Undo with changed-value readout, and JSON round-trip. Its mobile project is intentionally skipped as desktop-only.
11. **PASS — routes, keyboard, scripts, lessons, motion.** `all four routes load directly, refresh, and keep page identity`, `root redirects to lab and browser back/forward follows real routes`, `Arabic shaping context, mixed direction controls, keyboard and reduced motion`, and `each of the 24 lesson actions uses its real destination and correct preset` passed in both projects. This verifies all four route reloads, keyboard navigation, Arabic shaping, reduced-motion handling, and all 24 lesson destinations/presets (including the 12 lesson presets in scope).
12. **PASS — evidence screenshots inspected.** Inspected all three images: [mobile-375x812-controls.png](test-results/evidence/mobile-375x812-controls.png), [mobile-375x812-lab.png](test-results/evidence/mobile-375x812-lab.png), and [desktop-1280x720-lab.png](test-results/evidence/desktop-1280x720-lab.png). The controls image shows the entire circular proof above the drawer, all drawer tabs and text fields below it, and no dock overlay; the closed mobile image shows B first, radius prompt above the proof, collapsed Guides & tools, and the dock at the bottom; the desktop image shows both proof cards and the inspector without clipping.

## Geometry note

The mobile layout gives the drawer a 42dvh flex basis while the workspace proof stage flexes into the remaining height. At the measured 812 px viewport, the proof card ends at y=421.2 and the drawer begins at y=471.0, leaving 49.8 px clearance. Hiding `.mobile-dock` while `data-drawer` is open removes it from layout and hit testing, so it cannot cover drawer controls. The proof ring ends at y=414.4, fully inside the proof card and above the drawer.
