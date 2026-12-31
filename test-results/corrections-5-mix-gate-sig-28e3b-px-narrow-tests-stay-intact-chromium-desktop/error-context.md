# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: corrections.spec.ts >> 5: /mix gate sign keeps B-12 -> under cover/swap and 320px narrow tests stay intact
- Location: tests/corrections.spec.ts:107:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.mix-sign-study svg[data-ready="true"]').first().locator('text').filter({ hasText: 'B-12 →' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.mix-sign-study svg[data-ready="true"]').first().locator('text').filter({ hasText: 'B-12 →' }) with timeout 5000ms
  - waiting for locator('.mix-sign-study svg[data-ready="true"]').first().locator('text').filter({ hasText: 'B-12 →' })

```

```yaml
- link "Skip to main content":
  - /url: "#page"
- banner:
  - link "ORBIT | مَدَار":
    - /url: /lab
    - text: ORBITمَدَار
  - navigation "Primary navigation":
    - link "01 English Resources":
      - /url: /en
    - link "02 مراجع الحروف العربية":
      - /url: /ar
    - link "03 English + العربية":
      - /url: /mix
    - link "04 Practice Space | مساحة التدريب":
      - /url: /lab
- main:
  - region "English + العربية":
    - paragraph: ORBIT / مَدَار · FIELD NOTES
    - heading "English + العربية" [level=1]
    - text: 03 / 03
    - region "Typography proof":
      - img "Gate · بوابة · B-12 →": 10 coverage / clipping warnings
      - list:
        - listitem: Missing glyph for "G" (U+0047) in IBM Plex Sans.
        - listitem: Missing glyph for "a" (U+0061) in IBM Plex Sans.
        - listitem: Missing glyph for "t" (U+0074) in IBM Plex Sans.
        - listitem: Missing glyph for "e" (U+0065) in IBM Plex Sans.
        - listitem: Missing glyph for "B" (U+0042) in Inter.
        - listitem: Missing glyph for "-" (U+002D) in Inter.
        - listitem: Missing glyph for "1" (U+0031) in Inter.
        - listitem: Missing glyph for "2" (U+0032) in Inter.
        - listitem: Missing glyph for " " (U+0020) in Inter.
        - listitem: Missing glyph for "→" (U+2192) in Inter.
    - text: EDITABLE SPECIMEN / عيّنة قابلة للتحرير
    - button "Try this brief in Practice Space"
    - region "Editable bilingual sign":
      - paragraph: 03 / ONE SIGN, TWO READINGS
      - heading "Gate · بوابة · B-12 right-pointing destination arrow" [level=2]: Gate · بوابة · B-12 →
      - text: Viewing distance
      - slider "Viewing distance": "1"
      - region "Typography proof":
        - img "Gate · B-12 →": 10 coverage / clipping warnings
        - list:
          - listitem: Missing glyph for "G" (U+0047) in IBM Plex Sans.
          - listitem: Missing glyph for "a" (U+0061) in IBM Plex Sans.
          - listitem: Missing glyph for "t" (U+0074) in IBM Plex Sans.
          - listitem: Missing glyph for "e" (U+0065) in IBM Plex Sans.
          - listitem: Missing glyph for "B" (U+0042) in Inter.
          - listitem: Missing glyph for "-" (U+002D) in Inter.
          - listitem: Missing glyph for "1" (U+0031) in Inter.
          - listitem: Missing glyph for "2" (U+0032) in Inter.
          - listitem: Missing glyph for " " (U+0020) in Inter.
          - listitem: Missing glyph for "→" (U+2192) in Inter.
      - text: Inline mixed text
      - textbox "Inline mixed text": Gate · بوابة · B-12 →
      - group "English · IBM Plex Sans":
        - text: English · IBM Plex Sans English text
        - textbox "English text": Gate
        - text: Weight
        - slider "English weight": "500"
        - text: Size
        - slider "English size": "56"
        - text: Leading
        - slider "English leading": "1.25"
        - text: Baseline
        - slider "English baseline": "0"
      - group "العربية · IBM Plex Sans Arabic":
        - text: العربية · IBM Plex Sans Arabic النص العربي
        - textbox "Arabic text": بوابة
        - text: الوزن
        - slider "Arabic weight": "500"
        - text: الحجم
        - slider "Arabic size": "54"
        - text: تباعد السطر
        - slider "Arabic leading": "1.25"
        - text: خط الأساس
        - slider "Arabic baseline": "0"
      - button "Swap language order · ترتيب اللغتين"
      - button "Cover one script" [pressed]
      - text: Where is gate (B-12)? أين البوابة (B-12)؟ Read and copy the English question first, then the Arabic question.
    - text: Selected references 04 SOURCES
    - list:
      - listitem:
        - text: "01"
        - heading "Arabic Type Anatomy & Typographic Terms" [level=2]
        - text: 29LT English + العربية مقال / Article
        - paragraph: What gives each script its apparent size?
        - paragraph: ما الذي يمنح كل خط حجمه البصري؟
        - paragraph: Compare the Latin x-height with the levels that give an Arabic word its apparent size.
        - paragraph: قارني ارتفاع الحروف اللاتينية الصغيرة بمستويات الحروف العربية وحدّدي ما يؤثر في الحجم البصري.
        - link "Open source":
          - /url: https://blog.29lt.com/2015/07/30/arabic-type-anatomy-typographic-terms/
        - button "Try in Practice Space"
      - listitem:
        - text: "02"
        - heading "Aisha" [level=2]
        - text: Titus Nemeth English + العربية Typeface project
        - paragraph: Which visual quality do the two scripts share?
        - paragraph: ما الصفة البصرية المشتركة بين الخطين؟
        - paragraph: Find one shared quality in the two scripts. Recreate it with another font pair.
        - paragraph: اختاري صفة بصرية مشتركة بين الخطين وجرّبي تحقيقها بزوج آخر.
        - link "Open source":
          - /url: https://tntypography.eu/projects/aisha/
        - button "Try in Practice Space"
      - listitem:
        - text: "03"
        - heading "Dubai RTA corporate typeface" [level=2]
        - text: 29LT English + العربية هوية مؤسسية / Identity case study
        - paragraph: Can you still find the destination with one language hidden?
        - paragraph: هل تبقى الوجهة واضحة عند إخفاء إحدى اللغتين؟
        - paragraph: Hide one language on a sign. Can you still tell where to go?
        - paragraph: غطّي إحدى اللغتين. هل ما زالت الوجهة واضحة؟
        - link "Open source":
          - /url: https://blog.29lt.com/2016/11/13/rta-dubai-corporate-typeface/
        - button "Try in Practice Space"
      - listitem:
        - text: "04"
        - heading "Inline bidirectional examples" [level=2]
        - text: W3C English + العربية Markup reference
        - paragraph: Where do the code, punctuation and question marks land?
        - paragraph: أين تظهر الشفرة وعلامات الترقيم والاستفهام؟
        - paragraph: Use examples 2 and 6 to check numbers and punctuation across a change of direction.
        - paragraph: اختبري موضع الأرقام وعلامات الترقيم عند تغيّر اتجاه الكتابة.
        - link "Open source":
          - /url: https://www.w3.org/International/articles/inline-bidi-markup/bidi_examples.en.html
        - button "Try in Practice Space"
    - region "Try these families":
      - paragraph: FONT STRIP
      - heading "Try these families" [level=2]
      - link "IBM Plex Sans ↗":
        - /url: https://fonts.google.com/specimen/IBM+Plex+Sans
      - link "IBM Plex Sans Arabic ↗":
        - /url: https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic
    - region "One sign, two readings | لوحة واحدة بقراءتين":
      - paragraph: HANDS-ON BRIEF
      - heading "One sign, two readings | لوحة واحدة بقراءتين" [level=2]
      - list:
        - listitem: One sign, two readings | لوحة واحدة بقراءتين
        - listitem: Build two versions of a sign with “Gate”, «بوابة», B-12 and a right-pointing arrow. Swap the language order while preserving the physical direction. Start with IBM Plex Sans and IBM Plex Sans Arabic. Test at a distance.
        - listitem: Cover one script and ask for the gate code and direction. Keep B-12 isolated as a left-to-right run; check parentheses, hyphen, question marks, wrapping and copy/paste order.
      - button "Open the exercise"
```

# Test source

```ts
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
> 116 |     await expect(gateSvg.locator('text', { hasText: 'B-12 →' })).toBeVisible();
      |                                                                  ^ Error: expect(locator).toBeVisible() failed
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
```