# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: corrections.spec.ts >> 6: /en WAVE alone, same scale, straight and crest, movable crest, WA/AV/VE prompt
- Location: tests/corrections.spec.ts:139:1

# Error details

```
Error: expect(received).not.toBe(expected) // Object.is equality

Expected: not null
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - link "Skip to main content" [ref=e4] [cursor=pointer]:
    - /url: "#page"
  - banner [ref=e5]:
    - link "ORBIT | مَدَار" [ref=e7] [cursor=pointer]:
      - /url: /lab
    - navigation "Primary navigation" [ref=e13]:
      - link "01 English Resources" [ref=e14] [cursor=pointer]:
        - /url: ""
        - generic [ref=e15]: "01"
        - generic [ref=e16]: English Resources
      - link "02 مراجع الحروف العربية" [ref=e17] [cursor=pointer]:
        - /url: /ar
        - generic [ref=e18]: "02"
        - generic [ref=e19]: مراجع الحروف العربية
      - link "03 English + العربية" [ref=e20] [cursor=pointer]:
        - /url: /mix
        - generic [ref=e21]: "03"
        - generic [ref=e22]: English + العربية
      - link "04 Practice Space | مساحة التدريب" [ref=e23] [cursor=pointer]:
        - /url: /lab
        - generic [ref=e24]: "04"
        - generic [ref=e25]: Practice Space | مساحة التدريب
  - main [ref=e26]:
    - region "English resources" [ref=e27]:
      - generic [ref=e28]:
        - generic [ref=e29]:
          - paragraph [ref=e30]: ORBIT / مَدَار · FIELD NOTES
          - heading "English resources" [level=1] [ref=e31]
        - generic [ref=e32]: 01 / 03
      - generic "Live specimen" [ref=e33]:
        - region "Typography proof" [ref=e34]:
          - img "WAVE" [ref=e35]:
            - generic "Missing glyph for \"W\" (U+0057) in Bodoni Moda. Missing glyph for \"A\" (U+0041) in Bodoni Moda. Missing glyph for \"V\" (U+0056) in Bodoni Moda. Missing glyph for \"E\" (U+0045) in Bodoni Moda." [ref=e37]: 4 coverage / clipping warnings
          - list [ref=e39]:
            - listitem [ref=e40]: Missing glyph for "W" (U+0057) in Bodoni Moda.
            - listitem [ref=e41]: Missing glyph for "A" (U+0041) in Bodoni Moda.
            - listitem [ref=e42]: Missing glyph for "V" (U+0056) in Bodoni Moda.
            - listitem [ref=e43]: Missing glyph for "E" (U+0045) in Bodoni Moda.
        - generic [ref=e44]:
          - generic [ref=e45]: LIVE SPECIMEN
          - button "Try this brief in Practice Space" [ref=e46] [cursor=pointer]
      - region "WAVE straight and adjustable crest" [ref=e47]:
        - generic [ref=e48]:
          - generic [ref=e49]:
            - paragraph [ref=e50]: 01 / LEGIBILITY
            - heading "WAVE / straight ↔ crest" [level=2] [ref=e51]
          - generic [ref=e52]:
            - text: Crest phase
            - slider "Wave crest phase" [active] [ref=e53]: "75"
        - generic [ref=e54]:
          - generic [ref=e55]:
            - text: STRAIGHT
            - region "Typography proof" [ref=e56]:
              - img "WAVE" [ref=e57]:
                - generic "Missing glyph for \"W\" (U+0057) in Bodoni Moda. Missing glyph for \"A\" (U+0041) in Bodoni Moda. Missing glyph for \"V\" (U+0056) in Bodoni Moda. Missing glyph for \"E\" (U+0045) in Bodoni Moda." [ref=e59]: 4 coverage / clipping warnings
              - list [ref=e61]:
                - listitem [ref=e62]: Missing glyph for "W" (U+0057) in Bodoni Moda.
                - listitem [ref=e63]: Missing glyph for "A" (U+0041) in Bodoni Moda.
                - listitem [ref=e64]: Missing glyph for "V" (U+0056) in Bodoni Moda.
                - listitem [ref=e65]: Missing glyph for "E" (U+0045) in Bodoni Moda.
          - generic [ref=e66]:
            - text: ADJUSTABLE WAVE
            - region "Typography proof" [ref=e67]:
              - img "WAVE" [ref=e68]:
                - generic "Missing glyph for \"W\" (U+0057) in Bodoni Moda. Missing glyph for \"A\" (U+0041) in Bodoni Moda. Missing glyph for \"V\" (U+0056) in Bodoni Moda. Missing glyph for \"E\" (U+0045) in Bodoni Moda." [ref=e70]: 4 coverage / clipping warnings
              - list [ref=e72]:
                - listitem [ref=e73]: Missing glyph for "W" (U+0057) in Bodoni Moda.
                - listitem [ref=e74]: Missing glyph for "A" (U+0041) in Bodoni Moda.
                - listitem [ref=e75]: Missing glyph for "V" (U+0056) in Bodoni Moda.
                - listitem [ref=e76]: Missing glyph for "E" (U+0045) in Bodoni Moda.
        - paragraph [ref=e77]: Move the crest across the V. Compare WA, AV and VE before choosing a saved version.
      - generic [ref=e78]:
        - generic [ref=e79]: Selected references
        - generic [ref=e80]: 04 SOURCES
      - list [ref=e81]:
        - listitem [ref=e82]:
          - generic [ref=e83]: "01"
          - generic [ref=e84]:
            - generic [ref=e85]:
              - heading "Kern Type" [level=2] [ref=e86]
              - generic [ref=e87]: Method of Action
            - generic [ref=e88]:
              - generic [ref=e89]: English
              - generic [ref=e90]: Interactive kerning exercise
            - paragraph [ref=e91]: Where does the space between WA and AV feel tightest?
            - paragraph [ref=e92]: Set WAVE with the first and last letters anchored. Adjust the middle letters, inspect WA and AV, then compare with one tracking change across the word.
            - generic [ref=e93]:
              - link "Open source" [ref=e94] [cursor=pointer]:
                - /url: https://type.method.ac/
                - text: Open source
                - generic [aria-hidden] [ref=e95]: ↗
              - button "Try in Practice Space" [ref=e96] [cursor=pointer]
        - listitem [ref=e97]:
          - generic [ref=e98]: "02"
          - generic [ref=e99]:
            - generic [ref=e100]:
              - heading "Inter specimens" [level=2] [ref=e101]
              - generic [ref=e102]: Rasmus Andersson
            - generic [ref=e103]:
              - generic [ref=e104]: English
              - generic [ref=e105]: Typeface specimen
            - paragraph [ref=e106]: Which setting keeps the decimal points aligned?
            - paragraph [ref=e107]: Set 11.00 and 88.00 in two price rows. Compare proportional and tabular figures.
            - generic [ref=e108]:
              - link "Open source" [ref=e109] [cursor=pointer]:
                - /url: https://rsms.me/inter/
                - text: Open source
                - generic [aria-hidden] [ref=e110]: ↗
              - button "Try in Practice Space" [ref=e111] [cursor=pointer]
        - listitem [ref=e112]:
          - generic [ref=e113]: "03"
          - generic [ref=e114]:
            - generic [ref=e115]:
              - heading "Hyphens and dashes" [level=2] [ref=e116]
              - generic [ref=e117]: Matthew Butterick
            - generic [ref=e118]:
              - generic [ref=e119]: English
              - generic [ref=e120]: Typography reference
            - paragraph [ref=e121]: Which mark expresses a range, a compound or a break?
            - paragraph [ref=e122]: Set “after-party”, “7–9 pm” and “Tonight — live”. Name the job each mark performs.
            - generic [ref=e123]:
              - link "Open source" [ref=e124] [cursor=pointer]:
                - /url: https://practicaltypography.com/hyphens-and-dashes.html
                - text: Open source
                - generic [aria-hidden] [ref=e125]: ↗
              - button "Try in Practice Space" [ref=e126] [cursor=pointer]
        - listitem [ref=e127]:
          - generic [ref=e128]: "04"
          - generic [ref=e129]:
            - generic [ref=e130]:
              - heading "Space Type Generator" [level=2] [ref=e131]
              - generic [ref=e132]: Kiel Mutschelknaus
            - generic [ref=e133]:
              - generic [ref=e134]: English
              - generic [ref=e135]: Interactive type tool
            - paragraph [ref=e136]: At what viewing angle does a letter first disappear?
            - paragraph [ref=e137]: Wrap WAVE around a cylinder, then a ribbon. Find the viewing angle where a letter first disappears.
            - generic [ref=e138]:
              - link "Open source" [ref=e139] [cursor=pointer]:
                - /url: https://spacetypegenerator.com/
                - text: Open source
                - generic [aria-hidden] [ref=e140]: ↗
              - button "Try in Practice Space" [ref=e141] [cursor=pointer]
      - region "Try these families" [ref=e142]:
        - generic [ref=e143]:
          - paragraph [ref=e144]: FONT STRIP
          - heading "Try these families" [level=2] [ref=e145]
        - generic [ref=e146]:
          - link "Bodoni Moda ↗" [ref=e147] [cursor=pointer]:
            - /url: https://fonts.google.com/specimen/Bodoni+Moda
            - text: Bodoni Moda
            - generic [ref=e148]: ↗
          - link "Inter ↗" [ref=e149] [cursor=pointer]:
            - /url: https://fonts.google.com/specimen/Inter
            - text: Inter
            - generic [ref=e150]: ↗
          - link "Roboto Flex ↗" [ref=e151] [cursor=pointer]:
            - /url: https://fonts.google.com/specimen/Roboto+Flex
            - text: Roboto Flex
            - generic [ref=e152]: ↗
      - region "Poster at two sizes" [ref=e153]:
        - generic [ref=e154]:
          - paragraph [ref=e155]: HANDS-ON BRIEF
          - heading "Poster at two sizes" [level=2] [ref=e156]
        - list [ref=e157]:
          - listitem [ref=e158]: Make a concert poster with WAVE and “Doors 7–9 pm”. Compare the title at poster and phone sizes. Move the wave crest across the V and save the last version that still reads at a glance.
          - listitem [ref=e159]: Include one close-up of the pair you adjusted and one small full composition.
        - button "Open the exercise" [ref=e160] [cursor=pointer]
```

# Test source

```ts
  52  |   const ringSizes = await page.evaluate(() => {
  53  |     const measure = (selector: string) => {
  54  |       const el = document.querySelector(`${selector} .proof-ring`);
  55  |       if (!el) return null;
  56  |       const rect = el.getBoundingClientRect();
  57  |       return { w: rect.width, h: rect.height };
  58  |     };
  59  |     return {
  60  |       s64a: measure('.seal-stamp[data-size="64"]:nth-child(1)'),
  61  |       s64b: measure('.seal-stamp[data-size="64"]:nth-child(2)'),
  62  |       s240a: measure('.seal-stamp[data-size="240"]:nth-child(1)'),
  63  |       s240b: measure('.seal-stamp[data-size="240"]:nth-child(2)'),
  64  |     };
  65  |   });
  66  |   expect(ringSizes.s64a).not.toBeNull();
  67  |   expect(ringSizes.s64b).not.toBeNull();
  68  |   expect(ringSizes.s240a).not.toBeNull();
  69  |   expect(ringSizes.s240b).not.toBeNull();
  70  |   expect(Math.abs(ringSizes.s64a!.w - 64)).toBeLessThanOrEqual(1);
  71  |   expect(Math.abs(ringSizes.s64b!.w - 64)).toBeLessThanOrEqual(1);
  72  |   expect(Math.abs(ringSizes.s64a!.w - ringSizes.s64b!.w)).toBeLessThanOrEqual(1);
  73  |   expect(Math.abs(ringSizes.s240a!.w - 240)).toBeLessThanOrEqual(1);
  74  |   expect(Math.abs(ringSizes.s240b!.w - 240)).toBeLessThanOrEqual(1);
  75  |   expect(Math.abs(ringSizes.s240a!.w - ringSizes.s240b!.w)).toBeLessThanOrEqual(1);
  76  | 
  77  |   // Scrubbing B 75 -> 55 moves only B
  78  |   const beforeA = await page.locator('#proof-a svg .proof-outline').first().getAttribute('d');
  79  |   const beforeB = await page.locator('#proof-b svg .proof-outline').first().getAttribute('d');
  80  |   await page.locator('#seal-radius').fill('55');
  81  |   await expect(page.locator('.stage-radius-val')).toHaveText('55');
  82  |   const afterA = await page.locator('#proof-a svg .proof-outline').first().getAttribute('d');
  83  |   const afterB = await page.locator('#proof-b svg .proof-outline').first().getAttribute('d');
  84  |   expect(afterA).toBe(beforeA);
  85  |   expect(afterB).not.toBe(beforeB);
  86  | 
  87  |   // Overlay: artwork only + one A/B legend, no duplicate captions
  88  |   await page.getByRole('button', { name: 'Overlay' }).click();
  89  |   await expect(page.locator('.stage-legend')).toHaveCount(1);
  90  |   await expect(page.locator('.stage-comparison .proof-caption')).toHaveCount(0);
  91  | 
  92  |   // Example critique exact + blind mode hides values and critique until reveal
  93  |   const exampleNote = page.locator('.seal-example-note');
  94  |   await expect(exampleNote).toHaveText(
  95  |     'Example observation — I can distinguish the sukūn above و more easily in the second seal.'
  96  |   );
  97  |   await page.getByLabel('Hide A / B labels (blind test)').check();
  98  |   await expect(page.locator('.studio-workspace')).toHaveAttribute('data-blind', 'true');
  99  |   await expect(exampleNote).toHaveCount(0);
  100 |   await page.getByLabel('Hide A / B labels (blind test)').uncheck();
  101 |   await expect(exampleNote).toBeVisible();
  102 |   if (isMobile) {
  103 |     await page.getByRole('button', { name: 'B', exact: true }).click();
  104 |   }
  105 | });
  106 | 
  107 | test('5: /mix gate sign keeps B-12 -> under cover/swap and 320px narrow tests stay intact', async ({ page }) => {
  108 |   await page.goto('/mix');
  109 |   const gateSvg = page.locator('.mix-sign-study svg[data-ready="true"]').first();
  110 |   await expect(gateSvg).toBeVisible({ timeout: 15_000 });
  111 | 
  112 |   const coverBtn = page.getByRole('button', { name: 'Cover one script' });
  113 |   for (let i = 0; i < 3; i++) {
  114 |     await coverBtn.click();
  115 |     await expect(gateSvg).toHaveAttribute('aria-label', /B-12 →/);
  116 |     await expect(gateSvg.locator('text', { hasText: 'B-12 →' })).toBeVisible();
  117 |   }
  118 |   await page.getByRole('button', { name: /Swap language order/ }).click();
  119 |   await expect(gateSvg).toHaveAttribute('aria-label', /B-12 →/);
  120 |   await expect(gateSvg.locator('text', { hasText: 'B-12 →' })).toBeVisible();
  121 | 
  122 |   // Narrow tests at 320px
  123 |   await page.setViewportSize({ width: 320, height: 812 });
  124 |   const narrow = page.locator('.lesson-narrow-tests');
  125 |   const text = await narrow.innerText();
  126 |   expect(text).toContain('Where is gate (B-12)?');
  127 |   expect(text).toContain('أين البوابة (B-12)؟');
  128 |   const lineHeights = await narrow.locator('> div').evaluateAll((els) =>
  129 |     els.map((el) => {
  130 |       const style = getComputedStyle(el);
  131 |       return { display: style.display, lines: el.getClientRects().length };
  132 |     })
  133 |   );
  134 |   for (const item of lineHeights) {
  135 |     expect(item.display).not.toBe('grid');
  136 |   }
  137 | });
  138 | 
  139 | test('6: /en WAVE alone, same scale, straight and crest, movable crest, WA/AV/VE prompt', async ({ page }) => {
  140 |   await page.goto('/en');
  141 |   const study = page.locator('.lesson-study');
  142 |   await expect(study).toContainText('Move the crest across the V. Compare WA, AV and VE before choosing a saved version.');
  143 |   const svgs = study.locator('svg[data-ready="true"]');
  144 |   await expect(svgs).toHaveCount(2, { timeout: 15_000 });
  145 |   await expect(svgs.nth(0)).toHaveAttribute('aria-label', 'WAVE');
  146 |   await expect(svgs.nth(1)).toHaveAttribute('aria-label', 'WAVE');
  147 | 
  148 |   const beforeCrest = await svgs.nth(1).locator('.proof-outline').first().getAttribute('d');
  149 |   const slider = study.locator('input[type="range"]');
  150 |   await slider.fill('75');
  151 |   const afterCrest = await svgs.nth(1).locator('.proof-outline').first().getAttribute('d');
> 152 |   expect(afterCrest).not.toBe(beforeCrest);
      |                          ^ Error: expect(received).not.toBe(expected) // Object.is equality
  153 | });
  154 | 
  155 | test('7: /ar 4 enlarged cards with single highlight, two vocalised lines, Noto Naskh Arabic arc brief', async ({ page }) => {
  156 |   await page.goto('/ar');
  157 |   const cards = page.locator('.lesson-contexts svg[data-ready="true"]');
  158 |   await expect(cards).toHaveCount(4, { timeout: 15_000 });
  159 |   for (let i = 0; i < 4; i++) {
  160 |     await expect(cards.nth(i).locator('.proof-highlight')).toHaveCount(1);
  161 |   }
  162 | 
  163 |   // Line-spacing preset loads two vocalised lines
  164 |   await page.locator('[data-lesson="ar-digital-type"] [data-launch="ar-digital-type"]').click();
  165 |   await expect(page).toHaveURL(/\/lab$/);
  166 |   await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  167 |   const leadingVal = await page.locator('#proof-b svg').getAttribute('aria-label');
  168 |   expect(leadingVal).toContain('نَسِيمُ البَحْرِ');
  169 |   expect(leadingVal).toContain('مَوْجَةٌ هَادِئَةٌ');
  170 | 
  171 |   // Noto Naskh Arabic loaded for the نسخ arc brief
  172 |   await page.goto('/ar');
  173 |   await page.locator('[data-launch="brief-ar"]').click();
  174 |   await expect(page).toHaveURL(/\/lab$/);
  175 |   await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  176 |   await expect(page.locator('.app-shell')).toContainText(/Noto Naskh Arabic|قوس|Arc/i);
  177 | });
  178 | 
  179 | test('8 & 12: phone 375x812 & desktop 1280x720 workspace layout + evidence screenshots', async ({ page, isMobile }) => {
  180 |   await page.goto('/lab');
  181 |   await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  182 | 
  183 |   if (isMobile) {
  184 |     await expect(page.locator('.studio-workspace')).toHaveAttribute('data-view', 'single');
  185 |     await expect(page.locator('.studio-workspace')).toHaveAttribute('data-side', 'b');
  186 |     await expect(page.locator('#proof-b')).toBeVisible();
  187 |     await expect(page.locator('#proof-a')).toBeHidden();
  188 |     const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  189 |     expect(overflow).toBe(false);
  190 |     await page.screenshot({ path: join(evidenceDir, 'mobile-375x812-lab.png'), fullPage: false });
  191 | 
  192 |     // Working proof stays visible while controls drawer is open
  193 |     await page.getByRole('button', { name: 'Controls' }).click();
  194 |     await expect(page.getByRole('dialog')).toBeVisible();
  195 |     await expect(page.locator('#proof-b')).toBeVisible();
  196 |     await page.screenshot({ path: join(evidenceDir, 'mobile-375x812-controls.png'), fullPage: false });
  197 |     await page.keyboard.press('Escape');
  198 |   } else {
  199 |     await expect(page.locator('.studio-active-script')).toHaveCount(1);
  200 |     await expect(page.locator('.studio-workspace')).toHaveAttribute('data-view', 'split');
  201 |     await page.screenshot({ path: join(evidenceDir, 'desktop-1280x720-lab.png'), fullPage: false });
  202 | 
  203 |     await page.getByRole('button', { name: 'Hide inspector' }).click();
  204 |     await expect(page.locator('.studio-workspace')).toHaveAttribute('data-inspector-collapsed', 'true');
  205 |     await expect(page.locator('aside.inspector')).toHaveCount(0);
  206 |     await page.getByRole('button', { name: 'Show inspector' }).click();
  207 |     await expect(page.locator('aside.inspector')).toBeVisible();
  208 |   }
  209 | });
  210 | 
  211 | test('9: lesson open and back focus handoff', async ({ page, isMobile }) => {
  212 |   test.skip(isMobile, 'Focus target inside rail is closed on mobile initial load');
  213 |   await page.goto('/en');
  214 |   const launch = page.locator('[data-launch="en-kern"]');
  215 |   await launch.click();
  216 |   await expect(page).toHaveURL(/\/lab$/);
  217 |   await expect(page.locator('#ctl-pairs [data-focus-target], #ctl-pairs input, #ctl-pairs button').first()).toBeFocused();
  218 |   await page.getByRole('button', { name: 'Back to resource' }).click();
  219 |   await expect(page).toHaveURL(/\/en$/);
  220 |   await expect(page.locator('[data-launch="en-kern"]')).toBeFocused();
  221 | });
  222 | 
  223 | test('10: tatweel preservation, live guides, PNG export (3 modes), failure after Undo, JSON round-trip', async ({ page, isMobile }) => {
  224 |   test.skip(isMobile, 'Desktop covers full studio export and round-trip');
  225 |   await page.goto('/lab');
  226 |   await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  227 | 
  228 |   // Tatweel preservation + reset
  229 |   await page.getByRole('button', { name: 'العربية', exact: true }).click();
  230 |   await page.getByRole('tab', { name: /تحرير|Edit/ }).click();
  231 |   const textInput = page.locator('#ctl-text');
  232 |   await textInput.fill('مـرحبا');
  233 |   const elongInput = page.locator('#ctl-elongation input[type="number"]');
  234 |   await elongInput.fill('2');
  235 |   await elongInput.press('Enter');
  236 |   await expect(textInput).not.toHaveValue('مـرحبا');
  237 |   await page.locator('#ctl-elongation .ctl-reset').first().click();
  238 |   await expect(textInput).toHaveValue('مـرحبا');
  239 | 
  240 |   // Guides test
  241 |   await page.locator('details.stage-tools summary').click();
  242 |   await page.getByRole('button', { name: /خط الأساس|Baseline/ }).click();
  243 |   const guideBefore = await page.locator('#proof-b svg [data-guide="baseline"]').first().getAttribute('d');
  244 |   await page.locator('#ctl-size input[type="number"]').fill('80');
  245 |   await page.locator('#ctl-size input[type="number"]').press('Enter');
  246 |   const guideAfter = await page.locator('#proof-b svg [data-guide="baseline"]').first().getAttribute('d');
  247 |   expect(guideAfter).not.toBe(guideBefore);
  248 | 
  249 |   // Marked failure survives Undo and shows changed value
  250 |   await page.getByRole('tab', { name: /المعالجات|Treatments/ }).click();
  251 |   await page.locator('[data-fx="wave"]').click();
  252 |   await page.locator('#ctl-amplitude input[type="number"]').fill('30');
```