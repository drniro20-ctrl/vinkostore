const blobSdk = require("@vercel/blob");
const { list } = blobSdk;

const CATALOG_PREFIX = "vinko-catalog-";

const STATIC_PRODUCTS = {
  "vinko-ensemble-zip-noir": {
    title: "أونسومبل أوفرسايز VINKO Full-Zip — أسود (2 بياسات)",
    ogImage: "https://vinkostore.my/og-ensemble-400.jpg"
  },
  "vinko-mxc1a2e0": {
    title: "هودي أوفرسايز VINKO Full-Zip — أسود (Noir)",
    ogImage: "https://vinkostore.my/og-hoodie-noir-front.jpg"
  },
  "vinko-hoodie-zip-marron": {
    title: "هودي أوفرسايز VINKO Full-Zip — بني داكن (Chocolat)",
    ogImage: "https://vinkostore.my/og-hoodie-marron-200.jpg"
  },
  "vinko-jogger-gris": {
    title: "سروال أوفرسايز VINKO Wide-Leg — رمادي فاتح (Gris Chiné)",
    ogImage: "https://vinkostore.my/og-jogger-gris-front.jpg"
  },
  "vinko-jogger-marron": {
    title: "سروال أوفرسايز VINKO Wide-Leg — بني داكن (Chocolat)",
    ogImage: "https://vinkostore.my/og-jogger-marron-front.jpg"
  }
};

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function readCloudProduct(prodId) {
  if (!process.env.BLOB_READ_WRITE_TOKEN || !prodId) return null;
  try {
    const { blobs } = await list({ prefix: CATALOG_PREFIX, limit: 25 });
    if (!blobs || !blobs.length) return null;
    const sorted = blobs.slice().sort((a, b) => {
      const ta = new Date(a.uploadedAt || 0).getTime();
      const tb = new Date(b.uploadedAt || 0).getTime();
      if (tb !== ta) return tb - ta;
      return String(b.pathname || "").localeCompare(String(a.pathname || ""));
    });
    const latest = sorted[0];
    let catalog = null;
    if (typeof blobSdk.get === "function") {
      try {
        const result = await blobSdk.get(latest.url || latest.pathname, { access: "private" });
        if (result && result.statusCode === 200 && result.stream) {
          catalog = JSON.parse(await new Response(result.stream).text());
        }
      } catch (e) {}
    }
    if (!catalog) {
      const res = await fetch(latest.downloadUrl || latest.url, {
        headers: { Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}` },
        cache: "no-store"
      });
      if (res.ok) catalog = await res.json();
    }
    if (catalog && Array.isArray(catalog.products)) {
      return catalog.products.find((p) => p && p.id === prodId) || null;
    }
  } catch (err) {}
  return null;
}

function resolveStaticOgUrl(imgStr) {
  const clean = String(imgStr || "").split("?")[0].replace(/^assets\/img\//, "").replace(/^\//, "");
  const map = {
    "ensemble-400.jpg": "https://vinkostore.my/og-ensemble-400.jpg",
    "hoodie-noir-front.jpg": "https://vinkostore.my/og-hoodie-noir-front.jpg",
    "hoodie-marron-200.jpg": "https://vinkostore.my/og-hoodie-marron-200.jpg",
    "jogger-gris-front.jpg": "https://vinkostore.my/og-jogger-gris-front.jpg",
    "jogger-marron-front.jpg": "https://vinkostore.my/og-jogger-marron-front.jpg"
  };
  if (map[clean]) return map[clean];
  if (clean && !clean.startsWith("data:") && !clean.startsWith("http")) {
    return "https://vinkostore.my/" + clean;
  }
  if (clean.startsWith("http")) return clean;
  return "";
}

module.exports = async function handler(req, res) {
  const prodId = String((req.query && req.query.id) || "").trim();
  const isRawImg = req.query && req.query.raw === "1";

  if (isRawImg && prodId) {
    const cloudProd = await readCloudProduct(prodId);
    if (cloudProd && String(cloudProd.image || "").startsWith("data:image/")) {
      const m = String(cloudProd.image).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (m) {
        const buf = Buffer.from(m[2], "base64");
        res.setHeader("Content-Type", m[1]);
        res.setHeader("Cache-Control", "public, max-age=86400");
        return res.status(200).send(buf);
      }
    }
    return res.redirect(302, "https://vinkostore.my/logo.jpg");
  }

  let title = "VINKO STORE — Luxury Streetwear Maroc";
  let ogImage = "https://vinkostore.my/og-hoodie-noir-front.jpg";

  if (prodId) {
    const cp = await readCloudProduct(prodId);
    if (cp) {
      title = cp.title_ar || cp.title_fr || title;
      if (String(cp.image || "").startsWith("data:image/")) {
        ogImage = `https://vinkostore.my/api/p?id=${encodeURIComponent(prodId)}&raw=1`;
      } else {
        ogImage =
          resolveStaticOgUrl(cp.image) ||
          (STATIC_PRODUCTS[prodId] && STATIC_PRODUCTS[prodId].ogImage) ||
          ogImage;
      }
    } else if (STATIC_PRODUCTS[prodId]) {
      title = STATIC_PRODUCTS[prodId].title;
      ogImage = STATIC_PRODUCTS[prodId].ogImage;
    }
  }

  const targetStoreUrl = prodId
    ? `https://vinkostore.my/?product=${encodeURIComponent(prodId)}`
    : "https://vinkostore.my/";
  const canonicalUrl = prodId
    ? `https://vinkostore.my/p/${encodeURIComponent(prodId)}`
    : "https://vinkostore.my/";

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta property="og:type" content="product">
  <meta property="og:site_name" content="VINKO STORE">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="VINKO STORE — التوصيل لجميع مدن المغرب والدفع عند الاستلام">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta property="og:image:secure_url" content="${escapeHtml(ogImage)}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="600">
  <meta property="og:image:height" content="800">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">
  <style>
    body { background:#070709; color:#fff; font-family:sans-serif; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; text-align:center; }
    a { color:#fff; background:#18181f; border:1px solid rgba(255,255,255,0.25); padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; }
  </style>
</head>
<body>
  <div>
    <p>VINKO STORE</p>
    <a href="${escapeHtml(targetStoreUrl)}">فتح المنتج في المتجر ←</a>
  </div>
  <script>window.location.replace(${JSON.stringify(targetStoreUrl)});</script>
</body>
</html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=300");
  return res.status(200).send(html);
};
