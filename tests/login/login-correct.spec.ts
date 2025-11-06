import { test, expect } from '@playwright/test';

test('login correct successfuly ', async ({ page }) => {

  //open web site 
  await page.goto('https://www.demoblaze.com/index.html');

  //enter username password
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('stamp1997');
  await page.locator('#loginpassword').fill('stamp1997');

  //validate button login
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#logInModal')).toBeVisible();

// รอและตรวจสอบว่า login สำเร็จ (ข้อความ Welcome แสดง)
  await expect(page.getByRole('link', { name: 'Welcome stamp1997' })).toBeVisible();

  // screenshot
  await page.screenshot({ path: 'login-success.png', fullPage: true });
});