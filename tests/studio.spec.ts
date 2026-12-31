import { expect, test } from '@playwright/test';

test('studio comparison, treatment controls, history, seal and local exports work', async ({ page, isMobile }) => {
  await page.goto('/lab');
  const proofB = page.locator('#proof-b');
  await expect(proofB.locator('svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  if (isMobile) {
    await page.getByRole('button', { name: 'Controls' }).click();
  }
  await page.getByRole('tab', { name: 'Treatments' }).click();
  for (const fx of ['straight', 'diagonal', 'vertical', 'arc', 'seal', 'wave', 'ribbon', 'perspective', 'cylinder', 'extrusion', 'overlap', 'motion']) {
    const item = page.locator(`aside.rail button[data-fx="${fx}"]`);
    await item.click();
    await expect(item).toHaveAttribute('aria-pressed', 'true');
    await expect(proofB.locator('svg[data-ready="true"]')).toBeVisible();
  }

  await page.getByRole('tab', { name: 'Edit', exact: true }).click();
  const text = page.locator('#ctl-text, #ctl-text-en').first();
  await text.fill('WAVE altered');
  await expect(proofB.locator('svg')).toHaveAttribute('aria-label', /WAVE altered/);
  if (isMobile) {
    await page.keyboard.press('Escape');
  }
  await page.locator('details.stage-tools summary').click();
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await page.getByRole('button', { name: 'Pin as A' }).click();
  if (isMobile) {
    await page.getByRole('button', { name: 'Split', exact: true }).click();
  }
  await expect(page.locator('#proof-a svg')).toHaveAttribute('aria-label', /WAVE/);
  await page.getByRole('button', { name: 'Mark first failure' }).click();
  await expect(page.getByRole('status').first()).toContainText(/First failure|failure/i);

  if (isMobile) {
    await page.getByRole('button', { name: 'Controls' }).click();
  }
  await page.getByRole('tab', { name: 'Save & Export' }).click();
  await page.getByPlaceholder(/Version name/).fill('qualification run');
  await page.getByRole('button', { name: 'Save version' }).click();
  await expect(page.getByRole('status').first()).toContainText('Saved');
  await expect(page.getByRole('button', { name: 'Reopen' })).toBeVisible();
  for (const label of ['Export PNG sheet', 'Export TXT transcript', 'Export JSON project']) {
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: label }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.(png|txt|json)$/);
  }
});

test('five glyph trays expose applied studies and shaping readout', async ({ page, isMobile }) => {
  await page.goto('/lab');
  if (isMobile) {
    await page.getByRole('button', { name: 'Glyphs & Fonts', exact: true }).click();
  }
  const inspector = page.locator('aside.inspector');
  await expect(inspector).toBeVisible();
  for (const tray of ['context', 'ligatures', 'punctuation', 'numbers', 'symbols']) {
    const tab = inspector.locator(`[data-tray="${tray}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(inspector.locator('.inspect-tray-panel')).toBeVisible();
    await expect(inspector.locator('.inspect-applied')).toBeVisible();
  }
  await expect(inspector.getByRole('region', { name: 'Shaping readout' })).toBeVisible();
});
