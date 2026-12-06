const { test, expect } = require("@playwright/test");

test("catalogue renders accessible product actions", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "SentinelQA Demo Store" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Mechanical Keyboard" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Order Mechanical Keyboard" })).toBeVisible();
});

test("customer can submit an order from the UI", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Order USB-C Dock" }).click();
  await expect(page.getByRole("status")).toHaveText("Order accepted: demo-order-001");
});
