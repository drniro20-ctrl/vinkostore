/* =========================================================================
   VINKO STORE — INTERACTIVE OVERSIZE SIZE GUIDE & 10-DIGIT PHONE GUARD
   ========================================================================= */
(function () {
  // 1. Strict 10-Digit Numeric Phone Cap (#cod-phone & #cart-cod-phone)
  function normalizeTenDigitPhone(raw) {
    var s = String(raw || "").replace(/[٠-٩]/g, function (d) {
      return String(d.charCodeAt(0) - 1632);
    });
    var digits = s.replace(/\D/g, "");
    if (digits.indexOf("00212") === 0 && digits.length >= 14) {
      digits = "0" + digits.slice(5);
    } else if (digits.indexOf("212") === 0 && digits.length >= 12 && /^[567]/.test(digits.slice(3))) {
      digits = "0" + digits.slice(3);
    }
    return digits.slice(0, 10);
  }

  function enforceTenDigitInput(el) {
    if (!el || el._vinkoPhone10) return;
    el._vinkoPhone10 = true;
    el.setAttribute("maxlength", "10");
    el.setAttribute("inputmode", "numeric");
    el.setAttribute("pattern", "[0-9]{10}");
    if (el.value) {
      el.value = normalizeTenDigitPhone(el.value);
    }

    el.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var allow = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
      if (allow.indexOf(e.key) !== -1) return;
      if (!/^[0-9٠-٩]$/.test(e.key)) {
        e.preventDefault();
        return;
      }
      var sel = Math.abs((el.selectionEnd || 0) - (el.selectionStart || 0));
      if (normalizeTenDigitPhone(el.value).length >= 10 && sel === 0) {
        e.preventDefault();
      }
    });

    el.addEventListener("beforeinput", function (e) {
      if (!e.data) return;
      var incoming = normalizeTenDigitPhone(e.data);
      if (!incoming) {
        e.preventDefault();
        return;
      }
      var sel = Math.abs((el.selectionEnd || 0) - (el.selectionStart || 0));
      if (normalizeTenDigitPhone(el.value).length - sel >= 10) {
        e.preventDefault();
      }
    });

    el.addEventListener("input", function () {
      var clean = normalizeTenDigitPhone(el.value);
      if (el.value !== clean) {
        el.value = clean;
      }
    });

    el.addEventListener("paste", function (e) {
      e.preventDefault();
      var txt = (e.clipboardData || window.clipboardData).getData("text") || "";
      var start = el.selectionStart || 0;
      var end = el.selectionEnd || 0;
      var combined = el.value.slice(0, start) + txt + el.value.slice(end);
      el.value = normalizeTenDigitPhone(combined);
    });
  }

  ["cod-phone", "cart-cod-phone"].forEach(function (id) {
    enforceTenDigitInput(document.getElementById(id));
  });

  // Also ensure form submit requires exact 10 digits
  ["direct-cod-form", "cart-cod-form"].forEach(function (fid) {
    var form = document.getElementById(fid);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      var phEl = document.getElementById(fid === "direct-cod-form" ? "cod-phone" : "cart-cod-phone");
      if (!phEl || !phEl.hasAttribute("required")) return;
      var clean = normalizeTenDigitPhone(phEl.value);
      phEl.value = clean;
      if (clean.length !== 10) {
        e.preventDefault();
        e.stopImmediatePropagation();
        var isFr = (document.documentElement.lang || "ar").toLowerCase().indexOf("fr") === 0;
        alert(isFr ? "Veuillez entrer un numéro valide de 10 chiffres (ex: 0612345678)" : "مرجو إدخال رقم هاتف مكون من 10 أرقام (مثلاً 0612345678)");
        phEl.focus();
      }
    }, true);
  });

  // 2. Interactive Oversize Size Guide
  if (document.getElementById("toggle-size-guide-btn")) return;

  var css = [
    ".size-label-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;}",
    ".size-label-row .selector-label{margin-bottom:0!important;}",
    ".size-guide-btn{background:rgba(255,255,255,0.07);color:#ffffff;border:1px solid rgba(255,255,255,0.22);border-radius:999px;padding:4px 11px;font-size:0.74rem;font-weight:800;cursor:pointer;transition:all 0.16s ease;}",
    ".size-guide-btn:hover,.size-guide-btn.open{background:#ffffff;color:#070709;border-color:#ffffff;}",
    ".size-guide-drawer{background:#0d0d12;border:1px solid rgba(255,255,255,0.2);border-radius:10px;padding:10px 12px;margin-bottom:12px;font-size:0.78rem;}",
    ".size-guide-table{width:100%;border-collapse:collapse;text-align:center;}",
    ".size-guide-table th{color:#a1a1aa;font-weight:800;font-size:0.72rem;padding:5px 4px;border-bottom:1px solid rgba(255,255,255,0.1);}",
    ".size-guide-table td{padding:6px 4px;border-bottom:1px solid rgba(255,255,255,0.05);color:#d4d4d8;font-weight:700;}",
    ".size-guide-table tr.sg-pickable{cursor:pointer;transition:background 0.14s ease;}",
    ".size-guide-table tr.sg-pickable:hover{background:rgba(255,255,255,0.07);}",
    ".size-guide-table tr.sg-selected td{color:#ffffff;background:rgba(255,255,255,0.13);font-weight:900;}"
  ].join("\n");

  var styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var SIZE_ROWS = [
    { sz: "S",   h: "160 – 170 cm", w: "50 – 62 kg" },
    { sz: "M",   h: "168 – 177 cm", w: "63 – 74 kg" },
    { sz: "L",   h: "175 – 183 cm", w: "75 – 85 kg" },
    { sz: "XL",  h: "180 – 189 cm", w: "86 – 96 kg" },
    { sz: "XXL", h: "185 – 195 cm", w: "97 – 112 kg" }
  ];

  var sizesWrap = document.getElementById("modal-sizes-wrap");
  var sizeLbl = document.querySelector('[data-i18n="modalSizeLabel"]');
  if (!sizesWrap || !sizeLbl) return;

  var rowWrap = document.createElement("div");
  rowWrap.className = "size-label-row";
  sizeLbl.parentNode.insertBefore(rowWrap, sizeLbl);
  rowWrap.appendChild(sizeLbl);

  var btn = document.createElement("button");
  btn.type = "button";
  btn.id = "toggle-size-guide-btn";
  btn.className = "size-guide-btn";
  rowWrap.appendChild(btn);

  var drawer = document.createElement("div");
  drawer.id = "size-guide-drawer";
  drawer.className = "size-guide-drawer";
  drawer.style.display = "none";
  sizesWrap.parentNode.insertBefore(drawer, sizesWrap);

  function getLang() {
    return (document.documentElement.lang || "ar").toLowerCase().indexOf("fr") === 0 ? "fr" : "ar";
  }

  function syncBtnLabel() {
    btn.textContent = getLang() === "ar" ? "📏 جدول المقاسات" : "📏 Guide des tailles";
  }

  function renderTable() {
    syncBtnLabel();
    var isAr = getLang() === "ar";
    var pills = Array.prototype.slice.call(sizesWrap.querySelectorAll("[data-pick-size]"));
    var avail = pills.map(function (b) { return b.getAttribute("data-pick-size"); });
    var selectedPill = sizesWrap.querySelector(".opt-pill.selected[data-pick-size]");
    var curSize = selectedPill ? selectedPill.getAttribute("data-pick-size") : "";

    var rowsHtml = SIZE_ROWS.map(function (r) {
      var hasIt = avail.indexOf(r.sz) !== -1;
      var isSel = curSize === r.sz;
      var cls = ((hasIt ? "sg-pickable " : "") + (isSel ? "sg-selected" : "")).trim();
      var mark = hasIt
        ? '<span style="color:#4ade80;font-weight:900;">✓</span>'
        : '<span style="color:#52525b;">—</span>';
      return (
        '<tr class="' + cls + '"' + (hasIt ? ' data-sg-pick="' + r.sz + '"' : "") + ">" +
        '<td><strong style="color:#fff;">' + r.sz + "</strong></td>" +
        '<td dir="ltr">' + r.h + "</td>" +
        '<td dir="ltr">' + r.w + "</td>" +
        "<td>" + mark + "</td>" +
        "</tr>"
      );
    }).join("");

    drawer.innerHTML =
      '<div style="font-weight:800;color:#fff;margin-bottom:6px;font-size:0.77rem;">' +
      (isAr
        ? "✨ فصالة Oversize مريحة — خذ مقاسك المعتاد (إضغط على المقاس لاختياره) :"
        : "✨ Coupe Oversize confortable — prenez votre taille habituelle :") +
      "</div>" +
      '<table class="size-guide-table"><thead><tr>' +
      "<th>" + (isAr ? "المقاس" : "Taille") + "</th>" +
      "<th>" + (isAr ? "الطول" : "Stature") + "</th>" +
      "<th>" + (isAr ? "الوزن" : "Poids") + "</th>" +
      "<th>" + (isAr ? "متوفر" : "Stock") + "</th>" +
      "</tr></thead><tbody>" + rowsHtml + "</tbody></table>";
  }

  btn.addEventListener("click", function () {
    var openNow = drawer.style.display === "none";
    drawer.style.display = openNow ? "block" : "none";
    btn.classList.toggle("open", openNow);
    if (openNow) renderTable();
  });

  drawer.addEventListener("click", function (e) {
    var tr = e.target.closest("[data-sg-pick]");
    if (!tr) return;
    var sz = tr.getAttribute("data-sg-pick");
    var targetPill = sizesWrap.querySelector('[data-pick-size="' + sz + '"]');
    if (targetPill) targetPill.click();
  });

  new MutationObserver(function () {
    syncBtnLabel();
    if (drawer.style.display !== "none") renderTable();
  }).observe(sizesWrap, { childList: true, subtree: true, attributes: true });

  new MutationObserver(function () {
    syncBtnLabel();
    if (drawer.style.display !== "none") renderTable();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  syncBtnLabel();
})();
