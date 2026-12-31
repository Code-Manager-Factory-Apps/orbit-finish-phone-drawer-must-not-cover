import { expect, test } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const evidenceDir = join(process.cwd(), 'test-results', 'evidence');

test.beforeAll(() => {
  mkdirSync(evidenceDir, { recursive: true });
});

test('1-2: banned strings absent and Arabic copy table restored', async ({ page }) => {
  await page.goto('/en');
  const enText = await page.evaluate(() => document.body.innerText);
  expect(enText).not.toContain('HTTP 200');
  expect(enText).not.toContain('HEAD');
  const enStudyText = await page.locator('.lesson-study').innerText();
  expect(enStudyText).not.toContain('WAVE · Doors 7–9 pm');

  await page.goto('/mix');
  const mixText = await page.evaluate(() => document.body.innerText);
  expect(mixText).not.toContain('HTTP 200');
  expect(mixText).not.toContain('HEAD');

  await page.goto('/ar');
  const arText = await page.evaluate(() => document.body.innerText);
  for (const banned of ['HTTP 200', 'HEAD', 'FIELD NOTES', 'FONT STRIP', 'دراسة رسمية']) {
    expect(arText).not.toContain(banned);
  }
  for (const required of [
    'ملاحظات الدرس',
    'الدرس الثاني من ثلاثة',
    'أربعة مراجع',
    'خطوط للتجربة',
    'دراسة تحليلية',
    'كم تحتاج الحركات من مساحة فوق السطر وتحته؟',
    'تتبّعي مواضع دخول الخط إلى الميم وخروجه منها',
  ]) {
    expect(arText).toContain(required);
  }
});

test('3-4: seal geometry, 64/240 ring sizes, scrub B only, overlay legend and blind mode', async ({ page, isMobile }) => {
  await page.goto('/lab');
  await expect(page.locator('.proof-card svg[data-ready="true"]')).toHaveCount(2, { timeout: 15_000 });

  // Radius prompt text exact
  await expect(page.locator('.stage-radius-prompt')).toContainText(
    'Move B from 75 toward 55. Where do the marks or letters first become hard to distinguish?'
  );

  // Measure 64 and 240 ring diameters within +-1 CSS px
  const ringSizes = await page.evaluate(() => {
    const measure = (selector: string) => {
      const el = document.querySelector(`${selector} .proof-ring`);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      return { w: rect.width, h: rect.height };
    };
    return {
      s64a: measure('.seal-stamp[data-size="64"]:nth-child(1)'),
      s64b: measure('.seal-stamp[data-size="64"]:nth-child(2)'),
      s240a: measure('.seal-stamp[data-size="240"]:nth-child(1)'),
      s240b: measure('.seal-stamp[data-size="240"]:nth-child(2)'),
    };
  });
  expect(ringSizes.s64a).not.toBeNull();
  expect(ringSizes.s64b).not.toBeNull();
  expect(ringSizes.s240a).not.toBeNull();
  expect(ringSizes.s240b).not.toBeNull();
  expect(Math.abs(ringSizes.s64a!.w - 64)).toBeLessThanOrEqual(1);
  expect(Math.abs(ringSizes.s64b!.w - 64)).toBeLessThanOrEqual(1);
  expect(Math.abs(ringSizes.s64a!.w - ringSizes.s64b!.w)).toBeLessThanOrEqual(1);
  expect(Math.abs(ringSizes.s240a!.w - 240)).toBeLessThanOrEqual(1);
  expect(Math.abs(ringSizes.s240b!.w - 240)).toBeLessThanOrEqual(1);
  expect(Math.abs(ringSizes.s240a!.w - ringSizes.s240b!.w)).toBeLessThanOrEqual(1);

  // Scrubbing B 75 -> 55 moves only B
  const beforeA = await page.locator('#proof-a svg .proof-outline path').first().getAttribute('d');
  const beforeB = await page.locator('#proof-b svg .proof-outline path').first().getAttribute('d');
  expect(beforeA).toMatch(/^M/);
  expect(beforeB).toMatch(/^M/);
  await page.locator('#seal-radius').fill('55');
  await expect(page.locator('.stage-radius-val')).toHaveText('55');
  const afterA = await page.locator('#proof-a svg .proof-outline path').first().getAttribute('d');
  const afterB = await page.locator('#proof-b svg .proof-outline path').first().getAttribute('d');
  expect(afterA).toBe(beforeA);
  expect(afterB).not.toBe(beforeB);
  expect(afterB).toMatch(/^M/);

  // Overlay: artwork only + one A/B legend, no duplicate captions
  await page.getByRole('button', { name: 'Overlay' }).click();
  await expect(page.locator('.stage-legend')).toHaveCount(1);
  await expect(page.locator('.stage-comparison .proof-caption')).toHaveCount(0);

  // Example critique exact + blind mode hides values and critique until reveal
  const exampleNote = page.locator('.seal-example-note');
  await expect(exampleNote).toHaveText(
    'Example observation — I can distinguish the sukūn above و more easily in the second seal.'
  );
  await page.getByLabel('Hide A / B labels (blind test)').check();
  await expect(page.locator('.studio')).toHaveAttribute('data-blind', 'true');
  await expect(page.locator('.studio-workspace')).toHaveAttribute('data-blind', 'true');
  await expect(exampleNote).toHaveCount(0);
  await page.getByLabel('Hide A / B labels (blind test)').uncheck();
  await expect(page.locator('.studio')).toHaveAttribute('data-blind', 'false');
  await expect(exampleNote).toBeVisible();
  if (isMobile) {
    await page.getByRole('button', { name: 'B', exact: true }).click();
  }
});

test('5: /mix gate sign keeps B-12 -> under cover/swap and 320px narrow tests stay intact', async ({ page }) => {
  await page.goto('/mix');
  const gateSvg = page.locator('.mix-sign-study svg[data-ready="true"]').first();
  await expect(gateSvg).toBeVisible({ timeout: 15_000 });

  const coverBtn = page.getByRole('button', { name: 'Cover one script' });
  for (let i = 0; i < 3; i++) {
    await coverBtn.click();
    await expect(gateSvg).toHaveAttribute('aria-label', /B-12 →/);
    const dest = gateSvg.locator("g.proof-destination[aria-label='B-12 →']");
    await expect(dest).toBeVisible();
    await expect(dest.locator('path').first()).toHaveAttribute('d', /^M/);
  }
  await page.getByRole('button', { name: /Swap language order/ }).click();
  await expect(gateSvg).toHaveAttribute('aria-label', /B-12 →/);
  const destAfterSwap = gateSvg.locator("g.proof-destination[aria-label='B-12 →']");
  await expect(destAfterSwap).toBeVisible();
  await expect(destAfterSwap.locator('path').first()).toHaveAttribute('d', /^M/);

  // Narrow tests at 320px
  await page.setViewportSize({ width: 320, height: 812 });
  const narrow = page.locator('.lesson-narrow-tests');
  const text = await narrow.innerText();
  expect(text).toContain('Where is gate (B-12)?');
  expect(text).toContain('أين البوابة (B-12)؟');
  const rowMetrics = await narrow.locator('> div').evaluateAll((els) =>
    els.map((el) => {
      const style = getComputedStyle(el);
      return {
        display: style.display,
        whiteSpace: style.whiteSpace,
        overflow: el.scrollWidth > el.clientWidth,
        height: el.getBoundingClientRect().height,
        lineHeight: parseFloat(style.lineHeight),
      };
    })
  );
  for (const item of rowMetrics) {
    expect(item.display).not.toBe('grid');
    expect(item.whiteSpace).toBe('nowrap');
    expect(item.overflow).toBe(false);
    expect(item.height).toBeLessThanOrEqual(item.lineHeight + 2);
  }
});

test('6: /en WAVE alone, same scale, straight and crest, movable crest, WA/AV/VE prompt', async ({ page }) => {
  await page.goto('/en');
  const study = page.locator('.lesson-study');
  await expect(study).toContainText('Move the crest across the V. Compare WA, AV and VE before choosing a saved version.');
  const svgs = study.locator('svg[data-ready="true"]');
  await expect(svgs).toHaveCount(2, { timeout: 15_000 });
  await expect(svgs.nth(0)).toHaveAttribute('aria-label', 'WAVE');
  await expect(svgs.nth(1)).toHaveAttribute('aria-label', 'WAVE');

  const beforeCrest = await svgs.nth(1).locator('.proof-outline path').first().getAttribute('d');
  expect(beforeCrest).toMatch(/^M/);
  const slider = study.locator('input[type="range"]');
  await slider.fill('75');
  const afterCrest = await svgs.nth(1).locator('.proof-outline path').first().getAttribute('d');
  expect(afterCrest).toMatch(/^M/);
  expect(afterCrest).not.toBe(beforeCrest);
});

test('7: /ar 4 enlarged cards with single highlight, two vocalised lines, Noto Naskh Arabic arc brief', async ({ page }) => {
  await page.goto('/ar');
  const cards = page.locator('.lesson-contexts svg[data-ready="true"]');
  await expect(cards).toHaveCount(4, { timeout: 15_000 });
  for (let i = 0; i < 4; i++) {
    await expect(cards.nth(i).locator('.proof-highlight')).toHaveCount(1);
  }

  // Line-spacing preset loads two vocalised lines
  await page.locator('[data-lesson="ar-digital-type"] [data-launch="ar-digital-type"]').click();
  await expect(page).toHaveURL(/\/lab$/);
  await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  const leadingVal = await page.locator('#proof-b svg').getAttribute('aria-label');
  expect(leadingVal).toContain('نَسِيمُ البَحْرِ');
  expect(leadingVal).toContain('مَوْجَةٌ هَادِئَةٌ');

  // Noto Naskh Arabic loaded for the نسخ arc brief
  await page.goto('/ar');
  await page.locator('[data-launch="brief-ar"]').click();
  await expect(page).toHaveURL(/\/lab$/);
  await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.app-shell')).toContainText(/Noto Naskh Arabic|قوس|Arc/i);
});

test('8 & 12: phone 375x812 & desktop 1280x720 workspace layout + evidence screenshots', async ({ page, isMobile }) => {
  await page.goto('/lab');
  await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });

  if (isMobile) {
    await expect(page.locator('.studio-workspace')).toHaveAttribute('data-view', 'single');
    await expect(page.locator('.studio-workspace')).toHaveAttribute('data-side', 'b');
    await expect(page.locator('#proof-b')).toBeVisible();
    await expect(page.locator('#proof-a')).toBeHidden();
    await expect(page.locator('#proof-b svg .proof-outline path').first()).toHaveAttribute('d', /^M/);
    await expect(page.locator('details.stage-tools')).not.toHaveAttribute('open', '');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
    await page.screenshot({ path: join(evidenceDir, 'mobile-375x812-lab.png'), fullPage: false });

    // Working proof stays visible while nonmodal controls panel is open, dock hidden, and controls tappable
    const controlsBtn = page.getByRole('button', { name: 'Controls' });
    await controlsBtn.click();
    const drawer = page.getByRole('region', { name: 'Controls' });
    await expect(drawer).toBeVisible();
    await expect(drawer).not.toHaveAttribute('aria-modal', 'true');
    await expect(drawer.locator(':focus')).toHaveCount(1);
    await expect(page.locator('.mobile-dock')).toBeHidden();
    await expect(page.locator('#proof-b')).toBeVisible();

    const proofBBox = await page.locator('#proof-b').boundingBox();
    const proofRingBox = await page.locator('#proof-b .proof-ring').boundingBox();
    const drawerBox = await drawer.boundingBox();
    expect(proofBBox).not.toBeNull();
    expect(proofRingBox).not.toBeNull();
    expect(drawerBox).not.toBeNull();
    expect(proofBBox!.y + proofBBox!.height).toBeLessThanOrEqual(drawerBox!.y - 8);
    expect(proofRingBox!.y + proofRingBox!.height).toBeLessThanOrEqual(drawerBox!.y - 8);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);

    await page.screenshot({ path: join(evidenceDir, 'mobile-375x812-controls.png'), fullPage: false });

    const arField = page.locator('#ctl-text-ar');
    await arField.click();
    await arField.fill('بَوَّابَة');
    await expect(page.locator('#proof-b svg')).toHaveAttribute('aria-label', /بَوَّابَة/);
    await page.getByRole('tab', { name: 'Treatments' }).click();
    await page.getByRole('tab', { name: 'Save & Export' }).click();
    await page.getByRole('tab', { name: 'Edit', exact: true }).click();
    await page.locator('#seal-radius').click();
    await page.locator('#seal-radius').fill('60');
    await expect(page.locator('.stage-radius-val')).toHaveText('60');

    await page.locator('aside.rail .drawer-close').click();
    await expect(drawer).toHaveCount(0);
    await expect(page.locator('.mobile-dock')).toBeVisible();
    await expect(controlsBtn).toBeFocused();
  } else {
    await expect(page.locator('.studio-active-script')).toHaveCount(1);
    await expect(page.locator('.studio-workspace')).toHaveAttribute('data-view', 'split');
    await page.screenshot({ path: join(evidenceDir, 'desktop-1280x720-lab.png'), fullPage: false });

    await page.getByRole('button', { name: 'Hide inspector' }).click();
    await expect(page.locator('.studio-workspace')).toHaveAttribute('data-inspector-collapsed', 'true');
    await expect(page.locator('aside.inspector')).toHaveCount(0);
    await page.getByRole('button', { name: 'Show inspector' }).click();
    await expect(page.locator('aside.inspector')).toBeVisible();
  }
});

test('9: lesson open and back focus handoff', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Focus target inside rail is closed on mobile initial load');
  await page.goto('/en');
  const launch = page.locator('[data-launch="en-kern"]');
  await launch.click();
  await expect(page).toHaveURL(/\/lab$/);
  await expect(page.locator('#ctl-pairs [data-focus-target], #ctl-pairs input, #ctl-pairs button').first()).toBeFocused();
  await page.getByRole('button', { name: 'Back to resource' }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator('[data-launch="en-kern"]')).toBeFocused();
});

test('10: tatweel preservation, live guides, PNG export (3 modes), failure after Undo, JSON round-trip', async ({ page, isMobile }, testInfo) => {
  test.skip(isMobile, 'Desktop covers full studio export and round-trip');
  await page.goto('/lab');
  await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });

  // Tatweel preservation + reset
  await page.getByRole('button', { name: 'العربية', exact: true }).click();
  await page.getByRole('tab', { name: /التحرير|Edit/ }).click();
  const textInput = page.locator('#ctl-text');
  await textInput.fill('مـرحبا');
  const elongInput = page.locator('#ctl-elongation input[type="number"]');
  await elongInput.fill('2');
  await elongInput.press('Enter');
  await expect(textInput).not.toHaveValue('مـرحبا');
  await page.locator('#ctl-elongation .ctl-reset').first().click();
  await expect(textInput).toHaveValue('مـرحبا');

  // Guides test
  await page.locator('details.stage-tools summary').click();
  await page.locator('.stage-guides').getByRole('button', { name: /خط الأساس|Baseline/ }).click();
  const guideBefore = await page.locator('#proof-b svg [data-guide="baseline"]').first().getAttribute('d');
  await page.locator('#ctl-size input[type="number"]').fill('80');
  await page.locator('#ctl-size input[type="number"]').press('Enter');
  const guideAfter = await page.locator('#proof-b svg [data-guide="baseline"]').first().getAttribute('d');
  expect(guideAfter).not.toBe(guideBefore);

  // Marked failure survives Undo and shows changed value
  await page.getByRole('tab', { name: /المعالجات|Treatments/ }).click();
  await page.locator('aside.rail button[data-fx="wave"]').click();
  await page.locator('#ctl-amplitude input[type="number"]').fill('30');
  await page.locator('#ctl-amplitude input[type="number"]').press('Enter');
  await page.getByRole('button', { name: 'تحديد أول إخفاق' }).click();
  await expect(page.locator('.stage-failure-bar')).toBeVisible();
  await page.getByRole('button', { name: /تراجع|Undo/ }).click();
  await expect(page.locator('.stage-failure-bar')).toBeVisible();
  await expect(page.locator('.stage-failure-bar')).toContainText(/→ 30/);

  // PNG export across Split, Single, Overlay — verify PNG header, 960x720 4:3 proportions and rendered pixels
  await page.getByRole('tab', { name: /الحفظ والتصدير|Save & Export/ }).click();
  for (const [idx, viewBtn] of ['مقسوم أ / ب', 'مفرد', 'تراكب'].entries()) {
    await page.getByRole('button', { name: viewBtn, exact: true }).click();
    const dlPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'تصدير لوحة PNG' }).click();
    const dl = await dlPromise;
    expect(dl.suggestedFilename()).toMatch(/\.png$/);
    const pngPath = testInfo.outputPath(`export-${idx}.png`);
    await dl.saveAs(pngPath);
    const bytes = readFileSync(pngPath);
    expect(bytes.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    const pngWidth = bytes.readUInt32BE(16);
    const pngHeight = bytes.readUInt32BE(20);
    expect(pngWidth).toBe(960);
    expect(pngHeight).toBe(720);
    expect(pngWidth / pngHeight).toBeCloseTo(4 / 3, 4);
    expect(bytes.byteLength).toBeGreaterThan(2000);
    const pixelStats = await page.evaluate(async (b64) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = () => rej(new Error('decode')); });
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const countInk = (x0: number, x1: number) => {
        const data = ctx.getImageData(x0, 0, x1 - x0, canvas.height).data;
        let dark = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i] < 120 && data[i + 1] < 120 && data[i + 2] < 140) dark++;
        }
        return dark;
      };
      return { w: img.naturalWidth, h: img.naturalHeight, leftInk: countInk(0, 480), rightInk: countInk(480, 960) };
    }, bytes.toString('base64'));
    expect(pixelStats.w).toBe(960);
    expect(pixelStats.h).toBe(720);
    expect(pixelStats.leftInk).toBeGreaterThan(50);
    expect(pixelStats.rightInk).toBeGreaterThan(50);
  }

  // JSON export -> import round-trip + reject malformed import without replacing current pair
  const jsonDlPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'تصدير مشروع JSON' }).click();
  const jsonDl = await jsonDlPromise;
  expect(jsonDl.suggestedFilename()).toMatch(/\.json$/);
  const jsonPath = testInfo.outputPath('roundtrip-project.json');
  await jsonDl.saveAs(jsonPath);

  await page.getByRole('tab', { name: /التحرير|Edit/ }).click();
  await page.locator('#ctl-text').fill('تغيير مؤقت');
  await expect(page.locator('#proof-b svg')).toHaveAttribute('aria-label', /تغيير مؤقت/);

  await page.getByRole('tab', { name: /الحفظ والتصدير|Save & Export/ }).click();
  const badJsonPath = testInfo.outputPath('invalid-mode-only.json');
  writeFileSync(badJsonPath, JSON.stringify({ format: 'orbit-project', version: 1, pair: { a: { mode: 'ar' }, b: { mode: 'ar' }, critique: '' } }));
  await page.locator('.studio-export-actions input[type="file"]').setInputFiles(badJsonPath);
  await expect(page.locator('.studio-feedback.is-error')).toBeVisible();
  await expect(page.locator('#proof-b svg')).toHaveAttribute('aria-label', /تغيير مؤقت/);

  await page.locator('.studio-export-actions input[type="file"]').setInputFiles(jsonPath);
  await expect(page.getByRole('status').first()).toContainText(/تم استيراد ملف JSON/);
  await expect(page.locator('#proof-b svg')).toHaveAttribute('aria-label', /مـرحبا/);
});
