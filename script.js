/* -------------------------------------------------------------
   ZOFFYFEB - Interactive JavaScript Logic
   Includes Package Calculator, WhatsApp Link Generator,
   Testimonials Slider, Mobile Menu Controllers,
   dedicated Genshin Impact map catalog, and canvas particle loop
   ------------------------------------------------------------- */

// --- WhatsApp Admin Number ---
const ADMIN_WA = "6281247195240";

// ==========================================================
// DATASET: Order Modal Packages (Standard Generic Form)
// ==========================================================
const jokiPackages = {
    genshin: [
        { key: "daily",     name: "Harian Commissions & Resin (Daily)",        price: 5000,  unit: "Hari"  },
        { key: "abyss",     name: "Spiral Abyss Floor 9-12 (Full Star)",        price: 45000, unit: "Sesi"  },
        { key: "materials", name: "Farming Material (20x Specialty)",           price: 15000, unit: "Paket" },
        { key: "explore",   name: "Eksplorasi Map Area (100%)",                 price: 75000, unit: "Area"  }
    ],
    arknights: [
        { key: "daily_ak",  name: "Harian & Mingguan Mission (Daily/Weekly)",  price: 4000,  unit: "Hari"  },
        { key: "sanity",    name: "Sanity Burn Only (Harian)",                 price: 2000,  unit: "Hari"  },
        { key: "event_ak",  name: "Clear Event Stages (Full Event)",            price: 25000, unit: "Event" },
        { key: "story_ak",  name: "Clear Main Story (Per 5 Stage)",             price: 15000, unit: "Paket" }
    ]
};

// ==========================================================
// DATASET: Game Detail & Pricing Tiers (Arknights & Fallback)
// ==========================================================
const gameDetailData = {
    genshin: {
        subBadge:   "TEYVAT EXPEDITION",
        title:      "GENSHIN IMPACT",
        desc:       "Daily commission, Spiral Abyss 36\u2605, farming material, hingga AR up.<br>Dikerjakan pilot pro berpengalaman 5+ tahun.",
        pricingSub: "Pilih paket joki Genshin Impact yang sesuai kebutuhanmu.",
        avatar:     "assets/genshin_chibi.jpg",
        tiers: []
    },
    arknights: {
        subBadge:   "ENDFIELD OPERATIONS",
        title:      "ARKNIGHTS",
        desc:       "Daily missions, sanity farming, event clearing, leveling operator.<br>Pilot berpengalaman siap beraksi 24/7 untuk akun-mu.",
        pricingSub: "Pilih paket joki Arknights yang sesuai kebutuhanmu.",
        avatar:     "assets/arknights_chibi.jpg",
        tiers: [
            {
                id: "starter", label: "STARTER", price: "20K", period: "/ hari", isPro: false,
                features: [
                    "Daily & Weekly Mission",
                    "Habiskan Sanity harian",
                    "Update progress via WA",
                    "Keamanan akun terjamin"
                ]
            },
            {
                id: "pro", label: "PRO", price: "120K", period: "/ minggu", isPro: true,
                features: [
                    "Semua fitur Starter",
                    "Clear Event Stages (EX)",
                    "Material farming optimal",
                    "Laporan real-time harian",
                    "Prioritas antrian pilot",
                    "Garansi uang kembali"
                ]
            },
            {
                id: "elite", label: "ELITE", price: "400K", period: "/ bulan", isPro: false,
                features: [
                    "Semua fitur Pro",
                    "Main story clearance",
                    "Operator leveling & skill",
                    "Dedicated pilot tetap",
                    "Screenshot setiap sesi"
                ]
            }
        ]
    }
};

// ==========================================================
// DATASET: Genshin Impact Map Regions (Premium Design 2026)
// ==========================================================
const genshinRegionsData = {
    mondstadt: {
        key: "mondstadt",
        name: "Mondstadt",
        subtitle: "City of Freedom",
        elementName: "Anemo",
        elementColor: "#35bfa3",
        elementGlow: "rgba(53, 191, 163, 0.4)",
        startPrice: "20K",
        bgImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 3a9 9 0 0 0-9 9c0 4.97 4.03 9 9 9s9-4.03 9-9-4.03-9-9-9z"/><path d="M9 12a3 3 0 1 1 3 3v2M15 12a3 3 0 1 0-3-3v2"/></svg>`
    },
    liyue: {
        key: "liyue",
        name: "Liyue",
        subtitle: "Land of Contracts",
        elementName: "Geo",
        elementColor: "#e3b332",
        elementGlow: "rgba(227, 179, 50, 0.4)",
        startPrice: "25K",
        bgImage: "https://images.unsplash.com/photo-1547989453-11e67ffb3885?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2L2 7v5c0 5.52 4.48 10 10 10s10-4.48 10-10V7L12 2z"/><path d="M12 6l5 3-5 3-5-3 5-3zM12 12v6"/></svg>`
    },
    inazuma: {
        key: "inazuma",
        name: "Inazuma",
        subtitle: "Eternity & Thunder",
        elementName: "Electro",
        elementColor: "#ab5cfa",
        elementGlow: "rgba(171, 92, 250, 0.4)",
        startPrice: "30K",
        bgImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`
    },
    sumeru: {
        key: "sumeru",
        name: "Sumeru",
        subtitle: "Land of Wisdom",
        elementName: "Dendro",
        elementColor: "#75cf21",
        elementGlow: "rgba(117, 207, 33, 0.4)",
        startPrice: "35K",
        bgImage: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8a3 3 0 0 1 3 3c0 2-3 5-3 5s-3-3-3-3a3 3 0 0 1 3-3z"/></svg>`
    },
    fontaine: {
        key: "fontaine",
        name: "Fontaine",
        subtitle: "Nation of Justice",
        elementName: "Hydro",
        elementColor: "#2ba6ff",
        elementGlow: "rgba(43, 166, 255, 0.4)",
        startPrice: "40K",
        bgImage: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
    },
    natlan: {
        key: "natlan",
        name: "Natlan",
        subtitle: "Land of Fire",
        elementName: "Pyro",
        elementColor: "#ff4b3e",
        elementGlow: "rgba(255, 75, 62, 0.4)",
        startPrice: "45K",
        bgImage: "https://images.unsplash.com/photo-1603695762540-349f7ba37a91?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2c0 0 5 4.5 5 8.5a5 5 0 0 1-10 0C7 6.5 12 2 12 2z"/><path d="M12 7c0 0 3 2.5 3 5.5a3 3 0 0 1-6 0C9 9.5 12 7 12 7z"/></svg>`
    },
    snezhnaya: {
        key: "snezhnaya",
        name: "Snezhnaya",
        subtitle: "Empire of Ice",
        elementName: "Cryo",
        elementColor: "#5fe3ff",
        elementGlow: "rgba(95, 227, 255, 0.4)",
        startPrice: "50K",
        bgImage: "https://images.unsplash.com/photo-1485594050903-8e8ee7b071a8?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2v20M22 12H2M19.07 4.93L4.93 19.07M19.07 19.07L4.93 4.93M12 7l3-3M12 17l3 3M12 7l-3-3M12 17l-3 3M17 12l3-3M7 12l-3-3M17 12l3 3M7 12l-3 3"/></svg>`
    },
    dragonspine: {
        key: "dragonspine",
        name: "Dragonspine",
        subtitle: "Frozen Peaks",
        elementName: "Cryo",
        elementColor: "#5fe3ff",
        elementGlow: "rgba(95, 227, 255, 0.4)",
        startPrice: "25K",
        bgImage: "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2v20M22 12H2M19.07 4.93L4.93 19.07M19.07 19.07L4.93 4.93M12 7l3-3M12 17l3 3M12 7l-3-3M12 17l-3 3M17 12l3-3M7 12l-3-3M17 12l3 3M7 12l-3 3"/></svg>`
    },
    enkanomiya: {
        key: "enkanomiya",
        name: "Enkanomiya",
        subtitle: "Subterranean Realm",
        elementName: "Electro",
        elementColor: "#ab5cfa",
        elementGlow: "rgba(171, 92, 250, 0.4)",
        startPrice: "35K",
        bgImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`
    },
    chasm: {
        key: "chasm",
        name: "The Chasm",
        subtitle: "The Underground Caverns",
        elementName: "Geo",
        elementColor: "#e3b332",
        elementGlow: "rgba(227, 179, 50, 0.4)",
        startPrice: "30K",
        bgImage: "https://images.unsplash.com/photo-1507163513148-8922ee41d26c?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2L2 7v5c0 5.52 4.48 10 10 10s10-4.48 10-10V7L12 2z"/><path d="M12 6l5 3-5 3-5-3 5-3zM12 12v6"/></svg>`
    },
    sea_of_bygone_eras: {
        key: "sea_of_bygone_eras",
        name: "Sea of Bygone Eras",
        subtitle: "Ancient Remuria",
        elementName: "Hydro",
        elementColor: "#2ba6ff",
        elementGlow: "rgba(43, 166, 255, 0.4)",
        startPrice: "40K",
        bgImage: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        svgIcon: `<svg class="gr-element-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
    }
};

// ==========================================================
// DATASET: Categorized Price List for each map (Gambar 2 style)
// ==========================================================
const genshinMapPackages = {
    mondstadt: [
        { category: "EXPLORE", name: "Windwail Highland", price: 25000 },
        { category: "EXPLORE", name: "Brightcrown Mountains", price: 30000 },
        { category: "EXPLORE", name: "Starfell Valley", price: 35000 },
        { category: "EXPLORE", name: "Galesong Hill", price: 25000 },
        { category: "EXPLORE", name: "All Anemoculus", price: 35000 },
        { category: "DRAGONSPINE", name: "Dragonspine Quest", price: 25000 },
        { category: "DRAGONSPINE", name: "Explore Chest Dragonspine", price: 40000 },
        { category: "DRAGONSPINE", name: "All Crimson Agate", price: 35000 },
        { category: "QUEST", name: "Quest Pendek", price: 5000 },
        { category: "QUEST", name: "Quest Panjang", price: 10000 }
    ],
    liyue: [
        { category: "EXPLORE", name: "Bishui Plain", price: 25000 },
        { category: "EXPLORE", name: "Qiongji Estuary", price: 30000 },
        { category: "EXPLORE", name: "Minlin", price: 35000 },
        { category: "EXPLORE", name: "Lisha", price: 30000 },
        { category: "EXPLORE", name: "Sea of Clouds", price: 35000 },
        { category: "EXPLORE", name: "The Chasm", price: 40000 },
        { category: "EXPLORE", name: "All Geoculus", price: 40000 },
        { category: "QUEST", name: "Quest Pendek", price: 10000 },
        { category: "QUEST", name: "Quest Panjang", price: 15000 }
    ],
    inazuma: [
        { category: "EXPLORE", name: "Narukami Island", price: 30000 },
        { category: "EXPLORE", name: "Kannazuka", price: 30000 },
        { category: "EXPLORE", name: "Yashiori Island", price: 35000 },
        { category: "EXPLORE", name: "Watatsumi Island", price: 35000 },
        { category: "EXPLORE", name: "Seirai Island", price: 35000 },
        { category: "EXPLORE", name: "Tsurumi Island", price: 40000 },
        { category: "EXPLORE", name: "Enkanomiya", price: 45000 },
        { category: "EXPLORE", name: "All Electroculus", price: 45000 },
        { category: "QUEST", name: "Quest Pendek", price: 10000 },
        { category: "QUEST", name: "Quest Panjang", price: 20000 }
    ],
    sumeru: [
        { category: "EXPLORE", name: "Lokapala Jungle", price: 35000 },
        { category: "EXPLORE", name: "Avidya Forest", price: 35000 },
        { category: "EXPLORE", name: "Ardravi Valley", price: 40000 },
        { category: "EXPLORE", name: "Desert of Hadramaveth", price: 45000 },
        { category: "EXPLORE", name: "Hypostyle Desert", price: 45000 },
        { category: "EXPLORE", name: "Great Red Sand", price: 50000 },
        { category: "EXPLORE", name: "All Dendroculus", price: 55000 },
        { category: "QUEST", name: "Quest Pendek", price: 15000 },
        { category: "QUEST", name: "Quest Panjang", price: 25000 }
    ],
    fontaine: [
        { category: "EXPLORE", name: "Court of Fontaine", price: 40000 },
        { category: "EXPLORE", name: "Belleau Region", price: 40000 },
        { category: "EXPLORE", name: "Beryl Region", price: 45000 },
        { category: "EXPLORE", name: "Erinnyes Forest", price: 45000 },
        { category: "EXPLORE", name: "Morte Region", price: 50000 },
        { category: "EXPLORE", name: "All Hydroculus", price: 60000 },
        { category: "QUEST", name: "Quest Pendek", price: 20000 },
        { category: "QUEST", name: "Quest Panjang", price: 30000 }
    ],
    natlan: [
        { category: "EXPLORE", name: "Basin Area", price: 45000 },
        { category: "EXPLORE", name: "Volcano Area", price: 50000 },
        { category: "EXPLORE", name: "Sacred Mountain", price: 55000 },
        { category: "EXPLORE", name: "All Pyroculus", price: 65000 },
        { category: "QUEST", name: "Quest Pendek", price: 25000 },
        { category: "QUEST", name: "Quest Panjang", price: 35000 }
    ],
    snezhnaya: [
        { category: "EXPLORE", name: "Frozen Capital", price: 50000 },
        { category: "EXPLORE", name: "Winter Region", price: 55000 },
        { category: "EXPLORE", name: "Cryo Fortress", price: 60000 },
        { category: "EXPLORE", name: "All Cryoculus", price: 70000 },
        { category: "QUEST", name: "Quest Pendek", price: 30000 },
        { category: "QUEST", name: "Quest Panjang", price: 40000 }
    ],
    dragonspine: [
        { category: "EXPLORE", name: "Dragonspine Quest", price: 25000 },
        { category: "EXPLORE", name: "Explore Chest Dragonspine", price: 40000 },
        { category: "EXPLORE", name: "All Crimson Agate", price: 35000 },
        { category: "QUEST", name: "Quest Pendek", price: 10000 },
        { category: "QUEST", name: "Quest Panjang", price: 20000 }
    ],
    enkanomiya: [
        { category: "EXPLORE", name: "Enkanomiya Full Explore", price: 45000 },
        { category: "EXPLORE", name: "Key Sigil Hunter", price: 30000 },
        { category: "QUEST", name: "Quest Pendek", price: 10000 },
        { category: "QUEST", name: "Quest Panjang", price: 20000 }
    ],
    chasm: [
        { category: "EXPLORE", name: "Surface & Underground Explore", price: 40000 },
        { category: "EXPLORE", name: "Lumenspar Leveling", price: 30000 },
        { category: "QUEST", name: "Quest Pendek", price: 10000 },
        { category: "QUEST", name: "Quest Panjang", price: 20000 }
    ],
    sea_of_bygone_eras: [
        { category: "EXPLORE", name: "Sea of Bygone Eras Explore", price: 40000 },
        { category: "EXPLORE", name: "All Hydroculus Remuria", price: 35000 },
        { category: "QUEST", name: "Quest Pendek", price: 15000 },
        { category: "QUEST", name: "Quest Panjang", price: 25000 }
    ]
};

// Sections to hide when entering game detail page
const MAIN_SECTIONS = ["#hero", "#why-us", "#cara-order", "#layanan", "#testimonials", "#kontak", ".footer"];

// ==========================================================
// GAME DETAIL PAGE — OPEN / CLOSE / RENDER
// ==========================================================

function openGameDetail(game) {
    if (game === 'genshin') {
        // Render Genshin Impact Catalog in 3-column vertical grid
        renderGenshinCards();

        // Hide all main sections
        MAIN_SECTIONS.forEach(function(sel) {
            document.querySelectorAll(sel).forEach(function(el) { el.classList.add("hidden"); });
        });

        // Ensure Arknights view is hidden
        document.getElementById("game-detail-section").classList.add("hidden");

        // Show Genshin view
        const genshinSection = document.getElementById("genshin-detail-section");
        genshinSection.classList.remove("hidden");

        // Initialize particles
        initGenshinParticles();

        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    // Standard game detail (Arknights)
    const data = gameDetailData[game];
    if (!data) return;

    // Populate banner text
    document.getElementById("gd-sub-badge").textContent   = data.subBadge;
    document.getElementById("gd-game-title").textContent  = data.title;
    document.getElementById("gd-game-desc").innerHTML     = data.desc;
    document.getElementById("gd-pricing-sub").textContent = data.pricingSub;

    // Set avatar image
    const avatarImg = document.getElementById("gd-avatar-img");
    avatarImg.src = data.avatar;
    avatarImg.alt = data.title;

    // WhatsApp consultation link
    const waMsg = encodeURIComponent("Halo ZOFFYFEB! Saya ingin konsultasi paket joki " + data.title + ".");
    document.getElementById("gd-wa-btn").href = "https://wa.me/" + ADMIN_WA + "?text=" + waMsg;

    // Render pricing cards
    renderPricingCards(game, data.tiers);

    // Hide all main sections
    MAIN_SECTIONS.forEach(function(sel) {
        document.querySelectorAll(sel).forEach(function(el) { el.classList.add("hidden"); });
    });

    // Ensure Genshin view is hidden
    document.getElementById("genshin-detail-section").classList.add("hidden");
    stopGenshinParticles();

    // Show standard detail section
    const detailSection = document.getElementById("game-detail-section");
    detailSection.classList.remove("hidden");

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeGameDetail() {
    // Hide both detail sections
    document.getElementById("game-detail-section").classList.add("hidden");
    document.getElementById("genshin-detail-section").classList.add("hidden");
    stopGenshinParticles();

    // Restore all main sections
    MAIN_SECTIONS.forEach(function(sel) {
        document.querySelectorAll(sel).forEach(function(el) { el.classList.remove("hidden"); });
    });

    // Scroll back to layanan section smoothly
    setTimeout(function() {
        const layananEl = document.getElementById("layanan");
        if (layananEl) {
            layananEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, 80);
}

function renderPricingCards(game, tiers) {
    const grid = document.getElementById("gd-pricing-grid");
    grid.innerHTML = "";

    tiers.forEach(function(tier) {
        const isPro      = tier.isPro;
        const btnStyle   = isPro ? "solid" : "outline";
        const cardClass  = "gd-price-card" + (isPro ? " is-pro" : "");
        const recBadge   = isPro ? '<span class="gd-rec-badge">RECOMMENDED</span>' : "";
        const featureItems = tier.features.map(function(f) { return "<li>" + f + "</li>"; }).join("");

        const card = document.createElement("div");
        card.className = cardClass;
        card.innerHTML =
            recBadge +
            '<div class="gd-tier-name">' + tier.label + '</div>' +
            '<div class="gd-price-value">' + tier.price + '</div>' +
            '<div class="gd-price-period">' + tier.period + '</div>' +
            '<div class="gd-card-divider"></div>' +
            '<ul class="gd-features-list">' + featureItems + '</ul>' +
            '<button class="gd-order-btn ' + btnStyle + '" onclick="openOrderModal(\'' + game + '\')">' +
                '<div class="gd-order-btn-inner"></div>' +
                '<span class="btn-label">ORDER SEKARANG</span>' +
            '</button>';

        grid.appendChild(card);
    });
}

// ==========================================================
// RENDER: Genshin 3-Column Region Cards (Gambar 1 style)
// ==========================================================
function renderGenshinCards() {
    const catalog = document.getElementById("genshin-regions-catalog");
    if (!catalog) return;
    catalog.innerHTML = "";

    Object.keys(genshinRegionsData).forEach(function(key) {
        const region = genshinRegionsData[key];
        const card = document.createElement("div");
        card.className = "gr-card";
        card.style.setProperty("--element-color", region.elementColor);
        card.style.setProperty("--element-glow", region.elementGlow);
        card.innerHTML = `
            <div class="gr-bg-image" style="background-image: url('${region.bgImage}');"></div>
            <div class="gr-card-top">
                <div class="gr-element-badge">
                    ${region.svgIcon}
                </div>
                <div class="gr-price-badge">
                    Mulai dari ${region.startPrice}
                </div>
            </div>
            <div class="gr-meta-section">
                <span class="gr-card-subtitle">${region.subtitle}</span>
                <span class="gr-card-title">${region.name}</span>
            </div>
            <div class="gr-checklist-grid">
                <div class="gr-check-item">
                    <span class="gr-check-mark">✓</span> Explore
                </div>
                <div class="gr-check-item">
                    <span class="gr-check-mark">✓</span> Oculus
                </div>
                <div class="gr-check-item">
                    <span class="gr-check-mark">✓</span> Quest
                </div>
                <div class="gr-check-item">
                    <span class="gr-check-mark">✓</span> Achievement
                </div>
            </div>
            <div class="gr-card-footer">
                <a class="gr-detail-link" onclick="openGenshinPricelistModal('${region.key}')">
                    Lihat Detail &gt;
                </a>
            </div>
        `;
        catalog.appendChild(card);
    });
}

// ==========================================================
// BACKGROUND PARTICLES CANVAS LOOP (EMBERS)
// ==========================================================
let canvas, ctx;
let particlesArray = [];
let animationFrameId;

function initGenshinParticles() {
    canvas = document.getElementById("genshin-particles");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    particlesArray = [];
    const count = window.innerWidth < 768 ? 20 : 45;
    for (let i = 0; i < count; i++) {
        particlesArray.push(new Particle());
    }

    animateGenshinParticles();
}

function resizeCanvas() {
    if (canvas) {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    }
}

class Particle {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 30;
        this.size = Math.random() * 2.5 + 1.2;
        this.speedX = Math.random() * 0.6 - 0.3;
        this.speedY = -(Math.random() * 1.0 + 0.3);
        this.opacity = Math.random() * 0.45 + 0.15;
        this.fadeSpeed = Math.random() * 0.003 + 0.001;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= this.fadeSpeed;
        if (this.opacity <= 0 || this.y < 0) {
            this.reset();
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 30, 42, ${this.opacity})`;
        ctx.fill();
    }
}

function animateGenshinParticles() {
    if (!canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    animationFrameId = requestAnimationFrame(animateGenshinParticles);
}

function stopGenshinParticles() {
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    }
    window.removeEventListener("resize", resizeCanvas);
}

// ==========================================================
// MOBILE HAMBURGER MENU & DRAWER
// ==========================================================

const mobileToggle = document.getElementById("mobile-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const navLinks     = document.querySelectorAll(".nav-link, .drawer-link");

function toggleMobileMenu() {
    mobileToggle.classList.toggle("active");
    mobileDrawer.classList.toggle("open");

    const bars = mobileToggle.querySelectorAll(".bar");
    if (mobileToggle.classList.contains("active")) {
        bars[0].style.transform = "rotate(45deg) translate(5px, 5px)";
        bars[1].style.opacity   = "0";
        bars[2].style.transform = "rotate(-45deg) translate(6px, -6px)";
    } else {
        bars[0].style.transform = "none";
        bars[1].style.opacity   = "1";
        bars[2].style.transform = "none";
    }
}

if (mobileToggle) {
    mobileToggle.addEventListener("click", toggleMobileMenu);
}

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        if (mobileDrawer.classList.contains("open")) {
            toggleMobileMenu();
        }
    });
});

// ==========================================================
// TESTIMONIALS SLIDER
// ==========================================================

var currentSlide = 0;
var slides  = document.querySelectorAll(".testimonial-card");
var dots    = document.querySelectorAll(".testi-dot");
var prevBtn = document.getElementById("prev-testi");
var nextBtn = document.getElementById("next-testi");

function showSlide(index) {
    if (slides.length === 0) return;

    if (index >= slides.length) currentSlide = 0;
    else if (index < 0)        currentSlide = slides.length - 1;
    else                       currentSlide = index;

    slides.forEach(function(s) { s.classList.remove("active-slide"); });
    dots.forEach(function(d)   { d.classList.remove("active"); });

    slides[currentSlide].classList.add("active-slide");
    dots[currentSlide].classList.add("active");
}

if (nextBtn) nextBtn.addEventListener("click", function() { showSlide(currentSlide + 1); });
if (prevBtn) prevBtn.addEventListener("click", function() { showSlide(currentSlide - 1); });

dots.forEach(function(dot) {
    dot.addEventListener("click", function(e) {
        showSlide(parseInt(e.target.getAttribute("data-index")));
    });
});

setInterval(function() { showSlide(currentSlide + 1); }, 6000);

// ==========================================================
// ORDER MODAL (STANDARD / GENERIC) — OPEN / CLOSE
// ==========================================================

var modal            = document.getElementById("order-modal");
var packageSelect    = document.getElementById("package-select");
var qtyInput         = document.getElementById("order-qty");
var qtyLabel         = document.getElementById("qty-label");
var totalPriceDisplay = document.getElementById("total-price-display");

function formatRupiah(value) {
    return "Rp " + value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function updatePackages() {
    var selectedGame = document.querySelector('input[name="game"]:checked').value;
    var packages = jokiPackages[selectedGame];
    packageSelect.innerHTML = "";
    packages.forEach(function(pkg) {
        var option = document.createElement("option");
        option.value       = pkg.key;
        option.textContent = pkg.name + " - " + formatRupiah(pkg.price) + " / " + pkg.unit;
        packageSelect.appendChild(option);
    });
    calculatePrice();
}

function adjustQty(amount) {
    var val = parseInt(qtyInput.value) || 1;
    val = Math.min(100, Math.max(1, val + amount));
    qtyInput.value = val;
    calculatePrice();
}

function calculatePrice() {
    var selectedGame   = document.querySelector('input[name="game"]:checked').value;
    var selectedPkgKey = packageSelect.value;
    var qty            = parseInt(qtyInput.value) || 1;
    var packages       = jokiPackages[selectedGame];
    var activePkg      = packages.find(function(p) { return p.key === selectedPkgKey; });

    if (activePkg) {
        qtyLabel.textContent         = "3. Jumlah / Durasi (" + activePkg.unit + ")";
        totalPriceDisplay.textContent = formatRupiah(activePkg.price * qty);
    }
}

function openOrderModal(defaultGame) {
    defaultGame = defaultGame || "genshin";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";

    var gameRadios = document.getElementsByName("game");
    for (var i = 0; i < gameRadios.length; i++) {
        if (gameRadios[i].value === defaultGame) {
            gameRadios[i].checked = true;
            break;
        }
    }
    updatePackages();
}

function closeOrderModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
}

function handleOrderSubmit(event) {
    event.preventDefault();

    var selectedGameRadio = document.querySelector('input[name="game"]:checked');
    var selectedGameName  = selectedGameRadio.value === "genshin" ? "Genshin Impact" : "Arknights";
    var selectedPkgKey    = packageSelect.value;
    var qty               = parseInt(qtyInput.value) || 1;
    var userName          = document.getElementById("user-name").value.trim();
    var userNotes         = document.getElementById("user-notes").value.trim();

    var packages  = jokiPackages[selectedGameRadio.value];
    var activePkg = packages.find(function(p) { return p.key === selectedPkgKey; });
    if (!activePkg) return;

    var totalFormatted = formatRupiah(activePkg.price * qty);

    var messageText =
        "Halo ZOFFYFEB! Saya ingin memesan Joki.\n\n" +
        "*DETAIL ORDER:*\n" +
        "- *Game:* "             + selectedGameName    + "\n" +
        "- *Paket:* "            + activePkg.name      + "\n" +
        "- *Jumlah/Durasi:* "    + qty + " " + activePkg.unit + "\n" +
        "- *Total Estimasi:* "   + totalFormatted       + "\n\n" +
        "*DATA PELANGGAN:*\n" +
        "- *Nama Panggilan:* "   + userName             + "\n" +
        "- *Catatan:* "          + (userNotes || "-");

    window.open("https://wa.me/" + ADMIN_WA + "?text=" + encodeURIComponent(messageText), "_blank");
    closeOrderModal();
}

// ==========================================================
// DEDICATED PRE-ORDER GENSHIN REGION MODAL INTERACTION
// ==========================================================
let activeGenshinRegionKey = "";

function openGenshinOrderModal(regionKey, defaultIndex) {
    defaultIndex = (typeof defaultIndex === 'number') ? defaultIndex : 0;
    const region = genshinRegionsData[regionKey];
    if (!region) return;

    activeGenshinRegionKey = regionKey;

    // Set modal headers and colors
    document.getElementById("genshin-modal-region-name").textContent = region.name;
    document.getElementById("genshin-modal-region-name").style.color = region.elementColor;
    
    // Set custom element glow shadow color
    const glowDiv = document.getElementById("genshin-modal-element-glow");
    if (glowDiv) {
        glowDiv.style.background = `radial-gradient(circle, ${region.elementGlow} 0%, transparent 70%)`;
    }

    // Populate packages specific to this region
    const packageSelectGenshin = document.getElementById("genshin-package-select");
    packageSelectGenshin.innerHTML = "";

    const packages = genshinMapPackages[regionKey] || [];
    packages.forEach(function(pkg, index) {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${pkg.name} - ${formatRupiah(pkg.price)}`;
        packageSelectGenshin.appendChild(option);
    });

    // Select the defaultIndex package
    if (packageSelectGenshin.options.length > defaultIndex) {
        packageSelectGenshin.selectedIndex = defaultIndex;
    }

    // Reset qty and fields
    document.getElementById("genshin-order-qty").value = 1;
    document.getElementById("genshin-user-name").value = "";
    document.getElementById("genshin-user-uid").value = "";
    document.getElementById("genshin-user-notes").value = "";
    document.getElementById("genshin-server-select").selectedIndex = 0;

    calculateGenshinPrice();

    // Show modal
    const genshinModal = document.getElementById("genshin-order-modal");
    genshinModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeGenshinOrderModal() {
    const genshinModal = document.getElementById("genshin-order-modal");
    if (genshinModal) {
        genshinModal.classList.remove("open");
    }
    document.body.style.overflow = "";
}

function adjustGenshinQty(amount) {
    const qtyInputGenshin = document.getElementById("genshin-order-qty");
    let val = parseInt(qtyInputGenshin.value) || 1;
    val = Math.min(100, Math.max(1, val + amount));
    qtyInputGenshin.value = val;
    calculateGenshinPrice();
}

function calculateGenshinPrice() {
    const packageSelectGenshin = document.getElementById("genshin-package-select");
    const qtyInputGenshin = document.getElementById("genshin-order-qty");
    const displayGenshin = document.getElementById("genshin-total-price-display");

    const selectedIndex = parseInt(packageSelectGenshin.value);
    const qty = parseInt(qtyInputGenshin.value) || 1;

    const packages = genshinMapPackages[activeGenshinRegionKey] || [];
    const activePkg = packages[selectedIndex];

    if (activePkg && displayGenshin) {
        displayGenshin.textContent = formatRupiah(activePkg.price * qty);
    }
}

function handleGenshinOrderSubmit(event) {
    event.preventDefault();

    const region = genshinRegionsData[activeGenshinRegionKey];
    const packageSelectGenshin = document.getElementById("genshin-package-select");
    const selectedIndex = parseInt(packageSelectGenshin.value);
    const qty = parseInt(document.getElementById("genshin-order-qty").value) || 1;

    const packages = genshinMapPackages[activeGenshinRegionKey] || [];
    const activePkg = packages[selectedIndex];

    if (!region || !activePkg) return;

    const userName = document.getElementById("genshin-user-name").value.trim();
    const userUid = document.getElementById("genshin-user-uid").value.trim();
    const serverName = document.getElementById("genshin-server-select").value;
    const userNotes = document.getElementById("genshin-user-notes").value.trim();

    const totalFormatted = formatRupiah(activePkg.price * qty);

    const messageText = 
        "Halo ZOFFYFEB! Saya ingin memesan Joki Genshin Impact Premium.\n\n" +
        "*DETAIL ORDER:*\n" +
        "- *Region:* "          + region.name + "\n" +
        "- *Paket:* "           + activePkg.name + "\n" +
        "- *Jumlah/Kuantitas:* " + qty + " Paket\n" +
        "- *Total Estimasi:* "  + totalFormatted + "\n\n" +
        "*DATA AKUN PELANGGAN:*\n" +
        "- *IGN/Nickname:* "    + userName + "\n" +
        "- *UID Genshin:* "     + userUid + "\n" +
        "- *Server:* "          + serverName + "\n" +
        "- *Catatan Tambahan:* " + (userNotes || "-") + "\n\n" +
        "Mohon diproses secepatnya, terima kasih!";

    window.open("https://wa.me/" + ADMIN_WA + "?text=" + encodeURIComponent(messageText), "_blank");
    closeGenshinOrderModal();
}

// ==========================================================
// DEDICATED GENSHIN PRICELIST POPUP (Gambar 2 style)
// ==========================================================
function openGenshinPricelistModal(regionKey) {
    const region = genshinRegionsData[regionKey];
    const packages = genshinMapPackages[regionKey];
    if (!region || !packages) return;

    // Set headers
    document.getElementById("genshin-price-title").textContent = region.name;
    document.getElementById("genshin-price-subtitle").textContent = region.subtitle;
    document.getElementById("genshin-price-subtitle").style.color = region.elementColor;

    // Group packages by category
    const categories = {};
    packages.forEach(function(pkg, index) {
        if (!categories[pkg.category]) {
            categories[pkg.category] = [];
        }
        categories[pkg.category].push({ pkg: pkg, index: index });
    });

    // Populate categories HTML
    const container = document.getElementById("genshin-pricelist-categories");
    container.innerHTML = "";

    Object.keys(categories).forEach(function(catName) {
        const catGroup = document.createElement("div");
        catGroup.className = "gr-pricelist-category";
        
        let rowsHtml = "";
        categories[catName].forEach(function(item) {
            // format price as e.g. "25K"
            const kPrice = item.pkg.price >= 1000 ? (item.pkg.price / 1000) + "K" : item.pkg.price;
            rowsHtml += `
                <div class="gr-pricelist-row" onclick="selectPackageAndOrder('${regionKey}', ${item.index})">
                    <span class="gr-item-name">${item.pkg.name}</span>
                    <span class="gr-item-price">${kPrice}</span>
                </div>
            `;
        });

        catGroup.innerHTML = `
            <h4 class="gr-category-title" style="color: ${region.elementColor}; text-shadow: 0 0 8px ${region.elementGlow};">${catName}</h4>
            <div class="gr-pricelist-box" style="border-color: ${region.elementColor}2a;">
                ${rowsHtml}
            </div>
        `;
        container.appendChild(catGroup);
    });

    // Show pricelist modal
    const pricelistModal = document.getElementById("genshin-pricelist-modal");
    pricelistModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeGenshinPricelistModal() {
    const pricelistModal = document.getElementById("genshin-pricelist-modal");
    if (pricelistModal) {
        pricelistModal.classList.remove("open");
    }
    document.body.style.overflow = "";
}

function selectPackageAndOrder(regionKey, packageIndex) {
    // Close pricelist modal first
    closeGenshinPricelistModal();
    // Open order modal with selected package index pre-selected
    setTimeout(function() {
        openGenshinOrderModal(regionKey, packageIndex);
    }, 250);
}

// ==========================================================
// MOBILE MENU TOGGLE
// ==========================================================

function toggleMobileMenu() {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("mobile-toggle");
    if (!drawer || !toggle) return;

    const isOpen = drawer.classList.contains("open");

    if (isOpen) {
        // Close drawer
        drawer.classList.remove("open");
        toggle.classList.remove("active");
        document.body.style.overflow = "";
    } else {
        // Open drawer
        drawer.classList.add("open");
        toggle.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeMobileMenu() {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("mobile-toggle");
    if (!drawer) return;
    drawer.classList.remove("open");
    if (toggle) toggle.classList.remove("active");
    document.body.style.overflow = "";
}

// ==========================================================
// INIT
// ==========================================================

document.addEventListener("DOMContentLoaded", function() {
    // Init standard order modal package selector
    if (packageSelect) updatePackages();

    // --- Mobile menu toggle button ---
    const mobileToggle = document.getElementById("mobile-toggle");
    if (mobileToggle) {
        mobileToggle.addEventListener("click", toggleMobileMenu);
    }

    // --- Hamburger bar animation when active ---
    const style = document.createElement("style");
    style.textContent = `
        .mobile-toggle.active .bar:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
        }
        .mobile-toggle.active .bar:nth-child(2) {
            opacity: 0;
            transform: scaleX(0);
        }
        .mobile-toggle.active .bar:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
        }
        .mobile-toggle .bar {
            transition: transform 0.3s ease, opacity 0.3s ease;
        }
    `;
    document.head.appendChild(style);

    // --- Close drawer when a drawer link is tapped ---
    const drawerLinks = document.querySelectorAll(".drawer-link");
    drawerLinks.forEach(function(link) {
        link.addEventListener("click", closeMobileMenu);
    });

    // --- Close drawer when tapping backdrop (outside drawer-content) ---
    const mobileDrawer = document.getElementById("mobile-drawer");
    if (mobileDrawer) {
        mobileDrawer.addEventListener("click", function(e) {
            if (e.target === mobileDrawer) {
                closeMobileMenu();
            }
        });
    }

    // --- Scroll-aware header shadow ---
    const header = document.querySelector(".header");
    if (header) {
        window.addEventListener("scroll", function() {
            if (window.scrollY > 20) {
                header.style.background = "rgba(11, 8, 8, 0.97)";
                header.style.boxShadow = "0 4px 32px rgba(0,0,0,0.6)";
            } else {
                header.style.background = "rgba(11, 8, 8, 0.8)";
                header.style.boxShadow = "none";
            }
        }, { passive: true });
    }
});
