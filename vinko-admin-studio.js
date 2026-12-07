/* =========================================================================
   VINKO HQ — 9-BACKDROP AI STUDIO PICKER, LIVE CHANGER MODAL & ORDER KPIS
   ========================================================================= */
(function () {
  if (document.getElementById("backdrop-studio-modal")) return;
  var Store = window.VinkoStore;
  if (!Store) return;

  var SESSION_KEY = "vinko_hq_pass_v1";
  var STUDIO_BACKDROPS = [
    { id: "none",     label: "الأصلية",      fullLabel: "الأصلية (بلا تغيير)",   src: "",                   swatch: "#18181f", light: false },
    { id: "vinko",    label: "كحلة VINKO",   fullLabel: "الكلاسيكية السوداء",    src: "vinko-backdrop.jpg", swatch: "#121216", light: false },
    { id: "charcoal", label: "رمادي داكن",   fullLabel: "رمادي داكن (Charcoal)", src: "",                   swatch: "#2b2e36", light: false },
    { id: "slate",    label: "فولاذي",       fullLabel: "رمادي فولاذي (Slate)",  src: "",                   swatch: "#3a3e45", light: false },
    { id: "taupe",    label: "رملي دافئ",    fullLabel: "رملي دافئ (Taupe)",     src: "",                   swatch: "#60554a", light: true  },
    { id: "navy",     label: "أزرق ليلي",    fullLabel: "أزرق ليلي (Navy)",      src: "",                   swatch: "#111a28", light: false },
    { id: "forest",   label: "أخضر غابوي",   fullLabel: "أخضر غابوي (Forest)",   src: "",                   swatch: "#242e20", light: false },
    { id: "espresso", label: "بني محروق",    fullLabel: "بني محروق (Espresso)",  src: "",                   swatch: "#2f1811", light: false },
    { id: "silver",   label: "إسمنت فاتح",   fullLabel: "إسمنت فاتح (Silver)",   src: "",                   swatch: "#92979b", light: true  },
    { id: "burgundy", label: "عكري ملكي",    fullLabel: "عكري ملكي (Burgundy)",  src: "",                   swatch: "#39181a", light: false }
  ];

  var ORDER_STATUSES = [
    { id: "nouveau",  label: "🟡 جديد" },
    { id: "confirme", label: "🔵 مؤكد" },
    { id: "expedie",  label: "🚚 في التوصيل" },
    { id: "livre",    label: "✅ تم التسليم" },
    { id: "annule",   label: "❌ ملغى" }
  ];

  var css = [
    ".photo-mini-box{width:108px!important;}",
    ".photo-mini-box img{width:94px!important;height:116px!important;}",
    ".photo-act-btn.studio-bg-btn{width:100%;background:linear-gradient(135deg,rgba(255,255,255,0.16),rgba(255,255,255,0.06));border:1px solid rgba(255,255,255,0.34);color:#fff;padding:4px 6px;font-size:0.7rem;border-radius:4px;font-weight:800;cursor:pointer;}",
    ".photo-act-btn.studio-bg-btn:hover{background:#fff;color:#070709;}",
    ".backdrop-picker-box{background:#0d0d12;border:1px solid rgba(255,255,255,0.2);border-radius:10px;padding:12px 14px;margin:10px 0 14px;}",
    ".backdrop-picker-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;}",
    ".backdrop-swatches-row{display:flex;gap:9px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin;}",
    ".bg-swatch-btn{flex:0 0 auto;width:68px;background:rgba(255,255,255,0.03);border:2px solid rgba(255,255,255,0.12);border-radius:9px;padding:5px 4px 6px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px;color:#d4d4d8;transition:all 0.16s ease;position:relative;}",
    ".bg-swatch-btn:hover{border-color:rgba(255,255,255,0.45);transform:translateY(-2px);}",
    ".bg-swatch-btn.active{border-color:#fff;background:rgba(255,255,255,0.12);color:#fff;box-shadow:0 6px 18px rgba(0,0,0,0.65);}",
    ".bg-swatch-thumb{width:54px;height:64px;border-radius:6px;background-size:cover;background-position:center;border:1px solid rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:1.15rem;position:relative;overflow:hidden;}",
    ".bg-swatch-btn.active .bg-swatch-thumb::after{content:'✓';position:absolute;top:3px;right:3px;width:17px;height:17px;border-radius:50%;background:#fff;color:#070709;font-size:0.68rem;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.6);}",
    ".bg-swatch-lbl{font-size:0.66rem;font-weight:800;line-height:1.15;text-align:center;white-space:nowrap;}",
    ".studio-bg-modal{position:fixed;inset:0;z-index:250;background:rgba(4,4,7,0.92);backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;padding:14px;overflow-y:auto;}",
    ".studio-bg-modal.open{display:flex;}",
    ".studio-bg-dialog{width:100%;max-width:680px;background:#121217;border:1px solid rgba(255,255,255,0.28);border-radius:16px;padding:20px;box-shadow:0 28px 80px rgba(0,0,0,0.95);}",
    ".studio-preview-stage{width:100%;max-width:330px;aspect-ratio:3/4;margin:0 auto 14px;background:#101015;border:1px solid rgba(255,255,255,0.2);border-radius:12px;overflow:hidden;display:flex;align-items:center;justify-content:center;}",
    ".studio-preview-stage img{width:100%;height:100%;object-fit:contain;display:block;}",
    ".orders-kpi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px;}",
    ".order-kpi-box{background:#09090c;border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:12px 14px;}",
    ".order-kpi-val{font-size:1.32rem;font-weight:900;color:#fff;margin-top:2px;}",
    ".order-status-bar{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;padding-top:10px;border-top:1px dashed rgba(255,255,255,0.08);align-items:center;}",
    ".status-chip-btn{padding:4px 10px;border-radius:999px;font-size:0.72rem;font-weight:800;cursor:pointer;background:rgba(255,255,255,0.04);color:#a1a1aa;border:1px solid rgba(255,255,255,0.12);transition:all 0.15s ease;}",
    ".status-chip-btn.active{background:#fff;border-color:#fff;color:#070709;}",
    ".status-chip-btn[data-st='nouveau'].active{background:#facc15;border-color:#facc15;color:#070709;}",
    ".status-chip-btn[data-st='confirme'].active{background:#38bdf8;border-color:#38bdf8;color:#070709;}",
    ".status-chip-btn[data-st='expedie'].active{background:#a78bfa;border-color:#a78bfa;color:#070709;}",
    ".status-chip-btn[data-st='livre'].active{background:#4ade80;border-color:#4ade80;color:#070709;}",
    ".status-chip-btn[data-st='annule'].active{background:#f87171;border-color:#f87171;color:#070709;}",
    "@media(max-width:720px){.orders-kpi-grid{grid-template-columns:1fr;}}"
  ].join("\n");

  var stEl = document.createElement("style");
  stEl.textContent = css;
  document.head.appendChild(stEl);

  function showToast(msg) {
    var el = document.getElementById("adm-toast");
    if (!el) return;
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(window._admToastTimer);
    window._admToastTimer = setTimeout(function () { el.style.display = "none"; }, 2600);
  }

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getAdminKey() {
    var inp = document.getElementById("vault-pass-input");
    return sessionStorage.getItem(SESSION_KEY) || (inp && inp.value.trim()) || "";
  }

  async function apiPost(payload) {
    var res = await fetch("/api/store", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-vinko-key": getAdminKey() },
      body: JSON.stringify(payload)
    });
    return { status: res.status, data: await res.json().catch(function () { return {}; }) };
  }

  var backdropMap = {};
  var vinkoBg = new Image();
  vinkoBg.crossOrigin = "anonymous";
  vinkoBg.src = "vinko-backdrop.jpg";
  backdropMap.vinko = vinkoBg;

  var selectedBackdropId = "none";
  var formCutoutCache = [];
  var studioModalState = { open: false, sessionId: 0, origImg: null, cutout: null, activeBgId: "charcoal", previewUrl: "", onApply: null };

  if (typeof window.initVinkoStudioBackdrops === "function") {
    window.initVinkoStudioBackdrops("vinko-backdrop.jpg", backdropMap, function () {
      renderMainPickers();
      if (studioModalState.open) {
        renderModalSwatches();
        refreshModalPreview();
      }
    });
  }

  function getSpec(id) {
    return STUDIO_BACKDROPS.find(function (b) { return b.id === id; }) || STUDIO_BACKDROPS[0];
  }

  function buildSwatchesHtml(activeId) {
    var fields = window.VINKO_STUDIO_FIELDS || {};
    return STUDIO_BACKDROPS.map(function (bg) {
      var act = bg.id === activeId;
      var thumbSrc = fields[bg.id] ? (fields[bg.id].thumbUrl || fields[bg.id].src) : bg.src;
      var st = thumbSrc
        ? "background-color:" + bg.swatch + ";background-image:url('" + thumbSrc + "');"
        : "background:repeating-conic-gradient(#23232c 0% 25%,#15151b 0% 50%) 50%/12px 12px;";
      return (
        '<button type="button" class="bg-swatch-btn' + (act ? " active" : "") + '" data-bg-id="' + bg.id + '" title="' + esc(bg.fullLabel) + '">' +
        '<span class="bg-swatch-thumb" style="' + st + '">' + (thumbSrc ? "" : "🖼️") + "</span>" +
        '<span class="bg-swatch-lbl">' + esc(bg.label) + "</span></button>"
      );
    }).join("");
  }

  // Replace old checkboxes with 9-backdrop swatch picker bars
  function mountPickerBars() {
    var topChk = document.getElementById("top-auto-backdrop");
    var botChk = document.getElementById("p-auto-backdrop");
    if (topChk) {
      topChk.checked = false;
      var topWrap = topChk.closest("div");
      if (topWrap) {
        topWrap.className = "backdrop-picker-box";
        topWrap.innerHTML =
          '<div class="backdrop-picker-head"><div><strong style="font-size:0.86rem;color:#fff;">🎨 ستوديو الخلفيات الذكي (9 ألوان فاخرة) :</strong>' +
          '<span style="font-size:0.77rem;color:#a1a1aa;margin-right:6px;">ختار اللون اللي جا مع البياسة عند رفع صورة جديدة — أو ضغط على <strong>🎨 خلفية</strong> تحت أي صورة موجودة باش تبدّل لونها فالبلاصة!</span></div>' +
          '<span id="top-bg-active-lbl" style="font-size:0.74rem;font-weight:900;background:rgba(255,255,255,0.1);padding:3px 10px;border-radius:999px;color:#fff;"></span></div>' +
          '<div class="backdrop-swatches-row" data-swatch-group="main"></div>';
      }
    }
    if (botChk) {
      botChk.checked = false;
      var botWrap = botChk.closest("div");
      if (botWrap) {
        botWrap.className = "backdrop-picker-box";
        botWrap.innerHTML =
          '<div class="backdrop-picker-head"><strong style="font-size:0.83rem;color:#fff;">🎨 ختار لون الخلفية اللي يواتي هاد البياسة (كيتبدل مباشرة قدّامك!) :</strong>' +
          '<span id="form-bg-active-lbl" style="font-size:0.74rem;font-weight:900;background:rgba(255,255,255,0.1);padding:3px 10px;border-radius:999px;color:#fff;"></span></div>' +
          '<div class="backdrop-swatches-row" data-swatch-group="main"></div>';
      }
    }
    // Keep hidden dummy unchecked inputs so old script never throws if it reads .checked
    if (!document.getElementById("p-auto-backdrop")) {
      var hid = document.createElement("input");
      hid.type = "checkbox";
      hid.id = "p-auto-backdrop";
      hid.style.display = "none";
      document.body.appendChild(hid);
    }
  }
  mountPickerBars();

  function renderMainPickers() {
    var spec = getSpec(selectedBackdropId);
    document.querySelectorAll('[data-swatch-group="main"]').forEach(function (r) {
      r.innerHTML = buildSwatchesHtml(selectedBackdropId);
    });
    var t1 = document.getElementById("top-bg-active-lbl");
    var t2 = document.getElementById("form-bg-active-lbl");
    if (t1) t1.textContent = spec.fullLabel;
    if (t2) t2.textContent = spec.fullLabel;
  }
  renderMainPickers();

  // Mount Studio Backdrop Changer Modal
  var modalWrap = document.createElement("div");
  modalWrap.className = "studio-bg-modal";
  modalWrap.id = "backdrop-studio-modal";
  modalWrap.innerHTML =
    '<div class="studio-bg-dialog">' +
    '  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">' +
    '    <div><h3 style="margin:0;font-size:1.08rem;font-weight:900;">🎨 ستوديو تبديل لون الخلفية</h3>' +
    '    <div id="studio-modal-status" style="font-size:0.78rem;color:#4ade80;font-weight:800;margin-top:2px;">⏳ جاري تجهيز البياسة...</div></div>' +
    '    <button type="button" id="studio-modal-close" class="btn btn-outline-blade" style="padding:5px 12px;font-size:0.8rem;">✕ إغلاق</button>' +
    '  </div>' +
    '  <div class="studio-preview-stage"><img id="studio-modal-preview-img" src="" alt="Preview"></div>' +
    '  <div style="margin-bottom:14px;"><div style="font-size:0.8rem;font-weight:800;color:#d4d4d8;margin-bottom:7px;">👇 كليكي على أي خلفية من الـ 9 باش تشوف كيف جات مع البياسة فالبلاصة :</div>' +
    '  <div class="backdrop-swatches-row" id="studio-modal-swatches"></div></div>' +
    '  <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">' +
    '    <button type="button" id="studio-modal-cancel" class="btn btn-outline-blade" style="padding:9px 16px;font-size:0.84rem;">إلغاء</button>' +
    '    <button type="button" id="studio-modal-apply" class="btn btn-blade" style="padding:9px 20px;font-size:0.86rem;">✅ اعتماد وحفظ هاد الخلفية</button>' +
    '  </div>' +
    '</div>';
  document.body.appendChild(modalWrap);

  var aiRmBg = null;
  async function loadAi() {
    if (aiRmBg) return aiRmBg;
    try {
      var m1 = await import("https://esm.sh/@imgly/background-removal@1.5.5");
      aiRmBg = m1.removeBackground || m1.default;
      if (typeof aiRmBg === "function") return aiRmBg;
    } catch (e1) {}
    try {
      var m2 = await import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm");
      aiRmBg = m2.removeBackground || m2.default;
      if (typeof aiRmBg === "function") return aiRmBg;
    } catch (e2) {}
    return null;
  }

  function extractLocalCutout(img) {
    var maxW = 660;
    var sc = img.width > maxW ? maxW / img.width : 1;
    var w = Math.round(img.width * sc), h = Math.round(img.height * sc);
    var cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    var ctx = cv.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);
    var idata = ctx.getImageData(0, 0, w, h);
    var fd = idata.data, tot = w * h;
    var c0 = 0, c1 = (w - 1) * 4, c2 = (h - 1) * w * 4, c3 = (tot - 1) * 4;
    var cR = (fd[c0] + fd[c1] + fd[c2] + fd[c3]) >> 2;
    var cG = (fd[c0 + 1] + fd[c1 + 1] + fd[c2 + 1] + fd[c3 + 1]) >> 2;
    var cB = (fd[c0 + 2] + fd[c1 + 2] + fd[c2 + 2] + fd[c3 + 2]) >> 2;
    function dC(p) { return Math.abs(fd[p] - cR) + Math.abs(fd[p + 1] - cG) + Math.abs(fd[p + 2] - cB); }
    var ext = new Uint8Array(tot), q = new Int32Array(tot), hd = 0, tl = 0;
    for (var x = 0; x < w; x++) {
      if (dC(x * 4) < 78) { ext[x] = 1; q[tl++] = x; }
      var bt = (h - 1) * w + x;
      if (dC(bt * 4) < 78) { ext[bt] = 1; q[tl++] = bt; }
    }
    for (var y = 1; y < h - 1; y++) {
      var lf = y * w, rg = y * w + w - 1;
      if (dC(lf * 4) < 78) { ext[lf] = 1; q[tl++] = lf; }
      if (dC(rg * 4) < 78) { ext[rg] = 1; q[tl++] = rg; }
    }
    var dx = [-1, 1, 0, 0], dy = [0, 0, -1, 1];
    while (hd < tl) {
      var u = q[hd++], ux = u % w, uy = (u / w) | 0, up = u * 4;
      for (var d = 0; d < 4; d++) {
        var nx = ux + dx[d], ny = uy + dy[d];
        if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
        var v = ny * w + nx;
        if (ext[v]) continue;
        var vp = v * 4;
        var step = Math.abs(fd[vp] - fd[up]) + Math.abs(fd[vp + 1] - fd[up + 1]) + Math.abs(fd[vp + 2] - fd[up + 2]);
        if (step <= 28 && dC(vp) <= 92) { ext[v] = 1; q[tl++] = v; }
      }
    }
    for (var i = 0; i < tot; i++) {
      if (ext[i]) fd[i * 4 + 3] = 0;
    }
    ctx.putImageData(idata, 0, 0);
    return cv;
  }

  async function extractCutout(blobOrFile, origImg) {
    try {
      var fn = await loadAi();
      if (typeof fn === "function" && blobOrFile) {
        var png = await fn(blobOrFile);
        var u = URL.createObjectURL(png);
        var im = await new Promise(function (res) {
          var x = new Image();
          x.onload = function () { URL.revokeObjectURL(u); res(x); };
          x.onerror = function () { URL.revokeObjectURL(u); res(null); };
          x.src = u;
        });
        if (im) return im;
      }
    } catch (e) {}
    return origImg ? extractLocalCutout(origImg) : null;
  }

  function drawOrig(origImg) {
    var maxW = 660;
    var sc = origImg.width > maxW ? maxW / origImg.width : 1;
    var w = Math.round(origImg.width * sc), h = Math.round(origImg.height * sc);
    var cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    cv.getContext("2d").drawImage(origImg, 0, 0, w, h);
    return cv.toDataURL("image/jpeg", 0.85);
  }

  function compositeBg(cutout, origImg, bgId) {
    if (!bgId || bgId === "none" || !cutout) return origImg ? drawOrig(origImg) : "";
    var spec = getSpec(bgId);
    var bgImg = backdropMap[bgId];
    var sw0 = cutout.width || (origImg && origImg.width) || 660;
    var sh0 = cutout.height || (origImg && origImg.height) || 880;
    var sc = sw0 > 660 ? 660 / sw0 : 1;
    var w = Math.round(sw0 * sc), h = Math.round(sh0 * sc);
    var cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    var ctx = cv.getContext("2d");

    var iw = bgImg ? (bgImg.naturalWidth || bgImg.width || 0) : 0;
    var ih = bgImg ? (bgImg.naturalHeight || bgImg.height || 0) : 0;
    if (bgImg && bgImg.complete !== false && iw > 0 && ih > 0) {
      var k = Math.max(w / iw, h / ih);
      var cw = w / k, ch = h / k;
      ctx.drawImage(bgImg, (iw - cw) * 0.5, (ih - ch) * 0.5, cw, ch, 0, 0, w, h);
    } else {
      ctx.fillStyle = spec.swatch || "#141418";
      ctx.fillRect(0, 0, w, h);
    }

    ctx.save();
    ctx.shadowColor = spec.light ? "rgba(0,0,0,0.48)" : "rgba(0,0,0,0.84)";
    ctx.shadowBlur = Math.round(w * 0.042);
    ctx.shadowOffsetY = Math.round(h * 0.014);
    ctx.drawImage(cutout, 0, 0, w, h);
    ctx.restore();
    ctx.drawImage(cutout, 0, 0, w, h);
    return cv.toDataURL("image/jpeg", 0.85);
  }

  async function dataUrlToFile(dataUrl, name) {
    var r = await fetch(dataUrl);
    var b = await r.blob();
    var f = new File([b], name || "studio.jpg", { type: "image/jpeg" });
    f._vinkoReady = true;
    return f;
  }

  function replaceFormPhotoViaBridge(ix, readyFile) {
    var repBtn = document.querySelector('#form-photos-list [data-form-photo-rep="' + ix + '"]');
    var qInp = document.getElementById("quick-photo-picker");
    if (!repBtn || !qInp) return;
    var origClick = qInp.click;
    qInp.click = function () {};
    repBtn.click();
    qInp.click = origClick;
    var dt = new DataTransfer();
    dt.items.add(readyFile);
    qInp.files = dt.files;
    qInp.dispatchEvent(new Event("change", { bubbles: true }));
  }

  // Intercept file uploads on #p-image-file and #quick-photo-picker when a backdrop is chosen
  ["p-image-file", "quick-photo-picker"].forEach(function (inpId) {
    var inp = document.getElementById(inpId);
    if (!inp) return;
    inp.addEventListener("change", async function (e) {
      var files = Array.prototype.slice.call(inp.files || []);
      if (!files.length || files.every(function (f) { return f._vinkoReady; })) return;
      e.stopImmediatePropagation();

      var outFiles = [];
      for (var i = 0; i < files.length; i++) {
        var f = files[i];
        var objU = URL.createObjectURL(f);
        var origImg = await new Promise(function (res) {
          var im = new Image();
          im.onload = function () { URL.revokeObjectURL(objU); res(im); };
          im.onerror = function () { URL.revokeObjectURL(objU); res(null); };
          im.src = objU;
        });
        var cutout = null;
        var finalUrl = "";
        if (origImg && selectedBackdropId !== "none") {
          showToast("⏳ جاري عزل البياسة بالذكاء الاصطناعي...");
          cutout = await extractCutout(f, origImg);
          finalUrl = compositeBg(cutout, origImg, selectedBackdropId);
          showToast("✨ تم تطبيق الخلفية! تقدر تبدّل اللون بكليكة.");
        } else if (origImg) {
          finalUrl = drawOrig(origImg);
        }
        var nf = finalUrl ? await dataUrlToFile(finalUrl, f.name) : f;
        nf._vinkoReady = true;
        outFiles.push(nf);
        if (inpId === "p-image-file" && origImg) {
          formCutoutCache.push({ file: f, origImg: origImg, cutout: cutout });
        }
      }
      var dt = new DataTransfer();
      outFiles.forEach(function (of) { dt.items.add(of); });
      inp.files = dt.files;
      inp.dispatchEvent(new Event("change", { bubbles: true }));
    }, true);
  });

  // Reset cache when form resets or clear-all clicked
  var clrAll = document.getElementById("clear-all-form-photos");
  if (clrAll) clrAll.addEventListener("click", function () { formCutoutCache = []; });
  var admForm = document.getElementById("admin-prod-form");
  if (admForm) admForm.addEventListener("reset", function () { formCutoutCache = []; });

  // Swatch bar clicks -> instant re-composite of uploaded form photos!
  document.addEventListener("click", async function (e) {
    var sw = e.target.closest('[data-swatch-group="main"] [data-bg-id]');
    if (!sw) return;
    selectedBackdropId = sw.getAttribute("data-bg-id") || "none";
    renderMainPickers();

    var boxes = document.querySelectorAll("#form-photos-list .photo-mini-box");
    var updated = false;
    if (boxes.length === formCutoutCache.length && boxes.length > 0) {
      for (var i = 0; i < formCutoutCache.length; i++) {
        var meta = formCutoutCache[i];
        if (!meta || !meta.origImg) continue;
        var u = "";
        if (selectedBackdropId === "none") {
          u = drawOrig(meta.origImg);
        } else {
          if (!meta.cutout) {
            showToast("⏳ جاري عزل الخلفية بالذكاء الاصطناعي...");
            meta.cutout = await extractCutout(meta.file, meta.origImg);
          }
          u = compositeBg(meta.cutout, meta.origImg, selectedBackdropId);
        }
        if (u) {
          var rf = await dataUrlToFile(u, "studio-" + i + ".jpg");
          replaceFormPhotoViaBridge(i, rf);
          updated = true;
        }
      }
    }
    showToast(updated ? ("🎨 تبدلات الخلفية لـ: " + getSpec(selectedBackdropId).label) : ("🎨 تم اختيار خلفية: " + getSpec(selectedBackdropId).label));
  });

  // Modal functions
  function renderModalSwatches() {
    var el = document.getElementById("studio-modal-swatches");
    if (el) el.innerHTML = buildSwatchesHtml(studioModalState.activeBgId);
  }

  function refreshModalPreview() {
    var img = document.getElementById("studio-modal-preview-img");
    if (!img || !studioModalState.origImg) return;
    if (studioModalState.activeBgId === "none") {
      studioModalState.previewUrl = drawOrig(studioModalState.origImg);
      img.src = studioModalState.previewUrl;
    } else if (studioModalState.cutout) {
      studioModalState.previewUrl = compositeBg(studioModalState.cutout, studioModalState.origImg, studioModalState.activeBgId);
      img.src = studioModalState.previewUrl;
    }
  }

  async function openStudioModal(photoSrc, onApply) {
    var sid = ++studioModalState.sessionId;
    studioModalState.open = true;
    studioModalState.origImg = null;
    studioModalState.cutout = null;
    studioModalState.activeBgId = selectedBackdropId !== "none" ? selectedBackdropId : "charcoal";
    studioModalState.previewUrl = photoSrc;
    studioModalState.onApply = onApply;

    var prevImg = document.getElementById("studio-modal-preview-img");
    var st = document.getElementById("studio-modal-status");
    var appBtn = document.getElementById("studio-modal-apply");
    prevImg.src = photoSrc;
    st.style.color = "#facc15";
    st.textContent = "⏳ جاري عزل البياسة بالذكاء الاصطناعي (ثواني قليلة)...";
    appBtn.disabled = true;
    renderModalSwatches();
    modalWrap.classList.add("open");

    try {
      var resp = await fetch(photoSrc);
      var blob = await resp.blob();
      var u = URL.createObjectURL(blob);
      var orig = await new Promise(function (res) {
        var im = new Image();
        im.onload = function () { URL.revokeObjectURL(u); res(im); };
        im.onerror = function () { URL.revokeObjectURL(u); res(null); };
        im.src = u;
      });
      if (sid !== studioModalState.sessionId || !studioModalState.open) return;
      studioModalState.origImg = orig;
      var cut = await extractCutout(blob, orig);
      if (sid !== studioModalState.sessionId || !studioModalState.open) return;
      studioModalState.cutout = cut;
      appBtn.disabled = false;
      st.style.color = "#4ade80";
      st.textContent = "✨ جاهز! كليكي على أي لون من الـ 9 وتفرّج فالنتيجة فالبلاصة.";
      refreshModalPreview();
    } catch (err) {
      if (sid !== studioModalState.sessionId) return;
      st.style.color = "#f87171";
      st.textContent = "تعذر تحميل الصورة، عاود المحاولة.";
      appBtn.disabled = false;
    }
  }

  function closeStudioModal() {
    studioModalState.open = false;
    studioModalState.sessionId++;
    modalWrap.classList.remove("open");
  }

  document.getElementById("studio-modal-close").addEventListener("click", closeStudioModal);
  document.getElementById("studio-modal-cancel").addEventListener("click", closeStudioModal);
  document.getElementById("studio-modal-swatches").addEventListener("click", function (e) {
    var b = e.target.closest("[data-bg-id]");
    if (!b) return;
    studioModalState.activeBgId = b.getAttribute("data-bg-id");
    renderModalSwatches();
    refreshModalPreview();
  });
  document.getElementById("studio-modal-apply").addEventListener("click", async function () {
    var cb = studioModalState.onApply;
    var out = studioModalState.previewUrl;
    var btn = document.getElementById("studio-modal-apply");
    if (!cb || !out) { closeStudioModal(); return; }
    btn.disabled = true;
    btn.textContent = "⏳ جاري الحفظ...";
    try { await cb(out); } finally {
      btn.disabled = false;
      btn.textContent = "✅ اعتماد وحفظ هاد الخلفية";
      closeStudioModal();
    }
  });

  // Inject 🎨 خلفية button on every product card photo & form photo
  function decoratePhotoBoxes(root) {
    if (!root) return;
    root.querySelectorAll(".photo-mini-box").forEach(function (box) {
      if (box.querySelector(".studio-bg-btn")) return;
      var cardRep = box.querySelector("[data-card-photo-rep]");
      var formRep = box.querySelector("[data-form-photo-rep]");
      var actRow = box.querySelector(".photo-mini-actions");
      if (!actRow) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "photo-act-btn studio-bg-btn";
      btn.textContent = "🎨 خلفية";
      if (cardRep) {
        btn.setAttribute("data-vinko-card-bg", cardRep.getAttribute("data-card-photo-rep"));
        btn.setAttribute("data-vinko-pid", cardRep.getAttribute("data-prod-id"));
      } else if (formRep) {
        btn.setAttribute("data-vinko-form-bg", formRep.getAttribute("data-form-photo-rep"));
      }
      box.insertBefore(btn, actRow);
    });
  }

  var prodListEl = document.getElementById("admin-products-list");
  var formListEl = document.getElementById("form-photos-list");
  if (prodListEl) {
    decoratePhotoBoxes(prodListEl);
    new MutationObserver(function () { decoratePhotoBoxes(prodListEl); }).observe(prodListEl, { childList: true, subtree: true });
    prodListEl.addEventListener("click", function (e) {
      var bgBtn = e.target.closest("[data-vinko-card-bg]");
      if (!bgBtn) return;
      var pid = bgBtn.getAttribute("data-vinko-pid");
      var idx = Number(bgBtn.getAttribute("data-vinko-card-bg"));
      var item = Store.getProducts().find(function (x) { return x.id === pid; });
      if (!item) return;
      var list = (Array.isArray(item.images) && item.images.length) ? item.images.slice() : (item.image ? [item.image] : []);
      var src = list[idx];
      if (!src) return;
      openStudioModal(src, async function (newUrl) {
        var prods = Store.getProducts().slice();
        var target = prods.find(function (x) { return x.id === pid; });
        if (!target) return;
        var curL = (Array.isArray(target.images) && target.images.length) ? target.images.slice() : (target.image ? [target.image] : []);
        curL[idx] = newUrl;
        target.image = curL[0] || "favicon.svg";
        target.images = curL.length > 1 ? curL : [];
        Store.saveProducts(prods);
        var boxImg = bgBtn.closest(".photo-mini-box").querySelector("img");
        if (boxImg) boxImg.src = newUrl;
        if (idx === 0) {
          var cardTopImg = bgBtn.closest(".prod-manage-card").querySelector(".prod-manage-top img");
          if (cardTopImg) cardTopImg.src = newUrl;
        }
        var out = await apiPost({ action: "save_catalog", config: Store.getConfig(), products: Store.getProducts() });
        if (out.status === 200 && out.data.ok) showToast("🎨 تم تبديل لون الخلفية مباشرة فالسيت ✓");
      });
    });
  }

  if (formListEl) {
    decoratePhotoBoxes(formListEl);
    new MutationObserver(function () { decoratePhotoBoxes(formListEl); }).observe(formListEl, { childList: true, subtree: true });
    formListEl.addEventListener("click", function (e) {
      var fb = e.target.closest("[data-vinko-form-bg]");
      if (!fb) return;
      var ix = Number(fb.getAttribute("data-vinko-form-bg"));
      var imEl = fb.closest(".photo-mini-box").querySelector("img");
      if (!imEl || !imEl.src) return;
      openStudioModal(imEl.src, async function (newUrl) {
        var rf = await dataUrlToFile(newUrl, "studio-edit-" + ix + ".jpg");
        replaceFormPhotoViaBridge(ix, rf);
        showToast("🎨 تبدلات الخلفية فالفورم ✓");
      });
    });
  }

  // =========================================================
  // ORDER STATUS BADGES & REVENUE KPIS IN #tab-orders
  // =========================================================
  var ordersListEl = document.getElementById("admin-orders-list");
  var trackedOrders = [];
  var activeFilter = "all";

  if (ordersListEl && !document.getElementById("orders-kpi-strip")) {
    var kpiWrap = document.createElement("div");
    kpiWrap.innerHTML =
      '<div class="orders-kpi-grid" id="orders-kpi-strip">' +
      '  <div class="order-kpi-box"><div style="font-size:0.76rem;color:#a1a1aa;font-weight:800;">📦 مجموع الطلبات</div><div class="order-kpi-val" id="kpi-total-orders">0</div></div>' +
      '  <div class="order-kpi-box"><div style="font-size:0.76rem;color:#a1a1aa;font-weight:800;">✅ مؤكدة / في التوصيل / مسلمة</div><div class="order-kpi-val" id="kpi-confirmed-orders" style="color:#4ade80;">0</div></div>' +
      '  <div class="order-kpi-box"><div style="font-size:0.76rem;color:#a1a1aa;font-weight:800;">💰 رقم المعاملات الصافي</div><div class="order-kpi-val" id="kpi-revenue-dh">0 DH</div></div>' +
      '</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;" id="orders-filter-bar">' +
      '  <button type="button" class="status-chip-btn active" data-filter-st="all">الكل</button>' +
      '  <button type="button" class="status-chip-btn" data-st="nouveau" data-filter-st="nouveau">🟡 جديد</button>' +
      '  <button type="button" class="status-chip-btn" data-st="confirme" data-filter-st="confirme">🔵 مؤكد</button>' +
      '  <button type="button" class="status-chip-btn" data-st="expedie" data-filter-st="expedie">🚚 في التوصيل</button>' +
      '  <button type="button" class="status-chip-btn" data-st="livre" data-filter-st="livre">✅ تم التسليم</button>' +
      '  <button type="button" class="status-chip-btn" data-st="annule" data-filter-st="annule">❌ ملغى</button>' +
      '</div>';
    ordersListEl.parentNode.insertBefore(kpiWrap, ordersListEl);

    document.getElementById("orders-filter-bar").addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter-st]");
      if (!b) return;
      activeFilter = b.getAttribute("data-filter-st") || "all";
      document.querySelectorAll("#orders-filter-bar [data-filter-st]").forEach(function (x) {
        x.classList.toggle("active", x === b);
      });
      decorateOrdersDom();
    });

    ordersListEl.addEventListener("click", async function (e) {
      var sb = e.target.closest("[data-set-order-st]");
      if (!sb) return;
      var oid = sb.getAttribute("data-order-id");
      var st = sb.getAttribute("data-set-order-st");
      var ord = trackedOrders.find(function (x) { return x.id === oid; });
      if (!ord) return;
      ord.status = st;
      decorateOrdersDom();
      await apiPost({ action: "update_orders", orders: trackedOrders });
      showToast("تم تحديث حالة الطلب ✓");
    });
  }

  function updateOrderKpis() {
    var tot = trackedOrders.length, conf = 0, rev = 0;
    trackedOrders.forEach(function (o) {
      var s = o.status || "nouveau";
      if (s === "confirme" || s === "expedie" || s === "livre") conf++;
      if (s !== "annule") rev += Number(o.total || 0);
    });
    var e1 = document.getElementById("kpi-total-orders");
    var e2 = document.getElementById("kpi-confirmed-orders");
    var e3 = document.getElementById("kpi-revenue-dh");
    if (e1) e1.textContent = String(tot);
    if (e2) e2.textContent = String(conf);
    if (e3) e3.textContent = rev + " DH";
  }

  function decorateOrdersDom() {
    updateOrderKpis();
    if (!ordersListEl) return;
    ordersListEl.querySelectorAll(".prod-manage-card").forEach(function (card) {
      var delBtn = card.querySelector("[data-del-order]");
      if (!delBtn) return;
      var oid = delBtn.getAttribute("data-del-order");
      var ord = trackedOrders.find(function (x) { return x.id === oid; });
      var curSt = (ord && ord.status) || "nouveau";
      card.style.display = (activeFilter === "all" || activeFilter === curSt) ? "" : "none";

      var bar = card.querySelector(".order-status-bar");
      if (!bar) {
        bar = document.createElement("div");
        bar.className = "order-status-bar";
        card.appendChild(bar);
      }
      bar.innerHTML =
        '<span style="font-size:0.75rem;color:#a1a1aa;font-weight:800;margin-left:4px;">الحالة :</span>' +
        ORDER_STATUSES.map(function (s) {
          return '<button type="button" class="status-chip-btn' + (curSt === s.id ? " active" : "") + '" data-st="' + s.id + '" data-set-order-st="' + s.id + '" data-order-id="' + esc(oid) + '">' + s.label + "</button>";
        }).join("");
    });
  }

  // Intercept /api/store get_orders responses to stay in sync
  var origFetch = window.fetch;
  window.fetch = async function () {
    var args = arguments;
    var res = await origFetch.apply(this, args);
    try {
      var url = String(args[0] || "");
      var opts = args[1] || {};
      if (url.indexOf("/api/store") !== -1 && opts.body) {
        var b = JSON.parse(opts.body);
        if (b && b.action === "get_orders") {
          res.clone().json().then(function (d) {
            if (d && Array.isArray(d.orders)) {
              trackedOrders = d.orders;
              setTimeout(decorateOrdersDom, 40);
            }
          }).catch(function () {});
        }
      }
    } catch (e) {}
    return res;
  };

  if (ordersListEl) {
    new MutationObserver(function () { decorateOrdersDom(); }).observe(ordersListEl, { childList: true });
  }
})();
