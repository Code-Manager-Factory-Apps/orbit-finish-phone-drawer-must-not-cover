# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: corrections.spec.ts >> 3-4: seal geometry, 64/240 ring sizes, scrub B only, overlay legend and blind mode
- Location: tests/corrections.spec.ts:42:1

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
      - /url: ""
    - navigation "Primary navigation" [ref=e13]:
      - link "01 English Resources" [ref=e14] [cursor=pointer]:
        - /url: /en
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
        - /url: ""
        - generic [ref=e24]: "04"
        - generic [ref=e25]: Practice Space | مساحة التدريب
  - main [ref=e26]:
    - generic [ref=e27]:
      - generic [ref=e28]:
        - generic [ref=e29]:
          - group "Practice mode" [ref=e30]:
            - button "English" [ref=e31] [cursor=pointer]
            - button "العربية" [ref=e32] [cursor=pointer]
            - button "Mixed" [pressed] [ref=e33] [cursor=pointer]
          - generic [ref=e34]:
            - text: Active script
            - combobox "Active script" [ref=e35]:
              - option "English" [selected]
              - option "العربية"
          - button "Blank canvas" [ref=e36] [cursor=pointer]
          - button "Circular Wordmark" [ref=e37] [cursor=pointer]
        - generic [ref=e38]:
          - group "Comparison view" [ref=e39]:
            - button "B" [pressed] [ref=e40] [cursor=pointer]
            - button "A" [ref=e41] [cursor=pointer]
            - button "Split" [ref=e42] [cursor=pointer]
            - button "Overlay" [ref=e43] [cursor=pointer]
          - group "Zoom" [ref=e44]:
            - slider "Zoom" [ref=e46]: "1"
            - generic [ref=e47]: 100%
            - button "Fit 100%" [ref=e48] [cursor=pointer]
      - region "Comparison view" [ref=e50]:
        - generic [ref=e51]:
          - generic [ref=e52]:
            - generic [ref=e53]: Radius
            - slider "Radius" [active] [ref=e54]: "55"
            - status [ref=e55]: "55"
            - paragraph [ref=e56]: Move B from 75 toward 55. Where do the marks or letters first become hard to distinguish?
          - group [ref=e57]:
            - generic "Guides & tools +" [ref=e58] [cursor=pointer]
        - generic [ref=e59]:
          - figure "A — Pinned proof":
            - generic:
              - region "Typography proof":
                - img "WAVE · مَوْجَة":
                  - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans.": 4 coverage / clipping warnings
                - list:
                  - listitem: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                  - listitem: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                  - listitem: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                  - listitem: Missing glyph for "E" (U+0045) in IBM Plex Sans.
          - figure "B — Working proof" [ref=e60]:
            - region "Typography proof" [ref=e63]:
              - img "WAVE · مَوْجَة" [ref=e64]:
                - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e79]: 4 coverage / clipping warnings
              - list [ref=e81]:
                - listitem [ref=e82]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                - listitem [ref=e83]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                - listitem [ref=e84]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                - listitem [ref=e85]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
        - region "Featured exercise — The Circular Wordmark" [ref=e86]:
          - generic [ref=e87]:
            - generic [ref=e88]:
              - heading "Featured exercise — The Circular Wordmark" [level=3] [ref=e89]
              - paragraph [ref=e90]: Which version preserves the vowel marks, the opening of the A and comfortable space at the rim?
            - generic [ref=e91] [cursor=pointer]:
              - checkbox "Hide A / B labels (blind test)" [ref=e92]
              - generic [ref=e93]: Hide A / B labels (blind test)
          - generic [ref=e94]:
            - generic [ref=e95]:
              - generic [ref=e96]:
                - generic [ref=e97]: A — Pinned proof · 64 px
                - region "Typography proof" [ref=e99]:
                  - img "WAVE · مَوْجَة" [ref=e100]:
                    - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e115]: 4 coverage / clipping warnings
                  - list [ref=e117]:
                    - listitem [ref=e118]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                    - listitem [ref=e119]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                    - listitem [ref=e120]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                    - listitem [ref=e121]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
              - generic [ref=e122]:
                - generic [ref=e123]: B — Working proof · 64 px
                - region "Typography proof" [ref=e125]:
                  - img "WAVE · مَوْجَة" [ref=e126]:
                    - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e141]: 4 coverage / clipping warnings
                  - list [ref=e143]:
                    - listitem [ref=e144]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                    - listitem [ref=e145]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                    - listitem [ref=e146]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                    - listitem [ref=e147]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
            - generic [ref=e148]:
              - generic [ref=e149]:
                - generic [ref=e150]: A — Pinned proof · 240 px
                - region "Typography proof" [ref=e152]:
                  - img "WAVE · مَوْجَة" [ref=e153]:
                    - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e168]: 4 coverage / clipping warnings
                  - list [ref=e170]:
                    - listitem [ref=e171]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                    - listitem [ref=e172]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                    - listitem [ref=e173]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                    - listitem [ref=e174]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
              - generic [ref=e175]:
                - generic [ref=e176]: B — Working proof · 240 px
                - region "Typography proof" [ref=e178]:
                  - img "WAVE · مَوْجَة" [ref=e179]:
                    - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e194]: 4 coverage / clipping warnings
                  - list [ref=e196]:
                    - listitem [ref=e197]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                    - listitem [ref=e198]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                    - listitem [ref=e199]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                    - listitem [ref=e200]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
          - paragraph [ref=e201]: Example observation — I can distinguish the sukūn above و more easily in the second seal.
      - generic [ref=e202]:
        - button "Controls" [ref=e203] [cursor=pointer]
        - button "Glyphs & Fonts" [ref=e204] [cursor=pointer]
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test';
  2   | import { mkdirSync } from 'node:fs';
  3   | import { join } from 'node:path';
  4   | 
  5   | const evidenceDir = join(process.cwd(), 'test-results', 'evidence');
  6   | 
  7   | test.beforeAll(() => {
  8   |   mkdirSync(evidenceDir, { recursive: true });
  9   | });
  10  | 
  11  | test('1-2: banned strings absent and Arabic copy table restored', async ({ page }) => {
  12  |   await page.goto('/en');
  13  |   const enText = await page.evaluate(() => document.body.innerText);
  14  |   expect(enText).not.toContain('HTTP 200');
  15  |   expect(enText).not.toContain('HEAD');
  16  |   const enStudyText = await page.locator('.lesson-study').innerText();
  17  |   expect(enStudyText).not.toContain('WAVE · Doors 7–9 pm');
  18  | 
  19  |   await page.goto('/mix');
  20  |   const mixText = await page.evaluate(() => document.body.innerText);
  21  |   expect(mixText).not.toContain('HTTP 200');
  22  |   expect(mixText).not.toContain('HEAD');
  23  | 
  24  |   await page.goto('/ar');
  25  |   const arText = await page.evaluate(() => document.body.innerText);
  26  |   for (const banned of ['HTTP 200', 'HEAD', 'FIELD NOTES', 'FONT STRIP', 'دراسة رسمية']) {
  27  |     expect(arText).not.toContain(banned);
  28  |   }
  29  |   for (const required of [
  30  |     'ملاحظات الدرس',
  31  |     'الدرس الثاني من ثلاثة',
  32  |     'أربعة مراجع',
  33  |     'خطوط للتجربة',
  34  |     'دراسة تحليلية',
  35  |     'كم تحتاج الحركات من مساحة فوق السطر وتحته؟',
  36  |     'تتبّعي مواضع دخول الخط إلى الميم وخروجه منها',
  37  |   ]) {
  38  |     expect(arText).toContain(required);
  39  |   }
  40  | });
  41  | 
  42  | test('3-4: seal geometry, 64/240 ring sizes, scrub B only, overlay legend and blind mode', async ({ page, isMobile }) => {
  43  |   await page.goto('/lab');
  44  |   await expect(page.locator('.proof-card svg[data-ready="true"]')).toHaveCount(2, { timeout: 15_000 });
  45  | 
  46  |   // Radius prompt text exact
  47  |   await expect(page.locator('.stage-radius-prompt')).toContainText(
  48  |     'Move B from 75 toward 55. Where do the marks or letters first become hard to distinguish?'
  49  |   );
  50  | 
  51  |   // Measure 64 and 240 ring diameters within +-1 CSS px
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
> 85  |   expect(afterB).not.toBe(beforeB);
      |                      ^ Error: expect(received).not.toBe(expected) // Object.is equality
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
  152 |   expect(afterCrest).not.toBe(beforeCrest);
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
```