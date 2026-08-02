import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://ge-mo.hrportail.hrmaps.cloud/login/signin');
  await page.locator('#username').click();
  await page.locator('#username').press('CapsLock');
  await page.locator('#username').fill('K');
  await page.locator('#username').press('CapsLock');
  await page.locator('#username').fill('Khouloud');
  await page.locator('#password').click();
  await page.locator('#password').fill('09932600');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#username')).toBeVisible();
  await page.locator('#password').click();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await page.locator('#password').click();
  await page.locator('#password').fill('09932600');
  await page.getByText('account.login.usernotfound').click();
  await expect(page.getByRole('form')).toContainText('account.login.usernotfound');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('form')).toContainText('account.login.usernotfound');
});