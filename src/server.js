const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT || 4173);
const products = [
  { id: "sku-101", name: "Mechanical Keyboard", price: 79.5, inStock: true },
  { id: "sku-202", name: "USB-C Dock", price: 129, inStock: true },
];

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  response.end(JSON.stringify(payload));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", chunk => {
      body += chunk;
      if (body.length > 16_384) {
        reject(new Error("Request body too large"));
        request.destroy();
      }
    });
    request.on("end", () => {
      try { resolve(JSON.parse(body || "{}")); }
      catch { reject(new Error("Invalid JSON")); }
    });
    request.on("error", reject);
  });
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://127.0.0.1:${PORT}`);

  if (request.method === "GET" && url.pathname === "/health") {
    return sendJson(response, 200, { status: "ok", service: "sentinelqa-demo" });
  }
  if (request.method === "GET" && url.pathname === "/api/products") {
    return sendJson(response, 200, { items: products });
  }
  if (request.method === "POST" && url.pathname === "/api/orders") {
    let payload;
    try { payload = await readJson(request); }
    catch (error) {
      return sendJson(response, error.message === "Invalid JSON" ? 400 : 413,
        { error: error.message });
    }
    const product = products.find(item => item.id === payload.productId);
    if (!product) return sendJson(response, 404, { error: "Product not found" });
    if (!Number.isInteger(payload.quantity) || payload.quantity < 1 || payload.quantity > 5) {
      return sendJson(response, 400, { error: "quantity must be an integer from 1 to 5" });
    }
    return sendJson(response, 201, {
      orderId: "demo-order-001",
      productId: product.id,
      quantity: payload.quantity,
      total: Number((product.price * payload.quantity).toFixed(2)),
      status: "accepted",
    });
  }
  if (request.method === "GET" && url.pathname === "/") {
    const html = fs.readFileSync(path.join(__dirname, "index.html"));
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    return response.end(html);
  }
  return sendJson(response, 404, { error: "Not found" });
});

server.listen(PORT, "127.0.0.1", () => {
  process.stdout.write(`SentinelQA demo app listening on http://127.0.0.1:${PORT}\n`);
});
