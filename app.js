/* =========================================================================
   VINKO STORE — MAIN STOREFRONT CONTROLLER (app.js)
   ========================================================================= */

(function () {
  const Store = window.VinkoStore;
  let currentLang = Store.getLang();
  let activeCat = "all";
  let searchQuery = "";

  let activeProduct = null;
  let selectedSize = "";
  let selectedColor = "";
  let selectedQty = 1;

  function t(key) {
    const dict = Store.I18N[currentLang] || Store.I18N.ar;
    return dict[key] || key;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyBrandingAndLinks() {
    const cfg = Store.getConfig();
    const waHello =
      currentLang === "ar"
        ? "السلام عليكم VINKO STORE، بغيت نستفسر / نكموندي من الكوليكسيون ديالكم."
        : "Bonjour VINKO STORE, je souhaite commander / avoir des informations sur votre collection.";
    const waUrl = Store.buildWhatsAppUrl(waHello);

    ["hero-wa-btn", "floating-wa-btn", "footer-wa-link"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.href = waUrl;
    });

    ["ig-page-link", "header-ig-link", "footer-ig-link"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.href = cfg.instagramUrl || "https://instagram.com";
    });
    const igHandle = document.getElementById("ig-handle-display");
    if (igHandle) igHandle.textContent = cfg.instagramHandle || "@vinkostore";
  }

  function populateCities(selectId) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    const prev = sel.value;
    let html = '<option value="">' + escapeHtml(t("phCity")) + "</option>";
    Store.MOROCCO_CITIES.forEach(function (city) {
      html += '<option value="' + escapeHtml(city) + '">' + escapeHtml(city) + "</option>";
    });
    sel.innerHTML = html;
    if (prev) sel.value = prev;
  }

  function applyLanguage() {
    const dict = Store.I18N[currentLang] || Store.I18N.ar;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = dict.dir;

    const toggleBtn = document.getElementById("lang-toggle-btn");
    if (toggleBtn) toggleBtn.textContent = dict.langToggle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    populateCities("cod-city");
    populateCities("cart-cod-city");
    applyBrandingAndLinks();
    renderProducts();
    updateCartBadge();
  }

  function getProdTitle(p) {
    return currentLang === "ar" ? p.title_ar || p.title_fr : p.title_fr || p.title_ar;
  }

  function getProdDesc(p) {
    return currentLang === "ar" ? p.desc_ar || p.desc_fr : p.desc_fr || p.desc_ar;
  }

  function renderProducts() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;
    const cfg = Store.getConfig();
    const currency = cfg.currency || "DH";

    const products = Store.getProducts().filter(function (p) {
      const matchCat = activeCat === "all" || p.cat === activeCat;
      if (!matchCat) return false;
      if (!searchQuery) return true;
      const hay = ((p.title_ar || "") + " " + (p.title_fr || "") + " " + (p.cat || "")).toLowerCase();
      return hay.indexOf(searchQuery.toLowerCase()) !== -1;
    });

    if (products.length === 0) {
      grid.innerHTML =
        '<div style="grid-column:1/-1; text-align:center; padding:48px 16px; color:var(--steel-400); background:var(--bg-surface); border-radius:10px; border:1px solid var(--border-hairline);">' +
        (currentLang === "ar" ? "لا يوجد منتج مطابق للبحث." : "Aucun article trouvé.") +
        "</div>";
      return;
    }

    grid.innerHTML = products
      .map(function (p) {
        const title = escapeHtml(getProdTitle(p));
        const sizesHtml = (p.sizes || [])
          .map(function (s) {
            return '<span class="size-chip-mini">' + escapeHtml(s) + "</span>";
          })
          .join("");

        const discountPct =
          p.oldPrice && p.oldPrice > p.price
            ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
            : 0;

        const badgeLeft = p.badge
          ? '<span class="badge-vinko badge-white">' + escapeHtml(p.badge) + "</span>"
          : "<span></span>";
        const badgeRight = !p.inStock
          ? '<span class="badge-vinko badge-dark">SOLD OUT</span>'
          : discountPct > 0
          ? '<span class="badge-vinko badge-dark">-' + discountPct + "%</span>"
          : "";

        const oldPriceHtml =
          p.oldPrice && p.oldPrice > p.price
            ? '<span class="price-old">' + p.oldPrice + " " + escapeHtml(currency) + "</span>"
            : "";

        const actionBtn = p.inStock
          ? '<button type="button" class="btn btn-blade btn-card-cod" data-open-prod="' +
            escapeHtml(p.id) +
            '">' +
            escapeHtml(t("orderDirectBtn")) +
            "</button>"
          : '<button type="button" class="btn btn-outline-blade btn-card-cod" disabled>' +
            escapeHtml(t("soldOutBtn")) +
            "</button>";

        const galleryList = Array.isArray(p.images) && p.images.length > 1 ? p.images : [];
        const cardAnglesHtml = galleryList.length > 1
          ? '<div style="position:absolute; bottom:8px; left:8px; right:8px; display:flex; justify-content:center; gap:6px; z-index:3;">' +
            galleryList
              .map(function (imgUrl, idx) {
                const lbl = idx === 0
                  ? (currentLang === "ar" ? "الأمام" : "Avant")
                  : idx === 1
                  ? (currentLang === "ar" ? "الخلف" : "Dos")
                  : String(idx + 1);
                const activeStyle = idx === 0
                  ? "background:#ffffff; color:#070709; border:1px solid #ffffff;"
                  : "background:rgba(7,7,9,0.82); color:#e4e4e7; border:1px solid rgba(255,255,255,0.28);";
                return (
                  '<button type="button" data-card-img="' +
                  escapeHtml(imgUrl) +
                  '" style="' +
                  activeStyle +
                  ' padding:3px 10px; border-radius:999px; font-size:0.7rem; font-weight:800; cursor:pointer; backdrop-filter:blur(6px);">' +
                  lbl +
                  "</button>"
                );
              })
              .join("") +
            "</div>"
          : "";

        return (
          '<article class="product-card">' +
          '  <div class="product-media" data-open-prod="' +
          escapeHtml(p.id) +
          '">' +
          '    <img src="' +
          escapeHtml(p.image || "favicon.svg") +
          '" alt="' +
          title +
          '" loading="lazy">' +
          '    <div class="product-badges">' +
          badgeLeft +
          badgeRight +
          "</div>" +
          cardAnglesHtml +
          "  </div>" +
          '  <div class="product-body">' +
          '    <div class="product-cat">' +
          escapeHtml(p.cat) +
          "</div>" +
          '    <h3 class="product-title" data-open-prod="' +
          escapeHtml(p.id) +
          '">' +
          title +
          "</h3>" +
          '    <div class="product-sizes-preview">' +
          sizesHtml +
          "</div>" +
          '    <div class="product-price-row">' +
          '      <span class="price-now">' +
          p.price +
          " " +
          escapeHtml(currency) +
          "</span>" +
          oldPriceHtml +
          "    </div>" +
          '    <div class="card-actions">' +
          actionBtn +
          '      <button type="button" class="btn-card-wa" title="Commander via WhatsApp" data-wa-prod="' +
          escapeHtml(p.id) +
          '">💬</button>' +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function openProductModal(prodId) {
    const prod = Store.getProducts().find(function (x) {
      return x.id === prodId;
    });
    if (!prod) return;
    activeProduct = prod;
    selectedSize = (prod.sizes && prod.sizes[0]) || "L";
    selectedColor = (prod.colors && prod.colors[0]) || "Noir";
    selectedQty = 1;

    const cfg = Store.getConfig();
    const currency = cfg.currency || "DH";

    document.getElementById("modal-order-view").style.display = "";
    document.getElementById("modal-success-view").style.display = "none";

    const modalImgEl = document.getElementById("modal-prod-img");
    modalImgEl.src = prod.image || "favicon.svg";

    let thumbsEl = document.getElementById("modal-gallery-thumbs");
    if (!thumbsEl) {
      thumbsEl = document.createElement("div");
      thumbsEl.id = "modal-gallery-thumbs";
      thumbsEl.style.cssText = "display:none; gap:8px; margin:8px 0 10px; flex-wrap:wrap;";
      modalImgEl.insertAdjacentElement("afterend", thumbsEl);
      thumbsEl.addEventListener("click", function (ev) {
        const btn = ev.target.closest("[data-modal-img]");
        if (!btn) return;
        const src = btn.getAttribute("data-modal-img");
        modalImgEl.src = src;
        thumbsEl.querySelectorAll("[data-modal-img]").forEach(function (b) {
          b.style.borderColor = b === btn ? "#ffffff" : "rgba(255,255,255,0.18)";
          b.style.opacity = b === btn ? "1" : "0.65";
        });
      });
    }
    if (Array.isArray(prod.images) && prod.images.length > 1) {
      thumbsEl.style.display = "flex";
      thumbsEl.innerHTML = prod.images
        .map(function (u, i) {
          const label = i === 0
            ? (currentLang === "ar" ? "الأمام" : "Avant")
            : i === 1
            ? (currentLang === "ar" ? "الخلف" : "Dos")
            : "#" + (i + 1);
          const bdr = i === 0 ? "#ffffff" : "rgba(255,255,255,0.18)";
          const op = i === 0 ? "1" : "0.65";
          return (
            '<button type="button" data-modal-img="' +
            escapeHtml(u) +
            '" style="display:inline-flex; align-items:center; gap:6px; background:#0d0d11; color:#fff; border:2px solid ' +
            bdr +
            "; opacity:" +
            op +
            '; border-radius:8px; padding:4px 10px 4px 6px; cursor:pointer; font-size:0.76rem; font-weight:800;">' +
            '<img src="' +
            escapeHtml(u) +
            '" alt="" style="width:32px; height:40px; object-fit:cover; border-radius:4px;">' +
            "<span>" +
            label +
            "</span></button>"
          );
        })
        .join("");
    } else {
      thumbsEl.style.display = "none";
      thumbsEl.innerHTML = "";
    }
    document.getElementById("modal-prod-cat").textContent = prod.cat || "";
    document.getElementById("modal-prod-title").textContent = getProdTitle(prod);
    document.getElementById("modal-prod-price").textContent = prod.price + " " + currency;
    document.getElementById("modal-prod-oldprice").textContent =
      prod.oldPrice && prod.oldPrice > prod.price ? prod.oldPrice + " " + currency : "";
    document.getElementById("modal-prod-desc").textContent = getProdDesc(prod);

    renderModalOptions();
    updateModalTotals();

    document.getElementById("product-modal-backdrop").classList.add("open");
    document.body.style.overflow = "hidden";

    Store.trackPixel("ViewContent", {
      content_name: getProdTitle(prod),
      content_ids: [prod.id],
      value: prod.price,
      currency: "MAD"
    });
  }

  function closeProductModal() {
    document.getElementById("product-modal-backdrop").classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderModalOptions() {
    if (!activeProduct) return;
    const sizesWrap = document.getElementById("modal-sizes-wrap");
    sizesWrap.innerHTML = (activeProduct.sizes || ["Unique"])
      .map(function (s) {
        const cls = s === selectedSize ? "opt-pill selected" : "opt-pill";
        return (
          '<button type="button" class="' +
          cls +
          '" data-pick-size="' +
          escapeHtml(s) +
          '">' +
          escapeHtml(s) +
          "</button>"
        );
      })
      .join("");

    const colorsBlock = document.getElementById("modal-colors-block");
    const colorsWrap = document.getElementById("modal-colors-wrap");
    const colors = activeProduct.colors || [];
    if (colors.length <= 1) {
      colorsBlock.style.display = "none";
    } else {
      colorsBlock.style.display = "";
      colorsWrap.innerHTML = colors
        .map(function (c) {
          const cls = c === selectedColor ? "opt-pill selected" : "opt-pill";
          return (
            '<button type="button" class="' +
            cls +
            '" data-pick-color="' +
            escapeHtml(c) +
            '">' +
            escapeHtml(c) +
            "</button>"
          );
        })
        .join("");
    }
    document.getElementById("qty-display").textContent = String(selectedQty);
  }

  function updateModalTotals() {
    if (!activeProduct) return;
    const cfg = Store.getConfig();
    const currency = cfg.currency || "DH";
    const sub = Number(activeProduct.price) * selectedQty;
    const calc = Store.calcTotals(sub, selectedQty);

    document.getElementById("sum-subtotal").textContent = calc.subtotal + " " + currency;
    document.getElementById("sum-shipping").textContent = calc.isFreeShipping
      ? t("sumFree")
      : calc.shipping + " " + currency;
    document.getElementById("sum-total").textContent = calc.total + " " + currency;
  }

  function validatePhone(phone) {
    const digits = String(phone || "").replace(/\D/g, "");
    return digits.length >= 9 && digits.length <= 14;
  }

  function formatOrderWhatsAppSummary(order) {
    const lines = [
      "⚔️ *COMMANDE VINKO STORE* ⚔️",
      "🔖 Réf : *" + order.id + "*",
      "------------------------"
    ];
    (order.items || []).forEach(function (it) {
      lines.push(
        "• *" +
          it.title +
          "* | Taille: *" +
          it.size +
          "* | Qté: *" +
          it.qty +
          "* (" +
          it.price * it.qty +
          " DH)"
      );
    });
    lines.push("------------------------");
    lines.push("🚚 Livraison : " + (order.shipping === 0 ? "OFFERTE" : order.shipping + " DH"));
    lines.push("💵 *TOTAL COD : " + order.total + " DH*");
    lines.push("------------------------");
    lines.push("👤 Nom : " + order.customer.name);
    lines.push("📞 Tél : " + order.customer.phone);
    lines.push("🏙️ Ville : " + order.customer.city);
    lines.push("📍 Adresse : " + order.customer.address);
    return lines.join("\n");
  }

  function showOrderSuccess(savedOrder) {
    const waSummaryUrl = Store.buildWhatsAppUrl(formatOrderWhatsAppSummary(savedOrder));
    document.getElementById("cart-modal-backdrop").classList.remove("open");
    document.getElementById("product-modal-backdrop").classList.add("open");
    document.getElementById("modal-order-view").style.display = "none";
    document.getElementById("modal-success-view").style.display = "block";
    document.getElementById("success-order-ref").textContent = "#" + savedOrder.id;
    document.getElementById("success-wa-confirm-link").href = waSummaryUrl;
    if (!Store.getConfig().webhookUrl) {
      window.open(waSummaryUrl, "_blank");
    }
  }

  function updateCartBadge() {
    const cart = Store.getCart();
    const count = cart.reduce(function (acc, it) {
      return acc + (Number(it.qty) || 1);
    }, 0);
    const el = document.getElementById("cart-count");
    if (el) el.textContent = String(count);
  }

  function renderCartModal() {
    const cart = Store.getCart();
    const container = document.getElementById("cart-items-container");
    const form = document.getElementById("cart-cod-form");
    const cfg = Store.getConfig();
    const currency = cfg.currency || "DH";

    if (cart.length === 0) {
      container.innerHTML =
        '<div style="padding:28px 12px; text-align:center; color:var(--steel-400);">' +
        escapeHtml(t("cartEmpty")) +
        "</div>";
      form.style.display = "none";
      return;
    }

    form.style.display = "block";
    let subtotal = 0;
    let totalQty = 0;

    container.innerHTML = cart
      .map(function (it, idx) {
        subtotal += Number(it.price) * Number(it.qty);
        totalQty += Number(it.qty);
        return (
          '<div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px; background:var(--bg-surface); border:1px solid var(--border-hairline); border-radius:8px; margin-bottom:8px;">' +
          '  <div style="display:flex; align-items:center; gap:10px;">' +
          '    <img src="' +
          escapeHtml(it.image || "favicon.svg") +
          '" alt="" style="width:46px; height:54px; object-fit:cover; border-radius:5px;">' +
          "    <div>" +
          '      <div style="font-weight:800; font-size:0.88rem;">' +
          escapeHtml(it.title) +
          "</div>" +
          '      <div style="font-size:0.78rem; color:var(--steel-400);">Taille: ' +
          escapeHtml(it.size) +
          " • Qté: " +
          it.qty +
          "</div>" +
          "    </div>" +
          "  </div>" +
          '  <div style="display:flex; align-items:center; gap:10px;">' +
          '    <strong class="display-font" style="font-size:0.95rem;">' +
          it.price * it.qty +
          " " +
          escapeHtml(currency) +
          "</strong>" +
          '    <button type="button" data-remove-cart="' +
          idx +
          '" style="background:none;border:none;color:var(--danger);cursor:pointer;font-size:1rem;">✕</button>' +
          "  </div>" +
          "</div>"
        );
      })
      .join("");

    const calc = Store.calcTotals(subtotal, totalQty);
    document.getElementById("cart-sum-subtotal").textContent = calc.subtotal + " " + currency;
    document.getElementById("cart-sum-shipping").textContent = calc.isFreeShipping
      ? t("sumFree")
      : calc.shipping + " " + currency;
    document.getElementById("cart-sum-total").textContent = calc.total + " " + currency;
  }

  document.addEventListener("DOMContentLoaded", function () {
    Store.initMetaPixel();
    applyLanguage();
    if (Store.syncFromCloud) {
      Store.syncFromCloud().then(function (changed) {
        if (changed) {
          applyBrandingAndLinks();
          renderProducts();
          const dp = new URLSearchParams(window.location.search).get("product");
          if (dp && document.getElementById("product-modal-backdrop").classList.contains("open")) {
            openProductModal(dp);
          }
        }
      });
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get("from") === "ig" || params.get("utm_source") === "instagram") {
      const banner = document.getElementById("ad-visitor-banner");
      if (banner) banner.style.display = "block";
    }
    const deepProd = params.get("product");
    if (deepProd) {
      setTimeout(function () {
        openProductModal(deepProd);
      }, 150);
    }

    document.getElementById("lang-toggle-btn").addEventListener("click", function () {
      currentLang = currentLang === "ar" ? "fr" : "ar";
      Store.setLang(currentLang);
      applyLanguage();
    });

    document.getElementById("category-tabs").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCat = btn.getAttribute("data-cat");
      document.querySelectorAll(".cat-btn").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      renderProducts();
    });

    document.getElementById("search-input").addEventListener("input", function (e) {
      searchQuery = e.target.value.trim();
      renderProducts();
    });

    document.getElementById("products-grid").addEventListener("click", function (e) {
      const cardImgBtn = e.target.closest("[data-card-img]");
      if (cardImgBtn) {
        e.stopPropagation();
        const mediaWrap = cardImgBtn.closest(".product-media");
        if (mediaWrap) {
          const imgEl = mediaWrap.querySelector("img");
          if (imgEl) imgEl.src = cardImgBtn.getAttribute("data-card-img");
          mediaWrap.querySelectorAll("[data-card-img]").forEach(function (b) {
            if (b === cardImgBtn) {
              b.style.background = "#ffffff";
              b.style.color = "#070709";
              b.style.borderColor = "#ffffff";
            } else {
              b.style.background = "rgba(7,7,9,0.82)";
              b.style.color = "#e4e4e7";
              b.style.borderColor = "rgba(255,255,255,0.28)";
            }
          });
        }
        return;
      }

      const waBtn = e.target.closest("[data-wa-prod]");
      if (waBtn) {
        const pid = waBtn.getAttribute("data-wa-prod");
        const prod = Store.getProducts().find(function (x) {
          return x.id === pid;
        });
        if (prod) {
          const msg =
            currentLang === "ar"
              ? "السلام عليكم VINKO STORE، بغيت نكموندي هاد الموديل:\n• " +
                getProdTitle(prod) +
                "\n• الثمن: " +
                prod.price +
                " DH"
              : "Bonjour VINKO STORE, je souhaite commander ce modèle :\n• " +
                getProdTitle(prod) +
                "\n• Prix : " +
                prod.price +
                " DH";
          Store.trackPixel("Lead", { content_name: getProdTitle(prod) });
          window.open(Store.buildWhatsAppUrl(msg), "_blank");
        }
        return;
      }

      const openTrigger = e.target.closest("[data-open-prod]");
      if (openTrigger) {
        openProductModal(openTrigger.getAttribute("data-open-prod"));
      }
    });

    document.getElementById("modal-sizes-wrap").addEventListener("click", function (e) {
      const b = e.target.closest("[data-pick-size]");
      if (!b) return;
      selectedSize = b.getAttribute("data-pick-size");
      renderModalOptions();
    });

    document.getElementById("modal-colors-wrap").addEventListener("click", function (e) {
      const b = e.target.closest("[data-pick-color]");
      if (!b) return;
      selectedColor = b.getAttribute("data-pick-color");
      renderModalOptions();
    });

    document.getElementById("qty-minus").addEventListener("click", function () {
      if (selectedQty > 1) {
        selectedQty--;
        renderModalOptions();
        updateModalTotals();
      }
    });

    document.getElementById("qty-plus").addEventListener("click", function () {
      if (selectedQty < 10) {
        selectedQty++;
        renderModalOptions();
        updateModalTotals();
      }
    });

    document.getElementById("close-product-modal").addEventListener("click", closeProductModal);
    document.getElementById("success-back-btn").addEventListener("click", closeProductModal);
    document.getElementById("product-modal-backdrop").addEventListener("click", function (e) {
      if (e.target === this) closeProductModal();
    });

    document.getElementById("direct-cod-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!activeProduct) return;

      const name = document.getElementById("cod-name").value.trim();
      const phone = document.getElementById("cod-phone").value.trim();
      const city = document.getElementById("cod-city").value.trim();
      const address = document.getElementById("cod-address").value.trim();

      if (!validatePhone(phone)) {
        alert(
          currentLang === "ar"
            ? "مرجو إدخال رقم هاتف صحيح (مثلا 0612345678)"
            : "Veuillez entrer un numéro de téléphone valide"
        );
        return;
      }

      const sub = Number(activeProduct.price) * selectedQty;
      const calc = Store.calcTotals(sub, selectedQty);

      const saved = Store.saveOrder({
        source: params.get("from") || "site_direct",
        customer: { name: name, phone: phone, city: city, address: address },
        items: [
          {
            id: activeProduct.id,
            title: getProdTitle(activeProduct),
            size: selectedSize,
            color: selectedColor,
            qty: selectedQty,
            price: Number(activeProduct.price)
          }
        ],
        subtotal: calc.subtotal,
        shipping: calc.shipping,
        total: calc.total
      });

      e.target.reset();
      showOrderSuccess(saved);
    });

    document.getElementById("modal-wa-order-btn").addEventListener("click", function () {
      if (!activeProduct) return;
      const sub = Number(activeProduct.price) * selectedQty;
      const calc = Store.calcTotals(sub, selectedQty);
      const name = document.getElementById("cod-name").value.trim();
      const city = document.getElementById("cod-city").value.trim();

      let msg =
        currentLang === "ar"
          ? "السلام عليكم VINKO STORE، بغيت نكموندي:\n" +
            "• *" +
            getProdTitle(activeProduct) +
            "*\n" +
            "• المقاس: *" +
            selectedSize +
            "* | الكمية: *" +
            selectedQty +
            "*\n" +
            "• المجموع بالتوصيل: *" +
            calc.total +
            " DH*"
          : "Bonjour VINKO STORE, je souhaite commander :\n" +
            "• *" +
            getProdTitle(activeProduct) +
            "*\n" +
            "• Taille : *" +
            selectedSize +
            "* | Qté : *" +
            selectedQty +
            "*\n" +
            "• Total avec livraison : *" +
            calc.total +
            " DH*";

      if (name) msg += "\n👤 " + name;
      if (city) msg += "\n🏙️ " + city;

      Store.trackPixel("Lead", {
        content_name: getProdTitle(activeProduct),
        value: calc.total,
        currency: "MAD"
      });
      window.open(Store.buildWhatsAppUrl(msg), "_blank");
    });

    document.getElementById("add-to-cart-btn").addEventListener("click", function () {
      if (!activeProduct) return;
      const cart = Store.getCart();
      const existing = cart.find(function (c) {
        return c.id === activeProduct.id && c.size === selectedSize && c.color === selectedColor;
      });
      if (existing) {
        existing.qty += selectedQty;
      } else {
        cart.push({
          id: activeProduct.id,
          title: getProdTitle(activeProduct),
          size: selectedSize,
          color: selectedColor,
          qty: selectedQty,
          price: Number(activeProduct.price),
          image: activeProduct.image
        });
      }
      Store.saveCart(cart);
      updateCartBadge();
      closeProductModal();
      renderCartModal();
      document.getElementById("cart-modal-backdrop").classList.add("open");
    });

    document.getElementById("open-cart-btn").addEventListener("click", function () {
      renderCartModal();
      document.getElementById("cart-modal-backdrop").classList.add("open");
    });

    document.getElementById("close-cart-modal").addEventListener("click", function () {
      document.getElementById("cart-modal-backdrop").classList.remove("open");
    });

    document.getElementById("cart-modal-backdrop").addEventListener("click", function (e) {
      if (e.target === this) this.classList.remove("open");
    });

    document.getElementById("cart-items-container").addEventListener("click", function (e) {
      const rm = e.target.closest("[data-remove-cart]");
      if (!rm) return;
      const idx = Number(rm.getAttribute("data-remove-cart"));
      const cart = Store.getCart();
      cart.splice(idx, 1);
      Store.saveCart(cart);
      updateCartBadge();
      renderCartModal();
    });

    document.getElementById("cart-cod-form").addEventListener("submit", function (e) {
      e.preventDefault();
      const cart = Store.getCart();
      if (cart.length === 0) return;

      const name = document.getElementById("cart-cod-name").value.trim();
      const phone = document.getElementById("cart-cod-phone").value.trim();
      const city = document.getElementById("cart-cod-city").value.trim();
      const address = document.getElementById("cart-cod-address").value.trim();

      if (!validatePhone(phone)) {
        alert(
          currentLang === "ar"
            ? "مرجو إدخال رقم هاتف صحيح"
            : "Veuillez entrer un numéro de téléphone valide"
        );
        return;
      }

      let sub = 0;
      let qty = 0;
      cart.forEach(function (c) {
        sub += Number(c.price) * Number(c.qty);
        qty += Number(c.qty);
      });
      const calc = Store.calcTotals(sub, qty);

      const saved = Store.saveOrder({
        source: "cart_cod",
        customer: { name: name, phone: phone, city: city, address: address },
        items: cart,
        subtotal: calc.subtotal,
        shipping: calc.shipping,
        total: calc.total
      });

      Store.saveCart([]);
      updateCartBadge();
      e.target.reset();
      showOrderSuccess(saved);
    });

    document.getElementById("cart-wa-btn").addEventListener("click", function () {
      const cart = Store.getCart();
      if (cart.length === 0) return;
      let sub = 0;
      let qty = 0;
      const itemLines = cart.map(function (c) {
        sub += Number(c.price) * Number(c.qty);
        qty += Number(c.qty);
        return "• " + c.title + " (" + c.size + ") x" + c.qty + " = " + c.price * c.qty + " DH";
      });
      const calc = Store.calcTotals(sub, qty);
      const msg =
        "⚔️ *PANIER VINKO STORE* ⚔️\n" +
        itemLines.join("\n") +
        "\n🚚 Livraison: " +
        (calc.isFreeShipping ? "OFFERTE" : calc.shipping + " DH") +
        "\n💵 *Total: " +
        calc.total +
        " DH*";
      Store.trackPixel("Lead", { value: calc.total, currency: "MAD" });
      window.open(Store.buildWhatsAppUrl(msg), "_blank");
    });
  });
})();
