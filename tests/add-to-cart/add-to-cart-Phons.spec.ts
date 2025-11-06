import { test, expect } from '@playwright/test';

test('add to cart successfully type Phones', async ({ page }) => {

  page.on('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

  await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'domcontentloaded' });

  // login
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('stamp1997');
  await page.locator('#loginpassword').fill('stamp1997');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#logInModal')).toBeHidden({ timeout: 10000 });


  // เลือก Phones
  await page.getByRole('link', { name: 'Phones' }).click();


  // เพิ่มสินค้าชิ้นที่ 1
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  await page.getByRole('link', { name: 'Add to cart' }).click();


  // กลับ home
  await page.getByRole('link', { name: 'Home (current)' }).click();


  // ✅ รอ Nokia lumia โหลดก่อนคลิก
  await page.getByRole('link', { name: 'Nokia lumia' }).click();
  await page.getByRole('link', { name: 'Add to cart' }).click();


  // กลับ home อีกครั้ง
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.getByRole('link', { name: 'Nexus' }).click();
  await page.getByRole('link', { name: 'Add to cart' }).click();


  // ไปหน้า cart
  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  // Place Order
  await page.getByRole('button', { name: 'Place Order' }).click();
  await page.waitForSelector('#orderModal', { state: 'visible', timeout: 10000 });

  // กรอกข้อมูล
  await page.locator('#name').fill('stamp');
  await page.locator('#country').fill('thailand');
  await page.locator('#city').fill('bkk');
  await page.locator('#card').fill('1988898991');
  await page.locator('#month').fill('10');
  await page.locator('#year').fill('2022');

  await page.getByRole('button', { name: 'Purchase' }).click();

  await page.getByRole('button', { name: 'OK' }).click();

  await page.screenshot({ path: 'Add-to-cart-phones.png', fullPage: true });
});
