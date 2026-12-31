import { expect, test } from '@playwright/test';

test('Arabic shaping context, mixed direction controls, keyboard and reduced motion', async ({ page, isMobile }) => {
  await page.goto('/lab');
  await page.getByRole('button', { name: 'العربية', exact: true }).click();
  await expect(page.locator('#page')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('#page')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('.proof-card svg[data-ready="true"]')).toHaveCount(2, { timeout: 15_000 });
  if (isMobile) {
    await page.getByRole('button', { name: /Controls|أدوات التحرير/ }).click();
  }
  await page.getByRole('tab', { name: 'المعالجات' }).click();
  await page.locator('aside.rail button[data-fx="arc"]').click();
  await expect(page.locator('#proof-b svg')).toHaveAttribute('data-ready', 'true');
  if (isMobile) {
    await page.keyboard.press('Escape');
  }

  await page.getByRole('button', { name: /ثنائي اللغة|Mixed/ }).click();
  if (isMobile) {
    await page.getByRole('button', { name: /Controls|أدوات التحرير/ }).click();
  }
  await page.getByRole('tab', { name: /Edit|تحرير/ }).click();
  await expect(page.locator('#ctl-text-en')).toBeVisible();
  await expect(page.locator('#ctl-text-ar')).toBeVisible();
  const inline = page.locator('#ctl-inline-input');
  if (await inline.count()) {
    await inline.fill('Where is gate (B-12)? أين البوابة (B-12)؟');
    await expect(page.locator('.inline-bidi-preview')).toContainText('B-12');
  }

  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('tab', { name: /Treatments|المعالجات/ }).click();
  const motion = page.locator('aside.rail button[data-fx="motion"]');
  await motion.click();
  await expect(page.getByText(/Reduced motion is enabled|تقليل الحركة/)).toBeVisible();
});

test('mobile drawer opens, closes with Escape, and returns focus', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile drawer only renders at <=960px');
  await page.goto('/lab');
  const open = page.getByRole('button', { name: /Controls|أدوات التحرير/ });
  await open.click();
  const panel = page.getByRole('region', { name: /Controls|أدوات التحرير/ });
  await expect(panel).toBeVisible();
  await expect(panel).not.toHaveAttribute('aria-modal', 'true');
  await expect(panel.locator(':focus')).toHaveCount(1);
  await expect(page.locator('.mobile-dock')).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(page.locator('.mobile-dock')).toBeVisible();
  await expect(open).toBeFocused();
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.locator('body').evaluate((el) => el.clientWidth));
});
