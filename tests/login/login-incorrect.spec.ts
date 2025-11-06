import { test, expect } from '@playwright/test';

test('login incorrect case', async ({ page }) => {

  // เปิดเว็บไซต์
  await page.goto('https://www.demoblaze.com/index.html');

  //modal Login
  await page.getByRole('link', { name: 'Log in' }).click();
  await expect(page.locator('#logInModal')).toBeVisible();

  //กรอก username/password ที่ไม่ถูกต้อง
  await page.locator('#loginusername').fill('stamp1999');
  await page.locator('#loginpassword').fill('stamp1999');

  //รอให้ alert ปรากฏ และตรวจสอบข้อความ
  const dialogPromise = page.waitForEvent('dialog'); // 👈 รอดัก dialog ก่อนคลิก
  await page.getByRole('button', { name: 'Log in' }).click();
  
  const dialog = await dialogPromise;
  console.log(`Dialog message: ${dialog.message()}`);

  //ตรวจสอบว่าข้อความ alert ถูกต้อง (ตัวอย่าง: "User does not exist.")
  expect(dialog.message()).toMatch(/User does not exist|Wrong password/i);
  await dialog.accept();

  //ตรวจสอบว่าหน้า modal ยังแสดงอยู่ (เพราะ login ไม่สำเร็จ)
  await expect(page.locator('#logInModal')).toBeVisible();

  //Screenshot เพื่อเก็บหลักฐาน
  await page.screenshot({ path: 'login-incorrect.png', fullPage: true });
});
