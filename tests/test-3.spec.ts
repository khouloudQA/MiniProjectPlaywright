import { test, expect } from '@playwright/test';

test.setTimeout(90000);

test('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });
  await page.waitForLoadState('networkidle', { timeout: 60000 });

  const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
  const feedTheDog = page.locator('li', { hasText: 'feed the dog' });
  const waterThePlants = page.locator('li', { hasText: 'water the plants' });

  await expect(todoInput).toBeVisible({ timeout: 30000 });
  await expect(todoInput).toBeEnabled({ timeout: 30000 });

  await todoInput.fill('feed the dog');
  await todoInput.press('Enter');
  await todoInput.fill('water the plants');
  await todoInput.press('Enter');

  await expect(feedTheDog).toBeVisible({ timeout: 30000 });
  await expect(waterThePlants).toBeVisible({ timeout: 30000 });

  const feedTheDogToggle = feedTheDog.locator('input.toggle');
  await expect(feedTheDogToggle).toBeVisible({ timeout: 30000 });
  await feedTheDogToggle.check();

  await page.getByRole('link', { name: 'Active' }).click();
  const activeTodos = page.locator('ul.todo-list li:visible');
  await expect(activeTodos).toHaveCount(1);
  await expect(activeTodos.first()).toContainText('water the plants');
});