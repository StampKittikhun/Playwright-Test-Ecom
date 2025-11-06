import { test, expect } from '@playwright/test';

test('add to cart Monitors successfuly ', async ({ page }) => {

  // ✅ listen alert dialogs
  page.on('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

    //open website
  await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'domcontentloaded' });

  //click modal login 
  await page.getByRole('link', { name: 'Log in' }).click();


    //Enter username password
  await page.locator('#loginusername').fill('stamp1997');
  await page.locator('#loginpassword').fill('stamp1997');

  //validate button login
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#logInModal')).toBeHidden({ timeout: 10000 });

  //เลือกประเภทสินค้า 
  await page.getByRole('link', { name: 'Monitors' }).click();


  //กดเลือกสินค้า 
  await page.getByRole('link', { name: 'Apple monitor' }).click();
  
  //กดใส่ตะกร้า
  await page.getByRole('link', { name: 'Add to cart' }).click();

  //กลับมาหน้า home
  await page.getByRole('link', { name: 'Home (current)' }).click();

  //เลือกสินค้า 
  await page.getByRole('link', { name: 'Monitors' }).click();

  //กดใส่ตะกร้า
  await page.getByRole('link', { name: 'ASUS Full HD' }).click();

   //กดใส่ตะกร้าสินค้า
  await page.getByRole('link', { name: 'Add to cart' }).click();

  //กลับมาหน้า home
  await page.getByRole('link', { name: 'Home (current)' }).click();

  //คลิกตะกร้าสินค้า
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.waitForSelector('button.btn.btn-success', { state: 'visible', timeout: 15000 });

  //click Place Order
  await page.getByRole('button', { name: 'Place Order' }).click();


  //กรอกข้อมูล
  await page.locator('#name').fill('stamp');
  await page.locator('#country').fill('thailand');
  await page.locator('#city' ).fill('bkk');
  await page.locator('#card').fill('8888888888');
  await page.locator('#month').fill('10');
  await page.locator('#year').fill('2023');


  //คลิกปุ่ม Purchase
   await page.getByRole('button', { name: 'Purchase' }).click();
   

  //ตรวจสอบปุ่ม OK
  await page.getByRole('button', { name: 'OK' }).click();

  await page.screenshot({ path: 'Add-to-cart-monitors.png', fullPage: true });
});