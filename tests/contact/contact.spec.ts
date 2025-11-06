import { test, expect } from '@playwright/test';

test('Test Contact send message ', async ({ page }) => {

  //Open website
  await page.goto('https://www.demoblaze.com/index.html');

  //click Modal Contact
  await page.getByRole('link', { name: 'Contact' }).click();


  //Enter Email , name , Message
  await page.locator('#recipient-email').fill('kittikhun.t@hotmail.com');
  await page.getByRole('textbox', { name: 'Contact Email: Contact Name:' }).fill('kittikhun stamp');
  await page.getByRole('textbox', { name: 'Message:' }).fill('Test Contect message ');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });

  //validate button Send message 
  
  await page.screenshot({ path: "Contact.png", fullPage: true });
});