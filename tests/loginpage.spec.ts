
import { test, expect } from '@playwright/test';

test('Open Opencart', async ({ page }) => {

  await page.goto('https://demo.opencart.com/');

  console.log(await page.title());

  //await expect(page).toHaveTitle(/OpenCart/);

});