const { test, expect } = require("@playwright/test");

test("health endpoint returns service status", async ({ request }) => {
  const response = await request.get("/health");
  expect(response.status()).toBe(200);
  await expect(response.json()).resolves.toMatchObject({
    status: "ok",
    service: "sentinelqa-demo",
  });
});

test("product catalogue matches the API contract", async ({ request }) => {
  const response = await request.get("/api/products");
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.items).toHaveLength(2);
  for (const item of body.items) {
    expect(item).toEqual(expect.objectContaining({
      id: expect.any(String),
      name: expect.any(String),
      price: expect.any(Number),
      inStock: expect.any(Boolean),
    }));
  }
});

test("valid order is accepted and total is calculated", async ({ request }) => {
  const response = await request.post("/api/orders", {
    data: { productId: "sku-101", quantity: 2 },
  });
  expect(response.status()).toBe(201);
  expect(await response.json()).toMatchObject({
    productId: "sku-101",
    quantity: 2,
    total: 159,
    status: "accepted",
  });
});

test("invalid order quantity is rejected", async ({ request }) => {
  const response = await request.post("/api/orders", {
    data: { productId: "sku-101", quantity: 0 },
  });
  expect(response.status()).toBe(400);
  expect(await response.json()).toHaveProperty("error");
});

test("unknown product returns not found", async ({ request }) => {
  const response = await request.post("/api/orders", {
    data: { productId: "missing-sku", quantity: 1 },
  });
  expect(response.status()).toBe(404);
});
