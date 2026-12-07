const blobSdk = require("@vercel/blob");
const { put, list, del } = blobSdk;

const CATALOG_KEY = "vinko-catalog-";
const ORDERS_KEY = "vinko-orders-";

async function readBlobJson(prefix, fallback) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return fallback;
  try {
    const { blobs } = await list({ prefix: prefix, limit: 30 });
    if (!blobs || blobs.length === 0) return fallback;

    const sorted = blobs.slice().sort((a, b) => {
      const ta = new Date(a.uploadedAt || 0).getTime();
      const tb = new Date(b.uploadedAt || 0).getTime();
      if (tb !== ta) return tb - ta;
      return String(b.pathname || "").localeCompare(String(a.pathname || ""));
    });
    const latest = sorted[0];

    if (typeof blobSdk.get === "function") {
      try {
        const result = await blobSdk.get(latest.url || latest.pathname, { access: "private" });
        if (result && result.statusCode === 200 && result.stream) {
          const text = await new Response(result.stream).text();
          return JSON.parse(text);
        }
      } catch (innerErr) {
        // Fallback to direct fetch below
      }
    }

    const targetUrl = latest.downloadUrl || latest.url;
    let res = await fetch(targetUrl, {
      headers: { Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}` },
      cache: "no-store"
    });
    if (!res.ok) {
      res = await fetch(latest.url, { cache: "no-store" });
    }
    if (!res.ok) return fallback;
    return await res.json();
  } catch (err) {
    return fallback;
  }
}

async function writeBlobJson(prefix, data) {
  const payload = JSON.stringify(data);
  let oldUrls = [];
  try {
    const existing = await list({ prefix: prefix, limit: 30 });
    oldUrls = (existing.blobs || []).map((b) => b.url).filter(Boolean);
  } catch (e) {}

  const newName = `${prefix}v2-${Date.now()}.json`;
  let saved;
  try {
    saved = await put(newName, payload, {
      access: "private",
      addRandomSuffix: true,
      contentType: "application/json"
    });
  } catch (err) {
    saved = await put(newName, payload, {
      access: "public",
      addRandomSuffix: true,
      contentType: "application/json"
    });
  }

  if (typeof del === "function" && oldUrls.length > 0) {
    try {
      await del(oldUrls);
    } catch (delErr) {}
  }
  return saved;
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
