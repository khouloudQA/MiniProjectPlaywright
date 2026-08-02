import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').fill('work hard');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('play');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('feed the dog ');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('water the plants');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'work hard' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'play' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByText('feed the dog')).toBeVisible();
  await expect(page.getByText('water the plants')).toBeVisible();
  await page.getByText('feed the dog').click();
  await page.getByText('water the plants').click();
  await expect(page.getByTestId('footer-navigation')).toContainText('Completed');
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByText('work hard').click();
  await expect(page.getByText('work hard')).toBeVisible();
  await expect(page.getByText('play')).toBeVisible();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByTestId('footer-navigation').click();
  await page.getByTestId('footer-navigation').click();
  // Debug: list each todo text and its classes to see which are completed
  const items = page.locator('ul.todo-list li');
  const itemsCount = await items.count();
  for (let i = 0; i < itemsCount; ++i) {
    const li = items.nth(i);
    const text = (await li.textContent())?.trim();
    const cls = await li.getAttribute('class');
    console.log(`#${i}: "${text}" class=${cls}`);
  }

  await expect(page.locator('ul.todo-list li:visible')).toHaveCount(2);
});
