/* =========================================================================
   VINKO STORE — CENTRAL STORE CONFIG, CATALOG & ORDER ENGINE
   ========================================================================= */

(function () {
  const DEFAULT_CONFIG = {
    storeName: "VINKO STORE",
    whatsappNumber: "212781579823",
    instagramHandle: "@vinkostore_",
    instagramUrl: "https://www.instagram.com/vinkostore_/",
    tiktokUrl: "https://www.tiktok.com/@vinkostore_",
    currency: "DH",
    shippingFee: 20,
    freeShippingMin: 450,
    freeShippingMinQty: 2,
    metaPixelId: "",
    webhookUrl: "",
    defaultLang: "ar"
  };

  const DEFAULT_PRODUCTS = [
    {
      id: "vinko-veste-cuir-noir",
      cat: "jackets",
      title_ar: "جاكيط جلد أوفرسايز VINKO Full-Zip — أسود (Noir)",
      title_fr: "Veste Cuir Grainé Oversize Full-Zip — Noir",
      desc_ar: "جاكيط جلد محبّب فاخر بفصالة Oversize عصرية، كول كلاسيكي، سنسلة معدنية متينة، جياب جانبية، وليستيك مجموع فالأكمام والحاشية.",
      desc_fr: "Veste en similicuir grainé épais coupe oversize structurée, col chemise, zip métallique gunmetal, poches passepoilées et poignets/taille élastiqués.",
      price: 400,
      oldPrice: 550,
      badge: "NEW DROP",
      inStock: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Noir"],
      image: "jacket-cuir-noir-front.jpg?v=1",
      images: [
        "jacket-cuir-noir-front.jpg?v=1",
        "jacket-cuir-noir-back.jpg?v=1",
        "jacket-cuir-noir-details.jpg?v=1"
      ]
    },
    {
      id: "vinko-veste-cuir-marron",
      cat: "jackets",
      title_ar: "جاكيط جلد أوفرسايز VINKO Full-Zip — شوكولا (Marron Chocolat)",
      title_fr: "Veste Cuir Grainé Oversize Full-Zip — Marron Chocolat",
      desc_ar: "جاكيط جلد محبّب فاخر بلون بني شوكولا داكن، فصالة Oversize عصرية، سنسلة معدنية متينة، جياب جانبية، وليستيك مجموع فالأكمام والحاشية.",
      desc_fr: "Veste en similicuir grainé épais coloris marron chocolat profond, coupe oversize, zip métallique gunmetal, poches passepoilées et finitions élastiquées.",
      price: 400,
      oldPrice: 550,
      badge: "NEW DROP",
      inStock: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Marron Chocolat"],
      image: "jacket-cuir-marron-front.jpg?v=1",
      images: [
        "jacket-cuir-marron-front.jpg?v=1",
        "jacket-cuir-marron-back.jpg?v=1",
        "jacket-cuir-marron-details.jpg?v=1"
      ]
    },
    {
      id: "vinko-ensemble-zip-noir",
      cat: "ensembles",
      title_ar: "أونسومبل أوفرسايز VINKO Full-Zip — أسود (2 بياسات)",
      title_fr: "Ensemble Oversize Full-Zip Noir (Sweat Zippé + Jogger Large)",
      desc_ar: "أونسومبل قطن ثقيل فاخر من قطعتين: هودي أوفرسايز بسنسلة مزدوجة + سروال واسع مريح بليستيك قابل للتعديل من الأسفل.",
      desc_fr: "Ensemble 2 pièces molleton épais premium : hoodie oversize double zip métallique + pantalon coupe droite large à cordons stoppeurs aux chevilles.",
      price: 399,
      oldPrice: 520,
      badge: "NEW DROP",
      inStock: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Noir"],
      image: "ensemble-400.jpg?v=4"
    },
    {
      id: "vinko-mxc1a2e0",
      cat: "hoodies",
      title_ar: "هودي أوفرسايز VINKO Full-Zip — أسود (Noir)",
      title_fr: "Hoodie Oversize Full-Zip — Noir",
      desc_ar: "هودي قطن ثقيل مريح بفصالة Oversize عصرية، سنسلة معدنية مزدوجة من الفوق والتحت، وجياب أمامية.",
      desc_fr: "Sweat à capuche molleton épais coupe oversize, double zip métallique intégral, cordons plats et poche kangourou.",
      price: 200,
      oldPrice: 280,
      badge: "NEW DROP",
      inStock: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Noir"],
      image: "hoodie-noir-front.jpg?v=1",
      images: [
        "hoodie-noir-front.jpg?v=1",
        "hoodie-noir-back.jpg?v=1"
      ]
    },
    {
      id: "vinko-hoodie-zip-marron",
      cat: "hoodies",
      title_ar: "هودي أوفرسايز VINKO Full-Zip — بني داكن (Chocolat)",
      title_fr: "Hoodie Oversize Full-Zip — Marron Chocolat",
      desc_ar: "هودي قطن ثقيل مريح بفصالة Oversize عصرية، سنسلة معدنية مزدوجة من الفوق والتحت، وجياب أمامية.",
      desc_fr: "Sweat à capuche molleton épais coupe oversize, double zip métallique intégral, cordons plats et poche kangourou.",
      price: 200,
      oldPrice: 280,
      badge: "NEW DROP",
      inStock: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Marron Chocolat"],
      image: "hoodie-marron-200.jpg?v=1",
      images: [
        "hoodie-marron-200.jpg?v=1",
        "hoodie-marron-back.jpg?v=1"
      ]
    },
    {
      id: "vinko-jogger-gris",
      cat: "pants",
      title_ar: "سروال أوفرسايز VINKO Wide-Leg — رمادي فاتح (Gris Chiné)",
      title_fr: "Jogger Oversize Wide-Leg — Gris Chiné Clair",
      desc_ar: "سروال قطن ثقيل مريح بفصالة واسعة (Wide-Leg)، جياب جانبية وجيب خلفي، مع خيوط تعديل (Stoppers) أسفل الرجلين.",
      desc_fr: "Pantalon jogging molleton épais coupe droite large, poches latérales + poche arrière plaquée, cordons stoppeurs réglables aux chevilles.",
      price: 200,
      oldPrice: 280,
      badge: "NEW DROP",
      inStock: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Gris Chiné"],
      image: "jogger-gris-front.jpg?v=1",
      images: [
        "jogger-gris-front.jpg?v=1",
        "jogger-gris-back.jpg?v=2"
      ]
    },
    {
      id: "vinko-jogger-marron",
      cat: "pants",
      title_ar: "سروال أوفرسايز VINKO Wide-Leg — بني داكن (Chocolat)",
      title_fr: "Jogger Oversize Wide-Leg — Marron Chocolat",
      desc_ar: "سروال قطن ثقيل مريح بفصالة واسعة (Wide-Leg)، جياب جانبية وجيب خلفي، مع خيوط تعديل (Stoppers) أسفل الرجلين.",
      desc_fr: "Pantalon jogging molleton épais coupe droite large, poches latérales + poche arrière plaquée, cordons stoppeurs réglables aux chevilles.",
      price: 200,
      oldPrice: 280,
      badge: "NEW DROP",
      inStock: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Marron Chocolat"],
      image: "jogger-marron-front.jpg?v=1",
      images: [
        "jogger-marron-front.jpg?v=1",
        "jogger-marron-back.jpg?v=1"
      ]
    }
  ];

  const MOROCCO_CITIES = [
    "Casablanca - الدار البيضاء",
    "Rabat - الرباط",
    "Marrakech - مراكش",
    "Tanger - طنجة",
    "Fès - فاس",
    "Agadir - أكادير",
    "Meknès - مكناس",
    "Oujda - وجدة",
    "Kenitra - القنيطرة",
    "Tétouan - تطوان",
    "Salé - سلا",
    "Temara - تمارة",
    "Mohammedia - المحمدية",
    "El Jadida - الجديدة",
    "Safi - آسفي",
    "Beni Mellal - بني ملال",
    "Nador - الناظور",
    "Khouribga - خريبكة",
    "Settat - سطات",
    "Taza - تازة",
    "Berrechid - برشيد",
    "Khemisset - الخميسات",
    "Larache - العرائش",
    "Guelmim - كلميم",
    "Laâyoune - العيون",
    "Dakhla - الداخلة",
    "Errachidia - الرشيدية",
    "Ouarzazate - ورزازات",
    "Al Hoceima - الحسيمة",
    "Essaouira - الصويرة",
    "Autre ville - مدينة أخرى"
  ];

  const I18N = {
    ar: {
      dir: "rtl",
      langToggle: "FR",
      marquee1: "VINKO STORE — التوصيل السريع لجميع مدن المغرب 24h/48h",
      marquee2: "الخلاص عند الاستلام حتى تشد سلعتك فيدك (COD)",
      marquee3: "شري 2 بياسات = التوصيل فابور لباب الدار",
      marquee4: "جودة عالية وإمكانية تبديل الطاي مضمونة",
      navInstaChoice: "بوابة إعلانات Instagram",
      navCart: "السلة",
      heroKicker: "VINKO EXCLUSIVE DROP • MOROCCO",
      heroTitle1: "هيبة، أناقة، وجودة",
      heroSub: "مجموعة ستريت وير حصرية بستايل VINKO الأسود والأبيض. بلا حساب وبلا تعقيد: ختار الطاي، دخل غير معلوماتك الشخصية للتوصيل، أو اطلب مباشرة عبر WhatsApp.",
      heroBtnShop: "اكتشف الكوليكسيون",
      heroBtnWa: "اطلب عبر WhatsApp",
      trust1: "✓ الدفع عند الاستلام",
      trust2: "✓ توصيل 24 - 48 ساعة",
      trust3: "✓ تبديل المقاس مجاني",
      catAll: "الكل",
      catHoodies: "هوديز (Hoodies)",
      catEnsembles: "أونسومبل (Ensembles)",
      catTshirts: "تيشورتات (T-Shirts)",
      catPants: "سراول (Pants)",
      catJackets: "جاكيطات (Jackets)",
      catAcc: "أكسيسوارات",
      searchPlaceholder: "ابحث عن موديل (هودي، سروال، أونسومبل)...",
      orderDirectBtn: "اطلب الآن — أدخل معلوماتك فقط",
      soldOutBtn: "نفذت الكمية",
      perk1Title: "طلب فـ 30 ثانية",
      perk1Desc: "بلا حساب وبلا بطاقة بنكية — غير السمية والنمرة والمدينة",
      perk2Title: "الخلاص عند الاستلام",
      perk2Desc: "ما تخلص حتى توصلك الكوموند لباب الدار",
      perk3Title: "توصيل لكل المغرب",
      perk3Desc: "إرسال سريع لجميع المدن المغربية فـ 24-48 ساعة",
      perk4Title: "تواصل مباشر",
      perk4Desc: "فريق VINKO رهن الإشارة فـ WhatsApp و Instagram",
      igBannerTitle: "تابع VINKO STORE على Instagram",
      igBannerSub: "شوف الفيديوهات الحقيقية للسلعة، الستوريات اليومية، والدروبات الجداد قبل كلشي.",
      igBannerBtn: "صفحتنا على Instagram",
      igGatewayBtn: "معاينة صفحة إعلانات Instagram",
      modalSizeLabel: "اختر المقاس (Taille) :",
      sizeGuideBtn: "📏 جدول المقاسات",
      modalColorLabel: "اللون (Couleur) :",
      modalQtyLabel: "الكمية (2 قطع = توصيل مجاني) :",
      codFormHeader: "عمّر غير معلوماتك هنا باش نرسلو ليك الطلب :",
      lblName: "الاسم الكامل *",
      phName: "السمية والكنية",
      lblPhone: "رقم الهاتف *",
      phPhone: "06XXXXXXXX / 07XXXXXXXX",
      lblCity: "المدينة *",
      phCity: "-- اختر مدينتك --",
      lblAddress: "العنوان الكامل / الحي *",
      phAddress: "الحي، الزنقة، رقم الدار...",
      sumSubtotal: "ثمن المنتج :",
      sumShipping: "التوصيل :",
      sumFree: "فابور (مجاني)",
      sumTotal: "المجموع عند الاستلام :",
      btnSubmitCod: "تأكيد الطلب الآن (الدفع عند الاستلام)",
      btnAddToCart: "+ أضف للسلة وتابع التسوق",
      orText: "أو اطلب عبر واتساب",
      btnOrderWaModal: "اطلب هذا الموديل عبر WhatsApp",
      successTitle: "تم تسجيل طلبك بنجاح !",
      successDesc: "شكراً لثقتك في VINKO STORE. غادي نتصلو بيك قريباً لتأكيد المقاس والعنوان قبل إرسال الطلبية.",
      successWaHint: "بغيتي نأكدو الطلبية ديالك فالحين؟ صيفط ملخص الطلب بكليكة وحدة فـ WhatsApp :",
      successWaBtn: "تأكيد سريع عبر WhatsApp",
      successCloseBtn: "العودة للمتجر",
      cartTitle: "سلة المشتريات — طلب سريع",
      cartEmpty: "السلة فارغة حالياً. اختر منتجاتك المفضلة من المتجر.",
      floatingWa: "WhatsApp",
      footerRights: "جميع الحقوق محفوظة © VINKO STORE — المغرب",
      adWelcomeBanner: "مرحباً بك من Instagram ! يمكنك الطلب مباشرة بملء معلوماتك أو التواصل معنا عبر WhatsApp."
    },
    fr: {
      dir: "ltr",
      langToggle: "عربي",
      marquee1: "VINKO STORE — LIVRAISON EXPRESS PARTOUT AU MAROC 24H/48H",
      marquee2: "PAIEMENT EN ESPÈCES À LA LIVRAISON (COD)",
      marquee3: "2 ARTICLES ACHETÉS = LIVRAISON OFFERTE",
      marquee4: "QUALITÉ HEAVYWEIGHT & ÉCHANGE DE TAILLE GARANTI",
      navInstaChoice: "Portail Pub Instagram",
      navCart: "Panier",
      heroKicker: "VINKO EXCLUSIVE DROP • MOROCCO",
      heroTitle1: "L'ALLURE NOIRE. L'ESPRIT",
      heroSub: "Vestiaire streetwear monochrome aux coupes lourdes et finitions tranchantes. Sans création de compte : choisissez votre taille et entrez simplement vos coordonnées, ou commandez sur WhatsApp.",
      heroBtnShop: "Découvrir la Collection",
      heroBtnWa: "Commander sur WhatsApp",
      trust1: "✓ Paiement à la livraison",
      trust2: "✓ Expédition 24h - 48h",
      trust3: "✓ Échange de taille facile",
      catAll: "Tout",
      catHoodies: "Hoodies",
      catEnsembles: "Ensembles",
      catTshirts: "T-Shirts",
      catPants: "Pants",
      catJackets: "Vestes",
      catAcc: "Accessoires",
      searchPlaceholder: "Rechercher un modèle (hoodie, pantalon, ensemble)...",
      orderDirectBtn: "Commander — Juste vos infos",
      soldOutBtn: "Épuisé",
      perk1Title: "Zéro Compte Requis",
      perk1Desc: "Entrez uniquement Nom, Téléphone et Ville en 30 secondes",
      perk2Title: "Paiement à la Livraison",
      perk2Desc: "Réglez en espèces à la réception de votre commande",
      perk3Title: "Livraison Tout le Maroc",
      perk3Desc: "Expédition rapide sous 24h à 48h dans toutes les villes",
      perk4Title: "Service Client Direct",
      perk4Desc: "Conseil taille réactif sur WhatsApp & Instagram",
      igBannerTitle: "Suivez VINKO STORE sur Instagram",
      igBannerSub: "Retrouvez nos essayages, les prochains drops limités et les coulisses de la marque.",
      igBannerBtn: "Voir notre Instagram",
      igGatewayBtn: "Tester le Portail Pub Instagram",
      modalSizeLabel: "Choisir la Taille :",
      sizeGuideBtn: "📏 Guide des tailles",
      modalColorLabel: "Couleur :",
      modalQtyLabel: "Quantité (2 pièces = Livraison OFFERTE) :",
      codFormHeader: "Entrez uniquement vos coordonnées de livraison :",
      lblName: "Nom complet *",
      phName: "Votre nom et prénom",
      lblPhone: "Téléphone *",
      phPhone: "06XXXXXXXX / 07XXXXXXXX",
      lblCity: "Ville *",
      phCity: "-- Sélectionnez votre ville --",
      lblAddress: "Adresse / Quartier *",
      phAddress: "Quartier, rue, numéro...",
      sumSubtotal: "Sous-total :",
      sumShipping: "Livraison :",
      sumFree: "OFFERTE",
      sumTotal: "Total à payer à la livraison :",
      btnSubmitCod: "Confirmer la Commande (Paiement à la livraison)",
      btnAddToCart: "+ Ajouter au panier & continuer",
      orText: "OU VIA WHATSAPP",
      btnOrderWaModal: "Commander cet article sur WhatsApp",
      successTitle: "Commande confirmée avec succès !",
      successDesc: "Merci pour votre commande chez VINKO STORE. Notre équipe vous contactera rapidement par téléphone pour confirmer l'expédition.",
      successWaHint: "Vous souhaitez accélérer le traitement ? Envoyez votre récapitulatif en un clic sur WhatsApp :",
      successWaBtn: "Confirmer sur WhatsApp",
      successCloseBtn: "Continuer mes achats",
      cartTitle: "Votre Panier — Commande Directe",
      cartEmpty: "Votre panier est vide.",
      floatingWa: "WhatsApp",
      footerRights: "Tous droits réservés © VINKO STORE — Maroc",
      adWelcomeBanner: "Bienvenue depuis Instagram ! Commandez directement en remplissant vos infos ou passez par WhatsApp."
    }
  };

  const STORAGE_KEYS = {
    CONFIG: "vinkostore_config_v1",
    PRODUCTS: "vinkostore_products_v1",
    ORDERS: "vinkostore_orders_v1",
    CART: "vinkostore_cart_v1",
    LANG: "vinkostore_lang_v1",
    CUSTOMER: "vinkostore_customer_v1",
    ACTIVE_ORDER: "vinkostore_active_order_v1"
  };

  let cloudConfig = null;
  let cloudProducts = null;

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function getConfig() {
    if (cloudConfig) {
      return Object.assign({}, DEFAULT_CONFIG, cloudConfig);
    }
    const saved = safeParse(localStorage.getItem(STORAGE_KEYS.CONFIG), null);
    const base = window.VINKO_CUSTOM_CONFIG
      ? Object.assign({}, DEFAULT_CONFIG, window.VINKO_CUSTOM_CONFIG)
      : Object.assign({}, DEFAULT_CONFIG);
    return saved ? Object.assign(base, saved) : base;
  }

  function saveConfig(newCfg) {
    const merged = Object.assign(getConfig(), newCfg);
    cloudConfig = merged;
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(merged));
    return merged;
  }

  function getProducts() {
    if (Array.isArray(cloudProducts) && cloudProducts.length > 0) {
      return cloudProducts;
    }
    const saved = safeParse(localStorage.getItem(STORAGE_KEYS.PRODUCTS), null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    if (Array.isArray(window.VINKO_CUSTOM_PRODUCTS) && window.VINKO_CUSTOM_PRODUCTS.length > 0) {
      return window.VINKO_CUSTOM_PRODUCTS;
    }
    return DEFAULT_PRODUCTS;
  }

  function saveProducts(list) {
    cloudProducts = list;
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(list));
    return list;
  }

  async function syncFromCloud() {
    try {
      const res = await fetch("/api/store?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) return false;
      const data = await res.json();
      let changed = false;
      if (data && data.config) {
        cloudConfig = data.config;
        localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(data.config));
        changed = true;
      }
      if (data && Array.isArray(data.products) && data.products.length > 0) {
        cloudProducts = data.products;
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(data.products));
        changed = true;
      }
      return changed;
    } catch (e) {
      return false;
    }
  }

  function resetProductsToDefault() {
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    return DEFAULT_PRODUCTS;
  }

  function getOrders() {
    return safeParse(localStorage.getItem(STORAGE_KEYS.ORDERS), []);
  }

  function getSavedCustomer() {
    const c = safeParse(localStorage.getItem(STORAGE_KEYS.CUSTOMER), null);
    if (c && c.name && c.phone && c.city && c.address) return c;
    return null;
  }

  function saveCustomer(cust) {
    if (!cust) return null;
    const clean = {
      name: String(cust.name || "").trim(),
      phone: String(cust.phone || "").trim(),
      city: String(cust.city || "").trim(),
      address: String(cust.address || "").trim()
    };
    localStorage.setItem(STORAGE_KEYS.CUSTOMER, JSON.stringify(clean));
    return clean;
  }

  function clearSavedCustomer() {
    localStorage.removeItem(STORAGE_KEYS.CUSTOMER);
    sessionStorage.removeItem(STORAGE_KEYS.ACTIVE_ORDER);
  }

  function getActiveOrder() {
    const ao = safeParse(sessionStorage.getItem(STORAGE_KEYS.ACTIVE_ORDER), null);
    if (ao && ao.id && Array.isArray(ao.items) && ao.customer) return ao;
    return null;
  }

  function pushOrderToCloud(record) {
    try {
      fetch("/api/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create_order", order: record })
      }).catch(function () {});
    } catch (e) {}

    const cfg = getConfig();
    if (cfg.webhookUrl && cfg.webhookUrl.trim().startsWith("http")) {
      try {
        fetch(cfg.webhookUrl.trim(), {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record)
        }).catch(function () {});
      } catch (e) {}
    }
  }

  function mergeItemsList(existingItems, newItems) {
    const merged = (existingItems || []).map(function (x) { return Object.assign({}, x); });
    (newItems || []).forEach(function (ni) {
      const match = merged.find(function (m) {
        return m.id === ni.id && m.size === ni.size && m.color === ni.color;
      });
      if (match) {
        match.qty = Number(match.qty || 1) + Number(ni.qty || 1);
      } else {
        merged.push(Object.assign({}, ni));
      }
    });
    return merged;
  }

  function saveOrder(payload) {
    const orders = getOrders();
    if (payload && payload.customer) {
      saveCustomer(payload.customer);
    }

    const existingActive = !payload.forceNew ? getActiveOrder() : null;
    let record;

    if (existingActive) {
      const combinedItems = mergeItemsList(existingActive.items, payload.items || []);
      let sub = 0;
      let qty = 0;
      combinedItems.forEach(function (it) {
        sub += Number(it.price || 0) * Number(it.qty || 1);
        qty += Number(it.qty || 1);
      });
      const calc = calcTotals(sub, qty);
      record = Object.assign({}, existingActive, {
        customer: payload.customer || existingActive.customer,
        items: combinedItems,
        subtotal: calc.subtotal,
        shipping: calc.shipping,
        total: calc.total,
        updatedAt: new Date().toISOString()
      });
      const idx = orders.findIndex(function (o) { return o.id === record.id; });
      if (idx !== -1) orders[idx] = record;
      else orders.unshift(record);
    } else {
      const orderId = "VNK-" + Math.floor(100000 + Math.random() * 900000);
      record = Object.assign(
        {
          id: orderId,
          createdAt: new Date().toISOString(),
          status: "nouveau"
        },
        payload
      );
      orders.unshift(record);
    }

    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    sessionStorage.setItem(STORAGE_KEYS.ACTIVE_ORDER, JSON.stringify(record));
    pushOrderToCloud(record);

    trackPixel("Purchase", {
      value: record.total || 0,
      currency: "MAD",
      content_name: (record.items || []).map(function (i) { return i.title; }).join(", ")
    });

    return record;
  }

  function updateActiveOrderItems(newItems, customerOverride) {
    const ao = getActiveOrder();
    if (!ao) return null;
    const cleanItems = (newItems || []).filter(Boolean);
    let sub = 0;
    let qty = 0;
    cleanItems.forEach(function (it) {
      sub += Number(it.price || 0) * Number(it.qty || 1);
      qty += Number(it.qty || 1);
    });
    const calc = calcTotals(sub, qty);
    const updated = Object.assign({}, ao, {
      customer: customerOverride ? saveCustomer(customerOverride) : ao.customer,
      items: cleanItems,
      subtotal: calc.subtotal,
      shipping: calc.shipping,
      total: calc.total,
      updatedAt: new Date().toISOString()
    });

    const orders = getOrders();
    const idx = orders.findIndex(function (o) { return o.id === updated.id; });
    if (cleanItems.length === 0) {
      if (idx !== -1) orders.splice(idx, 1);
      sessionStorage.removeItem(STORAGE_KEYS.ACTIVE_ORDER);
    } else {
      if (idx !== -1) orders[idx] = updated;
      else orders.unshift(updated);
      sessionStorage.setItem(STORAGE_KEYS.ACTIVE_ORDER, JSON.stringify(updated));
    }
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    pushOrderToCloud(updated);
    return cleanItems.length === 0 ? null : updated;
  }

  function deleteOrder(orderId) {
    const orders = getOrders().filter(function (o) { return o.id !== orderId; });
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return orders;
  }

  function getCart() {
    return safeParse(localStorage.getItem(STORAGE_KEYS.CART), []);
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    return cart;
  }

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    if (saved === "ar" || saved === "fr") return saved;
    return getConfig().defaultLang || "ar";
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
    return lang;
  }

  function cleanPhoneForWa(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (digits.startsWith("00")) digits = digits.slice(2);
    if (digits.startsWith("0") && digits.length === 10) {
      digits = "212" + digits.slice(1);
    }
    return digits || "212781579823";
  }

  function buildWhatsAppUrl(text, customPhone) {
    const cfg = getConfig();
    const phone = cleanPhoneForWa(customPhone || cfg.whatsappNumber);
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
  }

  function calcTotals(subtotal, totalQty) {
    const cfg = getConfig();
    const isFree =
      subtotal >= Number(cfg.freeShippingMin || 450) ||
      totalQty >= Number(cfg.freeShippingMinQty || 2);
    const shipping = subtotal > 0 ? (isFree ? 0 : Number(cfg.shippingFee != null ? cfg.shippingFee : 20)) : 0;
    return {
      subtotal: subtotal,
      shipping: shipping,
      isFreeShipping: isFree,
      total: subtotal + shipping
    };
  }

  function initMetaPixel() {
    const cfg = getConfig();
    const pixelId = (cfg.metaPixelId || "").trim();
    if (!pixelId || window.fbq) return;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }

  function trackPixel(eventName, params) {
    if (typeof window.fbq === "function") {
      try {
        window.fbq("track", eventName, params || {});
      } catch (e) {}
    }
  }

  window.VinkoStore = {
    DEFAULT_CONFIG: DEFAULT_CONFIG,
    DEFAULT_PRODUCTS: DEFAULT_PRODUCTS,
    MOROCCO_CITIES: MOROCCO_CITIES,
    I18N: I18N,
    getConfig: getConfig,
    saveConfig: saveConfig,
    getProducts: getProducts,
    saveProducts: saveProducts,
    resetProductsToDefault: resetProductsToDefault,
    getOrders: getOrders,
    saveOrder: saveOrder,
    deleteOrder: deleteOrder,
    getCart: getCart,
    saveCart: saveCart,
    getLang: getLang,
    setLang: setLang,
    buildWhatsAppUrl: buildWhatsAppUrl,
    calcTotals: calcTotals,
    initMetaPixel: initMetaPixel,
    trackPixel: trackPixel,
    syncFromCloud: syncFromCloud,
    getSavedCustomer: getSavedCustomer,
    saveCustomer: saveCustomer,
    clearSavedCustomer: clearSavedCustomer,
    getActiveOrder: getActiveOrder,
    updateActiveOrderItems: updateActiveOrderItems
  };
})();
