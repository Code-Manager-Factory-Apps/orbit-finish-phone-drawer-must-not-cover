# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: corrections.spec.ts >> 8 & 12: phone 375x812 & desktop 1280x720 workspace layout + evidence screenshots
- Location: tests/corrections.spec.ts:179:1

# Error details

```
Error: expect(locator).toBeHidden() failed

Locator:  locator('#proof-a')
Expected: hidden
Received: visible
Timeout:  5000ms

Call log:
  - Expect "toBeHidden" locator('#proof-a') with timeout 5000ms
  - waiting for locator('#proof-a')
    14 × locator resolved to <figure id="proof-a" data-proof="a" class="proof-card">…</figure>
       - unexpected value "visible"

```

```yaml
- figure "A — Pinned proof":
  - text: A — Pinned proof
  - region "Typography proof"
```

# Test source

```ts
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
  186 |     await expect(page.locator('#proof-b')).toBeVisible();
> 187 |     await expect(page.locator('#proof-a')).toBeHidden();
      |                                            ^ Error: expect(locator).toBeHidden() failed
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
  253 |   await page.locator('#ctl-amplitude input[type="number"]').press('Enter');
  254 |   await page.getByRole('button', { name: /تحديد أول خلل|Mark first failure/ }).click();
  255 |   await expect(page.locator('.stage-failure-bar')).toBeVisible();
  256 |   await page.getByRole('button', { name: /تراجع|Undo/ }).click();
  257 |   await expect(page.locator('.stage-failure-bar')).toBeVisible();
  258 | 
  259 |   // PNG export across Split, Single, Overlay
  260 |   await page.getByRole('tab', { name: /الحفظ والتصدير|Save & Export/ }).click();
  261 |   for (const viewBtn of ['Split', 'B', 'Overlay']) {
  262 |     if (viewBtn === 'Split') await page.getByRole('button', { name: 'Split', exact: true }).click();
  263 |     else if (viewBtn === 'B') await page.getByRole('button', { name: 'B', exact: true }).click();
  264 |     else await page.getByRole('button', { name: /Overlay|تراكب/ }).click();
  265 |     const dlPromise = page.waitForEvent('download');
  266 |     await page.getByRole('button', { name: /Export PNG|تصدير PNG/ }).click();
  267 |     const dl = await dlPromise;
  268 |     expect(dl.suggestedFilename()).toMatch(/\.png$/);
  269 |   }
  270 | });
  271 | 
```