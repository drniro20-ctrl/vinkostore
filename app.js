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
  let editingCustomerMode = false;
  let editingCartCustomerMode = false;

  function showShopToast(msg) {
    const toast = document.getElementById("shop-toast");
    const txt = document.getElementById("shop-toast-txt");
    const cBtn = document.getElementById("shop-toast-cart-btn");
    if (!toast || !txt) return;
    txt.textContent = msg;
    if (cBtn) {
      cBtn.textContent = currentLang === "ar" ? "عرض السلة 🛍️" : "Voir panier 🛍️";
    }
    toast.style.display = "inline-flex";
    clearTimeout(window._vinkoShopToastTimer);
    window._vinkoShopToastTimer = setTimeout(function () {
      toast.style.display = "none";
    }, 4500);
  }

  function setFieldsRequired(ids, isReq) {
    ids.forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (isReq) el.setAttribute("required", "required");
      else el.removeAttribute("required");
    });
  }

  function syncModalSavedCustomerUI() {
    const savedCust = Store.getSavedCustomer ? Store.getSavedCustomer() : null;
    const banner = document.getElementById("saved-cust-banner");
    const fieldsWrap = document.getElementById("cod-fields-wrap");
    const submitBtn = document.getElementById("cod-submit-btn");
    const addCartBtn = document.getElementById("add-to-cart-btn");
    if (!banner || !fieldsWrap || !submitBtn) return;

    if (savedCust) {
      document.getElementById("cod-name").value = savedCust.name || "";
      document.getElementById("cod-phone").value = savedCust.phone || "";
      document.getElementById("cod-city").value = savedCust.city || "";
      document.getElementById("cod-address").value = savedCust.address || "";
    }

    if (savedCust && !editingCustomerMode) {
      fieldsWrap.style.display = "none";
      setFieldsRequired(["cod-name", "cod-phone", "cod-city", "cod-address"], false);
      banner.style.display = "block";
      banner.innerHTML =
        '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">' +
        "  <div>" +
        '    <div style="font-size:0.78rem; font-weight:900; color:var(--success-ink); margin-bottom:3px;">' +
        (currentLang === "ar"
          ? "✓ معلومات التوصيل ديالك مسجلة (بلا ما تعاود تكتبها) :"
          : "✓ Vos coordonnées de livraison sont enregistrées :") +
        "</div>" +
        '    <div style="font-size:0.84rem; font-weight:800; color:var(--blade-white);">👤 ' +
        escapeHtml(savedCust.name) +
        " • 📞 " +
        escapeHtml(savedCust.phone) +
        "</div>" +
        '    <div style="font-size:0.78rem; color:var(--steel-300);">🏙️ ' +
        escapeHtml(savedCust.city) +
        " — " +
        escapeHtml(savedCust.address) +
        "</div>" +
        "  </div>" +
        '  <button type="button" id="edit-saved-cust-btn" style="background:var(--bg-elevated); color:var(--blade-white); border:1px solid var(--border-steel); border-radius:6px; padding:4px 9px; font-size:0.74rem; font-weight:800; cursor:pointer; white-space:nowrap;">' +
        (currentLang === "ar" ? "✏️ تعديل" : "✏️ Modifier") +
        "</button>" +
        "</div>";

      const editBtn = document.getElementById("edit-saved-cust-btn");
      if (editBtn) {
        editBtn.addEventListener("click", function () {
          editingCustomerMode = true;
          syncModalSavedCustomerUI();
        });
      }

      if (addCartBtn) addCartBtn.style.display = "none";
      submitBtn.textContent =
        currentLang === "ar"
          ? "➕ أضف للسلة مباشرة (بنفس معلوماتك)"
          : "+ Ajouter directement au panier";
    } else {
      banner.style.display = "none";
      fieldsWrap.style.display = "block";
      setFieldsRequired(["cod-name", "cod-phone", "cod-city", "cod-address"], true);
      if (addCartBtn) addCartBtn.style.display = "";
      submitBtn.textContent = t("btnSubmitCod");
    }
  }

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
    syncThemeToggleLabel();
    renderProducts();
    updateCartBadge();
  }

  function getActiveTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    return attr === "dark" ? "dark" : "light";
  }

  function syncThemeToggleLabel() {
    const lbl = document.getElementById("theme-toggle-lbl");
    const btn = document.getElementById("theme-toggle-btn");
    const isDark = getActiveTheme() === "dark";
    if (lbl) {
      lbl.textContent = isDark
        ? (currentLang === "ar" ? "نهار" : "Jour")
        : (currentLang === "ar" ? "ليل" : "Nuit");
    }
    if (btn) {
      const tip = isDark
        ? (currentLang === "ar" ? "التحويل للوضع النهاري (أبيض)" : "Passer en mode Jour (Blanc)")
        : (currentLang === "ar" ? "التحويل للوضع الليلي (أسود)" : "Passer en mode Nuit (Noir)");
      btn.setAttribute("title", tip);
      btn.setAttribute("aria-label", tip);
    }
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

    const allProds = Store.getProducts();
    const heroTagEl = document.querySelector(".hero-model-tag");
    const heroTargetId = (heroTagEl && heroTagEl.getAttribute("data-open-prod")) || "vinko-veste-cuir-noir";
    const activeHeroProd = allProds.find(function (x) { return x.id === heroTargetId; });
    const heroPriceEl = document.querySelector(".hero-model-tag strong");
    if (activeHeroProd && heroPriceEl) {
      heroPriceEl.textContent = activeHeroProd.price + " " + currency + " →";
    }

    const products = allProds.filter(function (p) {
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
                  : idx === 2
                  ? (currentLang === "ar" ? "التفاصيل 🔍" : "Détails 🔍")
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

  let inlineZoom = { scale: 1, tx: 0, ty: 0 };
  let lbZoom = { scale: 1, tx: 0, ty: 0 };

  function clampVal(v, minV, maxV) {
    return Math.max(minV, Math.min(maxV, v));
  }

  function applyInlineZoom() {
    const stage = document.getElementById("modal-img-stage");
    const img = document.getElementById("modal-prod-img");
    const hint = document.getElementById("modal-zoom-hint");
    if (!stage || !img) return;
    if (inlineZoom.scale <= 1.01) {
      inlineZoom.scale = 1;
      inlineZoom.tx = 0;
      inlineZoom.ty = 0;
      img.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
      stage.classList.remove("is-zoomed");
      if (hint) {
        hint.textContent = currentLang === "ar"
          ? "🔍 إضغط على أي مكان للزوم"
          : "🔍 Cliquez pour zoomer";
      }
    } else {
      img.style.transform =
        "translate3d(" + inlineZoom.tx + "px, " + inlineZoom.ty + "px, 0px) scale(" + inlineZoom.scale + ")";
      stage.classList.add("is-zoomed");
      if (hint) {
        hint.textContent = currentLang === "ar"
          ? "✋ حرّك للتفاصيل • إضغط لإلغاء الزوم"
          : "✋ Glissez • Cliquez pour dézoomer";
      }
    }
  }

  function applyLbZoom() {
    const stage = document.getElementById("vinko-lb-stage");
    const img = document.getElementById("vinko-lb-img");
    const badge = document.getElementById("lb-zoom-level");
    if (!stage || !img) return;
    if (lbZoom.scale <= 1.02) {
      lbZoom.scale = 1;
      lbZoom.tx = 0;
      lbZoom.ty = 0;
      img.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
      stage.classList.remove("is-zoomed");
      if (badge) badge.textContent = "1x";
    } else {
      img.style.transform =
        "translate3d(" + lbZoom.tx + "px, " + lbZoom.ty + "px, 0px) scale(" + lbZoom.scale + ")";
      stage.classList.add("is-zoomed");
      if (badge) badge.textContent = lbZoom.scale.toFixed(1).replace(".0", "") + "x";
    }
  }

  function clampLbPan(scale, tx, ty) {
    const stage = document.getElementById("vinko-lb-stage");
    const img = document.getElementById("vinko-lb-img");
    if (!stage || !img) return { tx: tx, ty: ty };
    const sr = stage.getBoundingClientRect();
    const baseW = img.offsetWidth || sr.width * 0.8;
    const baseH = img.offsetHeight || sr.height * 0.8;
    const maxX = Math.max(0, (baseW * scale - sr.width) / 2 + 48);
    const maxY = Math.max(0, (baseH * scale - sr.height) / 2 + 48);
    return {
      tx: clampVal(tx, -maxX, maxX),
      ty: clampVal(ty, -maxY, maxY)
    };
  }

  function openFullscreenLightbox(initialSrc) {
    const lb = document.getElementById("vinko-zoom-lightbox");
    const lbImg = document.getElementById("vinko-lb-img");
    const lbTitle = document.getElementById("lb-title");
    const lbThumbs = document.getElementById("lb-thumbs-row");
    const lbClose = document.getElementById("lb-close-btn");
    const lbTip = document.getElementById("lb-tip");
    if (!lb || !lbImg || !activeProduct) return;

    const src = initialSrc || document.getElementById("modal-prod-img").src || activeProduct.image;
    lbImg.src = src;
    lbTitle.textContent = getProdTitle(activeProduct);
    if (lbClose) lbClose.textContent = currentLang === "ar" ? "✕ إغلاق" : "✕ Fermer";
    if (lbTip) {
      lbTip.textContent = currentLang === "ar"
        ? "🔍 إضغط على أي بلاصة فالصورة باش تزومي عليها — وحرّك بصبعك باش تشوف التفاصيل"
        : "🔍 Cliquez sur n'importe quelle zone pour zoomer — glissez pour explorer";
    }

    lbZoom = { scale: 1, tx: 0, ty: 0 };
    applyLbZoom();

    const imgs = Array.isArray(activeProduct.images) && activeProduct.images.length > 1
      ? activeProduct.images
      : [];
    if (lbThumbs) {
      if (imgs.length > 1) {
        lbThumbs.style.display = "flex";
        lbThumbs.innerHTML = imgs
          .map(function (u, i) {
            const label = i === 0
              ? (currentLang === "ar" ? "الأمام" : "Avant")
              : i === 1
              ? (currentLang === "ar" ? "الخلف" : "Dos")
              : i === 2
              ? (currentLang === "ar" ? "التفاصيل 🔍" : "Détails 🔍")
              : "#" + (i + 1);
            const active = src.indexOf(u.split("?")[0]) !== -1;
            return (
              '<button type="button" data-lb-img="' +
              escapeHtml(u) +
              '" style="display:inline-flex; align-items:center; gap:6px; background:#111116; color:#fff; border:2px solid ' +
              (active ? "#ffffff" : "rgba(255,255,255,0.2)") +
              '; border-radius:8px; padding:4px 10px 4px 6px; cursor:pointer; font-size:0.76rem; font-weight:800;">' +
              '<img src="' +
              escapeHtml(u) +
              '" alt="" style="width:28px; height:36px; object-fit:cover; border-radius:4px;">' +
              "<span>" +
              label +
              "</span></button>"
            );
          })
          .join("");
      } else {
        lbThumbs.style.display = "none";
        lbThumbs.innerHTML = "";
      }
    }

    lb.classList.add("open");
  }

  window.VinkoOpenProduct = openProductModal;

  function closeFullscreenLightbox() {
    const lb = document.getElementById("vinko-zoom-lightbox");
    if (lb) lb.classList.remove("open");
    lbZoom = { scale: 1, tx: 0, ty: 0 };
    applyLbZoom();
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
    inlineZoom = { scale: 1, tx: 0, ty: 0 };
    applyInlineZoom();

    const fsBtn = document.getElementById("open-fullscreen-zoom");
    if (fsBtn) {
      fsBtn.textContent = currentLang === "ar" ? "⛶ شاشة كاملة HD" : "⛶ Plein écran HD";
    }

    let thumbsEl = document.getElementById("modal-gallery-thumbs");
    if (!thumbsEl) {
      thumbsEl = document.createElement("div");
      thumbsEl.id = "modal-gallery-thumbs";
      thumbsEl.style.cssText = "display:none; gap:8px; margin:4px 0 10px; flex-wrap:wrap;";
      const stg = document.getElementById("modal-img-stage") || modalImgEl;
      stg.insertAdjacentElement("afterend", thumbsEl);
    }
    if (!thumbsEl._bound) {
      thumbsEl._bound = true;
      thumbsEl.addEventListener("click", function (ev) {
        const btn = ev.target.closest("[data-modal-img]");
        if (!btn) return;
        const src = btn.getAttribute("data-modal-img");
        modalImgEl.src = src;
        inlineZoom = { scale: 1, tx: 0, ty: 0 };
        applyInlineZoom();
        thumbsEl.querySelectorAll("[data-modal-img]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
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
            : i === 2
            ? (currentLang === "ar" ? "التفاصيل 🔍" : "Détails 🔍")
            : "#" + (i + 1);
          const cls = i === 0 ? "modal-thumb-btn active" : "modal-thumb-btn";
          return (
            '<button type="button" class="' +
            cls +
            '" data-modal-img="' +
            escapeHtml(u) +
            '">' +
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

    editingCustomerMode = false;
    const sgDrawer = document.getElementById("size-guide-drawer");
    const sgBtn = document.getElementById("toggle-size-guide-btn");
    if (sgDrawer) sgDrawer.style.display = "none";
    if (sgBtn) sgBtn.classList.remove("open");
    syncModalSavedCustomerUI();
    renderModalOptions();
    renderSizeGuideTable();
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
    renderSizeGuideTable();
  }

  const SIZE_GUIDE_ROWS = [
    { sz: "S",   h: "160 – 170 cm", w: "50 – 62 kg" },
    { sz: "M",   h: "168 – 177 cm", w: "63 – 74 kg" },
    { sz: "L",   h: "175 – 183 cm", w: "75 – 85 kg" },
    { sz: "XL",  h: "180 – 189 cm", w: "86 – 96 kg" },
    { sz: "XXL", h: "185 – 195 cm", w: "97 – 112 kg" }
  ];

  function renderSizeGuideTable() {
    const drawer = document.getElementById("size-guide-drawer");
    if (!drawer || !activeProduct) return;
    const avail = activeProduct.sizes || [];
    const isAr = currentLang === "ar";
    const rowsHtml = SIZE_GUIDE_ROWS.map(function (r) {
      const hasIt = avail.indexOf(r.sz) !== -1;
      const isSel = selectedSize === r.sz;
      const trCls = (hasIt ? "sg-pickable" : "") + (isSel ? " sg-selected" : "");
      const statusBadge = hasIt
        ? '<span style="color:var(--success-ink); font-weight:900;">✓</span>'
        : '<span style="color:var(--steel-600);">—</span>';
      return (
        '<tr class="' + trCls.trim() + '"' + (hasIt ? ' data-sg-pick="' + r.sz + '"' : "") + '>' +
        '  <td><strong style="color:var(--blade-white);">' + r.sz + "</strong></td>" +
        '  <td dir="ltr">' + r.h + "</td>" +
        '  <td dir="ltr">' + r.w + "</td>" +
        "  <td>" + statusBadge + "</td>" +
        "</tr>"
      );
    }).join("");

    drawer.innerHTML =
      '<div style="font-weight:800; color:var(--blade-white); margin-bottom:6px; font-size:0.77rem;">' +
      (isAr
        ? "✨ فصالة Oversize مريحة — خذ مقاسك المعتاد (إضغط على المقاس لاختياره) :"
        : "✨ Coupe Oversize confortable — prenez votre taille habituelle :") +
      "</div>" +
      '<table class="size-guide-table">' +
      "  <thead><tr>" +
      "    <th>" + (isAr ? "المقاس" : "Taille") + "</th>" +
      "    <th>" + (isAr ? "الطول" : "Stature") + "</th>" +
      "    <th>" + (isAr ? "الوزن" : "Poids") + "</th>" +
      "    <th>" + (isAr ? "متوفر" : "Stock") + "</th>" +
      "  </tr></thead>" +
      "  <tbody>" + rowsHtml + "</tbody>" +
      "</table>";
  }

  (function bindSizeGuideEvents() {
    const sgBtn = document.getElementById("toggle-size-guide-btn");
    const sgDrawer = document.getElementById("size-guide-drawer");
    if (sgBtn && sgDrawer) {
      sgBtn.addEventListener("click", function () {
        const willOpen = sgDrawer.style.display === "none";
        sgDrawer.style.display = willOpen ? "block" : "none";
        sgBtn.classList.toggle("open", willOpen);
        if (willOpen) renderSizeGuideTable();
      });
      sgDrawer.addEventListener("click", function (ev) {
        const row = ev.target.closest("[data-sg-pick]");
        if (!row) return;
        selectedSize = row.getAttribute("data-sg-pick");
        renderModalOptions();
      });
    }
  })();

  function getExistingCombinedStats() {
    const ao = Store.getActiveOrder ? Store.getActiveOrder() : null;
    const cart = Store.getCart();
    let prevSub = 0;
    let prevQty = 0;
    if (ao && Array.isArray(ao.items)) {
      ao.items.forEach(function (x) {
        prevSub += Number(x.price || 0) * Number(x.qty || 1);
        prevQty += Number(x.qty || 1);
      });
    }
    cart.forEach(function (x) {
      prevSub += Number(x.price || 0) * Number(x.qty || 1);
      prevQty += Number(x.qty || 1);
    });
    return { prevSub: prevSub, prevQty: prevQty };
  }

  function updateModalTotals() {
    if (!activeProduct) return;
    const cfg = Store.getConfig();
    const currency = cfg.currency || "DH";
    const sub = Number(activeProduct.price) * selectedQty;
    const savedCust = Store.getSavedCustomer ? Store.getSavedCustomer() : null;
    const prev = savedCust ? getExistingCombinedStats() : { prevSub: 0, prevQty: 0 };
    const calc = Store.calcTotals(sub + prev.prevSub, selectedQty + prev.prevQty);
    const soloCalc = Store.calcTotals(sub, selectedQty);

    document.getElementById("sum-subtotal").textContent = sub + " " + currency;
    document.getElementById("sum-shipping").textContent = calc.isFreeShipping
      ? t("sumFree")
      : soloCalc.shipping + " " + currency;
    document.getElementById("sum-total").textContent =
      (calc.isFreeShipping ? sub : soloCalc.total) + " " + currency;
  }

  function normalizeTenDigitPhone(raw) {
    let s = String(raw || "").replace(/[٠-٩]/g, function (d) {
      return String(d.charCodeAt(0) - 1632);
    });
    let digits = s.replace(/\D/g, "");
    if (digits.indexOf("00212") === 0 && digits.length >= 14) {
      digits = "0" + digits.slice(5);
    } else if (digits.indexOf("212") === 0 && digits.length >= 12 && /^[567]/.test(digits.slice(3))) {
      digits = "0" + digits.slice(3);
    }
    return digits.slice(0, 10);
  }

  function bindStrictTenDigitPhone(inputEl) {
    if (!inputEl || inputEl._vinko10Bound) return;
    inputEl._vinko10Bound = true;
    inputEl.setAttribute("maxlength", "10");
    inputEl.setAttribute("inputmode", "numeric");
    inputEl.setAttribute("pattern", "[0-9]{10}");

    inputEl.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const navKeys = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
      if (navKeys.indexOf(e.key) !== -1) return;
      const isDigit = /^[0-9٠-٩]$/.test(e.key);
      if (!isDigit) {
        e.preventDefault();
        return;
      }
      const selLen = Math.abs((inputEl.selectionEnd || 0) - (inputEl.selectionStart || 0));
      const curDigits = normalizeTenDigitPhone(inputEl.value);
      if (curDigits.length >= 10 && selLen === 0) {
        e.preventDefault();
      }
    });

    inputEl.addEventListener("input", function () {
      const cleaned = normalizeTenDigitPhone(inputEl.value);
      if (inputEl.value !== cleaned) {
        inputEl.value = cleaned;
      }
    });
  }

  function validatePhone(phone) {
    const digits = normalizeTenDigitPhone(phone);
    return digits.length === 10;
  }

  function buildProductShareUrl(prodId) {
    if (!prodId) return "https://vinkostore.my";
    return "https://vinkostore.my/p/" + encodeURIComponent(prodId);
  }

  function formatOrderWhatsAppSummary(order) {
    const firstId = order && Array.isArray(order.items) && order.items[0] ? order.items[0].id : "";
    const previewLink = buildProductShareUrl(firstId);
    const lines = [
      previewLink,
      "",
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
          "*"
      );
    });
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
    const subNote = document.getElementById("success-sub-note");
    const backBtn = document.getElementById("success-back-btn");
    if (subNote) {
      subNote.textContent =
        currentLang === "ar"
          ? "معلومات التوصيل ديالك تسجلات! دابا تقدر ترجع للمتجر وتزيد أي بياسة خرى للسلة بضغطة وحدة بلا ما تعاود تكتب معلوماتك."
          : "Vos coordonnées sont enregistrées ! Vous pouvez maintenant ajouter d'autres articles en 1 clic sans ressaisir vos infos.";
    }
    if (backBtn) {
      backBtn.textContent =
        currentLang === "ar"
          ? "🛍️ متابعة التسوق وإضافة منتج آخر بنفس المعلومات"
          : "🛍️ Continuer & ajouter un autre article en 1 clic";
    }
    updateCartBadge();
  }

  function getBasketDisplayList() {
    const ao = Store.getActiveOrder ? Store.getActiveOrder() : null;
    const cart = Store.getCart();
    if (ao && Array.isArray(ao.items) && ao.items.length > 0) {
      return { mode: "active_order", items: ao.items, order: ao };
    }
    return { mode: "cart", items: cart, order: null };
  }

  function updateCartBadge() {
    const ao = Store.getActiveOrder ? Store.getActiveOrder() : null;
    const cart = Store.getCart();
    const list = (ao && Array.isArray(ao.items) ? ao.items : []).concat(cart);
    const count = list.reduce(function (acc, it) {
      return acc + (Number(it.qty) || 1);
    }, 0);
    const el = document.getElementById("cart-count");
    if (el) el.textContent = String(count);
  }

  function renderCartModal() {
    const savedCust = Store.getSavedCustomer ? Store.getSavedCustomer() : null;
    let cart = Store.getCart();
    let ao = Store.getActiveOrder ? Store.getActiveOrder() : null;

    // If customer has both an active order AND stray cart items, combine them seamlessly
    if (ao && cart.length > 0) {
      ao = Store.saveOrder({
        source: "cart_merge",
        customer: ao.customer,
        items: cart
      });
      Store.saveCart([]);
      cart = [];
      updateCartBadge();
    }

    const items = ao && Array.isArray(ao.items) && ao.items.length > 0 ? ao.items : cart;
    const isOrderMode = Boolean(ao && Array.isArray(ao.items) && ao.items.length > 0);

    const container = document.getElementById("cart-items-container");
    const savedSummaryBox = document.getElementById("cart-saved-cust-summary");
    const form = document.getElementById("cart-cod-form");
    const cfg = Store.getConfig();
    const currency = cfg.currency || "DH";

    if (items.length === 0) {
      container.innerHTML =
        '<div style="padding:28px 12px; text-align:center; color:var(--steel-400);">' +
        escapeHtml(t("cartEmpty")) +
        "</div>";
      if (savedSummaryBox) savedSummaryBox.style.display = "none";
      form.style.display = "none";
      return;
    }

    let subtotal = 0;
    let totalQty = 0;

    container.innerHTML = items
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
          '" data-remove-mode="' +
          (isOrderMode ? "order" : "cart") +
          '" style="background:none;border:none;color:var(--danger);cursor:pointer;font-size:1rem;">✕</button>' +
          "  </div>" +
          "</div>"
        );
      })
      .join("");

    const calc = Store.calcTotals(subtotal, totalQty);
    const activeCust = (ao && ao.customer) || savedCust;

    if (activeCust && !editingCartCustomerMode) {
      // If cart items exist without activeOrder yet, auto-promote or let 1-click confirm!
      form.style.display = "none";
      if (savedSummaryBox) {
        savedSummaryBox.style.display = "block";
        const waOrderObj = ao || {
          id: "PANIER",
          items: items,
          shipping: calc.shipping,
          total: calc.total,
          customer: activeCust
        };
        const waUrl = Store.buildWhatsAppUrl(formatOrderWhatsAppSummary(waOrderObj));
        savedSummaryBox.innerHTML =
          '<div style="background:rgba(34,197,94,0.09); border:1px solid rgba(34,197,94,0.38); border-radius:10px; padding:13px; margin-bottom:12px;">' +
          '  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">' +
          "    <div>" +
          '      <div style="font-size:0.8rem; font-weight:900; color:var(--success-ink); margin-bottom:4px;">' +
          (isOrderMode
            ? (currentLang === "ar"
                ? "✅ طلبك مسجل (#" + escapeHtml(ao.id) + ") — جميع المنتجات غادي يتشحنو لهاد العنوان :"
                : "✅ Commande enregistrée (#" + escapeHtml(ao.id) + ") — expédiée à :")
            : (currentLang === "ar"
                ? "📍 معلومات التوصيل المسجلة :"
                : "📍 Coordonnées enregistrées :")) +
          "</div>" +
          '      <div style="font-weight:800; font-size:0.88rem; color:var(--blade-white);">👤 ' +
          escapeHtml(activeCust.name) +
          " • 📞 " +
          escapeHtml(activeCust.phone) +
          "</div>" +
          '      <div style="font-size:0.8rem; color:var(--steel-300);">🏙️ ' +
          escapeHtml(activeCust.city) +
          " — " +
          escapeHtml(activeCust.address) +
          "</div>" +
          "    </div>" +
          '    <button type="button" id="edit-cart-cust-btn" style="background:var(--bg-elevated); color:var(--blade-white); border:1px solid var(--border-steel); border-radius:6px; padding:4px 9px; font-size:0.74rem; font-weight:800; cursor:pointer;">' +
          (currentLang === "ar" ? "✏️ تعديل" : "✏️ Modifier") +
          "</button>" +
          "  </div>" +
          "</div>" +
          '<div class="order-summary-mini">' +
          '  <div class="summary-line"><span>' +
          escapeHtml(t("sumSubtotal")) +
          "</span><strong>" +
          calc.subtotal +
          " " +
          escapeHtml(currency) +
          "</strong></div>" +
          '  <div class="summary-line"><span>' +
          escapeHtml(t("sumShipping")) +
          '</span><strong style="color:var(--success-ink);">' +
          (calc.isFreeShipping ? escapeHtml(t("sumFree")) : calc.shipping + " " + escapeHtml(currency)) +
          "</strong></div>" +
          '  <div class="summary-line total"><span>' +
          escapeHtml(t("sumTotal")) +
          '</span><span class="display-font" style="font-size:1.18rem;">' +
          calc.total +
          " " +
          escapeHtml(currency) +
          "</span></div>" +
          "</div>" +
          (!isOrderMode
            ? '<button type="button" id="one-tap-cart-confirm" class="btn btn-blade btn-block" style="margin-bottom:10px;">' +
              (currentLang === "ar" ? "✅ تأكيد السلة مباشرة بنفس المعلومات" : "✅ Confirmer le panier en 1 clic") +
              "</button>"
            : "") +
          '<button type="button" id="continue-shopping-cart-btn" class="btn ' +
          (isOrderMode ? "btn-blade" : "btn-outline-blade") +
          ' btn-block" style="margin-bottom:10px;">' +
          (currentLang === "ar" ? "🛍️ + أضف منتج آخر للسلة بضغطة واحدة" : "🛍️ + Ajouter un autre article en 1 clic") +
          "</button>" +
          '<a href="' +
          waUrl +
          '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-block">' +
          (currentLang === "ar" ? "💬 إرسال ملخص السلة عبر WhatsApp" : "💬 Envoyer le récapitulatif sur WhatsApp") +
          "</a>";

        const editCBtn = document.getElementById("edit-cart-cust-btn");
        if (editCBtn) {
          editCBtn.addEventListener("click", function () {
            editingCartCustomerMode = true;
            renderCartModal();
          });
        }
        const contBtn = document.getElementById("continue-shopping-cart-btn");
        if (contBtn) {
          contBtn.addEventListener("click", function () {
            document.getElementById("cart-modal-backdrop").classList.remove("open");
          });
        }
        const oneTapBtn = document.getElementById("one-tap-cart-confirm");
        if (oneTapBtn) {
          oneTapBtn.addEventListener("click", function () {
            const s = Store.saveOrder({
              source: "cart_cod",
              customer: activeCust,
              items: items,
              subtotal: calc.subtotal,
              shipping: calc.shipping,
              total: calc.total
            });
            Store.saveCart([]);
            updateCartBadge();
            renderCartModal();
            showShopToast(
              currentLang === "ar"
                ? "✅ تم تأكيد السلة (#" + s.id + ") !"
                : "✅ Commande #" + s.id + " confirmée !"
            );
          });
        }
      }
      return;
    }

    if (savedSummaryBox) savedSummaryBox.style.display = "none";
    form.style.display = "block";
    if (activeCust) {
      document.getElementById("cart-cod-name").value = activeCust.name || "";
      document.getElementById("cart-cod-phone").value = activeCust.phone || "";
      document.getElementById("cart-cod-city").value = activeCust.city || "";
      document.getElementById("cart-cod-address").value = activeCust.address || "";
    }
    document.getElementById("cart-sum-subtotal").textContent = calc.subtotal + " " + currency;
    document.getElementById("cart-sum-shipping").textContent = calc.isFreeShipping
      ? t("sumFree")
      : calc.shipping + " " + currency;
    document.getElementById("cart-sum-total").textContent = calc.total + " " + currency;
  }

  document.addEventListener("DOMContentLoaded", function () {
    Store.initMetaPixel();
    bindStrictTenDigitPhone(document.getElementById("cod-phone"));
    bindStrictTenDigitPhone(document.getElementById("cart-cod-phone"));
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

    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", function () {
        const next = getActiveTheme() === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("vinkostore_theme_v1", next);
        } catch (err) {}
        syncThemeToggleLabel();
      });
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

    const heroModelBox = document.querySelector(".hero-model-box");
    if (heroModelBox) {
      heroModelBox.style.cursor = "pointer";
      heroModelBox.addEventListener("click", function (ev) {
        ev.preventDefault();
        const tag = heroModelBox.querySelector(".hero-model-tag");
        const targetId = (tag && tag.getAttribute("data-open-prod")) || "vinko-veste-cuir-noir";
        openProductModal(targetId);
      });
    }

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
          const shareUrl = buildProductShareUrl(prod.id);
          const msg =
            currentLang === "ar"
              ? shareUrl +
                "\n\nالسلام عليكم VINKO STORE، بغيت نكموندي هاد الموديل:\n• *" +
                getProdTitle(prod) +
                "*"
              : shareUrl +
                "\n\nBonjour VINKO STORE, je souhaite commander ce modèle :\n• *" +
                getProdTitle(prod) +
                "*";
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

    // Interactive Spot-Zoom & Pan on Modal Product Stage
    (function setupModalStageZoom() {
      const stage = document.getElementById("modal-img-stage");
      const fsBtn = document.getElementById("open-fullscreen-zoom");
      if (fsBtn) {
        fsBtn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          openFullscreenLightbox();
        });
      }
      if (!stage) return;

      let ptrDown = false;
      let moved = false;
      let startX = 0;
      let startY = 0;
      let baseTx = 0;
      let baseTy = 0;

      stage.addEventListener("pointerdown", function (ev) {
        if (ev.target.closest("#open-fullscreen-zoom")) return;
        ptrDown = true;
        moved = false;
        startX = ev.clientX;
        startY = ev.clientY;
        baseTx = inlineZoom.tx;
        baseTy = inlineZoom.ty;
        if (inlineZoom.scale > 1.02 && stage.setPointerCapture) {
          try { stage.setPointerCapture(ev.pointerId); } catch (err) {}
        }
      });

      stage.addEventListener("pointermove", function (ev) {
        if (!ptrDown || inlineZoom.scale <= 1.02) return;
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
          moved = true;
          stage.classList.add("dragging");
        }
        if (!moved) return;
        const rect = stage.getBoundingClientRect();
        const s = inlineZoom.scale;
        inlineZoom.tx = clampVal(baseTx + dx, rect.width * (1 - s), 0);
        inlineZoom.ty = clampVal(baseTy + dy, rect.height * (1 - s), 0);
        applyInlineZoom();
      });

      function endInlinePtr(ev) {
        if (!ptrDown) return;
        ptrDown = false;
        stage.classList.remove("dragging");
        if (ev && ev.target && ev.target.closest && ev.target.closest("#open-fullscreen-zoom")) return;
        const dist = ev ? Math.hypot(ev.clientX - startX, ev.clientY - startY) : 99;
        if (!moved && dist < 9 && ev) {
          const rect = stage.getBoundingClientRect();
          const cx = ev.clientX - rect.left;
          const cy = ev.clientY - rect.top;
          if (inlineZoom.scale <= 1.05) {
            const targetS = 2.6;
            inlineZoom.scale = targetS;
            inlineZoom.tx = clampVal(rect.width / 2 - cx * targetS, rect.width * (1 - targetS), 0);
            inlineZoom.ty = clampVal(rect.height / 2 - cy * targetS, rect.height * (1 - targetS), 0);
          } else {
            inlineZoom = { scale: 1, tx: 0, ty: 0 };
          }
          applyInlineZoom();
        }
      }

      stage.addEventListener("pointerup", endInlinePtr);
      stage.addEventListener("pointercancel", function () {
        ptrDown = false;
        stage.classList.remove("dragging");
      });
    })();

    // Fullscreen HD Theater Spot-Zoom, Drag-Pan & Pinch-Zoom
    (function setupFullscreenLightbox() {
      const lb = document.getElementById("vinko-zoom-lightbox");
      const stage = document.getElementById("vinko-lb-stage");
      const closeBtn = document.getElementById("lb-close-btn");
      const zinBtn = document.getElementById("lb-zoom-in");
      const zoutBtn = document.getElementById("lb-zoom-out");
      const thumbsRow = document.getElementById("lb-thumbs-row");
      if (!lb || !stage) return;

      if (closeBtn) closeBtn.addEventListener("click", closeFullscreenLightbox);

      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && lb.classList.contains("open")) {
          closeFullscreenLightbox();
        }
      });

      if (zinBtn) {
        zinBtn.addEventListener("click", function () {
          const next = lbZoom.scale < 2 ? 2.2 : lbZoom.scale < 3.2 ? 3.4 : 3.4;
          const clamped = clampLbPan(next, lbZoom.tx * (next / lbZoom.scale), lbZoom.ty * (next / lbZoom.scale));
          lbZoom = { scale: next, tx: clamped.tx, ty: clamped.ty };
          applyLbZoom();
        });
      }

      if (zoutBtn) {
        zoutBtn.addEventListener("click", function () {
          if (lbZoom.scale > 2.4) {
            const clamped = clampLbPan(2.0, lbZoom.tx * (2.0 / lbZoom.scale), lbZoom.ty * (2.0 / lbZoom.scale));
            lbZoom = { scale: 2.0, tx: clamped.tx, ty: clamped.ty };
          } else {
            lbZoom = { scale: 1, tx: 0, ty: 0 };
          }
          applyLbZoom();
        });
      }

      if (thumbsRow) {
        thumbsRow.addEventListener("click", function (ev) {
          const b = ev.target.closest("[data-lb-img]");
          if (!b) return;
          const u = b.getAttribute("data-lb-img");
          document.getElementById("vinko-lb-img").src = u;
          document.getElementById("modal-prod-img").src = u;
          lbZoom = { scale: 1, tx: 0, ty: 0 };
          applyLbZoom();
          thumbsRow.querySelectorAll("[data-lb-img]").forEach(function (el) {
            el.style.borderColor = el === b ? "#ffffff" : "rgba(255,255,255,0.2)";
          });
        });
      }

      stage.addEventListener(
        "wheel",
        function (ev) {
          ev.preventDefault();
          const factor = ev.deltaY < 0 ? 1.22 : 0.82;
          const nextS = clampVal(lbZoom.scale * factor, 1, 4);
          if (nextS <= 1.02) {
            lbZoom = { scale: 1, tx: 0, ty: 0 };
          } else {
            const ratio = nextS / lbZoom.scale;
            const c = clampLbPan(nextS, lbZoom.tx * ratio, lbZoom.ty * ratio);
            lbZoom = { scale: nextS, tx: c.tx, ty: c.ty };
          }
          applyLbZoom();
        },
        { passive: false }
      );

      let pDown = false;
      let pMoved = false;
      let sx = 0;
      let sy = 0;
      let btx = 0;
      let bty = 0;
      let pinchStartDist = 0;
      let pinchStartScale = 1;

      stage.addEventListener(
        "touchstart",
        function (ev) {
          if (ev.touches.length === 2) {
            pDown = false;
            pinchStartDist = Math.hypot(
              ev.touches[0].clientX - ev.touches[1].clientX,
              ev.touches[0].clientY - ev.touches[1].clientY
            );
            pinchStartScale = lbZoom.scale;
          }
        },
        { passive: true }
      );

      stage.addEventListener(
        "touchmove",
        function (ev) {
          if (ev.touches.length === 2 && pinchStartDist > 10) {
            ev.preventDefault();
            stage.classList.add("dragging");
            const dist = Math.hypot(
              ev.touches[0].clientX - ev.touches[1].clientX,
              ev.touches[0].clientY - ev.touches[1].clientY
            );
            const nextS = clampVal(pinchStartScale * (dist / pinchStartDist), 1, 4);
            const c = clampLbPan(nextS, lbZoom.tx, lbZoom.ty);
            lbZoom = { scale: nextS, tx: nextS <= 1.02 ? 0 : c.tx, ty: nextS <= 1.02 ? 0 : c.ty };
            applyLbZoom();
          }
        },
        { passive: false }
      );

      stage.addEventListener("touchend", function () {
        stage.classList.remove("dragging");
        pinchStartDist = 0;
      });

      stage.addEventListener("pointerdown", function (ev) {
        if (! ev.isPrimary) return;
        pDown = true;
        pMoved = false;
        sx = ev.clientX;
        sy = ev.clientY;
        btx = lbZoom.tx;
        bty = lbZoom.ty;
        if (stage.setPointerCapture) {
          try { stage.setPointerCapture(ev.pointerId); } catch (err) {}
        }
      });

      stage.addEventListener("pointermove", function (ev) {
        if (!pDown || !ev.isPrimary || lbZoom.scale <= 1.02) return;
        const dx = ev.clientX - sx;
        const dy = ev.clientY - sy;
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
          pMoved = true;
          stage.classList.add("dragging");
        }
        if (!pMoved) return;
        const c = clampLbPan(lbZoom.scale, btx + dx, bty + dy);
        lbZoom.tx = c.tx;
        lbZoom.ty = c.ty;
        applyLbZoom();
      });

      stage.addEventListener("pointerup", function (ev) {
        if (!pDown || !ev.isPrimary) return;
        pDown = false;
        stage.classList.remove("dragging");
        const dist = Math.hypot(ev.clientX - sx, ev.clientY - sy);
        if (!pMoved && dist < 9) {
          const sr = stage.getBoundingClientRect();
          const cx = sr.left + sr.width / 2;
          const cy = sr.top + sr.height / 2;
          const ox = ev.clientX - cx;
          const oy = ev.clientY - cy;
          if (lbZoom.scale <= 1.05) {
            const targetS = 2.6;
            const c = clampLbPan(targetS, -targetS * ox, -targetS * oy);
            lbZoom = { scale: targetS, tx: c.tx, ty: c.ty };
          } else {
            lbZoom = { scale: 1, tx: 0, ty: 0 };
          }
          applyLbZoom();
        }
      });
    })();

    document.getElementById("direct-cod-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!activeProduct) return;

      const existingSavedCust = Store.getSavedCustomer ? Store.getSavedCustomer() : null;
      const wasInstantAdd = Boolean(existingSavedCust && !editingCustomerMode);

      const name = wasInstantAdd ? existingSavedCust.name : document.getElementById("cod-name").value.trim();
      const phone = wasInstantAdd ? existingSavedCust.phone : document.getElementById("cod-phone").value.trim();
      const city = wasInstantAdd ? existingSavedCust.city : document.getElementById("cod-city").value.trim();
      const address = wasInstantAdd ? existingSavedCust.address : document.getElementById("cod-address").value.trim();

      if (!validatePhone(phone)) {
        alert(
          currentLang === "ar"
            ? "مرجو إدخال رقم هاتف صحيح (مثلا 0612345678)"
            : "Veuillez entrer un numéro de téléphone valide"
        );
        return;
      }

      const newItem = {
        id: activeProduct.id,
        title: getProdTitle(activeProduct),
        size: selectedSize,
        color: selectedColor,
        qty: selectedQty,
        price: Number(activeProduct.price),
        image: activeProduct.image
      };

      const strayCart = Store.getCart();
      const allItemsToSave = strayCart.concat([newItem]);
      let sub = 0;
      let qty = 0;
      allItemsToSave.forEach(function (x) {
        sub += Number(x.price) * Number(x.qty);
        qty += Number(x.qty);
      });
      const calc = Store.calcTotals(sub, qty);

      const saved = Store.saveOrder({
        source: params.get("from") || "site_direct",
        customer: { name: name, phone: phone, city: city, address: address },
        items: allItemsToSave,
        subtotal: calc.subtotal,
        shipping: calc.shipping,
        total: calc.total
      });

      if (strayCart.length > 0) Store.saveCart([]);
      editingCustomerMode = false;
      updateCartBadge();

      if (wasInstantAdd) {
        const totalItemsCount = (saved.items || []).reduce(function (a, b) {
          return a + (Number(b.qty) || 1);
        }, 0);
        closeProductModal();
        showShopToast(
          currentLang === "ar"
            ? "✅ تزادت فالسلة مع معلوماتك! (" +
                totalItemsCount +
                " قطع" +
                (saved.shipping === 0 ? " • التوصيل فابور 🎁" : "") +
                ")"
            : "✅ Ajouté au panier (" + totalItemsCount + " art.) !"
        );
      } else {
        showOrderSuccess(saved);
      }
    });

    const toastCartBtn = document.getElementById("shop-toast-cart-btn");
    if (toastCartBtn) {
      toastCartBtn.addEventListener("click", function () {
        document.getElementById("shop-toast").style.display = "none";
        editingCartCustomerMode = false;
        renderCartModal();
        document.getElementById("cart-modal-backdrop").classList.add("open");
      });
    }

    document.getElementById("modal-wa-order-btn").addEventListener("click", function () {
      if (!activeProduct) return;
      const sub = Number(activeProduct.price) * selectedQty;
      const calc = Store.calcTotals(sub, selectedQty);
      const savedCust = Store.getSavedCustomer ? Store.getSavedCustomer() : null;
      const name = document.getElementById("cod-name").value.trim() || (savedCust && savedCust.name) || "";
      const city = document.getElementById("cod-city").value.trim() || (savedCust && savedCust.city) || "";
      const shareUrl = buildProductShareUrl(activeProduct.id);

      let msg =
        currentLang === "ar"
          ? shareUrl +
            "\n\nالسلام عليكم VINKO STORE، بغيت نكموندي:\n" +
            "• *" +
            getProdTitle(activeProduct) +
            "*\n" +
            "• المقاس: *" +
            selectedSize +
            "* | الكمية: *" +
            selectedQty +
            "*"
          : shareUrl +
            "\n\nBonjour VINKO STORE, je souhaite commander :\n" +
            "• *" +
            getProdTitle(activeProduct) +
            "*\n" +
            "• Taille : *" +
            selectedSize +
            "* | Qté : *" +
            selectedQty +
            "*";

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
      editingCartCustomerMode = false;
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
      const mode = rm.getAttribute("data-remove-mode");
      if (mode === "order" && Store.getActiveOrder && Store.updateActiveOrderItems) {
        const ao = Store.getActiveOrder();
        if (ao && Array.isArray(ao.items)) {
          const next = ao.items.slice();
          next.splice(idx, 1);
          Store.updateActiveOrderItems(next);
        }
      } else {
        const cart = Store.getCart();
        cart.splice(idx, 1);
        Store.saveCart(cart);
      }
      updateCartBadge();
      renderCartModal();
    });

    document.getElementById("cart-cod-form").addEventListener("submit", function (e) {
      e.preventDefault();
      const ao = Store.getActiveOrder ? Store.getActiveOrder() : null;
      const cart = Store.getCart();
      if (cart.length === 0 && (!ao || !ao.items || ao.items.length === 0)) return;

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

      if (ao && cart.length === 0 && Store.updateActiveOrderItems) {
        Store.updateActiveOrderItems(ao.items, {
          name: name,
          phone: phone,
          city: city,
          address: address
        });
        editingCartCustomerMode = false;
        renderCartModal();
        showShopToast(
          currentLang === "ar" ? "✅ تم تحديث معلومات التوصيل !" : "✅ Coordonnées mises à jour !"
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
      editingCartCustomerMode = false;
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
        return "• *" + c.title + "* | Taille: *" + c.size + "* | Qté: *" + c.qty + "*";
      });
      const calc = Store.calcTotals(sub, qty);
      const shareUrl = buildProductShareUrl(cart[0] && cart[0].id);
      const msg =
        shareUrl +
        "\n\n⚔️ *COMMANDE VINKO STORE* ⚔️\n" +
        itemLines.join("\n");
      Store.trackPixel("Lead", { value: calc.total, currency: "MAD" });
      window.open(Store.buildWhatsAppUrl(msg), "_blank");
    });
  });
})();
