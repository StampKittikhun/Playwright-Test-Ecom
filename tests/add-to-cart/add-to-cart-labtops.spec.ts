import { test, expect } from '@playwright/test';

test('add to cart successfully type Laptops', async ({ page }) => {

  // ✅ listen alert dialogs
  page.on('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

  // ✅ open website
  await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'domcontentloaded' });

  // ✅ login
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('stamp1997');
  await page.locator('#loginpassword').fill('stamp1997');
  await page.getByRole('button', { name: 'Log in' }).click();

  await expect(page.locator('#logInModal')).toBeHidden({ timeout: 10000 });

  // ✅ เลือกสินค้า Laptops
  await page.getByRole('link', { name: 'Laptops' }).click();
  await page.getByRole('link', { name: 'Sony vaio i5' }).click();
  await page.getByRole('link', { name: 'Add to cart' }).click();


  // ✅ กลับ Home
  await page.getByRole('link', { name: 'Home (current)' }).click();

  // ✅ เพิ่ม Nokia lumia
  await page.getByRole('link', { name: 'Nokia lumia' }).click();
  await page.getByRole('link', { name: 'Add to cart' }).click();

  // ✅ กลับ Home อีกครั้ง
  await page.getByRole('link', { name: 'Home (current)' }).click();


  // ✅ เพิ่ม Nexus
  await page.getByRole('link', { name: 'Nexus' }).click();
  await page.getByRole('link', { name: 'Add to cart' }).click();


  // ✅ ไปหน้า cart
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await page.waitForSelector('button.btn.btn-success', { state: 'visible', timeout: 15000 });

  // ✅ Place Order
  await page.getByRole('button', { name: 'Place Order' }).click();
  await page.waitForSelector('#orderModal', { state: 'visible', timeout: 10000 });

  // ✅ กรอกข้อมูล
  await page.locator('#name').fill('stamp');
  await page.locator('#country').fill('thailand');
  await page.locator('#city').fill('bkk');
  await page.locator('#card').fill('9999999999');
  await page.locator('#month').fill('10');
  await page.locator('#year').fill('2022');

  // ✅ click Purchase
  await page.getByRole('button', { name: 'Purchase' }).click();

  // ✅ validate OK button
  await page.getByRole('button', { name: 'OK' }).click();

  await page.screenshot({ path: 'Add-to-cart-laptops.png', fullPage: true });
});
