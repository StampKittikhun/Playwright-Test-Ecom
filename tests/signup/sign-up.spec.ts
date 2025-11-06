import { test, expect } from '@playwright/test';

test('sign up successfully', async ({ page }) => {

  // 1️⃣ เปิดเว็บไซต์
  await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });

  // 2️⃣ เปิด modal Sign up
  await page.getByRole('link', { name: 'Sign up' }).click();
  await expect(page.locator('#signInModal')).toBeVisible();

  // 3️⃣ สร้าง username ไม่ซ้ำ
  const username = `stamp_${Date.now()}`;
  const password = 'test@1997';

  await page.getByRole('textbox', { name: 'Username:' }).fill(username);
  await page.getByRole('textbox', { name: 'Password:' }).fill(password);

  // 4️⃣ ดักจับ alert
  page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

  // 5️⃣ คลิก Sign up
  await page.getByRole('button', { name: 'Sign up' }).click();

  // 6️⃣ รอ modal ปิด (กรณีสมัครสำเร็จ)
  await page.locator('#signInModal').waitFor({ state: 'hidden', timeout: 10000 });

  // ✅ ยืนยันว่า modal ปิดแล้ว (สมัครสำเร็จ)
  await expect(page.locator('#signInModal')).toBeHidden();
});
