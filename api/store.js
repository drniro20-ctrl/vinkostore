const blobSdk = require("@vercel/blob");
const { put, list } = blobSdk;

const CATALOG_KEY = "vinko-catalog-v1.json";
const ORDERS_KEY = "vinko-orders-v1.json";

async function readBlobJson(pathname, fallback) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return fallback;
  try {
    if (typeof blobSdk.get === "function") {
      try {
        const result = await blobSdk.get(pathname, { access: "private" });
        if (result && result.statusCode === 200 && result.stream) {
          const text = await new Response(result.stream).text();
          return JSON.parse(text);
        }
      } catch (innerErr) {
        // Fallback to list + fetch below if not found or different access mode
      }
    }

    const { blobs } = await list({ prefix: pathname, limit: 5 });
    const match = (blobs || []).find((b) => b.pathname === pathname) || (blobs && blobs[0]);
    if (!match) return fallback;

    const targetUrl = match.downloadUrl || match.url;
    let res = await fetch(targetUrl, {
      headers: { Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}` },
      cache: "no-store"
    });
    if (!res.ok) {
      res = await fetch(match.url, { cache: "no-store" });
    }
    if (!res.ok) return fallback;
    return await res.json();
  } catch (err) {
    return fallback;
  }
}

async function writeBlobJson(pathname, data) {
  const payload = JSON.stringify(data);
  try {
    return await put(pathname, payload, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json"
    });
  } catch (err) {
    // Fallback if store access mode is public or older SDK option signature
    return await put(pathname, payload, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json"
    });
  }
}

function isAuthorized(req) {
  const expected = process.env.VINKO_ADMIN_PASS || "Vinko@2026";
  const provided = req.headers["x-vinko-key"] || "";
  return provided && provided === expected;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");

  if (req.method === "GET") {
    const catalog = await readBlobJson(CATALOG_KEY, { config: null, products: null });
    return res.status(200).json(catalog);
  }

  if (req.method === "POST") {
    let body = req.body;
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch (e) {
        body = {};
      }
    }
    body = body || {};
    const action = body.action;

    if (action === "verify") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ ok: false, error: "كلمة المرور غير صحيحة" });
      }
      return res.status(200).json({ ok: true });
    }

    if (action === "save_catalog") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ ok: false, error: "غير مصرح" });
      }
      const current = await readBlobJson(CATALOG_KEY, { config: null, products: null });
      const updated = {
        config: body.config !== undefined ? body.config : current.config,
        products: body.products !== undefined ? body.products : current.products,
        updatedAt: new Date().toISOString()
      };
      await writeBlobJson(CATALOG_KEY, updated);
      return res.status(200).json({ ok: true, updatedAt: updated.updatedAt });
    }

    if (action === "create_order") {
      const order = body.order;
      if (!order || !order.customer) {
        return res.status(400).json({ ok: false });
      }
      const orders = await readBlobJson(ORDERS_KEY, []);
      const listArr = Array.isArray(orders) ? orders : [];
      const existingIdx = order.id
        ? listArr.findIndex((o) => o && o.id === order.id)
        : -1;
      if (existingIdx !== -1) {
        if (!Array.isArray(order.items) || order.items.length === 0) {
          listArr.splice(existingIdx, 1);
        } else {
          listArr[existingIdx] = Object.assign({}, listArr[existingIdx], order, {
            updatedAt: new Date().toISOString()
          });
        }
      } else if (!Array.isArray(order.items) || order.items.length > 0) {
        listArr.unshift(order);
      }
      await writeBlobJson(ORDERS_KEY, listArr.slice(0, 500));
      return res.status(200).json({ ok: true, id: order.id });
    }

    if (action === "get_orders") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ ok: false });
      }
      const orders = await readBlobJson(ORDERS_KEY, []);
      return res.status(200).json({ ok: true, orders: Array.isArray(orders) ? orders : [] });
    }

    if (action === "update_orders") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ ok: false });
      }
      await writeBlobJson(ORDERS_KEY, Array.isArray(body.orders) ? body.orders : []);
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ ok: false, error: "Unknown action" });
  }

  return res.status(405).json({ ok: false });
};
