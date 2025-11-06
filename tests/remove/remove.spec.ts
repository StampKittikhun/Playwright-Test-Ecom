import { test, expect } from "@playwright/test";

test.setTimeout(90000); // เพิ่ม timeout เป็น 90s เผื่อโหลดช้า

test("add product → open cart → remove", async ({ page }) => {
  // ✅ Open website
  await page.goto("https://www.demoblaze.com/index.html");

  // ✅ Login
  await page.getByRole("link", { name: "Log in" }).click();
  await page.fill("#loginusername", "stamp1997");
  await page.fill("#loginpassword", "stamp1997");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByText("stamp1997")).toBeVisible({ timeout: 10000 });

  // ✅ helper: wait for product grid
  const waitForProductsToLoad = async () => {
    for (let i = 0; i < 10; i++) {
      const count = await page.locator("div#tbodyid .card").count();
      if (count > 0) {
        console.log(`✅ Products loaded (${count} items)`);
        return;
      }
      console.log(`⏳ Waiting for products... (${i + 1}/10)`);
      await page.waitForTimeout(1000);
    }
    throw new Error("❌ Products did not load in time");
  };

  // ✅ helper: add a product
  const addProduct = async (category: string, product: string) => {
    console.log(`🏠 Go Home before adding ${product}`);

    await page.waitForSelector('a.nav-link:has-text("Home")', { timeout: 10000 });
    await page.getByRole("link", { name: "Home (current)" }).click();

    await page.waitForLoadState("load", { timeout: 15000 });
    if (!(await page.url()).includes("/index.html")) {
      console.log("⚠️ Force reload to home");
      await page.goto("https://www.demoblaze.com/index.html");
      await page.waitForLoadState("load", { timeout: 15000 });
    }

    await waitForProductsToLoad();

    console.log(`📂 Go to category: ${category}`);
    await page.getByRole("link", { name: category }).click();
    await waitForProductsToLoad();

    console.log(`🔍 Click product: ${product}`);
    const productLink = page.locator("a.hrefch", { hasText: product });
    await productLink.scrollIntoViewIfNeeded();

    await Promise.all([
      page.waitForNavigation({ waitUntil: "load", timeout: 15000 }),
      productLink.click({ force: true }),
    ]);

    // ✅ รอ Add to cart button อย่างปลอดภัย
    let addBtn = page.locator('a:has-text("Add to cart")');
    for (let i = 0; i < 5; i++) {
      if (await addBtn.isVisible()) {
        console.log(`✅ Add to cart visible (attempt ${i + 1})`);
        break;
      }
      console.log(`⏳ Waiting for Add to cart button... (${i + 1})`);
      await page.waitForTimeout(2000);
    }

    if (!(await addBtn.isVisible())) {
      console.warn("⚠️ Button not visible, reloading product page...");
      await page.reload();
      await page.waitForLoadState("domcontentloaded");
      await page.waitForSelector('a:has-text("Add to cart")', { timeout: 10000 });
    }

    try {
      const [dialog] = await Promise.all([
        page.waitForEvent("dialog", { timeout: 10000 }),
        addBtn.click(),
      ]);
      console.log("💬 Dialog message:", dialog.message());
      await dialog.accept();
    } catch (err) {
      console.warn("⚠️ No dialog appeared:", err);
    }

    await page.waitForTimeout(500);
  };

  // ✅ เพิ่มสินค้าลงตะกร้า (อย่างน้อย 2–3 ชิ้น)
  await addProduct("Phones", "Samsung galaxy s6");
  await addProduct("Phones", "Nokia lumia 1520");

  // ✅ เปิดหน้า Cart
  console.log("🧾 Open Cart...");
  await page.locator("#cartur").click();

  await page.waitForSelector("#tbodyid tr", { timeout: 20000 });

  // ✅ ลบสินค้าทั้งหมด
  let rows = await page.locator("#tbodyid tr").count();
  while (rows > 0) {
    await page.locator('a:has-text("Delete")').first().click();
    await page.waitForFunction(
      (prev) => document.querySelectorAll("#tbodyid tr").length < prev,
      rows,
      { timeout: 10000 }
    );
    rows = await page.locator("#tbodyid tr").count();
  }

  // ✅ reload เพื่อ refresh Cart
  await page.reload();
  await page.waitForLoadState("domcontentloaded");

  // ✅ รอให้ปุ่ม Place Order ปรากฏ
  await page.waitForSelector('button:has-text("Place Order")', {
    timeout: 15000,
  });

  // ✅ คลิก Place Order
  await page.getByRole("button", { name: "Place Order" }).click();

  // ✅ กรอกข้อมูลในฟอร์ม
  await page.fill("#name", "stamp");
  await page.fill("#country", "thailand");
  await page.fill("#city", "bkk");
  await page.fill("#card", "9999999999");
  await page.fill("#month", "10");
  await page.fill("#year", "2025");

  await page.getByRole("button", { name: "Purchase" }).click();
  await page.getByRole("button", { name: "OK" }).click();

  console.log("✅ Test completed successfully!");
  await page.screenshot({ path: "remove.png", fullPage: true });
});
