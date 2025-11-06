import { test, expect } from '@playwright/test';

test('log out successfuly case', async ({ page }) => {

    //open website 
  await page.goto('https://www.demoblaze.com/index.html');

    //click Modal login
  await page.getByRole('link', { name: 'Log in' }).click();
  await expect(page.locator('#logInModal')).toBeVisible();

  //Enter username password 
  await page.locator('#loginusername').fill('stamp1997');
  await page.locator('#loginpassword').fill('stamp1997');

    //click login button
  await page.getByRole('button', { name: 'Log in' }).click();

  //click logout button 
  await page.getByRole('link', { name: 'Log out' }).click();

   // screenshot
  await page.screenshot({ path: 'logout-success.png', fullPage: true });
});