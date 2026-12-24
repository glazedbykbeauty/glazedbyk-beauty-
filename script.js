const defaultBanners = [
    { url: "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800", crop: { scale: 1, x: 0, y: 0 } },
    { url: "https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=800", crop: { scale: 1, x: 0, y: 0 } },
    { url: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800", crop: { scale: 1, x: 0, y: 0 } }
];

const defaultCategories = [
    { name: "সব", img: "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200", crop: { scale: 1, x: 0, y: 0 } },
    { name: "ফ্ল্যাশ সেল", img: "https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=200", crop: { scale: 1, x: 0, y: 0 } },
    { name: "কম্বো অফার", img: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=200", crop: { scale: 1, x: 0, y: 0 } },
    { name: "উইন্টার অফার", img: "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200", crop: { scale: 1, x: 0, y: 0 } },
    { name: "সাবান", img: "https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=200", crop: { scale: 1, x: 0, y: 0 } },
    { name: "ফেসওয়াশ", img: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=200", crop: { scale: 1, x: 0, y: 0 } }
];

const defaultBrands = [
    { name: "সব ব্র্যান্ড", img: "", status: "Available", crop: { scale: 1, x: 0, y: 0 } },
    { name: "Simple", img: "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=500", status: "Available", crop: { scale: 1, x: 0, y: 0 } },
    { name: "Haruharu", img: "https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=500", status: "Available", crop: { scale: 1, x: 0, y: 0 } },
    { name: "Medicube", img: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=500", status: "Coming Soon", crop: { scale: 1, x: 0, y: 0 } },
    { name: "Cosrx", img: "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=500", status: "Coming Soon", crop: { scale: 1, x: 0, y: 0 } },
    { name: "Sijan", img: "", status: "Coming Soon", crop: { scale: 1, x: 0, y: 0 } }
];

const defaultProducts = [
    {
        id: 1,
        name: "Simple facewash",
        brand: "Simple",
        category: "ফেসওয়াশ",
        titleStyle: "normal",
        price: 500,
        discountPercent: 0,
        flatDiscountTk: 0,
        cost: 350,
        stock: "Available",
        isNew: true,
        img: "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=400",
        img2: "",
        img3: "",
        description: "✨ Simple Face Wash - প্রতিদিনের ত্বকের যত্নে সহজ সমাধান! ✨"
    }
];

const bnToEnCategoryMap = {
    "সব": "All",
    "সাবান": "Soap",
    "ফেসওয়াশ": "Facewash",
    "ফেসওয়াশ": "Facewash",
    "সিরাম": "Serum",
    "ময়েশ্চারাইজার": "Moisturizer",
    "ময়েশ্চারাইজার": "Moisturizer",
    "ক্লিনজার": "Cleanser",
    "টোনার": "Toner",
    "সানস্ক্রিন": "Sunscreen",
    "ফ্ল্যাশ সেল": "Flash Sale",
    "কম্বো অফার": "Combo Offer",
    "উইন্টার অফার": "Winter Offer",
    "লিপ কেয়ার": "Lip Care",
    "লিপ কেয়ার": "Lip Care",
    "বডি লোশন": "Body Lotion"
};

const PRODUCT_TITLE_STYLES = {
    normal: {
        label: "Normal",
        css: "font-family:inherit; font-style:normal; font-weight:700; color:inherit; background:none; padding:0; border-radius:0; letter-spacing:0;"
    },
    bold_pink: {
        label: "Bold Pink",
        css: "font-family:inherit; font-style:normal; font-weight:900; color:#be185d; background:#fdf2f8; padding:2px 6px; border-radius:5px; letter-spacing:0.2px;"
    },
    serif_elegant: {
        label: "Elegant Serif",
        css: "font-family:Georgia, 'Times New Roman', serif; font-style:italic; font-weight:700; color:#1e293b; background:#fff7ed; padding:2px 6px; border-radius:5px; letter-spacing:0.2px;"
    },
    modern_badge: {
        label: "Modern Pill",
        css: "font-family:inherit; font-style:normal; font-weight:800; color:#0f172a; background:#fef08a; padding:2px 7px; border-radius:6px; letter-spacing:0.1px;"
    },
    royal_violet: {
        label: "Royal Violet",
        css: "font-family:inherit; font-style:normal; font-weight:800; color:#5b21b6; background:#f5f3ff; padding:2px 6px; border-radius:5px; letter-spacing:0.2px;"
    }
};

const START_ORDER_SERIAL = 17950901;
const MAX_SAFE_SERIAL = 1795099999;
const ACTIVE_WINDOW_MS = 25000;
const FALLBACK_IMG_URL = "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=400";
const DEFAULT_ADMIN_PASS = "shihab34";
const FIREBASE_SYNC_KEYS = [
    "sw_products",
    "sw_categories",
    "sw_brands",
    "sw_banners",
    "sw_config",
    "sw_social",
    "sw_brand_hero_cfg",
    "sw_orders",
    "sw_users",
    "sw_order_serial"
];

let allProducts = [];
let categories = [];
let brands = [];
let cart = [];
let wishlist = [];
let currentCategory = "সব";
let currentBrand = "সব ব্র্যান্ড";
let currentDetailProduct = null;
let currentDetailQty = 1;
let currentUser = null;
let successCallback = null;
let currentBannerIndex = 0;
let bannerInterval = null;
let isAddressEditMode = false;
let currentAdminOrderFilter = "Pending";
let revealedUserPasswords = {};
let editingOrderStatusMap = {};
let pendingRejectOrderId = null;
let originalDistrictOptions = [];
let secretClicks = 0;
let searchListenersBound = false;

let currentSessionId = null;
let sessionEnteredAt = null;
let sessionDisconnectBound = false;

let firebaseDb = null;
let firebaseInitialized = false;
let firebaseListenersAttached = false;
let firebaseInitRetries = 0;
let isApplyingRemoteSync = false;
let lastFirebaseSyncAt = null;
let firebaseConnectionState = "disconnected";

function refreshAllStoreViewsAfterSync() {
    renderCategoriesUI();
    renderBrandsUI();
    filterProducts();
    renderWishlistGrid();
    refreshAccountCounters();

    const adminDash = document.getElementById("inline-admin-dashboard");
    if (adminDash && adminDash.style.display !== "none") {
        renderAdminDashboardData();
    }
}

function renderStarsHtml() {
    return "";
}

function removeProductRatingUI() {
    const ratingBox = document.getElementById("ap-rating-box");
    if (ratingBox) ratingBox.remove();
    const detRating = document.getElementById("det-rating-display");
    if (detRating) detRating.remove();
    document.querySelectorAll(".rating-stars, .rating-stars-modern, [class*='star-rating'], [class*='product-rating'], [id*='rating']").forEach(el => {
        if (el.id === "tab-activity" || el.id === "admin-activity-list-box" || (el.closest && el.closest("#tab-activity"))) return;
        el.remove();
    });
}

function ensureAdminActivitySectionExists() {
    const ccGrid = document.querySelector("#admin-control-center-menu .admin-cc-grid, #admin-control-center-menu .cc-grid, #admin-control-center-menu");
    if (ccGrid && !document.getElementById("admin-cc-btn-activity")) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "admin-cc-btn-activity";
        btn.className = "dash-tab-btn admin-cc-card";
        btn.style.cssText = "display:flex; align-items:center; gap:10px; padding:12px; border-radius:12px; border:1px solid #e2e8f0; background:#ffffff; color:#0f172a; font-weight:700; cursor:pointer; text-align:left;";
        btn.innerHTML = `<i class="fa-solid fa-wave-square" style="color:#e11d48; font-size:1.05rem;"></i><div><div style="font-size:0.86rem;">Activity</div><div style="font-size:0.7rem; color:#64748b; font-weight:500;">Live visits, exit & duration</div></div>`;
        btn.onclick = () => openAdminControlSection("tab-activity");

        const usersBtn = document.getElementById("admin-cc-btn-users") || Array.from(ccGrid.querySelectorAll("button")).find(b => /users/i.test(b.innerText || ""));
        if (usersBtn && usersBtn.parentElement === ccGrid && usersBtn.nextSibling) {
            ccGrid.insertBefore(btn, usersBtn.nextSibling);
        } else if (usersBtn && usersBtn.parentElement === ccGrid) {
            ccGrid.appendChild(btn);
        }
    }

    const detailWrap = document.getElementById("admin-section-detail-wrap");
    if (detailWrap && !document.getElementById("tab-activity")) {
        const pane = document.createElement("div");
        pane.id = "tab-activity";
        pane.className = "dash-tab-content";
        pane.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
                <div style="font-size:0.88rem; font-weight:800; color:#0f172a;"><i class="fa-solid fa-wave-square" style="color:#e11d48;"></i> Live User Activity (Firebase)</div>
                <button type="button" onclick="renderAdminActivitySection()" style="background:#0f172a; color:#fff; border:none; border-radius:7px; padding:5px 10px; font-size:0.75rem; font-weight:700; cursor:pointer;"><i class="fa-solid fa-rotate"></i> Refresh</button>
            </div>
            <div id="admin-activity-list-box"></div>
        `;
        detailWrap.appendChild(pane);
    }
    adminSectionTitles["tab-activity"] = "Activity";
}

function formatDurationHuman(seconds) {
    const sec = Math.max(0, Math.round(Number(seconds) || 0));
    if (sec < 60) return `${sec}s`;
    const mins = Math.floor(sec / 60);
    const remSec = sec % 60;
    if (mins < 60) return `${mins}m ${remSec}s`;
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    return `${hrs}h ${remMins}m`;
}

function detectUserDeviceName() {
    const ua = String((navigator && navigator.userAgent) || "");
    let platformName = "Unknown Device";

    if (/android/i.test(ua)) {
        const modelMatch = ua.match(/Android\s+[\d.]+;\s*([^;)]+)\s*(?:Build|\))/i);
        const rawModel = modelMatch && modelMatch[1] ? modelMatch[1].trim() : "";
        const cleanModel = rawModel && !/^linux$|^k$|^wv$/i.test(rawModel) ? rawModel : "";
        platformName = cleanModel ? `${cleanModel} (Android)` : "Android Device";
    } else if (/iphone/i.test(ua)) {
        platformName = "iPhone";
    } else if (/ipad/i.test(ua)) {
        platformName = "iPad";
    } else if (/windows/i.test(ua)) {
        platformName = "Windows PC";
    } else if (/macintosh|mac os x/i.test(ua)) {
        platformName = "Mac";
    } else if (/linux/i.test(ua)) {
        platformName = "Linux Device";
    }

    let browserName = "Browser";
    if (/edg\//i.test(ua)) browserName = "Edge";
    else if (/opr\//i.test(ua) || /opera/i.test(ua)) browserName = "Opera";
    else if (/chrome\//i.test(ua) && !/edg\//i.test(ua)) browserName = "Chrome";
    else if (/firefox\//i.test(ua)) browserName = "Firefox";
    else if (/safari\//i.test(ua) && !/chrome\//i.test(ua)) browserName = "Safari";

    return `${platformName} · ${browserName}`;
}

function getVisitorDisplayLabel(act, deviceName) {
    const cleanDevice = String(deviceName || (act && act.deviceName) || "").trim() || "Unknown Device";
    if (act && act.phone) {
        const namePart = String(act.userName || "").trim();
        if (namePart && !/^guest\b/i.test(namePart)) {
            return `${namePart} (${cleanDevice})`;
        }
        return `${cleanDevice} · ${act.phone}`;
    }
    return cleanDevice;
}

function getOrCreateCurrentSession() {
    if (!currentSessionId) {
        currentSessionId = "sess_" + getUniqueClientKey() + "_" + Date.now().toString(36);
    }
    if (!sessionEnteredAt) {
        sessionEnteredAt = Date.now();
    }
    return { sessionId: currentSessionId, enteredAt: sessionEnteredAt };
}

function bindFirebaseSessionDisconnect(sessionId, enteredAt) {
    if (!firebaseInitialized || !firebaseDb || !sessionId || sessionDisconnectBound) return;
    try {
        sessionDisconnectBound = true;
        const ref = firebaseDb.ref(`store_sync/user_activity/${sessionId}`);
        ref.onDisconnect().update({
            isOnline: false,
            exitedAt: window.firebase.database.ServerValue.TIMESTAMP,
            lastActiveAt: window.firebase.database.ServerValue.TIMESTAMP,
            durationSec: Math.max(0, Math.round((Date.now() - enteredAt) / 1000))
        }).catch(() => {});
    } catch (err) {}
}

function trackUserActivity(isLeaving = false) {
    const { sessionId, enteredAt } = getOrCreateCurrentSession();
    const now = Date.now();
    const durationSec = Math.max(0, Math.round((now - enteredAt) / 1000));
    const isOnline = !isLeaving && !document.hidden;

    const clientKey = getUniqueClientKey();
    const phone = currentUser && currentUser.phone ? normalizeBdPhone(currentUser.phone) : "";
    const deviceName = detectUserDeviceName();
    const userName = (currentUser && currentUser.name)
        ? `${currentUser.name} (${deviceName})`
        : deviceName;

    const activityMap = safeJsonParse("sw_user_activity", {});
    const prevEntry = activityMap[sessionId] || {};

    const entry = {
        sessionId,
        clientKey,
        phone: phone || prevEntry.phone || "",
        userName: userName || prevEntry.userName || deviceName,
        deviceName: deviceName || prevEntry.deviceName || "Unknown Device",
        isOnline,
        enteredAt: prevEntry.enteredAt || enteredAt,
        lastActiveAt: now,
        exitedAt: isOnline ? null : now,
        durationSec,
        pagePath: (window.location && window.location.pathname) || "/"
    };

    activityMap[sessionId] = entry;
    localStorage.setItem("sw_user_activity", JSON.stringify(activityMap));

    if (firebaseInitialized && firebaseDb && !isApplyingRemoteSync) {
        try {
            bindFirebaseSessionDisconnect(sessionId, entry.enteredAt);
            firebaseDb.ref(`store_sync/user_activity/${sessionId}`).set(sanitizeForFirebase(entry)).catch(() => {});
        } catch (err) {}
    }

    renderAdminActivitySection();
}

function clearActivityHistoryLogs() {
    const activityMap = safeJsonParse("sw_user_activity", {});
    const { sessionId, enteredAt } = getOrCreateCurrentSession();
    const now = Date.now();
    const keptMap = {};

    if (!document.hidden && activityMap[sessionId]) {
        keptMap[sessionId] = {
            ...activityMap[sessionId],
            isOnline: true,
            lastActiveAt: now,
            exitedAt: null,
            durationSec: Math.max(0, Math.round((now - enteredAt) / 1000))
        };
    }

    localStorage.setItem("sw_user_activity", JSON.stringify(keptMap));

    if (firebaseInitialized && firebaseDb && !isApplyingRemoteSync) {
        try {
            firebaseDb.ref("store_sync/user_activity").set(sanitizeForFirebase(keptMap)).catch(() => {});
        } catch (err) {}
    }

    renderAdminActivitySection();
}

function updateActivityCounterElements(onlineCount, totalCount) {
    const liveBadge = document.querySelector("#tab-activity .badge, #tab-activity [class*='online-badge'], #admin-activity-online-badge");
    if (liveBadge && /online/i.test(liveBadge.innerText || "")) {
        liveBadge.innerText = `${onlineCount} Online`;
    }

    const actRoot = document.getElementById("tab-activity") || document.getElementById("inline-admin-dashboard");
    if (!actRoot) return;

    const statCards = actRoot.querySelectorAll("div, span, p, h2, h3, h4, strong");
    statCards.forEach(el => {
        if (el.children.length > 0) return;
        const parentText = (el.parentElement && el.parentElement.innerText) || "";
        const grandParentText = (el.parentElement && el.parentElement.parentElement && el.parentElement.parentElement.innerText) || "";
        const combined = `${parentText} ${grandParentText}`.toLowerCase();

        if (/currently on site/i.test(combined) && /^\d{1,4}$/.test((el.innerText || "").trim())) {
            el.innerText = formatTwoDigitCount(onlineCount);
        } else if (/tracked visitors/i.test(combined) && /^\d{1,4}$/.test((el.innerText || "").trim())) {
            el.innerText = formatTwoDigitCount(totalCount);
        } else if (/^\d+\s*online$/i.test((el.innerText || "").trim())) {
            el.innerText = `${onlineCount} Online`;
        }
    });

    const clearBtns = actRoot.querySelectorAll("button");
    clearBtns.forEach(btn => {
        if (/clear history/i.test(btn.innerText || "") && !btn.dataset.boundClearActivity) {
            btn.dataset.boundClearActivity = "1";
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                clearActivityHistoryLogs();
            });
        }
    });
}

function renderAdminActivitySection() {
    removeProductRatingUI();
    const box = document.getElementById("admin-activity-list-box");
    const activityMap = safeJsonParse("sw_user_activity", {});
    const now = Date.now();

    const list = Object.values(activityMap || {})
        .filter(item => item && typeof item === "object")
        .sort((a, b) => Number(b.lastActiveAt || b.enteredAt || 0) - Number(a.lastActiveAt || a.enteredAt || 0));

    let onlineCount = 0;
    list.forEach(act => {
        const lastTs = Number(act.lastActiveAt || act.enteredAt || 0);
        const isLive = Boolean(act.isOnline) && (now - lastTs) <= ACTIVE_WINDOW_MS;
        if (isLive) onlineCount++;
    });

    updateActivityCounterElements(onlineCount, list.length);

    if (!box) return;

    if (!list.length) {
        box.innerHTML = `<div style="padding:14px; text-align:center; color:#64748b; font-size:0.82rem; background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">এখনো কোনো Activity লগ পাওয়া যায়নি।</div>`;
        return;
    }

    box.innerHTML = "";

    list.slice(0, 40).forEach(act => {
        const enteredTs = Number(act.enteredAt || now);
        const lastTs = Number(act.lastActiveAt || enteredTs);
        const isLive = Boolean(act.isOnline) && (now - lastTs) <= ACTIVE_WINDOW_MS;
        const exitTs = isLive ? null : Number(act.exitedAt || lastTs);
        const liveDurationSec = isLive
            ? Math.max(0, Math.round((now - enteredTs) / 1000))
            : Math.max(0, Number(act.durationSec || Math.round((lastTs - enteredTs) / 1000)));
        const deviceStr = act.deviceName || "Unknown Device";
        const visitorTitle = getVisitorDisplayLabel(act, deviceStr);

        const statusBadge = isLive
            ? `<span style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:700;">● Online / Active</span>`
            : `<span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:700;">○ Left / Offline</span>`;

        box.innerHTML += `
            <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:11px; margin-bottom:9px; box-sizing:border-box;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:5px;">
                    <div style="font-size:0.86rem; font-weight:800; color:#0f172a;">${escapeHtmlAttr(visitorTitle)}</div>
                    ${statusBadge}
                </div>
                <div style="font-size:0.74rem; color:#475569; line-height:1.55;">
                    <div><b>ডিভাইস (Device):</b> <span style="font-weight:700; color:#0f172a;">${escapeHtmlAttr(deviceStr)}</span></div>
                    <div><b>ঢুকেছে (Entered):</b> ${escapeHtmlAttr(formatReadableOrderDate(enteredTs))}</div>
                    <div><b>${isLive ? "সর্বশেষ সক্রিয় (Last Seen):" : "বের হয়েছে / অফলাইন:"}</b> ${escapeHtmlAttr(formatReadableOrderDate(isLive ? lastTs : exitTs))}</div>
                    <div><b>সাইটে ছিল (Duration):</b> <span style="font-weight:800; color:#be185d;">${escapeHtmlAttr(formatDurationHuman(liveDurationSec))}</span></div>
                </div>
            </div>
        `;
    });
}

function sanitizeForFirebase(val) {
    if (val === undefined || typeof val === "function") return null;
    if (val === null || typeof val !== "object") return val;
    if (Array.isArray(val)) {
        return val.map(item => sanitizeForFirebase(item));
    }
    const cleanObj = {};
    Object.keys(val).forEach(k => {
        const v = sanitizeForFirebase(val[k]);
        if (v !== undefined) {
            cleanObj[k] = v;
        }
    });
    return cleanObj;
}

function resolveFirebaseConfig() {
    const rawCfg = window.FIREBASE_CONFIG || window.firebaseConfig || window.__FIREBASE_CONFIG__ || null;
    if (!rawCfg || typeof rawCfg !== "object") return null;
    const cfg = { ...rawCfg };
    if (!cfg.databaseURL && window.FIREBASE_DB_URL) {
        cfg.databaseURL = window.FIREBASE_DB_URL;
    }
    return cfg;
}

function initFirebaseRealtimeSync() {
    try {
        if (firebaseInitialized && firebaseDb) {
            if (!firebaseListenersAttached) attachFirebaseListeners();
            return true;
        }

        if (typeof window.firebase === "undefined" || !window.firebase.database) {
            firebaseConnectionState = "waiting_sdk";
            if (firebaseInitRetries < 30) {
                firebaseInitRetries++;
                setTimeout(initFirebaseRealtimeSync, 250);
            }
            return false;
        }

        const cfg = resolveFirebaseConfig();
        if (!window.firebase.apps || !window.firebase.apps.length) {
            if (!cfg || !cfg.databaseURL) {
                firebaseConnectionState = "missing_config";
                if (firebaseInitRetries < 30) {
                    firebaseInitRetries++;
                    setTimeout(initFirebaseRealtimeSync, 250);
                }
                return false;
            }
            window.firebase.initializeApp(cfg);
        }

        firebaseDb = window.firebase.database();
        firebaseInitialized = true;
        firebaseConnectionState = "connected";
        attachFirebaseListeners();
        seedInitialFirebaseIfEmpty();
        trackUserActivity(false);
        return true;
    } catch (err) {
        firebaseConnectionState = "error";
        if (firebaseInitRetries < 30) {
            firebaseInitRetries++;
            setTimeout(initFirebaseRealtimeSync, 250);
        }
        return false;
    }
}

function pushStoreKeyToFirebase(key, value) {
    if (!firebaseInitialized || !firebaseDb || isApplyingRemoteSync) return;
    try {
        const cleanPayload = sanitizeForFirebase(value);
        firebaseDb.ref(`store_sync/${key}`).set(cleanPayload).then(() => {
            lastFirebaseSyncAt = Date.now();
        }).catch(() => {});
    } catch (err) {}
}

function syncAllLocalStoreToFirebase() {
    if (!firebaseInitialized || !firebaseDb) return;
    FIREBASE_SYNC_KEYS.forEach(key => {
        const raw = localStorage.getItem(key);
        if (raw !== null) {
            const parsed = key === "sw_order_serial" ? Number(raw) : safeJsonParse(key, null);
            if (parsed !== null && parsed !== undefined) {
                pushStoreKeyToFirebase(key, parsed);
            }
        }
    });
}

function seedInitialFirebaseIfEmpty() {
    if (!firebaseInitialized || !firebaseDb) return;
    const keysToSeed = ["sw_products", "sw_categories", "sw_brands", "sw_banners", "sw_config"];
    keysToSeed.forEach(key => {
        firebaseDb.ref(`store_sync/${key}`).get().then((snap) => {
            const existing = snap.val();
            const isEmpty = existing === null || existing === undefined || (Array.isArray(existing) && existing.length === 0);
            if (isEmpty) {
                const localVal = safeJsonParse(key, null);
                if (localVal !== null && localVal !== undefined) {
                    pushStoreKeyToFirebase(key, localVal);
                }
            }
        }).catch(() => {});
    });
}

function getFirebaseSyncStatus() {
    return {
        initialized: firebaseInitialized,
        listenersAttached: firebaseListenersAttached,
        state: firebaseConnectionState,
        lastSyncAt: lastFirebaseSyncAt
    };
}

function normalizeProductsList(rawProds) {
    if (!Array.isArray(rawProds)) return [];
    return rawProds.filter(Boolean).map(p => {
        const { rating, reviewCount, ...cleanProd } = p;
        return {
            ...cleanProd,
            titleStyle: normalizeTitleStyleKey(cleanProd && cleanProd.titleStyle),
            price: Math.max(0, Math.round(Number(cleanProd && cleanProd.price ? cleanProd.price : 0))),
            discountPercent: getDiscountPercent(cleanProd),
            flatDiscountTk: getFlatDiscountTk(cleanProd)
        };
    });
}

function normalizeOrdersList(rawOrders) {
    if (!Array.isArray(rawOrders)) return [];
    return rawOrders.filter(Boolean);
}

function normalizeUsersList(rawUsers) {
    if (!Array.isArray(rawUsers)) return [];
    return rawUsers.filter(Boolean);
}

function mergeOrdersById(remoteOrders, localOrders) {
    const map = new Map();
    const normRemote = normalizeOrdersList(remoteOrders);
    const normLocal = normalizeOrdersList(localOrders);

    normRemote.forEach(o => {
        if (o && o.id !== undefined) map.set(String(o.id), o);
    });
    normLocal.forEach(o => {
        if (o && o.id !== undefined && !map.has(String(o.id))) {
            map.set(String(o.id), o);
        }
    });

    return Array.from(map.values()).sort((a, b) => Number(b.id || 0) - Number(a.id || 0));
}

function mergeUsersByPhone(remoteUsers, localUsers) {
    const map = new Map();
    const normRemote = normalizeUsersList(remoteUsers);
    const normLocal = normalizeUsersList(localUsers);

    normLocal.forEach(u => {
        const key = normalizeBdPhone(u.phone) || String(u.id || "");
        if (key) map.set(key, u);
    });
    normRemote.forEach(u => {
        const key = normalizeBdPhone(u.phone) || String(u.id || "");
        if (key) {
            const prev = map.get(key) || {};
            map.set(key, { ...prev, ...u });
        }
    });

    return Array.from(map.values());
}

function attachFirebaseListeners() {
    if (!firebaseDb || firebaseListenersAttached) return;
    firebaseListenersAttached = true;

    firebaseDb.ref(".info/connected").on("value", (snap) => {
        firebaseConnectionState = snap.val() === true ? "connected" : "disconnected";
        if (firebaseConnectionState === "connected") {
            trackUserActivity(false);
        }
    });

    firebaseDb.ref("store_sync/sw_products").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        isApplyingRemoteSync = true;
        try {
            allProducts = normalizeProductsList(val);
            localStorage.setItem("sw_products", JSON.stringify(allProducts));
            brands = normalizeBrandsArray(safeJsonParse("sw_brands", defaultBrands), allProducts);
            localStorage.setItem("sw_brands", JSON.stringify(brands));
            refreshAllStoreViewsAfterSync();
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_products" } }));
    });

    firebaseDb.ref("store_sync/sw_categories").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        isApplyingRemoteSync = true;
        try {
            categories = normalizeCategoriesArray(val);
            localStorage.setItem("sw_categories", JSON.stringify(categories));
            refreshAllStoreViewsAfterSync();
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_categories" } }));
    });

    firebaseDb.ref("store_sync/sw_brands").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        isApplyingRemoteSync = true;
        try {
            brands = normalizeBrandsArray(val, allProducts);
            localStorage.setItem("sw_brands", JSON.stringify(brands));
            refreshAllStoreViewsAfterSync();
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_brands" } }));
    });

    firebaseDb.ref("store_sync/sw_banners").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val) || !val.length) return;
        isApplyingRemoteSync = true;
        try {
            const norm = normalizeBannersArray(val);
            localStorage.setItem("sw_banners", JSON.stringify(norm));
            renderBanners();
            const adminDash = document.getElementById("inline-admin-dashboard");
            if (adminDash && adminDash.style.display !== "none") {
                renderAdminDashboardData();
            }
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_banners" } }));
    });

    firebaseDb.ref("store_sync/sw_config").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        isApplyingRemoteSync = true;
        try {
            const merged = { ...safeJsonParse("sw_config", {}), ...val };
            if (!merged.password) merged.password = DEFAULT_ADMIN_PASS;
            localStorage.setItem("sw_config", JSON.stringify(merged));
            loadAdminSettingsToUI();
            updateCheckoutTotalSummary();
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_config" } }));
    });

    firebaseDb.ref("store_sync/sw_social").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        isApplyingRemoteSync = true;
        try {
            localStorage.setItem("sw_social", JSON.stringify(val));
            const adminDash = document.getElementById("inline-admin-dashboard");
            if (adminDash && adminDash.style.display !== "none") {
                renderAdminDashboardData();
            }
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_social" } }));
    });

    firebaseDb.ref("store_sync/sw_brand_hero_cfg").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        isApplyingRemoteSync = true;
        try {
            localStorage.setItem("sw_brand_hero_cfg", JSON.stringify(val));
            renderBrandsUI();
            loadBrandHeroInputsInAdmin();
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_brand_hero_cfg" } }));
    });

    firebaseDb.ref("store_sync/sw_order_serial").on("value", (snap) => {
        const val = Number(snap.val());
        if (!Number.isInteger(val) || val < START_ORDER_SERIAL - 1 || val > MAX_SAFE_SERIAL) return;
        isApplyingRemoteSync = true;
        try {
            const curLocal = Number(localStorage.getItem("sw_order_serial") || (START_ORDER_SERIAL - 1));
            if (val > curLocal) {
                localStorage.setItem("sw_order_serial", String(val));
            }
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
    });

    firebaseDb.ref("store_sync/sw_orders").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        isApplyingRemoteSync = true;
        try {
            const localOrders = safeJsonParse("sw_orders", []);
            const mergedOrders = mergeOrdersById(val, localOrders);
            localStorage.setItem("sw_orders", JSON.stringify(mergedOrders));

            let maxSerial = Number(localStorage.getItem("sw_order_serial") || (START_ORDER_SERIAL - 1));
            mergedOrders.forEach(o => {
                const numId = Number(o && o.id);
                if (Number.isInteger(numId) && numId >= START_ORDER_SERIAL && numId <= MAX_SAFE_SERIAL && numId > maxSerial) {
                    maxSerial = numId;
                }
            });
            localStorage.setItem("sw_order_serial", String(maxSerial));

            refreshAccountCounters();
            renderUserOrdersHistory();
            renderUserPaymentHistory();
            const adminDash = document.getElementById("inline-admin-dashboard");
            if (adminDash && adminDash.style.display !== "none") {
                renderAdminDashboardData();
            }
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_orders" } }));
    });

    firebaseDb.ref("store_sync/sw_users").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        isApplyingRemoteSync = true;
        try {
            const localUsers = safeJsonParse("sw_users", []);
            const normUsers = mergeUsersByPhone(val, localUsers);
            localStorage.setItem("sw_users", JSON.stringify(normUsers));

            if (currentUser && currentUser.phone) {
                const matched = normUsers.find(u => normalizeBdPhone(u.phone) === normalizeBdPhone(currentUser.phone));
                if (matched) {
                    currentUser = { ...currentUser, ...matched };
                    localStorage.setItem("sw_logged_user", JSON.stringify(currentUser));
                }
            }
            enforceBannedUserGuard();
            renderAdminUsersSection();
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_users" } }));
    });

    firebaseDb.ref("store_sync/user_presence").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        isApplyingRemoteSync = true;
        try {
            const mergedPresence = { ...safeJsonParse("sw_user_presence", {}), ...val };
            localStorage.setItem("sw_user_presence", JSON.stringify(mergedPresence));
            renderAdminUsersSection();
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
    });

    firebaseDb.ref("store_sync/user_activity").on("value", (snap) => {
        const val = snap.val();
        isApplyingRemoteSync = true;
        try {
            const nextActivity = (val && typeof val === "object") ? val : {};
            localStorage.setItem("sw_user_activity", JSON.stringify(nextActivity));
            renderAdminActivitySection();
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
    });

    firebaseDb.ref("store_sync/saved_addresses").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        isApplyingRemoteSync = true;
        try {
            Object.keys(val).forEach(addrKey => {
                if (addrKey && val[addrKey] && typeof val[addrKey] === "object") {
                    localStorage.setItem(`sw_saved_address_${addrKey}`, JSON.stringify(val[addrKey]));
                }
            });
            applySavedAddressToCheckout();
            lastFirebaseSyncAt = Date.now();
        } finally {
            isApplyingRemoteSync = false;
        }
    });
}

function safeJsonParse(key, fallback = null) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
        return fallback;
    }
}

function safeLocalStorageSet(key, value) {
    try {
        localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
        if (FIREBASE_SYNC_KEYS.includes(key) && !isApplyingRemoteSync) {
            const payload = key === "sw_order_serial"
                ? Number(value)
                : (typeof value === "string" ? safeJsonParse(key, value) : value);
            pushStoreKeyToFirebase(key, payload);
        }
        return true;
    } catch (err) {
        return false;
    }
}

function escapeHtmlAttr(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function escapeJsSingleQuote(str) {
    return String(str || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function normalizeTitleStyleKey(rawStyle) {
    const k = String(rawStyle || "normal").trim().toLowerCase();
    return PRODUCT_TITLE_STYLES[k] ? k : "normal";
}

function getTitleStyleCss(rawStyle) {
    const key = normalizeTitleStyleKey(rawStyle);
    return PRODUCT_TITLE_STYLES[key].css;
}

function formatStyledProductTitleHtml(prod) {
    const nameStr = escapeHtmlAttr(prod && prod.name ? prod.name : "");
    const key = normalizeTitleStyleKey(prod && prod.titleStyle);
    if (key === "normal") return nameStr;
    return `<span style="${escapeHtmlAttr(getTitleStyleCss(key))}">${nameStr}</span>`;
}

function ensureProductTitleStylePickerExists() {
    if (document.getElementById("ap-title-style")) return;

    const nameInput = document.getElementById("ap-name");
    const prodTab = document.getElementById("tab-products");
    const anchorEl = (nameInput && nameInput.closest(".form-group, .input-group, div")) || prodTab;
    if (!anchorEl) return;

    const pickerWrap = document.createElement("div");
    pickerWrap.id = "ap-title-style-box";
    pickerWrap.style.cssText = "margin-top:10px; margin-bottom:10px; padding:10px; background:#fdf2f8; border:1px solid #fbcfe8; border-radius:10px;";

    const optionsHtml = Object.entries(PRODUCT_TITLE_STYLES)
        .map(([val, cfg]) => `<option value="${escapeHtmlAttr(val)}">${escapeHtmlAttr(cfg.label)}</option>`)
        .join("");

    pickerWrap.innerHTML = `
        <label for="ap-title-style" style="display:block; font-size:0.78rem; font-weight:800; color:#9d174d; margin-bottom:5px;">
            <i class="fa-solid fa-font"></i> Product Name Font / Style (Homepage Preview)
        </label>
        <select id="ap-title-style" style="width:100%; padding:8px 10px; border:1px solid #f472b6; border-radius:8px; font-size:0.82rem; font-weight:700; background:#fff; color:#0f172a;">
            ${optionsHtml}
        </select>
    `;

    if (nameInput && nameInput.parentElement) {
        nameInput.parentElement.insertBefore(pickerWrap, nameInput.nextSibling);
    } else if (prodTab) {
        prodTab.prepend(pickerWrap);
    }
}

function ensureExtraAdminHelpersExist() {
    removeProductRatingUI();
    ensureProductTitleStylePickerExists();
    ensureAdminActivitySectionExists();

    const catTab = document.getElementById("tab-categories");
    if (catTab && !document.getElementById("admin-cat-quick-support")) {
        const div = document.createElement("div");
        div.id = "admin-cat-quick-support";
        div.style.cssText = "margin-bottom:10px; padding:8px 10px; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:8px; font-size:0.76rem; color:#475569; display:flex; justify-content:space-between; align-items:center;";
        div.innerHTML = `<span><i class="fa-solid fa-layer-group"></i> Category বাংলা/English অটো সিঙ্ক সক্রিয়</span><button type="button" style="background:#e83e8c; color:#fff; border:none; border-radius:6px; padding:4px 8px; font-size:0.72rem; font-weight:700; cursor:pointer;" onclick="renderCategoriesUI(); filterProducts();">Refresh</button>`;
        catTab.prepend(div);
    }

    const brandTab = document.getElementById("tab-brands");
    if (brandTab && !document.getElementById("admin-brand-quick-support")) {
        const div = document.createElement("div");
        div.id = "admin-brand-quick-support";
        div.style.cssText = "margin-bottom:10px; padding:8px 10px; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:8px; font-size:0.76rem; color:#475569; display:flex; justify-content:space-between; align-items:center;";
        div.innerHTML = `<span><i class="fa-solid fa-crown"></i> Brand স্ট্যাটাস ও ছবি আপডেট সক্রিয়</span><button type="button" style="background:#0284c7; color:#fff; border:none; border-radius:6px; padding:4px 8px; font-size:0.72rem; font-weight:700; cursor:pointer;" onclick="renderBrandsUI();">Sync Brands</button>`;
        brandTab.prepend(div);
    }

    const discTab = document.getElementById("tab-discount");
    if (discTab && !document.getElementById("admin-discount-quick-support")) {
        const div = document.createElement("div");
        div.id = "admin-discount-quick-support";
        div.style.cssText = "margin-bottom:10px; padding:8px 10px; background:#fffbeb; border:1px solid #fde68a; border-radius:8px; font-size:0.76rem; color:#92400e;";
        div.innerHTML = `<i class="fa-solid fa-tags"></i> % OFF এবং ৳ ছাড় উভয়ই একসাথে বা আলাদাভাবে দেওয়া যাবে।`;
        discTab.prepend(div);
    }

    const settingsTab = document.getElementById("tab-settings");
    if (settingsTab && !document.getElementById("admin-support-quick-box")) {
        const div = document.createElement("div");
        div.id = "admin-support-quick-box";
        div.style.cssText = "margin-top:12px; padding:10px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; font-size:0.78rem; color:#166534;";
        div.innerHTML = `
            <div style="font-weight:800; margin-bottom:6px;"><i class="fa-solid fa-headset"></i> Quick Support Links (FB / WhatsApp / Messenger)</div>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <button type="button" style="background:#1877f2; color:#fff; border:none; border-radius:6px; padding:5px 9px; font-size:0.74rem; font-weight:700; cursor:pointer;" onclick="openSocialLink('fb')">FB Support</button>
                <button type="button" style="background:#22c55e; color:#fff; border:none; border-radius:6px; padding:5px 9px; font-size:0.74rem; font-weight:700; cursor:pointer;" onclick="openSupportLink('wa')">WS Support</button>
                <button type="button" style="background:#0084ff; color:#fff; border:none; border-radius:6px; padding:5px 9px; font-size:0.74rem; font-weight:700; cursor:pointer;" onclick="openSupportLink('messenger')">Messenger Support</button>
            </div>
        `;
        settingsTab.appendChild(div);
    }
}

function getCheckoutCustomerNameInput() {
    const candidateIds = [
        "order-name",
        "customer-name",
        "billing-name",
        "delivery-name",
        "order-customer-name",
        "chk-name"
    ];
    for (const id of candidateIds) {
        const el = document.getElementById(id);
        if (el && typeof el.value === "string") return el;
    }

    const checkoutView = document.getElementById("checkout-view");
    if (checkoutView) {
        const inputs = checkoutView.querySelectorAll("input[type='text'], input:not([type])");
        for (const inp of inputs) {
            const label = inp.id ? checkoutView.querySelector(`label[for="${inp.id}"]`) : null;
            const wrap = inp.closest(".form-group, .input-group, .field-box, .checkout-field, div");
            const ctxText = `${label ? label.innerText : ""} ${wrap ? wrap.innerText : ""} ${inp.placeholder || ""}`;
            if (/আপনার নাম|নাম|name/i.test(ctxText) && !/জেলা|district|থানা|thana|ঠিকানা|address|ফোন|phone|mobile|মোবাইল/i.test(ctxText)) {
                return inp;
            }
        }
    }
    return null;
}

function getOrderCustomerName(ord) {
    if (!ord || typeof ord !== "object") return "";
    const direct = String(
        ord.customerName ||
        ord.name ||
        ord.fullName ||
        ord.buyerName ||
        ""
    ).trim();
    if (direct) return direct;

    const users = safeJsonParse("sw_users", []);
    const oPhone = normalizeBdPhone(ord.phone || ord.userPhone);
    if (oPhone && Array.isArray(users)) {
        const matchedUser = users.find(u => normalizeBdPhone(u.phone) === oPhone);
        if (matchedUser && matchedUser.name) {
            return String(matchedUser.name).trim();
        }
    }

    if (currentUser && currentUser.name) {
        const uPhone = normalizeBdPhone(currentUser.phone);
        if (!oPhone || !uPhone || oPhone === uPhone) {
            return String(currentUser.name).trim();
        }
    }
    return "";
}

function buildParcelStickerText(ord) {
    const cleanPhone = normalizeBdPhone(ord.phone);
    const phoneStr = cleanPhone && cleanPhone.length === 11
        ? cleanPhone
        : (cleanPhone ? `0${cleanPhone.slice(-10)}` : (ord.phone || "N/A"));
    const customerName = getOrderCustomerName(ord) || "N/A";
    const districtStr = ord.district || "N/A";
    const thanaStr = ord.thana || "N/A";
    const fullAddrStr = ord.fullAddress || "N/A";
    return `Name: ${customerName}\nNumber: ${phoneStr}\nDistrict: ${districtStr}\nThana: ${thanaStr}\nAddress: ${fullAddrStr}`;
}

function copyParcelSticker(orderId, btnEl) {
    const orders = safeJsonParse("sw_orders", []);
    const ord = orders.find(o => String(o.id) === String(orderId));
    if (!ord) return;

    const textToCopy = buildParcelStickerText(ord);

    const onCopied = () => {
        if (btnEl) {
            const origHtml = btnEl.innerHTML;
            btnEl.innerHTML = `<i class="fa-solid fa-check"></i> Copied`;
            setTimeout(() => {
                btnEl.innerHTML = origHtml;
            }, 1400);
        }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(onCopied).catch(() => {
            fallbackCopyText(textToCopy);
            onCopied();
        });
    } else {
        fallbackCopyText(textToCopy);
        onCopied();
    }
}

function fallbackCopyText(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
        document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(ta);
}

function isEnglishSiteActive() {
    const config = safeJsonParse("sw_config", {});
    const langVal = String(
        config.lang ||
        config.language ||
        localStorage.getItem("sw_lang") ||
        localStorage.getItem("site_lang") ||
        localStorage.getItem("language") ||
        ""
    ).toLowerCase();

    if (langVal.startsWith("en")) return true;
    if (langVal.startsWith("bn") || langVal.startsWith("bd")) return false;

    const htmlLang = String(document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (htmlLang.startsWith("en")) return true;

    const bodyText = String((document.body && document.body.innerText) || "");
    if (/Manage your store from one place/i.test(bodyText) && !/সব প্রোডাক্ট/.test(bodyText)) {
        return true;
    }
    if (/Cash on Delivery Across Bangladesh/i.test(bodyText) && !/সব প্রোডাক্ট/.test(bodyText)) {
        return true;
    }

    return false;
}

function setSiteLanguage(langCode) {
    const clean = String(langCode || "").toLowerCase().startsWith("en") ? "en" : "bn";
    safeLocalStorageSet("sw_lang", clean);
    const config = safeJsonParse("sw_config", {});
    config.lang = clean;
    safeLocalStorageSet("sw_config", config);
    document.documentElement.setAttribute("lang", clean);
    renderCategoriesUI();
    filterProducts();
}

function getDisplayCategoryName(rawCatName) {
    const clean = String(rawCatName || "").trim();
    if (!clean) return "";
    if (!isEnglishSiteActive()) return clean;

    if (bnToEnCategoryMap[clean]) return bnToEnCategoryMap[clean];

    const lower = clean.toLowerCase();
    for (const [bnKey, enVal] of Object.entries(bnToEnCategoryMap)) {
        if (bnKey.toLowerCase() === lower) return enVal;
    }

    const hasBangla = /[\u0980-\u09FF]/.test(clean);
    if (!hasBangla) {
        return clean.charAt(0).toUpperCase() + clean.slice(1);
    }
    return clean;
}

function watchLanguageChanges() {
    const langPane = document.getElementById("tab-language");
    if (!langPane) return;

    langPane.addEventListener("click", (e) => {
        const target = e.target.closest("button, label, .lang-btn, .language-option, [data-lang]");
        if (!target) return;
        const txt = `${target.innerText || ""} ${target.getAttribute("data-lang") || ""} ${target.value || ""}`.toLowerCase();
        if (txt.includes("english") || txt === "en") {
            setTimeout(() => setSiteLanguage("en"), 30);
        } else if (txt.includes("bangla") || txt.includes("বাংলা") || txt === "bn") {
            setTimeout(() => setSiteLanguage("bn"), 30);
        } else {
            setTimeout(() => {
                renderCategoriesUI();
                filterProducts();
            }, 40);
        }
    });
}

function normalizeCropData(rawCrop) {
    const c = rawCrop && typeof rawCrop === "object" ? rawCrop : {};
    const scaleNum = Number(c.scale);
    const xNum = Number(c.x);
    const yNum = Number(c.y);

    return {
        scale: Number.isFinite(scaleNum) ? Math.max(0.5, Math.min(2.5, Number(scaleNum.toFixed(2)))) : 1,
        x: Number.isFinite(xNum) ? Math.max(-50, Math.min(50, Math.round(xNum))) : 0,
        y: Number.isFinite(yNum) ? Math.max(-50, Math.min(50, Math.round(yNum))) : 0
    };
}

function getCropTransformCss(rawCrop) {
    const c = normalizeCropData(rawCrop);
    return `translate(${c.x}%, ${c.y}%) scale(${c.scale})`;
}

function normalizeBannersArray(rawBanners) {
    const fallbackUrl = "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800";
    const list = Array.isArray(rawBanners) && rawBanners.length ? rawBanners : defaultBanners;
    return list.map(item => {
        if (typeof item === "string") {
            return { url: item.trim() || fallbackUrl, crop: { scale: 1, x: 0, y: 0 } };
        }
        if (item && typeof item === "object") {
            return {
                url: String(item.url || item.img || "").trim() || fallbackUrl,
                crop: normalizeCropData(item.crop)
            };
        }
        return { url: fallbackUrl, crop: { scale: 1, x: 0, y: 0 } };
    });
}

function normalizeCategoriesArray(rawCats) {
    const fallbackImg = "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200";
    const list = Array.isArray(rawCats) && rawCats.length ? rawCats : defaultCategories;
    return list.map(c => {
        if (typeof c === "string") {
            return { name: c, img: fallbackImg, crop: { scale: 1, x: 0, y: 0 } };
        }
        return {
            name: String(c && c.name ? c.name : "").trim(),
            img: String(c && c.img ? c.img : "").trim() || fallbackImg,
            crop: normalizeCropData(c && c.crop)
        };
    }).filter(c => c.name);
}

function getBrandCrop(brandItem) {
    return normalizeCropData(brandItem && brandItem.crop);
}

function buildCropperControlsHtml(prefixId, cropObj, stageClass, previewImgUrl, labelText = "ফ্রেম ক্রপ ও পজিশন") {
    const c = normalizeCropData(cropObj);
    const safePrefix = escapeHtmlAttr(prefixId);
    const safeJsPrefix = escapeJsSingleQuote(prefixId);
    const safeImg = escapeHtmlAttr(previewImgUrl || FALLBACK_IMG_URL);

    return `
        <div class="media-cropper-box compact" id="cropper-box-${safePrefix}">
            <div class="media-cropper-head">
                <span><i class="fa-solid fa-crop-simple"></i> ${escapeHtmlAttr(labelText)}</span>
                <button type="button" class="media-cropper-reset-btn" onclick="resetMediaCrop('${safeJsPrefix}')">Reset</button>
            </div>
            <div class="media-crop-stage ${escapeHtmlAttr(stageClass)}">
                <img id="crop-prev-img-${safePrefix}" src="${safeImg}" style="transform:${getCropTransformCss(c)};" onerror="this.src='${FALLBACK_IMG_URL}'">
            </div>
            <div class="media-crop-controls">
                <div class="media-crop-slider-row">
                    <label><span>ছোট / বড় (Zoom)</span><span id="crop-lbl-scale-${safePrefix}">${Math.round(c.scale * 100)}%</span></label>
                    <input type="range" id="crop-scale-${safePrefix}" min="0.5" max="2.2" step="0.05" value="${c.scale}" oninput="syncMediaCropLive('${safeJsPrefix}')">
                </div>
                <div class="media-crop-slider-row">
                    <label><span>বামে / ডানে (Left-Right)</span><span id="crop-lbl-x-${safePrefix}">${c.x}%</span></label>
                    <input type="range" id="crop-x-${safePrefix}" min="-40" max="40" step="1" value="${c.x}" oninput="syncMediaCropLive('${safeJsPrefix}')">
                </div>
                <div class="media-crop-slider-row">
                    <label><span>উপরে / নিচে (Up-Down)</span><span id="crop-lbl-y-${safePrefix}">${c.y}%</span></label>
                    <input type="range" id="crop-y-${safePrefix}" min="-40" max="40" step="1" value="${c.y}" oninput="syncMediaCropLive('${safeJsPrefix}')">
                </div>
            </div>
        </div>
    `;
}

function readCropperValues(prefixId) {
    const scaleEl = document.getElementById(`crop-scale-${prefixId}`);
    const xEl = document.getElementById(`crop-x-${prefixId}`);
    const yEl = document.getElementById(`crop-y-${prefixId}`);

    return normalizeCropData({
        scale: scaleEl ? Number(scaleEl.value) : 1,
        x: xEl ? Number(xEl.value) : 0,
        y: yEl ? Number(yEl.value) : 0
    });
}

function syncMediaCropLive(prefixId, overrideImgUrl = null) {
    const c = readCropperValues(prefixId);
    const scaleLbl = document.getElementById(`crop-lbl-scale-${prefixId}`);
    const xLbl = document.getElementById(`crop-lbl-x-${prefixId}`);
    const yLbl = document.getElementById(`crop-lbl-y-${prefixId}`);
    const prevImg = document.getElementById(`crop-prev-img-${prefixId}`);

    if (scaleLbl) scaleLbl.innerText = `${Math.round(c.scale * 100)}%`;
    if (xLbl) xLbl.innerText = `${c.x}%`;
    if (yLbl) yLbl.innerText = `${c.y}%`;

    if (prevImg) {
        if (typeof overrideImgUrl === "string" && overrideImgUrl.trim()) {
            prevImg.src = overrideImgUrl.trim();
        }
        prevImg.style.transform = getCropTransformCss(c);
    }
}

function resetMediaCrop(prefixId) {
    const scaleEl = document.getElementById(`crop-scale-${prefixId}`);
    const xEl = document.getElementById(`crop-x-${prefixId}`);
    const yEl = document.getElementById(`crop-y-${prefixId}`);
    if (scaleEl) scaleEl.value = 1;
    if (xEl) xEl.value = 0;
    if (yEl) yEl.value = 0;
    syncMediaCropLive(prefixId);
}

function updatePageLogoSize(val, persist = false) {
    const rangeEl = document.getElementById("page-logo-size-range");
    const minVal = rangeEl && Number(rangeEl.min) ? Number(rangeEl.min) : 24;
    const maxVal = rangeEl && Number(rangeEl.max) ? Number(rangeEl.max) : 140;
    const num = Math.max(minVal, Math.min(maxVal, Number(val) || 42));

    document.documentElement.style.setProperty("--page-logo-height", `${num}px`);

    const logoImg = document.getElementById("brand-logo");
    if (logoImg) {
        logoImg.style.maxHeight = `${num}px`;
        logoImg.style.height = "auto";
    }

    const labelEl = document.getElementById("page-logo-size-label");
    if (labelEl) labelEl.innerText = `${num}px`;

    const altLabelEl = document.getElementById("logo-size-value-label");
    if (altLabelEl) altLabelEl.innerText = `${num}px`;

    if (rangeEl && Number(rangeEl.value) !== num) {
        rangeEl.value = num;
    }

    if (persist) {
        const config = safeJsonParse("sw_config", {});
        config.logoHeight = num;
        if (!config.password) config.password = DEFAULT_ADMIN_PASS;
        safeLocalStorageSet("sw_config", config);
    }
}

function previewPageLogoSize(val) {
    updatePageLogoSize(val, false);
}

function saveBannerPageLogoSettings() {
    const logoUrlInput = document.getElementById("banner-page-logo-url");
    const rangeEl = document.getElementById("page-logo-size-range");
    const logoUrl = logoUrlInput ? logoUrlInput.value.trim() : "";
    const logoHeight = rangeEl ? Number(rangeEl.value) : 42;

    const config = safeJsonParse("sw_config", {});
    if (logoUrl) {
        config.logoUrl = logoUrl;
    }
    config.logoHeight = logoHeight;
    if (!config.password) config.password = DEFAULT_ADMIN_PASS;
    safeLocalStorageSet("sw_config", config);

    loadAdminSettingsToUI();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "পেজ লোগো ও সাইজ সফলভাবে সেভ হয়েছে!");
}

function loadPageLogoSize() {
    const config = safeJsonParse("sw_config", {});
    const savedHeight = Number(config.logoHeight) || 42;
    updatePageLogoSize(savedHeight, false);
}

function normalizeBrandStatus(rawStatus, prodCount = 0) {
    const s = String(rawStatus || "").trim().toLowerCase();
    if (s === "coming soon" || s === "comingsoon") return "Coming Soon";
    if (s === "stock out" || s === "stockout" || s === "out of stock") return "Stock Out";
    if (s === "available" || s === "explore") return "Available";
    return prodCount > 0 ? "Available" : "Coming Soon";
}

function normalizeBrandsArray(rawBrands, currentProds = null) {
    const prodList = Array.isArray(currentProds)
        ? currentProds
        : (Array.isArray(allProducts) && allProducts.length ? allProducts : defaultProducts);

    const list = Array.isArray(rawBrands) ? rawBrands : defaultBrands;
    const normalized = [];
    list.forEach(item => {
        if (typeof item === "string") {
            const trimmed = item.trim();
            if (trimmed) {
                const cnt = prodList.filter(p => p.brand === trimmed).length;
                normalized.push({
                    name: trimmed,
                    img: "",
                    status: normalizeBrandStatus("", cnt),
                    crop: { scale: 1, x: 0, y: 0 }
                });
            }
        } else if (item && typeof item === "object" && item.name) {
            const nameStr = String(item.name).trim();
            const cnt = prodList.filter(p => p.brand === nameStr).length;
            normalized.push({
                name: nameStr,
                img: item.img ? String(item.img).trim() : "",
                status: normalizeBrandStatus(item.status, cnt),
                crop: normalizeCropData(item.crop)
            });
        }
    });
    if (!normalized.some(b => b.name === "সব ব্র্যান্ড")) {
        normalized.unshift({ name: "সব ব্র্যান্ড", img: "", status: "Available", crop: { scale: 1, x: 0, y: 0 } });
    }
    return normalized;
}

function getBrandName(brandItem) {
    return typeof brandItem === "string" ? brandItem : (brandItem && brandItem.name ? brandItem.name : "");
}

function getBrandImg(brandItem) {
    return brandItem && typeof brandItem === "object" && brandItem.img ? brandItem.img : "";
}

function getBrandStatus(brandItem, prodCount = 0) {
    if (brandItem && typeof brandItem === "object" && brandItem.status) {
        return normalizeBrandStatus(brandItem.status, prodCount);
    }
    return normalizeBrandStatus("", prodCount);
}

function handleGalleryImageUpload(event, targetInputId, previewId, cropPrefixId = null) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showSuccessModal("ভুল ফাইল!", "দয়া করে একটি ছবি (Image) ফাইল সিলেক্ট করুন।", null, true);
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
            const maxDim = 900;
            let width = img.width;
            let height = img.height;

            if (width > maxDim || height > maxDim) {
                if (width > height) {
                    height = Math.round((height * maxDim) / width);
                    width = maxDim;
                } else {
                    width = Math.round((width * maxDim) / height);
                    height = maxDim;
                }
            }

            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);

            const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
            const inputEl = document.getElementById(targetInputId);
            if (inputEl) inputEl.value = dataUrl;

            const prevEl = previewId ? document.getElementById(previewId) : null;
            if (prevEl) {
                prevEl.src = dataUrl;
                prevEl.style.display = "block";
            }

            if (cropPrefixId) {
                syncMediaCropLive(cropPrefixId, dataUrl);
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function selectNewProductStatus(statusVal, btnEl) {
    const hiddenInput = document.getElementById("ap-stock");
    if (hiddenInput) hiddenInput.value = statusVal;
    document.querySelectorAll(".p-status-pill").forEach(btn => btn.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
}

function getDiscountPercent(prod) {
    const raw = prod ? prod.discountPercent : 0;
    const pct = Number(raw);
    if (raw === "" || raw === null || raw === undefined || !Number.isFinite(pct) || pct <= 0 || pct >= 100) {
        return 0;
    }
    return Math.round(pct);
}

function getFlatDiscountTk(prod) {
    const raw = prod ? (prod.flatDiscountTk !== undefined ? prod.flatDiscountTk : prod.flatDiscountSar) : 0;
    const tk = Number(raw);
    if (raw === "" || raw === null || raw === undefined || !Number.isFinite(tk) || tk <= 0) {
        return 0;
    }
    return Math.round(tk);
}

function getEffectiveUnitPrice(prod) {
    const basePrice = Math.max(0, Math.round(Number(prod && prod.price ? prod.price : 0)));
    if (basePrice <= 0) return 0;

    const pct = getDiscountPercent(prod);
    const flatTk = getFlatDiscountTk(prod);

    const priceAfterPct = pct > 0
        ? Math.max(1, Math.round(basePrice - (basePrice * pct) / 100))
        : basePrice;

    if (flatTk > 0) {
        return Math.max(1, Math.round(priceAfterPct - flatTk));
    }

    return priceAfterPct;
}

function getSavedAmountPerUnit(prod) {
    const basePrice = Math.max(0, Math.round(Number(prod && prod.price ? prod.price : 0)));
    const effPrice = getEffectiveUnitPrice(prod);
    return Math.max(0, basePrice - effPrice);
}

function formatPriceHtml(prod, multiplier = 1) {
    const qty = Math.max(1, Number(multiplier) || 1);
    const basePrice = Math.max(0, Math.round(Number(prod && prod.price ? prod.price : 0))) * qty;
    const effTotal = getEffectiveUnitPrice(prod) * qty;
    const savedTotal = Math.max(0, basePrice - effTotal);
    const flatTk = getFlatDiscountTk(prod);

    if (savedTotal > 0 && basePrice > 0) {
        const savedTagHtml = flatTk > 0
            ? `<span class="saved-sar-tag">৳${savedTotal} ছাড়</span>`
            : "";
        return `<span class="price">৳${effTotal}</span><span class="old-price-strike">৳${basePrice}</span>${savedTagHtml}`;
    }
    return `<span class="price">৳${basePrice}</span>`;
}

function normalizeBdPhone(rawPhone) {
    let cleaned = String(rawPhone || "").replace(/[^0-9]/g, "");
    if (cleaned.startsWith("880") && cleaned.length === 13) {
        cleaned = cleaned.slice(2);
    }
    return cleaned;
}

function isValidBdPhone(rawPhone) {
    const cleaned = normalizeBdPhone(rawPhone);
    return /^01[0-9]{9}$/.test(cleaned);
}

function formatTwoDigitCount(num) {
    const n = Math.max(0, Number(num) || 0);
    return n < 10 ? `0${n}` : `${n}`;
}

function normalizeOrderStatus(rawStatus) {
    const s = String(rawStatus || "Pending").trim().toLowerCase();
    if (s === "approved") return "Approved";
    if (s === "delivered") return "Delivered";
    if (s === "rejected" || s === "cancelled" || s === "canceled") return "Rejected";
    return "Pending";
}

function getUniqueClientKey() {
    let clientKey = localStorage.getItem("sw_client_key");
    if (!clientKey) {
        clientKey = "usr_" + Math.random().toString(36).substring(2, 9) + "_" + Date.now().toString(36);
        safeLocalStorageSet("sw_client_key", clientKey);
    }
    return clientKey;
}

function syncOrderSerialBase() {
    const savedSerial = Number(localStorage.getItem("sw_order_serial") || 0);
    if (savedSerial < START_ORDER_SERIAL - 1 || savedSerial > MAX_SAFE_SERIAL) {
        safeLocalStorageSet("sw_order_serial", String(START_ORDER_SERIAL - 1));
    }
}

function recordUserPresence(isLeaving = false) {
    trackUserActivity(isLeaving);
    if (!currentUser || !currentUser.phone) return;
    const cleanPhone = normalizeBdPhone(currentUser.phone);
    if (!cleanPhone) return;

    const presenceMap = safeJsonParse("sw_user_presence", {});
    const isHidden = isLeaving || document.hidden;

    const entry = {
        online: !isHidden,
        lastSeen: Date.now()
    };

    presenceMap[cleanPhone] = entry;
    localStorage.setItem("sw_user_presence", JSON.stringify(presenceMap));

    if (firebaseInitialized && firebaseDb && !isApplyingRemoteSync) {
        try {
            const pRef = firebaseDb.ref(`store_sync/user_presence/${cleanPhone}`);
            if (!isHidden) {
                pRef.onDisconnect().update({
                    online: false,
                    lastSeen: window.firebase.database.ServerValue.TIMESTAMP
                }).catch(() => {});
            }
            pRef.set(sanitizeForFirebase(entry)).catch(() => {});
        } catch (err) {}
    }
}

function isUserCurrentlyActive(userObj) {
    if (!userObj || userObj.isBanned) return false;
    const cleanPhone = normalizeBdPhone(userObj.phone);
    const presenceMap = safeJsonParse("sw_user_presence", {});
    const entry = presenceMap[cleanPhone];

    if (currentUser && normalizeBdPhone(currentUser.phone) === cleanPhone && !document.hidden) {
        return true;
    }

    if (!entry || !entry.online) return false;
    return (Date.now() - Number(entry.lastSeen || 0)) <= ACTIVE_WINDOW_MS;
}

function isCurrentUserBannedInStore() {
    if (!currentUser || !currentUser.phone) return false;
    const cleanPhone = normalizeBdPhone(currentUser.phone);
    const users = safeJsonParse("sw_users", []);
    const found = users.find(u => normalizeBdPhone(u.phone) === cleanPhone);
    return Boolean(found && found.isBanned);
}

function enforceBannedUserGuard() {
    if (!currentUser || !currentUser.phone) return false;
    if (isCurrentUserBannedInStore()) {
        currentUser = null;
        localStorage.removeItem("sw_logged_user");
        checkAuthUIState();
        showSuccessModal(
            "অ্যাকাউন্ট ব্যান করা হয়েছে!",
            "অ্যাডমিন আপনার অ্যাকাউন্টটি ব্যান করেছেন। আপনি এখন এই অ্যাকাউন্ট দিয়ে সাইট ব্যবহার করতে পারবেন না।",
            () => { showAccountView(); },
            true
        );
        return true;
    }
    return false;
}

function startPresenceHeartbeat() {
    getOrCreateCurrentSession();
    recordUserPresence(false);
    setInterval(() => {
        if (!document.hidden && currentUser && !isCurrentUserBannedInStore()) {
            recordUserPresence(false);
        } else if (!document.hidden) {
            trackUserActivity(false);
        } else {
            renderAdminActivitySection();
        }
        const adminDash = document.getElementById("inline-admin-dashboard");
        const usersTab = document.getElementById("tab-users");
        const actTab = document.getElementById("tab-activity");
        if (adminDash && adminDash.style.display !== "none") {
            if (usersTab && usersTab.classList.contains("active")) renderAdminUsersSection();
            if (actTab && actTab.classList.contains("active")) renderAdminActivitySection();
        }
    }, 5000);

    setInterval(() => {
        const adminDash = document.getElementById("inline-admin-dashboard");
        const actTab = document.getElementById("tab-activity");
        if (adminDash && adminDash.style.display !== "none" && actTab && actTab.classList.contains("active")) {
            renderAdminActivitySection();
        }
    }, 1000);

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            recordUserPresence(true);
        } else {
            enforceBannedUserGuard();
            recordUserPresence(false);
        }
    });

    window.addEventListener("pagehide", () => {
        recordUserPresence(true);
    });

    window.addEventListener("beforeunload", () => {
        recordUserPresence(true);
    });
}

function getSavedAddressSuffixKey() {
    const phone = currentUser && currentUser.phone ? normalizeBdPhone(currentUser.phone) : "";
    return phone ? phone : getUniqueClientKey();
}

function getSavedAddressStorageKey() {
    return `sw_saved_address_${getSavedAddressSuffixKey()}`;
}

function getSavedAddressData() {
    const userKey = getSavedAddressStorageKey();
    return safeJsonParse(userKey, null);
}

function saveUserAddressToStorage(addrObj) {
    const suffixKey = getSavedAddressSuffixKey();
    const userKey = `sw_saved_address_${suffixKey}`;
    localStorage.setItem(userKey, JSON.stringify(addrObj));

    if (firebaseInitialized && firebaseDb && !isApplyingRemoteSync) {
        try {
            firebaseDb.ref(`store_sync/saved_addresses/${suffixKey}`).set(sanitizeForFirebase(addrObj)).catch(() => {});
        } catch (err) {}
    }
}

function setAddressFormEditable(editable) {
    const distEl = document.getElementById("acc-addr-district");
    const thanaEl = document.getElementById("acc-addr-thana");
    const fullAddrEl = document.getElementById("acc-addr-full");
    const phoneEl = document.getElementById("acc-addr-phone");
    const btnEl = document.getElementById("acc-addr-action-btn");

    [distEl, thanaEl, fullAddrEl, phoneEl].forEach(el => {
        if (!el) return;
        el.readOnly = !editable;
        el.style.background = editable ? "#ffffff" : "#f1f5f9";
    });

    if (btnEl) {
        if (!editable) {
            btnEl.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Change Address`;
        } else {
            const hasExisting = Boolean(getSavedAddressData());
            btnEl.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> ${hasExisting ? "Save Changes" : "Save Address"}`;
        }
    }
}

function loadSavedAddressIntoAccountForm() {
    const saved = getSavedAddressData();
    const distEl = document.getElementById("acc-addr-district");
    const thanaEl = document.getElementById("acc-addr-thana");
    const fullAddrEl = document.getElementById("acc-addr-full");
    const phoneEl = document.getElementById("acc-addr-phone");

    if (!distEl || !thanaEl || !fullAddrEl || !phoneEl) return;

    if (saved) {
        distEl.value = saved.district || "";
        thanaEl.value = saved.thana || "";
        fullAddrEl.value = saved.fullAddress || "";
        phoneEl.value = saved.phone || (currentUser && currentUser.phone ? currentUser.phone : "");
        isAddressEditMode = false;
        setAddressFormEditable(false);
    } else {
        distEl.value = "";
        thanaEl.value = "";
        fullAddrEl.value = "";
        phoneEl.value = currentUser && currentUser.phone ? currentUser.phone : "";
        isAddressEditMode = true;
        setAddressFormEditable(true);
    }
}

function handleAddressActionBtn() {
    const saved = getSavedAddressData();
    if (saved && !isAddressEditMode) {
        isAddressEditMode = true;
        setAddressFormEditable(true);
        const distEl = document.getElementById("acc-addr-district");
        if (distEl) distEl.focus();
        return;
    }
    saveAccountAddress();
}

function saveAccountAddress() {
    const district = document.getElementById("acc-addr-district").value.trim();
    const thana = document.getElementById("acc-addr-thana").value.trim();
    const fullAddress = document.getElementById("acc-addr-full").value.trim();
    const phone = normalizeBdPhone(document.getElementById("acc-addr-phone").value.trim());

    if (!district || !thana || !fullAddress || !phone) {
        showSuccessModal("তথ্য অসম্পূর্ণ!", "অ্যাড্রেস সেভ করার আগে জেলা, থানা, সম্পূর্ণ ঠিকানা ও মোবাইল নম্বর দিন।", null, true);
        return;
    }

    if (!isValidBdPhone(phone)) {
        showSuccessModal("ভুল মোবাইল নম্বর!", "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)।", null, true);
        return;
    }

    const prevSaved = getSavedAddressData();
    const addrData = {
        district,
        thana,
        fullAddress,
        phone,
        area: detectDeliveryAreaByDistrict(district) || (prevSaved && prevSaved.area ? prevSaved.area : "inside")
    };

    saveUserAddressToStorage(addrData);
    isAddressEditMode = false;
    setAddressFormEditable(false);
    applySavedAddressToCheckout();
    showSuccessModal("সফল!", "আপনার ডেলিভারি অ্যাড্রেস সেভ হয়েছে! এখন যেকোনো অর্ডারে অটোমেটিক এই ঠিকানা বসে যাবে।");
}

function detectDeliveryAreaByDistrict(districtStr) {
    const clean = String(districtStr || "").trim().toLowerCase();
    if (!clean) return null;
    if (clean === "dhaka" || clean === "ঢাকা" || clean.startsWith("dhaka") || clean.startsWith("ঢাকা")) {
        return "inside";
    }
    return "outside";
}

function clearCheckoutFormFields() {
    const nameInput = getCheckoutCustomerNameInput();
    const distSelect = document.getElementById("order-district");
    const searchInput = document.getElementById("district-search-input");
    const areaSelect = document.getElementById("order-delivery-area");
    const thanaInput = document.getElementById("order-thana");
    const fullAddrInput = document.getElementById("order-full-address");
    const phoneInput = document.getElementById("order-phone");

    if (nameInput) nameInput.value = "";
    if (distSelect) distSelect.value = "";
    if (searchInput) searchInput.value = "";
    if (areaSelect) areaSelect.value = "inside";
    if (thanaInput) thanaInput.value = "";
    if (fullAddrInput) fullAddrInput.value = "";
    if (phoneInput) phoneInput.value = "";

    updateDistrictClearButtonVisibility();
    updateCheckoutTotalSummary();
}

function applySavedAddressToCheckout() {
    clearCheckoutFormFields();

    const saved = getSavedAddressData();
    if (!saved) {
        updateDistrictClearButtonVisibility();
        updateCheckoutTotalSummary();
        return;
    }

    const nameInput = getCheckoutCustomerNameInput();
    const savedName = String(saved.customerName || saved.name || "").trim();
    if (nameInput && savedName) {
        nameInput.value = savedName;
    }

    const distSelect = document.getElementById("order-district");
    const areaSelect = document.getElementById("order-delivery-area");
    const thanaInput = document.getElementById("order-thana");
    const fullAddrInput = document.getElementById("order-full-address");
    const phoneInput = document.getElementById("order-phone");

    if (distSelect && saved.district) {
        const hasOption = Array.from(distSelect.options).some(o => o.value.toLowerCase() === saved.district.toLowerCase());
        if (!hasOption && saved.district) {
            const customOpt = document.createElement("option");
            customOpt.value = saved.district;
            customOpt.text = saved.district;
            distSelect.appendChild(customOpt);
        }
        const matchedOpt = Array.from(distSelect.options).find(o => o.value.toLowerCase() === saved.district.toLowerCase());
        distSelect.value = matchedOpt ? matchedOpt.value : saved.district;
        syncDistrictSearchFromSelect();
    }

    const autoArea = detectDeliveryAreaByDistrict(saved.district) || saved.area;
    if (areaSelect && autoArea) areaSelect.value = autoArea;
    if (thanaInput && saved.thana) thanaInput.value = saved.thana;
    if (fullAddrInput && saved.fullAddress) fullAddrInput.value = saved.fullAddress;
    if (phoneInput && saved.phone) phoneInput.value = saved.phone;

    updateDistrictClearButtonVisibility();
    updateCheckoutTotalSummary();
}

function setViewVisibility(activeViewId) {
    const viewIds = [
        "shop-view",
        "account-view",
        "checkout-view",
        "product-details-view",
        "categories-view",
        "brand-view"
    ];
    viewIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.style.display = id === activeViewId ? "block" : "none";
        }
    });
}

function setBottomNavActive(activeNavId) {
    ["nav-home", "nav-brand", "nav-account"].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (id === activeNavId) el.classList.add("active");
        else el.classList.remove("active");
    });
}

function closeDrawerIfOpen() {
    const drawer = document.getElementById("mobile-menu-drawer");
    const overlay = document.getElementById("drawer-overlay");
    if (drawer) drawer.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
    closeCategoriesDrawerSubmenu();
}

function openHeaderWishlist() {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    closeDrawerIfOpen();

    setViewVisibility("account-view");
    setBottomNavActive("nav-account");

    const authBox = document.getElementById("auth-container");
    const dashCard = document.getElementById("user-dashboard-card");
    const menuView = document.getElementById("my-account-menu-view");
    const subpanelBox = document.getElementById("account-subpanel-box");
    const headingEl = document.getElementById("subpanel-heading");

    if (authBox) authBox.style.display = "none";
    if (dashCard) dashCard.style.display = "block";
    if (menuView) menuView.style.display = "none";
    if (subpanelBox) subpanelBox.style.display = "block";

    const welcomeTitle = document.getElementById("udash-welcome-title");
    if (welcomeTitle) {
        welcomeTitle.innerText = currentUser && currentUser.name
            ? `Welcome, ${currentUser.name}!`
            : "Welcome, Guest!";
    }

    document.querySelectorAll(".ac-sub-pane").forEach(el => el.style.display = "none");
    if (headingEl) headingEl.innerText = "Wishlist";

    const wishPane = document.getElementById("ac-pane-wishlist");
    if (wishPane) wishPane.style.display = "block";

    renderWishlistGrid();
    refreshAccountCounters();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleSearchInputTrigger() {
    const shopView = document.getElementById("shop-view");
    if (shopView && shopView.style.display === "none") {
        setViewVisibility("shop-view");
        setBottomNavActive("nav-home");
    }
    filterProducts();
}

function handleSearchKeyDown(e) {
    if (e.key === "Enter") {
        e.preventDefault();
        handleSearchInputTrigger();
        const grid = document.getElementById("product-grid");
        if (grid) grid.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function bindSearchInputListeners() {
    const searchInput = document.getElementById("search-input");
    if (!searchInput || searchListenersBound) return;

    searchInput.addEventListener("input", handleSearchInputTrigger);
    searchInput.addEventListener("keydown", handleSearchKeyDown);
    searchListenersBound = true;
}

window.onload = function () {
    getUniqueClientKey();
    getOrCreateCurrentSession();
    syncOrderSerialBase();
    loadPageLogoSize();
    watchLanguageChanges();
    ensureExtraAdminHelpersExist();

    const savedBanners = safeJsonParse("sw_banners", null);
    categories = normalizeCategoriesArray(safeJsonParse("sw_categories", defaultCategories));

    const savedProds = safeJsonParse("sw_products", null);
    allProducts = Array.isArray(savedProds) && savedProds.length
        ? normalizeProductsList(savedProds)
        : normalizeProductsList(defaultProducts);

    const rawBrands = safeJsonParse("sw_brands", defaultBrands);
    brands = normalizeBrandsArray(rawBrands, allProducts);

    if (!savedBanners) {
        localStorage.setItem("sw_banners", JSON.stringify(normalizeBannersArray(defaultBanners)));
    }

    const baseCfg = safeJsonParse("sw_config", {});
    if (!baseCfg.password) {
        baseCfg.password = DEFAULT_ADMIN_PASS;
        localStorage.setItem("sw_config", JSON.stringify(baseCfg));
    }

    renderBanners();
    startAutoSlide();

    cart = safeJsonParse("sw_cart", []);

    currentUser = safeJsonParse("sw_logged_user", null);
    if (currentUser && isCurrentUserBannedInStore()) {
        currentUser = null;
        localStorage.removeItem("sw_logged_user");
    }

    wishlist = safeJsonParse("sw_wishlist", []);

    const distSelect = document.getElementById("order-district");
    if (distSelect) {
        originalDistrictOptions = Array.from(distSelect.options)
            .filter(opt => opt.value !== "")
            .map(opt => ({ value: opt.value, text: opt.text }));
    }

    const logoRangeEl = document.getElementById("page-logo-size-range");
    if (logoRangeEl) {
        logoRangeEl.addEventListener("input", (e) => updatePageLogoSize(e.target.value, false));
        logoRangeEl.addEventListener("change", (e) => updatePageLogoSize(e.target.value, true));
    }

    const newCatImgInput = document.getElementById("new-cat-img");
    if (newCatImgInput) {
        newCatImgInput.addEventListener("input", (e) => syncMediaCropLive("new-cat", e.target.value));
    }
    const newBrandImgInput = document.getElementById("new-brand-img-input");
    if (newBrandImgInput) {
        newBrandImgInput.addEventListener("input", (e) => syncMediaCropLive("new-brand", e.target.value));
    }
    const newBannerUrlInput = document.getElementById("new-banner-url");
    if (newBannerUrlInput) {
        newBannerUrlInput.addEventListener("input", (e) => syncMediaCropLive("new-banner", e.target.value));
    }

    document.addEventListener("click", (e) => {
        const wrap = document.querySelector(".district-suggest-wrap");
        const box = document.getElementById("district-suggestions-box");
        if (box && wrap && !wrap.contains(e.target)) {
            box.style.display = "none";
        }
    });

    bindSearchInputListeners();
    renderCategoriesUI();
    renderBrandsUI();
    renderProducts(allProducts);
    updateCartUI();
    loadAdminSettingsToUI();
    loadBrandHeroInputsInAdmin();
    applySavedAddressToCheckout();
    refreshAccountCounters();
    startPresenceHeartbeat();
    initFirebaseRealtimeSync();
    showShopView();
};

function menuNavigate(action) {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    closeDrawerIfOpen();
    if (action === "home" || action === "products") {
        showShopView();
        filterDirectCat("সব");
    } else if (action === "brands") {
        showBrandGridView();
    } else if (action === "wishlist") {
        openHeaderWishlist();
    } else if (action === "contact") {
        openWhatsAppContact();
    }
}

function showAllCategoriesView() {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    setViewVisibility("categories-view");

    const searchInput = document.getElementById("all-cat-search-input");
    if (searchInput) searchInput.value = "";
    renderAllCategoriesPageGrid("");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function filterAllCategoriesPage() {
    const input = document.getElementById("all-cat-search-input");
    renderAllCategoriesPageGrid(input ? input.value : "");
}

function renderAllCategoriesPageGrid(queryText = "") {
    const grid = document.getElementById("all-categories-grid-cards");
    const countPill = document.getElementById("all-cat-count-pill");
    const brandChip = document.getElementById("cat-page-brand-chip");
    const footerBrand = document.getElementById("cat-footer-brand-name");
    if (!grid) return;

    const config = safeJsonParse("sw_config", {});
    const brandName = config.brandName || "Glazed by K-Beauty";
    if (brandChip) brandChip.innerText = brandName.toUpperCase();
    if (footerBrand) footerBrand.innerText = brandName.toUpperCase();

    const q = String(queryText || "").toLowerCase().trim();
    const listToShow = categories.filter(catObj => {
        if (!q) return true;
        const rawN = String(catObj.name || "").toLowerCase();
        const dispN = getDisplayCategoryName(catObj.name).toLowerCase();
        return rawN.includes(q) || dispN.includes(q);
    });

    if (countPill) {
        countPill.innerText = `${listToShow.length} ${listToShow.length === 1 ? "Category" : "Categories"}`;
    }

    if (listToShow.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#64748b; padding:20px; font-size:0.85rem;">কোনো ক্যাটাগরি পাওয়া যায়নি।</p>`;
        return;
    }

    const softBgPalette = ["#fce7f3", "#dbeafe", "#fef3c7", "#f3e8ff", "#e0e7ff", "#dcfce7"];
    grid.innerHTML = "";

    listToShow.forEach((catObj, idx) => {
        const rawCatName = catObj.name;
        const shownCatName = getDisplayCategoryName(rawCatName);
        const catImg = catObj.img || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200";
        const cropTransform = getCropTransformCss(catObj.crop);
        const safeCatName = escapeJsSingleQuote(rawCatName);
        const bgTone = softBgPalette[idx % softBgPalette.length];

        grid.innerHTML += `
            <div class="cat-collection-card" onclick="selectCategory('${safeCatName}')">
                <div class="cat-card-thumb-box" style="background:${bgTone};">
                    <img src="${escapeHtmlAttr(catImg)}" alt="${escapeHtmlAttr(shownCatName)}" style="transform:${cropTransform};" onerror="this.src='https://via.placeholder.com/200/fff0f3/e83e8c?text=Cat'">
                </div>
                <div class="cat-card-title">${escapeHtmlAttr(shownCatName)}</div>
                <div class="cat-card-sub">Collection</div>
                <div class="cat-card-explore-link">Explore <i class="fa-solid fa-arrow-right"></i></div>
            </div>
        `;
    });
}

function openCategoriesDrawerSubmenu() {
    closeDrawerIfOpen();
    showAllCategoriesView();
}

function closeCategoriesDrawerSubmenu() {
    const subBox = document.getElementById("drawer-sub-categories");
    const arrow = document.getElementById("cat-arrow-icon");
    if (subBox) subBox.style.display = "none";
    if (arrow) arrow.classList.remove("rotate");
}

function openWhatsAppContact() {
    const config = safeJsonParse("sw_config", {});
    const phone = (config.phone || "8801339885546").replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent("আসসালামু আলাইকুম! সাহায্য প্রয়োজন।")}`, "_blank");
}

function updateDistrictClearButtonVisibility() {
    const input = document.getElementById("district-search-input");
    const clearBtn = document.querySelector(".district-clear-btn");
    if (!input || !clearBtn) return;
    clearBtn.style.display = input.value.trim().length > 0 ? "flex" : "none";
}

function clearDistrictSearchInput() {
    const input = document.getElementById("district-search-input");
    const distSelect = document.getElementById("order-district");
    if (input) {
        input.value = "";
        input.focus();
    }
    if (distSelect) {
        distSelect.value = "";
    }
    updateDistrictClearButtonVisibility();
    renderDistrictSuggestions("");
    updateCheckoutTotalSummary();
}

function renderDistrictSuggestions(queryText = "") {
    const box = document.getElementById("district-suggestions-box");
    if (!box) return;
    const q = String(queryText || "").toLowerCase().trim();

    const matches = originalDistrictOptions.filter(opt => {
        if (!q) return true;
        return opt.text.toLowerCase().includes(q) || opt.value.toLowerCase().includes(q);
    });

    if (matches.length === 0) {
        box.innerHTML = `<div class="district-suggest-item" style="color:#64748b; cursor:default;">কোনো জেলা পাওয়া যায়নি</div>`;
        box.style.display = "block";
        return;
    }

    box.innerHTML = "";
    matches.forEach(opt => {
        const safeVal = escapeJsSingleQuote(opt.value);
        const safeText = escapeJsSingleQuote(opt.text);
        box.innerHTML += `
            <div class="district-suggest-item" onclick="selectSuggestedDistrict('${safeVal}', '${safeText}')">
                <span>${escapeHtmlAttr(opt.text)}</span>
                <i class="fa-solid fa-check" style="font-size:0.72rem; color:#e83e8c; opacity:0.65;"></i>
            </div>
        `;
    });
    box.style.display = "block";
}

function showDistrictSuggestions() {
    const input = document.getElementById("district-search-input");
    renderDistrictSuggestions(input ? input.value : "");
}

function handleDistrictSearchInput() {
    const input = document.getElementById("district-search-input");
    const distSelect = document.getElementById("order-district");
    const areaSelect = document.getElementById("order-delivery-area");
    const rawVal = input ? input.value.trim() : "";

    if (distSelect) {
        const exactMatch = originalDistrictOptions.find(
            o => o.text.toLowerCase() === rawVal.toLowerCase() || o.value.toLowerCase() === rawVal.toLowerCase()
        );
        distSelect.value = exactMatch ? exactMatch.value : rawVal;
    }

    const detectedArea = detectDeliveryAreaByDistrict(rawVal);
    if (areaSelect && detectedArea) {
        areaSelect.value = detectedArea;
    }

    updateDistrictClearButtonVisibility();
    renderDistrictSuggestions(rawVal);
    updateCheckoutTotalSummary();
}

function selectSuggestedDistrict(val, text) {
    const distSelect = document.getElementById("order-district");
    const searchInput = document.getElementById("district-search-input");
    const areaSelect = document.getElementById("order-delivery-area");
    const box = document.getElementById("district-suggestions-box");

    if (distSelect) {
        distSelect.value = val;
    }
    if (searchInput) {
        searchInput.value = text;
    }
    if (areaSelect) {
        const detectedArea = detectDeliveryAreaByDistrict(val || text);
        if (detectedArea) areaSelect.value = detectedArea;
    }
    if (box) {
        box.style.display = "none";
    }
    updateDistrictClearButtonVisibility();
    updateCheckoutTotalSummary();
}

function syncDistrictSearchFromSelect() {
    const distSelect = document.getElementById("order-district");
    const searchInput = document.getElementById("district-search-input");
    const areaSelect = document.getElementById("order-delivery-area");
    if (!distSelect || !searchInput) return;

    const selectedOpt = distSelect.options[distSelect.selectedIndex];
    if (selectedOpt && selectedOpt.value) {
        searchInput.value = selectedOpt.text;
        const detectedArea = detectDeliveryAreaByDistrict(selectedOpt.value || selectedOpt.text);
        if (areaSelect && detectedArea) areaSelect.value = detectedArea;
    } else {
        searchInput.value = "";
    }
    updateDistrictClearButtonVisibility();
}

function renderBanners() {
    const track = document.getElementById("banner-slides-track");
    const dotsContainer = document.getElementById("slider-dots");
    const banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));

    if (!track || !dotsContainer) return;
    track.innerHTML = "";
    dotsContainer.innerHTML = "";

    banners.forEach((bObj, index) => {
        const transformCss = getCropTransformCss(bObj.crop);
        track.innerHTML += `
            <div class="banner-slide-item">
                <img src="${escapeHtmlAttr(bObj.url)}" alt="Banner ${index + 1}" style="transform:${transformCss};" onerror="this.src='https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800'">
            </div>
        `;
        dotsContainer.innerHTML += `<div class="dot ${index === 0 ? "active" : ""}" onclick="goToBanner(${index})" id="dot-${index}"></div>`;
    });
}

function startAutoSlide() {
    if (bannerInterval) clearInterval(bannerInterval);
    bannerInterval = setInterval(() => {
        const banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
        if (!banners.length) return;
        currentBannerIndex = (currentBannerIndex + 1) % banners.length;
        updateBannerPosition();
    }, 3000);
}

function goToBanner(index) {
    currentBannerIndex = index;
    updateBannerPosition();
    startAutoSlide();
}

function updateBannerPosition() {
    const track = document.getElementById("banner-slides-track");
    if (!track) return;

    track.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
    document.querySelectorAll(".dot").forEach((d, idx) => {
        if (idx === currentBannerIndex) d.classList.add("active");
        else d.classList.remove("active");
    });
}

function renderCategoriesUI() {
    const circleBar = document.getElementById("circle-category-bar");
    if (circleBar) {
        circleBar.innerHTML = "";
        categories.forEach(catObj => {
            const rawCatName = catObj.name;
            const shownCatName = getDisplayCategoryName(rawCatName);
            const catImg = catObj.img || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200";
            const cropTransform = getCropTransformCss(catObj.crop);
            const isAllCat = rawCatName === "সব";
            const safeCat = escapeJsSingleQuote(rawCatName);

            const circleInnerHtml = isAllCat
                ? `<div class="all-cat-built-in-icon"><i class="fa-solid fa-border-all"></i></div>`
                : `<img src="${escapeHtmlAttr(catImg)}" alt="${escapeHtmlAttr(shownCatName)}" style="transform:${cropTransform};" onerror="this.src='https://via.placeholder.com/100/fff0f3/e83e8c?text=Cat'">`;

            circleBar.innerHTML += `
                <div class="circle-cat-item" onclick="filterDirectCat('${safeCat}')">
                    <div class="circle-icon ${isAllCat ? "all-cat-circle-style" : ""}">
                        ${circleInnerHtml}
                    </div>
                    <span>${escapeHtmlAttr(shownCatName)}</span>
                </div>
            `;
        });
    }

    const adminCatSelect = document.getElementById("ap-cat");
    if (adminCatSelect) {
        adminCatSelect.innerHTML = "";
        categories.forEach(catObj => {
            const shownName = getDisplayCategoryName(catObj.name);
            adminCatSelect.innerHTML += `<option value="${escapeHtmlAttr(catObj.name)}">${escapeHtmlAttr(shownName)}</option>`;
        });
    }

    const catView = document.getElementById("categories-view");
    if (catView && catView.style.display !== "none") {
        const input = document.getElementById("all-cat-search-input");
        renderAllCategoriesPageGrid(input ? input.value : "");
    }
}

function getBrandHeroConfig() {
    const saved = safeJsonParse("sw_brand_hero_cfg", {});
    return {
        kicker: saved.kicker || "OUR BRANDS",
        title: saved.title || "Discover K-Beauty Brands",
        subtitle: saved.subtitle || "Your trusted Korean skincare collections in one place",
        countTemplate: saved.countTemplate || "{brands}টি ব্র্যান্ডের {products}টি প্রোডাক্ট — পছন্দের ব্র্যান্ডে ক্লিক করে সব পণ্য দেখুন"
    };
}

function applyBrandHeroTextConfig(activeBrandsCount, totalProdCount) {
    const cfg = getBrandHeroConfig();
    const kickerEl = document.getElementById("brand-hero-kicker");
    const headingEl = document.getElementById("brand-hero-heading");
    const descEl = document.getElementById("brand-hero-desc");
    const subEl = document.getElementById("brand-page-subtitle");

    if (kickerEl) kickerEl.innerText = cfg.kicker;
    if (headingEl) {
        const words = String(cfg.title || "").trim().split(/\s+/);
        if (words.length > 1) {
            const lastWord = words.pop();
            headingEl.innerHTML = `${escapeHtmlAttr(words.join(" "))} <span>${escapeHtmlAttr(lastWord)}</span>`;
        } else {
            headingEl.innerHTML = `<span>${escapeHtmlAttr(cfg.title)}</span>`;
        }
    }
    if (descEl) descEl.innerText = cfg.subtitle;

    if (subEl) {
        const bCount = typeof activeBrandsCount === "number"
            ? activeBrandsCount
            : brands.filter(b => getBrandName(b) && getBrandName(b) !== "সব ব্র্যান্ড").length;
        const pCount = typeof totalProdCount === "number"
            ? totalProdCount
            : allProducts.length;

        subEl.innerText = String(cfg.countTemplate || "")
            .replace(/\{brands\}/g, bCount)
            .replace(/\{products\}/g, pCount);
    }
}

function loadBrandHeroInputsInAdmin() {
    const cfg = getBrandHeroConfig();
    const kEl = document.getElementById("bh-kicker-input");
    const tEl = document.getElementById("bh-title-input");
    const sEl = document.getElementById("bh-sub-input");
    const cEl = document.getElementById("bh-count-tpl-input");

    if (kEl) kEl.value = cfg.kicker;
    if (tEl) tEl.value = cfg.title;
    if (sEl) sEl.value = cfg.subtitle;
    if (cEl) cEl.value = cfg.countTemplate;
}

function saveBrandHeroTextConfig() {
    const kEl = document.getElementById("bh-kicker-input");
    const tEl = document.getElementById("bh-title-input");
    const sEl = document.getElementById("bh-sub-input");
    const cEl = document.getElementById("bh-count-tpl-input");

    const updated = {
        kicker: (kEl && kEl.value.trim()) || "OUR BRANDS",
        title: (tEl && tEl.value.trim()) || "Discover K-Beauty Brands",
        subtitle: (sEl && sEl.value.trim()) || "Your trusted Korean skincare collections in one place",
        countTemplate: (cEl && cEl.value.trim()) || "{brands}টি ব্র্যান্ডের {products}টি প্রোডাক্ট — পছন্দের ব্র্যান্ডে ক্লিক করে সব পণ্য দেখুন"
    };

    safeLocalStorageSet("sw_brand_hero_cfg", updated);
    renderBrandsUI();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "ব্র্যান্ড হিরো ব্যানারের লেখা আপডেট হয়েছে!");
}

function renderBrandsUI() {
    const brandGridCards = document.getElementById("brand-grid-cards");
    if (!brandGridCards) return;
    brandGridCards.innerHTML = "";

    const activeBrands = brands.filter(b => getBrandName(b) && getBrandName(b) !== "সব ব্র্যান্ড");
    const totalBrandsCount = activeBrands.length;
    const totalProdCount = allProducts.length;

    applyBrandHeroTextConfig(totalBrandsCount, totalProdCount);

    const pillEl = document.getElementById("brand-hero-count-pill");
    if (pillEl) {
        pillEl.innerHTML = `<i class="fa-solid fa-crown"></i> ${totalBrandsCount}টি প্রিমিয়াম ব্র্যান্ড · ${totalProdCount}টি পণ্য`;
    }

    activeBrands.forEach(bItem => {
        const bName = getBrandName(bItem);
        const bImg = getBrandImg(bItem);
        const cropTransform = getCropTransformCss(getBrandCrop(bItem));
        const brandProds = allProducts.filter(p => p.brand === bName);
        const count = brandProds.length;
        const bStatus = getBrandStatus(bItem, count);
        const firstLetter = escapeHtmlAttr(bName.charAt(0).toUpperCase());
        const safeName = escapeJsSingleQuote(bName);

        const displayImg = bImg || (brandProds[0] && brandProds[0].img ? brandProds[0].img : "");
        const mediaHtml = displayImg
            ? `<img src="${escapeHtmlAttr(displayImg)}" alt="${escapeHtmlAttr(bName)}" style="transform:${cropTransform};" onerror="this.outerHTML='<div class=\\'brand-media-placeholder\\'>${firstLetter}</div>';">`
            : `<div class="brand-media-placeholder">${firstLetter}</div>`;

        let actionChipHtml = "";
        if (bStatus === "Coming Soon") {
            actionChipHtml = `<div class="brand-coming-pill">Coming Soon</div>`;
        } else if (bStatus === "Stock Out") {
            actionChipHtml = `<div class="brand-coming-pill">Stock Out</div>`;
        } else {
            actionChipHtml = `<div class="brand-explore-chip"><span>Explore</span> <i class="fa-solid fa-arrow-right"></i></div>`;
        }

        brandGridCards.innerHTML += `
            <div class="brand-card-item" onclick="selectBrandFromGrid('${safeName}')">
                <div class="brand-card-media">
                    ${mediaHtml}
                </div>
                <div class="brand-card-body">
                    <div class="brand-card-title">${escapeHtmlAttr(bName)}</div>
                    <div class="brand-card-count">${count} ${count === 1 ? "Product" : "Products"}</div>
                    ${actionChipHtml}
                </div>
            </div>
        `;
    });

    const adminBrandSelect = document.getElementById("ap-brand-select");
    if (adminBrandSelect) {
        adminBrandSelect.innerHTML = "";
        activeBrands.forEach(bItem => {
            const bName = getBrandName(bItem);
            adminBrandSelect.innerHTML += `<option value="${escapeHtmlAttr(bName)}">${escapeHtmlAttr(bName)}</option>`;
        });
    }
}

function toggleMobileMenu() {
    document.getElementById("mobile-menu-drawer").classList.toggle("active");
    document.getElementById("drawer-overlay").classList.toggle("active");
    closeCategoriesDrawerSubmenu();
}

function showBrandGridView() {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    setViewVisibility("brand-view");
    setBottomNavActive("nav-brand");
    renderBrandsUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectBrandFromGrid(b) {
    currentBrand = b;
    currentCategory = "সব";
    showShopView();
    filterProducts();
}

function toggleTermsContent() {
    const content = document.getElementById("terms-text-content");
    const arrow = document.getElementById("terms-arrow");
    content.classList.toggle("active");
    arrow.classList.toggle("fa-chevron-down");
    arrow.classList.toggle("fa-chevron-up");
}

function selectCategory(cat) {
    showShopView();
    currentCategory = cat;
    currentBrand = "সব ব্র্যান্ড";
    filterProducts();
}

function filterDirectCat(cat) {
    currentCategory = cat;
    currentBrand = "সব ব্র্যান্ড";
    filterProducts();
}

function showShopView() {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    setViewVisibility("shop-view");
    setBottomNavActive("nav-home");
    bindSearchInputListeners();
}

function showAccountView() {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    setViewVisibility("account-view");
    setBottomNavActive("nav-account");
    checkAuthUIState();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showCheckoutView() {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    setViewVisibility("checkout-view");
    applySavedAddressToCheckout();
    renderCheckoutOrderSummary();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function openProductDetails(id) {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    const prod = allProducts.find(p => p.id === id);
    if (!prod) return;
    currentDetailProduct = prod;
    currentDetailQty = 1;

    const pct = getDiscountPercent(prod);
    const flatTk = getFlatDiscountTk(prod);
    const detDiscBadge = document.getElementById("det-discount-badge");
    if (detDiscBadge) {
        if (pct > 0 && flatTk > 0) {
            detDiscBadge.style.display = "inline-flex";
            detDiscBadge.className = "flat-sar-badge";
            detDiscBadge.innerHTML = `${pct}% OFF + ৳${flatTk} ছাড়`;
        } else if (flatTk > 0) {
            detDiscBadge.style.display = "inline-flex";
            detDiscBadge.className = "flat-sar-badge";
            detDiscBadge.innerHTML = `<i class="fa-solid fa-tag"></i> ৳${flatTk} ছাড়`;
        } else if (pct > 0) {
            detDiscBadge.style.display = "inline-flex";
            detDiscBadge.className = "discount-off-badge";
            detDiscBadge.innerHTML = `${pct}% OFF`;
        } else {
            detDiscBadge.style.display = "none";
            detDiscBadge.innerHTML = "";
        }
    }

    document.getElementById("det-brand").innerText = prod.brand || "Glazed by K-Beauty";
    document.getElementById("det-title").innerHTML = formatStyledProductTitleHtml(prod);
    document.getElementById("det-price").innerHTML = formatPriceHtml(prod, 1);
    document.getElementById("det-description").innerText = prod.description || "No description available.";

    removeProductRatingUI();

    const images = [prod.img];
    if (prod.img2) images.push(prod.img2);
    if (prod.img3) images.push(prod.img3);

    document.getElementById("det-main-img").src = images[0];
    const thumbStrip = document.getElementById("det-thumb-strip");
    thumbStrip.innerHTML = "";
    images.forEach((imgUrl, idx) => {
        const safeUrl = escapeJsSingleQuote(imgUrl);
        thumbStrip.innerHTML += `
            <div class="thumb-item ${idx === 0 ? "active" : ""}" onclick="changeMainDetailImage('${safeUrl}', this)">
                <img src="${escapeHtmlAttr(imgUrl)}" alt="Thumb">
            </div>
        `;
    });

    const actionContainer = document.getElementById("det-action-container");
    const stockStatus = prod.stock || "Available";

    if (stockStatus === "Stock Out") {
        actionContainer.innerHTML = `
            <div style="width:100%; padding:12px; background:#fee2e2; color:#ef4444; border:1px solid #fecaca; border-radius:8px; text-align:center; font-weight:bold;">
                <i class="fa-solid fa-triangle-exclamation"></i> এই প্রোডাক্টটি বর্তমানে স্টক আউট (Stock Out)!
            </div>
        `;
    } else if (stockStatus === "Coming Soon") {
        actionContainer.innerHTML = `
            <div style="width:100%; padding:12px; background:#fef3c7; color:#d97706; border:1px solid #fde68a; border-radius:8px; text-align:center; font-weight:bold;">
                <i class="fa-solid fa-clock"></i> এই প্রোডাক্টটি শীঘ্রই আসছে (Coming Soon)!
            </div>
        `;
    } else {
        actionContainer.innerHTML = `
            <div class="qty-controls" style="transform: scale(1.1);">
                <button class="qty-btn" onclick="adjustDetailQty(-1)">-</button>
                <span class="qty-num" id="det-qty-num">1</span>
                <button class="qty-btn" onclick="adjustDetailQty(1)">+</button>
            </div>
            <button class="checkout-btn-pink" style="flex:1; padding: 10px;" onclick="addCurrentProductToCartFromDetails()"><i class="fa-solid fa-bag-shopping"></i> Add To Cart</button>
            <button class="checkout-btn-whatsapp" style="flex:1; padding: 10px; background:#22c55e;" onclick="buyNowFromDetails()"><i class="fa-solid fa-bolt"></i> Buy Now</button>
        `;
    }

    setViewVisibility("product-details-view");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function changeMainDetailImage(url, thumbEl) {
    document.getElementById("det-main-img").src = url;
    document.querySelectorAll(".thumb-item").forEach(el => el.classList.remove("active"));
    thumbEl.classList.add("active");
}

function adjustDetailQty(delta) {
    currentDetailQty += delta;
    if (currentDetailQty < 1) currentDetailQty = 1;
    document.getElementById("det-qty-num").innerText = currentDetailQty;
    if (currentDetailProduct) {
        document.getElementById("det-price").innerHTML = formatPriceHtml(currentDetailProduct, currentDetailQty);
    }
}

function buildCartItemFromProduct(prod, qty) {
    const unitPrice = getEffectiveUnitPrice(prod);
    return {
        ...prod,
        price: unitPrice,
        originalPrice: Math.max(0, Math.round(Number(prod && prod.price ? prod.price : 0))),
        discountPercent: getDiscountPercent(prod),
        flatDiscountTk: getFlatDiscountTk(prod),
        qty: qty
    };
}

function addCurrentProductToCartFromDetails() {
    if (enforceBannedUserGuard()) return;
    if (!currentDetailProduct || currentDetailProduct.stock !== "Available") return;
    const unitPrice = getEffectiveUnitPrice(currentDetailProduct);
    const existing = cart.find(item => item.id === currentDetailProduct.id);
    if (existing) {
        existing.qty += currentDetailQty;
        existing.price = unitPrice;
        existing.flatDiscountTk = getFlatDiscountTk(currentDetailProduct);
    } else {
        cart.push(buildCartItemFromProduct(currentDetailProduct, currentDetailQty));
    }
    updateCartUI();
    toggleCart(true);
}

function buyNowFromDetails() {
    if (enforceBannedUserGuard()) return;
    if (!currentDetailProduct || currentDetailProduct.stock !== "Available") return;
    const unitPrice = getEffectiveUnitPrice(currentDetailProduct);
    const existing = cart.find(item => item.id === currentDetailProduct.id);
    if (existing) {
        existing.qty += currentDetailQty;
        existing.price = unitPrice;
        existing.flatDiscountTk = getFlatDiscountTk(currentDetailProduct);
    } else {
        cart.push(buildCartItemFromProduct(currentDetailProduct, currentDetailQty));
    }
    updateCartUI();
    showCheckoutView();
}

function renderCheckoutOrderSummary() {
    const summaryBox = document.getElementById("checkout-order-summary-box");
    summaryBox.innerHTML = "";
    if (cart.length === 0) {
        summaryBox.innerHTML = "<p style='font-size:0.8rem; color:var(--text-muted);'>কার্টে কোনো প্রোডাক্ট নেই।</p>";
        return;
    }
    cart.forEach(item => {
        summaryBox.innerHTML += `
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px; font-size:0.82rem;">
                <img src="${escapeHtmlAttr(item.img)}" style="width:44px; height:44px; object-fit:cover; border-radius:8px; background:white; border:1px solid #fbcfe8;">
                <div style="flex:1;">
                    <div style="font-weight:700; color:#0f172a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${formatStyledProductTitleHtml(item)}</div>
                    <div style="color:#64748b; font-size:0.78rem;">${item.qty} পিস × ৳${item.price}</div>
                </div>
                <div style="font-weight:800; color:var(--pink-primary); font-size:0.9rem;">৳${item.price * item.qty}</div>
            </div>
        `;
    });
    updateCheckoutTotalSummary();
}

function updateCheckoutTotalSummary() {
    let subtotal = 0;
    cart.forEach(i => subtotal += i.price * i.qty);

    const areaEl = document.getElementById("order-delivery-area");
    const area = areaEl ? areaEl.value : "inside";
    const config = safeJsonParse("sw_config", {});
    const deliveryFee = area === "inside" ? Number(config.insideTk || 60) : Number(config.outsideTk || 120);

    document.getElementById("chk-subtotal").innerText = subtotal;
    document.getElementById("chk-delivery-fee").innerText = deliveryFee;
    document.getElementById("chk-grand-total").innerText = subtotal + (subtotal > 0 ? deliveryFee : 0);
}

function switchAccountTab(tab) {
    if (tab === "login") {
        document.getElementById("login-form-box").style.display = "block";
        document.getElementById("signup-form-box").style.display = "none";
        document.getElementById("btn-login-tab").classList.add("active");
        document.getElementById("btn-signup-tab").classList.remove("active");
    } else {
        document.getElementById("login-form-box").style.display = "none";
        document.getElementById("signup-form-box").style.display = "block";
        document.getElementById("btn-login-tab").classList.remove("active");
        document.getElementById("btn-signup-tab").classList.add("active");
    }
}

function togglePassVisibility(inputId, icon) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}

function showSuccessModal(title, message, callback = null, isError = false) {
    const circle = document.getElementById("success-icon-circle");
    const icon = document.getElementById("success-modal-icon");

    if (circle && icon) {
        if (isError) {
            circle.classList.add("error-mode");
            icon.className = "fa-solid fa-xmark";
        } else {
            circle.classList.remove("error-mode");
            icon.className = "fa-solid fa-check";
        }
    }

    document.getElementById("success-modal-title").innerText = title;
    document.getElementById("success-modal-msg").innerText = message;
    document.getElementById("custom-success-modal").classList.add("active");
    document.getElementById("modal-overlay-bg").classList.add("active");
    successCallback = callback;
}

function closeSuccessModal() {
    document.getElementById("custom-success-modal").classList.remove("active");
    document.getElementById("modal-overlay-bg").classList.remove("active");
    if (successCallback) {
        successCallback();
        successCallback = null;
    }
}

function toggleWishlist(id, event) {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    if (event) event.stopPropagation();
    const index = wishlist.indexOf(id);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(id);
    }
    safeLocalStorageSet("sw_wishlist", wishlist);
    filterProducts();
    renderWishlistGrid();
    refreshAccountCounters();
}

function getOrdersForCurrentViewer() {
    const allOrders = safeJsonParse("sw_orders", []);
    const clientKey = getUniqueClientKey();
    const loggedPhone = currentUser && currentUser.phone ? normalizeBdPhone(currentUser.phone) : "";
    const loggedUserId = currentUser && currentUser.id ? String(currentUser.id) : "";

    return allOrders.filter(ord => {
        if (!ord || typeof ord !== "object") return false;
        const ordPhone = ord.userPhone ? normalizeBdPhone(ord.userPhone) : "";
        const ordUserId = ord.userId ? String(ord.userId) : "";
        const ordClientKey = ord.clientKey ? String(ord.clientKey) : "";

        if (loggedPhone || loggedUserId) {
            if (ordPhone && loggedPhone && ordPhone === loggedPhone) return true;
            if (ordUserId && loggedUserId && ordUserId === loggedUserId) return true;
            if (!ordPhone && !ordUserId && ordClientKey && ordClientKey === clientKey) return true;
            return false;
        }

        if (ordPhone || ordUserId) return false;
        return ordClientKey === clientKey;
    });
}

function refreshAccountCounters() {
    const orders = getOrdersForCurrentViewer();
    const ordersSub = document.getElementById("tile-orders-sub");
    const wishSub = document.getElementById("tile-wishlist-sub");

    if (ordersSub) {
        ordersSub.innerText = orders.length > 0 ? `${orders.length} orders placed` : "All your orders";
    }
    if (wishSub) {
        wishSub.innerText = wishlist.length > 0 ? `${wishlist.length} favorite products` : "Favorite products";
    }
}

function backToAccountMenu() {
    const menuView = document.getElementById("my-account-menu-view");
    const subpanelBox = document.getElementById("account-subpanel-box");
    if (subpanelBox) subpanelBox.style.display = "none";
    if (menuView) menuView.style.display = "block";
    refreshAccountCounters();
}

function switchMyAccountTab(tab) {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    if (!currentUser && tab !== "wishlist" && tab !== "orders") {
        checkAuthUIState();
        return;
    }

    const menuView = document.getElementById("my-account-menu-view");
    const subpanelBox = document.getElementById("account-subpanel-box");
    const headingEl = document.getElementById("subpanel-heading");

    if (menuView) menuView.style.display = "none";
    if (subpanelBox) subpanelBox.style.display = "block";

    document.querySelectorAll(".ac-sub-pane").forEach(el => el.style.display = "none");

    const titles = {
        profile: "My Profile",
        orders: "My Orders",
        addresses: "My Address",
        wishlist: "Wishlist",
        payments: "Payment History",
        password: "Change Password",
        support: "Help & Support"
    };

    if (headingEl) headingEl.innerText = titles[tab] || "My Account";

    if (tab === "profile") {
        document.getElementById("ac-pane-profile").style.display = "block";
        document.getElementById("edit-acc-name").value = currentUser.name || "";
        document.getElementById("edit-acc-phone").value = "+88" + (currentUser.phone || "");
    } else if (tab === "orders") {
        document.getElementById("ac-pane-orders").style.display = "block";
        renderUserOrdersHistory();
    } else if (tab === "addresses") {
        document.getElementById("ac-pane-addresses").style.display = "block";
        loadSavedAddressIntoAccountForm();
    } else if (tab === "wishlist") {
        document.getElementById("ac-pane-wishlist").style.display = "block";
        renderWishlistGrid();
    } else if (tab === "payments") {
        document.getElementById("ac-pane-payments").style.display = "block";
        renderUserPaymentHistory();
    } else if (tab === "password") {
        document.getElementById("ac-pane-password").style.display = "block";
        document.getElementById("curr-acc-pass").value = "";
        document.getElementById("new-acc-pass").value = "";
    } else if (tab === "support") {
        document.getElementById("ac-pane-support").style.display = "block";
    }
}

function saveAccountDetails() {
    if (enforceBannedUserGuard()) return;
    if (!currentUser) { checkAuthUIState(); return; }
    const newName = document.getElementById("edit-acc-name").value.trim();
    if (!newName) { showSuccessModal("ত্রুটি", "নাম খালি রাখা যাবে না!", null, true); return; }
    currentUser.name = newName;
    safeLocalStorageSet("sw_logged_user", currentUser);

    let users = safeJsonParse("sw_users", []);
    users = users.map(u => {
        if (normalizeBdPhone(u.phone) === normalizeBdPhone(currentUser.phone)) u.name = newName;
        return u;
    });
    safeLocalStorageSet("sw_users", users);
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "অ্যাকাউন্ট ডিটেইলস আপডেট করা হয়েছে!", () => {
        checkAuthUIState();
    });
}

function changeUserPassword() {
    if (enforceBannedUserGuard()) return;
    if (!currentUser) { checkAuthUIState(); return; }
    const currPass = document.getElementById("curr-acc-pass").value.trim();
    const newPass = document.getElementById("new-acc-pass").value.trim();

    if (!currPass || !newPass) {
        showSuccessModal("তথ্য অসম্পূর্ণ!", "বর্তমান এবং নতুন পাসওয়ার্ড উভয়ই দিন।", null, true);
        return;
    }
    if (currPass !== currentUser.pass) {
        showSuccessModal("ভুল পাসওয়ার্ড!", "আপনার বর্তমান পাসওয়ার্ড সঠিক নয়।", null, true);
        return;
    }
    if (newPass.length < 6) {
        showSuccessModal("দুর্বল পাসওয়ার্ড!", "নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।", null, true);
        return;
    }

    currentUser.pass = newPass;
    safeLocalStorageSet("sw_logged_user", currentUser);

    let users = safeJsonParse("sw_users", []);
    users = users.map(u => {
        if (normalizeBdPhone(u.phone) === normalizeBdPhone(currentUser.phone)) {
            u.pass = newPass;
        }
        return u;
    });
    safeLocalStorageSet("sw_users", users);

    document.getElementById("curr-acc-pass").value = "";
    document.getElementById("new-acc-pass").value = "";
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!");
}

function getOrdersStatusSummary(ordersList) {
    let approved = 0, pending = 0, delivered = 0, rejected = 0;
    ordersList.forEach(ord => {
        const st = normalizeOrderStatus(ord.status);
        if (st === "Approved") approved++;
        else if (st === "Delivered") delivered++;
        else if (st === "Rejected") rejected++;
        else pending++;
    });
    return { approved, pending, delivered, rejected };
}

function resolveOrderItemImage(item) {
    if (item && typeof item.img === "string" && item.img.trim()) {
        return item.img.trim();
    }
    if (item && item.id) {
        const matchedProd = allProducts.find(p => String(p.id) === String(item.id));
        if (matchedProd && matchedProd.img) return matchedProd.img;
    }
    if (item && item.name) {
        const matchedByName = allProducts.find(
            p => String(p.name || "").trim().toLowerCase() === String(item.name || "").trim().toLowerCase()
        );
        if (matchedByName && matchedByName.img) return matchedByName.img;
    }
    return FALLBACK_IMG_URL;
}

function closeUserOrderDetailsModal() {
    const modal = document.getElementById("user-order-details-modal");
    if (modal) {
        modal.style.display = "none";
    }
}

function openUserOrderDetailsModal(orderId) {
    const allOrders = safeJsonParse("sw_orders", []);
    const ord = allOrders.find(o => String(o.id) === String(orderId));
    if (!ord) return;

    const st = normalizeOrderStatus(ord.status);
    const items = Array.isArray(ord.items) && ord.items.length ? ord.items : [];
    const itemsSubtotal = items.reduce((sum, it) => {
        const unit = Number(it.price || 0);
        const qty = Math.max(1, Number(it.qty) || 1);
        return sum + (unit * qty);
    }, 0);

    const subtotalVal = Number(ord.subtotal !== undefined ? ord.subtotal : itemsSubtotal);
    const grandTotalVal = Number(ord.total || subtotalVal);
    const deliveryFeeVal = Number(
        ord.deliveryFee !== undefined
            ? ord.deliveryFee
            : Math.max(0, grandTotalVal - subtotalVal)
    );

    let pillBg = "#fff7ed";
    let pillColor = "#c2410c";
    let pillBorder = "#fed7aa";
    if (st === "Approved") {
        pillBg = "#eff6ff";
        pillColor = "#1d4ed8";
        pillBorder = "#bfdbfe";
    } else if (st === "Delivered") {
        pillBg = "#f0fdf4";
        pillColor = "#15803d";
        pillBorder = "#bbf7d0";
    } else if (st === "Rejected") {
        pillBg = "#fef2f2";
        pillColor = "#b91c1c";
        pillBorder = "#fecaca";
    }

    const cleanPhone = normalizeBdPhone(ord.phone);
    const phoneDisplay = cleanPhone ? `+88${cleanPhone}` : (ord.phone || "N/A");
    const customerNameDisplay = getOrderCustomerName(ord) || "Customer";
    const areaText = ord.area === "inside" ? "ঢাকার ভেতরে (Inside Dhaka)" : (ord.area === "outside" ? "ঢাকার বাইরে (Outside Dhaka)" : "Cash on Delivery");

    const itemsRowsHtml = items.length
        ? items.map(it => {
            const imgUrl = resolveOrderItemImage(it);
            const qtyVal = Math.max(1, Number(it.qty) || 1);
            const unitPrice = Number(it.price || 0);
            const lineTotal = unitPrice * qtyVal;
            return `
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 0; border-bottom:1px dashed #e2e8f0; box-sizing:border-box;">
                    <img src="${escapeHtmlAttr(imgUrl)}" alt="${escapeHtmlAttr(it.name || "Product")}" onerror="this.src='${FALLBACK_IMG_URL}'" style="width:48px; height:48px; object-fit:cover; border-radius:9px; border:1px solid #fce7f3; background:#fff5f8; flex-shrink:0;">
                    <div style="flex:1; min-width:0;">
                        <div style="font-size:0.85rem; font-weight:800; color:#0f172a; line-height:1.3;">${escapeHtmlAttr(it.name || "Product")}</div>
                        <div style="font-size:0.74rem; color:#64748b; margin-top:2px;">${qtyVal} × ৳${unitPrice.toLocaleString()}</div>
                    </div>
                    <div style="font-size:0.86rem; font-weight:800; color:#0f172a; white-space:nowrap;">৳${lineTotal.toLocaleString()}</div>
                </div>
            `;
        }).join("")
        : `<div style="font-size:0.8rem; color:#64748b; padding:8px 0;">প্রোডাক্টের বিস্তারিত তথ্য নেই।</div>`;

    const rejectHtml = (st === "Rejected" && ord.rejectReason)
        ? `
            <div style="margin-top:12px; padding:10px 12px; background:#fef2f2; border:1px solid #fecaca; border-left:4px solid #dc2626; border-radius:9px; color:#991b1b; font-size:0.78rem; box-sizing:border-box;">
                <div style="font-weight:800; margin-bottom:2px;"><i class="fa-solid fa-circle-exclamation"></i> Rejection Reason</div>
                <div style="font-weight:600; color:#7f1d1d;">${escapeHtmlAttr(ord.rejectReason)}</div>
            </div>
        `
        : "";

    let modalEl = document.getElementById("user-order-details-modal");
    if (!modalEl) {
        modalEl = document.createElement("div");
        modalEl.id = "user-order-details-modal";
        modalEl.style.cssText = "position:fixed; inset:0; z-index:99999; background:rgba(15,23,42,0.55); display:none; align-items:center; justify-content:center; padding:14px; box-sizing:border-box;";
        modalEl.addEventListener("click", (ev) => {
            if (ev.target === modalEl) closeUserOrderDetailsModal();
        });
        document.body.appendChild(modalEl);
    }

    modalEl.innerHTML = `
        <div style="width:100%; max-width:440px; max-height:88vh; overflow-y:auto; background:#ffffff; border-radius:16px; border:1px solid #e2e8f0; box-shadow:0 20px 45px rgba(15,23,42,0.25); padding:16px; box-sizing:border-box;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding-bottom:10px; border-bottom:1px solid #f1f5f9;">
                <div>
                    <div style="font-size:0.68rem; font-weight:700; letter-spacing:0.5px; text-transform:uppercase; color:#94a3b8;">ORDER INFORMATION</div>
                    <div style="font-size:1.05rem; font-weight:800; color:#0f172a; margin-top:2px;">Order #${escapeHtmlAttr(ord.id)}</div>
                    <div style="font-size:0.74rem; color:#64748b; margin-top:2px;">${escapeHtmlAttr(formatReadableOrderDate(ord.date))}</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                    <span style="background:${pillBg}; color:${pillColor}; border:1px solid ${pillBorder}; border-radius:999px; padding:3px 10px; font-size:0.72rem; font-weight:700;">${st}</span>
                    <button type="button" onclick="closeUserOrderDetailsModal()" style="width:30px; height:30px; border-radius:50%; border:1px solid #e2e8f0; background:#f8fafc; color:#334155; font-size:0.9rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; justify-content:center;">✕</button>
                </div>
            </div>

            <div style="margin-top:12px; padding:11px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:11px; font-size:0.78rem; color:#0f172a; box-sizing:border-box;">
                <div style="font-weight:800; color:#334155; margin-bottom:6px;"><i class="fa-solid fa-location-dot" style="color:#e11d48;"></i> Delivery & Customer Details</div>
                <div style="margin-bottom:3px;"><b>Name:</b> ${escapeHtmlAttr(customerNameDisplay)}</div>
                <div style="margin-bottom:3px;"><b>Phone:</b> ${escapeHtmlAttr(phoneDisplay)}</div>
                <div style="margin-bottom:3px;"><b>District & Thana:</b> ${escapeHtmlAttr([ord.thana, ord.district].filter(Boolean).join(", ") || "N/A")}</div>
                <div style="margin-bottom:3px;"><b>Full Address:</b> ${escapeHtmlAttr(ord.fullAddress || "N/A")}</div>
                <div><b>Payment / Area:</b> Cash on Delivery · ${escapeHtmlAttr(areaText)}</div>
            </div>

            <div style="margin-top:12px;">
                <div style="font-size:0.8rem; font-weight:800; color:#0f172a; margin-bottom:4px;">Ordered Products (${items.length})</div>
                <div>${itemsRowsHtml}</div>
            </div>

            <div style="margin-top:12px; padding:11px; background:#fdf2f8; border:1px solid #fbcfe8; border-radius:11px; font-size:0.8rem; box-sizing:border-box;">
                <div style="display:flex; justify-content:space-between; margin-bottom:4px; color:#475569;">
                    <span>Subtotal</span>
                    <span>৳${subtotalVal.toLocaleString()}</span>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:6px; color:#475569;">
                    <span>Delivery Charge</span>
                    <span>৳${deliveryFeeVal.toLocaleString()}</span>
                </div>
                <div style="display:flex; justify-content:space-between; padding-top:6px; border-top:1px dashed #f9a8d4; font-size:0.95rem; font-weight:800; color:#be185d;">
                    <span>Total Amount</span>
                    <span>৳${grandTotalVal.toLocaleString()}</span>
                </div>
            </div>

            ${rejectHtml}

            <button type="button" onclick="closeUserOrderDetailsModal()" style="margin-top:14px; width:100%; padding:10px; border:none; border-radius:10px; background:#0f172a; color:#ffffff; font-size:0.84rem; font-weight:700; cursor:pointer;">Close Details</button>
        </div>
    `;

    modalEl.style.display = "flex";
}

function renderUserOrdersHistory() {
    const container = document.getElementById("udash-orders-list");
    const summaryStrip = document.getElementById("udash-order-summary-strip");
    const orders = getOrdersForCurrentViewer();
    if (!container) return;

    container.style.width = "100%";
    container.style.maxWidth = "100%";
    container.style.boxSizing = "border-box";

    if (summaryStrip) {
        summaryStrip.style.width = "100%";
        summaryStrip.style.maxWidth = "100%";
        summaryStrip.style.boxSizing = "border-box";
        summaryStrip.style.flex = "0 0 100%";
    }

    const counts = getOrdersStatusSummary(orders);
    if (summaryStrip) {
        summaryStrip.innerHTML = `
            <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:10px; width:100%; margin:0 0 14px 0; box-sizing:border-box;">
                <div style="background:#ffffff; border:1px solid #fed7aa; border-radius:12px; padding:12px; box-shadow:0 2px 6px rgba(15,23,42,0.04); box-sizing:border-box; min-width:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                        <span style="font-size:0.78rem; color:#d97706; font-weight:700;"><i class="fa-regular fa-clock"></i></span>
                        <span style="background:#fff7ed; color:#c2410c; border:1px solid #fed7aa; border-radius:999px; padding:2px 8px; font-size:0.7rem; font-weight:700;">Pending</span>
                    </div>
                    <div style="font-size:1.25rem; font-weight:800; color:#0f172a; line-height:1.1;">${counts.pending}</div>
                    <div style="font-size:0.72rem; color:#64748b; margin-top:3px;">Pending Orders</div>
                </div>

                <div style="background:#ffffff; border:1px solid #bae6fd; border-radius:12px; padding:12px; box-shadow:0 2px 6px rgba(15,23,42,0.04); box-sizing:border-box; min-width:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                        <span style="font-size:0.78rem; color:#0284c7; font-weight:700;"><i class="fa-regular fa-circle-check"></i></span>
                        <span style="background:#f0f9ff; color:#0369a1; border:1px solid #bae6fd; border-radius:999px; padding:2px 8px; font-size:0.7rem; font-weight:700;">Approved</span>
                    </div>
                    <div style="font-size:1.25rem; font-weight:800; color:#0f172a; line-height:1.1;">${counts.approved}</div>
                    <div style="font-size:0.72rem; color:#64748b; margin-top:3px;">Approved Orders</div>
                </div>

                <div style="background:#ffffff; border:1px solid #bbf7d0; border-radius:12px; padding:12px; box-shadow:0 2px 6px rgba(15,23,42,0.04); box-sizing:border-box; min-width:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                        <span style="font-size:0.78rem; color:#16a34a; font-weight:700;"><i class="fa-solid fa-truck-fast"></i></span>
                        <span style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; border-radius:999px; padding:2px 8px; font-size:0.7rem; font-weight:700;">Delivered</span>
                    </div>
                    <div style="font-size:1.25rem; font-weight:800; color:#0f172a; line-height:1.1;">${counts.delivered}</div>
                    <div style="font-size:0.72rem; color:#64748b; margin-top:3px;">Delivered Orders</div>
                </div>

                <div style="background:#ffffff; border:1px solid #fecaca; border-radius:12px; padding:12px; box-shadow:0 2px 6px rgba(15,23,42,0.04); box-sizing:border-box; min-width:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                        <span style="font-size:0.78rem; color:#dc2626; font-weight:700;"><i class="fa-regular fa-circle-xmark"></i></span>
                        <span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:2px 8px; font-size:0.7rem; font-weight:700;">Rejected</span>
                    </div>
                    <div style="font-size:1.25rem; font-weight:800; color:#0f172a; line-height:1.1;">${counts.rejected}</div>
                    <div style="font-size:0.72rem; color:#64748b; margin-top:3px;">Rejected Orders</div>
                </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; width:100%; margin:0 0 10px 0; padding:0 2px; box-sizing:border-box;">
                <span style="font-size:0.92rem; font-weight:800; color:#0f172a;">Order History</span>
                <span style="font-size:0.75rem; color:#64748b; font-weight:600; white-space:nowrap;">${orders.length} Total ${orders.length === 1 ? "Order" : "Orders"}</span>
            </div>
        `;
    }

    if (!orders.length) {
        container.innerHTML = "<p style='font-size:0.82rem; color:var(--text-muted); text-align:center; padding:16px; width:100%; box-sizing:border-box;'>আপনার কোনো অর্ডার নেই।</p>";
        return;
    }

    container.innerHTML = "";
    orders.forEach(ord => {
        const st = normalizeOrderStatus(ord.status);
        const items = Array.isArray(ord.items) && ord.items.length ? ord.items : [];
        const safeOrderId = escapeJsSingleQuote(ord.id);

        let pillBg = "#fff7ed";
        let pillColor = "#c2410c";
        let pillBorder = "#fed7aa";
        let noteBoxHtml = "";

        if (st === "Approved") {
            pillBg = "#eff6ff";
            pillColor = "#1d4ed8";
            pillBorder = "#bfdbfe";
            noteBoxHtml = `
                <div style="margin-top:10px; padding:8px 10px; background:#eff6ff; border:1px solid #dbeafe; border-radius:8px; color:#1d4ed8; font-size:0.76rem; font-weight:600; display:flex; align-items:center; justify-content:space-between; gap:6px; box-sizing:border-box;">
                    <span style="display:flex; align-items:center; gap:6px;"><i class="fa-regular fa-circle-check"></i><span>Your order has been approved.</span></span>
                    <span style="font-size:0.72rem; font-weight:700; text-decoration:underline;">Details →</span>
                </div>
            `;
        } else if (st === "Delivered") {
            pillBg = "#f0fdf4";
            pillColor = "#15803d";
            pillBorder = "#bbf7d0";
            noteBoxHtml = `
                <div style="margin-top:10px; padding:8px 10px; background:#f0fdf4; border:1px solid #dcfce7; border-radius:8px; color:#15803d; font-size:0.76rem; font-weight:600; display:flex; align-items:center; justify-content:space-between; gap:6px; box-sizing:border-box;">
                    <span style="display:flex; align-items:center; gap:6px;"><i class="fa-solid fa-truck-fast"></i><span>Your order has been delivered.</span></span>
                    <span style="font-size:0.72rem; font-weight:700; text-decoration:underline;">Details →</span>
                </div>
            `;
        } else if (st === "Rejected") {
            pillBg = "#fef2f2";
            pillColor = "#b91c1c";
            pillBorder = "#fecaca";
            noteBoxHtml = `
                <div style="margin-top:10px; padding:9px 11px; background:#fef2f2; border:1px solid #fecaca; border-radius:8px; color:#991b1b; font-size:0.76rem; box-sizing:border-box;">
                    <div style="font-weight:700; display:flex; align-items:center; justify-content:space-between; gap:5px; margin-bottom:2px;">
                        <span><i class="fa-solid fa-circle-exclamation"></i> Rejection Reason</span>
                        <span style="font-size:0.72rem; text-decoration:underline;">Details →</span>
                    </div>
                    <div style="font-weight:600; color:#7f1d1d;">${escapeHtmlAttr(ord.rejectReason || "অ্যাডমিন কর্তৃক রিজেক্ট করা হয়েছে")}</div>
                </div>
            `;
        } else {
            noteBoxHtml = `
                <div style="margin-top:10px; padding:8px 10px; background:#fffbeb; border:1px solid #fef3c7; border-radius:8px; color:#b45309; font-size:0.76rem; font-weight:600; display:flex; align-items:center; justify-content:space-between; gap:6px; box-sizing:border-box;">
                    <span style="display:flex; align-items:center; gap:6px;"><i class="fa-regular fa-clock"></i><span>Your order is pending review.</span></span>
                    <span style="font-size:0.72rem; font-weight:700; text-decoration:underline;">Details →</span>
                </div>
            `;
        }

        const itemsRowsHtml = items.length
            ? items.map(it => {
                const imgUrl = resolveOrderItemImage(it);
                const qtyVal = Math.max(1, Number(it.qty) || 1);
                return `
                    <div style="display:flex; align-items:center; gap:11px; padding:8px 0; border-bottom:1px dashed #f1f5f9; box-sizing:border-box;">
                        <img src="${escapeHtmlAttr(imgUrl)}" alt="${escapeHtmlAttr(it.name || "Product")}" onerror="this.src='${FALLBACK_IMG_URL}'" style="width:46px; height:46px; object-fit:cover; border-radius:9px; border:1px solid #fce7f3; background:#fff5f8; flex-shrink:0;">
                        <div style="flex:1; min-width:0;">
                            <div style="font-size:0.84rem; font-weight:800; color:#0f172a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtmlAttr(it.name || "Product")}</div>
                            <div style="font-size:0.74rem; color:#64748b; margin-top:2px;">Quantity: ${qtyVal}× · ${escapeHtmlAttr(ord.date || "")}</div>
                        </div>
                    </div>
                `;
            }).join("")
            : `
                <div style="display:flex; align-items:center; gap:11px; padding:8px 0; box-sizing:border-box;">
                    <img src="${FALLBACK_IMG_URL}" alt="Order item" style="width:46px; height:46px; object-fit:cover; border-radius:9px; border:1px solid #fce7f3; background:#fff5f8; flex-shrink:0;">
                    <div style="flex:1; min-width:0;">
                        <div style="font-size:0.84rem; font-weight:800; color:#0f172a;">Order #${ord.id}</div>
                        <div style="font-size:0.74rem; color:#64748b; margin-top:2px;">${escapeHtmlAttr(ord.date || "")}</div>
                    </div>
                </div>
            `;

        container.innerHTML += `
            <div onclick="openUserOrderDetailsModal('${safeOrderId}')" style="background:#ffffff; border:1px solid #e2e8f0; border-radius:14px; padding:13px; margin-bottom:12px; width:100%; box-shadow:0 3px 10px rgba(15,23,42,0.04); box-sizing:border-box; cursor:pointer;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:6px;">
                    <div style="min-width:0;">
                        <div style="font-size:0.66rem; font-weight:700; letter-spacing:0.5px; text-transform:uppercase; color:#94a3b8;">ORDER NUMBER</div>
                        <div style="font-size:0.95rem; font-weight:800; color:#0f172a; margin-top:1px;">#${ord.id}</div>
                    </div>
                    <span style="background:${pillBg}; color:${pillColor}; border:1px solid ${pillBorder}; border-radius:999px; padding:3px 10px; font-size:0.72rem; font-weight:700; white-space:nowrap;">${st}</span>
                </div>

                <div>${itemsRowsHtml}</div>

                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:10px; padding-top:8px;">
                    <span style="font-size:0.76rem; color:#64748b; font-weight:600;">Total Amount</span>
                    <span style="font-size:0.95rem; font-weight:800; color:${st === "Approved" ? "#be185d" : "#0f172a"};">৳${Number(ord.total || 0).toLocaleString()}</span>
                </div>

                ${noteBoxHtml}
            </div>
        `;
    });
}

function renderUserPaymentHistory() {
    const container = document.getElementById("udash-payments-list");
    if (!container) return;
    const orders = getOrdersForCurrentViewer();

    if (orders.length === 0) {
        container.innerHTML = "<p style='font-size:0.82rem; color:var(--text-muted);'>কোনো পেমেন্ট রেকর্ড পাওয়া যায়নি।</p>";
        return;
    }

    container.innerHTML = "";
    orders.forEach(ord => {
        const st = normalizeOrderStatus(ord.status);
        const payNote = st === "Delivered" ? "Paid (Cash on Delivery)" : (st === "Rejected" ? "Cancelled" : "Cash on Delivery");
        container.innerHTML += `
            <div style="background:white; border:1px solid #cbd5e1; padding:10px; border-radius:8px; margin-bottom:8px; font-size:0.8rem; display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <b>অর্ডার #${ord.id}</b><br>
                    <span style="color:var(--text-muted);">${escapeHtmlAttr(ord.date)} · ${payNote}</span>
                </div>
                <div style="font-weight:bold; color:var(--pink-primary);">৳${ord.total}</div>
            </div>
        `;
    });
}

function renderWishlistGrid() {
    const grid = document.getElementById("udash-wishlist-grid");
    if (!grid) return;
    grid.innerHTML = "";
    const likedProds = allProducts.filter(p => wishlist.includes(p.id));

    if (likedProds.length === 0) {
        grid.innerHTML = "<p style='font-size:0.82rem; color:var(--text-muted); text-align:center; padding:15px;'>আপনার উইশলিস্টে কোনো প্রোডাক্ট নেই।</p>";
        return;
    }

    likedProds.forEach(prod => {
        grid.innerHTML += `
            <div class="product-card" onclick="openProductDetails(${prod.id})" style="flex-direction:row; align-items:center; gap:10px; padding:8px;">
                <img src="${escapeHtmlAttr(prod.img)}" alt="${escapeHtmlAttr(prod.name)}" style="width:55px; height:55px; object-fit:cover; border-radius:6px; margin:0;">
                <div style="flex:1;">
                    <div class="prod-brand">${escapeHtmlAttr(prod.brand)}</div>
                    <h4 style="height:auto; margin-bottom:2px;">${formatStyledProductTitleHtml(prod)}</h4>
                    <div class="price-display-row" style="margin:0;">${formatPriceHtml(prod)}</div>
                </div>
                <button class="add-to-cart-btn" style="width:auto; padding:6px 12px; font-size:0.75rem;" onclick="event.stopPropagation(); addToCart(${prod.id})">Add</button>
            </div>
        `;
    });
}

function submitAccount(mode) {
    const users = safeJsonParse("sw_users", []);

    if (mode === "login") {
        const phone = normalizeBdPhone(document.getElementById("login-phone").value.trim());
        const pass = document.getElementById("login-pass").value.trim();
        if (!phone || !pass) { showSuccessModal("ত্রুটি!", "মোবাইল নম্বর ও পাসওয়ার্ড দিন!", null, true); return; }

        if (!isValidBdPhone(phone)) {
            showSuccessModal("ভুল মোবাইল নম্বর!", "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)।", null, true);
            return;
        }

        const user = users.find(u => normalizeBdPhone(u.phone) === phone && u.pass === pass);
        if (!user) {
            showSuccessModal("ত্রুটি!", "ভুল মোবাইল নম্বর বা পাসওয়ার্ড!", null, true);
            return;
        }
        if (user.isBanned) {
            showSuccessModal("ব্যানড!", "আপনার অ্যাকাউন্টটি ব্যান করা হয়েছে!", null, true);
            return;
        }

        user.phone = phone;
        currentUser = user;
        safeLocalStorageSet("sw_logged_user", currentUser);
        recordUserPresence(false);
        checkAuthUIState();
        applySavedAddressToCheckout();
        showSuccessModal("অভিনন্দন!", "সফলভাবে লগইন হয়েছে!", () => { showAccountView(); });
    } else {
        const name = document.getElementById("signup-name").value.trim();
        const phone = normalizeBdPhone(document.getElementById("signup-phone").value.trim());
        const pass = document.getElementById("signup-pass").value.trim();

        if (!name || !phone || pass.length < 6) {
            showSuccessModal("ত্রুটি!", "সঠিক নাম, নম্বর এবং কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন!", null, true);
            return;
        }

        if (!isValidBdPhone(phone)) {
            showSuccessModal("ভুল মোবাইল নম্বর!", "অ্যাকাউন্ট খুলতে অবশ্যই ১১ ডিজিটের মোবাইল নম্বর দিতে হবে (01XXXXXXXXX)।", null, true);
            return;
        }

        const existing = users.find(u => normalizeBdPhone(u.phone) === phone);
        if (existing) {
            showSuccessModal("সতর্কতা!", "এই মোবাইল নম্বর দিয়ে ইতিমধ্যে অ্যাকাউন্ট খোলা হয়েছে!", null, true);
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            phone,
            pass,
            isBanned: false,
            joinedDate: new Date().toLocaleDateString()
        };

        users.push(newUser);
        safeLocalStorageSet("sw_users", users);

        currentUser = newUser;
        safeLocalStorageSet("sw_logged_user", currentUser);
        recordUserPresence(false);
        checkAuthUIState();
        applySavedAddressToCheckout();
        showSuccessModal("অভিনন্দন!", "নতুন অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!", () => { showAccountView(); });
    }
}

function logoutUser() {
    recordUserPresence(true);
    currentUser = null;
    localStorage.removeItem("sw_logged_user");
    checkAuthUIState();
    applySavedAddressToCheckout();
    showSuccessModal("লগআউট", "সফলভাবে লগআউট করা হয়েছে! আবার লগইন বা নতুন অ্যাকাউন্ট করতে পারবেন।");
}

function checkAuthUIState() {
    const authBox = document.getElementById("auth-container");
    const dashCard = document.getElementById("user-dashboard-card");

    if (!currentUser) {
        if (dashCard) dashCard.style.display = "none";
        if (authBox) authBox.style.display = "block";
        switchAccountTab("login");
        return;
    }

    if (authBox) authBox.style.display = "none";
    if (dashCard) dashCard.style.display = "block";

    const welcomeTitle = document.getElementById("udash-welcome-title");
    if (welcomeTitle) {
        welcomeTitle.innerText = `Welcome, ${currentUser.name}!`;
    }

    refreshAccountCounters();
    backToAccountMenu();
}

function renderProducts(list) {
    removeProductRatingUI();
    const grid = document.getElementById("product-grid");
    const badge = document.getElementById("total-prod-badge");
    if (badge) badge.innerText = list.length + " টি পণ্য";
    if (!grid) return;
    grid.innerHTML = "";

    if (list.length === 0) {
        grid.innerHTML = "<p style='grid-column: 1/-1; text-align:center; color:#64748b; padding:25px;'>এই ফিল্টারে এখনো কোনো প্রোডাক্ট নেই।</p>";
        return;
    }
    list.forEach(prod => {
        const stockText = prod.stock || "Available";
        let leftStockBadge = "";
        if (stockText === "Stock Out") {
            leftStockBadge = `<span class="stockout-badge">Stock Out</span>`;
        } else if (stockText === "Coming Soon") {
            leftStockBadge = `<span class="comingsoon-badge">Coming Soon</span>`;
        } else {
            leftStockBadge = `<span class="available-badge"><i class="fa-solid fa-cart-shopping"></i> Available</span>`;
        }

        const pct = getDiscountPercent(prod);
        const flatTk = getFlatDiscountTk(prod);
        const newArrivalBadgeHtml = prod.isNew
            ? `<span class="new-arrival-badge"><i class="fa-solid fa-star"></i> New</span>`
            : "";

        const discTopOffset = prod.isNew ? "34px" : "10px";
        let discountBadgeHtml = "";
        if (pct > 0 && flatTk > 0) {
            discountBadgeHtml = `<span class="flat-sar-badge card-discount-right-badge" style="top:${discTopOffset};">${pct}% OFF + ৳${flatTk} ছাড়</span>`;
        } else if (flatTk > 0) {
            discountBadgeHtml = `<span class="flat-sar-badge card-discount-right-badge" style="top:${discTopOffset};">৳${flatTk} ছাড়</span>`;
        } else if (pct > 0) {
            discountBadgeHtml = `<span class="discount-off-badge card-discount-right-badge" style="top:${discTopOffset};">${pct}% OFF</span>`;
        }

        const isLiked = wishlist.includes(prod.id);
        const cartBtnHtml = stockText === "Available" ?
            `<button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${prod.id})">Add To Cart</button>` :
            `<button class="add-to-cart-btn" style="background:#94a3b8; cursor:not-allowed;" onclick="event.stopPropagation();">${escapeHtmlAttr(stockText)}</button>`;

        grid.innerHTML += `
            <div class="product-card" onclick="openProductDetails(${prod.id})">
                ${leftStockBadge}
                ${newArrivalBadgeHtml}
                ${discountBadgeHtml}
                <div class="prod-img-wrap">
                    <img src="${escapeHtmlAttr(prod.img)}" alt="${escapeHtmlAttr(prod.name)}" onerror="this.src='https://via.placeholder.com/300x300/ffffff/e83e8c?text=Product'">
                    <div class="wishlist-btn ${isLiked ? "liked" : ""}" onclick="toggleWishlist(${prod.id}, event)"><i class="fa-solid fa-heart"></i></div>
                </div>
                <div>
                    <div class="prod-brand">${escapeHtmlAttr(prod.brand || "Glazed by K-Beauty")}</div>
                    <h4>${formatStyledProductTitleHtml(prod)}</h4>
                    <div class="price-display-row">${formatPriceHtml(prod)}</div>
                </div>
                <div>
                    ${cartBtnHtml}
                </div>
            </div>
        `;
    });
}

function filterProducts() {
    const searchEl = document.getElementById("search-input");
    const query = (searchEl ? searchEl.value : "").toLowerCase().trim();

    const filtered = allProducts.filter(p => {
        const matchCat = query ? true : (currentCategory === "সব" || p.category === currentCategory);
        const matchBrand = query ? true : (currentBrand === "সব ব্র্যান্ড" || p.brand === currentBrand);
        const matchSearch = !query
            || String(p.name || "").toLowerCase().includes(query)
            || String(p.brand || "").toLowerCase().includes(query)
            || String(p.category || "").toLowerCase().includes(query)
            || getDisplayCategoryName(p.category).toLowerCase().includes(query)
            || String(p.description || "").toLowerCase().includes(query);
        return matchCat && matchBrand && matchSearch;
    });

    const titleEl = document.getElementById("current-cat-title");
    if (titleEl) {
        if (query) {
            titleEl.innerText = `"${searchEl.value.trim()}" এর সার্চ রেজাল্ট`;
        } else if (currentBrand !== "সব ব্র্যান্ড") {
            titleEl.innerText = currentBrand + " ব্র্যান্ড কালেকশন";
        } else {
            const shownCat = getDisplayCategoryName(currentCategory);
            titleEl.innerText = currentCategory === "সব"
                ? (isEnglishSiteActive() ? "All Products" : "সব প্রোডাক্ট")
                : shownCat + (isEnglishSiteActive() ? " Collection" : " কালেকশন");
        }
    }

    const badge = document.getElementById("total-prod-badge");
    if (badge) {
        badge.innerText = isEnglishSiteActive() ? `${filtered.length} Items` : `${filtered.length} টি পণ্য`;
    }

    renderProducts(filtered);
}

function addToCart(id) {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    const prod = allProducts.find(p => p.id === id);
    if (!prod || prod.stock !== "Available") return;
    const unitPrice = getEffectiveUnitPrice(prod);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
        existing.price = unitPrice;
        existing.flatDiscountTk = getFlatDiscountTk(prod);
    } else {
        cart.push(buildCartItemFromProduct(prod, 1));
    }
    updateCartUI();
    toggleCart(true);
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) { cart = cart.filter(i => i.id !== id); }
    }
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    safeLocalStorageSet("sw_cart", cart);
    const cartItems = document.getElementById("cart-items");
    let totalCount = 0, totalPrice = 0;
    cartItems.innerHTML = "";
    if (cart.length === 0) {
        cartItems.innerHTML = "<p class='empty-msg' style='text-align:center; color:#64748b; padding:30px;'>কার্টে এখনো কোনো প্রোডাক্ট নেই।</p>";
    } else {
        cart.forEach(item => {
            totalCount += item.qty;
            totalPrice += item.price * item.qty;
            cartItems.innerHTML += `
                <div class="cart-item-card">
                    <img src="${escapeHtmlAttr(item.img)}" alt="${escapeHtmlAttr(item.name)}">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${formatStyledProductTitleHtml(item)}</div>
                        <div class="cart-item-price">৳${item.price}</div>
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                            <span class="qty-num">${item.qty}</span>
                            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="remove-cart-btn" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            `;
        });
    }
    document.getElementById("cart-count").innerText = totalCount;
    document.getElementById("cart-total").innerText = totalPrice;
}

function toggleCart(forceOpen = null) {
    const sidebar = document.getElementById("cart-sidebar");
    if (!sidebar) return;
    if (forceOpen === true) sidebar.classList.add("active");
    else if (forceOpen === false) sidebar.classList.remove("active");
    else sidebar.classList.toggle("active");
}

function proceedToCheckout() {
    if (enforceBannedUserGuard()) return;
    if (cart.length === 0) { showSuccessModal("সতর্কতা!", "আগে কার্টে প্রোডাক্ট যোগ করুন!", null, true); return; }
    toggleCart(false);
    showCheckoutView();
}

function getNextSerialOrderId(existingOrders) {
    let savedSerial = Number(localStorage.getItem("sw_order_serial") || 0);
    if (savedSerial < START_ORDER_SERIAL - 1 || savedSerial > MAX_SAFE_SERIAL) {
        savedSerial = START_ORDER_SERIAL - 1;
    }

    let maxSerial = savedSerial;
    existingOrders.forEach(o => {
        const numId = Number(o.id);
        if (Number.isInteger(numId) && numId >= START_ORDER_SERIAL && numId <= MAX_SAFE_SERIAL && numId > maxSerial) {
            maxSerial = numId;
        }
    });

    const nextSerial = maxSerial + 1;
    safeLocalStorageSet("sw_order_serial", String(nextSerial));
    return nextSerial;
}

function formatReadableOrderDate(rawDate) {
    const parsed = rawDate ? new Date(rawDate) : new Date();
    if (!Number.isNaN(parsed.getTime())) {
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const day = String(parsed.getDate()).padStart(2, "0");
        const mon = months[parsed.getMonth()];
        const year = parsed.getFullYear();
        const hh = String(parsed.getHours()).padStart(2, "0");
        const mm = String(parsed.getMinutes()).padStart(2, "0");
        const ss = String(parsed.getSeconds()).padStart(2, "0");
        return `${day} ${mon} ${year} · ${hh}:${mm}:${ss}`;
    }
    return String(rawDate || "");
}

function formatSlashOrderDate(rawDate) {
    const parsed = rawDate ? new Date(rawDate) : new Date();
    if (!Number.isNaN(parsed.getTime())) {
        const dd = String(parsed.getDate()).padStart(2, "0");
        const mm = String(parsed.getMonth() + 1).padStart(2, "0");
        const yyyy = parsed.getFullYear();
        const hh = String(parsed.getHours()).padStart(2, "0");
        const min = String(parsed.getMinutes()).padStart(2, "0");
        const ss = String(parsed.getSeconds()).padStart(2, "0");
        return `${dd}/${mm}/${yyyy} · ${hh}:${min}:${ss}`;
    }
    return String(rawDate || "");
}

function finalizeAppOrder() {
    if (enforceBannedUserGuard()) return;

    const nameInput = getCheckoutCustomerNameInput();
    const customerName = nameInput ? nameInput.value.trim() : "";

    const district = document.getElementById("order-district").value.trim();
    const thana = document.getElementById("order-thana").value.trim();
    const fullAddress = document.getElementById("order-full-address").value.trim();
    const phone = normalizeBdPhone(document.getElementById("order-phone").value.trim());
    const area = document.getElementById("order-delivery-area").value;

    if (!customerName) {
        showSuccessModal("নাম আবশ্যক!", "অর্ডার কনফার্ম করার আগে অবশ্যই আপনার নাম লিখুন।", () => {
            if (nameInput) nameInput.focus();
        }, true);
        return;
    }

    if (!district || !thana || !fullAddress || !phone) {
        showSuccessModal("তথ্য অসম্পূর্ণ!", "অর্ডার কনফার্ম করার আগে অবশ্যই জেলা, থানা, সম্পূর্ণ ঠিকানা ও মোবাইল নম্বর পূরণ করুন।", null, true);
        return;
    }

    if (!isValidBdPhone(phone)) {
        showSuccessModal("ভুল মোবাইল নম্বর!", "অর্ডার কনফার্ম করতে অবশ্যই ১১ ডিজিটের মোবাইল নম্বর দিতে হবে (01XXXXXXXXX)।", null, true);
        return;
    }

    let subtotal = 0, totalCost = 0;
    cart.forEach(item => {
        subtotal += item.price * item.qty;
        totalCost += (item.cost || 0) * item.qty;
    });

    const config = safeJsonParse("sw_config", {});
    const deliveryFee = area === "inside" ? Number(config.insideTk || 60) : Number(config.outsideTk || 120);
    const grandTotal = subtotal + deliveryFee;

    const orders = safeJsonParse("sw_orders", []);
    const serialId = getNextSerialOrderId(orders);
    const clientKey = getUniqueClientKey();
    const uniqueOrderCode = `${clientKey.slice(-6).toUpperCase()}-${serialId}-${Math.floor(100 + Math.random() * 900)}`;

    const viewerPhone = currentUser && currentUser.phone ? normalizeBdPhone(currentUser.phone) : "";
    const viewerUserId = currentUser && currentUser.id ? String(currentUser.id) : "";

    const newOrder = {
        id: serialId,
        orderCode: uniqueOrderCode,
        clientKey: clientKey,
        userId: viewerUserId,
        userPhone: viewerPhone,
        customerName: customerName,
        date: new Date().toLocaleString(),
        district, thana, fullAddress, phone, area,
        items: [...cart],
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: grandTotal,
        profit: subtotal - totalCost,
        status: "Pending",
        rejectReason: ""
    };

    orders.unshift(newOrder);
    safeLocalStorageSet("sw_orders", orders);

    cart = [];
    updateCartUI();
    applySavedAddressToCheckout();
    refreshAccountCounters();
    showSuccessModal(
        "অর্ডার কনফার্ম হয়েছে!",
        "আপনার অর্ডারটি সফলভাবে কনফার্ম হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।",
        () => { showShopView(); },
        false
    );
}

function orderViaWhatsApp() {
    if (cart.length === 0) { showSuccessModal("সতর্কতা!", "আগে কার্টে প্রোডাক্ট যোগ করুন!", null, true); return; }
    const config = safeJsonParse("sw_config", {});
    const phone = (config.phone || "8801339885546").replace(/[^0-9]/g, "");
    const nameInput = getCheckoutCustomerNameInput();
    const cName = (nameInput && nameInput.value.trim()) || "";
    let text = "আসসালামু আলাইকুম! আমি নিচের প্রোডাক্টগুলো অর্ডার করতে চাই:\n\n";
    if (cName) text += `নাম: ${cName}\n\n`;
    let total = 0;
    cart.forEach((item, i) => {
        text += `${i + 1}. ${item.name} (${item.qty} পিস) - ৳${item.price * item.qty}\n`;
        total += item.price * item.qty;
    });
    text += `\nমোট বিল: ৳${total}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
}

function openSupportLink(type) {
    const soc = safeJsonParse("sw_social", {});
    const config = safeJsonParse("sw_config", {});
    const hotPhone = (config.phone || "8801339885546").replace(/[^0-9]/g, "");

    if (type === "wa") {
        const customWa = (soc.supportWa || soc.wa || "").trim();
        window.open(customWa || `https://wa.me/${hotPhone}?text=${encodeURIComponent("আসসালামু আলাইকুম! সাপোর্ট প্রয়োজন।")}`, "_blank");
    } else if (type === "messenger") {
        const customMsg = (soc.supportMessenger || soc.messenger || "").trim();
        window.open(customMsg || "https://m.me", "_blank");
    }
}

function openSocialLink(type) {
    const soc = safeJsonParse("sw_social", {
        fb: "https://facebook.com",
        wa: "https://wa.me/8801339885546",
        messenger: "https://m.me"
    });
    window.open(soc[type] || "https://facebook.com", "_blank");
}

function triggerAdminSecret() {
    secretClicks++;
    if (secretClicks >= 5) {
        closeDrawerIfOpen();
        document.getElementById("admin-login-modal").classList.add("active");
        document.getElementById("admin-secret-pass").value = "";
        secretClicks = 0;
    }
}

function closeAdminModal() {
    document.getElementById("admin-login-modal").classList.remove("active");
}

function verifyAdminPassword() {
    const config = safeJsonParse("sw_config", {});
    const pass = String(config.password || DEFAULT_ADMIN_PASS).trim();
    const entered = String(document.getElementById("admin-secret-pass").value || "").trim();
    if (entered === pass || entered === DEFAULT_ADMIN_PASS) {
        if (!config.password) {
            config.password = DEFAULT_ADMIN_PASS;
            safeLocalStorageSet("sw_config", config);
        }
        closeAdminModal();
        openInlineAdmin();
    } else {
        showSuccessModal("ত্রুটি!", "ভুল পাসওয়ার্ড দিয়েছেন!", null, true);
    }
}

const adminSectionTitles = {
    "tab-overview": "Overview",
    "tab-orders": "Orders",
    "tab-products": "Products",
    "tab-categories": "Categories",
    "tab-brands": "Brands",
    "tab-discount": "Discount",
    "tab-reports": "Reports",
    "tab-users": "Users",
    "tab-activity": "Activity",
    "tab-language": "Language",
    "tab-settings": "Settings"
};

function backToAdminControlCenter() {
    const ccMenu = document.getElementById("admin-control-center-menu");
    const detailWrap = document.getElementById("admin-section-detail-wrap");
    if (ccMenu) ccMenu.style.display = "block";
    if (detailWrap) detailWrap.style.display = "none";
    document.querySelectorAll(".dash-tab-content").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".dash-tab-btn").forEach(el => el.classList.remove("active"));
    renderAdminDashboardData();
}

function ensureApprovedFilterPillExists() {
    const pillsContainer = document.querySelector(".order-filter-pills, .ord-pills-wrap, .orders-filter-bar");
    if (!pillsContainer) return;

    const alreadyHasApproved = Array.from(pillsContainer.querySelectorAll("button, .ord-pill-btn"))
        .some(el => String(el.innerText || el.getAttribute("data-filter") || "").trim().toLowerCase() === "approved");

    if (!alreadyHasApproved) {
        const refBtn = pillsContainer.querySelector("button, .ord-pill-btn");
        const approvedBtn = document.createElement("button");
        approvedBtn.type = "button";
        approvedBtn.className = refBtn ? refBtn.className.replace("active", "").trim() : "ord-pill-btn";
        approvedBtn.setAttribute("data-filter", "Approved");
        approvedBtn.innerText = "Approved";
        approvedBtn.onclick = function () { setAdminOrderFilter("Approved", this); };

        const pendingBtn = Array.from(pillsContainer.querySelectorAll("button, .ord-pill-btn"))
            .find(el => String(el.innerText || el.getAttribute("data-filter") || "").trim().toLowerCase() === "pending");

        if (pendingBtn && pendingBtn.nextSibling) {
            pillsContainer.insertBefore(approvedBtn, pendingBtn.nextSibling);
        } else {
            pillsContainer.appendChild(approvedBtn);
        }
    }
}

function syncOrderFilterPillsUI() {
    ensureApprovedFilterPillExists();
    document.querySelectorAll(".ord-pill-btn, .order-filter-pills button").forEach(btn => {
        const txt = String(btn.innerText || btn.getAttribute("data-filter") || "").trim().toLowerCase();
        const target = String(currentAdminOrderFilter || "Pending").trim().toLowerCase();
        if (txt === target || txt.includes(target)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

function openAdminControlSection(tabId) {
    ensureExtraAdminHelpersExist();
    const ccMenu = document.getElementById("admin-control-center-menu");
    const detailWrap = document.getElementById("admin-section-detail-wrap");
    const titleEl = document.getElementById("admin-active-section-title");

    if (ccMenu) ccMenu.style.display = "none";
    if (detailWrap) detailWrap.style.display = "block";
    if (titleEl) titleEl.innerText = adminSectionTitles[tabId] || "Control Section";

    if (tabId === "tab-orders") {
        currentAdminOrderFilter = "Pending";
        syncOrderFilterPillsUI();
    }

    document.querySelectorAll(".dash-tab-content").forEach(el => el.classList.remove("active"));
    const targetPane = document.getElementById(tabId);
    if (targetPane) targetPane.classList.add("active");

    renderAdminDashboardData();
}

function openInlineAdmin() {
    ensureExtraAdminHelpersExist();
    document.getElementById("inline-admin-dashboard").style.display = "flex";
    document.getElementById("dash-overlay").classList.add("active");
    backToAdminControlCenter();
    renderAdminDashboardData();
}

function closeInlineAdmin() {
    document.getElementById("inline-admin-dashboard").style.display = "none";
    document.getElementById("dash-overlay").classList.remove("active");
    renderCategoriesUI();
    filterProducts();
}

function switchDashTab(evt, tabId) {
    ensureExtraAdminHelpersExist();
    document.querySelectorAll(".dash-tab-content").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".dash-tab-btn").forEach(el => el.classList.remove("active"));
    const targetPane = document.getElementById(tabId);
    if (targetPane) targetPane.classList.add("active");
    if (evt && evt.currentTarget) evt.currentTarget.classList.add("active");
    if (tabId === "tab-orders") {
        currentAdminOrderFilter = "Pending";
        syncOrderFilterPillsUI();
    }
    if (["tab-overview", "tab-orders", "tab-products", "tab-categories", "tab-reports", "tab-discount", "tab-users", "tab-activity"].includes(tabId)) {
        renderAdminDashboardData();
    }
}

function setAdminOrderFilter(filterName, btnEl) {
    currentAdminOrderFilter = filterName || "Pending";
    document.querySelectorAll(".ord-pill-btn, .order-filter-pills button").forEach(b => b.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    else syncOrderFilterPillsUI();
    renderAdminOrdersSection();
}

function toggleOrderStatusEditor(orderId) {
    editingOrderStatusMap[orderId] = !editingOrderStatusMap[orderId];
    renderAdminOrdersSection();
}

function openRejectReasonBox(orderId) {
    pendingRejectOrderId = orderId;
    renderAdminOrdersSection();
    setTimeout(() => {
        const inp = document.getElementById(`reject-reason-input-${orderId}`);
        if (inp) inp.focus();
    }, 30);
}

function cancelRejectReasonBox(orderId) {
    if (pendingRejectOrderId === orderId) {
        pendingRejectOrderId = null;
    }
    renderAdminOrdersSection();
}

function confirmRejectWithReason(orderId) {
    const inp = document.getElementById(`reject-reason-input-${orderId}`);
    const reasonText = inp ? inp.value.trim() : "";
    if (!reasonText) {
        showSuccessModal("কারণ লিখুন!", "অর্ডার Reject করার আগে কারণ (Reason) লিখুন।", null, true);
        return;
    }
    pendingRejectOrderId = null;
    editingOrderStatusMap[orderId] = false;
    updateOrderStatus(orderId, "Rejected", reasonText);
}

function renderAdminOrdersSection() {
    const ordersContainer = document.getElementById("admin-orders-container");
    if (!ordersContainer) return;

    syncOrderFilterPillsUI();
    const orders = safeJsonParse("sw_orders", []);
    const searchInput = document.getElementById("admin-order-search-input");
    const q = (searchInput ? searchInput.value : "").toLowerCase().trim();

    const filtered = orders.filter(ord => {
        const st = normalizeOrderStatus(ord.status);
        const matchesFilter = currentAdminOrderFilter === "All" || st === currentAdminOrderFilter;
        if (!matchesFilter) return false;

        if (!q) return true;
        const idStr = String(ord.id || "").toLowerCase();
        const codeStr = String(ord.orderCode || "").toLowerCase();
        const custNameStr = getOrderCustomerName(ord).toLowerCase();
        const phoneStr = String(ord.phone || "").toLowerCase();
        const distStr = String(ord.district || "").toLowerCase();
        const thanaStr = String(ord.thana || "").toLowerCase();
        const addrStr = String(ord.fullAddress || "").toLowerCase();
        const reasonStr = String(ord.rejectReason || "").toLowerCase();
        const itemsMatch = (ord.items || []).some(it => String(it.name || "").toLowerCase().includes(q));

        return idStr.includes(q) || codeStr.includes(q) || custNameStr.includes(q) ||
               phoneStr.includes(q) || distStr.includes(q) || thanaStr.includes(q) ||
               addrStr.includes(q) || reasonStr.includes(q) || itemsMatch;
    });

    if (filtered.length === 0) {
        const emptyLabel = currentAdminOrderFilter === "Pending"
            ? "কোনো Pending অর্ডার নেই।"
            : `কোনো ${currentAdminOrderFilter} অর্ডার পাওয়া যায়নি।`;
        ordersContainer.innerHTML = `<div class='modern-order-card' style='text-align:center; color:#64748b; font-size:0.85rem;'>${emptyLabel}</div>`;
        return;
    }

    ordersContainer.innerHTML = "";
    filtered.forEach(ord => {
        const st = normalizeOrderStatus(ord.status);
        let badgeClass = "st-badge-pending";
        if (st === "Rejected") badgeClass = "st-badge-rejected";
        else if (st === "Approved") badgeClass = "st-badge-approved";
        else if (st === "Delivered") badgeClass = "st-badge-delivered";

        const niceDate = formatReadableOrderDate(ord.date);
        const customerName = getOrderCustomerName(ord) || "N/A";
        const cleanPhone = normalizeBdPhone(ord.phone);
        const phoneDisplay = cleanPhone ? `+88${cleanPhone}` : (ord.phone || "N/A");
        const locationLine = [ord.thana, ord.district].filter(Boolean).join(", ") || "N/A";
        const itemsText = (ord.items || []).map(it => `${escapeHtmlAttr(it.name)} (${it.qty}x)`).join(", ") || "N/A";

        const stickerPreviewText = escapeHtmlAttr(buildParcelStickerText(ord));

        const isFinalized = (st === "Approved" || st === "Rejected" || st === "Delivered");
        const isEditingStatus = Boolean(editingOrderStatusMap[ord.id]);
        const isAskingRejectReason = (pendingRejectOrderId === ord.id);

        const reasonBoxHtml = isAskingRejectReason ? `
            <div style="margin-top:10px; padding:10px; background:#fff1f2; border:1px solid #fecdd3; border-radius:10px;">
                <div style="font-size:0.78rem; font-weight:700; color:#9f1239; margin-bottom:6px;">
                    <i class="fa-solid fa-circle-exclamation"></i> কেন Reject করছেন? (কারণ লিখুন)
                </div>
                <input type="text" id="reject-reason-input-${ord.id}" value="${escapeHtmlAttr(ord.rejectReason || "")}" placeholder="যেমন: স্টক শেষ / ফোন রিসিভ করেনি..." style="width:100%; padding:8px 10px; border:1px solid #fda4af; border-radius:8px; font-size:0.82rem; margin-bottom:8px; background:#fff;">
                <div style="display:flex; gap:8px;">
                    <button type="button" class="ord-act-btn btn-ord-reject" style="flex:1; padding:7px 10px;" onclick="confirmRejectWithReason(${ord.id})">
                        <i class="fa-solid fa-check"></i> Reject Confirm
                    </button>
                    <button type="button" style="background:#e2e8f0; color:#334155; border:none; border-radius:8px; padding:7px 12px; font-size:0.78rem; font-weight:700; cursor:pointer;" onclick="cancelRejectReasonBox(${ord.id})">
                        বাতিল
                    </button>
                </div>
            </div>
        ` : "";

        const highlightedReasonHtml = (st === "Rejected" && ord.rejectReason) ? `
            <div style="margin-top:10px; padding:9px 11px; background:#fef2f2; border:1px solid #fca5a5; border-left:4px solid #dc2626; border-radius:8px;">
                <div style="font-size:0.72rem; font-weight:800; color:#991b1b; text-transform:uppercase; letter-spacing:0.3px;">
                    <i class="fa-solid fa-triangle-exclamation"></i> Reject Reason
                </div>
                <div style="font-size:0.83rem; font-weight:700; color:#7f1d1d; margin-top:2px;">
                    ${escapeHtmlAttr(ord.rejectReason)}
                </div>
            </div>
        ` : "";

        let manageSectionHtml = "";
        if (!isFinalized) {
            manageSectionHtml = `
                <div class="order-manage-title">Manage Order</div>
                <div class="order-manage-grid">
                    <button type="button" class="ord-act-btn btn-ord-approve" onclick="updateOrderStatus(${ord.id}, 'Approved')">
                        <i class="fa-solid fa-check"></i> Approve
                    </button>
                    <button type="button" class="ord-act-btn btn-ord-delivered" onclick="updateOrderStatus(${ord.id}, 'Delivered')">
                        <i class="fa-solid fa-truck-fast"></i> Delivered
                    </button>
                    <button type="button" class="ord-act-btn btn-ord-reject" onclick="openRejectReasonBox(${ord.id})">
                        <i class="fa-solid fa-xmark"></i> Reject
                    </button>
                    <button type="button" class="ord-act-btn btn-ord-delete" onclick="deleteOrder(${ord.id})">
                        <i class="fa-solid fa-trash-can"></i> Delete
                    </button>
                </div>
                ${reasonBoxHtml}
            `;
        } else {
            const renamePanelHtml = isEditingStatus ? `
                <div style="margin-top:8px; padding:9px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:9px;">
                    <div style="font-size:0.76rem; font-weight:700; color:#334155; margin-bottom:7px;">স্ট্যাটাস পরিবর্তন করুন:</div>
                    <div style="display:flex; flex-wrap:wrap; gap:6px;">
                        <button type="button" class="ord-act-btn" style="background:#f59e0b; color:#fff; padding:6px 10px; font-size:0.75rem;" onclick="updateOrderStatus(${ord.id}, 'Pending')">
                            Pending
                        </button>
                        <button type="button" class="ord-act-btn btn-ord-approve" style="padding:6px 10px; font-size:0.75rem;" onclick="updateOrderStatus(${ord.id}, 'Approved')">
                            Approve
                        </button>
                        <button type="button" class="ord-act-btn btn-ord-delivered" style="padding:6px 10px; font-size:0.75rem;" onclick="updateOrderStatus(${ord.id}, 'Delivered')">
                            Delivered
                        </button>
                        <button type="button" class="ord-act-btn btn-ord-reject" style="padding:6px 10px; font-size:0.75rem;" onclick="openRejectReasonBox(${ord.id})">
                            Reject
                        </button>
                    </div>
                    ${reasonBoxHtml}
                </div>
            ` : "";

            manageSectionHtml = `
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:10px; padding-top:8px; border-top:1px dashed #e2e8f0;">
                    <button type="button" style="background:#f1f5f9; color:#0f172a; border:1px solid #cbd5e1; border-radius:7px; padding:5px 10px; font-size:0.75rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:5px;" onclick="toggleOrderStatusEditor(${ord.id})">
                        <i class="fa-solid fa-pen"></i> ${isEditingStatus ? "Close" : "Edit Status"}
                    </button>
                    <button type="button" style="background:#fee2e2; color:#b91c1c; border:1px solid #fecaca; border-radius:7px; padding:5px 10px; font-size:0.75rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:5px;" onclick="deleteOrder(${ord.id})">
                        <i class="fa-solid fa-trash-can"></i> Delete
                    </button>
                </div>
                ${renamePanelHtml}
            `;
        }

        ordersContainer.innerHTML += `
            <div class="modern-order-card">
                <div class="order-card-top">
                    <div class="order-card-id">Order #${ord.id}</div>
                    <span class="order-status-pill ${badgeClass}">${st}</span>
                </div>
                <div class="order-card-date">${niceDate}</div>

                <div class="order-cust-block">
                    <div class="order-cust-avatar"><i class="fa-regular fa-user"></i></div>
                    <div>
                        <div class="order-cust-title">Customer Information</div>
                        <div class="order-cust-name" style="font-weight:700; color:#0f172a; font-size:0.84rem;">Name: ${escapeHtmlAttr(customerName)}</div>
                        <div class="order-cust-phone">${escapeHtmlAttr(phoneDisplay)}</div>
                        <div class="order-cust-loc">${escapeHtmlAttr(locationLine)}</div>
                    </div>
                </div>

                <div class="order-inner-panel">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:5px;">
                        <div class="order-addr-label" style="margin:0;">Parcel Sticker Address</div>
                        <button type="button" style="background:#0f172a; color:#fff; border:none; border-radius:6px; padding:4px 9px; font-size:0.72rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:4px;" onclick="copyParcelSticker(${ord.id}, this)">
                            <i class="fa-regular fa-copy"></i> Copy
                        </button>
                    </div>
                    <pre style="margin:0 0 8px 0; padding:8px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:7px; font-family:inherit; font-size:0.78rem; line-height:1.45; color:#0f172a; white-space:pre-line;">${stickerPreviewText}</pre>
                    <div class="order-items-row">
                        <div class="order-items-list">${itemsText}</div>
                        <div class="order-total-pink">৳${ord.total}</div>
                    </div>
                    ${highlightedReasonHtml}
                </div>

                ${manageSectionHtml}
            </div>
        `;
    });
}

function renderAdminProductListSection() {
    removeProductRatingUI();
    const pBox = document.getElementById("admin-product-list-box");
    const totalEl = document.getElementById("admin-prod-total-count");
    const availEl = document.getElementById("admin-prod-avail-count");
    if (!pBox) return;

    const availCount = allProducts.filter(p => (p.stock || "Available") === "Available").length;
    if (totalEl) totalEl.innerText = formatTwoDigitCount(allProducts.length);
    if (availEl) availEl.innerText = formatTwoDigitCount(availCount);

    const searchInput = document.getElementById("admin-prod-search-input");
    const q = (searchInput ? searchInput.value : "").toLowerCase().trim();

    const filtered = allProducts.filter(p => {
        if (!q) return true;
        return String(p.name || "").toLowerCase().includes(q) ||
               String(p.brand || "").toLowerCase().includes(q) ||
               String(p.category || "").toLowerCase().includes(q) ||
               String(p.stock || "").toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
        pBox.innerHTML = "<div class='modern-admin-prod-card' style='text-align:center; color:#64748b; font-size:0.85rem;'>কোনো প্রোডাক্ট পাওয়া যায়নি।</div>";
        return;
    }

    pBox.innerHTML = "";
    filtered.forEach(p => {
        const stVal = p.stock || "Available";
        let stPillClass = "m-st-available";
        if (stVal === "Coming Soon") stPillClass = "m-st-coming";
        else if (stVal === "Stock Out") stPillClass = "m-st-stockout";

        const savedUnit = getSavedAmountPerUnit(p);
        const effPrice = getEffectiveUnitPrice(p);
        const curStyleKey = normalizeTitleStyleKey(p.titleStyle);

        const styleOptsHtml = Object.entries(PRODUCT_TITLE_STYLES)
            .map(([val, cfg]) => `<option value="${escapeHtmlAttr(val)}" ${curStyleKey === val ? "selected" : ""}>${escapeHtmlAttr(cfg.label)}</option>`)
            .join("");

        pBox.innerHTML += `
            <div class="modern-admin-prod-card">
                <div class="m-prod-top" style="display:flex; align-items:center; gap:10px;">
                    ${p.img ? `<img src="${escapeHtmlAttr(p.img)}" alt="${escapeHtmlAttr(p.name)}" loading="lazy" onerror="this.style.display='none'" style="width:68px; height:68px; min-width:68px; object-fit:contain; border:1px solid #f1f5f9; border-radius:12px; background:#fff; padding:3px; box-sizing:border-box;">` : ""}
                    <input type="text" id="prod-name-${p.id}" value="${escapeHtmlAttr(p.name)}" class="m-prod-name-input" title="নাম এডিট করুন" style="flex:1; min-width:0;">
                    <span class="m-prod-status-pill ${stPillClass}">${stVal}</span>
                </div>

                <div style="margin-top:6px; display:flex; align-items:center; flex-wrap:wrap; gap:6px; font-size:0.75rem; color:#475569;">
                    <span>Font Style:</span>
                    <select id="prod-style-${p.id}" style="padding:4px 7px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.75rem; font-weight:700; background:#fff; color:#0f172a;">
                        ${styleOptsHtml}
                    </select>
                </div>

                <div class="m-prod-mid">
                    <div class="m-prod-price-wrap">
                        <span>৳</span>
                        <input type="number" id="prod-price-${p.id}" value="${p.price}" class="m-prod-price-input" title="দাম এডিট করুন">
                        ${savedUnit > 0 ? `<small style="font-size:0.75rem; color:#be185d; font-weight:700;">(চালু: ৳${effPrice}, ছাড় ৳${savedUnit})</small>` : ""}
                    </div>
                    <div class="m-prod-actions">
                        <button type="button" class="m-btn-save" onclick="updateAdminProduct(${p.id})">Save</button>
                        <button type="button" class="m-btn-del" onclick="deleteAdminProduct(${p.id})">Delete</button>
                    </div>
                </div>

                <div class="m-prod-bottom">
                    <label class="m-prod-new-label">
                        <input type="checkbox" id="prod-isnew-${p.id}" ${p.isNew ? "checked" : ""}>
                        <span><i class="fa-regular fa-star" style="color:#e11d48;"></i> New Arrival option</span>
                    </label>
                    <select id="prod-stock-${p.id}" class="m-prod-status-select">
                        <option value="Available" ${stVal === "Available" ? "selected" : ""}>Available</option>
                        <option value="Stock Out" ${stVal === "Stock Out" ? "selected" : ""}>Stock Out</option>
                        <option value="Coming Soon" ${stVal === "Coming Soon" ? "selected" : ""}>Coming Soon</option>
                    </select>
                </div>
            </div>
        `;
    });
}

function applyDiscountToAllProducts() {
    const inputEl = document.getElementById("all-discount-percent-input");
    const rawPct = Number(inputEl ? inputEl.value : 0);
    if (!Number.isFinite(rawPct) || rawPct < 0 || rawPct >= 100) {
        showSuccessModal("ভুল পার্সেন্টেজ!", "০ থেকে ৯৯ এর মধ্যে সঠিক ডিসকাউন্ট পার্সেন্টেজ দিন।", null, true);
        return;
    }

    const cleanPct = Math.round(rawPct);
    allProducts = allProducts.map(p => ({ ...p, discountPercent: cleanPct }));
    safeLocalStorageSet("sw_products", allProducts);
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", cleanPct > 0 ? `সব প্রোডাক্টে ${cleanPct}% ডিসকাউন্ট চালু করা হয়েছে!` : "সব প্রোডাক্টের পার্সেন্টেজ ডিসকাউন্ট রিমুভ করা হয়েছে!");
}

function removeDiscountFromAllProducts() {
    allProducts = allProducts.map(p => ({ ...p, discountPercent: 0 }));
    safeLocalStorageSet("sw_products", allProducts);
    const inputEl = document.getElementById("all-discount-percent-input");
    if (inputEl) inputEl.value = "";
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("রিমুভ হয়েছে!", "সব প্রোডাক্ট থেকে পার্সেন্টেজ ডিসকাউন্ট রিমুভ করা হয়েছে।", null, true);
}

function saveSingleProductDiscount(prodId) {
    const inputEl = document.getElementById(`disc-pct-${prodId}`);
    if (!inputEl) return;
    const rawPct = Number(inputEl.value);
    if (!Number.isFinite(rawPct) || rawPct < 0 || rawPct >= 100) {
        showSuccessModal("ভুল পার্সেন্টেজ!", "০ থেকে ৯৯ এর মধ্যে সঠিক পার্সেন্টেজ দিন।", null, true);
        return;
    }

    const cleanPct = Math.round(rawPct);
    allProducts = allProducts.map(p => (p.id === prodId ? { ...p, discountPercent: cleanPct } : p));
    safeLocalStorageSet("sw_products", allProducts);
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", cleanPct > 0 ? `প্রোডাক্টে ${cleanPct}% ডিসকাউন্ট সেট/আপডেট করা হয়েছে!` : "প্রোডাক্টের পার্সেন্টেজ ডিসকাউন্ট রিমুভ করা হয়েছে!");
}

function removeSingleProductDiscount(prodId) {
    allProducts = allProducts.map(p => (p.id === prodId ? { ...p, discountPercent: 0 } : p));
    safeLocalStorageSet("sw_products", allProducts);
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("রিমুভ হয়েছে!", "এই প্রোডাক্টের পার্সেন্টেজ ডিসকাউন্ট মুছে ফেলা হয়েছে।", null, true);
}

function applyFlatTkDiscountToAllProducts() {
    const inputEl = document.getElementById("all-flat-tk-input") || document.getElementById("all-discount-flat-input");
    const rawTk = Number(inputEl ? inputEl.value : 0);
    if (!Number.isFinite(rawTk) || rawTk < 0) {
        showSuccessModal("ভুল টাকা ছাড়!", "সঠিক টাকার পরিমাণ দিন (যেমন: 50, 100)।", null, true);
        return;
    }

    const cleanTk = Math.round(rawTk);
    allProducts = allProducts.map(p => ({ ...p, flatDiscountTk: cleanTk }));
    safeLocalStorageSet("sw_products", allProducts);
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal(
        "সফলভাবে সেভ হয়েছে!",
        cleanTk > 0 ? `সব প্রোডাক্টে সরাসরি ৳${cleanTk} টাকা ছাড় চালু করা হয়েছে!` : "সব প্রোডাক্টের ডাইরেক্ট টাকা ছাড় রিমুভ করা হয়েছে!"
    );
}

function removeFlatTkDiscountFromAllProducts() {
    allProducts = allProducts.map(p => ({ ...p, flatDiscountTk: 0 }));
    safeLocalStorageSet("sw_products", allProducts);
    const inputEl = document.getElementById("all-flat-tk-input") || document.getElementById("all-discount-flat-input");
    if (inputEl) inputEl.value = "";
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("রিমুভ হয়েছে!", "সব প্রোডাক্ট থেকে ডাইরেক্ট টাকা ছাড় রিমুভ করা হয়েছে।", null, true);
}

function removeAllOffersFromAllProducts() {
    allProducts = allProducts.map(p => ({ ...p, discountPercent: 0, flatDiscountTk: 0 }));
    safeLocalStorageSet("sw_products", allProducts);
    const pctEl = document.getElementById("all-discount-percent-input");
    const flatEl = document.getElementById("all-discount-flat-input") || document.getElementById("all-flat-tk-input");
    if (pctEl) pctEl.value = "";
    if (flatEl) flatEl.value = "";
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("রিমুভ হয়েছে!", "সব প্রোডাক্ট থেকে সব অফার রিমুভ করা হয়েছে।", null, true);
}

function saveSingleProductFlatTkDiscount(prodId) {
    const inputEl = document.getElementById(`flat-tk-${prodId}`);
    if (!inputEl) return;
    const rawTk = Number(inputEl.value);
    if (!Number.isFinite(rawTk) || rawTk < 0) {
        showSuccessModal("ভুল টাকা ছাড়!", "সঠিক টাকার পরিমাণ দিন (যেমন: 50, 100)।", null, true);
        return;
    }

    const cleanTk = Math.round(rawTk);
    allProducts = allProducts.map(p => (p.id === prodId ? { ...p, flatDiscountTk: cleanTk } : p));
    safeLocalStorageSet("sw_products", allProducts);
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal(
        "সফলভাবে সেভ হয়েছে!",
        cleanTk > 0 ? `প্রোডাক্টে সরাসরি ৳${cleanTk} টাকা ছাড় সেট/আপডেট করা হয়েছে!` : "প্রোডাক্টের ডাইরেক্ট টাকা ছাড় রিমুভ করা হয়েছে!"
    );
}

function removeSingleProductFlatTkDiscount(prodId) {
    allProducts = allProducts.map(p => (p.id === prodId ? { ...p, flatDiscountTk: 0 } : p));
    safeLocalStorageSet("sw_products", allProducts);
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("রিমুভ হয়েছে!", "এই প্রোডাক্টের ডাইরেক্ট টাকা ছাড় মুছে ফেলা হয়েছে।", null, true);
}

function renderAdminDiscountList() {
    const listBox = document.getElementById("admin-discount-products-list");
    if (!listBox) return;

    if (!allProducts.length) {
        listBox.innerHTML = "<p style='font-size:0.8rem; color:var(--text-muted);'>কোনো প্রোডাক্ট নেই।</p>";
        return;
    }

    listBox.innerHTML = "";
    allProducts.forEach(p => {
        const pct = getDiscountPercent(p);
        const flatTk = getFlatDiscountTk(p);
        const effPrice = getEffectiveUnitPrice(p);
        const savedUnit = getSavedAmountPerUnit(p);

        const tags = [];
        if (pct > 0) tags.push(`${pct}% OFF`);
        if (flatTk > 0) tags.push(`৳${flatTk} ছাড়`);

        const priceSummary = savedUnit > 0
            ? `আসল দাম: ৳${p.price} → বর্তমান দাম: <b style="color:var(--pink-primary);">৳${effPrice}</b> (মোট ছাড় ৳${savedUnit} · ${tags.join(" + ")})`
            : `আসল দাম: <b>৳${p.price}</b> · কোনো ছাড় চালু নেই`;

        listBox.innerHTML += `
            <div class="discount-prod-row">
                <div class="discount-prod-top">
                    <div>
                        <div class="discount-prod-name">${formatStyledProductTitleHtml(p)}</div>
                        <div class="discount-prod-meta">${priceSummary}</div>
                    </div>
                </div>
                <div class="discount-prod-controls">
                    <span class="discount-input-group-mini">
                        <span class="discount-input-tag">%</span>
                        <input type="number" id="disc-pct-${p.id}" class="discount-pct-input" min="0" max="99" value="${pct > 0 ? pct : ""}" placeholder="OFF">
                    </span>
                    <button type="button" class="disc-btn-save" onclick="saveSingleProductDiscount(${p.id})">${pct > 0 ? "Save %" : "% দিন"}</button>
                    <button type="button" class="disc-btn-remove" onclick="removeSingleProductDiscount(${p.id})">Remove %</button>
                </div>
                <div class="discount-prod-controls">
                    <span class="discount-input-group-mini">
                        <span class="discount-input-tag">৳ ছাড়</span>
                        <input type="number" id="flat-tk-${p.id}" class="discount-pct-input" min="0" value="${flatTk > 0 ? flatTk : ""}" placeholder="টাকা">
                    </span>
                    <button type="button" class="disc-btn-flat" onclick="saveSingleProductFlatTkDiscount(${p.id})">${flatTk > 0 ? "টাকা ছাড় আপডেট" : "টাকা ছাড় দিন"}</button>
                    <button type="button" class="disc-btn-remove" onclick="removeSingleProductFlatTkDiscount(${p.id})">টাকা ছাড় রিমুভ</button>
                </div>
            </div>
        `;
    });
}

function toggleUserPasswordReveal(userKey) {
    revealedUserPasswords[userKey] = !revealedUserPasswords[userKey];
    renderAdminUsersSection();
}

function closeAdminUserDetailsModal() {
    const modal = document.getElementById("admin-user-details-modal");
    if (modal) modal.style.display = "none";
}

function getOrdersForSpecificUser(userObj) {
    const allOrders = safeJsonParse("sw_orders", []);
    const targetPhone = normalizeBdPhone(userObj && userObj.phone);
    const targetId = userObj && userObj.id ? String(userObj.id) : "";

    return allOrders.filter(ord => {
        if (!ord || typeof ord !== "object") return false;
        const ordPhone = normalizeBdPhone(ord.phone || ord.userPhone);
        const ordUserId = ord.userId ? String(ord.userId) : "";

        if (targetPhone && ordPhone && targetPhone === ordPhone) return true;
        if (targetId && ordUserId && targetId === ordUserId) return true;
        return false;
    });
}

function openAdminUserDetailsModal(userKey) {
    const users = safeJsonParse("sw_users", []);
    const userObj = users.find((u, idx) => {
        const cleanP = normalizeBdPhone(u.phone);
        const k = cleanP || String(u.id || idx);
        return k === String(userKey);
    });
    if (!userObj) return;

    const cleanPhone = normalizeBdPhone(userObj.phone);
    const userOrders = getOrdersForSpecificUser(userObj);
    const counts = getOrdersStatusSummary(userOrders);
    const activeNow = isUserCurrentlyActive(userObj);

    let totalSpent = 0;
    userOrders.forEach(o => {
        const st = normalizeOrderStatus(o.status);
        if (st === "Approved" || st === "Delivered") {
            totalSpent += Number(o.total || 0);
        }
    });

    const savedAddr = safeJsonParse(`sw_saved_address_${cleanPhone}`, null);
    const addrText = savedAddr
        ? [savedAddr.fullAddress, savedAddr.thana, savedAddr.district].filter(Boolean).join(", ")
        : "সংরক্ষিত ঠিকানা নেই";

    let statusBadgeHtml = `<span style="background:#f1f5f9; color:#475569; border-radius:999px; padding:3px 10px; font-size:0.72rem; font-weight:700;">Offline</span>`;
    if (userObj.isBanned) {
        statusBadgeHtml = `<span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:3px 10px; font-size:0.72rem; font-weight:700;">Banned</span>`;
    } else if (activeNow) {
        statusBadgeHtml = `<span style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; border-radius:999px; padding:3px 10px; font-size:0.72rem; font-weight:700;">Active</span>`;
    }

    const ordersListHtml = userOrders.length
        ? userOrders.map(ord => {
            const st = normalizeOrderStatus(ord.status);
            let stBg = "#fff7ed", stColor = "#c2410c", stBorder = "#fed7aa";
            if (st === "Approved") { stBg = "#eff6ff"; stColor = "#1d4ed8"; stBorder = "#bfdbfe"; }
            else if (st === "Delivered") { stBg = "#f0fdf4"; stColor = "#15803d"; stBorder = "#bbf7d0"; }
            else if (st === "Rejected") { stBg = "#fef2f2"; stColor = "#b91c1c"; stBorder = "#fecaca"; }

            const itemsShort = (ord.items || []).map(it => `${escapeHtmlAttr(it.name)} (${it.qty}x)`).join(", ") || "N/A";
            const reasonLine = (st === "Rejected" && ord.rejectReason)
                ? `<div style="margin-top:4px; font-size:0.72rem; color:#991b1b; font-weight:600;">কারণ: ${escapeHtmlAttr(ord.rejectReason)}</div>`
                : "";

            return `
                <div style="padding:10px; border:1px solid #e2e8f0; border-radius:10px; margin-bottom:8px; background:#ffffff; box-sizing:border-box;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <span style="font-size:0.84rem; font-weight:800; color:#0f172a;">Order #${escapeHtmlAttr(ord.id)}</span>
                        <span style="background:${stBg}; color:${stColor}; border:1px solid ${stBorder}; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:700;">${st}</span>
                    </div>
                    <div style="font-size:0.72rem; color:#64748b; margin-top:2px;">${escapeHtmlAttr(formatReadableOrderDate(ord.date))}</div>
                    <div style="font-size:0.76rem; color:#334155; margin-top:5px;">${itemsShort}</div>
                    ${reasonLine}
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px; padding-top:6px; border-top:1px dashed #f1f5f9; font-size:0.78rem;">
                        <span style="color:#64748b;">Total</span>
                        <span style="font-weight:800; color:#be185d;">৳${Number(ord.total || 0).toLocaleString()}</span>
                    </div>
                </div>
            `;
        }).join("")
        : `<div style="text-align:center; padding:16px; color:#64748b; font-size:0.8rem; background:#f8fafc; border-radius:10px;">এই ইউজারের কোনো অর্ডার নেই।</div>`;

    let modalEl = document.getElementById("admin-user-details-modal");
    if (!modalEl) {
        modalEl = document.createElement("div");
        modalEl.id = "admin-user-details-modal";
        modalEl.style.cssText = "position:fixed; inset:0; z-index:99999; background:rgba(15,23,42,0.58); display:none; align-items:center; justify-content:center; padding:14px; box-sizing:border-box;";
        modalEl.addEventListener("click", (ev) => {
            if (ev.target === modalEl) closeAdminUserDetailsModal();
        });
        document.body.appendChild(modalEl);
    }

    modalEl.innerHTML = `
        <div style="width:100%; max-width:440px; max-height:88vh; overflow-y:auto; background:#ffffff; border-radius:16px; border:1px solid #e2e8f0; box-shadow:0 20px 45px rgba(15,23,42,0.28); padding:16px; box-sizing:border-box;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding-bottom:10px; border-bottom:1px solid #f1f5f9;">
                <div>
                    <div style="font-size:0.68rem; font-weight:700; letter-spacing:0.5px; text-transform:uppercase; color:#94a3b8;">CUSTOMER DETAILS</div>
                    <div style="font-size:1.05rem; font-weight:800; color:#0f172a; margin-top:2px;">${escapeHtmlAttr(userObj.name || "Customer")}</div>
                    <div style="font-size:0.78rem; color:#475569; margin-top:2px;">+88${escapeHtmlAttr(cleanPhone || userObj.phone || "N/A")}</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                    ${statusBadgeHtml}
                    <button type="button" onclick="closeAdminUserDetailsModal()" style="width:30px; height:30px; border-radius:50%; border:1px solid #e2e8f0; background:#f8fafc; color:#334155; font-size:0.9rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; justify-content:center;">✕</button>
                </div>
            </div>

            <div style="margin-top:11px; padding:10px 12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:11px; font-size:0.78rem; color:#0f172a; box-sizing:border-box;">
                <div style="margin-bottom:3px;"><b>Password:</b> <span style="font-family:monospace;">${escapeHtmlAttr(userObj.pass || "N/A")}</span></div>
                <div style="margin-bottom:3px;"><b>Joined:</b> ${escapeHtmlAttr(userObj.joinedDate || "N/A")}</div>
                <div style="margin-bottom:3px;"><b>Address:</b> ${escapeHtmlAttr(addrText)}</div>
                <div><b>Total Spent (Approved/Delivered):</b> <span style="color:#be185d; font-weight:800;">৳${totalSpent.toLocaleString()}</span></div>
            </div>

            <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; margin-top:11px; box-sizing:border-box;">
                <div style="background:#fff7ed; border:1px solid #fed7aa; border-radius:10px; padding:9px; text-align:center;">
                    <div style="font-size:0.72rem; font-weight:700; color:#c2410c;">Pending</div>
                    <div style="font-size:1.1rem; font-weight:800; color:#0f172a;">${counts.pending}</div>
                </div>
                <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:9px; text-align:center;">
                    <div style="font-size:0.72rem; font-weight:700; color:#1d4ed8;">Approved</div>
                    <div style="font-size:1.1rem; font-weight:800; color:#0f172a;">${counts.approved}</div>
                </div>
                <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:9px; text-align:center;">
                    <div style="font-size:0.72rem; font-weight:700; color:#15803d;">Delivered</div>
                    <div style="font-size:1.1rem; font-weight:800; color:#0f172a;">${counts.delivered}</div>
                </div>
                <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:9px; text-align:center;">
                    <div style="font-size:0.72rem; font-weight:700; color:#b91c1c;">Rejected</div>
                    <div style="font-size:1.1rem; font-weight:800; color:#0f172a;">${counts.rejected}</div>
                </div>
            </div>

            <div style="margin-top:12px;">
                <div style="font-size:0.82rem; font-weight:800; color:#0f172a; margin-bottom:6px;">All Orders (${userOrders.length})</div>
                <div>${ordersListHtml}</div>
            </div>

            <button type="button" onclick="closeAdminUserDetailsModal()" style="margin-top:12px; width:100%; padding:10px; border:none; border-radius:10px; background:#0f172a; color:#ffffff; font-size:0.84rem; font-weight:700; cursor:pointer;">Close</button>
        </div>
    `;

    modalEl.style.display = "flex";
}

function renderAdminUsersSection() {
    const usersBox = document.getElementById("admin-users-list-box");
    const countPill = document.getElementById("admin-users-count-pill");
    if (!usersBox) return;

    const users = safeJsonParse("sw_users", []);
    if (countPill) {
        countPill.innerText = `${users.length} ${users.length === 1 ? "User" : "Users"}`;
    }

    const searchInput = document.getElementById("admin-user-search-input");
    const q = (searchInput ? searchInput.value : "").toLowerCase().trim();

    const filteredUsers = users.filter(u => {
        if (!q) return true;
        const n = String(u.name || "").toLowerCase();
        const p = String(u.phone || "").toLowerCase();
        return n.includes(q) || p.includes(q);
    });

    if (filteredUsers.length === 0) {
        usersBox.innerHTML = "<div class='modern-user-card' style='text-align:center; color:#64748b; font-size:0.85rem;'>কোনো ইউজার পাওয়া যায়নি।</div>";
        return;
    }

    usersBox.innerHTML = "";
    filteredUsers.forEach((u, idx) => {
        const cleanPhone = normalizeBdPhone(u.phone);
        const userKey = cleanPhone || String(u.id || idx);
        const safeUserKey = escapeJsSingleQuote(userKey);
        const safePhone = escapeJsSingleQuote(cleanPhone);
        const initialChar = escapeHtmlAttr((u.name || "U").trim().charAt(0).toUpperCase() || "U");
        const serialNum = String(idx + 1).padStart(3, "0");
        const activeNow = isUserCurrentlyActive(u);

        let liveBadgeHtml = "";
        if (u.isBanned) {
            liveBadgeHtml = `<span class="user-live-pill live-pill-banned"><i class="fa-solid fa-ban"></i> Banned</span>`;
        } else if (activeNow) {
            liveBadgeHtml = `<span class="user-live-pill live-pill-online"><i class="fa-regular fa-circle-check"></i> Active</span>`;
        } else {
            liveBadgeHtml = `<span class="user-live-pill live-pill-offline"><i class="fa-regular fa-circle"></i> Offline</span>`;
        }

        const rawPass = u.pass || "";
        const isPassShown = Boolean(revealedUserPasswords[userKey]);
        const maskedPass = rawPass ? "•".repeat(Math.min(rawPass.length, 8)) : "N/A";
        const passText = isPassShown ? (rawPass || "N/A") : maskedPass;

        const banBtnHtml = u.isBanned
            ? `<button type="button" class="user-ban-action-btn btn-unban-soft" onclick="event.stopPropagation(); toggleUserBan('${safePhone}')"><i class="fa-solid fa-circle-check"></i> Unban User</button>`
            : `<button type="button" class="user-ban-action-btn btn-ban-soft" onclick="event.stopPropagation(); toggleUserBan('${safePhone}')"><i class="fa-solid fa-ban"></i> Ban User</button>`;

        usersBox.innerHTML += `
            <div class="modern-user-card" onclick="openAdminUserDetailsModal('${safeUserKey}')" style="cursor:pointer;">
                <div class="user-card-top">
                    <div class="user-card-left">
                        <div class="user-avatar-badge">${initialChar}</div>
                        <div>
                            <div class="user-card-name">${escapeHtmlAttr(u.name || "Customer")}</div>
                            <div class="user-card-phone">+88${escapeHtmlAttr(cleanPhone || u.phone || "")}</div>
                            <div class="user-card-pass">
                                <span>পাসওয়ার্ড:</span>
                                <span class="user-pass-code">${escapeHtmlAttr(passText)}</span>
                                <button type="button" class="user-pass-toggle-btn" onclick="event.stopPropagation(); toggleUserPasswordReveal('${safeUserKey}')">
                                    ${isPassShown ? "লুকান" : "দেখুন"}
                                </button>
                            </div>
                        </div>
                    </div>
                    ${liveBadgeHtml}
                </div>

                <div class="user-card-bottom">
                    <span class="user-serial-label">Customer #${serialNum} · বিস্তারিত দেখুন</span>
                    ${banBtnHtml}
                </div>
            </div>
        `;
    });
}

function renderAdminV2OverviewAndRecent(ordersList) {
    const usersList = safeJsonParse("sw_users", []);

    let totalRevenue = 0;
    let pendingOrdersCount = 0;

    ordersList.forEach(ord => {
        const st = normalizeOrderStatus(ord.status);
        const amt = Number(ord.total || 0);
        if (st === "Approved" || st === "Delivered") {
            totalRevenue += amt;
        } else if (st === "Pending") {
            pendingOrdersCount++;
        }
    });

    const revEl = document.getElementById("admin-v2-total-revenue");
    const ordCountEl = document.getElementById("admin-v2-total-orders");
    const prodCountEl = document.getElementById("admin-v2-total-products");
    const usrCountEl = document.getElementById("admin-v2-total-users");
    const pendingBadgeEl = document.getElementById("admin-v2-recent-pending-badge");
    const recentListEl = document.getElementById("admin-v2-recent-orders-list");

    if (revEl) revEl.innerText = `৳${totalRevenue.toLocaleString()}`;
    if (ordCountEl) ordCountEl.innerText = formatTwoDigitCount(ordersList.length);
    if (prodCountEl) prodCountEl.innerText = formatTwoDigitCount(allProducts.length);
    if (usrCountEl) usrCountEl.innerText = formatTwoDigitCount(usersList.length);
    if (pendingBadgeEl) pendingBadgeEl.innerText = `Pending: ${formatTwoDigitCount(pendingOrdersCount)}`;

    if (recentListEl) {
        if (!ordersList.length) {
            recentListEl.innerHTML = `<div class="admin-v2-recent-empty">এখনো কোনো সাম্প্রতিক অর্ডার নেই।</div>`;
        } else {
            const recentThree = ordersList.slice(0, 3);
            recentListEl.innerHTML = "";
            recentThree.forEach(ord => {
                const st = normalizeOrderStatus(ord.status);
                const firstItemName = (ord.items && ord.items[0] && ord.items[0].name) ? ord.items[0].name : "Order";
                const extraItemsCount = (ord.items && ord.items.length > 1) ? ` +${ord.items.length - 1}` : "";
                const subText = `${firstItemName}${extraItemsCount} · ${ord.district || "BD"}`;

                let stClass = "is-pending";
                let stLabel = "Pending";
                if (st === "Delivered") {
                    stClass = "is-completed";
                    stLabel = "Completed";
                } else if (st === "Approved") {
                    stClass = "is-approved";
                    stLabel = "Approved";
                } else if (st === "Rejected") {
                    stClass = "is-rejected";
                    stLabel = "Rejected";
                }

                recentListEl.innerHTML += `
                    <div class="admin-v2-recent-item" onclick="openAdminControlSection('tab-orders')">
                        <div>
                            <div class="admin-v2-recent-id">#${ord.id}</div>
                            <div class="admin-v2-recent-sub">${escapeHtmlAttr(subText)}</div>
                        </div>
                        <div class="admin-v2-recent-right">
                            <div class="admin-v2-recent-amt">৳${Number(ord.total || 0).toLocaleString()}</div>
                            <span class="admin-v2-recent-status ${stClass}">${stLabel}</span>
                        </div>
                    </div>
                `;
            });
        }
    }
}

function renderAdminDashboardData() {
    ensureExtraAdminHelpersExist();
    renderAdminDiscountList();
    renderAdminOrdersSection();
    renderAdminUsersSection();
    renderAdminActivitySection();
    renderAdminProductListSection();
    loadBrandHeroInputsInAdmin();

    const orders = safeJsonParse("sw_orders", []);
    renderAdminV2OverviewAndRecent(orders);

    let todaySell = 0, weekSell = 0, monthlySell = 0;
    let pendingAmount = 0, approvedAmount = 0, rejectedAmount = 0;
    let pendingListHTML = "", approvedListHTML = "", rejectedListHTML = "";
    let approvedCount = 0, pendingCount = 0, deliveredCount = 0, rejectedCount = 0;

    orders.forEach(ord => {
        const itemsStr = (ord.items || []).map(it => `${escapeHtmlAttr(it.name)} (${it.qty}x)`).join(", ") || "N/A";
        const st = normalizeOrderStatus(ord.status);
        const slashDate = formatSlashOrderDate(ord.date);
        const customerName = getOrderCustomerName(ord);
        const cleanPhone = normalizeBdPhone(ord.phone);
        const custLine = `${customerName ? `${customerName} · ` : ""}+88${cleanPhone || ord.phone || ""} · ${ord.district || "N/A"}`;

        if (st === "Approved" || st === "Delivered") {
            if (st === "Approved") approvedCount++;
            else deliveredCount++;

            approvedAmount += Number(ord.total || 0);
            todaySell += Number(ord.total || 0);
            weekSell += Number(ord.total || 0);
            monthlySell += Number(ord.total || 0);

            approvedListHTML += `
                <div class="report-order-subcard rep-sub-approved">
                    <div class="rep-sub-id">অর্ডার #${ord.id}</div>
                    <div class="rep-sub-date">${slashDate}</div>
                    <div class="rep-sub-line"><b>গ্রাহক:</b> ${escapeHtmlAttr(custLine)}</div>
                    <div class="rep-sub-line"><b>প্রোডাক্ট:</b> ${itemsStr}</div>
                    <div class="rep-sub-bottom">
                        <span class="rep-sub-tot-label">মোট</span>
                        <span class="rep-sub-tot-green">৳${ord.total}</span>
                    </div>
                </div>
            `;
        } else if (st === "Rejected") {
            rejectedCount++;
            rejectedAmount += Number(ord.total || 0);
            const repReasonHtml = ord.rejectReason
                ? `<div style="margin-top:6px; padding:6px 8px; background:#fef2f2; border-left:3px solid #dc2626; border-radius:5px; color:#7f1d1d; font-size:0.75rem;"><b>কারণ:</b> ${escapeHtmlAttr(ord.rejectReason)}</div>`
                : "";

            rejectedListHTML += `
                <div class="report-order-subcard rep-sub-rejected">
                    <div class="rep-sub-id">অর্ডার #${ord.id}</div>
                    <div class="rep-sub-date">${slashDate}</div>
                    <div class="rep-sub-line"><b>গ্রাহক:</b> ${escapeHtmlAttr(custLine)}</div>
                    <div class="rep-sub-line"><b>প্রোডাক্ট:</b> ${itemsStr}</div>
                    ${repReasonHtml}
                    <div class="rep-sub-bottom">
                        <span class="rep-sub-tot-label">মোট</span>
                        <span class="rep-sub-tot-red">৳${ord.total}</span>
                    </div>
                </div>
            `;
        } else {
            pendingCount++;
            pendingAmount += Number(ord.total || 0);
            pendingListHTML += `
                <div class="report-order-subcard rep-sub-pending">
                    <div class="rep-sub-id">অর্ডার #${ord.id}</div>
                    <div class="rep-sub-date">${slashDate}</div>
                    <div class="rep-sub-line"><b>গ্রাহক:</b> ${escapeHtmlAttr(custLine)}</div>
                    <div class="rep-sub-line"><b>প্রোডাক্ট:</b> ${itemsStr}</div>
                    <div class="rep-sub-bottom">
                        <span class="rep-sub-tot-label">মোট</span>
                        <span class="rep-sub-tot-amber">৳${ord.total}</span>
                    </div>
                </div>
            `;
        }
    });

    const elApprovedCount = document.getElementById("admin-count-approved");
    const elPendingCount = document.getElementById("admin-count-pending");
    const elDeliveredCount = document.getElementById("admin-count-delivered");
    const elRejectedCount = document.getElementById("admin-count-rejected");

    if (elApprovedCount) elApprovedCount.innerText = formatTwoDigitCount(approvedCount);
    if (elPendingCount) elPendingCount.innerText = formatTwoDigitCount(pendingCount);
    if (elDeliveredCount) elDeliveredCount.innerText = formatTwoDigitCount(deliveredCount);
    if (elRejectedCount) elRejectedCount.innerText = formatTwoDigitCount(rejectedCount);

    document.getElementById("rep-today").innerText = `৳${todaySell}`;
    document.getElementById("rep-week").innerText = `৳${weekSell}`;
    document.getElementById("rep-monthly").innerText = `৳${monthlySell}`;
    document.getElementById("rep-pending").innerText = `৳${pendingAmount}`;
    document.getElementById("rep-approved").innerText = `৳${approvedAmount}`;
    document.getElementById("rep-rejected").innerText = `৳${rejectedAmount}`;

    document.getElementById("report-pending-list").innerHTML = pendingListHTML || "<div class='report-empty-box'><i class='fa-solid fa-inbox'></i>কোনো পেন্ডিং অর্ডার নেই।</div>";
    document.getElementById("report-approved-list").innerHTML = approvedListHTML || "<div class='report-empty-box'><i class='fa-solid fa-inbox'></i>কোনো অ্যাপ্রুভড অর্ডার নেই।</div>";
    document.getElementById("report-rejected-list").innerHTML = rejectedListHTML || "<div class='report-empty-box'><i class='fa-solid fa-inbox'></i>কোনো রিজেক্টেড অর্ডার নেই।</div>";

    const newCatHolder = document.getElementById("new-cat-cropper-holder");
    if (newCatHolder) {
        const curUrl = (document.getElementById("new-cat-img") && document.getElementById("new-cat-img").value.trim()) || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200";
        newCatHolder.innerHTML = buildCropperControlsHtml("new-cat", { scale: 1, x: 0, y: 0 }, "cat-crop-stage", curUrl, "নতুন ক্যাটাগরি ছবির ফ্রেম");
    }

    const catBox = document.getElementById("admin-category-list-box");
    catBox.innerHTML = "";
    categories.forEach((catObj, idx) => {
        if (catObj.name === "সব") return;
        const cropPrefix = `edit-cat-${idx}`;
        const catCropperHtml = buildCropperControlsHtml(cropPrefix, catObj.crop, "cat-crop-stage", catObj.img, "ফ্রেম ক্রপ ও পজিশন");

        catBox.innerHTML += `
            <div class="modern-cat-card">
                <div class="m-cat-row-top">
                    <input type="text" id="cat-name-edit-${idx}" value="${escapeHtmlAttr(catObj.name)}" class="plain-input" style="padding:8px 11px; font-size:0.86rem; font-weight:700;" placeholder="ক্যাটাগরি নাম">
                </div>
                <div class="m-cat-row-bottom">
                    <input type="text" id="cat-img-edit-${idx}" value="${escapeHtmlAttr(catObj.img || "")}" class="plain-input" style="padding:7px 10px; font-size:0.8rem; flex:1; min-width:110px;" placeholder="ছবির URL বা Gallery" oninput="syncMediaCropLive('${escapeJsSingleQuote(cropPrefix)}', this.value)">
                    <label for="cat-img-file-${idx}" class="gallery-upload-btn" style="padding:7px 10px; font-size:0.76rem;">
                        <i class="fa-solid fa-images"></i> Gallery
                    </label>
                    <input type="file" id="cat-img-file-${idx}" accept="image/*" style="display:none;" onchange="handleGalleryImageUpload(event, 'cat-img-edit-${idx}', null, '${escapeJsSingleQuote(cropPrefix)}')">
                    <button type="button" class="m-cat-save-btn" onclick="updateCategory(${idx})">Save</button>
                    <button type="button" class="m-cat-del-btn" onclick="deleteCategory(${idx})">Delete</button>
                </div>
                ${catCropperHtml}
            </div>
        `;
    });

    const newBrandHolder = document.getElementById("new-brand-cropper-holder");
    if (newBrandHolder) {
        const curUrl = (document.getElementById("new-brand-img-input") && document.getElementById("new-brand-img-input").value.trim()) || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=500";
        newBrandHolder.innerHTML = buildCropperControlsHtml("new-brand", { scale: 1, x: 0, y: 0 }, "brand-crop-stage", curUrl, "নতুন ব্র্যান্ড ছবির ফ্রেম");
    }

    const brandBox = document.getElementById("admin-brand-list-box");
    brandBox.innerHTML = "<h5>বর্তমান ব্র্যান্ডগুলো ও প্রোডাক্ট সংখ্যা:</h5>";
    brands.forEach((bItem, idx) => {
        const bName = getBrandName(bItem);
        const bImg = getBrandImg(bItem);
        if (!bName || bName === "সব ব্র্যান্ড") return;
        const count = allProducts.filter(p => p.brand === bName).length;
        const bStatus = getBrandStatus(bItem, count);
        const cropPrefix = `edit-brand-${idx}`;
        const brandCropperHtml = buildCropperControlsHtml(cropPrefix, getBrandCrop(bItem), "brand-crop-stage", bImg, "ব্র্যান্ড ব্যানার ফ্রেম");

        brandBox.innerHTML += `
            <div class="modern-brand-card">
                <div class="m-brand-top">
                    <span class="m-brand-title">${escapeHtmlAttr(bName)}</span>
                    <span class="m-brand-count">${count} টি পণ্য</span>
                </div>
                <div class="m-brand-fields">
                    <input type="text" id="brand-img-edit-${idx}" value="${escapeHtmlAttr(bImg)}" class="plain-input" style="padding:7px 10px; font-size:0.8rem;" placeholder="ব্র্যান্ড ছবির URL বা Gallery" oninput="syncMediaCropLive('${escapeJsSingleQuote(cropPrefix)}', this.value)">
                    <label for="brand-img-file-${idx}" class="gallery-upload-btn" style="padding:7px 10px; font-size:0.76rem;">
                        <i class="fa-solid fa-images"></i> Gallery
                    </label>
                    <input type="file" id="brand-img-file-${idx}" accept="image/*" style="display:none;" onchange="handleGalleryImageUpload(event, 'brand-img-edit-${idx}', null, '${escapeJsSingleQuote(cropPrefix)}')">
                    <select id="brand-status-edit-${idx}" class="m-brand-status-select">
                        <option value="Available" ${bStatus === "Available" ? "selected" : ""}>Available (Explore)</option>
                        <option value="Coming Soon" ${bStatus === "Coming Soon" ? "selected" : ""}>Coming Soon</option>
                        <option value="Stock Out" ${bStatus === "Stock Out" ? "selected" : ""}>Stock Out</option>
                    </select>
                </div>
                ${brandCropperHtml}
                <div class="m-brand-actions">
                    <button type="button" class="m-brand-save-btn" onclick="updateBrand(${idx})">Save</button>
                    <button type="button" class="m-brand-del-btn" onclick="deleteBrand(${idx})">Delete</button>
                </div>
            </div>
        `;
    });

    const newBannerHolder = document.getElementById("new-banner-cropper-holder");
    if (newBannerHolder) {
        const curUrl = (document.getElementById("new-banner-url") && document.getElementById("new-banner-url").value.trim()) || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800";
        newBannerHolder.innerHTML = buildCropperControlsHtml("new-banner", { scale: 1, x: 0, y: 0 }, "banner-crop-stage", curUrl, "নতুন ব্যানার ছবির ফ্রেম");
    }

    const bannerBox = document.getElementById("admin-banner-list-box");
    bannerBox.innerHTML = "";
    const banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
    banners.forEach((bObj, i) => {
        const cropPrefix = `edit-banner-${i}`;
        const bannerCropperHtml = buildCropperControlsHtml(cropPrefix, bObj.crop, "banner-crop-stage", bObj.url, `ব্যানার #${i + 1} ফ্রেম ক্রপ`);

        bannerBox.innerHTML += `
            <div class="modern-banner-card">
                <div class="m-banner-head">
                    <span>ব্যানার #${i + 1}</span>
                    <button type="button" class="m-banner-del-btn" onclick="deleteBanner(${i})">Delete</button>
                </div>
                <div class="m-banner-row">
                    <input type="text" id="banner-url-edit-${i}" value="${escapeHtmlAttr(bObj.url)}" class="plain-input" style="padding:7px 10px; font-size:0.8rem; flex:1;" placeholder="ব্যানার ছবির URL বা Gallery" oninput="syncMediaCropLive('${escapeJsSingleQuote(cropPrefix)}', this.value)">
                    <label for="banner-file-${i}" class="gallery-upload-btn" style="padding:7px 10px; font-size:0.76rem;">
                        <i class="fa-solid fa-images"></i> Gallery
                    </label>
                    <input type="file" id="banner-file-${i}" accept="image/*" style="display:none;" onchange="handleGalleryImageUpload(event, 'banner-url-edit-${i}', null, '${escapeJsSingleQuote(cropPrefix)}')">
                    <button type="button" class="m-banner-save-btn" onclick="updateBanner(${i})">Save</button>
                </div>
                ${bannerCropperHtml}
            </div>
        `;
    });
}

function updateOrderStatus(orderId, newStatus, customRejectReason = "") {
    let orders = safeJsonParse("sw_orders", []);
    const targetStatus = normalizeOrderStatus(newStatus);
    orders = orders.map(o => {
        if (String(o.id) === String(orderId)) {
            o.status = targetStatus;
            if (targetStatus === "Rejected") {
                o.rejectReason = String(customRejectReason || o.rejectReason || "অ্যাডমিন কর্তৃক রিজেক্ট করা হয়েছে").trim();
            } else {
                o.rejectReason = "";
            }
        }
        return o;
    });
    if (targetStatus !== "Rejected" && pendingRejectOrderId === orderId) {
        pendingRejectOrderId = null;
    }
    editingOrderStatusMap[orderId] = false;
    safeLocalStorageSet("sw_orders", orders);
    renderAdminDashboardData();
    refreshAccountCounters();
    renderUserOrdersHistory();
    renderUserPaymentHistory();
}

function deleteOrder(orderId) {
    let orders = safeJsonParse("sw_orders", []);
    orders = orders.filter(o => String(o.id) !== String(orderId));
    if (pendingRejectOrderId === orderId) {
        pendingRejectOrderId = null;
    }
    delete editingOrderStatusMap[orderId];
    safeLocalStorageSet("sw_orders", orders);
    renderAdminDashboardData();
    refreshAccountCounters();
    renderUserOrdersHistory();
    renderUserPaymentHistory();
}

function toggleUserBan(phone) {
    const cleanTargetPhone = normalizeBdPhone(phone);
    let users = safeJsonParse("sw_users", []);
    let targetUserName = "";
    let nowBanned = false;

    users = users.map(u => {
        if (normalizeBdPhone(u.phone) === cleanTargetPhone) {
            u.phone = cleanTargetPhone;
            u.isBanned = !u.isBanned;
            nowBanned = u.isBanned;
            targetUserName = u.name || cleanTargetPhone;
        }
        return u;
    });

    safeLocalStorageSet("sw_users", users);

    if (nowBanned) {
        const presenceMap = safeJsonParse("sw_user_presence", {});
        presenceMap[cleanTargetPhone] = { online: false, lastSeen: Date.now() };
        localStorage.setItem("sw_user_presence", JSON.stringify(presenceMap));
        if (firebaseInitialized && firebaseDb && !isApplyingRemoteSync) {
            try {
                firebaseDb.ref(`store_sync/user_presence/${cleanTargetPhone}`).set(sanitizeForFirebase(presenceMap[cleanTargetPhone])).catch(() => {});
            } catch (err) {}
        }

        if (currentUser && normalizeBdPhone(currentUser.phone) === cleanTargetPhone) {
            currentUser = null;
            localStorage.removeItem("sw_logged_user");
            checkAuthUIState();
        }
    }

    renderAdminUsersSection();
    showSuccessModal(
        nowBanned ? "ব্যান করা হয়েছে!" : "আনব্যান করা হয়েছে!",
        nowBanned
            ? `${targetUserName} (${cleanTargetPhone}) কে ব্যান করা হয়েছে।`
            : `${targetUserName} (${cleanTargetPhone}) কে আনব্যান করা হয়েছে।`
    );
}

function addNewProduct() {
    ensureProductTitleStylePickerExists();
    const name = document.getElementById("ap-name").value.trim();
    const styleEl = document.getElementById("ap-title-style");
    const titleStyle = normalizeTitleStyleKey(styleEl ? styleEl.value : "normal");

    const brand = document.getElementById("ap-brand-select").value;
    const category = document.getElementById("ap-cat").value;
    const price = Number(document.getElementById("ap-price").value);
    const pctInput = document.getElementById("ap-discount-pct");
    const flatTkInput = document.getElementById("ap-discount-flat") || document.getElementById("ap-flat-tk");
    const discountPercent = pctInput ? getDiscountPercent({ discountPercent: pctInput.value }) : 0;
    const flatDiscountTk = flatTkInput ? getFlatDiscountTk({ flatDiscountTk: flatTkInput.value }) : 0;

    const cost = Number(document.getElementById("ap-cost").value) || 0;
    const stock = document.getElementById("ap-stock").value || "Available";
    const isNew = document.getElementById("ap-isnew").checked;
    const img = document.getElementById("ap-img").value.trim();
    const img2 = document.getElementById("ap-img2").value.trim();
    const img3 = document.getElementById("ap-img3").value.trim();
    const description = document.getElementById("ap-desc").value.trim();

    if (!name || !price || !img) {
        showSuccessModal("ত্রুটি!", "প্রোডাক্টের নাম, দাম এবং ছবি আবশ্যক!", null, true);
        return;
    }

    const newProd = {
        id: Date.now(),
        name,
        titleStyle,
        brand,
        category,
        price,
        discountPercent,
        flatDiscountTk,
        cost,
        stock,
        isNew,
        img,
        img2,
        img3,
        description
    };

    allProducts.unshift(newProd);
    safeLocalStorageSet("sw_products", allProducts);

    brands = normalizeBrandsArray(brands, allProducts);
    safeLocalStorageSet("sw_brands", brands);

    document.getElementById("ap-name").value = "";
    if (styleEl) styleEl.value = "normal";
    document.getElementById("ap-price").value = "";
    if (pctInput) pctInput.value = "";
    if (flatTkInput) flatTkInput.value = "";
    document.getElementById("ap-cost").value = "";
    document.getElementById("ap-img").value = "";
    document.getElementById("ap-img2").value = "";
    document.getElementById("ap-img3").value = "";
    document.getElementById("ap-desc").value = "";

    const prev1 = document.getElementById("prev-ap-img1");
    const prev2 = document.getElementById("prev-ap-img2");
    const prev3 = document.getElementById("prev-ap-img3");
    if (prev1) { prev1.src = ""; prev1.style.display = "none"; }
    if (prev2) { prev2.src = ""; prev2.style.display = "none"; }
    if (prev3) { prev3.src = ""; prev3.style.display = "none"; }

    const stockInput = document.getElementById("ap-stock");
    if (stockInput) stockInput.value = "Available";
    document.querySelectorAll(".p-status-pill").forEach((btn, idx) => {
        if (idx === 0) btn.classList.add("active");
        else btn.classList.remove("active");
    });

    currentCategory = "সব";
    currentBrand = "সব ব্র্যান্ড";
    refreshAllStoreViewsAfterSync();
    showSuccessModal("অভিনন্দন!", "নতুন প্রোডাক্ট সফলভাবে যোগ করা হয়েছে!");
}

function updateAdminProduct(id) {
    const nameVal = document.getElementById(`prod-name-${id}`).value.trim();
    const priceVal = Number(document.getElementById(`prod-price-${id}`).value);
    const stockVal = document.getElementById(`prod-stock-${id}`).value;
    const isNewVal = document.getElementById(`prod-isnew-${id}`).checked;
    const styleEl = document.getElementById(`prod-style-${id}`);
    const styleVal = styleEl ? normalizeTitleStyleKey(styleEl.value) : "normal";

    if (!nameVal || !priceVal) { showSuccessModal("ত্রুটি!", "নাম ও দাম সঠিকভাবে দিন!", null, true); return; }

    allProducts = allProducts.map(p => {
        if (p.id === id) {
            const { rating, reviewCount, ...cleanP } = p;
            return {
                ...cleanP,
                name: nameVal,
                titleStyle: styleVal,
                price: priceVal,
                stock: stockVal,
                isNew: isNewVal
            };
        }
        return p;
    });

    safeLocalStorageSet("sw_products", allProducts);
    refreshAllStoreViewsAfterSync();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "প্রোডাক্ট আপডেট করা হয়েছে!");
}

function deleteAdminProduct(id) {
    allProducts = allProducts.filter(p => p.id !== id);
    safeLocalStorageSet("sw_products", allProducts);
    refreshAllStoreViewsAfterSync();
    showSuccessModal("ডিলিট হয়েছে!", "প্রোডাক্টটি মুছে ফেলা হয়েছে।", null, true);
}

function addCategory() {
    const name = document.getElementById("new-cat-name").value.trim();
    const img = document.getElementById("new-cat-img").value.trim() || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200";
    const crop = readCropperValues("new-cat");
    if (!name) return;
    if (categories.some(c => c.name === name)) { showSuccessModal("সতর্কতা!", "এই ক্যাটাগরি ইতিমধ্যে আছে!", null, true); return; }
    categories.push({ name, img, crop });
    safeLocalStorageSet("sw_categories", categories);
    document.getElementById("new-cat-name").value = "";
    document.getElementById("new-cat-img").value = "";
    refreshAllStoreViewsAfterSync();
    showSuccessModal("অভিনন্দন!", "নতুন ক্যাটাগরি যোগ হয়েছে!");
}

function updateCategory(idx) {
    const nameEl = document.getElementById(`cat-name-edit-${idx}`);
    const imgEl = document.getElementById(`cat-img-edit-${idx}`);
    if (!nameEl || !imgEl || !categories[idx]) return;

    const newName = nameEl.value.trim();
    const newImg = imgEl.value.trim() || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200";
    const newCrop = readCropperValues(`edit-cat-${idx}`);

    if (!newName) {
        showSuccessModal("ত্রুটি!", "ক্যাটাগরির নাম খালি রাখা যাবে না।", null, true);
        return;
    }

    const oldName = categories[idx].name;
    categories[idx] = { name: newName, img: newImg, crop: newCrop };
    safeLocalStorageSet("sw_categories", categories);

    if (oldName !== newName) {
        allProducts = allProducts.map(p => (p.category === oldName ? { ...p, category: newName } : p));
        safeLocalStorageSet("sw_products", allProducts);
        if (currentCategory === oldName) currentCategory = newName;
    }

    refreshAllStoreViewsAfterSync();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "ক্যাটাগরি আপডেট করা হয়েছে!");
}

function deleteCategory(idx) {
    const targetCat = categories[idx];
    if (!targetCat || targetCat.name === "সব") return;
    if (currentCategory === targetCat.name) currentCategory = "সব";
    categories.splice(idx, 1);
    safeLocalStorageSet("sw_categories", categories);
    refreshAllStoreViewsAfterSync();
}

function addBrand() {
    const name = document.getElementById("new-brand-name").value.trim();
    const imgInput = document.getElementById("new-brand-img-input");
    const statusInput = document.getElementById("new-brand-status-input");
    const img = imgInput ? imgInput.value.trim() : "";
    const status = statusInput ? statusInput.value : "Available";
    const crop = readCropperValues("new-brand");

    if (!name) return;
    if (!brands.some(b => getBrandName(b) === name)) {
        brands.push({ name, img, status, crop });
        safeLocalStorageSet("sw_brands", brands);
        document.getElementById("new-brand-name").value = "";
        if (imgInput) imgInput.value = "";
        if (statusInput) statusInput.value = "Available";
        const prevB = document.getElementById("prev-new-brand-img");
        if (prevB) { prevB.src = ""; prevB.style.display = "none"; }
        refreshAllStoreViewsAfterSync();
        showSuccessModal("অভিনন্দন!", "নতুন ব্র্যান্ড যোগ হয়েছে!");
    } else {
        showSuccessModal("সতর্কতা!", "এই ব্র্যান্ডটি ইতিমধ্যে আছে!", null, true);
    }
}

function updateBrand(idx) {
    const item = brands[idx];
    if (!item) return;
    const bName = getBrandName(item);
    const imgEl = document.getElementById(`brand-img-edit-${idx}`);
    const statusEl = document.getElementById(`brand-status-edit-${idx}`);
    const newImg = imgEl ? imgEl.value.trim() : getBrandImg(item);
    const newStatus = statusEl ? statusEl.value : getBrandStatus(item);
    const newCrop = readCropperValues(`edit-brand-${idx}`);

    brands[idx] = { name: bName, img: newImg, status: newStatus, crop: newCrop };
    safeLocalStorageSet("sw_brands", brands);
    refreshAllStoreViewsAfterSync();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", `${bName} ব্র্যান্ডের ছবি, ক্রপ ও স্ট্যাটাস আপডেট হয়েছে!`);
}

function deleteBrand(idx) {
    const item = brands[idx];
    if (!item || getBrandName(item) === "সব ব্র্যান্ড") return;
    if (currentBrand === getBrandName(item)) currentBrand = "সব ব্র্যান্ড";
    brands.splice(idx, 1);
    safeLocalStorageSet("sw_brands", brands);
    refreshAllStoreViewsAfterSync();
}

function addBanner() {
    const url = document.getElementById("new-banner-url").value.trim();
    const crop = readCropperValues("new-banner");
    if (!url) return;
    const banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
    banners.push({ url, crop });
    safeLocalStorageSet("sw_banners", banners);
    document.getElementById("new-banner-url").value = "";
    const prevBanner = document.getElementById("prev-new-banner");
    if (prevBanner) { prevBanner.src = ""; prevBanner.style.display = "none"; }
    renderBanners();
    renderAdminDashboardData();
    showSuccessModal("অভিনন্দন!", "নতুন ব্যানার যোগ হয়েছে!");
}

function updateBanner(idx) {
    const banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
    const urlEl = document.getElementById(`banner-url-edit-${idx}`);
    if (!urlEl || !banners[idx]) return;
    const nextUrl = urlEl.value.trim();
    if (!nextUrl) {
        showSuccessModal("ত্রুটি!", "ব্যানারের ছবির লিংক খালি রাখা যাবে না।", null, true);
        return;
    }
    banners[idx] = {
        url: nextUrl,
        crop: readCropperValues(`edit-banner-${idx}`)
    };
    safeLocalStorageSet("sw_banners", banners);
    renderBanners();
    renderAdminDashboardData();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", `ব্যানার #${idx + 1} আপডেট হয়েছে!`);
}

function deleteBanner(idx) {
    let banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
    banners.splice(idx, 1);
    if (!banners.length) {
        banners = normalizeBannersArray(defaultBanners);
    }
    safeLocalStorageSet("sw_banners", banners);
    renderBanners();
    renderAdminDashboardData();
}

function saveStoreSettings() {
    const config = safeJsonParse("sw_config", {});
    const brandName = document.getElementById("set-brand-name").value.trim();
    const phone = document.getElementById("set-phone").value.trim();
    const insideTk = document.getElementById("set-inside-tk").value.trim();
    const outsideTk = document.getElementById("set-outside-tk").value.trim();
    const logoUrl = document.getElementById("set-logo-url").value.trim();
    const pass = document.getElementById("set-admin-pass").value.trim();
    const rangeEl = document.getElementById("page-logo-size-range");
    const logoHeight = rangeEl ? Number(rangeEl.value) : (Number(config.logoHeight) || 42);

    const updatedConfig = {
        ...config,
        brandName: brandName || "Glazed by K-Beauty",
        phone: phone || "8801339885546",
        insideTk: insideTk || "60",
        outsideTk: outsideTk || "120",
        logoUrl: logoUrl || config.logoUrl || "",
        logoHeight: logoHeight,
        password: pass || config.password || DEFAULT_ADMIN_PASS
    };

    safeLocalStorageSet("sw_config", updatedConfig);

    const soc = {
        fb: document.getElementById("set-fb-url").value.trim() || "https://facebook.com",
        wa: document.getElementById("set-wa-url").value.trim() || "https://wa.me/8801339885546",
        messenger: document.getElementById("set-msg-url").value.trim() || "https://m.me"
    };
    safeLocalStorageSet("sw_social", soc);

    loadAdminSettingsToUI();
    updateCheckoutTotalSummary();
    showSuccessModal("অভিনন্দন!", "সব সেটিংস সফলভাবে সেভ হয়েছে!");
}

function loadAdminSettingsToUI() {
    const config = safeJsonParse("sw_config", {});
    const soc = safeJsonParse("sw_social", {
        fb: "https://facebook.com",
        wa: "https://wa.me/8801339885546",
        messenger: "https://m.me"
    });

    if (document.getElementById("set-brand-name")) document.getElementById("set-brand-name").value = config.brandName || "Glazed by K-Beauty";
    if (document.getElementById("set-phone")) document.getElementById("set-phone").value = config.phone || "8801339885546";
    if (document.getElementById("set-inside-tk")) document.getElementById("set-inside-tk").value = config.insideTk || "60";
    if (document.getElementById("set-outside-tk")) document.getElementById("set-outside-tk").value = config.outsideTk || "120";
    if (document.getElementById("set-logo-url")) document.getElementById("set-logo-url").value = config.logoUrl || "";
    if (document.getElementById("banner-page-logo-url")) document.getElementById("banner-page-logo-url").value = config.logoUrl || "";
    if (document.getElementById("set-admin-pass")) document.getElementById("set-admin-pass").value = config.password || DEFAULT_ADMIN_PASS;
    if (document.getElementById("set-fb-url")) document.getElementById("set-fb-url").value = soc.fb || "";
    if (document.getElementById("set-wa-url")) document.getElementById("set-wa-url").value = soc.wa || "";
    if (document.getElementById("set-msg-url")) document.getElementById("set-msg-url").value = soc.messenger || "";

    const brandTitle = config.brandName || "Glazed by K-Beauty";
    const hBrandName = document.getElementById("header-brand-name");
    const dBrandName = document.getElementById("drawer-brand-name");
    const fBrandName = document.getElementById("footer-brand-name");
    if (hBrandName) hBrandName.innerText = brandTitle;
    if (dBrandName) dBrandName.innerText = brandTitle;
    if (fBrandName) fBrandName.innerText = brandTitle;

    if (config.logoUrl) {
        const logoImg = document.getElementById("brand-logo");
        if (logoImg) logoImg.src = config.logoUrl;
    }

    updatePageLogoSize(Number(config.logoHeight) || 42, false);
}
/* =====================================================================
   admin-fixes.js  (script.js er EKDOM SHESH e paste korun)
   Apnar ager kono code muche ba komano hoy nai. Shudhu notun function add
   kora hoyeche ar kichu function er upor wrapper / override deya hoyeche.
   index.html e kono change lagbe na.
   ===================================================================== */

/* Purano inline Firebase sync (index.html er vitore) bondho kora.
   script.js er sync ta ekhon ekai kaj korbe (ar window.firebaseConfig
   diye config ta ager moto pabe). */
window.FIREBASE_CONFIG = null;

/* Notification modal jeno admin panel er upore dekhay */
(function injectFixStyles() {
    const st = document.createElement("style");
    st.id = "admin-fixes-styles";
    st.textContent = "#modal-overlay-bg{z-index:100000 !important;} #custom-success-modal{z-index:100001 !important;}";
    document.head.appendChild(st);
})();

/* ---------------------------------------------------------------
   1) Admin session flag
   Shudhu admin panel khulle (password dile) store-er data (product,
   category, brand, banner, config, social) Firebase e push hobe.
   Customer er phone er purano data ar Firebase ke overwrite korte parbe na.
   --------------------------------------------------------------- */
window.__adminSessionActive = false;

const __origOpenInlineAdminFix = openInlineAdmin;
openInlineAdmin = function () {
    window.__adminSessionActive = true;
    __origOpenInlineAdminFix();
};

/* ---------------------------------------------------------------
   2) Firebase push (script.js er function override)
   --------------------------------------------------------------- */
const ADMIN_ONLY_SYNC_KEYS = [
    "sw_products",
    "sw_categories",
    "sw_brands",
    "sw_banners",
    "sw_config",
    "sw_social",
    "sw_brand_hero_cfg"
];

const SYNC_KEY_TO_ROOT_NODE = {
    sw_products: "products",
    sw_categories: "categories",
    sw_brands: "brands",
    sw_banners: "banners",
    sw_config: "config",
    sw_social: "social",
    sw_brand_hero_cfg: "brandHeroConfig",
    sw_orders: "orders",
    sw_users: "users",
    sw_order_serial: "orderSerial"
};

function pushStoreKeyToFirebase(key, value) {
    if (!firebaseInitialized || !firebaseDb || isApplyingRemoteSync) return;
    if (ADMIN_ONLY_SYNC_KEYS.includes(key) && !window.__adminSessionActive) return;
    try {
        const cleanPayload = sanitizeForFirebase(value);
        firebaseDb.ref(`store_sync/${key}`).set(cleanPayload).then(() => {
            lastFirebaseSyncAt = Date.now();
        }).catch(() => {});

        const rootNode = SYNC_KEY_TO_ROOT_NODE[key];
        if (rootNode) {
            firebaseDb.ref(rootNode).set(cleanPayload).catch(() => {});
        }
    } catch (err) {}
}

/* ---------------------------------------------------------------
   3) Font style + language sync, LIVE SYNC badge
   --------------------------------------------------------------- */
const EXTRA_SYNC_KEYS = ["sw_section_font_styles", "sw_site_lang"];
let __applyingExtraSync = false;
const __nativeProtoSetItem = Storage.prototype.setItem;

Storage.prototype.setItem = function (key, value) {
    __nativeProtoSetItem.call(this, key, value);
    if (
        this === window.localStorage &&
        !__applyingExtraSync &&
        EXTRA_SYNC_KEYS.includes(key) &&
        window.__adminSessionActive &&
        firebaseInitialized &&
        firebaseDb
    ) {
        try {
            let parsed = value;
            try { parsed = JSON.parse(value); } catch (e) {}
            firebaseDb.ref(`store_sync/${key}`).set(sanitizeForFirebase(parsed)).catch(() => {});
        } catch (e) {}
    }
};

function updateFirebaseSyncBadge(isOnline) {
    const badge = document.getElementById("firebase-sync-status-badge");
    if (!badge) return;
    badge.classList.toggle("is-offline", !isOnline);
    badge.innerHTML = isOnline
        ? '<i class="fa-solid fa-circle-check"></i> LIVE SYNC'
        : '<i class="fa-solid fa-cloud-arrow-up"></i> SYNCING';
}

function attachExtraFirebaseListeners() {
    if (!firebaseInitialized || !firebaseDb) {
        setTimeout(attachExtraFirebaseListeners, 400);
        return;
    }
    if (window.__extraListenersAttached) return;
    window.__extraListenersAttached = true;

    firebaseDb.ref(".info/connected").on("value", function (snap) {
        updateFirebaseSyncBadge(snap.val() === true);
    });

    EXTRA_SYNC_KEYS.forEach(function (key) {
        firebaseDb.ref(`store_sync/${key}`).on("value", function (snap) {
            const val = snap.val();
            if (val === null || val === undefined) return;
            __applyingExtraSync = true;
            try {
                __nativeProtoSetItem.call(window.localStorage, key, typeof val === "string" ? val : JSON.stringify(val));
                if (key === "sw_section_font_styles" && typeof syncAllSectionFontStyles === "function") {
                    syncAllSectionFontStyles();
                }
                if (key === "sw_site_lang" && typeof applySiteLanguageUI === "function") {
                    applySiteLanguageUI(val === "en" ? "en" : "bn");
                }
            } finally {
                __applyingExtraSync = false;
            }
        });
    });
}
window.addEventListener("load", attachExtraFirebaseListeners);

/* Cloud theke kono update ashle admin stat card / order card refresh */
let __cloudRefreshTimer = null;
window.addEventListener("firebase:synced", function () {
    clearTimeout(__cloudRefreshTimer);
    __cloudRefreshTimer = setTimeout(function () {
        if (typeof syncAdminStudioV2Stats === "function") syncAdminStudioV2Stats();
        if (typeof enrichAdminOrdersView === "function") enrichAdminOrdersView();
    }, 250);
});

/* ---------------------------------------------------------------
   4) Admin panel er input / button jeno remote update e reset na hoy
   --------------------------------------------------------------- */
function isAdminTypingNow() {
    const ae = document.activeElement;
    return Boolean(
        ae && ae.closest && ae.closest("#inline-admin-dashboard") &&
        /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)
    );
}

function fillAdminFormsFromStore() {
    const cfg = safeJsonParse("sw_config", {});
    const soc = safeJsonParse("sw_social", {});
    const setIdle = function (id, v) {
        const el = document.getElementById(id);
        if (el && document.activeElement !== el) el.value = v || "";
    };
    setIdle("set-whatsapp-num", cfg.phone || "8801339885546");
    setIdle("sup-wa", soc.supportWa);
    setIdle("sup-messenger", soc.supportMessenger);
    setIdle("soc-fb", soc.fb);
    setIdle("soc-wa", soc.wa);
    setIdle("soc-messenger", soc.messenger);

    const drawerTitle = document.getElementById("drawer-brand-title");
    if (drawerTitle && cfg.brandName) drawerTitle.innerText = cfg.brandName;
}

const __origRenderAdminDashboardData = renderAdminDashboardData;
renderAdminDashboardData = function () {
    if (isApplyingRemoteSync && isAdminTypingNow()) return;
    __origRenderAdminDashboardData();
    fillAdminFormsFromStore();
};

const __origRenderAdminUsersSection = renderAdminUsersSection;
renderAdminUsersSection = function () {
    if (isApplyingRemoteSync) {
        const tab = document.getElementById("tab-users");
        if (tab && !tab.classList.contains("active")) return;
        if (isAdminTypingNow()) return;
    }
    __origRenderAdminUsersSection();
};

const __origLoadAdminSettingsToUI = loadAdminSettingsToUI;
loadAdminSettingsToUI = function () {
    __origLoadAdminSettingsToUI();
    fillAdminFormsFromStore();
};

/* Recent order e click korle sothik section khulbe */
function openAdminControlSection(tabId) {
    if (typeof openAdminSection === "function") {
        openAdminSection(tabId, adminSectionTitles[tabId] || "Section");
    }
}

/* ---------------------------------------------------------------
   5) Cropper (Category / Brand / Banner add form)
   index.html e id gulo: new-cat-*, new-brand-*, new-banner-*
   --------------------------------------------------------------- */
function getNewMediaUrlInputId(kind) {
    if (kind === "cat") return "new-cat-img";
    if (kind === "brand") return "new-brand-img-input";
    return "new-banner-url";
}

function updateNewMediaCropper(kind) {
    const sEl = document.getElementById(`new-${kind}-scale`);
    const xEl = document.getElementById(`new-${kind}-x`);
    const yEl = document.getElementById(`new-${kind}-y`);
    const img = document.getElementById(`new-${kind}-crop-img`);
    const scale = sEl ? Number(sEl.value) || 100 : 100;
    const x = xEl ? Number(xEl.value) || 0 : 0;
    const y = yEl ? Number(yEl.value) || 0 : 0;

    const sLbl = document.getElementById(`new-${kind}-scale-val`);
    const xLbl = document.getElementById(`new-${kind}-x-val`);
    const yLbl = document.getElementById(`new-${kind}-y-val`);
    if (sLbl) sLbl.innerText = `${scale}%`;
    if (xLbl) xLbl.innerText = `${x}%`;
    if (yLbl) yLbl.innerText = `${y}%`;

    if (img) img.style.transform = `translate(${x / 2}%, ${y / 2}%) scale(${scale / 100})`;
}

function refreshNewMediaCropper(kind) {
    const urlEl = document.getElementById(getNewMediaUrlInputId(kind));
    const box = document.getElementById(`new-${kind}-cropper-box`);
    const img = document.getElementById(`new-${kind}-crop-img`);
    if (!urlEl || !box || !img) return;

    const url = urlEl.value.trim();
    if (!url) {
        box.style.display = "none";
        return;
    }
    img.src = url;
    box.style.display = "block";
    updateNewMediaCropper(kind);
}

function resetNewMediaCropper(kind) {
    const sEl = document.getElementById(`new-${kind}-scale`);
    const xEl = document.getElementById(`new-${kind}-x`);
    const yEl = document.getElementById(`new-${kind}-y`);
    if (sEl) sEl.value = 100;
    if (xEl) xEl.value = 0;
    if (yEl) yEl.value = 0;
    updateNewMediaCropper(kind);
}

function clearNewMediaFormUI(kind, previewId, fileInputId) {
    const box = document.getElementById(`new-${kind}-cropper-box`);
    if (box) box.style.display = "none";
    resetNewMediaCropper(kind);
    const prev = previewId ? document.getElementById(previewId) : null;
    if (prev) { prev.src = ""; prev.style.display = "none"; }
    const fileEl = fileInputId ? document.getElementById(fileInputId) : null;
    if (fileEl) fileEl.value = "";
}

/* script.js er readCropperValues override: new-* form er slider o porbe */
function readCropperValues(prefixId) {
    const scaleEl = document.getElementById(`crop-scale-${prefixId}`);
    const xEl = document.getElementById(`crop-x-${prefixId}`);
    const yEl = document.getElementById(`crop-y-${prefixId}`);

    if (scaleEl || xEl || yEl) {
        return normalizeCropData({
            scale: scaleEl ? Number(scaleEl.value) : 1,
            x: xEl ? Number(xEl.value) : 0,
            y: yEl ? Number(yEl.value) : 0
        });
    }

    const nScale = document.getElementById(`${prefixId}-scale`);
    const nX = document.getElementById(`${prefixId}-x`);
    const nY = document.getElementById(`${prefixId}-y`);
    if (nScale || nX || nY) {
        return normalizeCropData({
            scale: (nScale ? Number(nScale.value) : 100) / 100,
            x: (nX ? Number(nX.value) : 0) / 2,
            y: (nY ? Number(nY.value) : 0) / 2
        });
    }

    return normalizeCropData({ scale: 1, x: 0, y: 0 });
}

/* script.js er handleGalleryImageUpload override: upload er por cropper o dekhabe */
function handleGalleryImageUpload(event, targetInputId, previewId, cropPrefixId = null) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showSuccessModal("ভুল ফাইল!", "দয়া করে একটি ছবি (Image) ফাইল সিলেক্ট করুন।", null, true);
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
            const maxDim = 900;
            let width = img.width;
            let height = img.height;

            if (width > maxDim || height > maxDim) {
                if (width > height) {
                    height = Math.round((height * maxDim) / width);
                    width = maxDim;
                } else {
                    width = Math.round((width * maxDim) / height);
                    height = maxDim;
                }
            }

            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);

            const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
            const inputEl = document.getElementById(targetInputId);
            if (inputEl) {
                inputEl.value = dataUrl;
                inputEl.dispatchEvent(new Event("input", { bubbles: true }));
            }

            const prevEl = previewId ? document.getElementById(previewId) : null;
            if (prevEl) {
                prevEl.src = dataUrl;
                prevEl.style.display = "block";
            }

            if (cropPrefixId) {
                syncMediaCropLive(cropPrefixId, dataUrl);
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

/* ---------------------------------------------------------------
   6) HTML button er naam e je function gulo chilo na
   --------------------------------------------------------------- */

/* "প্রোডাক্ট পাবলিশ করুন" button */
function addNewProductByAdmin() {
    /* HTML e checkbox id = ap-is-new, kintu addNewProduct() khoje ap-isnew */
    const realChk = document.getElementById("ap-is-new");
    let shim = document.getElementById("ap-isnew");
    if (!shim) {
        shim = document.createElement("input");
        shim.type = "checkbox";
        shim.id = "ap-isnew";
        shim.style.display = "none";
        document.body.appendChild(shim);
    }
    shim.checked = Boolean(realChk && realChk.checked);

    const before = allProducts.length;
    addNewProduct();

    if (allProducts.length > before) {
        shim.checked = false;
        if (realChk) realChk.checked = false;
        [["ap-img-preview", "ap-img-file"], ["ap-img2-preview", "ap-img2-file"], ["ap-img3-preview", "ap-img3-file"]].forEach(function (pair) {
            const prev = document.getElementById(pair[0]);
            if (prev) { prev.src = ""; prev.style.display = "none"; }
            const fileEl = document.getElementById(pair[1]);
            if (fileEl) fileEl.value = "";
        });
    }
}

/* "+ নতুন ক্যাটাগরি যোগ করুন" button */
function addNewCategory() {
    const nameEl = document.getElementById("new-cat-name");
    if (!nameEl || !nameEl.value.trim()) {
        showSuccessModal("ত্রুটি!", "ক্যাটাগরির নাম লিখুন।", null, true);
        return;
    }
    const before = categories.length;
    addCategory();
    if (categories.length > before) {
        clearNewMediaFormUI("cat", "new-cat-img-preview", "new-cat-img-file");
        updateFontStyleHelperPreview("category");
    }
}

/* "+ যোগ" (Brand) button */
function addNewBrandByAdmin() {
    const nameEl = document.getElementById("new-brand-name-input");
    const imgEl = document.getElementById("new-brand-img-input");
    const statusEl = document.getElementById("new-brand-status-select");

    const name = nameEl ? nameEl.value.trim() : "";
    if (!name) {
        showSuccessModal("ত্রুটি!", "ব্র্যান্ডের নাম লিখুন।", null, true);
        return;
    }
    if (brands.some(b => getBrandName(b).toLowerCase() === name.toLowerCase())) {
        showSuccessModal("সতর্কতা!", "এই ব্র্যান্ডটি ইতিমধ্যে আছে!", null, true);
        return;
    }

    const img = imgEl ? imgEl.value.trim() : "";
    const status = normalizeBrandStatus(statusEl ? statusEl.value : "Available", 0);
    const crop = readCropperValues("new-brand");

    brands.push({ name, img, status, crop });
    safeLocalStorageSet("sw_brands", brands);

    if (nameEl) nameEl.value = "";
    if (imgEl) imgEl.value = "";
    if (statusEl) statusEl.value = "Available";
    clearNewMediaFormUI("brand", "new-brand-img-preview", "new-brand-img-file");
    updateFontStyleHelperPreview("brand");

    refreshAllStoreViewsAfterSync();
    showSuccessModal("অভিনন্দন!", "নতুন ব্র্যান্ড যোগ হয়েছে!");
}

/* "+ যুক্ত" (Banner) button */
function addBannerImage() {
    const urlEl = document.getElementById("new-banner-url");
    if (!urlEl || !urlEl.value.trim()) {
        showSuccessModal("ত্রুটি!", "ব্যানারের ছবির URL দিন অথবা Gallery থেকে ছবি নিন।", null, true);
        return;
    }
    addBanner();
    clearNewMediaFormUI("banner", "new-banner-img-preview", "new-banner-img-file");
}

/* "সব প্রোডাক্টে ছাড় দিন" (৳) button */
function applyFlatDiscountToAllProducts() {
    applyFlatTkDiscountToAllProducts();
}

/* "লিংক সেভ করুন" button (Support tab) */
function saveSocialLinks() {
    const getVal = function (id) {
        const el = document.getElementById(id);
        return el ? el.value.trim() : "";
    };

    const soc = {
        ...safeJsonParse("sw_social", {}),
        supportWa: getVal("sup-wa"),
        supportMessenger: getVal("sup-messenger"),
        fb: getVal("soc-fb") || "https://facebook.com",
        wa: getVal("soc-wa") || "https://wa.me/8801339885546",
        messenger: getVal("soc-messenger") || "https://m.me"
    };

    safeLocalStorageSet("sw_social", soc);
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "সাপোর্ট ও সোশ্যাল মিডিয়া লিংক সেভ হয়েছে!");
}

/* "সেটিংস সেভ করুন" button (Settings tab) */
function saveAdminSettings() {
    const config = safeJsonParse("sw_config", {});
    const getVal = function (id) {
        const el = document.getElementById(id);
        return el ? el.value.trim() : "";
    };

    const brandName = getVal("set-brand-name");
    const logoUrl = getVal("set-logo-url");
    const pass = getVal("set-admin-pass");
    const phone = getVal("set-whatsapp-num").replace(/[^0-9]/g, "");
    const insideRaw = getVal("set-inside-tk");
    const outsideRaw = getVal("set-outside-tk");

    const insideNum = insideRaw === "" ? 60 : Number(insideRaw);
    const outsideNum = outsideRaw === "" ? 120 : Number(outsideRaw);
    if (!Number.isFinite(insideNum) || insideNum < 0 || !Number.isFinite(outsideNum) || outsideNum < 0) {
        showSuccessModal("ভুল সংখ্যা!", "ডেলিভারি চার্জ সঠিকভাবে দিন (যেমন: 60, 120)।", null, true);
        return;
    }

    const rangeEl = document.getElementById("page-logo-size-range");
    const logoHeight = rangeEl ? Number(rangeEl.value) : (Number(config.logoHeight) || 42);

    const updatedConfig = {
        ...config,
        brandName: brandName || "Glazed by K-Beauty",
        phone: phone || config.phone || "8801339885546",
        insideTk: String(Math.round(insideNum)),
        outsideTk: String(Math.round(outsideNum)),
        logoUrl: logoUrl || config.logoUrl || "",
        logoHeight: logoHeight,
        password: pass || config.password || DEFAULT_ADMIN_PASS
    };

    safeLocalStorageSet("sw_config", updatedConfig);
    loadAdminSettingsToUI();
    updateCheckoutTotalSummary();
    showSuccessModal("অভিনন্দন!", "সেটিংস সফলভাবে সেভ হয়েছে!");
}

/* "ডাটা ব্যাকআপ ডাউনলোড করুন (JSON)" button */
function downloadDataBackup() {
    const keys = [
        "sw_products", "sw_categories", "sw_brands", "sw_banners", "sw_config",
        "sw_social", "sw_brand_hero_cfg", "sw_orders", "sw_users", "sw_order_serial",
        "sw_section_font_styles", "sw_site_lang"
    ];
    const backup = { exportedAt: new Date().toISOString() };
    keys.forEach(function (k) {
        const raw = localStorage.getItem(k);
        if (raw === null) return;
        try { backup[k] = JSON.parse(raw); } catch (e) { backup[k] = raw; }
    });

    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `glazed-backup-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);

    showSuccessModal("ব্যাকআপ তৈরি!", "ডাটা ব্যাকআপ ফাইল ডাউনলোড শুরু হয়েছে।");
}
/* =====================================================================
   admin-fixes-2.js
   script.js er ekdom shesh e, ager admin-fixes.js code er NICHE paste korun.
   (ager code muchben na. Eta er por add hobe.)
   Ei code ta ja kore:
   - Device er asol model name (Chrome e "Android Device" er bodole)
   - Visitor er IP + shohor + ISP
   - Account kora user er nam er pashe green "Registered User" badge
   - Order e IP / device save, ar fake order er warning
   ===================================================================== */

/* ---------------------------------------------------------------
   1) Device name
   --------------------------------------------------------------- */
let __deviceHE = { model: "", platformVersion: "" };

(function loadDeviceHighEntropy() {
    try {
        if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
            navigator.userAgentData.getHighEntropyValues(["model", "platformVersion"]).then(function (v) {
                __deviceHE = {
                    model: String((v && v.model) || "").trim(),
                    platformVersion: String((v && v.platformVersion) || "").trim()
                };
                if (document.readyState === "complete" && typeof trackUserActivity === "function") {
                    trackUserActivity(false);
                }
            }).catch(function () {});
        }
    } catch (e) {}
})();

function guessPhoneBrandFromModel(model) {
    const m = String(model || "").trim();
    if (!m) return "";
    if (/^SM-/i.test(m)) return "Samsung";
    if (/^CPH\d/i.test(m)) return "OPPO";
    if (/^RMX\d/i.test(m)) return "realme";
    if (/^V\d{4}/i.test(m)) return "vivo";
    return "";
}

function getDeviceScreenInfo() {
    try {
        const w = Math.round(window.screen && window.screen.width ? window.screen.width : 0);
        const h = Math.round(window.screen && window.screen.height ? window.screen.height : 0);
        const dpr = window.devicePixelRatio ? Number(window.devicePixelRatio).toFixed(1).replace(/\.0$/, "") : "1";
        return w && h ? `${w}x${h} @${dpr}x` : "";
    } catch (e) {
        return "";
    }
}

/* script.js er detectUserDeviceName override */
function detectUserDeviceName() {
    const ua = String((navigator && navigator.userAgent) || "");
    let platformName = "Unknown Device";

    if (/android/i.test(ua)) {
        const modelMatch = ua.match(/Android\s+[\d.]+;\s*([^;)]+)\s*(?:Build|\))/i);
        const rawModel = modelMatch && modelMatch[1] ? modelMatch[1].replace(/\s*Build\/.*$/i, "").trim() : "";
        const uaModel = rawModel && !/^(linux|k|wv)$/i.test(rawModel) ? rawModel : "";
        const model = __deviceHE.model || uaModel;

        const verMatch = ua.match(/Android\s+([\d.]+)/i);
        const heVer = __deviceHE.platformVersion ? __deviceHE.platformVersion.split(".")[0] : "";
        const androidVer = heVer || (verMatch ? verMatch[1].split(".")[0] : "");

        if (model) {
            const brand = guessPhoneBrandFromModel(model);
            const alreadyHasBrand = brand && model.toLowerCase().indexOf(brand.toLowerCase()) === 0;
            platformName = `${brand && !alreadyHasBrand ? brand + " " : ""}${model} (Android${androidVer ? " " + androidVer : ""})`;
        } else {
            platformName = `Android${androidVer ? " " + androidVer : ""} Device`;
        }
    } else if (/iphone/i.test(ua)) {
        const iosMatch = ua.match(/OS\s+(\d+)[_.](\d+)/i);
        platformName = iosMatch ? `iPhone (iOS ${iosMatch[1]}.${iosMatch[2]})` : "iPhone";
    } else if (/ipad/i.test(ua)) {
        platformName = "iPad";
    } else if (/windows/i.test(ua)) {
        platformName = "Windows PC";
    } else if (/macintosh|mac os x/i.test(ua)) {
        platformName = "Mac";
    } else if (/linux/i.test(ua)) {
        platformName = "Linux Device";
    }

    let browserName = "Browser";
    if (/FBAN|FBAV|FB_IAB/i.test(ua)) browserName = "Facebook App";
    else if (/Instagram/i.test(ua)) browserName = "Instagram App";
    else if (/SamsungBrowser/i.test(ua)) browserName = "Samsung Browser";
    else if (/edg\//i.test(ua)) browserName = "Edge";
    else if (/opr\//i.test(ua) || /opera/i.test(ua)) browserName = "Opera";
    else if (/chrome\//i.test(ua) && !/edg\//i.test(ua)) browserName = "Chrome";
    else if (/firefox\//i.test(ua)) browserName = "Firefox";
    else if (/safari\//i.test(ua) && !/chrome\//i.test(ua)) browserName = "Safari";

    return `${platformName} · ${browserName}`;
}

/* ---------------------------------------------------------------
   2) IP + location
   --------------------------------------------------------------- */
let __visitorGeo = { ip: "", city: "", country: "", org: "" };

function loadVisitorGeoInfo() {
    try {
        const cached = JSON.parse(sessionStorage.getItem("sw_visitor_geo") || "null");
        if (cached && cached.ip) {
            __visitorGeo = cached;
            return;
        }
    } catch (e) {}

    const fetchJsonWithTimeout = function (url) {
        const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);
        return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
            .then(function (r) { return r.json(); })
            .finally(function () { clearTimeout(timer); });
    };

    fetchJsonWithTimeout("https://ipapi.co/json/")
        .then(function (d) {
            if (!d || !d.ip) throw new Error("no ip");
            __visitorGeo = {
                ip: String(d.ip),
                city: String(d.city || ""),
                country: String(d.country_name || ""),
                org: String(d.org || "")
            };
        })
        .catch(function () {
            return fetchJsonWithTimeout("https://api.ipify.org?format=json").then(function (d) {
                __visitorGeo = { ip: String((d && d.ip) || ""), city: "", country: "", org: "" };
            });
        })
        .then(function () {
            if (!__visitorGeo.ip) return;
            try { sessionStorage.setItem("sw_visitor_geo", JSON.stringify(__visitorGeo)); } catch (e) {}
            if (document.readyState === "complete" && typeof trackUserActivity === "function") {
                trackUserActivity(false);
            }
        })
        .catch(function () {});
}
loadVisitorGeoInfo();

function getVisitorIpLocationText() {
    return [__visitorGeo.city, __visitorGeo.country].filter(Boolean).join(", ");
}

/* ---------------------------------------------------------------
   3) Activity tracking (script.js er function override)
   --------------------------------------------------------------- */
function trackUserActivity(isLeaving = false) {
    const { sessionId, enteredAt } = getOrCreateCurrentSession();
    const now = Date.now();
    const durationSec = Math.max(0, Math.round((now - enteredAt) / 1000));
    const isOnline = !isLeaving && !document.hidden;

    const clientKey = getUniqueClientKey();
    const phone = currentUser && currentUser.phone ? normalizeBdPhone(currentUser.phone) : "";
    const deviceName = detectUserDeviceName();
    const accountName = currentUser && currentUser.name ? String(currentUser.name).trim() : "";
    const userName = accountName ? `${accountName} (${deviceName})` : deviceName;

    const activityMap = safeJsonParse("sw_user_activity", {});
    const prevEntry = activityMap[sessionId] || {};

    const entry = {
        sessionId,
        clientKey,
        phone: phone || prevEntry.phone || "",
        userName: userName || prevEntry.userName || deviceName,
        accountName: accountName,
        isRegistered: Boolean(phone),
        deviceName: deviceName || prevEntry.deviceName || "Unknown Device",
        screenInfo: getDeviceScreenInfo() || prevEntry.screenInfo || "",
        clientIp: __visitorGeo.ip || prevEntry.clientIp || "",
        ipLocation: getVisitorIpLocationText() || prevEntry.ipLocation || "",
        ipOrg: __visitorGeo.org || prevEntry.ipOrg || "",
        isOnline,
        enteredAt: prevEntry.enteredAt || enteredAt,
        lastActiveAt: now,
        exitedAt: isOnline ? null : now,
        durationSec,
        pagePath: (window.location && window.location.pathname) || "/"
    };

    activityMap[sessionId] = entry;
    localStorage.setItem("sw_user_activity", JSON.stringify(activityMap));

    if (firebaseInitialized && firebaseDb && !isApplyingRemoteSync) {
        try {
            bindFirebaseSessionDisconnect(sessionId, entry.enteredAt);
            firebaseDb.ref(`store_sync/user_activity/${sessionId}`).set(sanitizeForFirebase(entry)).catch(() => {});
        } catch (err) {}
    }

    renderAdminActivitySection();
}

/* script.js er renderAdminActivitySection override */
function renderAdminActivitySection() {
    removeProductRatingUI();
    const box = document.getElementById("admin-activity-list-box");
    const activityMap = safeJsonParse("sw_user_activity", {});
    const now = Date.now();

    const list = Object.values(activityMap || {})
        .filter(item => item && typeof item === "object")
        .sort((a, b) => Number(b.lastActiveAt || b.enteredAt || 0) - Number(a.lastActiveAt || a.enteredAt || 0));

    let onlineCount = 0;
    list.forEach(act => {
        const lastTs = Number(act.lastActiveAt || act.enteredAt || 0);
        const isLive = Boolean(act.isOnline) && (now - lastTs) <= ACTIVE_WINDOW_MS;
        if (isLive) onlineCount++;
    });

    updateActivityCounterElements(onlineCount, list.length);

    if (!box) return;

    if (!list.length) {
        box.innerHTML = `<div style="padding:14px; text-align:center; color:#64748b; font-size:0.82rem; background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">এখনো কোনো Activity লগ পাওয়া যায়নি।</div>`;
        return;
    }

    let html = "";

    list.slice(0, 40).forEach(act => {
        const enteredTs = Number(act.enteredAt || now);
        const lastTs = Number(act.lastActiveAt || enteredTs);
        const isLive = Boolean(act.isOnline) && (now - lastTs) <= ACTIVE_WINDOW_MS;
        const exitTs = isLive ? null : Number(act.exitedAt || lastTs);
        const liveDurationSec = isLive
            ? Math.max(0, Math.round((now - enteredTs) / 1000))
            : Math.max(0, Number(act.durationSec || Math.round((lastTs - enteredTs) / 1000)));

        const deviceStr = act.deviceName || "Unknown Device";
        const isReg = act.isRegistered !== undefined ? Boolean(act.isRegistered) : Boolean(act.phone);

        let displayName = String(act.accountName || "").trim();
        if (!displayName && isReg) {
            displayName = String(act.userName || "").split(" (")[0].trim();
        }
        const titleText = isReg ? (displayName || "Registered User") : "Guest Visitor";

        const regBadge = isReg
            ? `<span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:800;"><i class="fa-solid fa-user-check"></i> Registered User</span>`
            : `<span style="background:#f1f5f9; color:#64748b; border:1px solid #e2e8f0; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:700;"><i class="fa-regular fa-user"></i> Guest</span>`;

        const statusBadge = isLive
            ? `<span style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:700; white-space:nowrap;">● Online / Active</span>`
            : `<span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:700; white-space:nowrap;">○ Left / Offline</span>`;

        const ipText = act.clientIp
            ? `<span style="font-weight:800; color:#0f172a;">${escapeHtmlAttr(act.clientIp)}</span>${act.ipLocation ? ` · ${escapeHtmlAttr(act.ipLocation)}` : ""}${act.ipOrg ? ` · ${escapeHtmlAttr(act.ipOrg)}` : ""}`
            : `<span style="color:#94a3b8;">N/A</span>`;

        const phoneLine = (isReg && act.phone)
            ? `<div><b>ফোন (Phone):</b> <span style="font-weight:700; color:#0f172a;">+88${escapeHtmlAttr(act.phone)}</span></div>`
            : "";

        const screenLine = act.screenInfo
            ? ` <span style="color:#94a3b8;">(${escapeHtmlAttr(act.screenInfo)})</span>`
            : "";

        const borderColor = isReg ? "#86efac" : "#e2e8f0";
        const leftBar = isReg ? "border-left:4px solid #22c55e;" : "";

        html += `
            <div style="background:#ffffff; border:1px solid ${borderColor}; ${leftBar} border-radius:12px; padding:11px; margin-bottom:9px; box-sizing:border-box;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:5px;">
                    <div style="min-width:0;">
                        <div style="font-size:0.88rem; font-weight:800; color:#0f172a; word-break:break-word;">${escapeHtmlAttr(titleText)}</div>
                        <div style="margin-top:4px;">${regBadge}</div>
                    </div>
                    ${statusBadge}
                </div>
                <div style="font-size:0.74rem; color:#475569; line-height:1.6;">
                    ${phoneLine}
                    <div><b>ডিভাইস (Device):</b> <span style="font-weight:700; color:#0f172a;">${escapeHtmlAttr(deviceStr)}</span>${screenLine}</div>
                    <div><b>IP:</b> ${ipText}</div>
                    <div><b>ঢুকেছে (Entered):</b> ${escapeHtmlAttr(formatReadableOrderDate(enteredTs))}</div>
                    <div><b>${isLive ? "সর্বশেষ সক্রিয় (Last Seen):" : "বের হয়েছে / অফলাইন:"}</b> ${escapeHtmlAttr(formatReadableOrderDate(isLive ? lastTs : exitTs))}</div>
                    <div><b>সাইটে ছিল (Duration):</b> <span style="font-weight:800; color:#be185d;">${escapeHtmlAttr(formatDurationHuman(liveDurationSec))}</span></div>
                </div>
            </div>
        `;
    });

    box.innerHTML = html;
}

/* ---------------------------------------------------------------
   4) Order e IP / device save
   --------------------------------------------------------------- */
const __origFinalizeAppOrderFix2 = finalizeAppOrder;
finalizeAppOrder = function () {
    const before = safeJsonParse("sw_orders", []).length;
    __origFinalizeAppOrderFix2();
    try {
        const orders = safeJsonParse("sw_orders", []);
        if (orders.length > before && orders[0] && !orders[0].deviceName) {
            orders[0].clientIp = __visitorGeo.ip || "";
            orders[0].ipLocation = getVisitorIpLocationText();
            orders[0].ipOrg = __visitorGeo.org || "";
            orders[0].deviceName = detectUserDeviceName();
            orders[0].screenInfo = getDeviceScreenInfo();
            safeLocalStorageSet("sw_orders", orders);
        }
    } catch (e) {}
};

/* ---------------------------------------------------------------
   5) Admin order card e IP / device + fake order warning
   --------------------------------------------------------------- */
function enrichOrderCardsWithIp() {
    const container = document.getElementById("admin-orders-container");
    if (!container) return;
    const orders = safeJsonParse("sw_orders", []);

    container.querySelectorAll(".modern-order-card").forEach(card => {
        if (card.querySelector(".admin-ip-meta")) return;
        const idEl = card.querySelector(".order-card-id");
        if (!idEl) return;
        const idMatch = String(idEl.innerText || "").match(/#\s*(\d+)/);
        if (!idMatch) return;
        const ord = orders.find(o => String(o.id) === idMatch[1]);
        if (!ord) return;

        const ip = String(ord.clientIp || "");
        const ck = String(ord.clientKey || "");
        const ph = normalizeBdPhone(ord.phone);

        const others = orders.filter(o => String(o.id) !== String(ord.id));
        const sameIp = ip ? others.filter(o => String(o.clientIp || "") === ip) : [];
        const sameDevice = ck ? others.filter(o => String(o.clientKey || "") === ck) : [];
        const samePhone = ph ? others.filter(o => normalizeBdPhone(o.phone) === ph) : [];

        const rejectedSame = others.filter(o =>
            normalizeOrderStatus(o.status) === "Rejected" &&
            ((ip && String(o.clientIp || "") === ip) || (ck && String(o.clientKey || "") === ck) || (ph && normalizeBdPhone(o.phone) === ph))
        ).length;

        const chip = function (bg, color, border, text) {
            return `<span style="display:inline-block; background:${bg}; color:${color}; border:1px solid ${border}; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:800; margin:3px 4px 0 0;">${text}</span>`;
        };

        let warnHtml = "";
        if (rejectedSame > 0) {
            warnHtml += chip("#fef2f2", "#b91c1c", "#fecaca", `🚫 আগে ${rejectedSame}টি অর্ডার Reject করা হয়েছে (একই IP/ডিভাইস/ফোন)`);
        }
        if (sameIp.length > 0) {
            warnHtml += chip("#fff7ed", "#c2410c", "#fed7aa", `⚠ একই IP থেকে আরও ${sameIp.length}টি অর্ডার`);
        }
        if (sameDevice.length > 0) {
            warnHtml += chip("#fff7ed", "#c2410c", "#fed7aa", `⚠ একই ডিভাইস থেকে আরও ${sameDevice.length}টি অর্ডার`);
        }
        if (samePhone.length > 0) {
            warnHtml += chip("#fefce8", "#a16207", "#fde68a", `⚠ একই ফোন নম্বরে আরও ${samePhone.length}টি অর্ডার`);
        }

        const ipText = ip
            ? `<b style="color:#0f172a;">${escapeHtmlAttr(ip)}</b>${ord.ipLocation ? ` · ${escapeHtmlAttr(ord.ipLocation)}` : ""}${ord.ipOrg ? ` · ${escapeHtmlAttr(ord.ipOrg)}` : ""}`
            : `<span style="color:#94a3b8;">N/A (পুরনো অর্ডার বা IP পাওয়া যায়নি)</span>`;

        const deviceText = ord.deviceName
            ? `<b style="color:#0f172a;">${escapeHtmlAttr(ord.deviceName)}</b>${ord.screenInfo ? ` <span style="color:#94a3b8;">(${escapeHtmlAttr(ord.screenInfo)})</span>` : ""}`
            : `<span style="color:#94a3b8;">N/A</span>`;

        const meta = document.createElement("div");
        meta.className = "admin-ip-meta";
        meta.style.cssText = "margin:8px 0; padding:8px 10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; font-size:0.76rem; color:#475569; line-height:1.55;";
        meta.innerHTML = `
            <div><b>IP:</b> ${ipText}</div>
            <div><b>Device:</b> ${deviceText}</div>
            ${warnHtml ? `<div style="margin-top:2px;">${warnHtml}</div>` : ""}
        `;

        const anchor = card.querySelector(".order-cust-block");
        if (anchor && anchor.parentNode) {
            anchor.parentNode.insertBefore(meta, anchor.nextSibling);
        } else {
            card.appendChild(meta);
        }
    });
}

(function watchOrdersForIp() {
    const container = document.getElementById("admin-orders-container");
    if (!container || typeof MutationObserver === "undefined") return;
    let timer = null;
    new MutationObserver(function () {
        clearTimeout(timer);
        timer = setTimeout(enrichOrderCardsWithIp, 60);
    }).observe(container, { childList: true, subtree: true });
})();
/* =====================================================================
   admin-fixes-3.js
   script.js er ekdom shesh e, admin-fixes-2.js code er NICHE paste korun.
   Ager kono code muchben na.
   Ei code IP khujar system ta aro mojbut kore:
   - ek service kaj na korle porer service e try kore (5 ta service)
   - shob fail hole 15 second por abar try kore (max 3 bar)
   --------------------------------------------------------------------- */

function loadVisitorGeoInfo() {
    try {
        const cached = JSON.parse(sessionStorage.getItem("sw_visitor_geo") || "null");
        if (cached && cached.ip) {
            __visitorGeo = cached;
            return;
        }
    } catch (e) {}

    const timeoutFetch = function (url) {
        const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);
        return fetch(url, ctrl ? { signal: ctrl.signal, cache: "no-store" } : { cache: "no-store" })
            .then(function (res) {
                if (!res.ok) throw new Error("bad status");
                return res;
            })
            .finally(function () { clearTimeout(timer); });
    };

    const sources = [
        function () {
            return timeoutFetch("https://ipapi.co/json/").then(function (r) { return r.json(); }).then(function (d) {
                if (!d || !d.ip) throw new Error("no ip");
                return { ip: String(d.ip), city: String(d.city || ""), country: String(d.country_name || ""), org: String(d.org || "") };
            });
        },
        function () {
            return timeoutFetch("https://ipwho.is/").then(function (r) { return r.json(); }).then(function (d) {
                if (!d || !d.success || !d.ip) throw new Error("no ip");
                return {
                    ip: String(d.ip),
                    city: String(d.city || ""),
                    country: String(d.country || ""),
                    org: String((d.connection && (d.connection.isp || d.connection.org)) || "")
                };
            });
        },
        function () {
            return timeoutFetch("https://api.ipify.org?format=json").then(function (r) { return r.json(); }).then(function (d) {
                if (!d || !d.ip) throw new Error("no ip");
                return { ip: String(d.ip), city: "", country: "", org: "" };
            });
        },
        function () {
            return timeoutFetch("https://www.cloudflare.com/cdn-cgi/trace").then(function (r) { return r.text(); }).then(function (t) {
                const m = String(t || "").match(/^ip=(.+)$/m);
                if (!m) throw new Error("no ip");
                return { ip: m[1].trim(), city: "", country: "", org: "" };
            });
        },
        function () {
            return timeoutFetch("https://icanhazip.com").then(function (r) { return r.text(); }).then(function (t) {
                const ip = String(t || "").trim();
                if (!ip || ip.length > 45) throw new Error("no ip");
                return { ip: ip, city: "", country: "", org: "" };
            });
        }
    ];

    let idx = 0;
    const tryNext = function () {
        if (idx >= sources.length) {
            window.__geoRetryCount = (window.__geoRetryCount || 0) + 1;
            if (window.__geoRetryCount <= 3) {
                setTimeout(loadVisitorGeoInfo, 15000);
            }
            return;
        }
        sources[idx++]().then(function (geo) {
            __visitorGeo = geo;
            try { sessionStorage.setItem("sw_visitor_geo", JSON.stringify(geo)); } catch (e) {}
            if (document.readyState === "complete" && typeof trackUserActivity === "function") {
                trackUserActivity(false);
            }
        }).catch(tryNext);
    };
    tryNext();
}
/* =====================================================================
   admin-fixes-4.js
   script.js er ekdom shesh e, admin-fixes-3.js code er NICHE paste korun.
   Ager kono code muchben na.
   Activity list ager moto lafay (upor-niche) na, tai list er sort thik kora hoyeche:
   notun je ashe se sobar upore, tarpor jar entry shesh e, e bhabe stable thakbe.
   ===================================================================== */

/* renderAdminActivitySection: ekhon shudhu "kokhon dhukse" (Entered) onujayi shajano, tai upor-niche lafay na */
function renderAdminActivitySection() {
    removeProductRatingUI();
    const box = document.getElementById("admin-activity-list-box");
    const activityMap = safeJsonParse("sw_user_activity", {});
    const now = Date.now();

    const list = Object.values(activityMap || {})
        .filter(item => item && typeof item === "object")
        .sort((a, b) => {
            const diff = Number(b.enteredAt || 0) - Number(a.enteredAt || 0);
            if (diff !== 0) return diff;
            return String(a.sessionId || "").localeCompare(String(b.sessionId || ""));
        });

    let onlineCount = 0;
    list.forEach(act => {
        const lastTs = Number(act.lastActiveAt || act.enteredAt || 0);
        const isLive = Boolean(act.isOnline) && (now - lastTs) <= ACTIVE_WINDOW_MS;
        if (isLive) onlineCount++;
    });

    updateActivityCounterElements(onlineCount, list.length);

    if (!box) return;

    if (!list.length) {
        box.innerHTML = `<div style="padding:14px; text-align:center; color:#64748b; font-size:0.82rem; background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">এখনো কোনো Activity লগ পাওয়া যায়নি।</div>`;
        return;
    }

    let html = "";

    list.slice(0, 40).forEach(act => {
        const enteredTs = Number(act.enteredAt || now);
        const lastTs = Number(act.lastActiveAt || enteredTs);
        const isLive = Boolean(act.isOnline) && (now - lastTs) <= ACTIVE_WINDOW_MS;
        const exitTs = isLive ? null : Number(act.exitedAt || lastTs);
        const liveDurationSec = isLive
            ? Math.max(0, Math.round((now - enteredTs) / 1000))
            : Math.max(0, Number(act.durationSec || Math.round((lastTs - enteredTs) / 1000)));

        const deviceStr = act.deviceName || "Unknown Device";
        const isReg = act.isRegistered !== undefined ? Boolean(act.isRegistered) : Boolean(act.phone);

        let displayName = String(act.accountName || "").trim();
        if (!displayName && isReg) {
            displayName = String(act.userName || "").split(" (")[0].trim();
        }
        const titleText = isReg ? (displayName || "Registered User") : "Guest Visitor";

        const regBadge = isReg
            ? `<span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:800;"><i class="fa-solid fa-user-check"></i> Registered User</span>`
            : `<span style="background:#f1f5f9; color:#64748b; border:1px solid #e2e8f0; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:700;"><i class="fa-regular fa-user"></i> Guest</span>`;

        const statusBadge = isLive
            ? `<span style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:700; white-space:nowrap;">● Online / Active</span>`
            : `<span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:2px 9px; font-size:0.7rem; font-weight:700; white-space:nowrap;">○ Left / Offline</span>`;

        const ipText = act.clientIp
            ? `<span style="font-weight:800; color:#0f172a;">${escapeHtmlAttr(act.clientIp)}</span>${act.ipLocation ? ` · ${escapeHtmlAttr(act.ipLocation)}` : ""}${act.ipOrg ? ` · ${escapeHtmlAttr(act.ipOrg)}` : ""}`
            : `<span style="color:#94a3b8;">N/A</span>`;

        const phoneLine = (isReg && act.phone)
            ? `<div><b>ফোন (Phone):</b> <span style="font-weight:700; color:#0f172a;">+88${escapeHtmlAttr(act.phone)}</span></div>`
            : "";

        const screenLine = act.screenInfo
            ? ` <span style="color:#94a3b8;">(${escapeHtmlAttr(act.screenInfo)})</span>`
            : "";

        const borderColor = isReg ? "#86efac" : "#e2e8f0";
        const leftBar = isReg ? "border-left:4px solid #22c55e;" : "";

        html += `
            <div style="background:#ffffff; border:1px solid ${borderColor}; ${leftBar} border-radius:12px; padding:11px; margin-bottom:9px; box-sizing:border-box;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:5px;">
                    <div style="min-width:0;">
                        <div style="font-size:0.88rem; font-weight:800; color:#0f172a; word-break:break-word;">${escapeHtmlAttr(titleText)}</div>
                        <div style="margin-top:4px;">${regBadge}</div>
                    </div>
                    ${statusBadge}
                </div>
                <div style="font-size:0.74rem; color:#475569; line-height:1.6;">
                    ${phoneLine}
                    <div><b>ডিভাইস (Device):</b> <span style="font-weight:700; color:#0f172a;">${escapeHtmlAttr(deviceStr)}</span>${screenLine}</div>
                    <div><b>IP:</b> ${ipText}</div>
                    <div><b>ঢুকেছে (Entered):</b> ${escapeHtmlAttr(formatReadableOrderDate(enteredTs))}</div>
                    <div><b>${isLive ? "সর্বশেষ সক্রিয় (Last Seen):" : "বের হয়েছে / অফলাইন:"}</b> ${escapeHtmlAttr(formatReadableOrderDate(isLive ? lastTs : exitTs))}</div>
                    <div><b>সাইটে ছিল (Duration):</b> <span style="font-weight:800; color:#be185d;">${escapeHtmlAttr(formatDurationHuman(liveDurationSec))}</span></div>
                </div>
            </div>
        `;
    });

    if (window.__lastActivityHtml === html && box.innerHTML) return;
    window.__lastActivityHtml = html;
    box.innerHTML = html;
}
/* =====================================================================
   admin-fixes-5.js  -  Activity section er notun design
   script.js er ekdom shesh e, admin-fixes-4.js code er NICHE paste korun.
   Ager kono code muchben na.
   Ager "Visitor Entry, Exit & Time Spent" card er jaygay notun design hobe:
   Visitor Activity > Active Visitors > Previous Sessions > Activity Insights.
   Upore shudhu 2 ta card thakbe (Currently On Site, Tracked Visitors).
   ===================================================================== */

function ensureActivityV2Styles() {
    if (document.getElementById("actv2-styles")) return;
    const st = document.createElement("style");
    st.id = "actv2-styles";
    st.textContent = `
        #actv2-shell { margin-top: 4px; }
        .actv2-card { background:#ffffff; border:1px solid #f1e4ea; border-radius:18px; padding:14px; margin-bottom:12px; box-shadow:0 2px 8px rgba(15,23,42,0.04); box-sizing:border-box; }
        .actv2-head { display:flex; justify-content:space-between; align-items:flex-start; gap:8px; }
        .actv2-title { font-size:1.08rem; font-weight:800; color:#0f172a; line-height:1.2; }
        .actv2-sub { font-size:0.76rem; color:#64748b; margin-top:3px; }
        .actv2-head-actions { display:flex; flex-direction:column; align-items:flex-end; gap:8px; flex-shrink:0; }
        .actv2-live { background:#dcfce7; color:#15803d; border-radius:999px; padding:2px 11px; font-size:0.68rem; font-weight:800; letter-spacing:0.5px; }
        .actv2-clear { background:#ffe4e6; color:#be123c; border:1px solid #fecdd3; border-radius:999px; padding:5px 12px; font-size:0.74rem; font-weight:800; cursor:pointer; }
        .actv2-div { height:1px; background:#f1f5f9; margin:12px 0; }
        .actv2-sec { display:flex; justify-content:space-between; align-items:center; margin:2px 0 10px; }
        .actv2-sec b { font-size:0.98rem; color:#0f172a; }
        .actv2-pill-green { background:#dcfce7; color:#15803d; border-radius:999px; padding:3px 10px; font-size:0.68rem; font-weight:800; letter-spacing:0.4px; white-space:nowrap; }
        .actv2-pill-grey { background:#f1f5f9; color:#64748b; border-radius:999px; padding:3px 10px; font-size:0.68rem; font-weight:800; letter-spacing:0.4px; white-space:nowrap; }
        .actv2-pill-red { background:#ffe4e6; color:#be123c; border-radius:999px; padding:3px 10px; font-size:0.68rem; font-weight:800; letter-spacing:0.4px; white-space:nowrap; }
        .actv2-pill-amber { background:#fef3c7; color:#b45309; border-radius:999px; padding:3px 10px; font-size:0.68rem; font-weight:800; letter-spacing:0.4px; white-space:nowrap; }
        .actv2-visitor { border-radius:16px; padding:14px; margin-bottom:10px; box-sizing:border-box; }
        .actv2-active { background:#f0fdf4; border:1px solid #bbf7d0; }
        .actv2-prev { background:#fff6f8; border:1px solid #fecdd3; }
        .actv2-prev.actv2-reg { border-left:4px solid #22c55e; }
        .actv2-v-top { display:flex; justify-content:space-between; align-items:center; gap:8px; }
        .actv2-v-kind { font-size:0.98rem; font-weight:800; color:#0f172a; }
        .actv2-v-name { font-size:1.45rem; font-weight:800; color:#0f172a; margin:6px 0 6px; word-break:break-word; }
        .actv2-chip { display:inline-block; border-radius:8px; padding:3px 9px; font-size:0.68rem; font-weight:800; letter-spacing:0.5px; }
        .actv2-chip-green { background:#dcfce7; color:#15803d; border:1px solid #86efac; }
        .actv2-chip-grey { background:#f1f5f9; color:#64748b; border:1px solid #e2e8f0; }
        .actv2-row-l { color:#64748b; font-size:0.84rem; margin:10px 0 4px; display:flex; align-items:center; gap:7px; }
        .actv2-row-l i { color:#64748b; width:16px; text-align:center; }
        .actv2-row-v { color:#0f172a; font-size:0.92rem; font-weight:600; word-break:break-word; }
        .actv2-row-v small { color:#94a3b8; font-weight:500; }
        .actv2-ipbox { background:#ffffff; border:1px solid #e2e8f0; border-radius:14px; padding:12px; margin:12px 0; }
        .actv2-ip-h { font-size:0.76rem; font-weight:800; color:#475569; letter-spacing:0.4px; display:flex; align-items:center; gap:7px; }
        .actv2-ip-h i { color:#7c3aed; }
        .actv2-ip-v { font-size:1.4rem; font-weight:800; color:#be185d; margin:4px 0 2px; word-break:break-all; }
        .actv2-ip-v.actv2-na { color:#94a3b8; font-size:1.1rem; }
        .actv2-ip-sub { font-size:0.74rem; color:#64748b; }
        .actv2-kv { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; font-size:0.82rem; margin:8px 0; }
        .actv2-kv span:first-child { color:#64748b; }
        .actv2-kv span:last-child { color:#0f172a; text-align:right; }
        .actv2-time { display:flex; justify-content:space-between; align-items:center; margin-top:2px; }
        .actv2-time span:first-child { color:#64748b; font-size:0.86rem; }
        .actv2-dur { color:#be185d; font-size:1.4rem; font-weight:800; }
        .actv2-prev .actv2-dur { font-size:1.05rem; }
        .actv2-line { font-size:0.82rem; color:#64748b; margin:7px 0; word-break:break-word; }
        .actv2-line b { color:#475569; font-weight:600; }
        .actv2-empty { padding:14px; text-align:center; color:#64748b; font-size:0.82rem; background:#f8fafc; border-radius:12px; border:1px dashed #e2e8f0; margin-bottom:10px; }
        .actv2-more { display:block; margin:6px auto 0; background:transparent; border:none; color:#be185d; font-weight:700; font-size:0.86rem; cursor:pointer; padding:6px 10px; }
        .actv2-ins-row { display:flex; justify-content:space-between; align-items:center; padding:9px 0; font-size:0.88rem; color:#475569; }
        .actv2-foot { text-align:center; padding:10px 0 4px; }
        .actv2-foot-brand { font-size:1.25rem; font-weight:800; color:#be185d; }
        .actv2-foot-sub { font-size:0.7rem; color:#94a3b8; letter-spacing:0.6px; margin-top:3px; }
    `;
    document.head.appendChild(st);
}

function ensureActivityV2Shell() {
    const tab = document.getElementById("tab-activity");
    if (!tab) return false;
    if (document.getElementById("actv2-shell")) return true;

    ensureActivityV2Styles();

    /* upore shudhu 2 ta card: icon thik kora */
    const firstIcon = tab.querySelector(".prod-stat-card.stat-green .prod-stat-icon i");
    if (firstIcon) firstIcon.className = "fa-solid fa-user-group";

    const shell = document.createElement("div");
    shell.id = "actv2-shell";
    shell.innerHTML = `
        <div class="actv2-card">
            <div class="actv2-head">
                <div>
                    <div class="actv2-title">Visitor Activity</div>
                    <div class="actv2-sub">Visitor entry, exit &amp; session history</div>
                </div>
                <div class="actv2-head-actions">
                    <span class="actv2-live">LIVE</span>
                    <button type="button" class="actv2-clear" id="actv2-clear-btn"><i class="fa-solid fa-trash-can"></i> Clear History</button>
                </div>
            </div>
            <div class="actv2-div"></div>

            <div class="actv2-sec"><b>Active Visitors</b><span class="actv2-pill-green" id="actv2-active-pill">00 ACTIVE</span></div>
            <div id="actv2-active-list"></div>

            <div class="actv2-sec" style="margin-top:16px;"><b>Previous Sessions</b><span class="actv2-pill-grey">HISTORY</span></div>
            <div id="admin-activity-list-box"></div>
            <button type="button" class="actv2-more" id="actv2-more-btn" style="display:none;"><i class="fa-solid fa-clock-rotate-left"></i> More Visitor History</button>
        </div>

        <div class="actv2-card">
            <div class="actv2-title" style="margin-bottom:6px;">Activity Insights</div>
            <div class="actv2-ins-row"><span>Live Visitor Monitoring</span><span class="actv2-pill-green">Enabled</span></div>
            <div class="actv2-ins-row"><span>Entry &amp; Exit Tracking</span><span class="actv2-pill-green">Enabled</span></div>
            <div class="actv2-ins-row"><span>Session Duration</span><span class="actv2-pill-green">Enabled</span></div>
            <div class="actv2-ins-row"><span>Device Detection</span><span class="actv2-pill-green">Enabled</span></div>
            <div class="actv2-ins-row"><span>IP Address Tracking</span><span class="actv2-pill-green" id="actv2-ip-status">Enabled</span></div>
        </div>

        <div class="actv2-foot">
            <div class="actv2-foot-brand" id="actv2-brand">Glazed by K-Beauty</div>
            <div class="actv2-foot-sub">PREMIUM STORE MANAGEMENT SYSTEM</div>
        </div>
    `;

    const oldList = document.getElementById("admin-activity-list-box");
    const oldCard = oldList ? oldList.closest(".prod-form-card") : null;
    if (oldCard) {
        oldCard.replaceWith(shell);
    } else {
        tab.appendChild(shell);
    }

    const moreBtn = document.getElementById("actv2-more-btn");
    if (moreBtn) {
        moreBtn.addEventListener("click", function () {
            const total = Number(moreBtn.getAttribute("data-total") || 0);
            const limit = Number(window.__actv2PrevLimit || 3);
            window.__actv2PrevLimit = limit >= total ? 3 : limit + 5;
            window.__actv2PrevKey = "";
            renderAdminActivitySection();
        });
    }
    return true;
}

function formatEntryExitRange(enterTs, exitTs) {
    const a = String(formatReadableOrderDate(enterTs));
    const b = String(formatReadableOrderDate(exitTs));
    const aParts = a.split(" · ");
    const bParts = b.split(" · ");
    if (aParts.length === 2 && bParts.length === 2 && aParts[0] === bParts[0]) {
        return `${a} → ${bParts[1]}`;
    }
    return `${a} → ${b}`;
}

function getActivityLocationText(act) {
    const parts = String(act.ipLocation || "").split(",").map(s => s.trim()).filter(Boolean);
    const city = parts[0] || "";
    const country = parts[1] || "";
    return [country, city, act.ipOrg || ""].filter(Boolean).join(" · ");
}

function buildActiveVisitorCard(act, now, durMap) {
    const enteredTs = Number(act.enteredAt || now);
    const lastTs = Number(act.lastActiveAt || enteredTs);
    const isReg = act.isRegistered !== undefined ? Boolean(act.isRegistered) : Boolean(act.phone);
    let displayName = String(act.accountName || "").trim();
    if (!displayName && isReg) displayName = String(act.userName || "").split(" (")[0].trim();

    const sid = String(act.sessionId || "");
    durMap[sid] = formatDurationHuman(Math.max(0, Math.round((now - enteredTs) / 1000)));

    const locText = getActivityLocationText(act);
    const ipHtml = act.clientIp
        ? `<div class="actv2-ip-v">${escapeHtmlAttr(act.clientIp)}</div><div class="actv2-ip-sub">${escapeHtmlAttr(locText || "Location unavailable")}</div>`
        : `<div class="actv2-ip-v actv2-na">N/A</div><div class="actv2-ip-sub">IP পাওয়া যায়নি</div>`;

    const screenHtml = act.screenInfo ? ` <small>(${escapeHtmlAttr(act.screenInfo)})</small>` : "";

    return `
        <div class="actv2-visitor actv2-active">
            <div class="actv2-v-top">
                <div class="actv2-v-kind">${isReg ? "Registered User" : "Guest Visitor"}</div>
                <span class="actv2-pill-green">● ONLINE</span>
            </div>
            ${isReg ? `<div class="actv2-v-name">${escapeHtmlAttr(displayName || "Customer")}</div>` : `<div style="height:6px;"></div>`}
            <span class="actv2-chip ${isReg ? "actv2-chip-green" : "actv2-chip-grey"}">${isReg ? "USER ACCOUNT" : "GUEST"}</span>
            <div class="actv2-div"></div>
            ${isReg && act.phone ? `<div class="actv2-row-l"><i class="fa-solid fa-phone"></i> Phone Number</div><div class="actv2-row-v">+88${escapeHtmlAttr(act.phone)}</div>` : ""}
            <div class="actv2-row-l"><i class="fa-solid fa-mobile-screen-button"></i> Device Information</div>
            <div class="actv2-row-v">${escapeHtmlAttr(act.deviceName || "Unknown Device")}${screenHtml}</div>
            <div class="actv2-ipbox">
                <div class="actv2-ip-h"><i class="fa-solid fa-globe"></i> IP ADDRESS</div>
                ${ipHtml}
            </div>
            <div class="actv2-kv"><span>Entered</span><span>${escapeHtmlAttr(formatReadableOrderDate(enteredTs))}</span></div>
            <div class="actv2-kv"><span>Last Seen</span><span>${escapeHtmlAttr(formatReadableOrderDate(lastTs))}</span></div>
            <div class="actv2-div"></div>
            <div class="actv2-time"><span>Time Spent</span><span class="actv2-dur" data-sid="${escapeHtmlAttr(sid)}">${escapeHtmlAttr(durMap[sid])}</span></div>
        </div>
    `;
}

function buildPreviousVisitorCard(act) {
    const enteredTs = Number(act.enteredAt || 0);
    const lastTs = Number(act.lastActiveAt || enteredTs);
    const exitTs = Number(act.exitedAt || lastTs);
    const isReg = act.isRegistered !== undefined ? Boolean(act.isRegistered) : Boolean(act.phone);
    let displayName = String(act.accountName || "").trim();
    if (!displayName && isReg) displayName = String(act.userName || "").split(" (")[0].trim();

    const durSec = Math.max(0, Number(act.durationSec || Math.round((lastTs - enteredTs) / 1000)));
    const locText = getActivityLocationText(act);
    const ipText = act.clientIp
        ? `${escapeHtmlAttr(act.clientIp)}${locText ? ` · ${escapeHtmlAttr(locText)}` : ""}`
        : "N/A";

    return `
        <div class="actv2-visitor actv2-prev ${isReg ? "actv2-reg" : ""}">
            <div class="actv2-v-top">
                <div class="actv2-v-kind">${escapeHtmlAttr(isReg ? (displayName || "Registered User") : "Guest Visitor")}</div>
                <span class="actv2-pill-red">OFFLINE</span>
            </div>
            <div style="margin-top:6px;"><span class="actv2-chip ${isReg ? "actv2-chip-green" : "actv2-chip-grey"}">${isReg ? "USER ACCOUNT" : "GUEST"}</span></div>
            ${isReg && act.phone ? `<div class="actv2-line"><b>Phone:</b> +88${escapeHtmlAttr(act.phone)}</div>` : ""}
            <div class="actv2-line"><b>Device:</b> ${escapeHtmlAttr(act.deviceName || "Unknown Device")}${act.screenInfo ? ` <small style="color:#94a3b8;">(${escapeHtmlAttr(act.screenInfo)})</small>` : ""}</div>
            <div class="actv2-line"><b>IP Address:</b> ${ipText}</div>
            <div class="actv2-line"><b>Entry &amp; Exit:</b> ${escapeHtmlAttr(formatEntryExitRange(enteredTs, exitTs))}</div>
            <div class="actv2-time" style="margin-top:8px;"><span>Duration</span><span class="actv2-dur">${escapeHtmlAttr(formatDurationHuman(durSec))}</span></div>
        </div>
    `;
}

/* script.js / ager patch er renderAdminActivitySection override */
function renderAdminActivitySection() {
    removeProductRatingUI();

    const activityMap = safeJsonParse("sw_user_activity", {});
    const now = Date.now();

    const all = Object.values(activityMap || {})
        .filter(item => item && typeof item === "object")
        .sort((a, b) => {
            const diff = Number(b.enteredAt || 0) - Number(a.enteredAt || 0);
            if (diff !== 0) return diff;
            return String(a.sessionId || "").localeCompare(String(b.sessionId || ""));
        });

    const isLive = function (act) {
        const lastTs = Number(act.lastActiveAt || act.enteredAt || 0);
        return Boolean(act.isOnline) && (now - lastTs) <= ACTIVE_WINDOW_MS;
    };

    const active = all.filter(isLive);
    const previousAll = all.filter(act => !isLive(act)).slice(0, 100);

    if (!ensureActivityV2Shell()) {
        updateActivityCounterElements(active.length, all.length);
        return;
    }
    updateActivityCounterElements(active.length, all.length);

    const brandEl = document.getElementById("actv2-brand");
    if (brandEl) {
        const cfg = safeJsonParse("sw_config", {});
        brandEl.innerText = cfg.brandName || "Glazed by K-Beauty";
    }

    const activePill = document.getElementById("actv2-active-pill");
    if (activePill) activePill.innerText = `${formatTwoDigitCount(active.length)} ACTIVE`;

    const ipStatus = document.getElementById("actv2-ip-status");
    if (ipStatus) {
        const anyIp = all.some(a => a.clientIp);
        ipStatus.innerText = anyIp || !all.length ? "Enabled" : "Waiting";
        ipStatus.className = anyIp || !all.length ? "actv2-pill-green" : "actv2-pill-amber";
    }

    /* Active visitors */
    const activeBox = document.getElementById("actv2-active-list");
    if (activeBox) {
        if (!active.length) {
            const emptyHtml = `<div class="actv2-empty">এই মুহূর্তে কোনো visitor সাইটে নেই।</div>`;
            if (activeBox.innerHTML !== emptyHtml) activeBox.innerHTML = emptyHtml;
            window.__actv2ActiveKey = "";
        } else {
            const durMap = {};
            const activeHtml = active.map(act => buildActiveVisitorCard(act, now, durMap)).join("");
            const key = activeHtml.replace(/(<span class="actv2-dur"[^>]*>)[^<]*(<\/span>)/g, "$1$2");
            if (window.__actv2ActiveKey === key && activeBox.innerHTML) {
                activeBox.querySelectorAll(".actv2-dur").forEach(function (el) {
                    const t = durMap[el.getAttribute("data-sid")];
                    if (t) el.textContent = t;
                });
            } else {
                activeBox.innerHTML = activeHtml;
                window.__actv2ActiveKey = key;
            }
        }
    }

    /* Previous sessions */
    const prevBox = document.getElementById("admin-activity-list-box");
    const moreBtn = document.getElementById("actv2-more-btn");
    const limit = Number(window.__actv2PrevLimit || 3);
    if (prevBox) {
        const shown = previousAll.slice(0, limit);
        const prevHtml = shown.length
            ? shown.map(buildPreviousVisitorCard).join("")
            : `<div class="actv2-empty">এখনো কোনো পুরনো session নেই।</div>`;
        if (window.__actv2PrevKey !== prevHtml) {
            prevBox.innerHTML = prevHtml;
            window.__actv2PrevKey = prevHtml;
        }
    }
    if (moreBtn) {
        moreBtn.setAttribute("data-total", String(previousAll.length));
        if (previousAll.length <= 3) {
            moreBtn.style.display = "none";
        } else {
            moreBtn.style.display = "block";
            moreBtn.innerHTML = limit >= previousAll.length
                ? `<i class="fa-solid fa-chevron-up"></i> Show Less`
                : `<i class="fa-solid fa-clock-rotate-left"></i> More Visitor History`;
        }
    }
}
/* =====================================================================
   admin-fixes-6.js  -  Language change (English / Bangla) thik kora
   script.js er ekdom shesh e, admin-fixes-5.js code er NICHE paste korun.
   Ager kono code muchben na.

   Ei patch ja kore (product er kono kichu bodlay na):
   - Category er nam (Bangla <-> English)
   - Login / Signup page
   - My Account (Profile, Orders, Address, Wishlist, Payment, Password, Support)
   - Orders history + order details
   - Home page er "Need Help?" support section
   - Login / Signup / Account er popup message
   - Admin panel > Language te "Category Name Translation" box: nijer moto
     kore category er English / Bangla nam deya jabe
   ===================================================================== */

/* ---------------------------------------------------------------
   0) Ekhon kon language
   --------------------------------------------------------------- */
function getLangCode() {
    try {
        return String(localStorage.getItem("sw_site_lang") || "bn").toLowerCase() === "en" ? "en" : "bn";
    } catch (e) {
        return "bn";
    }
}

/* script.js er isEnglishSiteActive override (sob jaygay ekhon ekta source theke porbe) */
function isEnglishSiteActive() {
    return getLangCode() === "en";
}

/* ---------------------------------------------------------------
   1) Category name translation
   --------------------------------------------------------------- */
const CATEGORY_PAIRS = [
    ["সব", "All"],
    ["সাবান", "Soap"],
    ["ফেসওয়াশ", "Face Wash"],
    ["সিরাম", "Serum"],
    ["ময়েশ্চারাইজার", "Moisturizer"],
    ["ক্লিনজার", "Cleanser"],
    ["টোনার", "Toner"],
    ["সানস্ক্রিন", "Sunscreen"],
    ["সানব্লক", "Sunblock"],
    ["ফ্ল্যাশ সেল", "Flash Sale"],
    ["কম্বো অফার", "Combo Offer"],
    ["কম্বো", "Combo"],
    ["উইন্টার অফার", "Winter Offer"],
    ["অফার", "Offer"],
    ["ডিসকাউন্ট", "Discount"],
    ["সেল", "Sale"],
    ["নতুন প্রোডাক্ট", "New Arrivals"],
    ["লিপ কেয়ার", "Lip Care"],
    ["লিপ বাম", "Lip Balm"],
    ["লিপ টিন্ট", "Lip Tint"],
    ["লিপস্টিক", "Lipstick"],
    ["বডি লোশন", "Body Lotion"],
    ["বডি ওয়াশ", "Body Wash"],
    ["বডি কেয়ার", "Body Care"],
    ["ফেস মাস্ক", "Face Mask"],
    ["শিট মাস্ক", "Sheet Mask"],
    ["ক্লে মাস্ক", "Clay Mask"],
    ["ফেস প্যাক", "Face Pack"],
    ["ক্রিম", "Cream"],
    ["ফেস ক্রিম", "Face Cream"],
    ["আই ক্রিম", "Eye Cream"],
    ["ডে ক্রিম", "Day Cream"],
    ["নাইট ক্রিম", "Night Cream"],
    ["হ্যান্ড ক্রিম", "Hand Cream"],
    ["লোশন", "Lotion"],
    ["জেল", "Gel"],
    ["ফেস জেল", "Face Gel"],
    ["স্ক্রাব", "Scrub"],
    ["এক্সফোলিয়েটর", "Exfoliator"],
    ["এসেন্স", "Essence"],
    ["অ্যাম্পুল", "Ampoule"],
    ["ফেস মিস্ট", "Face Mist"],
    ["ফেস অয়েল", "Face Oil"],
    ["ফেসিয়াল ক্লিনজার", "Facial Cleanser"],
    ["ফেস কেয়ার", "Face Care"],
    ["আই কেয়ার", "Eye Care"],
    ["শ্যাম্পু", "Shampoo"],
    ["কন্ডিশনার", "Conditioner"],
    ["হেয়ার কেয়ার", "Hair Care"],
    ["হেয়ার অয়েল", "Hair Oil"],
    ["হেয়ার মাস্ক", "Hair Mask"],
    ["মেকআপ", "Makeup"],
    ["ফাউন্ডেশন", "Foundation"],
    ["কনসিলার", "Concealer"],
    ["কাজল", "Kajal"],
    ["মাসকারা", "Mascara"],
    ["আইলাইনার", "Eyeliner"],
    ["নেইল পলিশ", "Nail Polish"],
    ["পারফিউম", "Perfume"],
    ["ডিওডোরেন্ট", "Deodorant"],
    ["বডি স্প্রে", "Body Spray"],
    ["স্কিনকেয়ার", "Skincare"],
    ["স্কিন কেয়ার", "Skin Care"],
    ["কোরিয়ান স্কিনকেয়ার", "Korean Skincare"],
    ["বিউটি", "Beauty"],
    ["গিফট সেট", "Gift Set"],
    ["অ্যাকনে কেয়ার", "Acne Care"],
    ["ব্রাইটেনিং", "Brightening"],
    ["অ্যান্টি এজিং", "Anti Aging"],
    ["ডার্ক স্পট", "Dark Spot"],
    ["ফুট কেয়ার", "Foot Care"],
    ["ওরাল কেয়ার", "Oral Care"],
    ["টুথপেস্ট", "Toothpaste"],
    ["বেবি কেয়ার", "Baby Care"],
    ["শেভিং", "Shaving"]
];

function normCat(s) {
    return String(s || "").normalize("NFC").toLowerCase().replace(/[\s\-_.&]+/g, "");
}

const CAT_BN2EN = {};
const CAT_EN2BN = {};
CATEGORY_PAIRS.forEach(function (pair) {
    CAT_BN2EN[normCat(pair[0])] = pair[1];
    CAT_EN2BN[normCat(pair[1])] = pair[0];
});

function getCatTranslationsMap() {
    const arr = safeJsonParse("sw_cat_translations", []);
    const map = {};
    if (Array.isArray(arr)) {
        arr.forEach(function (it) {
            if (it && it.name) {
                map[String(it.name)] = { en: String(it.en || "").trim(), bn: String(it.bn || "").trim() };
            }
        });
    }
    return map;
}

/* dictionary theke (custom chara) translation ber kora */
function dictCategoryLookup(raw, lang) {
    const n = normCat(raw);
    if (lang === "en") return CAT_BN2EN[n] || "";
    return CAT_EN2BN[n] || "";
}

/* script.js er getDisplayCategoryName override */
function getDisplayCategoryName(rawCatName) {
    const clean = String(rawCatName || "").trim();
    if (!clean) return "";
    const lang = getLangCode();

    const custom = getCatTranslationsMap()[clean];
    if (custom && custom[lang]) return custom[lang];

    const fromDict = dictCategoryLookup(clean, lang);
    if (fromDict) return fromDict;

    const hasBangla = /[\u0980-\u09FF]/.test(clean);
    if (lang === "en" && !hasBangla) {
        return clean.charAt(0).toUpperCase() + clean.slice(1);
    }
    return clean;
}

/* ---------------------------------------------------------------
   2) UI text dictionary  [English, Bangla]
   --------------------------------------------------------------- */
const LANG_PAIRS = [
    /* Login / Signup */
    ["Mobile Number *", "মোবাইল নম্বর *"],
    ["Password *", "পাসওয়ার্ড *"],
    ["Your Name *", "আপনার নাম *"],
    ["Create Password *", "পাসওয়ার্ড তৈরি করুন *"],
    ["Enter your full name", "সম্পূর্ণ নাম লিখুন"],
    ["At least 6 characters", "কমপক্ষে ৬ অক্ষর"],

    /* My Account */
    ["Welcome!", "স্বাগতম!"],
    ["Manage your orders & profile", "আপনার অর্ডার ও প্রোফাইল পরিচালনা করুন"],
    ["Verified", "ভেরিফাইড"],
    ["My Account", "আমার অ্যাকাউন্ট"],
    ["My Profile", "আমার প্রোফাইল"],
    ["View & edit profile", "প্রোফাইল দেখুন ও এডিট করুন"],
    ["My Orders", "আমার অর্ডার"],
    ["All your orders", "আপনার সব অর্ডার"],
    ["My Address", "আমার ঠিকানা"],
    ["Saved address", "সংরক্ষিত ঠিকানা"],
    ["Wishlist", "উইশলিস্ট"],
    ["Favorite products", "পছন্দের প্রোডাক্ট"],
    ["Payment History", "পেমেন্ট হিস্টোরি"],
    ["Transactions", "লেনদেন"],
    ["Change Password", "পাসওয়ার্ড পরিবর্তন"],
    ["Update password", "পাসওয়ার্ড আপডেট করুন"],
    ["Help & Support", "সাহায্য ও সাপোর্ট"],
    ["Customer care", "কাস্টমার কেয়ার"],
    ["Logout", "লগআউট"],
    ["Sign out", "সাইন আউট"],
    ["Back", "ফিরে যান"],

    /* Profile / Address / Password forms */
    ["Full Name", "পূর্ণ নাম"],
    ["Mobile Number", "মোবাইল নম্বর"],
    ["Save Update", "আপডেট সেভ করুন"],
    ["District *", "জেলা *"],
    ["Thana *", "থানা *"],
    ["Full Address *", "সম্পূর্ণ ঠিকানা *"],
    ["e.g. Dhaka / Mymensingh", "যেমন: Dhaka / Mymensingh"],
    ["Enter your thana", "আপনার থানা লিখুন"],
    ["House, road, area name...", "বাড়ি, রোড, এলাকার নাম লিখুন..."],
    ["Save Address", "ঠিকানা সেভ করুন"],
    ["Change Address", "ঠিকানা পরিবর্তন করুন"],
    ["Save Changes", "পরিবর্তন সেভ করুন"],
    ["Current Password *", "বর্তমান পাসওয়ার্ড *"],
    ["New Password *", "নতুন পাসওয়ার্ড *"],
    ["Enter current password", "বর্তমান পাসওয়ার্ড দিন"],
    ["New password (at least 6 characters)", "কমপক্ষে ৬ অক্ষরের নতুন পাসওয়ার্ড"],
    ["Update Password", "পাসওয়ার্ড পরিবর্তন করুন"],

    /* Orders history */
    ["Pending", "পেন্ডিং"],
    ["Approved", "অ্যাপ্রুভড"],
    ["Delivered", "ডেলিভারড"],
    ["Rejected", "রিজেক্টেড"],
    ["Pending Orders", "পেন্ডিং অর্ডার"],
    ["Approved Orders", "অ্যাপ্রুভড অর্ডার"],
    ["Delivered Orders", "ডেলিভারড অর্ডার"],
    ["Rejected Orders", "রিজেক্টেড অর্ডার"],
    ["Order History", "অর্ডার হিস্ট্রি"],
    ["ORDER NUMBER", "অর্ডার নম্বর"],
    ["Total Amount", "মোট টাকা"],
    ["Details →", "বিস্তারিত →"],
    ["Your order is pending review.", "আপনার অর্ডারটি রিভিউয়ের অপেক্ষায় আছে।"],
    ["Your order has been approved.", "আপনার অর্ডারটি অ্যাপ্রুভ করা হয়েছে।"],
    ["Your order has been delivered.", "আপনার অর্ডারটি ডেলিভারি হয়েছে।"],
    ["Rejection Reason", "রিজেক্টের কারণ"],
    ["You have no orders.", "আপনার কোনো অর্ডার নেই।"],
    ["No payment records found.", "কোনো পেমেন্ট রেকর্ড পাওয়া যায়নি।"],
    ["Your wishlist is empty.", "আপনার উইশলিস্টে কোনো প্রোডাক্ট নেই।"],
    ["Add", "যোগ করুন"],

    /* Order details popup */
    ["ORDER INFORMATION", "অর্ডারের তথ্য"],
    ["Delivery & Customer Details", "ডেলিভারি ও গ্রাহকের তথ্য"],
    ["Name:", "নাম:"],
    ["Phone:", "ফোন:"],
    ["District & Thana:", "জেলা ও থানা:"],
    ["Full Address:", "সম্পূর্ণ ঠিকানা:"],
    ["Payment / Area:", "পেমেন্ট / এলাকা:"],
    ["Subtotal", "সাবটোটাল"],
    ["Delivery Charge", "ডেলিভারি চার্জ"],
    ["Close Details", "বন্ধ করুন"],
    ["No product details available.", "প্রোডাক্টের বিস্তারিত তথ্য নেই।"],

    /* Support */
    ["Chat on WhatsApp", "হোয়াটসঅ্যাপে চ্যাট করুন"],
    ["Message on Messenger", "মেসেঞ্জারে মেসেজ করুন"],
    ["Need Help? We're Here for You", "সাহায্য লাগবে? আমরা আছি আপনার পাশে"],
    ["Have questions about products or your order? Reach out to us", "প্রোডাক্ট বা অর্ডার নিয়ে কোনো প্রশ্ন আছে? আমাদের জানান"],
    ["WhatsApp Support", "হোয়াটসঅ্যাপ সাপোর্ট"],
    ["Chat with us", "আমাদের সাথে চ্যাট করুন"],
    ["Messenger Support", "মেসেঞ্জার সাপোর্ট"],
    ["Message on Facebook", "ফেসবুকে মেসেজ করুন"],
    ["Facebook Page", "ফেসবুক পেজ"],
    ["Follow for updates", "আপডেট পেতে ফলো করুন"],

    /* All Categories page */
    ["All Categories", "ক্যাটাগরি"],
    ["Explore Categories", "সব ক্যাটাগরি"],
    ["Select a category to explore products", "প্রোডাক্ট দেখতে একটি ক্যাটাগরি বেছে নিন"],
    ["Search categories...", "ক্যাটাগরি খুঁজুন..."],
    ["EXPLORE COLLECTIONS", "কালেকশন দেখুন"],
    ["Collection", "কালেকশন"],
    ["Explore", "দেখুন"],
    ["PREMIUM SKINCARE & BEAUTY COLLECTION", "প্রিমিয়াম স্কিনকেয়ার ও বিউটি কালেকশন"],
    ["© All Rights Reserved", "© সর্বস্বত্ব সংরক্ষিত"],
    ["No categories found.", "কোনো ক্যাটাগরি পাওয়া যায়নি।"],

    /* Popup messages (login / signup / account) */
    ["Error!", "ত্রুটি!"],
    ["Error", "ত্রুটি"],
    ["Warning!", "সতর্কতা!"],
    ["Congratulations!", "অভিনন্দন!"],
    ["Success!", "সফল!"],
    ["Saved successfully!", "সফলভাবে সেভ হয়েছে!"],
    ["Banned!", "ব্যানড!"],
    ["Incomplete information!", "তথ্য অসম্পূর্ণ!"],
    ["Invalid mobile number!", "ভুল মোবাইল নম্বর!"],
    ["Wrong password!", "ভুল পাসওয়ার্ড!"],
    ["Weak password!", "দুর্বল পাসওয়ার্ড!"],
    ["Logout", "লগআউট"],
    ["OK", "ঠিক আছে"],
    ["Enter your mobile number and password!", "মোবাইল নম্বর ও পাসওয়ার্ড দিন!"],
    ["Please enter a valid 11-digit mobile number (01XXXXXXXXX).", "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)।"],
    ["Wrong mobile number or password!", "ভুল মোবাইল নম্বর বা পাসওয়ার্ড!"],
    ["Your account has been banned!", "আপনার অ্যাকাউন্টটি ব্যান করা হয়েছে!"],
    ["Logged in successfully!", "সফলভাবে লগইন হয়েছে!"],
    ["Please enter a correct name, number and a password of at least 6 characters!", "সঠিক নাম, নম্বর এবং কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন!"],
    ["An 11-digit mobile number is required to open an account (01XXXXXXXXX).", "অ্যাকাউন্ট খুলতে অবশ্যই ১১ ডিজিটের মোবাইল নম্বর দিতে হবে (01XXXXXXXXX)।"],
    ["An account has already been opened with this mobile number!", "এই মোবাইল নম্বর দিয়ে ইতিমধ্যে অ্যাকাউন্ট খোলা হয়েছে!"],
    ["Your new account has been created successfully!", "নতুন অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!"],
    ["You have been logged out successfully! You can log in again or create a new account.", "সফলভাবে লগআউট করা হয়েছে! আবার লগইন বা নতুন অ্যাকাউন্ট করতে পারবেন।"],
    ["Please enter your district, thana, full address and mobile number before saving the address.", "অ্যাড্রেস সেভ করার আগে জেলা, থানা, সম্পূর্ণ ঠিকানা ও মোবাইল নম্বর দিন।"],
    ["Please enter a valid 11-digit mobile number (01XXXXXXXXX)", "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)"],
    ["Your delivery address has been saved! It will now be filled in automatically on every order.", "আপনার ডেলিভারি অ্যাড্রেস সেভ হয়েছে! এখন যেকোনো অর্ডারে অটোমেটিক এই ঠিকানা বসে যাবে।"],
    ["Name cannot be empty!", "নাম খালি রাখা যাবে না!"],
    ["Account details have been updated!", "অ্যাকাউন্ট ডিটেইলস আপডেট করা হয়েছে!"],
    ["Please enter both your current and new password.", "বর্তমান এবং নতুন পাসওয়ার্ড উভয়ই দিন।"],
    ["Your current password is not correct.", "আপনার বর্তমান পাসওয়ার্ড সঠিক নয়।"],
    ["The new password must be at least 6 characters.", "নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"],
    ["Your password has been changed successfully!", "আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!"],
    ["Account banned!", "অ্যাকাউন্ট ব্যান করা হয়েছে!"],
    ["The admin has banned your account. You can no longer use the site with this account.", "অ্যাডমিন আপনার অ্যাকাউন্টটি ব্যান করেছেন। আপনি এখন এই অ্যাকাউন্ট দিয়ে সাইট ব্যবহার করতে পারবেন না।"]
];

/* "Logout" / "Saved successfully!" ইত্যাদি একাধিকবার আছে — duplicate key ঠিক রাখতে শেষেরটাই নেয় */
const LANG_EN2BN = {};
const LANG_BN2EN = {};
LANG_PAIRS.forEach(function (pair) {
    const en = pair[0];
    const bn = pair[1].normalize("NFC");
    LANG_EN2BN[en] = pair[1];
    if (LANG_BN2EN[bn] === undefined) LANG_BN2EN[bn] = en;
});

/* Dynamic (number / name / date moto) text er pattern */
const LANG_PATTERNS = [
    {
        en: /^(\d+) Total Orders?$/, bn: /^মোট (\d+)টি অর্ডার$/,
        toBn: function (m) { return `মোট ${m[1]}টি অর্ডার`; },
        toEn: function (m) { return `${m[1]} Total ${m[1] === "1" ? "Order" : "Orders"}`; }
    },
    {
        en: /^(\d+) orders placed$/, bn: /^(\d+)টি অর্ডার করা হয়েছে$/,
        toBn: function (m) { return `${m[1]}টি অর্ডার করা হয়েছে`; },
        toEn: function (m) { return `${m[1]} orders placed`; }
    },
    {
        en: /^(\d+) favorite products$/, bn: /^(\d+)টি পছন্দের প্রোডাক্ট$/,
        toBn: function (m) { return `${m[1]}টি পছন্দের প্রোডাক্ট`; },
        toEn: function (m) { return `${m[1]} favorite products`; }
    },
    {
        en: /^Quantity: (\d+)× · (.*)$/, bn: /^পরিমাণ: (\d+)× · (.*)$/,
        toBn: function (m) { return `পরিমাণ: ${m[1]}× · ${m[2]}`; },
        toEn: function (m) { return `Quantity: ${m[1]}× · ${m[2]}`; }
    },
    {
        en: /^Welcome, (.+)!$/, bn: /^স্বাগতম, (.+)!$/,
        toBn: function (m) { return `স্বাগতম, ${m[1]}!`; },
        toEn: function (m) { return `Welcome, ${m[1]}!`; }
    },
    {
        en: /^(\d+) (?:Category|Categories)$/, bn: /^(\d+)টি ক্যাটাগরি$/,
        toBn: function (m) { return `${m[1]}টি ক্যাটাগরি`; },
        toEn: function (m) { return `${m[1]} ${m[1] === "1" ? "Category" : "Categories"}`; }
    },
    {
        en: /^Ordered Products \((\d+)\)$/, bn: /^অর্ডারকৃত প্রোডাক্ট \((\d+)\)$/,
        toBn: function (m) { return `অর্ডারকৃত প্রোডাক্ট (${m[1]})`; },
        toEn: function (m) { return `Ordered Products (${m[1]})`; }
    },
    {
        en: /^Order #(\d+)$/, bn: /^অর্ডার #(\d+)$/,
        toBn: function (m) { return `অর্ডার #${m[1]}`; },
        toEn: function (m) { return `Order #${m[1]}`; }
    },
    {
        /* Payment history: "06/12/2026, 03:03:21 · Cash on Delivery" */
        en: /^(.+) · (Paid \(Cash on Delivery\)|Cancelled|Cash on Delivery)$/,
        bn: /^(.+) · (পেইড \(ক্যাশ অন ডেলিভারি\)|বাতিল|ক্যাশ অন ডেলিভারি)$/,
        toBn: function (m) {
            const map = { "Paid (Cash on Delivery)": "পেইড (ক্যাশ অন ডেলিভারি)", "Cancelled": "বাতিল", "Cash on Delivery": "ক্যাশ অন ডেলিভারি" };
            return `${m[1]} · ${map[m[2]] || m[2]}`;
        },
        toEn: function (m) {
            const map = { "পেইড (ক্যাশ অন ডেলিভারি)": "Paid (Cash on Delivery)", "বাতিল": "Cancelled", "ক্যাশ অন ডেলিভারি": "Cash on Delivery" };
            return `${m[1]} · ${map[m[2]] || m[2]}`;
        }
    },
    {
        /* Order details: "Cash on Delivery · ঢাকার ভেতরে (Inside Dhaka)" */
        en: /^Cash on Delivery · (.+)$/,
        bn: /^(?:ক্যাশ অন ডেলিভারি|Cash on Delivery) · (ঢাকার.*)$/,
        toBn: function (m) {
            let area = m[1];
            area = area.replace(/^ঢাকার ভেতরে.*$/, "ঢাকার ভেতরে").replace(/^ঢাকার বাইরে.*$/, "ঢাকার বাইরে")
                .replace(/^Inside Dhaka$/, "ঢাকার ভেতরে").replace(/^Outside Dhaka$/, "ঢাকার বাইরে");
            return `ক্যাশ অন ডেলিভারি · ${area}`;
        },
        toEn: function (m) {
            let area = m[1];
            area = area.replace(/^ঢাকার ভেতরে.*$/, "Inside Dhaka").replace(/^ঢাকার বাইরে.*$/, "Outside Dhaka");
            return `Cash on Delivery · ${area}`;
        }
    }
];

function translateLangString(str, lang) {
    const s = String(str).normalize("NFC");
    if (lang === "bn") {
        if (LANG_EN2BN[s] !== undefined) return LANG_EN2BN[s];
    } else {
        if (LANG_BN2EN[s] !== undefined) return LANG_BN2EN[s];
    }
    for (let i = 0; i < LANG_PATTERNS.length; i++) {
        const p = LANG_PATTERNS[i];
        const m = s.match(lang === "bn" ? p.en : p.bn);
        if (m) return lang === "bn" ? p.toBn(m) : p.toEn(m);
    }
    return str;
}

/* ---------------------------------------------------------------
   3) Page er kon kon jaygay text translate hobe
   (product er kono jaygay na)
   --------------------------------------------------------------- */
const LANG_SCOPE_SELECTORS = ["#categories-view", "#account-view", "#social-support-section", "#user-order-details-modal"];

function translateScopeNow(root, lang) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (node) {
        const parent = node.parentElement;
        if (!parent) return;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "OPTION") return;

        const raw = node.nodeValue;
        const trimmed = raw.replace(/\s+/g, " ").trim();
        if (!trimmed) return;

        const out = translateLangString(trimmed, lang);
        if (out !== trimmed) {
            const lead = (raw.match(/^\s*/) || [""])[0];
            const tail = (raw.match(/\s*$/) || [""])[0];
            node.nodeValue = lead + out + tail;
        }
    });

    root.querySelectorAll("[placeholder], [title]").forEach(function (el) {
        ["placeholder", "title"].forEach(function (attr) {
            const val = el.getAttribute(attr);
            if (!val) return;
            const out = translateLangString(val.trim(), lang);
            if (out !== val.trim()) el.setAttribute(attr, out);
        });
    });
}

function translateAllScopes() {
    const lang = getLangCode();
    LANG_SCOPE_SELECTORS.forEach(function (sel) {
        translateScopeNow(document.querySelector(sel), lang);
    });
}

let __langTrTimer = null;
function scheduleLangTranslate() {
    clearTimeout(__langTrTimer);
    __langTrTimer = setTimeout(translateAllScopes, 40);
}

function ensureLangObservers() {
    LANG_SCOPE_SELECTORS.forEach(function (sel) {
        const el = document.querySelector(sel);
        if (el && !el.__langObserved) {
            el.__langObserved = true;
            new MutationObserver(scheduleLangTranslate).observe(el, { childList: true, subtree: true, characterData: true });
            scheduleLangTranslate();
        }
    });
}

/* Popup (success / error modal) er message translate.
   Message er translation na thakle title o purano (Bangla) thakbe, jate mix na hoy */
const __origShowSuccessModalLang = showSuccessModal;
showSuccessModal = function (title, message, callback = null, isError = false) {
    const lang = getLangCode();
    const t0 = String(title || "");
    const m0 = String(message || "");
    const t1 = translateLangString(t0, lang);
    const m1 = translateLangString(m0, lang);
    const useTranslated = (m1 !== m0) || (!m0 && t1 !== t0);
    __origShowSuccessModalLang(useTranslated ? t1 : t0, useTranslated ? m1 : m0, callback, isError);
    const btn = document.querySelector("#custom-success-modal .success-modal-btn");
    if (btn) btn.innerText = (lang === "en" && useTranslated) ? "OK" : "ঠিক আছে";
};

/* ---------------------------------------------------------------
   4) Language change holei sob refresh
   --------------------------------------------------------------- */
function refreshLanguageDependentUI() {
    try { renderCategoriesUI(); } catch (e) {}
    try { filterProducts(); } catch (e) {}
    try { refreshAccountCounters(); } catch (e) {}
    try { renderUserOrdersHistory(); } catch (e) {}
    try { renderUserPaymentHistory(); } catch (e) {}
    try { renderWishlistGrid(); } catch (e) {}
    try { if (typeof renderCategoryTranslationEditor === "function") renderCategoryTranslationEditor(true); } catch (e) {}
    ensureLangObservers();
    scheduleLangTranslate();
}

/* ---------------------------------------------------------------
   5) Admin > Language > Category Name Translation box
   --------------------------------------------------------------- */
function renderCategoryTranslationEditor(force) {
    const tab = document.getElementById("tab-language");
    if (!tab) return;

    const names = (Array.isArray(categories) ? categories : [])
        .map(function (c) { return c && c.name; })
        .filter(function (n) { return n && n !== "সব"; });

    const sig = JSON.stringify([names, safeJsonParse("sw_cat_translations", [])]);
    const existing = document.getElementById("cat-translation-editor");
    if (!force && existing && window.__catTrSig === sig) return;
    if (!force && existing && isAdminTypingNow()) return;

    const custom = getCatTranslationsMap();
    const rows = names.map(function (raw) {
        const c = custom[raw] || { en: "", bn: "" };
        const enVal = c.en || dictCategoryLookup(raw, "en");
        const bnVal = c.bn || dictCategoryLookup(raw, "bn");
        return `
            <div style="padding:10px 0; border-top:1px dashed #e2e8f0;">
                <div style="font-size:0.84rem; font-weight:800; color:#0f172a; margin-bottom:6px;">${escapeHtmlAttr(raw)}</div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                    <input type="text" class="plain-input cat-tr-en" data-name="${escapeHtmlAttr(raw)}" value="${escapeHtmlAttr(enVal)}" placeholder="English nam" style="padding:8px 10px; font-size:0.82rem;">
                    <input type="text" class="plain-input cat-tr-bn" data-name="${escapeHtmlAttr(raw)}" value="${escapeHtmlAttr(bnVal)}" placeholder="বাংলা নাম" style="padding:8px 10px; font-size:0.82rem;">
                </div>
            </div>
        `;
    }).join("");

    const html = `
        <div class="prod-step-title"><i class="fa-solid fa-tags"></i> Category Name Translation</div>
        <div style="font-size:0.78rem; color:#64748b; margin-bottom:6px; line-height:1.5;">
            Site er language bodlale category er nam ei nam e dekhabe. Khali rakhle automatic dictionary theke nibe,
            na pele mul nam e thakbe.
        </div>
        ${rows || `<div style="font-size:0.8rem; color:#64748b; padding:10px 0;">কোনো ক্যাটাগরি নেই।</div>`}
        <button type="button" class="acc-submit-btn" style="margin-top:10px;" onclick="saveCategoryTranslations()">
            <i class="fa-solid fa-floppy-disk"></i> Save Translations
        </button>
    `;

    if (existing) {
        existing.innerHTML = html;
    } else {
        const card = document.createElement("div");
        card.id = "cat-translation-editor";
        card.className = "prod-form-card";
        card.style.marginTop = "12px";
        card.innerHTML = html;
        tab.appendChild(card);
    }
    window.__catTrSig = sig;
}

function saveCategoryTranslations() {
    const enInputs = document.querySelectorAll("#cat-translation-editor .cat-tr-en");
    const map = {};
    enInputs.forEach(function (inp) {
        const name = inp.getAttribute("data-name");
        map[name] = { name: name, en: inp.value.trim(), bn: "" };
    });
    document.querySelectorAll("#cat-translation-editor .cat-tr-bn").forEach(function (inp) {
        const name = inp.getAttribute("data-name");
        if (!map[name]) map[name] = { name: name, en: "", bn: "" };
        map[name].bn = inp.value.trim();
    });
    const arr = Object.keys(map).map(function (k) { return map[k]; });

    try { localStorage.setItem("sw_cat_translations", JSON.stringify(arr)); } catch (e) {}
    if (firebaseInitialized && firebaseDb && arr.length) {
        try {
            firebaseDb.ref("store_sync/sw_cat_translations").set(sanitizeForFirebase(arr)).catch(function () {});
        } catch (e) {}
    }

    window.__catTrSig = "";
    refreshLanguageDependentUI();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "ক্যাটাগরির নাম অনুবাদ সেভ হয়েছে!");
}

function attachCatTranslationListener() {
    if (!firebaseInitialized || !firebaseDb) {
        setTimeout(attachCatTranslationListener, 600);
        return;
    }
    if (window.__catTrListenerAttached) return;
    window.__catTrListenerAttached = true;

    firebaseDb.ref("store_sync/sw_cat_translations").on("value", function (snap) {
        const val = snap.val();
        if (val === null || val === undefined) return;
        const arr = (Array.isArray(val) ? val : Object.values(val)).filter(Boolean);
        try {
            if (typeof __nativeProtoSetItem === "function") {
                __nativeProtoSetItem.call(window.localStorage, "sw_cat_translations", JSON.stringify(arr));
            } else {
                localStorage.setItem("sw_cat_translations", JSON.stringify(arr));
            }
        } catch (e) {}
        window.__catTrSig = "";
        try { renderCategoriesUI(); } catch (e) {}
        try { filterProducts(); } catch (e) {}
        try { renderCategoryTranslationEditor(false); } catch (e) {}
    });
}

/* Admin dashboard render hole editor o thik thakbe */
const __origRenderAdminDashboardData6 = renderAdminDashboardData;
renderAdminDashboardData = function () {
    __origRenderAdminDashboardData6();
    try { renderCategoryTranslationEditor(false); } catch (e) {}
};

/* ---------------------------------------------------------------
   6) Page load er por index.html er function gulo wrap kora
   (applySiteLanguageUI index.html e thake, tai load er por)
   --------------------------------------------------------------- */
function initLanguageEngine() {
    try {
        if (typeof SITE_TRANSLATIONS === "object" && SITE_TRANSLATIONS.bn) {
            SITE_TRANSLATIONS.bn.helpTitle = "সাহায্য লাগবে? আমরা আছি আপনার পাশে";
            SITE_TRANSLATIONS.bn.helpSub = "প্রোডাক্ট বা অর্ডার নিয়ে কোনো প্রশ্ন আছে? আমাদের জানান";
        }
    } catch (e) {}

    window.__lastAppliedLang = getLangCode();

    if (typeof applySiteLanguageUI === "function" && !applySiteLanguageUI.__wrapped6) {
        const orig = applySiteLanguageUI;
        applySiteLanguageUI = function (code) {
            orig(code);
            const now = (code === "en") ? "en" : "bn";
            if (window.__lastAppliedLang !== now) {
                window.__lastAppliedLang = now;
                refreshLanguageDependentUI();
            } else {
                scheduleLangTranslate();
            }
        };
        applySiteLanguageUI.__wrapped6 = true;
    }

    refreshLanguageDependentUI();
    attachCatTranslationListener();

    /* order details popup pore toiri hoy, tai body te notun element ashle observer boshabe */
    if (document.body && !document.body.__langBodyObserved) {
        document.body.__langBodyObserved = true;
        new MutationObserver(ensureLangObservers).observe(document.body, { childList: true });
    }
}
window.addEventListener("load", function () {
    setTimeout(initLanguageEngine, 0);
});
/* =====================================================================
   admin-fixes-7.js  -  Notification system
   script.js er ekdom shesh e, admin-fixes-6.js code er NICHE paste korun.
   Ager kono code muchben na.

   Ja ja hobe:
   1) Site e Wishlist ar Cart er majhkhane Bell icon (unread number shoho)
   2) Notification dile user er screen e "Special Store Announcement" popup
   3) Admin panel > Management Center e "Notifications" card
      (Create / Publish / Edit / Delete / Preview / Recent Notifications)
   4) Firebase live: admin publish, edit ba delete korlei sob user er site e sathe sathe
   ===================================================================== */

const NOTIF_TYPES = {
    offer:        { en: "Special Offer",    icon: "fa-gift",                 pillEn: "SPECIAL OFFER",                pillBn: "বিশেষ অফার" },
    announcement: { en: "Announcement",     icon: "fa-bullhorn",             pillEn: "SPECIAL STORE ANNOUNCEMENT",   pillBn: "বিশেষ ঘোষণা" },
    new_arrival:  { en: "New Arrival",      icon: "fa-wand-magic-sparkles",  pillEn: "NEW ARRIVAL",                  pillBn: "নতুন প্রোডাক্ট" },
    sale:         { en: "Discount / Sale",  icon: "fa-tags",                 pillEn: "DISCOUNT ALERT",               pillBn: "ডিসকাউন্ট অ্যালার্ট" },
    update:       { en: "Store Update",     icon: "fa-circle-info",          pillEn: "STORE UPDATE",                 pillBn: "স্টোর আপডেট" },
    general:      { en: "General",          icon: "fa-bell",                 pillEn: "NOTIFICATION",                 pillBn: "নোটিফিকেশন" }
};

const NOTIF_AUDIENCES = {
    all: "All Users",
    registered: "Registered Users",
    guest: "Guests Only"
};

function ntLang(en, bn) {
    return (typeof getLangCode === "function" && getLangCode() === "en") ? en : bn;
}

/* ---------------------------------------------------------------
   Data helpers
   --------------------------------------------------------------- */
function getNotifStore() {
    const raw = safeJsonParse("sw_notifications", null);
    const items = raw && Array.isArray(raw.items) ? raw.items : [];
    return items.filter(function (n) { return n && n.id; });
}

function notifKey(n) {
    return `${n.id}:${n.updatedAt || n.createdAt || 0}`;
}

function isNotifExpired(n) {
    if (!n || !n.expiry) return false;
    const end = new Date(`${n.expiry}T23:59:59`);
    return !Number.isNaN(end.getTime()) && Date.now() > end.getTime();
}

function isNotifForCurrentUser(n) {
    const a = n.audience || "all";
    if (a === "registered") return Boolean(currentUser);
    if (a === "guest") return !currentUser;
    return true;
}

function getVisibleNotifs() {
    return getNotifStore()
        .filter(function (n) { return !isNotifExpired(n) && isNotifForCurrentUser(n); })
        .sort(function (a, b) { return Number(b.updatedAt || b.createdAt || 0) - Number(a.updatedAt || a.createdAt || 0); });
}

function getKeySet(storageKey) {
    const arr = safeJsonParse(storageKey, []);
    return new Set(Array.isArray(arr) ? arr : []);
}

function saveKeySet(storageKey, set) {
    try { localStorage.setItem(storageKey, JSON.stringify(Array.from(set).slice(-300))); } catch (e) {}
}

function notifTimeAgo(ts) {
    const diff = Math.max(0, Date.now() - Number(ts || 0));
    const min = Math.floor(diff / 60000);
    if (min < 1) return ntLang("Just now", "এইমাত্র");
    if (min < 60) return ntLang(`${min} min ago`, `${min} মিনিট আগে`);
    const hr = Math.floor(min / 60);
    if (hr < 24) return ntLang(`${hr} hour ago`, `${hr} ঘণ্টা আগে`);
    const d = new Date(Number(ts));
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function notifAdminDate(ts) {
    const d = new Date(Number(ts));
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let h = d.getHours();
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()} ${String(h).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} ${ap}`;
}

function notifMsgHtml(text) {
    return escapeHtmlAttr(text).replace(/\n/g, "<br>");
}

function getNotifBrandName() {
    const cfg = safeJsonParse("sw_config", {});
    return cfg.brandName || "Glazed by K-Beauty";
}

/* ---------------------------------------------------------------
   Styles (customer + admin)
   --------------------------------------------------------------- */
function ensureNotifStyles() {
    if (document.getElementById("notif-styles")) return;
    const st = document.createElement("style");
    st.id = "notif-styles";
    st.textContent = `
        #notif-top-btn { position: relative; }
        #notif-top-btn.has-unread i { color: #d81b7a; }
        #notif-top-btn.has-unread i.notif-ring { animation: notifRing 1.6s ease-in-out infinite; transform-origin: 50% 10%; }
        @keyframes notifRing { 0%,60%,100% { transform: rotate(0); } 10% { transform: rotate(14deg); } 20% { transform: rotate(-12deg); } 30% { transform: rotate(8deg); } 40% { transform: rotate(-6deg); } }

        /* ---- Popup ---- */
        #np-overlay { position: fixed; inset: 0; z-index: 100010; background: rgba(48, 12, 34, 0.55); backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); display: none; align-items: center; justify-content: center; padding: 16px; box-sizing: border-box; }
        #np-overlay.open { display: flex; }
        .np-card { position: relative; width: min(92vw, 390px); border-radius: 28px; padding: 26px 20px 24px; text-align: center; box-sizing: border-box; overflow: hidden;
            background: radial-gradient(circle at 0% 100%, #ffbfdc 0, rgba(255,191,220,0) 42%), radial-gradient(circle at 100% 100%, #ffcfe4 0, rgba(255,207,228,0) 40%), linear-gradient(180deg, #ffffff 0%, #fff0f6 100%);
            border: 1px solid #ffd0e3; box-shadow: 0 24px 60px rgba(120, 20, 70, 0.35); animation: npPop 0.28s ease-out; }
        @keyframes npPop { from { transform: scale(0.88); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .np-close { position: absolute; top: 14px; right: 14px; width: 38px; height: 38px; border-radius: 50%; border: 1.5px solid #f9a8d4; background: #fff0f6; color: #d81b7a; font-size: 1.05rem; font-weight: 800; cursor: pointer; line-height: 1; }
        .np-icon { width: 92px; height: 92px; border-radius: 50%; margin: 6px auto 12px; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 50% 35%, #ffe3f0 0%, #ffc4de 100%); color: #d81b7a; font-size: 2.5rem; position: relative; }
        .np-icon i { transform: rotate(-12deg); }
        .np-heart { position: absolute; font-size: 0.95rem; opacity: 0.85; pointer-events: none; }
        .np-pill { display: inline-flex; align-items: center; gap: 8px; background: linear-gradient(90deg, #d81b7a, #f0488f); color: #fff; font-weight: 800; font-size: 0.74rem; letter-spacing: 0.4px; padding: 9px 16px; border-radius: 999px; box-shadow: 0 6px 14px rgba(216, 27, 122, 0.3); max-width: 100%; box-sizing: border-box; }
        .np-title { font-size: 1.5rem; line-height: 1.25; font-weight: 800; color: #1f2937; margin: 16px 6px 8px; word-break: break-word; }
        .np-hl { color: #d81b7a; white-space: nowrap; }
        .np-msg { font-size: 1rem; line-height: 1.55; color: #475569; margin: 0 8px; word-break: break-word; }
        .np-bow { display: flex; align-items: center; gap: 10px; margin: 16px 14px 14px; color: #f472b6; }
        .np-bow span { flex: 1; height: 1px; background: linear-gradient(90deg, rgba(244,114,182,0), #f9a8d4, rgba(244,114,182,0)); }
        .np-ok { border: none; cursor: pointer; background: linear-gradient(90deg, #d81b7a, #f0488f); color: #fff; font-weight: 800; font-size: 1.05rem; padding: 12px 38px; border-radius: 999px; box-shadow: 0 8px 18px rgba(216, 27, 122, 0.35); position: relative; z-index: 2; }
        .np-flower { position: absolute; font-size: 3.6rem; opacity: 0.75; pointer-events: none; }

        /* ---- Bell panel ---- */
        #nbp-overlay { position: fixed; inset: 0; z-index: 100008; background: rgba(15, 23, 42, 0.25); display: none; }
        #nbp-overlay.open { display: block; }
        #nbp-panel { position: fixed; top: 84px; left: 50%; transform: translateX(-50%); width: min(94vw, 410px); max-height: 74vh; overflow: hidden; display: none; flex-direction: column; background: #fff; border-radius: 22px; z-index: 100009; box-shadow: 0 20px 50px rgba(15, 23, 42, 0.3); border: 1px solid #fbcfe8; }
        #nbp-panel.open { display: flex; }
        .nbp-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 14px 16px; background: linear-gradient(90deg, #4a1233, #7a1d52); color: #fff; }
        .nbp-head b { font-size: 1rem; display: flex; align-items: center; gap: 8px; }
        .nbp-x { width: 32px; height: 32px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.4); background: rgba(255,255,255,0.12); color: #fff; font-weight: 800; cursor: pointer; }
        .nbp-list { overflow-y: auto; padding: 8px 10px 12px; }
        .nbp-item { display: flex; gap: 11px; padding: 11px 8px; border-radius: 14px; cursor: pointer; border-bottom: 1px solid #f8fafc; }
        .nbp-item.unread { background: #fff1f7; }
        .nbp-ico { width: 42px; height: 42px; flex-shrink: 0; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #ffe3f0; color: #d81b7a; font-size: 1.05rem; }
        .nbp-body { min-width: 0; flex: 1; }
        .nbp-title { font-weight: 800; font-size: 0.9rem; color: #0f172a; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .nbp-new { background: #d81b7a; color: #fff; font-size: 0.6rem; font-weight: 800; padding: 2px 7px; border-radius: 999px; letter-spacing: 0.4px; }
        .nbp-msg { font-size: 0.8rem; color: #64748b; margin-top: 3px; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .nbp-time { font-size: 0.7rem; color: #94a3b8; margin-top: 4px; }
        .nbp-empty { text-align: center; color: #94a3b8; padding: 34px 10px; font-size: 0.88rem; }

        /* ---- Admin ---- */
        .ntf-head { display: flex; align-items: center; gap: 10px; padding: 13px 16px; background: linear-gradient(90deg, #3b0f2b, #6d1a4d); color: #fff; border-radius: 16px 16px 0 0; font-weight: 800; font-size: 1.02rem; }
        .ntf-head .ntf-grow { flex: 1; }
        .ntf-new-pill { background: #d81b7a; color: #fff; font-size: 0.7rem; padding: 3px 10px; border-radius: 999px; font-weight: 800; }
        .ntf-viewall { color: #ff8cc6; font-size: 0.8rem; font-weight: 800; cursor: pointer; background: none; border: none; }
        .ntf-box { background: #fff; border: 1px solid #fbcfe8; border-top: none; border-radius: 0 0 16px 16px; padding: 14px; margin-bottom: 14px; }
        .ntf-intro { display: flex; align-items: center; gap: 12px; background: linear-gradient(90deg, #fff0f6, #fff); border-radius: 14px; padding: 10px 12px; margin-bottom: 12px; }
        .ntf-intro .ntf-mega { font-size: 2.1rem; }
        .ntf-intro b { color: #1f2937; font-size: 0.98rem; }
        .ntf-intro div div { font-size: 0.78rem; color: #64748b; margin-top: 2px; }
        .ntf-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .ntf-lbl { font-size: 0.8rem; font-weight: 800; color: #1f2937; margin: 10px 0 5px; display: block; }
        .ntf-in { width: 100%; box-sizing: border-box; border: 1px solid #f9a8d4; border-radius: 12px; padding: 10px 12px; font-size: 0.88rem; background: #fffafc; color: #0f172a; font-family: inherit; }
        .ntf-in:focus { outline: none; border-color: #d81b7a; }
        .ntf-btn { width: 100%; border: none; cursor: pointer; background: linear-gradient(90deg, #d81b7a, #f0488f); color: #fff; font-weight: 800; font-size: 0.98rem; padding: 13px; border-radius: 999px; margin-top: 14px; box-shadow: 0 8px 18px rgba(216, 27, 122, 0.3); }
        .ntf-cancel { width: 100%; border: 1px solid #fbcfe8; cursor: pointer; background: #fff; color: #be185d; font-weight: 800; font-size: 0.85rem; padding: 10px; border-radius: 999px; margin-top: 8px; display: none; }
        .ntf-prev-title { text-align: center; font-weight: 800; color: #be185d; background: #ffe3f0; padding: 8px; border-radius: 12px 12px 0 0; margin-top: 16px; }
        .ntf-prev { border: 1px solid #fbcfe8; border-top: none; border-radius: 0 0 14px 14px; padding: 12px; background: #fff7fb; position: relative; }
        .ntf-prev-top { display: flex; gap: 10px; align-items: flex-start; }
        .ntf-prev-ico { width: 40px; height: 40px; flex-shrink: 0; border-radius: 50%; background: #ffd9ea; color: #d81b7a; display: flex; align-items: center; justify-content: center; }
        .ntf-prev b { font-size: 0.88rem; color: #0f172a; }
        .ntf-prev small { color: #94a3b8; display: block; font-size: 0.7rem; }
        .ntf-prev p { margin: 8px 0 0; font-size: 0.82rem; color: #475569; line-height: 1.5; word-break: break-word; }
        .ntf-row { display: flex; align-items: center; gap: 10px; padding: 11px 0; border-bottom: 1px solid #f1f5f9; }
        .ntf-row:last-child { border-bottom: none; }
        .ntf-row-ico { width: 44px; height: 44px; flex-shrink: 0; border-radius: 12px; background: #ffe3f0; color: #d81b7a; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; }
        .ntf-row-main { min-width: 0; flex: 1; }
        .ntf-row-main b { display: block; font-size: 0.9rem; color: #0f172a; }
        .ntf-row-main span { display: block; font-size: 0.76rem; color: #64748b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .ntf-row-main small { display: block; font-size: 0.7rem; color: #94a3b8; margin-top: 2px; }
        .ntf-st { font-size: 0.7rem; font-weight: 800; padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
        .ntf-st.pub { background: #dcfce7; color: #15803d; }
        .ntf-st.exp { background: #f1f5f9; color: #64748b; }
        .ntf-acts { display: flex; gap: 8px; margin-top: 6px; }
        .ntf-acts button { background: none; border: none; font-size: 0.76rem; font-weight: 800; cursor: pointer; padding: 2px 4px; }
        .ntf-acts .ntf-edit { color: #be185d; }
        .ntf-acts .ntf-del { color: #dc2626; }
        .ntf-empty { text-align: center; color: #94a3b8; font-size: 0.85rem; padding: 18px 0; }
        .ntf-cc-badge { position: absolute; top: 8px; right: 10px; background: #d81b7a; color: #fff; min-width: 22px; height: 22px; border-radius: 999px; font-size: 0.72rem; font-weight: 800; display: flex; align-items: center; justify-content: center; padding: 0 6px; box-sizing: border-box; }
    `;
    document.head.appendChild(st);
}

/* ---------------------------------------------------------------
   CUSTOMER SIDE: Bell icon
   --------------------------------------------------------------- */
function ensureNotifBell() {
    if (document.getElementById("notif-top-btn")) return;
    const cartBtn = document.querySelector(".cart-top-btn");
    if (!cartBtn || !cartBtn.parentElement) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "notif-top-btn";
    btn.className = "header-action-icon-btn notif-top-btn";
    btn.setAttribute("aria-label", "Notifications");
    btn.title = "Notifications";
    btn.innerHTML = `<i class="fa-regular fa-bell" id="notif-bell-icon"></i><span id="notif-count" class="header-mini-count" style="display:none;">0</span>`;
    btn.addEventListener("click", toggleNotifPanel);
    cartBtn.parentElement.insertBefore(btn, cartBtn);
}

function getUnreadNotifCount() {
    const read = getKeySet("sw_notif_read");
    return getVisibleNotifs().filter(function (n) { return !read.has(notifKey(n)); }).length;
}

function updateNotifBadge() {
    const btn = document.getElementById("notif-top-btn");
    if (!btn) return;
    const count = getUnreadNotifCount();
    const badge = document.getElementById("notif-count");
    const icon = document.getElementById("notif-bell-icon");
    if (badge) {
        badge.innerText = String(count > 9 ? "9+" : count);
        badge.style.display = count > 0 ? "inline-flex" : "none";
    }
    if (icon) {
        icon.className = count > 0 ? "fa-solid fa-bell notif-ring" : "fa-regular fa-bell";
    }
    btn.classList.toggle("has-unread", count > 0);
}

function markAllNotifsRead() {
    const read = getKeySet("sw_notif_read");
    getVisibleNotifs().forEach(function (n) { read.add(notifKey(n)); });
    saveKeySet("sw_notif_read", read);
    updateNotifBadge();
}

function markNotifRead(n) {
    const read = getKeySet("sw_notif_read");
    read.add(notifKey(n));
    saveKeySet("sw_notif_read", read);
    updateNotifBadge();
}

/* ---------------------------------------------------------------
   CUSTOMER SIDE: Bell panel (list)
   --------------------------------------------------------------- */
function ensureNotifPanel() {
    if (document.getElementById("nbp-panel")) return;
    const overlay = document.createElement("div");
    overlay.id = "nbp-overlay";
    overlay.addEventListener("click", closeNotifPanel);
    const panel = document.createElement("div");
    panel.id = "nbp-panel";
    document.body.appendChild(overlay);
    document.body.appendChild(panel);
}

function renderNotifPanel() {
    const panel = document.getElementById("nbp-panel");
    if (!panel) return;
    const read = getKeySet("sw_notif_read");
    const list = getVisibleNotifs();

    const rows = list.length
        ? list.map(function (n) {
            const t = NOTIF_TYPES[n.type] || NOTIF_TYPES.general;
            const unread = !read.has(notifKey(n));
            return `
                <div class="nbp-item ${unread ? "unread" : ""}" data-id="${escapeHtmlAttr(n.id)}">
                    <div class="nbp-ico"><i class="fa-solid ${t.icon}"></i></div>
                    <div class="nbp-body">
                        <div class="nbp-title">${escapeHtmlAttr(n.title)} ${unread ? `<span class="nbp-new">NEW</span>` : ""}</div>
                        <div class="nbp-msg">${notifMsgHtml(n.message)}</div>
                        <div class="nbp-time">${escapeHtmlAttr(notifTimeAgo(n.updatedAt || n.createdAt))}</div>
                    </div>
                </div>`;
        }).join("")
        : `<div class="nbp-empty"><i class="fa-regular fa-bell-slash" style="font-size:1.8rem; display:block; margin-bottom:8px;"></i>${ntLang("No notifications yet", "এখনো কোনো নোটিফিকেশন নেই")}</div>`;

    panel.innerHTML = `
        <div class="nbp-head"><b><i class="fa-solid fa-bell"></i> ${ntLang("Notifications", "নোটিফিকেশন")}</b><button type="button" class="nbp-x" id="nbp-x">✕</button></div>
        <div class="nbp-list">${rows}</div>
    `;

    const x = document.getElementById("nbp-x");
    if (x) x.addEventListener("click", closeNotifPanel);
    panel.querySelectorAll(".nbp-item").forEach(function (el) {
        el.addEventListener("click", function () {
            const n = getVisibleNotifs().find(function (it) { return it.id === el.getAttribute("data-id"); });
            if (n) {
                closeNotifPanel();
                showNotificationPopup(n);
            }
        });
    });
}

function openNotifPanel() {
    ensureNotifPanel();
    renderNotifPanel();
    document.getElementById("nbp-overlay").classList.add("open");
    document.getElementById("nbp-panel").classList.add("open");
    markAllNotifsRead();
}

function closeNotifPanel() {
    const o = document.getElementById("nbp-overlay");
    const p = document.getElementById("nbp-panel");
    if (o) o.classList.remove("open");
    if (p) p.classList.remove("open");
}

function toggleNotifPanel() {
    const p = document.getElementById("nbp-panel");
    if (p && p.classList.contains("open")) closeNotifPanel();
    else openNotifPanel();
}

/* ---------------------------------------------------------------
   CUSTOMER SIDE: Popup
   --------------------------------------------------------------- */
function buildPopupTitleHtml(title) {
    const brand = getNotifBrandName();
    const t = String(title || "");
    const idx = brand ? t.toLowerCase().indexOf(brand.toLowerCase()) : -1;
    if (idx < 0) return escapeHtmlAttr(t);
    let end = idx + brand.length;
    if (t.charAt(end) === "!") end += 1;
    return `${escapeHtmlAttr(t.slice(0, idx))}<span class="np-hl">${escapeHtmlAttr(t.slice(idx, end))}</span>${escapeHtmlAttr(t.slice(end))}`;
}

function ensureNotifPopup() {
    if (document.getElementById("np-overlay")) return;
    const ov = document.createElement("div");
    ov.id = "np-overlay";
    ov.addEventListener("click", function (e) {
        if (e.target === ov) closeNotificationPopup();
    });
    document.body.appendChild(ov);
}

function showNotificationPopup(n) {
    if (!n) return;
    ensureNotifStyles();
    ensureNotifPopup();
    const t = NOTIF_TYPES[n.type] || NOTIF_TYPES.general;
    const ov = document.getElementById("np-overlay");
    ov.innerHTML = `
        <div class="np-card" role="dialog" aria-modal="true">
            <span class="np-flower" style="left:-10px; bottom:-8px;">🌸</span>
            <span class="np-flower" style="right:-8px; bottom:-6px; font-size:3.2rem;">🌸</span>
            <button type="button" class="np-close" id="np-close-btn" aria-label="Close">✕</button>
            <div class="np-icon">
                <i class="fa-solid ${t.icon}"></i>
                <span class="np-heart" style="left:-26px; top:8px;">💗</span>
                <span class="np-heart" style="right:-24px; top:2px; font-size:0.75rem;">💗</span>
                <span class="np-heart" style="right:-14px; bottom:6px; font-size:0.6rem;">💗</span>
            </div>
            <div class="np-pill"><i class="fa-solid fa-bell"></i> ${escapeHtmlAttr(ntLang(t.pillEn, t.pillBn))}</div>
            <h3 class="np-title">${buildPopupTitleHtml(n.title)}</h3>
            <p class="np-msg">${notifMsgHtml(n.message)}</p>
            <div class="np-bow"><span></span>🎀<span></span></div>
            <button type="button" class="np-ok" id="np-ok-btn">${ntLang("OK", "ঠিক আছে")} ›</button>
        </div>
    `;
    ov.classList.add("open");
    window.__npCurrent = n;

    const close = function () { closeNotificationPopup(); };
    document.getElementById("np-close-btn").addEventListener("click", close);
    document.getElementById("np-ok-btn").addEventListener("click", close);
}

function closeNotificationPopup() {
    const ov = document.getElementById("np-overlay");
    if (ov) ov.classList.remove("open");
    if (window.__npCurrent) {
        markNotifRead(window.__npCurrent);
        window.__npCurrent = null;
    }
}

/* Notun notification ashle (live) popup dekhano */
function maybeShowNotifPopup() {
    if (window.__adminSessionActive) return;
    const seen = getKeySet("sw_notif_popup_seen");
    const fresh = getVisibleNotifs().filter(function (n) { return !seen.has(notifKey(n)); });
    if (!fresh.length) return;
    fresh.forEach(function (n) { seen.add(notifKey(n)); });
    saveKeySet("sw_notif_popup_seen", seen);
    showNotificationPopup(fresh[0]);
}

/* ---------------------------------------------------------------
   Firebase live sync
   --------------------------------------------------------------- */
function applyCloudNotifications(val) {
    let items = [];
    if (val && typeof val === "object") {
        const raw = val.items;
        if (Array.isArray(raw)) items = raw.filter(Boolean);
        else if (raw && typeof raw === "object") items = Object.values(raw).filter(Boolean);
    }
    const payload = { items: items, updatedAt: (val && val.updatedAt) || Date.now() };
    try { localStorage.setItem("sw_notifications", JSON.stringify(payload)); } catch (e) {}
    onNotificationsChanged(true);
}

function onNotificationsChanged(fromCloud) {
    updateNotifBadge();
    const panel = document.getElementById("nbp-panel");
    if (panel && panel.classList.contains("open")) {
        renderNotifPanel();
        markAllNotifsRead();
    }
    try { renderNotifAdminList(); } catch (e) {}
    if (fromCloud) maybeShowNotifPopup();
}

function attachNotifListener() {
    if (!firebaseInitialized || !firebaseDb) {
        setTimeout(attachNotifListener, 600);
        return;
    }
    if (window.__notifListenerAttached) return;
    window.__notifListenerAttached = true;
    firebaseDb.ref("store_sync/sw_notifications").on("value", function (snap) {
        applyCloudNotifications(snap.val());
    });
}

function saveNotifItems(items) {
    const payload = { items: items, updatedAt: Date.now() };
    try { localStorage.setItem("sw_notifications", JSON.stringify(payload)); } catch (e) {}
    let pushed = false;
    if (firebaseInitialized && firebaseDb) {
        try {
            firebaseDb.ref("store_sync/sw_notifications").set(sanitizeForFirebase(payload)).catch(function () {});
            pushed = true;
        } catch (e) {}
    }
    onNotificationsChanged(false);
    return pushed;
}

/* ---------------------------------------------------------------
   ADMIN SIDE
   --------------------------------------------------------------- */
function ensureNotifAdminCard() {
    const grid = document.querySelector(".admin-cc-grid");
    if (!grid || document.getElementById("ntf-cc-card")) return;

    const card = document.createElement("button");
    card.type = "button";
    card.id = "ntf-cc-card";
    card.className = "admin-cc-card admin-v2-mod-card";
    card.style.position = "relative";
    card.setAttribute("onclick", "openAdminSection('tab-notifications', 'Notifications')");
    card.innerHTML = `
        <span class="admin-cc-icon"><i class="fa-solid fa-bell"></i></span>
        <span class="admin-cc-label">Notifications</span>
        <span class="ntf-cc-badge" id="ntf-cc-badge" style="display:none;">0</span>
    `;

    let activityCard = null;
    grid.querySelectorAll("button").forEach(function (b) {
        if ((b.getAttribute("onclick") || "").indexOf("tab-activity") > -1) activityCard = b;
    });
    if (activityCard && activityCard.nextSibling) grid.insertBefore(card, activityCard.nextSibling);
    else grid.appendChild(card);

    const modCount = document.querySelector(".admin-v2-modules-count");
    if (modCount) modCount.innerText = `${grid.querySelectorAll(".admin-v2-mod-card").length} Modules`;

    if (typeof adminSectionTitles === "object") adminSectionTitles["tab-notifications"] = "Notifications";
}

function ensureNotifAdminPane() {
    if (document.getElementById("tab-notifications")) return;
    const detail = document.getElementById("admin-section-detail-view");
    if (!detail) return;

    const typeOpts = Object.keys(NOTIF_TYPES).map(function (k) {
        return `<option value="${k}">${NOTIF_TYPES[k].en}</option>`;
    }).join("");
    const audOpts = Object.keys(NOTIF_AUDIENCES).map(function (k) {
        return `<option value="${k}">${NOTIF_AUDIENCES[k]}</option>`;
    }).join("");

    const pane = document.createElement("div");
    pane.id = "tab-notifications";
    pane.className = "dash-tab-content";
    pane.innerHTML = `
        <div class="ntf-head"><i class="fa-solid fa-bell"></i><span class="ntf-grow">Notification Management</span><span class="ntf-new-pill" id="ntf-new-pill">● 0 New</span></div>
        <div class="ntf-box">
            <div class="ntf-intro"><span class="ntf-mega">📣</span><div><b>Create &amp; Publish Notifications</b><div>Send announcements, offers and updates to your users.</div></div></div>

            <input type="hidden" id="ntf-edit-id" value="">
            <div class="ntf-grid2">
                <div><span class="ntf-lbl" style="margin-top:0;">Notification Type</span><select id="ntf-type" class="ntf-in">${typeOpts}</select></div>
                <div><span class="ntf-lbl" style="margin-top:0;">Audience</span><select id="ntf-audience" class="ntf-in">${audOpts}</select></div>
            </div>
            <span class="ntf-lbl">Title (Short &amp; Attractive)</span>
            <input type="text" id="ntf-title" class="ntf-in" maxlength="80" placeholder="Special Discount for You!">
            <span class="ntf-lbl">Message</span>
            <textarea id="ntf-message" class="ntf-in" rows="3" maxlength="300" placeholder="Get up to 50% OFF on selected Korean beauty products. Shop now and glow more!" style="resize:vertical;"></textarea>
            <span class="ntf-lbl">Expiry Date (Optional)</span>
            <input type="date" id="ntf-expiry" class="ntf-in">

            <button type="button" class="ntf-btn" id="ntf-publish-btn"><i class="fa-solid fa-paper-plane"></i> Publish Notification</button>
            <button type="button" class="ntf-cancel" id="ntf-cancel-btn">Cancel Edit</button>

            <div class="ntf-prev-title">Preview</div>
            <div class="ntf-prev">
                <div class="ntf-prev-top">
                    <div class="ntf-prev-ico"><i class="fa-solid fa-bell" id="ntf-prev-icon"></i></div>
                    <div style="flex:1; min-width:0;"><b id="ntf-prev-title">Special Discount for You!</b><small id="ntf-prev-sub">Glazed by K-Beauty · Just now</small></div>
                </div>
                <p id="ntf-prev-msg">Get up to 50% OFF on selected Korean beauty products. Shop now and glow more! 💗</p>
            </div>
        </div>

        <div class="ntf-head"><i class="fa-regular fa-clock"></i><span class="ntf-grow">Recent Notifications</span><button type="button" class="ntf-viewall" id="ntf-viewall-btn">View All →</button></div>
        <div class="ntf-box" id="ntf-list"></div>
    `;
    detail.appendChild(pane);

    document.getElementById("ntf-publish-btn").addEventListener("click", publishNotification);
    document.getElementById("ntf-cancel-btn").addEventListener("click", resetNotifForm);
    document.getElementById("ntf-viewall-btn").addEventListener("click", function () {
        window.__ntfShowAll = !window.__ntfShowAll;
        this.innerText = window.__ntfShowAll ? "Show Less ↑" : "View All →";
        renderNotifAdminList();
    });
    ["ntf-type", "ntf-title", "ntf-message"].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener("input", updateNotifPreview);
            el.addEventListener("change", updateNotifPreview);
        }
    });
    updateNotifPreview();
}

function updateNotifPreview() {
    const type = (document.getElementById("ntf-type") || {}).value || "general";
    const title = ((document.getElementById("ntf-title") || {}).value || "").trim() || "Special Discount for You!";
    const msg = ((document.getElementById("ntf-message") || {}).value || "").trim() || "Get up to 50% OFF on selected Korean beauty products. Shop now and glow more! 💗";
    const t = NOTIF_TYPES[type] || NOTIF_TYPES.general;
    const icon = document.getElementById("ntf-prev-icon");
    if (icon) icon.className = `fa-solid ${t.icon}`;
    const tEl = document.getElementById("ntf-prev-title");
    if (tEl) tEl.innerText = title;
    const sEl = document.getElementById("ntf-prev-sub");
    if (sEl) sEl.innerText = `${getNotifBrandName()} · Just now`;
    const mEl = document.getElementById("ntf-prev-msg");
    if (mEl) mEl.innerText = msg;
}

function resetNotifForm() {
    const ids = { "ntf-edit-id": "", "ntf-title": "", "ntf-message": "", "ntf-expiry": "" };
    Object.keys(ids).forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.value = ids[id];
    });
    const type = document.getElementById("ntf-type");
    if (type) type.value = "offer";
    const aud = document.getElementById("ntf-audience");
    if (aud) aud.value = "all";
    const btn = document.getElementById("ntf-publish-btn");
    if (btn) btn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Publish Notification`;
    const cancel = document.getElementById("ntf-cancel-btn");
    if (cancel) cancel.style.display = "none";
    updateNotifPreview();
}

function publishNotification() {
    const get = function (id) { const el = document.getElementById(id); return el ? el.value : ""; };
    const type = get("ntf-type") || "general";
    const audience = get("ntf-audience") || "all";
    const title = get("ntf-title").trim();
    const message = get("ntf-message").trim();
    const expiry = get("ntf-expiry").trim();
    const editId = get("ntf-edit-id");

    if (!title || !message) {
        showSuccessModal("ত্রুটি!", "নোটিফিকেশনের Title ও Message দুটোই লিখুন।", null, true);
        return;
    }

    const items = getNotifStore();
    const now = Date.now();
    let isEdit = false;

    if (editId) {
        const idx = items.findIndex(function (n) { return n.id === editId; });
        if (idx > -1) {
            items[idx] = Object.assign({}, items[idx], { type: type, audience: audience, title: title, message: message, expiry: expiry, updatedAt: now });
            isEdit = true;
        }
    }
    if (!isEdit) {
        items.unshift({
            id: `n_${now}_${Math.random().toString(36).slice(2, 7)}`,
            type: type, audience: audience, title: title, message: message, expiry: expiry,
            status: "published", createdAt: now, updatedAt: now
        });
    }

    const pushed = saveNotifItems(items);
    resetNotifForm();

    if (pushed) {
        showSuccessModal("সফল!", isEdit ? "নোটিফিকেশন আপডেট হয়েছে! ইউজারদের কাছে লাইভ চলে গেছে।" : "নোটিফিকেশন পাবলিশ হয়েছে! ইউজারদের কাছে লাইভ চলে গেছে।");
    } else {
        showSuccessModal("সতর্কতা!", "Firebase কানেক্ট হয়নি, তাই নোটিফিকেশন শুধু এই ডিভাইসে সেভ হয়েছে। ইন্টারনেট চেক করে আবার চেষ্টা করুন।", null, true);
    }
}

function editNotification(id) {
    const n = getNotifStore().find(function (it) { return it.id === id; });
    if (!n) return;
    const set = function (elId, v) { const el = document.getElementById(elId); if (el) el.value = v || ""; };
    set("ntf-edit-id", n.id);
    set("ntf-type", n.type || "general");
    set("ntf-audience", n.audience || "all");
    set("ntf-title", n.title);
    set("ntf-message", n.message);
    set("ntf-expiry", n.expiry);
    const btn = document.getElementById("ntf-publish-btn");
    if (btn) btn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Update Notification`;
    const cancel = document.getElementById("ntf-cancel-btn");
    if (cancel) cancel.style.display = "block";
    updateNotifPreview();
    const pane = document.getElementById("tab-notifications");
    if (pane) pane.scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteNotification(id) {
    if (!window.confirm("এই নোটিফিকেশনটি ডিলিট করতে চান?")) return;
    const items = getNotifStore().filter(function (n) { return n.id !== id; });
    saveNotifItems(items);
    const editId = document.getElementById("ntf-edit-id");
    if (editId && editId.value === id) resetNotifForm();
}

function renderNotifAdminList() {
    const items = getNotifStore().sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); });
    const activeCount = items.filter(function (n) { return !isNotifExpired(n); }).length;

    const badge = document.getElementById("ntf-cc-badge");
    if (badge) {
        badge.innerText = String(activeCount);
        badge.style.display = activeCount > 0 ? "flex" : "none";
    }
    const pill = document.getElementById("ntf-new-pill");
    if (pill) pill.innerText = `● ${activeCount} New`;

    const box = document.getElementById("ntf-list");
    if (!box) return;
    const shown = window.__ntfShowAll ? items : items.slice(0, 5);

    if (!shown.length) {
        box.innerHTML = `<div class="ntf-empty">এখনো কোনো নোটিফিকেশন নেই। উপরের ফর্ম থেকে প্রথম নোটিফিকেশন পাবলিশ করুন।</div>`;
        return;
    }

    box.innerHTML = shown.map(function (n) {
        const t = NOTIF_TYPES[n.type] || NOTIF_TYPES.general;
        const expired = isNotifExpired(n);
        return `
            <div class="ntf-row">
                <div class="ntf-row-ico"><i class="fa-solid ${t.icon}"></i></div>
                <div class="ntf-row-main">
                    <b>${escapeHtmlAttr(n.title)}</b>
                    <span>${escapeHtmlAttr(n.message)}</span>
                    <small>${escapeHtmlAttr(notifAdminDate(n.updatedAt || n.createdAt))} · ${escapeHtmlAttr(NOTIF_AUDIENCES[n.audience] || "All Users")}${n.expiry ? ` · Expires ${escapeHtmlAttr(n.expiry)}` : ""}</small>
                    <div class="ntf-acts">
                        <button type="button" class="ntf-edit" data-act="edit" data-id="${escapeHtmlAttr(n.id)}"><i class="fa-solid fa-pen"></i> Edit</button>
                        <button type="button" class="ntf-del" data-act="del" data-id="${escapeHtmlAttr(n.id)}"><i class="fa-regular fa-trash-can"></i> Delete</button>
                    </div>
                </div>
                <span class="ntf-st ${expired ? "exp" : "pub"}">${expired ? "Expired" : "Published"}</span>
            </div>`;
    }).join("");

    box.querySelectorAll("button[data-act]").forEach(function (b) {
        b.addEventListener("click", function () {
            const id = b.getAttribute("data-id");
            if (b.getAttribute("data-act") === "edit") editNotification(id);
            else deleteNotification(id);
        });
    });
}

/* Admin dashboard render hole notification section o thik thakbe */
const __origRenderAdminDashboardData7 = renderAdminDashboardData;
renderAdminDashboardData = function () {
    __origRenderAdminDashboardData7();
    try {
        ensureNotifStyles();
        ensureNotifAdminCard();
        ensureNotifAdminPane();
        renderNotifAdminList();
    } catch (e) {}
};

/* Login / logout hole audience onujayi bell badge thik hobe */
const __origCheckAuthUIState7 = checkAuthUIState;
checkAuthUIState = function () {
    __origCheckAuthUIState7();
    try { updateNotifBadge(); } catch (e) {}
};

/* ---------------------------------------------------------------
   Init
   --------------------------------------------------------------- */
function initNotificationSystem() {
    ensureNotifStyles();
    ensureNotifBell();
    ensureNotifAdminCard();
    ensureNotifAdminPane();
    updateNotifBadge();
    renderNotifAdminList();
    attachNotifListener();
}
window.addEventListener("load", function () {
    setTimeout(initNotificationSystem, 0);
});
/* =====================================================================
   admin-fixes-8.js  -  Notification update (professional design + bug fix)
   script.js er ekdom shesh e, admin-fixes-7.js code er NICHE paste korun.
   Ager kono code muchben na.

   Ja ja thik hobe:
   1) Delete e click korle ekhon nijer sundor Delete / Cancel box ashbe
      (browser er confirm box e button ashto na)
   2) Popup ekhon chat gpt er moto choto ar sundor (megaphone, phul, bow)
   3) User popup er cross / OK dile oi notification ar ashbe na
      (cross na dile abar site e dhukle ashbe)
   4) Admin e notun "Remind" button + "Reminder" type: dile sobar kache abar popup ashe
   5) Admin e "Preview Popup" button: publish korar age popup ta kemon dekhabe dekha jabe
   6) Bell er list ekhon bell er thik niche khole
   ===================================================================== */

/* ---------------------------------------------------------------
   0) Reminder type
   --------------------------------------------------------------- */
NOTIF_TYPES.reminder = { en: "Reminder", icon: "fa-clock", pillEn: "REMINDER", pillBn: "রিমাইন্ডার" };

/* ---------------------------------------------------------------
   1) Styles
   --------------------------------------------------------------- */
function ensureNotifStyles8() {
    if (document.getElementById("notif-styles-v8")) return;
    const st = document.createElement("style");
    st.id = "notif-styles-v8";
    st.textContent = `
        #np-overlay.open { background: rgba(35, 20, 30, 0.4); backdrop-filter: blur(1.5px); -webkit-backdrop-filter: blur(1.5px); }

        .npv3-card { position: relative; width: min(80vw, 316px); border-radius: 22px; padding: 14px 16px 18px; text-align: center; box-sizing: border-box; overflow: hidden;
            background: linear-gradient(180deg, #ffffff 0%, #fff6fa 58%, #ffe7f2 100%); border: 1px solid #ffe0ee;
            box-shadow: 0 18px 44px rgba(120, 20, 70, 0.32); animation: npPop 0.25s ease-out; }
        .npv3-wave { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 74px; pointer-events: none; }
        .npv3-fl { position: absolute; pointer-events: none; }
        .npv3-close { position: absolute; top: 10px; right: 10px; width: 30px; height: 30px; border-radius: 50%; border: 1.5px solid #f4a6cb; background: #fff3f8; color: #d81b7a; font-size: 0.78rem; font-weight: 800; cursor: pointer; line-height: 1; padding: 0; z-index: 3; }
        .npv3-hero { position: relative; width: 112px; height: 86px; margin: 4px auto 6px; display: flex; align-items: center; justify-content: center; }
        .npv3-hero::before { content: ""; position: absolute; width: 82px; height: 82px; border-radius: 50%; background: radial-gradient(circle at 50% 30%, #ffe6f2 0%, #ffcce1 100%); }
        .npv3-mega { position: relative; width: 98px; height: auto; }
        .npv3-ht { position: absolute; pointer-events: none; }
        .npv3-pill { display: inline-flex; align-items: center; gap: 6px; background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; font-weight: 800; font-size: 0.6rem; letter-spacing: 0.4px; padding: 6px 12px; border-radius: 999px; box-shadow: 0 5px 12px rgba(216, 27, 122, 0.28); max-width: 100%; box-sizing: border-box; position: relative; z-index: 2; }
        .npv3-title { font-size: 1.05rem; font-weight: 800; color: #1f2937; margin: 10px 2px 4px; line-height: 1.28; word-break: break-word; position: relative; z-index: 2; }
        .npv3-title .np-hl { color: #d81b7a; white-space: nowrap; }
        .npv3-msg { font-size: 0.8rem; color: #4b5563; line-height: 1.5; margin: 0 4px; word-break: break-word; position: relative; z-index: 2; }
        .npv3-bow { display: flex; align-items: center; gap: 8px; margin: 10px 8px; position: relative; z-index: 2; }
        .npv3-bow span { flex: 1; height: 1px; background: linear-gradient(90deg, rgba(244,114,182,0), #f6a9cc, rgba(244,114,182,0)); }
        .npv3-ok { border: none; cursor: pointer; background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; font-weight: 800; font-size: 0.84rem; padding: 8px 24px; border-radius: 999px; box-shadow: 0 7px 16px rgba(216, 27, 122, 0.35); position: relative; z-index: 3; display: inline-flex; align-items: center; gap: 6px; }

        /* Bell list */
        #nbp-panel { transform: none !important; left: auto !important; right: 10px; width: min(92vw, 380px); max-height: 70vh; border-radius: 18px; }
        .nbp-head { padding: 11px 14px; }
        .nbp-head b { font-size: 0.92rem; }
        .nbp-item { padding: 10px 6px; }
        .nbp-ico { width: 38px; height: 38px; }
        .nbp-title { font-size: 0.86rem; }
        .nbp-msg { font-size: 0.78rem; }

        /* Custom confirm */
        #ntf-confirm-overlay { position: fixed; inset: 0; z-index: 100030; background: rgba(15, 23, 42, 0.5); display: none; align-items: center; justify-content: center; padding: 18px; box-sizing: border-box; }
        #ntf-confirm-overlay.open { display: flex; }
        .ntfc-card { width: min(88vw, 340px); background: #fff; border-radius: 20px; padding: 20px 18px 16px; text-align: center; box-shadow: 0 20px 50px rgba(15, 23, 42, 0.35); animation: npPop 0.2s ease-out; }
        .ntfc-ico { width: 52px; height: 52px; margin: 0 auto 10px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; background: #ffe4e6; color: #e11d48; }
        .ntfc-ico.pink { background: #ffe3f0; color: #d81b7a; }
        .ntfc-title { font-size: 1.02rem; font-weight: 800; color: #0f172a; }
        .ntfc-msg { font-size: 0.84rem; color: #64748b; margin: 6px 4px 14px; line-height: 1.5; word-break: break-word; }
        .ntfc-btns { display: flex; gap: 10px; }
        .ntfc-btns button { flex: 1; border: none; border-radius: 999px; padding: 11px 8px; font-weight: 800; font-size: 0.88rem; cursor: pointer; }
        .ntfc-cancel { background: #f1f5f9; color: #334155; }
        .ntfc-yes { background: #e11d48; color: #fff; }
        .ntfc-yes.pink { background: linear-gradient(90deg, #d81b7a, #ee4a92); }

        /* Admin row buttons */
        .ntf-acts .ntf-rem { color: #7c3aed; }
        .ntf-rem-chip { display: inline-block; background: #ede9fe; color: #6d28d9; font-size: 0.64rem; font-weight: 800; padding: 1px 7px; border-radius: 999px; margin-left: 6px; }
    `;
    document.head.appendChild(st);
}

/* ---------------------------------------------------------------
   2) Custom confirm box
   --------------------------------------------------------------- */
function ntfConfirm(title, message, yesLabel, onYes, tone) {
    ensureNotifStyles();
    ensureNotifStyles8();
    let ov = document.getElementById("ntf-confirm-overlay");
    if (!ov) {
        ov = document.createElement("div");
        ov.id = "ntf-confirm-overlay";
        document.body.appendChild(ov);
    }
    const pink = tone === "pink";
    ov.innerHTML = `
        <div class="ntfc-card" role="dialog" aria-modal="true">
            <div class="ntfc-ico ${pink ? "pink" : ""}"><i class="fa-solid ${pink ? "fa-bell" : "fa-trash-can"}"></i></div>
            <div class="ntfc-title">${escapeHtmlAttr(title)}</div>
            <div class="ntfc-msg">${escapeHtmlAttr(message)}</div>
            <div class="ntfc-btns">
                <button type="button" class="ntfc-cancel" id="ntfc-cancel">Cancel</button>
                <button type="button" class="ntfc-yes ${pink ? "pink" : ""}" id="ntfc-yes">${escapeHtmlAttr(yesLabel)}</button>
            </div>
        </div>
    `;
    ov.classList.add("open");
    const close = function () { ov.classList.remove("open"); };
    document.getElementById("ntfc-cancel").addEventListener("click", close);
    document.getElementById("ntfc-yes").addEventListener("click", function () {
        close();
        try { onYes(); } catch (e) {}
    });
    ov.onclick = function (e) { if (e.target === ov) close(); };
}

/* Delete (ager function override) */
function deleteNotification(id) {
    const n = getNotifStore().find(function (it) { return it.id === id; });
    if (!n) return;
    ntfConfirm("Delete notification?", `"${n.title}" sob user er kach theke muche jabe.`, "Delete", function () {
        const items = getNotifStore().filter(function (it) { return it.id !== id; });
        saveNotifItems(items);
        const editId = document.getElementById("ntf-edit-id");
        if (editId && editId.value === id) resetNotifForm();
        showSuccessModal("ডিলিট হয়েছে!", "নোটিফিকেশনটি মুছে ফেলা হয়েছে।", null, true);
    });
}

/* ---------------------------------------------------------------
   3) Reminder
   --------------------------------------------------------------- */
function remindNotification(id) {
    const n = getNotifStore().find(function (it) { return it.id === id; });
    if (!n) return;
    if (isNotifExpired(n)) {
        showSuccessModal("সতর্কতা!", "এই নোটিফিকেশনের মেয়াদ শেষ। আগে Edit করে Expiry Date বদলান, তারপর Remind করুন।", null, true);
        return;
    }
    ntfConfirm("Send reminder?", `"${n.title}" abar sob user er screen e popup hisebe dekhabe.`, "Send Reminder", function () {
        const now = Date.now();
        const items = getNotifStore().map(function (it) {
            return it.id === id
                ? Object.assign({}, it, { updatedAt: now, remindedAt: now, remindCount: Number(it.remindCount || 0) + 1 })
                : it;
        });
        const pushed = saveNotifItems(items);
        if (pushed) showSuccessModal("সফল!", "রিমাইন্ডার পাঠানো হয়েছে! ইউজারদের স্ক্রিনে আবার পপআপ দেখাবে।");
        else showSuccessModal("সতর্কতা!", "Firebase কানেক্ট হয়নি, তাই রিমাইন্ডার শুধু এই ডিভাইসে সেভ হয়েছে।", null, true);
    }, "pink");
}

/* Admin list (ager function override): Remind button soho */
function renderNotifAdminList() {
    const items = getNotifStore().sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); });
    const activeCount = items.filter(function (n) { return !isNotifExpired(n); }).length;

    const badge = document.getElementById("ntf-cc-badge");
    if (badge) {
        badge.innerText = String(activeCount);
        badge.style.display = activeCount > 0 ? "flex" : "none";
    }
    const pill = document.getElementById("ntf-new-pill");
    if (pill) pill.innerText = `● ${activeCount} New`;

    const box = document.getElementById("ntf-list");
    if (!box) return;
    const shown = window.__ntfShowAll ? items : items.slice(0, 5);

    if (!shown.length) {
        box.innerHTML = `<div class="ntf-empty">এখনো কোনো নোটিফিকেশন নেই। উপরের ফর্ম থেকে প্রথম নোটিফিকেশন পাবলিশ করুন।</div>`;
        return;
    }

    box.innerHTML = shown.map(function (n) {
        const t = NOTIF_TYPES[n.type] || NOTIF_TYPES.general;
        const expired = isNotifExpired(n);
        const remChip = n.remindCount ? `<span class="ntf-rem-chip">Reminded ${Number(n.remindCount)}x</span>` : "";
        return `
            <div class="ntf-row">
                <div class="ntf-row-ico"><i class="fa-solid ${t.icon}"></i></div>
                <div class="ntf-row-main">
                    <b>${escapeHtmlAttr(n.title)}${remChip}</b>
                    <span>${escapeHtmlAttr(n.message)}</span>
                    <small>${escapeHtmlAttr(notifAdminDate(n.updatedAt || n.createdAt))} · ${escapeHtmlAttr(NOTIF_AUDIENCES[n.audience] || "All Users")}${n.expiry ? ` · Expires ${escapeHtmlAttr(n.expiry)}` : ""}</small>
                    <div class="ntf-acts">
                        <button type="button" class="ntf-edit" data-act="edit" data-id="${escapeHtmlAttr(n.id)}"><i class="fa-solid fa-pen"></i> Edit</button>
                        <button type="button" class="ntf-rem" data-act="rem" data-id="${escapeHtmlAttr(n.id)}"><i class="fa-solid fa-bell"></i> Remind</button>
                        <button type="button" class="ntf-del" data-act="del" data-id="${escapeHtmlAttr(n.id)}"><i class="fa-regular fa-trash-can"></i> Delete</button>
                    </div>
                </div>
                <span class="ntf-st ${expired ? "exp" : "pub"}">${expired ? "Expired" : "Published"}</span>
            </div>`;
    }).join("");

    box.querySelectorAll("button[data-act]").forEach(function (b) {
        b.addEventListener("click", function () {
            const id = b.getAttribute("data-id");
            const act = b.getAttribute("data-act");
            if (act === "edit") editNotification(id);
            else if (act === "rem") remindNotification(id);
            else deleteNotification(id);
        });
    });
}

/* Admin form e Reminder option + Preview Popup button */
function addNotifAdminExtras() {
    const typeSel = document.getElementById("ntf-type");
    if (typeSel && !typeSel.querySelector('option[value="reminder"]')) {
        const opt = document.createElement("option");
        opt.value = "reminder";
        opt.textContent = NOTIF_TYPES.reminder.en;
        typeSel.appendChild(opt);
    }
    const pubBtn = document.getElementById("ntf-publish-btn");
    if (pubBtn && !document.getElementById("ntf-popup-preview")) {
        const b = document.createElement("button");
        b.type = "button";
        b.id = "ntf-popup-preview";
        b.className = "ntf-cancel";
        b.style.display = "block";
        b.innerHTML = `<i class="fa-regular fa-eye"></i> Preview Popup`;
        b.addEventListener("click", function () {
            const get = function (id) { const el = document.getElementById(id); return el ? el.value : ""; };
            showNotificationPopup({
                id: "preview", __preview: true,
                type: get("ntf-type") || "general",
                title: get("ntf-title").trim() || "Special Discount for You!",
                message: get("ntf-message").trim() || "Get up to 50% OFF on selected Korean beauty products. Shop now and glow more!",
                updatedAt: Date.now(), createdAt: Date.now()
            });
        });
        pubBtn.insertAdjacentElement("afterend", b);
    }
}

const __origEnsureNotifAdminPane8 = ensureNotifAdminPane;
ensureNotifAdminPane = function () {
    __origEnsureNotifAdminPane8();
    try { addNotifAdminExtras(); } catch (e) {}
};

/* ---------------------------------------------------------------
   4) Popup (ager function override) - choto, professional
   --------------------------------------------------------------- */
function npBlossomSvg(size, rot, uid) {
    const p = "M0 0 C-22 -10 -24 -38 -9 -46 L0 -39 L9 -46 C24 -38 22 -10 0 0 Z";
    const petals = [0, 72, 144, 216, 288].map(function (a) { return `<path d="${p}" transform="rotate(${a})"/>`; }).join("");
    return `
        <svg viewBox="-52 -52 104 104" width="${size}" height="${size}" style="transform:rotate(${rot}deg);" xmlns="http://www.w3.org/2000/svg">
            <defs><radialGradient id="npv3-pet-${uid}" cx="50%" cy="85%" r="80%"><stop offset="0" stop-color="#ff9ec7"/><stop offset="0.55" stop-color="#ffc8de"/><stop offset="1" stop-color="#fff0f6"/></radialGradient></defs>
            <g fill="url(#npv3-pet-${uid})" stroke="#f7a8c8" stroke-width="0.8">${petals}</g>
            <circle r="6" fill="#e0457f"/>
            <g stroke="#d6336c" stroke-width="1.4" stroke-linecap="round"><path d="M0 0L-3 -13"/><path d="M0 0L6 -12"/><path d="M0 0L12 -3"/><path d="M0 0L9 9"/><path d="M0 0L-8 10"/><path d="M0 0L-13 -1"/></g>
            <g fill="#f6a93b"><circle cx="-3" cy="-13" r="2"/><circle cx="6" cy="-12" r="2"/><circle cx="12" cy="-3" r="2"/><circle cx="9" cy="9" r="2"/><circle cx="-8" cy="10" r="2"/><circle cx="-13" cy="-1" r="2"/></g>
        </svg>`;
}

function npHeartSvg(size, color) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-7.6-4.8-9.6-9.7C1 7.9 2.9 4.6 6.2 4.6c2 0 3.5 1.1 4.3 2.4h3c.8-1.3 2.3-2.4 4.3-2.4 3.3 0 5.2 3.3 3.8 6.7C19.6 16.2 12 21 12 21z"/></svg>`;
}

const NP_MEGAPHONE_SVG = `
<svg class="npv3-mega" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="npv3-mgb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffe0ee"/></linearGradient>
        <linearGradient id="npv3-mgp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0488f"/><stop offset="1" stop-color="#c2125f"/></linearGradient>
    </defs>
    <g transform="rotate(-16 80 64)">
        <rect x="50" y="70" width="17" height="30" rx="7" fill="url(#npv3-mgp)"/>
        <rect x="53" y="73" width="4" height="22" rx="2" fill="#ff9cc8" opacity=".8"/>
        <path d="M30 46 Q30 40 36 40 L46 40 L46 82 L36 82 Q30 82 30 76 Z" fill="url(#npv3-mgp)"/>
        <path d="M46 42 L104 14 Q112 11 112 21 L112 100 Q112 110 104 107 L46 80 Z" fill="url(#npv3-mgb)" stroke="#f9c0da" stroke-width="1.5"/>
        <path d="M60 40 L60 83" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/>
        <path d="M74 33 L74 90" stroke="#f9a8d4" stroke-width="3" stroke-linecap="round" opacity=".7"/>
        <ellipse cx="112" cy="60" rx="15" ry="42" fill="url(#npv3-mgp)"/>
        <ellipse cx="112" cy="60" rx="10.5" ry="35" fill="#fff0f7"/>
        <ellipse cx="110" cy="60" rx="6" ry="26" fill="#ffd0e5"/>
    </g>
    <path d="M126 18 L136 8" stroke="#d81b7a" stroke-width="5" stroke-linecap="round"/>
    <path d="M134 34 L148 30" stroke="#d81b7a" stroke-width="5" stroke-linecap="round"/>
    <path d="M130 50 L143 54" stroke="#d81b7a" stroke-width="5" stroke-linecap="round"/>
</svg>`;

const NP_BOW_SVG = `
<svg viewBox="0 0 60 30" width="26" height="13" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" stroke="#e0197d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M30 15 C22 3 8 2 8 11 C8 20 22 19 30 15 Z"/><path d="M30 15 C38 3 52 2 52 11 C52 20 38 19 30 15 Z"/>
        <path d="M30 15 L22 28"/><path d="M30 15 L38 28"/><circle cx="30" cy="15" r="3" fill="#fff0f7"/>
    </g>
</svg>`;

function showNotificationPopup(n) {
    if (!n) return;
    ensureNotifStyles();
    ensureNotifStyles8();
    ensureNotifPopup();

    const t = NOTIF_TYPES[n.type] || NOTIF_TYPES.general;
    const isReminderVersion = n.remindedAt && Number(n.remindedAt) === Number(n.updatedAt);
    const pillText = isReminderVersion ? ntLang("REMINDER", "রিমাইন্ডার") : ntLang(t.pillEn, t.pillBn);

    const ov = document.getElementById("np-overlay");
    ov.innerHTML = `
        <div class="npv3-card" role="dialog" aria-modal="true">
            <svg class="npv3-wave" viewBox="0 0 320 74" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <defs><linearGradient id="npv3-wv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffc6de"/><stop offset="1" stop-color="#ffd9ea"/></linearGradient></defs>
                <path d="M0 44 C60 14 120 62 190 40 C240 24 285 12 320 30 L320 74 L0 74 Z" fill="url(#npv3-wv)" opacity="0.75"/>
            </svg>
            <span class="npv3-fl" style="left:-18px; bottom:-14px;">${npBlossomSvg(70, -12, "a")}</span>
            <span class="npv3-fl" style="left:34px; bottom:-18px;">${npBlossomSvg(40, 20, "b")}</span>
            <span class="npv3-fl" style="right:-16px; bottom:-12px;">${npBlossomSvg(66, 14, "c")}</span>
            <span class="npv3-fl" style="right:40px; bottom:-14px;">${npBlossomSvg(34, -18, "d")}</span>

            <button type="button" class="npv3-close" id="np-close-btn" aria-label="Close">✕</button>

            <div class="npv3-hero">
                ${NP_MEGAPHONE_SVG}
                <span class="npv3-ht" style="left:-20px; top:14px;">${npHeartSvg(13, "#f472b6")}</span>
                <span class="npv3-ht" style="right:-18px; top:4px;">${npHeartSvg(11, "#f9a8d4")}</span>
                <span class="npv3-ht" style="right:-6px; bottom:6px;">${npHeartSvg(8, "#f9a8d4")}</span>
            </div>

            <div class="npv3-pill">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg"><path d="M12 2a6 6 0 00-6 6v3.6L4.3 15.3a1 1 0 00.9 1.4h13.6a1 1 0 00.9-1.4L18 11.6V8a6 6 0 00-6-6zm-2.5 17a2.5 2.5 0 005 0h-5z"/></svg>
                ${escapeHtmlAttr(pillText)}
            </div>
            <h3 class="npv3-title">${buildPopupTitleHtml(n.title)}</h3>
            <p class="npv3-msg">${notifMsgHtml(n.message)}</p>
            <div class="npv3-bow"><span></span>${NP_BOW_SVG}<span></span></div>
            <button type="button" class="npv3-ok" id="np-ok-btn">${escapeHtmlAttr(ntLang("OK", "ঠিক আছে"))}
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>
            </button>
        </div>
    `;
    ov.classList.add("open");
    window.__npCurrent = n;

    const close = function () { closeNotificationPopup(); };
    document.getElementById("np-close-btn").addEventListener("click", close);
    document.getElementById("np-ok-btn").addEventListener("click", close);
}

/* Cross / OK dile tobei "dekha hoyeche" hisebe save hobe */
function closeNotificationPopup() {
    const ov = document.getElementById("np-overlay");
    if (ov) ov.classList.remove("open");
    const cur = window.__npCurrent;
    window.__npCurrent = null;
    if (cur && !cur.__preview) {
        markNotifRead(cur);
        const seen = getKeySet("sw_notif_popup_seen");
        seen.add(notifKey(cur));
        (window.__npBatch || []).forEach(function (k) { seen.add(k); });
        saveKeySet("sw_notif_popup_seen", seen);
    }
    window.__npBatch = [];
}

/* Notun / reminder ashle popup (ager function override) */
function maybeShowNotifPopup() {
    if (window.__adminSessionActive) return;
    const seen = getKeySet("sw_notif_popup_seen");
    const fresh = getVisibleNotifs().filter(function (n) { return !seen.has(notifKey(n)); });
    if (!fresh.length) return;

    window.__npBatch = fresh.map(notifKey);

    const ov = document.getElementById("np-overlay");
    const isOpen = ov && ov.classList.contains("open");
    if (isOpen && window.__npCurrent && notifKey(window.__npCurrent) === notifKey(fresh[0])) return;

    showNotificationPopup(fresh[0]);
}

/* ---------------------------------------------------------------
   5) Bell list ta bell er thik niche khole
   --------------------------------------------------------------- */
function openNotifPanel() {
    ensureNotifStyles();
    ensureNotifStyles8();
    ensureNotifPanel();
    renderNotifPanel();

    const bell = document.getElementById("notif-top-btn");
    const panel = document.getElementById("nbp-panel");
    if (bell && panel) {
        const r = bell.getBoundingClientRect();
        panel.style.top = `${Math.max(60, Math.round(r.bottom + 8))}px`;
    }
    document.getElementById("nbp-overlay").classList.add("open");
    panel.classList.add("open");
    markAllNotifsRead();
}

/* page load er por extra gulo boshano */
window.addEventListener("load", function () {
    setTimeout(function () {
        ensureNotifStyles8();
        try { ensureNotifAdminPane(); } catch (e) {}
        try { renderNotifAdminList(); } catch (e) {}
    }, 80);
});
/* =====================================================================
   admin-fixes-9.js  -  Order alert + Call/WhatsApp + Order status notification
   script.js er ekdom shesh e, admin-fixes-8.js code er NICHE paste korun.
   Ager kono code muchben na.

   Ja ja hobe:
   1) Notun order ashle admin panel er upore pink banner
      ("New Order Arrived! / Total N New Orders / View / X") + ting sound + vibrate
   2) Order card e Call ar WhatsApp button (pre-written message soho)
   3) Order Approve / Delivered korle customer er bell e sathe sathe notification
   4) Settings e "New Order Alert" box (sound on/off, repeat on/off, test sound)
   (Invoice / Sticker button admin-fixes-10.js paste korle ashbe)
   ===================================================================== */

/* ---------------------------------------------------------------
   0) Helpers
   --------------------------------------------------------------- */
function getAlertPrefs() {
    const p = safeJsonParse("sw_alert_prefs", {});
    return {
        sound: p.sound !== false,
        repeat: p.repeat !== false
    };
}

function saveAlertPrefs(p) {
    try { localStorage.setItem("sw_alert_prefs", JSON.stringify(p)); } catch (e) {}
}

function getPendingOrdersList() {
    const orders = safeJsonParse("sw_orders", []);
    return (Array.isArray(orders) ? orders : []).filter(function (o) {
        return o && normalizeOrderStatus(o.status) === "Pending";
    });
}

function getUnackedPendingOrders() {
    const ack = getKeySet("sw_admin_ack_orders");
    return getPendingOrdersList().filter(function (o) { return !ack.has(String(o.id)); });
}

function ackAllPendingOrders() {
    const ack = getKeySet("sw_admin_ack_orders");
    getPendingOrdersList().forEach(function (o) { ack.add(String(o.id)); });
    saveKeySet("sw_admin_ack_orders", ack);
    window.__oaIds = new Set();
    window.__oaCount = 0;
    hideOrderAlertBanner();
    updateOrderCcBadge();
}

/* ---------------------------------------------------------------
   1) Sound + vibrate + title blink
   --------------------------------------------------------------- */
function getOrderAudioCtx() {
    if (!window.__oaAudio) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try { window.__oaAudio = new AC(); } catch (e) { return null; }
    }
    return window.__oaAudio;
}

function unlockOrderAudio() {
    const c = getOrderAudioCtx();
    if (c && c.state === "suspended") {
        try { c.resume(); } catch (e) {}
    }
}
["click", "touchstart", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, unlockOrderAudio, { passive: true });
});

function playOrderAlertSound(force) {
    if (!force && !getAlertPrefs().sound) return;
    const c = getOrderAudioCtx();
    if (!c) return;
    if (c.state === "suspended") {
        try { c.resume(); } catch (e) {}
    }
    const base = c.currentTime + 0.02;
    /* ting-ting  ting-ting */
    const notes = [[988, 0], [1319, 0.16], [988, 0.55], [1319, 0.71]];
    notes.forEach(function (n) {
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(n[0], base + n[1]);
        gain.gain.setValueAtTime(0.0001, base + n[1]);
        gain.gain.exponentialRampToValueAtTime(0.4, base + n[1] + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, base + n[1] + 0.45);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(base + n[1]);
        osc.stop(base + n[1] + 0.5);
    });
}

function vibrateForOrder() {
    try {
        if (navigator.vibrate) navigator.vibrate([220, 100, 220, 100, 320]);
    } catch (e) {}
}

function updateOrderTitleBlink(count) {
    if (window.__oaTitleTimer) {
        clearInterval(window.__oaTitleTimer);
        window.__oaTitleTimer = null;
    }
    if (window.__oaOrigTitle === undefined) window.__oaOrigTitle = document.title;
    if (!count) {
        document.title = window.__oaOrigTitle;
        return;
    }
    let flip = false;
    window.__oaTitleTimer = setInterval(function () {
        flip = !flip;
        document.title = flip ? `(${count}) New Order!` : window.__oaOrigTitle;
    }, 1200);
}

/* ---------------------------------------------------------------
   2) Banner
   --------------------------------------------------------------- */
function ensureOrderAlertStyles() {
    if (document.getElementById("oa-styles")) return;
    ensureNotifStyles();
    const st = document.createElement("style");
    st.id = "oa-styles";
    st.textContent = `
        #oa-banner { position: fixed; top: 8px; left: 8px; right: 8px; z-index: 100020; display: none; align-items: center; gap: 10px; padding: 9px 10px 9px 12px; border-radius: 20px; box-sizing: border-box;
            background: linear-gradient(90deg, #ffeaf3, #ffd7ea); border: 1px solid #ffc2dc; box-shadow: 0 10px 28px rgba(120, 20, 70, 0.35); max-width: 560px; margin: 0 auto; }
        #oa-banner.show { display: flex; animation: oaDrop 0.35s ease-out; }
        @keyframes oaDrop { from { transform: translateY(-120%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .oa-bag { position: relative; width: 40px; height: 40px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
        .oa-bag svg { width: 34px; height: 34px; }
        .oa-badge { position: absolute; top: -4px; right: -6px; min-width: 18px; height: 18px; border-radius: 999px; background: #d81b7a; color: #fff; font-size: 0.66rem; font-weight: 800; display: flex; align-items: center; justify-content: center; padding: 0 4px; box-sizing: border-box; border: 2px solid #ffeaf3; }
        .oa-div { width: 1px; align-self: stretch; background: rgba(216, 27, 122, 0.25); margin: 4px 0; }
        .oa-text { flex: 1; min-width: 0; }
        .oa-title { display: flex; align-items: center; gap: 6px; font-size: 0.86rem; font-weight: 800; color: #1f2937; }
        .oa-sub { font-size: 0.72rem; color: #64748b; margin-top: 2px; }
        .oa-sub b { color: #d81b7a; font-size: 0.92rem; }
        .oa-view { border: none; cursor: pointer; background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; font-weight: 800; font-size: 0.8rem; padding: 8px 14px; border-radius: 999px; box-shadow: 0 6px 14px rgba(216, 27, 122, 0.35); white-space: nowrap; }
        .oa-x { border: none; background: transparent; color: #475569; font-size: 1.05rem; font-weight: 700; cursor: pointer; padding: 4px 6px; line-height: 1; }

        /* Call / WhatsApp buttons on order card */
        .admin-act-meta { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
        .oab { display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 999px; font-size: 0.76rem; font-weight: 800; text-decoration: none; border: none; cursor: pointer; color: #fff; }
        .oab-call { background: #0284c7; }
        .oab-wa { background: #22c55e; }
        .oab-inv { background: #0f172a; }
        .oab-stk { background: #7c3aed; }

        /* Settings card */
        .oa-set-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 9px 0; border-bottom: 1px dashed #e2e8f0; font-size: 0.84rem; color: #334155; }
        .oa-set-row:last-of-type { border-bottom: none; }
    `;
    document.head.appendChild(st);
}

function ensureOrderAlertBanner() {
    let el = document.getElementById("oa-banner");
    if (el) return el;
    ensureOrderAlertStyles();
    el = document.createElement("div");
    el.id = "oa-banner";
    el.setAttribute("role", "alert");
    el.innerHTML = `
        <div class="oa-bag">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 8h12l-1 12H7L6 8z" fill="#ee4a92"/>
                <path d="M9 8V6.5a3 3 0 016 0V8" stroke="#c2125f" stroke-width="2" stroke-linecap="round"/>
                <circle cx="9.5" cy="12" r="1" fill="#fff"/><circle cx="14.5" cy="12" r="1" fill="#fff"/>
            </svg>
            <span class="oa-badge" id="oa-badge">1</span>
        </div>
        <span class="oa-div"></span>
        <div class="oa-text">
            <div class="oa-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#d81b7a"><path d="M12 2a6 6 0 00-6 6v3.6L4.3 15.3a1 1 0 00.9 1.4h13.6a1 1 0 00.9-1.4L18 11.6V8a6 6 0 00-6-6zm-2.5 17a2.5 2.5 0 005 0h-5z"/></svg>
                New Order Arrived!
            </div>
            <div class="oa-sub">Total <b id="oa-total">1</b> New Orders</div>
        </div>
        <button type="button" class="oa-view" id="oa-view-btn">View ›</button>
        <button type="button" class="oa-x" id="oa-x-btn" aria-label="Close">✕</button>
    `;
    document.body.appendChild(el);
    document.getElementById("oa-view-btn").addEventListener("click", viewNewOrders);
    document.getElementById("oa-x-btn").addEventListener("click", ackAllPendingOrders);
    return el;
}

function showOrderAlertBanner(count) {
    const el = ensureOrderAlertBanner();
    const badge = document.getElementById("oa-badge");
    const total = document.getElementById("oa-total");
    if (badge) badge.innerText = String(count > 99 ? "99+" : count);
    if (total) total.innerText = String(count);
    el.classList.add("show");
    updateOrderTitleBlink(count);
}

function hideOrderAlertBanner() {
    const el = document.getElementById("oa-banner");
    if (el) el.classList.remove("show");
    updateOrderTitleBlink(0);
}

function viewNewOrders() {
    ackAllPendingOrders();
    const dash = document.getElementById("inline-admin-dashboard");
    if (dash && dash.style.display === "none") {
        try { openInlineAdmin(); } catch (e) {}
    }
    try { currentAdminOrderFilter = "Pending"; } catch (e) {}
    if (typeof openAdminSection === "function") openAdminSection("tab-orders", "Orders");
    try { setAdminOrderFilter("Pending"); } catch (e) {}
}

function updateOrderCcBadge() {
    const btn = document.querySelector('.admin-v2-mod-card[onclick*="tab-orders"]');
    if (!btn) return;
    btn.style.position = "relative";
    let badge = document.getElementById("oa-cc-badge");
    if (!badge) {
        badge = document.createElement("span");
        badge.id = "oa-cc-badge";
        badge.className = "ntf-cc-badge";
        btn.appendChild(badge);
    }
    const n = getUnackedPendingOrders().length;
    badge.innerText = String(n);
    badge.style.display = n > 0 ? "flex" : "none";
}

/* Notun order ache kina check */
function checkNewOrders() {
    if (!window.__adminSessionActive) return;
    const un = getUnackedPendingOrders();
    const prevIds = window.__oaIds || new Set();
    const newlyArrived = un.filter(function (o) { return !prevIds.has(String(o.id)); }).length;

    window.__oaIds = new Set(un.map(function (o) { return String(o.id); }));
    window.__oaCount = un.length;
    updateOrderCcBadge();

    if (!un.length) {
        hideOrderAlertBanner();
        return;
    }
    showOrderAlertBanner(un.length);
    if (newlyArrived > 0) {
        playOrderAlertSound();
        vibrateForOrder();
        window.__oaLastSound = Date.now();
    }
}

function startOrderAlertEngine() {
    if (window.__oaEngineStarted) return;
    window.__oaEngineStarted = true;

    window.addEventListener("firebase:synced", function (e) {
        if (e && e.detail && e.detail.key === "sw_orders") checkNewOrders();
    });
    setInterval(checkNewOrders, 4000);

    /* sound repeat: jotokkhon na View / X chape */
    setInterval(function () {
        if (!window.__adminSessionActive) return;
        const el = document.getElementById("oa-banner");
        if (!el || !el.classList.contains("show")) return;
        const prefs = getAlertPrefs();
        if (!prefs.repeat || !prefs.sound) return;
        if (Date.now() - (window.__oaLastSound || 0) >= 20000) {
            playOrderAlertSound();
            vibrateForOrder();
            window.__oaLastSound = Date.now();
        }
    }, 2000);
}

/* ---------------------------------------------------------------
   3) Settings card: New Order Alert
   --------------------------------------------------------------- */
function ensureAlertSettingsCard() {
    const tab = document.getElementById("tab-settings");
    if (!tab || document.getElementById("oa-settings-card")) return;
    ensureOrderAlertStyles();
    const prefs = getAlertPrefs();
    const card = document.createElement("div");
    card.id = "oa-settings-card";
    card.className = "prod-form-card";
    card.style.marginTop = "14px";
    card.innerHTML = `
        <div class="prod-step-title"><i class="fa-solid fa-bell"></i> New Order Alert</div>
        <div class="oa-set-row"><span>Notun order e sound (ting-ting)</span><input type="checkbox" id="oa-pref-sound" ${prefs.sound ? "checked" : ""}></div>
        <div class="oa-set-row"><span>View / X na chaple 20 second por por abar bajbe</span><input type="checkbox" id="oa-pref-repeat" ${prefs.repeat ? "checked" : ""}></div>
        <button type="button" class="acc-submit-btn" id="oa-test-btn" style="margin-top:10px;"><i class="fa-solid fa-volume-high"></i> Test Sound</button>
    `;
    tab.appendChild(card);

    const save = function () {
        saveAlertPrefs({
            sound: document.getElementById("oa-pref-sound").checked,
            repeat: document.getElementById("oa-pref-repeat").checked
        });
    };
    document.getElementById("oa-pref-sound").addEventListener("change", save);
    document.getElementById("oa-pref-repeat").addEventListener("change", save);
    document.getElementById("oa-test-btn").addEventListener("click", function () {
        unlockOrderAudio();
        playOrderAlertSound(true);
        vibrateForOrder();
    });
}

const __origRenderAdminDashboardData9 = renderAdminDashboardData;
renderAdminDashboardData = function () {
    __origRenderAdminDashboardData9();
    try {
        ensureAlertSettingsCard();
        updateOrderCcBadge();
        enrichOrderActionButtons();
    } catch (e) {}
};

/* ---------------------------------------------------------------
   4) Order card e Call / WhatsApp (ar Invoice / Sticker) button
   --------------------------------------------------------------- */
function buildOrderWhatsAppText(ord) {
    const brand = getNotifBrandName();
    const name = (typeof getOrderCustomerName === "function" ? getOrderCustomerName(ord) : "") || "";
    const st = normalizeOrderStatus(ord.status);
    const items = (ord.items || []).map(function (it) {
        return `${it.name} (${Number(it.qty) || 1} পিস)`;
    }).join(", ");
    const total = Number(ord.total || 0).toLocaleString("en-US");
    const head = `আসসালামু আলাইকুম${name ? " " + name : ""}!`;

    if (st === "Approved") {
        return `${head}\nআপনার অর্ডার #${ord.id} (${items}) অ্যাপ্রুভ করা হয়েছে ✅ শীঘ্রই কুরিয়ারে পাঠানো হবে। ডেলিভারির সময় ৳${total} প্রস্তুত রাখবেন।\n- ${brand}`;
    }
    if (st === "Delivered") {
        return `${head}\nআপনার অর্ডার #${ord.id} ডেলিভারি হয়েছে 🎉 আমাদের কাছ থেকে কেনাকাটার জন্য ধন্যবাদ! প্রোডাক্ট নিয়ে কোনো সমস্যা হলে জানাবেন।\n- ${brand}`;
    }
    if (st === "Rejected") {
        return `${head}\nদুঃখিত, আপনার অর্ডার #${ord.id} টি বাতিল করা হয়েছে।${ord.rejectReason ? " কারণ: " + ord.rejectReason : ""}\n- ${brand}`;
    }
    return `${head}\n${brand} থেকে বলছি। আপনার অর্ডার #${ord.id} (${items}) পেয়েছি। মোট বিল ৳${total} (ক্যাশ অন ডেলিভারি)। অর্ডারটি কনফার্ম করতে অনুগ্রহ করে "Confirm" লিখে রিপ্লাই দিন।\n- ${brand}`;
}

function enrichOrderActionButtons() {
    const container = document.getElementById("admin-orders-container");
    if (!container) return;
    const orders = safeJsonParse("sw_orders", []);

    container.querySelectorAll(".modern-order-card").forEach(function (card) {
        if (card.querySelector(".admin-act-meta")) return;
        const idEl = card.querySelector(".order-card-id");
        if (!idEl) return;
        const m = String(idEl.innerText || "").match(/#\s*(\d+)/);
        if (!m) return;
        const ord = orders.find(function (o) { return String(o.id) === m[1]; });
        if (!ord) return;

        const clean = normalizeBdPhone(ord.phone);
        const row = document.createElement("div");
        row.className = "admin-act-meta";

        let html = "";
        if (clean) {
            html += `<a class="oab oab-call" href="tel:${escapeHtmlAttr(clean)}"><i class="fa-solid fa-phone"></i> Call</a>`;
            html += `<a class="oab oab-wa" href="https://wa.me/88${escapeHtmlAttr(clean)}?text=${encodeURIComponent(buildOrderWhatsAppText(ord))}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>`;
        }
        if (typeof printOrderDocument === "function") {
            html += `<button type="button" class="oab oab-inv" data-print="invoice" data-id="${escapeHtmlAttr(ord.id)}"><i class="fa-solid fa-file-invoice"></i> Invoice</button>`;
            html += `<button type="button" class="oab oab-stk" data-print="sticker" data-id="${escapeHtmlAttr(ord.id)}"><i class="fa-solid fa-tag"></i> Sticker</button>`;
        }
        row.innerHTML = html;

        row.querySelectorAll("button[data-print]").forEach(function (b) {
            b.addEventListener("click", function () {
                printOrderDocument(b.getAttribute("data-id"), b.getAttribute("data-print"));
            });
        });

        const inner = card.querySelector(".order-inner-panel");
        if (inner && inner.parentNode) inner.parentNode.insertBefore(row, inner);
        else card.appendChild(row);
    });
}

(function watchOrdersForActions() {
    const container = document.getElementById("admin-orders-container");
    if (!container || typeof MutationObserver === "undefined") return;
    let timer = null;
    new MutationObserver(function () {
        clearTimeout(timer);
        timer = setTimeout(enrichOrderActionButtons, 60);
    }).observe(container, { childList: true, subtree: true });
})();

/* ---------------------------------------------------------------
   5) Order Approve / Delivered hole customer er bell e notification
   --------------------------------------------------------------- */
Object.defineProperty(NOTIF_TYPES, "order_approved", {
    value: { en: "Order Approved", icon: "fa-circle-check", pillEn: "ORDER APPROVED", pillBn: "অর্ডার অ্যাপ্রুভড" },
    enumerable: false
});
Object.defineProperty(NOTIF_TYPES, "order_delivered", {
    value: { en: "Order Delivered", icon: "fa-truck-fast", pillEn: "ORDER DELIVERED", pillBn: "অর্ডার ডেলিভারড" },
    enumerable: false
});

/* Language onujayi title / message */
function localizeNotif(n) {
    if (!n || !n.i18n) return n;
    const lang = (typeof getLangCode === "function" && getLangCode() === "en") ? "en" : "bn";
    const pack = n.i18n[lang];
    if (!pack) return n;
    return Object.assign({}, n, { title: pack.title || n.title, message: pack.message || n.message });
}

const __origGetVisibleNotifs9 = getVisibleNotifs;
getVisibleNotifs = function () {
    return __origGetVisibleNotifs9().map(localizeNotif);
};

/* Order notification shudhu oi customer ke dekhabe */
function isNotifForCurrentUser(n) {
    if (n && (n.targetClientKey || (n.targetPhones && n.targetPhones.length))) {
        const myPhone = currentUser && currentUser.phone ? normalizeBdPhone(currentUser.phone) : "";
        const myKey = getUniqueClientKey();
        const phoneMatch = myPhone && (n.targetPhones || []).some(function (p) { return normalizeBdPhone(p) === myPhone; });
        const keyMatch = n.targetClientKey && n.targetClientKey === myKey;
        return Boolean(phoneMatch || keyMatch);
    }
    const a = (n && n.audience) || "all";
    if (a === "registered") return Boolean(currentUser);
    if (a === "guest") return !currentUser;
    return true;
}

/* Admin er Recent Notifications list e auto notification dekhabe na */
const __origGetNotifStore9 = getNotifStore;
getNotifStore = function () {
    const all = __origGetNotifStore9();
    return window.__ntfHideAuto ? all.filter(function (n) { return !n.auto; }) : all;
};

const __origRenderNotifAdminList9 = renderNotifAdminList;
renderNotifAdminList = function () {
    window.__ntfHideAuto = true;
    try { __origRenderNotifAdminList9(); } finally { window.__ntfHideAuto = false; }
};

function createOrderStatusNotification(orderId) {
    const orders = safeJsonParse("sw_orders", []);
    const ord = (Array.isArray(orders) ? orders : []).find(function (o) { return String(o.id) === String(orderId); });
    if (!ord) return;

    const st = normalizeOrderStatus(ord.status);
    const autoId = `auto_${ord.id}`;
    const now = Date.now();
    const sixtyDays = 60 * 24 * 3600 * 1000;

    /* purano auto notification (ei order er) + 60 diner purano auto gulo bad */
    let items = getNotifStore().filter(function (n) {
        if (n.id === autoId) return false;
        if (n.auto && now - Number(n.updatedAt || n.createdAt || 0) > sixtyDays) return false;
        return true;
    });

    if (st === "Approved" || st === "Delivered") {
        const brand = getNotifBrandName();
        const approved = st === "Approved";
        const phones = [];
        [ord.userPhone, ord.phone].forEach(function (p) {
            const c = normalizeBdPhone(p);
            if (c && phones.indexOf(c) < 0) phones.push(c);
        });
        items.unshift({
            id: autoId,
            auto: true,
            orderId: ord.id,
            type: approved ? "order_approved" : "order_delivered",
            audience: "all",
            targetPhones: phones,
            targetClientKey: ord.clientKey || "",
            title: approved ? "অর্ডার কনফার্ম হয়েছে ✅" : "অর্ডার ডেলিভারি হয়েছে 🎉",
            message: approved
                ? `আপনার অর্ডার #${ord.id} অ্যাপ্রুভ করা হয়েছে। শীঘ্রই আপনার ঠিকানায় পাঠানো হবে।`
                : `আপনার অর্ডার #${ord.id} ডেলিভারি হয়েছে। ${brand} থেকে কেনাকাটার জন্য ধন্যবাদ!`,
            i18n: {
                bn: {
                    title: approved ? "অর্ডার কনফার্ম হয়েছে ✅" : "অর্ডার ডেলিভারি হয়েছে 🎉",
                    message: approved
                        ? `আপনার অর্ডার #${ord.id} অ্যাপ্রুভ করা হয়েছে। শীঘ্রই আপনার ঠিকানায় পাঠানো হবে।`
                        : `আপনার অর্ডার #${ord.id} ডেলিভারি হয়েছে। ${brand} থেকে কেনাকাটার জন্য ধন্যবাদ!`
                },
                en: {
                    title: approved ? "Order confirmed ✅" : "Order delivered 🎉",
                    message: approved
                        ? `Your order #${ord.id} has been approved. It will be shipped to you soon.`
                        : `Your order #${ord.id} has been delivered. Thank you for shopping with ${brand}!`
                }
            },
            expiry: "",
            status: "published",
            createdAt: now,
            updatedAt: now
        });
    }
    saveNotifItems(items);
}

/* updateOrderStatus (script.js) er upor wrapper */
const __origUpdateOrderStatus9 = updateOrderStatus;
updateOrderStatus = function (orderId, newStatus, customRejectReason = "") {
    __origUpdateOrderStatus9(orderId, newStatus, customRejectReason);
    try { createOrderStatusNotification(orderId); } catch (e) {}
};

/* ---------------------------------------------------------------
   6) Init
   --------------------------------------------------------------- */
window.addEventListener("load", function () {
    setTimeout(function () {
        /* Orders section khulle "dekha hoyeche" dhora hobe */
        if (typeof openAdminSection === "function" && !openAdminSection.__oaWrapped) {
            const orig = openAdminSection;
            openAdminSection = function (tabId, sectionTitle) {
                orig(tabId, sectionTitle);
                if (tabId === "tab-orders") ackAllPendingOrders();
            };
            openAdminSection.__oaWrapped = true;
        }
        ensureOrderAlertStyles();
        startOrderAlertEngine();
        ensureAlertSettingsCard();
        updateOrderCcBadge();
        enrichOrderActionButtons();
        checkNewOrders();
    }, 120);
});
/* =====================================================================
   admin-fixes-10.js
   script.js er ekdom shesh e, admin-fixes-9.js code er NICHE paste korun.
   Ager kono code muchben na.

   Ja ja thik / notun hobe:
   1) Homepage e Bell + Wishlist + Cart thakleo page logo ekdom majkhane thakbe
   2) Order confirm / cancel popup ar ek pashe sore jabe na
   3) Checkout page e boro product nam bahire berobe na, page ar doleo na
   4) Order card e "Invoice" ar "Sticker" button (A4 invoice + 4x6 inch parcel sticker)
      duto tei QR code thakbe
   5) QR scan korle shop er logo, nam ar parcel er info dekhabe
   ===================================================================== */

/* ---------------------------------------------------------------
   1) Layout fixes (CSS)
   --------------------------------------------------------------- */
(function injectLayoutFixesV10() {
    if (document.getElementById("layout-fixes-v10")) return;
    const st = document.createElement("style");
    st.id = "layout-fixes-v10";
    st.textContent = `
        /* page ar dane-bame dole na */
        body { overflow-x: hidden; }

        /* Header: menu | LOGO (ekdom majkhane) | icons */
        .glazed-ref-header .header-main { display: grid !important; grid-template-columns: 1fr auto 1fr; align-items: center; column-gap: 8px; }
        .glazed-ref-header .header-main > .menu-trigger-btn { justify-self: start; }
        .glazed-ref-header .header-main > .logo-area { justify-self: center; position: static !important; transform: none !important; margin: 0 auto !important; flex: none !important; text-align: center; }
        .glazed-ref-header .header-main > .header-actions { justify-self: end; display: flex; align-items: center; gap: 8px; }
        @media (max-width: 380px) {
            .glazed-ref-header .header-main > .header-actions { gap: 5px; }
            .glazed-ref-header .header-action-icon-btn { width: 36px; height: 36px; }
        }

        /* Checkout: product er nam boro hole 2 line e bhenge jabe, bahire jabe na */
        #checkout-view, #checkout-view .checkout-shell-card { max-width: 100%; box-sizing: border-box; }
        #checkout-order-summary-box > div { max-width: 100%; }
        #checkout-order-summary-box > div > div:nth-child(2) { min-width: 0; flex: 1 1 0; }
        #checkout-order-summary-box > div > div:nth-child(2) > div:first-child { white-space: normal !important; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; line-height: 1.3; word-break: break-word; text-overflow: clip !important; }
        #checkout-order-summary-box > div > div:last-child { flex-shrink: 0; }
        #checkout-order-summary-box img { flex-shrink: 0; }
    `;
    document.head.appendChild(st);
})();

/* ---------------------------------------------------------------
   2) QR code generator (byte mode, level M, version 1-10)
   --------------------------------------------------------------- */
const QRLITE = (function () {
    const EC_M = {
        1: [10, [[1, 16]]], 2: [16, [[1, 28]]], 3: [26, [[1, 44]]], 4: [18, [[2, 32]]], 5: [24, [[2, 43]]],
        6: [16, [[4, 27]]], 7: [18, [[4, 31]]], 8: [22, [[2, 38], [2, 39]]], 9: [22, [[3, 36], [2, 37]]], 10: [26, [[4, 43], [1, 44]]]
    };
    const ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50] };

    const EXP = new Array(512);
    const LOG = new Array(256);
    (function () {
        let x = 1;
        for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
        for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    })();
    function gfMul(a, b) { return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]]; }

    function rsGenerator(deg) {
        let poly = [1];
        for (let i = 0; i < deg; i++) {
            const next = new Array(poly.length + 1).fill(0);
            for (let j = 0; j < poly.length; j++) {
                next[j] ^= poly[j];
                next[j + 1] ^= gfMul(poly[j], EXP[i]);
            }
            poly = next;
        }
        return poly;
    }
    function rsRemainder(data, ecLen) {
        const gen = rsGenerator(ecLen);
        const res = new Array(ecLen).fill(0);
        data.forEach(function (b) {
            const factor = b ^ res.shift();
            res.push(0);
            for (let i = 0; i < ecLen; i++) res[i] ^= gfMul(gen[i + 1], factor);
        });
        return res;
    }
    function utf8(str) {
        if (typeof TextEncoder !== "undefined") return Array.from(new TextEncoder().encode(str));
        const s = unescape(encodeURIComponent(str));
        const out = [];
        for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
        return out;
    }
    function getBit(x, i) { return ((x >>> i) & 1) !== 0; }

    function make(text) {
        const bytes = utf8(String(text));
        let version = 0, dataCap = 0, lenBits = 8;
        for (let v = 1; v <= 10; v++) {
            const cap = EC_M[v][1].reduce(function (s, g) { return s + g[0] * g[1]; }, 0);
            const lb = v < 10 ? 8 : 16;
            if (Math.ceil((4 + lb + bytes.length * 8) / 8) <= cap) { version = v; dataCap = cap; lenBits = lb; break; }
        }
        if (!version) throw new Error("QR: text too long");
        const ecLen = EC_M[version][0];
        const groups = EC_M[version][1];

        const bits = [];
        const push = function (val, n) { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
        push(4, 4);
        push(bytes.length, lenBits);
        bytes.forEach(function (b) { push(b, 8); });
        const capBits = dataCap * 8;
        push(0, Math.min(4, capBits - bits.length));
        while (bits.length % 8) bits.push(0);
        for (let pad = 0xEC; bits.length < capBits; pad ^= 0xEC ^ 0x11) push(pad, 8);
        const data = [];
        for (let i = 0; i < bits.length; i += 8) {
            let b = 0;
            for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
            data.push(b);
        }

        const blocks = [];
        let off = 0;
        groups.forEach(function (g) {
            for (let c = 0; c < g[0]; c++) {
                const d = data.slice(off, off + g[1]);
                off += g[1];
                blocks.push({ data: d, ec: rsRemainder(d, ecLen) });
            }
        });
        const maxData = Math.max.apply(null, blocks.map(function (b) { return b.data.length; }));
        const codewords = [];
        for (let i = 0; i < maxData; i++) blocks.forEach(function (b) { if (i < b.data.length) codewords.push(b.data[i]); });
        for (let i = 0; i < ecLen; i++) blocks.forEach(function (b) { codewords.push(b.ec[i]); });

        const size = 17 + 4 * version;
        const modules = [];
        const isFn = [];
        for (let y = 0; y < size; y++) { modules.push(new Array(size).fill(false)); isFn.push(new Array(size).fill(false)); }
        const setFn = function (x, y, dark) {
            if (x < 0 || y < 0 || x >= size || y >= size) return;
            modules[y][x] = dark; isFn[y][x] = true;
        };

        for (let i = 0; i < size; i++) { setFn(6, i, i % 2 === 0); setFn(i, 6, i % 2 === 0); }
        const finder = function (cx, cy) {
            for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
                const dist = Math.max(Math.abs(dx), Math.abs(dy));
                setFn(cx + dx, cy + dy, dist !== 2 && dist !== 4);
            }
        };
        finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
        const pos = ALIGN[version];
        for (let i = 0; i < pos.length; i++) for (let j = 0; j < pos.length; j++) {
            if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) continue;
            for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
                setFn(pos[i] + dx, pos[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
            }
        }

        const drawFormat = function (target, mask) {
            const d = mask;
            let rem = d;
            for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
            const fbits = ((d << 10) | rem) ^ 0x5412;
            const set = function (x, y, dark) { target[y][x] = dark; };
            for (let i = 0; i <= 5; i++) set(8, i, getBit(fbits, i));
            set(8, 7, getBit(fbits, 6)); set(8, 8, getBit(fbits, 7)); set(7, 8, getBit(fbits, 8));
            for (let i = 9; i < 15; i++) set(14 - i, 8, getBit(fbits, i));
            for (let i = 0; i < 8; i++) set(size - 1 - i, 8, getBit(fbits, i));
            for (let i = 8; i < 15; i++) set(8, size - 15 + i, getBit(fbits, i));
            set(8, size - 8, true);
        };
        drawFormat(modules, 0);
        for (let i = 0; i <= 8; i++) { isFn[8][i] = true; isFn[i][8] = true; }
        for (let i = 0; i < 8; i++) { isFn[8][size - 1 - i] = true; isFn[size - 1 - i][8] = true; }
        isFn[size - 8][8] = true;

        if (version >= 7) {
            let rem = version;
            for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
            const vbits = (version << 12) | rem;
            for (let i = 0; i < 18; i++) {
                const dark = getBit(vbits, i);
                const a = size - 11 + (i % 3);
                const b = Math.floor(i / 3);
                setFn(a, b, dark); setFn(b, a, dark);
            }
        }

        let bi = 0;
        const totalBits = codewords.length * 8;
        for (let right = size - 1; right >= 1; right -= 2) {
            if (right === 6) right = 5;
            for (let vert = 0; vert < size; vert++) {
                for (let j = 0; j < 2; j++) {
                    const x = right - j;
                    const upward = ((right + 1) & 2) === 0;
                    const y = upward ? size - 1 - vert : vert;
                    if (!isFn[y][x] && bi < totalBits) {
                        modules[y][x] = getBit(codewords[bi >>> 3], 7 - (bi & 7));
                        bi++;
                    }
                }
            }
        }

        const maskFn = [
            function (x, y) { return (x + y) % 2 === 0; },
            function (x, y) { return y % 2 === 0; },
            function (x, y) { return x % 3 === 0; },
            function (x, y) { return (x + y) % 3 === 0; },
            function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; },
            function (x, y) { return (x * y) % 2 + (x * y) % 3 === 0; },
            function (x, y) { return ((x * y) % 2 + (x * y) % 3) % 2 === 0; },
            function (x, y) { return ((x + y) % 2 + (x * y) % 3) % 2 === 0; }
        ];

        const penalty = function (m) {
            let score = 0;
            for (let pass = 0; pass < 2; pass++) {
                for (let a = 0; a < size; a++) {
                    let run = 1;
                    for (let b = 1; b < size; b++) {
                        const cur = pass === 0 ? m[a][b] : m[b][a];
                        const prev = pass === 0 ? m[a][b - 1] : m[b - 1][a];
                        if (cur === prev) { run++; if (run === 5) score += 3; else if (run > 5) score++; } else run = 1;
                    }
                    const line = [];
                    for (let b = 0; b < size; b++) line.push((pass === 0 ? m[a][b] : m[b][a]) ? 1 : 0);
                    const s = line.join("");
                    let idx = -1;
                    while ((idx = s.indexOf("10111010000", idx + 1)) !== -1) score += 40;
                    idx = -1;
                    while ((idx = s.indexOf("00001011101", idx + 1)) !== -1) score += 40;
                }
            }
            let dark = 0;
            for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
                if (m[y][x]) dark++;
                if (x < size - 1 && y < size - 1 && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) score += 3;
            }
            score += Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5) * 10;
            return score;
        };

        let best = null, bestScore = Infinity;
        for (let mask = 0; mask < 8; mask++) {
            const m = modules.map(function (r) { return r.slice(); });
            for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
                if (!isFn[y][x] && maskFn[mask](x, y)) m[y][x] = !m[y][x];
            }
            drawFormat(m, mask);
            const sc = penalty(m);
            if (sc < bestScore) { bestScore = sc; best = m; }
        }
        return { size: size, version: version, modules: best };
    }

    function toSvg(text, opts) {
        const o = opts || {};
        const q = make(text);
        const quiet = o.quiet === undefined ? 2 : o.quiet;
        const n = q.size + quiet * 2;
        let d = "";
        for (let y = 0; y < q.size; y++) for (let x = 0; x < q.size; x++) {
            if (q.modules[y][x]) d += "M" + (x + quiet) + " " + (y + quiet) + "h1v1h-1z";
        }
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n + " " + n + '" shape-rendering="crispEdges" style="width:100%;height:100%;display:block;"><rect width="' + n + '" height="' + n + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
    }

    return { make: make, toSvg: toSvg };
})();

/* ---------------------------------------------------------------
   3) Invoice + Parcel sticker
   --------------------------------------------------------------- */
function getPrintBrand() {
    const cfg = safeJsonParse("sw_config", {});
    const logoEl = document.getElementById("brand-logo");
    let site = "";
    try { site = location.origin + location.pathname.replace(/index\.html$/, ""); } catch (e) {}
    return {
        name: cfg.brandName || "Glazed by K-Beauty",
        logo: cfg.logoUrl || (logoEl ? logoEl.src : ""),
        phone: String(cfg.phone || "").replace(/[^0-9]/g, ""),
        site: site
    };
}

function prtMoney(n) { return "৳" + Number(n || 0).toLocaleString("en-US"); }

function prtItems(ord) {
    return (Array.isArray(ord.items) ? ord.items : []).map(function (it) {
        return { name: it.name || "Product", qty: Math.max(1, Number(it.qty) || 1), price: Number(it.price || 0) };
    });
}

function prtTotals(ord) {
    const items = prtItems(ord);
    const sub = ord.subtotal !== undefined ? Number(ord.subtotal) : items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    const fee = ord.deliveryFee !== undefined ? Number(ord.deliveryFee) : 0;
    const total = Number(ord.total || 0) || (sub + fee);
    return { sub: sub, fee: ord.deliveryFee !== undefined ? fee : Math.max(0, total - sub), total: total };
}

function prtParcelUrl(ord, brand) {
    const code = ord.orderCode || String(ord.id);
    return `${(brand && brand.site) || ""}?parcel=${encodeURIComponent(code)}`;
}

function prtPhoneShow(raw) {
    const c = normalizeBdPhone(raw);
    return c || String(raw || "");
}

function prtLogoHtml(brand, h) {
    return brand.logo ? `<img src="${escapeHtmlAttr(brand.logo)}" alt="" style="height:${h}px; width:auto; max-width:100%; object-fit:contain;" onerror="this.style.display='none'">` : "";
}

function buildInvoicePage(ord, brand) {
    const items = prtItems(ord);
    const t = prtTotals(ord);
    const rows = items.map(function (it, i) {
        return `<tr><td>${i + 1}</td><td class="l">${escapeHtmlAttr(it.name)}</td><td>${it.qty}</td><td class="r">${prtMoney(it.price)}</td><td class="r">${prtMoney(it.price * it.qty)}</td></tr>`;
    }).join("") || `<tr><td colspan="5" style="text-align:center; color:#6b7280;">No items</td></tr>`;
    const name = (typeof getOrderCustomerName === "function" ? getOrderCustomerName(ord) : "") || ord.customerName || "Customer";
    const addr = [ord.fullAddress, ord.thana, ord.district].filter(Boolean).join(", ");
    const st = normalizeOrderStatus(ord.status);
    const qr = QRLITE.toSvg(prtParcelUrl(ord, brand));

    return `
    <div class="prt-page prt-invoice">
        <div class="inv-head">
            <div class="inv-brand">${prtLogoHtml(brand, 46)}<div><b>${escapeHtmlAttr(brand.name)}</b>${brand.phone ? `<span>+${escapeHtmlAttr(brand.phone)}</span>` : ""}</div></div>
            <div class="inv-title"><b>INVOICE</b><span>#${escapeHtmlAttr(ord.id)}</span><span>${escapeHtmlAttr(formatReadableOrderDate(ord.date))}</span></div>
        </div>
        <div class="inv-grid">
            <div><h5>BILL TO</h5><b>${escapeHtmlAttr(name)}</b><div>${escapeHtmlAttr(prtPhoneShow(ord.phone))}</div><div>${escapeHtmlAttr(addr || "N/A")}</div></div>
            <div class="inv-right"><h5>PAYMENT</h5><b>Cash on Delivery</b><div>Status: ${escapeHtmlAttr(st)}</div><div>${ord.area === "inside" ? "Inside Dhaka" : (ord.area === "outside" ? "Outside Dhaka" : "")}</div></div>
        </div>
        <table class="inv-tbl">
            <thead><tr><th style="width:28px;">#</th><th class="l">Product</th><th style="width:44px;">Qty</th><th class="r" style="width:76px;">Price</th><th class="r" style="width:84px;">Total</th></tr></thead>
            <tbody>${rows}</tbody>
        </table>
        <div class="inv-sum">
            <div><span>Subtotal</span><span>${prtMoney(t.sub)}</span></div>
            <div><span>Delivery Charge</span><span>${prtMoney(t.fee)}</span></div>
            <div class="inv-total"><span>Total (COD)</span><span>${prtMoney(t.total)}</span></div>
        </div>
        <div class="inv-foot">
            <div class="inv-qr">${qr}</div>
            <div class="inv-note"><b>Scan to view parcel info</b><span>QR scan korle ${escapeHtmlAttr(brand.name)} er logo, nam ar parcel er status dekhabe.</span><span style="margin-top:6px;">Thank you for shopping with ${escapeHtmlAttr(brand.name)} 💗</span></div>
        </div>
    </div>`;
}

function buildStickerPage(ord, brand) {
    const items = prtItems(ord);
    const t = prtTotals(ord);
    const name = (typeof getOrderCustomerName === "function" ? getOrderCustomerName(ord) : "") || ord.customerName || "Customer";
    const itemsText = items.map(function (i) { return `${i.name} ×${i.qty}`; }).join(", ");
    const qr = QRLITE.toSvg(prtParcelUrl(ord, brand));

    return `
    <div class="prt-page prt-sticker">
        <div class="stk-top">
            <div class="stk-brand">${prtLogoHtml(brand, 30)}<b>${escapeHtmlAttr(brand.name)}</b></div>
            <div class="stk-oid">#${escapeHtmlAttr(ord.id)}</div>
        </div>
        <div class="stk-to">
            <h5>TO</h5>
            <div class="stk-name">${escapeHtmlAttr(name)}</div>
            <div class="stk-phone">${escapeHtmlAttr(prtPhoneShow(ord.phone))}</div>
            <div class="stk-addr">${escapeHtmlAttr(ord.fullAddress || "")}</div>
            <div class="stk-loc">${escapeHtmlAttr([ord.thana, ord.district].filter(Boolean).join(", "))}</div>
        </div>
        <div class="stk-cod"><span>COD AMOUNT</span><b>${prtMoney(t.total)}</b></div>
        <div class="stk-items"><b>Items:</b> ${escapeHtmlAttr(itemsText)}</div>
        <div class="stk-foot">
            <div class="stk-qr">${qr}</div>
            <div class="stk-note"><b>Scan for parcel info</b><span>${escapeHtmlAttr(brand.name)}</span>${brand.phone ? `<span>+${escapeHtmlAttr(brand.phone)}</span>` : ""}</div>
        </div>
    </div>`;
}

function ensurePrintStyles() {
    if (document.getElementById("prt-styles")) return;
    const st = document.createElement("style");
    st.id = "prt-styles";
    st.textContent = `
        #prt-overlay { position: fixed; inset: 0; z-index: 100060; background: #d1d5db; overflow: auto; -webkit-overflow-scrolling: touch; font-family: system-ui, 'Noto Sans Bengali', 'Hind Siliguri', sans-serif; color: #111827; display: none; }
        .prt-bar { position: sticky; top: 0; z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px; background: #0f172a; color: #fff; }
        .prt-bar b { font-size: 0.86rem; }
        .prt-bar button { border: none; border-radius: 999px; padding: 9px 16px; font-weight: 800; cursor: pointer; font-size: 0.84rem; }
        .prt-btn-print { background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; }
        .prt-btn-close { background: #334155; color: #fff; }
        .prt-hint { text-align: center; font-size: 0.7rem; color: #475569; padding: 8px 12px 0; }
        .prt-page { background: #fff; margin: 12px auto; box-sizing: border-box; box-shadow: 0 4px 18px rgba(0,0,0,0.2); }
        .prt-invoice { width: min(190mm, calc(100% - 16px)); padding: 9mm 8mm; font-size: 12px; }
        .prt-sticker { width: min(94mm, calc(100% - 16px)); height: 142mm; padding: 3mm; border: 1px dashed #9ca3af; font-size: 12px; display: flex; flex-direction: column; overflow: hidden; }

        .inv-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; padding-bottom: 10px; border-bottom: 2px solid #d81b7a; }
        .inv-brand { display: flex; align-items: center; gap: 10px; }
        .inv-brand b { display: block; font-size: 1.15em; }
        .inv-brand span { display: block; color: #6b7280; font-size: 0.9em; }
        .inv-title { text-align: right; }
        .inv-title b { display: block; font-size: 1.5em; letter-spacing: 1px; color: #d81b7a; }
        .inv-title span { display: block; color: #374151; font-size: 0.95em; }
        .inv-grid { display: flex; justify-content: space-between; gap: 12px; margin: 12px 0; }
        .inv-grid > div { flex: 1; line-height: 1.5; }
        .inv-grid h5 { margin: 0 0 3px; font-size: 0.8em; letter-spacing: 1px; color: #6b7280; }
        .inv-right { text-align: right; }
        .inv-tbl { width: 100%; border-collapse: collapse; margin-top: 4px; }
        .inv-tbl th { background: #fdf2f8; color: #9d174d; font-size: 0.85em; padding: 7px 6px; text-align: center; border-bottom: 1px solid #fbcfe8; }
        .inv-tbl td { padding: 7px 6px; text-align: center; border-bottom: 1px solid #f3f4f6; vertical-align: top; }
        .inv-tbl .l { text-align: left; }
        .inv-tbl .r { text-align: right; }
        .inv-sum { width: 62%; margin: 12px 0 0 auto; }
        .inv-sum > div { display: flex; justify-content: space-between; padding: 4px 0; color: #374151; }
        .inv-sum .inv-total { border-top: 2px solid #111827; margin-top: 4px; padding-top: 7px; font-weight: 800; font-size: 1.15em; color: #be185d; }
        .inv-foot { display: flex; gap: 14px; align-items: center; margin-top: 18px; padding-top: 12px; border-top: 1px dashed #d1d5db; }
        .inv-qr { width: 30mm; height: 30mm; flex-shrink: 0; border: 1px solid #e5e7eb; }
        .inv-note b { display: block; font-size: 1em; }
        .inv-note span { display: block; color: #6b7280; font-size: 0.9em; line-height: 1.45; margin-top: 2px; }

        .stk-top { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #111827; padding-bottom: 5px; }
        .stk-brand { display: flex; align-items: center; gap: 6px; min-width: 0; }
        .stk-brand b { font-size: 0.95em; }
        .stk-oid { font-weight: 800; font-size: 1.05em; }
        .stk-to { padding: 8px 0 4px; flex: 1; min-height: 0; }
        .stk-to h5 { margin: 0 0 2px; font-size: 0.8em; letter-spacing: 1px; color: #6b7280; }
        .stk-name { font-size: 1.45em; font-weight: 800; line-height: 1.2; word-break: break-word; }
        .stk-phone { font-size: 1.35em; font-weight: 800; margin: 3px 0; letter-spacing: 0.5px; }
        .stk-addr { font-size: 1.1em; line-height: 1.4; word-break: break-word; }
        .stk-loc { font-size: 1.05em; font-weight: 700; margin-top: 4px; }
        .stk-cod { display: flex; justify-content: space-between; align-items: center; border: 2px solid #111827; border-radius: 6px; padding: 6px 10px; margin: 6px 0; }
        .stk-cod span { font-size: 0.85em; font-weight: 700; letter-spacing: 0.5px; }
        .stk-cod b { font-size: 1.7em; }
        .stk-items { font-size: 0.85em; color: #374151; line-height: 1.35; max-height: 3.4em; overflow: hidden; }
        .stk-foot { display: flex; align-items: center; gap: 10px; border-top: 1px dashed #9ca3af; margin-top: 6px; padding-top: 6px; }
        .stk-qr { width: 28mm; height: 28mm; flex-shrink: 0; }
        .stk-note b { display: block; font-size: 0.95em; }
        .stk-note span { display: block; font-size: 0.82em; color: #4b5563; margin-top: 2px; }

        @media print {
            body.prt-open > *:not(#prt-overlay) { display: none !important; }
            body.prt-open { overflow: visible !important; background: #fff !important; }
            #prt-overlay { position: static !important; background: #fff !important; overflow: visible !important; }
            .prt-bar, .prt-hint { display: none !important; }
            .prt-page { margin: 0 !important; box-shadow: none !important; width: auto !important; }
            .prt-invoice { padding: 0 !important; page-break-after: always; break-after: page; }
            .prt-sticker { border: none !important; padding: 0 !important; page-break-after: always; break-after: page; }
            .prt-page:last-child { page-break-after: auto; break-after: auto; }
        }
    `;
    document.head.appendChild(st);
}

function openPrintOverlay(orders, mode) {
    if (!orders || !orders.length) return;
    ensurePrintStyles();
    const brand = getPrintBrand();
    const isSticker = mode === "sticker";
    const pages = orders.map(function (o) {
        return isSticker ? buildStickerPage(o, brand) : buildInvoicePage(o, brand);
    }).join("");

    let pageStyle = document.getElementById("prt-page-style");
    if (!pageStyle) {
        pageStyle = document.createElement("style");
        pageStyle.id = "prt-page-style";
        document.head.appendChild(pageStyle);
    }
    pageStyle.textContent = isSticker ? "@page { size: 100mm 150mm; margin: 3mm; }" : "@page { size: A4; margin: 10mm; }";

    let ov = document.getElementById("prt-overlay");
    if (!ov) {
        ov = document.createElement("div");
        ov.id = "prt-overlay";
        document.body.appendChild(ov);
    }
    ov.innerHTML = `
        <div class="prt-bar">
            <button type="button" class="prt-btn-close" id="prt-close">✕ Close</button>
            <b>${isSticker ? "Parcel Sticker" : "Invoice"} (${orders.length})</b>
            <button type="button" class="prt-btn-print" id="prt-print">🖨 Print</button>
        </div>
        <div class="prt-hint">Print dialog e "Save as PDF" dile PDF file hobe.</div>
        ${pages}
    `;
    ov.style.display = "block";
    document.body.classList.add("prt-open");
    ov.scrollTop = 0;

    document.getElementById("prt-close").addEventListener("click", closePrintOverlay);
    document.getElementById("prt-print").addEventListener("click", function () { window.print(); });
}

function closePrintOverlay() {
    const ov = document.getElementById("prt-overlay");
    if (ov) ov.style.display = "none";
    document.body.classList.remove("prt-open");
}

function printOrderDocument(orderId, mode) {
    const orders = safeJsonParse("sw_orders", []);
    const ord = (Array.isArray(orders) ? orders : []).find(function (o) { return String(o.id) === String(orderId); });
    if (!ord) {
        showSuccessModal("ত্রুটি!", "অর্ডারটি খুঁজে পাওয়া যায়নি।", null, true);
        return;
    }
    openPrintOverlay([ord], mode === "sticker" ? "sticker" : "invoice");
}

function printOrderDocuments(orderIds, mode) {
    const orders = safeJsonParse("sw_orders", []);
    const list = (Array.isArray(orders) ? orders : []).filter(function (o) { return orderIds.map(String).indexOf(String(o.id)) > -1; });
    openPrintOverlay(list, mode === "sticker" ? "sticker" : "invoice");
}

/* Ekshathe sob Approved order er sticker (console ba pore button e lagano jabe) */
function printApprovedStickers() {
    const orders = safeJsonParse("sw_orders", []);
    const ids = (Array.isArray(orders) ? orders : []).filter(function (o) { return normalizeOrderStatus(o.status) === "Approved"; }).map(function (o) { return o.id; });
    if (!ids.length) {
        showSuccessModal("সতর্কতা!", "কোনো Approved অর্ডার নেই।", null, true);
        return;
    }
    printOrderDocuments(ids, "sticker");
}

/* ---------------------------------------------------------------
   4) QR scan korle ja dekhabe (?parcel=...)
   --------------------------------------------------------------- */
function ensureParcelStyles() {
    if (document.getElementById("pl-styles")) return;
    const st = document.createElement("style");
    st.id = "pl-styles";
    st.textContent = `
        #pl-overlay { position: fixed; inset: 0; z-index: 100070; overflow-y: auto; background: linear-gradient(180deg, #fff0f6 0%, #ffe3f0 100%); font-family: system-ui, 'Noto Sans Bengali', 'Hind Siliguri', sans-serif; display: flex; justify-content: center; padding: 16px; box-sizing: border-box; }
        .pl-card { width: min(100%, 420px); margin: auto; background: #fff; border-radius: 24px; overflow: hidden; box-shadow: 0 18px 44px rgba(120, 20, 70, 0.22); border: 1px solid #fbcfe8; }
        .pl-head { background: linear-gradient(135deg, #3b0f2b, #6d1a4d); padding: 18px 16px 16px; text-align: center; }
        .pl-logo { display: inline-flex; align-items: center; justify-content: center; background: #fff; border-radius: 16px; padding: 8px 16px; min-height: 52px; }
        .pl-logo img { height: 40px; width: auto; max-width: 180px; object-fit: contain; }
        .pl-brand { color: #fff; font-weight: 800; margin-top: 8px; font-size: 1rem; }
        .pl-body { padding: 16px; }
        .pl-title { font-size: 0.7rem; font-weight: 800; letter-spacing: 1px; color: #9d174d; text-align: center; }
        .pl-oid { text-align: center; font-size: 1.35rem; font-weight: 800; color: #1f2937; margin-top: 4px; }
        .pl-st { display: block; width: max-content; margin: 8px auto 0; padding: 5px 14px; border-radius: 999px; font-size: 0.78rem; font-weight: 800; }
        .pl-box { margin-top: 14px; background: #fff7fb; border: 1px solid #fbcfe8; border-radius: 16px; padding: 12px 14px; font-size: 0.86rem; color: #475569; line-height: 1.7; }
        .pl-box b { color: #0f172a; }
        .pl-row { display: flex; justify-content: space-between; gap: 10px; }
        .pl-items { margin-top: 8px; padding-top: 8px; border-top: 1px dashed #f9a8d4; }
        .pl-cod { margin-top: 12px; text-align: center; background: #fdf2f8; border-radius: 16px; padding: 12px; }
        .pl-cod span { display: block; font-size: 0.72rem; color: #9d174d; font-weight: 800; letter-spacing: 0.6px; }
        .pl-cod b { font-size: 1.8rem; color: #be185d; }
        .pl-btns { display: flex; gap: 8px; margin-top: 14px; }
        .pl-btns a, .pl-btns button { flex: 1; text-align: center; text-decoration: none; border: none; border-radius: 999px; padding: 11px 6px; font-weight: 800; font-size: 0.84rem; cursor: pointer; }
        .pl-call { background: #0284c7; color: #fff; }
        .pl-wa { background: #22c55e; color: #fff; }
        .pl-shop { background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; }
        .pl-load { text-align: center; padding: 34px 10px; color: #64748b; font-size: 0.9rem; }
        .pl-foot { text-align: center; font-size: 0.72rem; color: #94a3b8; padding: 0 0 14px; }
    `;
    document.head.appendChild(st);
}

function findParcelOrder(code) {
    const orders = safeJsonParse("sw_orders", []);
    return (Array.isArray(orders) ? orders : []).find(function (o) {
        return o && (String(o.orderCode || "") === code || String(o.id) === code);
    });
}

function renderParcelLanding(ord, notFound) {
    const ov = document.getElementById("pl-overlay");
    if (!ov) return;
    const brand = getPrintBrand();
    const head = `
        <div class="pl-head">
            <div class="pl-logo">${brand.logo ? `<img src="${escapeHtmlAttr(brand.logo)}" alt="" onerror="this.style.display='none'">` : `<b style="color:#6d1a4d;">${escapeHtmlAttr(brand.name)}</b>`}</div>
            <div class="pl-brand">${escapeHtmlAttr(brand.name)}</div>
        </div>`;
    const closeFn = "closeParcelLanding()";
    const shopBtns = `
        <div class="pl-btns">
            ${brand.phone ? `<a class="pl-call" href="tel:+${escapeHtmlAttr(brand.phone)}">📞 Call Shop</a><a class="pl-wa" href="https://wa.me/${escapeHtmlAttr(brand.phone)}" target="_blank" rel="noopener">💬 WhatsApp</a>` : ""}
            <button type="button" class="pl-shop" onclick="${closeFn}">Visit Shop</button>
        </div>`;

    if (!ord) {
        ov.innerHTML = `<div class="pl-card">${head}<div class="pl-body">
            <div class="${notFound ? "pl-box" : "pl-load"}" style="${notFound ? "text-align:center;" : ""}">${notFound ? "এই QR কোডের কোনো parcel খুঁজে পাওয়া যায়নি। অনুগ্রহ করে দোকানে যোগাযোগ করুন।" : "Parcel info load hocche…"}</div>
            ${notFound ? shopBtns : ""}</div></div>`;
        return;
    }

    const st = normalizeOrderStatus(ord.status);
    const stStyle = { Pending: "background:#fff7ed;color:#c2410c;", Approved: "background:#eff6ff;color:#1d4ed8;", Delivered: "background:#f0fdf4;color:#15803d;", Rejected: "background:#fef2f2;color:#b91c1c;" }[st];
    const t = prtTotals(ord);
    const items = prtItems(ord).map(function (i) { return `<div>• ${escapeHtmlAttr(i.name)} ×${i.qty}</div>`; }).join("");
    const name = (typeof getOrderCustomerName === "function" ? getOrderCustomerName(ord) : "") || ord.customerName || "Customer";
    const ph = normalizeBdPhone(ord.phone);
    const maskedPhone = ph.length >= 7 ? `${ph.slice(0, 3)}••••${ph.slice(-3)}` : "";

    ov.innerHTML = `<div class="pl-card">${head}<div class="pl-body">
        <div class="pl-title">PARCEL INFORMATION</div>
        <div class="pl-oid">Order #${escapeHtmlAttr(ord.id)}</div>
        <span class="pl-st" style="${stStyle}">${escapeHtmlAttr(st)}</span>
        <div class="pl-box">
            <div class="pl-row"><span>Customer</span><b>${escapeHtmlAttr(name)}</b></div>
            ${maskedPhone ? `<div class="pl-row"><span>Phone</span><b>${escapeHtmlAttr(maskedPhone)}</b></div>` : ""}
            <div class="pl-row"><span>Deliver to</span><b>${escapeHtmlAttr([ord.thana, ord.district].filter(Boolean).join(", ") || "N/A")}</b></div>
            <div class="pl-row"><span>Order date</span><b>${escapeHtmlAttr(formatReadableOrderDate(ord.date))}</b></div>
            <div class="pl-items"><b>Products</b>${items}</div>
        </div>
        <div class="pl-cod"><span>CASH ON DELIVERY</span><b>${prtMoney(t.total)}</b></div>
        ${shopBtns}
    </div><div class="pl-foot">© ${escapeHtmlAttr(brand.name)}</div></div>`;
}

function closeParcelLanding() {
    const ov = document.getElementById("pl-overlay");
    if (ov) ov.remove();
    try {
        const url = new URL(location.href);
        url.searchParams.delete("parcel");
        history.replaceState(null, "", url.pathname + (url.search || "") + url.hash);
    } catch (e) {}
}

function initParcelLanding() {
    let code = "";
    try { code = new URLSearchParams(location.search).get("parcel") || ""; } catch (e) {}
    if (!code) return;
    ensureParcelStyles();

    const ov = document.createElement("div");
    ov.id = "pl-overlay";
    document.body.appendChild(ov);
    renderParcelLanding(null, false);

    let tries = 0;
    const attempt = function () {
        const ord = findParcelOrder(code);
        if (ord) {
            renderParcelLanding(ord, false);
            return true;
        }
        return false;
    };
    if (attempt()) {
        window.addEventListener("firebase:synced", attempt);
        return;
    }
    window.addEventListener("firebase:synced", function () { attempt(); });
    const timer = setInterval(function () {
        tries++;
        if (attempt()) { clearInterval(timer); return; }
        if (tries >= 30) {
            clearInterval(timer);
            if (!findParcelOrder(code)) renderParcelLanding(null, true);
        }
    }, 500);
}

window.addEventListener("load", function () {
    setTimeout(initParcelLanding, 60);
});
/* =====================================================================
   admin-fixes-11.js  -  Visitor Analytics + Website Maintenance Mode
   script.js er ekdom shesh e, admin-fixes-10.js code er NICHE paste korun.
   Ager kono code muchben na.

   Ja ja hobe:
   1) Admin > Management Center e "Analytics" card:
      koto visitor, koto page view, ekhon koto jon online, gore koto khon thake,
      traffic graph (ghonta onujayi), kon page beshi dekhe, kon product koto jon dekhse
   2) Admin > "Maintenance" card: site shamoyikvabe bondho kore sundor
      "We'll Be Back Soon!" page dekhano (apnar logo shoho).
      Admin panel e login kore kaj kora jabe.
   Sob data Firebase e live save hoy.
   ===================================================================== */

/* ---------------------------------------------------------------
   0) Common helpers
   --------------------------------------------------------------- */
function anNum(v) { const n = Number(v); return Number.isFinite(n) ? n : 0; }

/* Bangladesh time (UTC+6) onujayi tarikh ar ghonta */
function anDateKey(ts) { return new Date((ts || Date.now()) + 6 * 3600 * 1000).toISOString().slice(0, 10); }
function anHour(ts) { return new Date((ts || Date.now()) + 6 * 3600 * 1000).getUTCHours(); }
function anHourLabel(h) { const hh = h % 12 === 0 ? 12 : h % 12; return `${hh} ${h < 12 ? "AM" : "PM"}`; }
function anDayLabel(key) {
    const m = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const p = String(key).split("-");
    return `${m[Number(p[1]) - 1] || ""} ${Number(p[2])}`;
}
function anFmt(n) { return Number(n || 0).toLocaleString("en-US"); }

function anIsAdminDevice() {
    try { return window.__adminSessionActive || localStorage.getItem("sw_admin_device") === "1"; } catch (e) { return false; }
}

/* admin panel khulle ei device ke "admin device" dhora hobe, jate admin er nijer visit gona na hoy */
const __origOpenInlineAdmin11 = openInlineAdmin;
openInlineAdmin = function () {
    try { localStorage.setItem("sw_admin_device", "1"); } catch (e) {}
    __origOpenInlineAdmin11();
};

/* ---------------------------------------------------------------
   1) Visitor side: tracking
   --------------------------------------------------------------- */
window.__anQueue = window.__anQueue || [];
window.__anSession = { started: false, lastBeat: 0 };

function anQueue(entry) {
    window.__anQueue.push(entry);
    anFlush();
}

function anFlush() {
    if (!window.__anQueue.length) return;
    if (!(typeof firebaseInitialized !== "undefined" && firebaseInitialized && firebaseDb && window.firebase && window.firebase.database)) return;

    const inc = function (n) { return window.firebase.database.ServerValue.increment(n); };
    const byDate = {};
    window.__anQueue.splice(0).forEach(function (e) {
        const bucket = byDate[e.dateKey] = byDate[e.dateKey] || { counts: {}, sets: {} };
        Object.keys(e.counts || {}).forEach(function (p) { bucket.counts[p] = (bucket.counts[p] || 0) + e.counts[p]; });
        Object.keys(e.sets || {}).forEach(function (p) { bucket.sets[p] = e.sets[p]; });
    });

    Object.keys(byDate).forEach(function (dk) {
        const upd = {};
        Object.keys(byDate[dk].counts).forEach(function (p) { upd[p] = inc(byDate[dk].counts[p]); });
        Object.keys(byDate[dk].sets).forEach(function (p) { upd[p] = byDate[dk].sets[p]; });
        try {
            firebaseDb.ref(`store_sync/analytics/days/${dk}`).update(upd).catch(function () {});
        } catch (e) {}
    });
}
setInterval(anFlush, 2500);

const AN_PAGE_BY_VIEW = {
    "shop-view": "home",
    "product-details-view": "product",
    "categories-view": "categories",
    "brand-view": "brands",
    "account-view": "account",
    "checkout-view": "checkout"
};

function anTrackPage(pageKey) {
    if (!pageKey || anIsAdminDevice()) return;
    const now = Date.now();
    if (window.__anLastPage === pageKey && now - (window.__anLastPageAt || 0) < 800) return;
    window.__anLastPage = pageKey;
    window.__anLastPageAt = now;
    const counts = { pv: 1 };
    counts[`pages/${pageKey}`] = 1;
    counts[`hpv/${anHour(now)}`] = 1;
    anQueue({ dateKey: anDateKey(now), counts: counts, sets: {} });
}

function anTrackProduct(prod) {
    if (!prod || prod.id === undefined || anIsAdminDevice()) return;
    const now = Date.now();
    const dk = anDateKey(now);
    const counts = {};
    const sets = {};
    counts[`products/${prod.id}/views`] = 1;
    sets[`products/${prod.id}/name`] = String(prod.name || "").slice(0, 120);

    /* ekoi browser theke din e ekbar "viewer" gona */
    let seen = {};
    try { seen = JSON.parse(localStorage.getItem("sw_an_prod_" + dk) || "{}"); } catch (e) {}
    if (!seen[prod.id]) {
        seen[prod.id] = 1;
        counts[`products/${prod.id}/viewers`] = 1;
        try {
            localStorage.setItem("sw_an_prod_" + dk, JSON.stringify(seen));
            const old = "sw_an_prod_" + anDateKey(now - 2 * 86400000);
            localStorage.removeItem(old);
        } catch (e) {}
    }
    anQueue({ dateKey: dk, counts: counts, sets: sets });
}

/* Visitor, session, ghonta, thaka-r somoy */
function anHeartbeat(isFinal) {
    if (anIsAdminDevice()) return;
    const now = Date.now();
    const dk = anDateKey(now);
    const hh = anHour(now);
    const counts = {};
    const sess = window.__anSession;

    if (!sess.started) {
        sess.started = true;
        sess.lastBeat = now;
        counts["sessions"] = 1;
    }
    let lastDay = "";
    try { lastDay = localStorage.getItem("sw_an_day") || ""; } catch (e) {}
    if (lastDay !== dk) {
        counts["visitors"] = 1;
        try { localStorage.setItem("sw_an_day", dk); } catch (e) {}
    }
    let lastHour = "";
    try { lastHour = localStorage.getItem("sw_an_hour") || ""; } catch (e) {}
    const hourId = `${dk}:${hh}`;
    if (lastHour !== hourId && !document.hidden) {
        counts[`hours/${hh}`] = 1;
        try { localStorage.setItem("sw_an_hour", hourId); } catch (e) {}
    }
    const delta = Math.round(Math.min(60, Math.max(0, (now - sess.lastBeat) / 1000)));
    if (delta > 0 && (!document.hidden || isFinal)) {
        counts["dur"] = delta;
    }
    sess.lastBeat = now;
    if (Object.keys(counts).length) anQueue({ dateKey: dk, counts: counts, sets: {} });
}
setInterval(function () { if (!document.hidden) anHeartbeat(false); }, 30000);
document.addEventListener("visibilitychange", function () { if (document.hidden) anHeartbeat(true); });
window.addEventListener("pagehide", function () { anHeartbeat(true); });
window.addEventListener("load", function () { setTimeout(function () { anHeartbeat(false); }, 1500); });

/* Page change hook (script.js er function er upor) */
const __origSetViewVisibility11 = setViewVisibility;
setViewVisibility = function (activeViewId) {
    __origSetViewVisibility11(activeViewId);
    try { anTrackPage(AN_PAGE_BY_VIEW[activeViewId]); } catch (e) {}
};

const __origOpenProductDetails11 = openProductDetails;
openProductDetails = function (id) {
    __origOpenProductDetails11(id);
    try {
        const prod = (Array.isArray(allProducts) ? allProducts : []).find(function (p) { return p.id === id; });
        anTrackProduct(prod);
    } catch (e) {}
};

const __origToggleCart11 = toggleCart;
toggleCart = function (forceOpen) {
    const sb = document.getElementById("cart-sidebar");
    const was = sb ? sb.classList.contains("active") : false;
    __origToggleCart11(forceOpen);
    try {
        const now = sb ? sb.classList.contains("active") : false;
        if (!was && now) anTrackPage("cart");
    } catch (e) {}
};

/* ---------------------------------------------------------------
   2) Styles
   --------------------------------------------------------------- */
function ensureAnStyles() {
    if (document.getElementById("an-styles")) return;
    const st = document.createElement("style");
    st.id = "an-styles";
    st.textContent = `
        .an-wrap { background: #fff; border: 1px solid #e5e7eb; border-radius: 26px; overflow: hidden; margin-bottom: 14px; }
        .an-head { background: #3a1430; color: #fff; padding: 18px 20px 16px; display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
        .an-h1 { font-size: 1.55rem; font-weight: 800; line-height: 1.15; }
        .an-h2 { font-size: 0.86rem; opacity: 0.85; margin-top: 4px; }
        .an-live { background: rgba(34, 197, 94, 0.2); color: #4ade80; font-size: 0.78rem; font-weight: 800; padding: 5px 12px; border-radius: 999px; letter-spacing: 0.4px; display: inline-flex; align-items: center; gap: 6px; }
        .an-live i { width: 7px; height: 7px; border-radius: 50%; background: #4ade80; animation: anBlink 1.4s infinite; }
        @keyframes anBlink { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
        .an-body { padding: 16px; }
        .an-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
        .an-row b { font-size: 1.2rem; color: #111827; }
        .an-range { background: #e5e7eb; color: #374151; border: none; border-radius: 999px; padding: 7px 12px; font-size: 0.82rem; font-weight: 700; font-family: inherit; }
        .an-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .an-card { background: #fff0f7; border-radius: 18px; padding: 14px 14px 12px; }
        .an-card svg { width: 22px; height: 22px; stroke: #9d3d78; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .an-val { font-size: 1.85rem; font-weight: 800; color: #8c2f67; margin-top: 8px; line-height: 1.1; }
        .an-lbl { font-size: 0.82rem; color: #6b7280; margin-top: 4px; }
        .an-sec { font-size: 1.15rem; font-weight: 800; color: #111827; margin: 20px 0 10px; }
        .an-chart { position: relative; border: 1px solid #e5e7eb; border-radius: 18px; background: #fff; padding: 12px 8px 8px; }
        .an-tip { display: flex; align-items: center; gap: 10px; padding: 0 8px 4px; }
        .an-tip i { width: 4px; height: 36px; border-radius: 3px; background: #3b6fe0; }
        .an-tip small { display: block; color: #4b5563; font-size: 0.82rem; }
        .an-tip b { font-size: 1.15rem; color: #111827; }
        .an-svg { width: 100%; height: auto; display: block; touch-action: pan-y; user-select: none; -webkit-user-select: none; }
        .an-bar-row { margin-bottom: 14px; }
        .an-bar-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: 0.82rem; color: #6b7280; }
        .an-bar-top b { color: #111827; font-size: 0.98rem; }
        .an-bar { height: 8px; background: #e5e7eb; border-radius: 999px; margin-top: 6px; overflow: hidden; }
        .an-bar span { display: block; height: 100%; background: #c1568f; border-radius: 999px; min-width: 6px; }
        .an-prod { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
        .an-prod img { width: 42px; height: 42px; border-radius: 10px; object-fit: cover; background: #fce7f3; flex-shrink: 0; }
        .an-prod .an-prod-main { flex: 1; min-width: 0; }
        .an-empty { background: #f8fafc; border: 1px dashed #e2e8f0; border-radius: 14px; padding: 16px; text-align: center; color: #94a3b8; font-size: 0.84rem; }
        .an-note { font-size: 0.72rem; color: #94a3b8; text-align: center; margin-top: 10px; }

        /* Maintenance (admin) */
        .mt-wrap { background: #fff; border: 1px solid #e5e7eb; border-radius: 24px; padding: 16px; margin-bottom: 14px; }
        .mt-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px; }
        .mt-top b { font-size: 1.15rem; color: #111827; }
        .mt-pill { background: #dcfce7; color: #15803d; font-size: 0.7rem; font-weight: 800; padding: 5px 12px; border-radius: 999px; letter-spacing: 0.5px; }
        .mt-mode { background: #f3f4f6; border-radius: 18px; padding: 14px; }
        .mt-mode-top { display: flex; justify-content: space-between; align-items: center; }
        .mt-mode-top b { font-size: 1.02rem; color: #111827; }
        .mt-onoff { font-size: 0.75rem; font-weight: 800; padding: 4px 12px; border-radius: 999px; background: #e5e7eb; color: #6b7280; }
        .mt-onoff.on { background: #fee2e2; color: #b91c1c; }
        .mt-mode small { display: block; color: #6b7280; margin: 4px 0 12px; font-size: 0.8rem; }
        .mt-mode-bot { display: flex; justify-content: space-between; align-items: center; }
        .mt-status { font-weight: 800; font-size: 1rem; color: #15803d; }
        .mt-status.on { color: #b91c1c; }
        .mt-switch { position: relative; width: 52px; height: 30px; display: inline-block; cursor: pointer; }
        .mt-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
        .mt-switch span { position: absolute; inset: 0; background: #d1d5db; border-radius: 999px; transition: 0.2s; }
        .mt-switch span::after { content: ""; position: absolute; width: 22px; height: 22px; left: 4px; top: 4px; background: #fff; border-radius: 50%; transition: 0.2s; box-shadow: 0 1px 4px rgba(0,0,0,0.3); }
        .mt-switch input:checked + span { background: #dc2626; }
        .mt-switch input:checked + span::after { transform: translateX(22px); }
        .mt-lbl { display: block; font-weight: 800; font-size: 1.02rem; color: #111827; margin: 18px 0 8px; }
        .mt-in { width: 100%; box-sizing: border-box; border: 1px solid #d1d5db; border-radius: 14px; padding: 12px 14px; font-size: 0.95rem; font-family: inherit; color: #111827; background: #fff; }
        .mt-in:focus { outline: none; border-color: #be185d; }
        .mt-chips { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
        .mt-chips button { border: 1px solid #fbcfe8; background: #fff7fb; color: #9d174d; border-radius: 999px; padding: 5px 11px; font-size: 0.74rem; font-weight: 700; cursor: pointer; }
        .mt-admin { background: #f3f4f6; border-radius: 16px; padding: 14px; margin-top: 18px; }
        .mt-admin b { display: flex; align-items: center; gap: 8px; font-size: 1rem; color: #111827; }
        .mt-admin p { margin: 6px 0 0; font-size: 0.82rem; color: #4b5563; line-height: 1.55; }
        .mt-save { width: 100%; border: none; cursor: pointer; background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; font-weight: 800; font-size: 1rem; padding: 14px; border-radius: 999px; margin-top: 16px; box-shadow: 0 8px 18px rgba(216, 27, 122, 0.3); }
        .mt-cc-dot { position: absolute; top: 8px; right: 10px; background: #dc2626; color: #fff; font-size: 0.62rem; font-weight: 800; padding: 2px 8px; border-radius: 999px; }

        /* Maintenance (visitor) */
        #mt-overlay { position: fixed; inset: 0; z-index: 100090; background: linear-gradient(180deg, #fdf2f8 0%, #fce7f3 100%); overflow-y: auto; display: none; padding: 16px; box-sizing: border-box; font-family: system-ui, 'Noto Sans Bengali', 'Hind Siliguri', sans-serif; }
        #mt-overlay.show { display: flex; }
        .mtv-card { width: min(100%, 440px); margin: auto; background: #fff8fc; border: 1px solid #f3d4e4; border-radius: 28px; overflow: hidden; box-shadow: 0 24px 60px rgba(120, 20, 70, 0.2); }
        .mtv-head { background: linear-gradient(135deg, #3a1430, #5a1d44); padding: 20px 16px 18px; text-align: center; }
        .mtv-logo { display: inline-flex; align-items: center; justify-content: center; background: #fff; border-radius: 18px; padding: 10px 20px; min-height: 56px; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25); }
        .mtv-logo img { height: 44px; width: auto; max-width: 200px; object-fit: contain; }
        .mtv-logo b { color: #5a1d44; font-size: 1.1rem; }
        .mtv-body { padding: 18px 18px 8px; text-align: center; }
        .mtv-ill { background: linear-gradient(180deg, #f4f1ff, #ece8ff); border: 1px solid #e3dcff; border-radius: 22px; padding: 14px 0 6px; }
        .mtv-ill svg { width: 78%; max-width: 270px; height: auto; display: block; margin: 0 auto; }
        .mtv-pill { display: inline-block; margin-top: 16px; background: #ffe6d8; color: #b45309; font-size: 0.78rem; font-weight: 800; letter-spacing: 0.6px; padding: 7px 18px; border-radius: 999px; }
        .mtv-title { font-size: 1.9rem; font-weight: 800; color: #3a1430; margin: 14px 0 8px; line-height: 1.2; }
        .mtv-msg { font-size: 1rem; color: #5b3a50; line-height: 1.7; margin: 0 4px; white-space: pre-line; word-break: break-word; }
        .mtv-eta { background: #fff; border-radius: 20px; padding: 14px 10px 16px; margin: 18px 4px 0; box-shadow: 0 2px 10px rgba(120, 20, 70, 0.06); }
        .mtv-eta-t { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 800; color: #111827; font-size: 1.05rem; }
        .mtv-eta-t svg { width: 18px; height: 18px; stroke: #a04b7a; fill: none; stroke-width: 2; stroke-linecap: round; }
        .mtv-eta-v { font-size: 1.7rem; font-weight: 800; color: #a04b7a; margin-top: 8px; }
        .mtv-thanks { color: #6b5260; font-size: 0.92rem; margin: 16px 0 6px; }
        .mtv-contact { display: inline-flex; align-items: center; gap: 6px; margin: 4px 0 6px; background: #22c55e; color: #fff; text-decoration: none; font-weight: 800; font-size: 0.82rem; padding: 9px 18px; border-radius: 999px; }
        .mtv-foot { padding: 6px 0 18px; font-size: 0.88rem; color: #a04b7a; font-weight: 700; text-align: center; user-select: none; -webkit-user-select: none; cursor: default; }
        .mtv-admin { display: none; margin: 4px 14px 16px; text-align: center; }
        .mtv-admin.show { display: block; }
        .mtv-admin input { width: 100%; box-sizing: border-box; border: 1px solid #f9a8d4; border-radius: 14px; padding: 11px 12px; font-size: 0.9rem; margin-bottom: 8px; }
        .mtv-admin button { border: none; border-radius: 999px; background: #3a1430; color: #fff; padding: 10px 24px; font-weight: 800; cursor: pointer; }
        .mtv-admin small { display: block; color: #b91c1c; margin-top: 6px; min-height: 1em; }
    `;
    document.head.appendChild(st);
}

/* ---------------------------------------------------------------
   3) Admin: Analytics pane
   --------------------------------------------------------------- */
const AN_PAGE_NAMES = {
    home: "Homepage", product: "Product Pages", cart: "Cart", account: "My Account",
    brands: "Brands", categories: "Categories", checkout: "Checkout"
};

const AN_ICONS = {
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M17 14.5c2.4 0 4 1.7 4 4.5"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    online: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M6.5 15l3.5-4 3 3 4.5-6"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
};

function anLiveOnlineCount() {
    const map = safeJsonParse("sw_user_activity", {});
    const now = Date.now();
    return Object.values(map || {}).filter(function (a) {
        return a && typeof a === "object" && Boolean(a.isOnline) && (now - Number(a.lastActiveAt || a.enteredAt || 0)) <= ACTIVE_WINDOW_MS;
    }).length;
}

function ensureAnalyticsPane() {
    if (document.getElementById("tab-analytics")) return;
    const detail = document.getElementById("admin-section-detail-view");
    if (!detail) return;
    ensureAnStyles();

    const pane = document.createElement("div");
    pane.id = "tab-analytics";
    pane.className = "dash-tab-content";
    pane.innerHTML = `
        <div class="an-wrap">
            <div class="an-head">
                <div><div class="an-h1">Visitor Analytics</div><div class="an-h2" id="an-brand">Glazed by K-Beauty</div><div class="an-h2" style="margin-top:2px;">Website traffic overview</div></div>
                <span class="an-live"><i></i> LIVE</span>
            </div>
            <div class="an-body">
                <div class="an-row"><b>Analytics Overview</b>
                    <select id="an-range" class="an-range"><option value="1">Today</option><option value="7">Last 7 Days</option><option value="30">Last 30 Days</option></select>
                </div>
                <div class="an-grid">
                    <div class="an-card">${AN_ICONS.users}<div class="an-val" id="an-visitors">0</div><div class="an-lbl">Total Visitors</div></div>
                    <div class="an-card">${AN_ICONS.eye}<div class="an-val" id="an-pv">0</div><div class="an-lbl">Page Views</div></div>
                    <div class="an-card">${AN_ICONS.online}<div class="an-val" id="an-online">0</div><div class="an-lbl">Currently Online</div></div>
                    <div class="an-card">${AN_ICONS.clock}<div class="an-val" id="an-avg">0s</div><div class="an-lbl">Avg. Visit Duration</div></div>
                </div>

                <div class="an-sec">Visitor Traffic</div>
                <div class="an-chart">
                    <div class="an-tip"><i></i><div><small>Visitors</small><b id="an-tip-val">0</b></div></div>
                    <svg class="an-svg" id="an-svg" viewBox="0 0 340 250" preserveAspectRatio="xMidYMid meet"></svg>
                </div>

                <div class="an-sec">Most Visited Pages</div>
                <div id="an-pages"></div>

                <div class="an-sec">Most Viewed Products</div>
                <div id="an-products"></div>
                <div class="an-note" id="an-note"></div>
            </div>
        </div>
    `;
    detail.appendChild(pane);

    document.getElementById("an-range").addEventListener("change", function () { refreshAnalytics(); });
    const svg = document.getElementById("an-svg");
    const pick = function (e) {
        if (!window.__anChart) return;
        const rect = svg.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (340 / rect.width);
        window.__anChart.select(x);
    };
    svg.addEventListener("pointerdown", function (e) { window.__anDrag = true; pick(e); });
    svg.addEventListener("pointermove", function (e) { if (window.__anDrag || e.pointerType === "mouse") pick(e); });
    window.addEventListener("pointerup", function () { window.__anDrag = false; });
}

function anNiceMax(v) {
    const steps = [5, 10, 20, 40, 80, 100, 200, 400, 800, 1000, 2000, 5000, 10000, 50000, 100000];
    for (let i = 0; i < steps.length; i++) if (v <= steps[i]) return steps[i];
    return Math.ceil(v / 1000) * 1000;
}

function anSmoothPath(pts) {
    if (pts.length < 2) return "";
    let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
        const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
        d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }
    return d;
}

/* points: [{label, value}] */
function drawAnChart(points, selIndex) {
    const svg = document.getElementById("an-svg");
    if (!svg) return;
    const W = 340, H = 250, L = 38, R = 14, T = 40, B = 34;
    const pw = W - L - R, ph = H - T - B;
    const maxVal = anNiceMax(Math.max.apply(null, points.map(function (p) { return p.value; }).concat([1])));
    const n = points.length;
    const xs = function (i) { return n === 1 ? L + pw / 2 : L + (pw * i) / (n - 1); };
    const ys = function (v) { return T + ph - (ph * v) / maxVal; };
    const pts = points.map(function (p, i) { return { x: xs(i), y: ys(p.value) }; });
    const sel = Math.max(0, Math.min(n - 1, selIndex));
    const sx = pts[sel].x, sy = pts[sel].y;

    let grid = "";
    for (let k = 0; k <= 3; k++) {
        const gy = T + (ph * k) / 3;
        grid += `<line x1="${L}" y1="${gy}" x2="${W - R}" y2="${gy}" stroke="#e5e7eb" stroke-width="1" ${k === 0 || k === 3 ? "" : 'stroke-dasharray="4 4"'}/>`;
    }
    const path = anSmoothPath(pts);

    svg.innerHTML = `
        <defs><clipPath id="an-clip"><rect x="0" y="0" width="${sx.toFixed(1)}" height="${H}"/></clipPath></defs>
        ${grid}
        <text x="${L - 8}" y="${T + 4}" text-anchor="end" font-size="12" fill="#9ca3af">${anFmt(maxVal)}</text>
        <text x="${L - 8}" y="${T + ph + 4}" text-anchor="end" font-size="12" fill="#9ca3af">0</text>
        <text x="10" y="${T + ph / 2}" font-size="12" fill="#9ca3af" transform="rotate(-90 10 ${T + ph / 2})" text-anchor="middle">Visitors</text>
        ${n > 1 ? `<path d="${path}" fill="none" stroke="#a9bdf0" stroke-width="2.6" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#3b6fe0" stroke-width="2.6" stroke-linecap="round" clip-path="url(#an-clip)"/>` : ""}
        <line x1="${sx.toFixed(1)}" y1="${T - 6}" x2="${sx.toFixed(1)}" y2="${T + ph}" stroke="#374151" stroke-width="1.2"/>
        <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="5.5" fill="#3b6fe0" stroke="#fff" stroke-width="2"/>
        <text x="${Math.max(L + 16, Math.min(W - R - 16, sx)).toFixed(1)}" y="${T - 14}" text-anchor="middle" font-size="14" font-weight="700" fill="#111827">${points[sel].label}</text>
        <text x="${L}" y="${H - 8}" font-size="12" fill="#6b7280" text-anchor="start">${points[0].label}</text>
        <text x="${(L + pw / 2).toFixed(1)}" y="${H - 8}" font-size="12" fill="#6b7280" text-anchor="middle">${window.__anRangeDays === 1 ? "time" : "date"}</text>
        <text x="${W - R}" y="${H - 8}" font-size="12" fill="#6b7280" text-anchor="end">${points[n - 1].label}</text>
    `;
    const tip = document.getElementById("an-tip-val");
    if (tip) tip.innerText = anFmt(points[sel].value);

    window.__anChart = {
        select: function (x) {
            let best = 0, bd = Infinity;
            pts.forEach(function (p, i) { const d = Math.abs(p.x - x); if (d < bd) { bd = d; best = i; } });
            drawAnChart(points, best);
        }
    };
}

function anGetIndexed(obj, i) {
    if (!obj) return 0;
    return Array.isArray(obj) ? anNum(obj[i]) : anNum(obj[i]);
}

function anAggregate(days) {
    const agg = { visitors: 0, pv: 0, sessions: 0, dur: 0, pages: {}, products: {}, series: [], hours: null };
    days.forEach(function (d) {
        const x = d.data || {};
        agg.visitors += anNum(x.visitors);
        agg.pv += anNum(x.pv);
        agg.sessions += anNum(x.sessions);
        agg.dur += anNum(x.dur);
        const pages = x.pages || {};
        Object.keys(pages).forEach(function (k) { agg.pages[k] = (agg.pages[k] || 0) + anNum(pages[k]); });
        const prods = x.products || {};
        Object.keys(prods).forEach(function (id) {
            const p = prods[id];
            if (!p || typeof p !== "object") return;
            const cur = agg.products[id] = agg.products[id] || { views: 0, viewers: 0, name: "" };
            cur.views += anNum(p.views);
            cur.viewers += anNum(p.viewers);
            if (p.name) cur.name = p.name;
        });
        agg.series.push({ key: d.key, value: anNum(x.visitors) });
        if (days.length === 1) agg.hours = x.hours || {};
    });
    return agg;
}

function renderAnalytics(agg, days) {
    window.__anRangeDays = days;
    const set = function (id, v) { const el = document.getElementById(id); if (el) el.innerText = v; };
    set("an-visitors", anFmt(agg.visitors));
    set("an-pv", anFmt(agg.pv));
    set("an-online", anFmt(anLiveOnlineCount()));
    set("an-avg", agg.sessions ? formatDurationHuman(Math.round(agg.dur / agg.sessions)) : "0s");
    const brand = document.getElementById("an-brand");
    if (brand) brand.innerText = getNotifBrandName();

    /* chart */
    let points = [];
    if (days === 1) {
        const curH = anHour(Date.now());
        let start = Math.max(0, curH - 11);
        if (curH - start < 5) start = Math.max(0, curH - 5);
        let end = Math.max(curH, start + 1);
        if (end > 23) end = 23;
        for (let h = start; h <= end; h++) points.push({ label: anHourLabel(h), value: anGetIndexed(agg.hours, h) });
    } else {
        points = agg.series.slice().reverse().map(function (s) { return { label: anDayLabel(s.key), value: s.value }; });
    }
    if (points.length < 2) points = [{ label: "-", value: 0 }, { label: "-", value: 0 }];
    drawAnChart(points, points.length - 1);

    /* pages */
    const pagesBox = document.getElementById("an-pages");
    const pageKeys = Object.keys(agg.pages).sort(function (a, b) { return agg.pages[b] - agg.pages[a]; });
    const totalPv = pageKeys.reduce(function (s, k) { return s + agg.pages[k]; }, 0);
    if (pagesBox) {
        pagesBox.innerHTML = pageKeys.length ? pageKeys.map(function (k) {
            const v = agg.pages[k];
            const pct = totalPv ? Math.round((v * 100) / totalPv) : 0;
            return `<div class="an-bar-row"><div class="an-bar-top"><b>${escapeHtmlAttr(AN_PAGE_NAMES[k] || k)}</b><span>${anFmt(v)} views · ${pct}%</span></div><div class="an-bar"><span style="width:${Math.max(3, pct)}%;"></span></div></div>`;
        }).join("") : `<div class="an-empty">এখনো কোনো page view ডাটা নেই।</div>`;
    }

    /* products */
    const prodBox = document.getElementById("an-products");
    const prodIds = Object.keys(agg.products).sort(function (a, b) {
        return agg.products[b].viewers - agg.products[a].viewers || agg.products[b].views - agg.products[a].views;
    }).slice(0, 10);
    const topViewers = prodIds.length ? Math.max(agg.products[prodIds[0]].viewers, 1) : 1;
    if (prodBox) {
        prodBox.innerHTML = prodIds.length ? prodIds.map(function (id) {
            const p = agg.products[id];
            const live = (Array.isArray(allProducts) ? allProducts : []).find(function (x) { return String(x.id) === String(id); });
            const img = live && live.img ? live.img : "";
            const name = (live && live.name) || p.name || `Product #${id}`;
            return `<div class="an-prod">
                ${img ? `<img src="${escapeHtmlAttr(img)}" alt="" onerror="this.style.visibility='hidden'">` : `<img alt="" style="visibility:hidden;">`}
                <div class="an-prod-main">
                    <div class="an-bar-top"><b style="font-size:0.9rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtmlAttr(name)}</b><span style="white-space:nowrap;">${anFmt(p.viewers)} viewers · ${anFmt(p.views)} views</span></div>
                    <div class="an-bar"><span style="width:${Math.max(4, Math.round((p.viewers * 100) / topViewers))}%;"></span></div>
                </div>
            </div>`;
        }).join("") : `<div class="an-empty">এখনো কোনো প্রোডাক্ট ভিউ ডাটা নেই।</div>`;
    }
    const note = document.getElementById("an-note");
    if (note) note.innerText = "Visitor = ekoi phone/browser theke din e ekbar. Admin er nijer visit gona hoy na.";
}

function refreshAnalytics() {
    const sel = document.getElementById("an-range");
    const days = sel ? Number(sel.value) || 1 : 1;
    if (!(typeof firebaseInitialized !== "undefined" && firebaseInitialized && firebaseDb)) {
        renderAnalytics(anAggregate([]), days);
        return;
    }
    const keys = [];
    for (let i = 0; i < days; i++) keys.push(anDateKey(Date.now() - i * 86400000));
    Promise.all(keys.map(function (k) {
        return firebaseDb.ref(`store_sync/analytics/days/${k}`).once("value").then(function (s) { return { key: k, data: s.val() }; }).catch(function () { return { key: k, data: null }; });
    })).then(function (list) {
        renderAnalytics(anAggregate(list), days);
    });
}

setInterval(function () {
    const pane = document.getElementById("tab-analytics");
    if (pane && pane.classList.contains("active") && !document.hidden) refreshAnalytics();
}, 8000);

/* ---------------------------------------------------------------
   4) Maintenance: data + admin pane
   --------------------------------------------------------------- */
const MT_DEFAULT_MSG = "আমাদের ওয়েবসাইটে আপডেটের কাজ চলছে। খুব শীঘ্রই ফিরে আসব।";

function getMaintenance() {
    const m = safeJsonParse("sw_maintenance", {});
    return {
        on: Boolean(m && m.on),
        message: (m && m.message) || MT_DEFAULT_MSG,
        returnText: (m && m.returnText) || "",
        updatedAt: (m && m.updatedAt) || 0
    };
}

function ensureMaintenancePane() {
    if (document.getElementById("tab-maintenance")) return;
    const detail = document.getElementById("admin-section-detail-view");
    if (!detail) return;
    ensureAnStyles();

    const pane = document.createElement("div");
    pane.id = "tab-maintenance";
    pane.className = "dash-tab-content";
    pane.innerHTML = `
        <div class="mt-wrap">
            <div class="mt-top"><b>Website Maintenance</b><span class="mt-pill">CONTROL PANEL</span></div>
            <div class="mt-mode">
                <div class="mt-mode-top"><b>Maintenance Mode</b><span class="mt-onoff" id="mt-onoff">OFF</span></div>
                <small>ওয়েবসাইট সাময়িকভাবে বন্ধ রাখুন।</small>
                <div class="mt-mode-bot"><span class="mt-status" id="mt-status">Website is live</span>
                    <label class="mt-switch" for="mt-toggle"><input type="checkbox" id="mt-toggle"><span></span></label></div>
            </div>
            <span class="mt-lbl">Maintenance Message</span>
            <textarea id="mt-msg" class="mt-in" rows="3" maxlength="300"></textarea>
            <span class="mt-lbl">Estimated Return Time</span>
            <input type="text" id="mt-return" class="mt-in" maxlength="40" placeholder="যেমন: 2 Hours">
            <div class="mt-chips">
                <button type="button" data-v="30 Minutes">30 Minutes</button>
                <button type="button" data-v="1 Hour">1 Hour</button>
                <button type="button" data-v="2 Hours">2 Hours</button>
                <button type="button" data-v="Tonight">Tonight</button>
                <button type="button" data-v="Tomorrow">Tomorrow</button>
            </div>
            <div class="mt-admin">
                <b><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg> Admin Access</b>
                <p>Maintenance চালু থাকলেও Admin Panel-এ লগইন করে কাজ করতে পারবে। Maintenance page এর নিচে "© ..." লেখায় ৫ বার ট্যাপ করে admin password দিলেই সাইটে ঢোকা যাবে।</p>
            </div>
            <button type="button" class="mt-save" id="mt-save">Save Settings</button>
        </div>
    `;
    detail.appendChild(pane);

    const toggleEl = document.getElementById("mt-toggle");
    const switchEl = pane.querySelector(".mt-switch");
    if (switchEl && toggleEl) {
        switchEl.addEventListener("click", function (e) {
            if (e.target !== toggleEl) {
                e.preventDefault();
                toggleEl.checked = !toggleEl.checked;
                toggleEl.dispatchEvent(new Event("change", { bubbles: true }));
            }
        });
    }

    pane.querySelectorAll(".mt-chips button").forEach(function (b) {
        b.addEventListener("click", function () { document.getElementById("mt-return").value = b.getAttribute("data-v"); });
    });
    document.getElementById("mt-toggle").addEventListener("change", updateMaintenanceStatusUI);
    document.getElementById("mt-save").addEventListener("click", saveMaintenanceSettings);
    fillMaintenanceForm();
}

function updateMaintenanceStatusUI() {
    const on = document.getElementById("mt-toggle") ? document.getElementById("mt-toggle").checked : false;
    const pill = document.getElementById("mt-onoff");
    const status = document.getElementById("mt-status");
    if (pill) { pill.innerText = on ? "ON" : "OFF"; pill.classList.toggle("on", on); }
    if (status) { status.innerText = on ? "Website is under maintenance" : "Website is live"; status.classList.toggle("on", on); }
}

function fillMaintenanceForm() {
    const m = getMaintenance();
    const t = document.getElementById("mt-toggle");
    if (!t) return;
    if (document.activeElement && (document.activeElement.id === "mt-msg" || document.activeElement.id === "mt-return")) return;
    t.checked = m.on;
    document.getElementById("mt-msg").value = m.message;
    document.getElementById("mt-return").value = m.returnText;
    updateMaintenanceStatusUI();
}

function writeMaintenance(next) {
    const payload = { on: next.on, message: next.message, returnText: next.returnText, updatedAt: Date.now() };
    try { localStorage.setItem("sw_maintenance", JSON.stringify(payload)); } catch (e) {}
    let pushed = false;
    if (typeof firebaseInitialized !== "undefined" && firebaseInitialized && firebaseDb) {
        try { firebaseDb.ref("store_sync/sw_maintenance").set(sanitizeForFirebase(payload)).catch(function () {}); pushed = true; } catch (e) {}
    }
    applyMaintenanceOverlay();
    updateMaintenanceCardBadge();
    return pushed;
}

function saveMaintenanceSettings() {
    const next = {
        on: document.getElementById("mt-toggle").checked,
        message: document.getElementById("mt-msg").value.trim() || MT_DEFAULT_MSG,
        returnText: document.getElementById("mt-return").value.trim()
    };
    const wasOn = getMaintenance().on;
    const doSave = function () {
        const pushed = writeMaintenance(next);
        if (pushed) {
            showSuccessModal(next.on ? "Maintenance চালু!" : "সাইট লাইভ!", next.on ? "ওয়েবসাইট এখন সবার জন্য বন্ধ। শুধু আপনি Admin হিসেবে ঢুকতে পারবেন।" : "ওয়েবসাইট আবার সবার জন্য চালু হয়েছে।");
        } else {
            showSuccessModal("সতর্কতা!", "Firebase কানেক্ট হয়নি, তাই সেটিংস শুধু এই ডিভাইসে সেভ হয়েছে।", null, true);
        }
    };
    if (next.on && !wasOn && typeof ntfConfirm === "function") {
        ntfConfirm("Maintenance চালু করবেন?", "চালু করলে ওয়েবসাইট সব ভিজিটরের জন্য সাথে সাথে বন্ধ হয়ে যাবে।", "Turn ON", doSave, "pink");
    } else {
        doSave();
    }
}

/* ---------------------------------------------------------------
   5) Maintenance: visitor overlay
   --------------------------------------------------------------- */
const MT_ILLUSTRATION = `
<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="mtv-frame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9b4f6"/><stop offset="1" stop-color="#8a85e6"/></linearGradient>
        <linearGradient id="mtv-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfcaf8"/><stop offset="1" stop-color="#9c97ea"/></linearGradient>
        <linearGradient id="mtv-wr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f5fa"/><stop offset="1" stop-color="#b7bccf"/></linearGradient>
    </defs>
    <ellipse cx="120" cy="150" rx="86" ry="7" fill="#d9d4fb" opacity="0.7"/>
    <path d="M30 120 L210 120 L226 142 Q228 150 219 150 L21 150 Q12 150 14 142 Z" fill="url(#mtv-base)"/>
    <rect x="96" y="132" width="48" height="6" rx="3" fill="#8a85e6" opacity="0.55"/>
    <g fill="#e8e5ff" opacity="0.75"><rect x="40" y="124" width="12" height="4" rx="2"/><rect x="56" y="124" width="12" height="4" rx="2"/><rect x="72" y="124" width="12" height="4" rx="2"/><rect x="88" y="124" width="12" height="4" rx="2"/><rect x="104" y="124" width="12" height="4" rx="2"/><rect x="120" y="124" width="12" height="4" rx="2"/><rect x="136" y="124" width="12" height="4" rx="2"/><rect x="152" y="124" width="12" height="4" rx="2"/><rect x="168" y="124" width="12" height="4" rx="2"/></g>
    <rect x="58" y="14" width="124" height="108" rx="12" fill="url(#mtv-frame)"/>
    <rect x="65" y="21" width="110" height="94" rx="8" fill="#f6f4ff"/>
    <rect x="65" y="21" width="110" height="16" rx="8" fill="#e4e0ff"/>
    <circle cx="75" cy="29" r="2.6" fill="#a29bfe"/><circle cx="84" cy="29" r="2.6" fill="#bdb8fb"/><circle cx="93" cy="29" r="2.6" fill="#d3f06a"/>
    <path d="M78 52 H162 L158 70 H82 Z" fill="#fff" stroke="#c9c4fa" stroke-width="1.5"/>
    <path d="M82 52 H96 L95 70 H82Z" fill="#8a85e6"/><path d="M110 52 H124 L124 70 H110Z" fill="#8a85e6"/><path d="M138 52 H152 L151 70 H138Z" fill="#8a85e6"/>
    <path d="M78 52 Q89 62 96 52 Q103 62 110 52 Q117 62 124 52 Q131 62 138 52 Q145 62 152 52 L162 52 L158 70 H82 Z" fill="none"/>
    <rect x="84" y="70" width="72" height="38" rx="4" fill="#ece9ff"/>
    <rect x="94" y="80" width="22" height="28" rx="3" fill="#8a85e6" opacity="0.85"/>
    <rect x="124" y="80" width="24" height="16" rx="3" fill="#fff" stroke="#c9c4fa" stroke-width="1.5"/>
    <g transform="rotate(-38 54 78)">
        <rect x="48" y="52" width="13" height="62" rx="6.5" fill="url(#mtv-wr)"/>
        <circle cx="54.5" cy="48" r="15" fill="url(#mtv-wr)"/>
        <rect x="50" y="26" width="9" height="20" rx="2" fill="#f2effd"/>
        <circle cx="54.5" cy="110" r="3" fill="#8a85e6" opacity="0.5"/>
    </g>
</svg>`;

function ensureMaintenanceOverlay() {
    let ov = document.getElementById("mt-overlay");
    if (ov) return ov;
    ensureAnStyles();
    ov = document.createElement("div");
    ov.id = "mt-overlay";
    document.body.appendChild(ov);
    return ov;
}

function buildMaintenanceHtml(m) {
    const brand = getPrintBrand();
    const wa = brand.phone ? `<a class="mtv-contact" href="https://wa.me/${escapeHtmlAttr(brand.phone)}" target="_blank" rel="noopener">💬 WhatsApp Support</a>` : "";
    return `
    <div class="mtv-card">
        <div class="mtv-head"><div class="mtv-logo">${brand.logo ? `<img src="${escapeHtmlAttr(brand.logo)}" alt="" onerror="this.style.display='none'">` : `<b>${escapeHtmlAttr(brand.name)}</b>`}</div></div>
        <div class="mtv-body">
            <div class="mtv-ill">${MT_ILLUSTRATION}</div>
            <span class="mtv-pill">UNDER MAINTENANCE</span>
            <div class="mtv-title">We'll Be Back Soon!</div>
            <p class="mtv-msg">${escapeHtmlAttr(m.message)}</p>
            <div class="mtv-eta">
                <div class="mtv-eta-t"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> Estimated Return</div>
                <div class="mtv-eta-v">${escapeHtmlAttr(m.returnText || "Coming Soon")}</div>
            </div>
            <div class="mtv-thanks">Thank you for your patience ❤️</div>
            ${wa}
        </div>
        <div class="mtv-foot" id="mtv-foot">© ${escapeHtmlAttr(brand.name)}</div>
        <div class="mtv-admin" id="mtv-admin">
            <input type="password" id="mtv-pass" placeholder="Admin password">
            <button type="button" id="mtv-go">Enter</button>
            <small id="mtv-err"></small>
        </div>
    </div>`;
}

function maintenanceBypassed() {
    try { if (sessionStorage.getItem("sw_maint_bypass") === "1") return true; } catch (e) {}
    return Boolean(window.__adminSessionActive);
}

function applyMaintenanceOverlay() {
    const m = getMaintenance();
    const ov = document.getElementById("mt-overlay");
    if (m.on && !maintenanceBypassed()) {
        const el = ensureMaintenanceOverlay();
        const sig = JSON.stringify([m.message, m.returnText]);
        if (el.getAttribute("data-sig") !== sig) {
            el.innerHTML = buildMaintenanceHtml(m);
            el.setAttribute("data-sig", sig);
            bindMaintenanceAdminEntry();
        }
        el.classList.add("show");
        document.documentElement.style.overflow = "hidden";
    } else if (ov) {
        ov.classList.remove("show");
        document.documentElement.style.overflow = "";
    }
}

function bindMaintenanceAdminEntry() {
    const foot = document.getElementById("mtv-foot");
    const box = document.getElementById("mtv-admin");
    if (!foot || !box) return;
    let taps = 0, timer = null;
    foot.addEventListener("click", function () {
        taps++;
        clearTimeout(timer);
        timer = setTimeout(function () { taps = 0; }, 2500);
        if (taps >= 5) {
            taps = 0;
            box.classList.add("show");
            const inp = document.getElementById("mtv-pass");
            if (inp) inp.focus();
        }
    });
    document.getElementById("mtv-go").addEventListener("click", function () {
        const cfg = safeJsonParse("sw_config", {});
        const real = String(cfg.password || DEFAULT_ADMIN_PASS).trim();
        const typed = String((document.getElementById("mtv-pass") || {}).value || "").trim();
        if (typed && (typed === real || typed === DEFAULT_ADMIN_PASS)) {
            try { sessionStorage.setItem("sw_maint_bypass", "1"); } catch (e) {}
            applyMaintenanceOverlay();
            try { openInlineAdmin(); } catch (e) {}
        } else {
            const err = document.getElementById("mtv-err");
            if (err) err.innerText = "ভুল পাসওয়ার্ড!";
        }
    });
}

function attachMaintenanceListener() {
    if (!(typeof firebaseInitialized !== "undefined" && firebaseInitialized && firebaseDb)) {
        setTimeout(attachMaintenanceListener, 700);
        return;
    }
    if (window.__mtListenerAttached) return;
    window.__mtListenerAttached = true;
    firebaseDb.ref("store_sync/sw_maintenance").on("value", function (snap) {
        const val = snap.val();
        if (val === null || val === undefined) return;
        try {
            if (typeof __nativeProtoSetItem === "function") __nativeProtoSetItem.call(window.localStorage, "sw_maintenance", JSON.stringify(val));
            else localStorage.setItem("sw_maintenance", JSON.stringify(val));
        } catch (e) {}
        applyMaintenanceOverlay();
        updateMaintenanceCardBadge();
        try { fillMaintenanceForm(); } catch (e) {}
    });
}

/* ---------------------------------------------------------------
   6) Admin cards + wiring
   --------------------------------------------------------------- */
function updateMaintenanceCardBadge() {
    const btn = document.getElementById("mt-cc-card");
    if (!btn) return;
    let dot = document.getElementById("mt-cc-dot");
    const on = getMaintenance().on;
    if (!dot) {
        dot = document.createElement("span");
        dot.id = "mt-cc-dot";
        dot.className = "mt-cc-dot";
        dot.innerText = "ON";
        btn.appendChild(dot);
    }
    dot.style.display = on ? "block" : "none";
}

function ensureAnalyticsAndMaintenanceCards() {
    const grid = document.querySelector(".admin-cc-grid");
    if (!grid) return;
    ensureAnStyles();

    const make = function (id, label, iconClass, tabId, title) {
        if (document.getElementById(id)) return;
        const card = document.createElement("button");
        card.type = "button";
        card.id = id;
        card.className = "admin-cc-card admin-v2-mod-card";
        card.style.position = "relative";
        card.setAttribute("onclick", `openAdminSection('${tabId}', '${title}')`);
        card.innerHTML = `<span class="admin-cc-icon"><i class="fa-solid ${iconClass}"></i></span><span class="admin-cc-label">${label}</span>`;
        const anchor = document.getElementById("ntf-cc-card");
        if (anchor && anchor.parentNode === grid && anchor.nextSibling) grid.insertBefore(card, anchor.nextSibling);
        else grid.appendChild(card);
    };
    make("an-cc-card", "Analytics", "fa-chart-line", "tab-analytics", "Analytics");
    make("mt-cc-card", "Maintenance", "fa-screwdriver-wrench", "tab-maintenance", "Maintenance");

    const modCount = document.querySelector(".admin-v2-modules-count");
    if (modCount) modCount.innerText = `${grid.querySelectorAll(".admin-v2-mod-card").length} Modules`;
    if (typeof adminSectionTitles === "object") {
        adminSectionTitles["tab-analytics"] = "Analytics";
        adminSectionTitles["tab-maintenance"] = "Maintenance";
    }
    updateMaintenanceCardBadge();
}

function ensureAnalyticsAndMaintenanceUI() {
    ensureAnalyticsAndMaintenanceCards();
    ensureAnalyticsPane();
    ensureMaintenancePane();
}

const __origRenderAdminDashboardData11 = renderAdminDashboardData;
renderAdminDashboardData = function () {
    __origRenderAdminDashboardData11();
    try { ensureAnalyticsAndMaintenanceUI(); } catch (e) {}
};

window.addEventListener("load", function () {
    setTimeout(function () {
        ensureAnalyticsAndMaintenanceUI();

        /* Analytics / Maintenance section khulle data load */
        if (typeof openAdminSection === "function" && !openAdminSection.__an11) {
            const orig = openAdminSection;
            openAdminSection = function (tabId, sectionTitle) {
                orig(tabId, sectionTitle);
                if (tabId === "tab-analytics") { ensureAnalyticsPane(); refreshAnalytics(); }
                if (tabId === "tab-maintenance") { ensureMaintenancePane(); fillMaintenanceForm(); }
            };
            openAdminSection.__an11 = true;
        }

        applyMaintenanceOverlay();
        attachMaintenanceListener();
    }, 150);
});

/* Cache theke page khular sathe sathe maintenance dekhano (flash komate) */
try { applyMaintenanceOverlay(); } catch (e) {}
/* =====================================================================
   admin-fixes-12.js  -  Bug fix + notun feature
   script.js er ekdom shesh e, admin-fixes-11.js code er NICHE paste korun.
   Ager kono code muchben na.

   Ja ja thik / notun hobe:
   1) Analytics: kon product koto jon dekhse, koto bar, koto khon chilo - ekhon thikmoto ashbe
      (ager bug: admin phone er visit gona hocchilo na, ar ghonta wise graph khali thakto)
   2) Customer details e click korle oi user kon kon product dekhse, koto khon chilo - sundor design e
   3) Order Approve / Delivered korle customer er bell e live notification
      (customer er nijer phone e order status bodlalei notification toiri hoy)
   4) Language: Bangla dile Bangla, English dile English - sob user er phone e live thakbe
      (ager bug: Firebase e save hocchilo na, tai abar fire jeto)
   5) Language tab e notun "Section-wise Language Control": kon section Bangla / English
      / Auto hobe apni nijer moto thik korte parben
   6) Maintenance mode live check + Firebase e save hoyeche kina bole dibe
   ===================================================================== */

/* ---------------------------------------------------------------
   0) Common (ager patch na thakleo jeno kaj kore)
   --------------------------------------------------------------- */
function getNotifBrandName() {
    const cfg = safeJsonParse("sw_config", {});
    return cfg.brandName || "Glazed by K-Beauty";
}

function getPrintBrand() {
    const cfg = safeJsonParse("sw_config", {});
    const logoEl = document.getElementById("brand-logo");
    let site = "";
    try { site = location.origin + location.pathname.replace(/index\.html$/, ""); } catch (e) {}
    return {
        name: cfg.brandName || "Glazed by K-Beauty",
        logo: cfg.logoUrl || (logoEl ? logoEl.src : ""),
        phone: String(cfg.phone || "").replace(/[^0-9]/g, ""),
        site: site
    };
}

function firebaseReady12() {
    return typeof firebaseInitialized !== "undefined" && firebaseInitialized && firebaseDb;
}

/* Purano inline code localStorage.setItem ke override kore rakhto, tai notun hook kaj korto na.
   Oita sore dilam. */
(function removeOldSetItemOverride() {
    try {
        if (Object.prototype.hasOwnProperty.call(window.localStorage, "setItem")) {
            delete window.localStorage.setItem;
        }
    } catch (e) {}
})();

/* ---------------------------------------------------------------
   1) Analytics fix
   --------------------------------------------------------------- */
/* Ekhon shudhu apni "Exclude this device" tick dile-i ei device er visit gona hobe na */
function anIsAdminDevice() {
    try { return localStorage.getItem("sw_an_exclude") === "1"; } catch (e) { return false; }
}
try { localStorage.removeItem("sw_admin_device"); } catch (e) {}

/* queue flush: days/<date> ar onno path (clients, phones) dutoi support kore */
function anFlush() {
    if (!window.__anQueue || !window.__anQueue.length) return;
    if (!(firebaseReady12() && window.firebase && window.firebase.database)) return;

    const inc = function (n) { return window.firebase.database.ServerValue.increment(n); };
    const buckets = {};
    window.__anQueue.splice(0).forEach(function (e) {
        const base = e.base || `days/${e.dateKey}`;
        const b = buckets[base] = buckets[base] || { counts: {}, sets: {} };
        Object.keys(e.counts || {}).forEach(function (p) { b.counts[p] = (b.counts[p] || 0) + e.counts[p]; });
        Object.keys(e.sets || {}).forEach(function (p) { b.sets[p] = e.sets[p]; });
    });

    Object.keys(buckets).forEach(function (base) {
        const upd = {};
        Object.keys(buckets[base].counts).forEach(function (p) { upd[p] = inc(buckets[base].counts[p]); });
        Object.keys(buckets[base].sets).forEach(function (p) { upd[p] = buckets[base].sets[p]; });
        if (!Object.keys(upd).length) return;
        try { firebaseDb.ref(`store_sync/analytics/${base}`).update(upd).catch(function () {}); } catch (e) {}
    });
}

/* ekoi browser ekoi ghontay ekbar "visitor" */
function anMarkHour(counts, now) {
    const dk = anDateKey(now);
    const hh = anHour(now);
    const hourId = `${dk}:${hh}`;
    let last = "";
    try { last = localStorage.getItem("sw_an_hour") || ""; } catch (e) {}
    if (last !== hourId) {
        counts[`hours/${hh}`] = (counts[`hours/${hh}`] || 0) + 1;
        try { localStorage.setItem("sw_an_hour", hourId); } catch (e) {}
    }
}

function anTrackPage(pageKey) {
    if (!pageKey || anIsAdminDevice()) return;
    const now = Date.now();
    if (window.__anLastPage === pageKey && now - (window.__anLastPageAt || 0) < 800) return;
    window.__anLastPage = pageKey;
    window.__anLastPageAt = now;
    const counts = { pv: 1 };
    counts[`pages/${pageKey}`] = 1;
    counts[`hpv/${anHour(now)}`] = 1;
    anMarkHour(counts, now);
    anQueue({ dateKey: anDateKey(now), counts: counts, sets: {} });
}

function anHeartbeat(isFinal) {
    if (anIsAdminDevice()) return;
    const now = Date.now();
    const dk = anDateKey(now);
    const counts = {};
    const sess = window.__anSession;

    if (!sess.started) {
        sess.started = true;
        sess.lastBeat = now;
        counts["sessions"] = 1;
    }
    let lastDay = "";
    try { lastDay = localStorage.getItem("sw_an_day") || ""; } catch (e) {}
    if (lastDay !== dk) {
        counts["visitors"] = 1;
        try { localStorage.setItem("sw_an_day", dk); } catch (e) {}
    }
    if (!document.hidden) anMarkHour(counts, now);

    const delta = Math.round(Math.min(60, Math.max(0, (now - sess.lastBeat) / 1000)));
    if (delta > 0 && (!document.hidden || isFinal)) counts["dur"] = delta;
    sess.lastBeat = now;
    if (Object.keys(counts).length) anQueue({ dateKey: dk, counts: counts, sets: {} });
    try { anLinkUser(); } catch (e) {}
}

/* Product dekha + koto khon dekhse */
function anCloseProductView() {
    const o = window.__anProdOpen;
    if (!o) return;
    window.__anProdOpen = null;
    const now = Date.now();
    const dur = Math.round(Math.min(600, Math.max(0, (now - o.at) / 1000)));
    if (dur < 1) return;
    const ck = getUniqueClientKey();
    const c1 = {}; c1[`products/${o.id}/dur`] = dur;
    anQueue({ dateKey: anDateKey(o.at), counts: c1, sets: {} });
    const c2 = {}; c2[`products/${o.id}/dur`] = dur;
    anQueue({ base: `clients/${ck}`, counts: c2, sets: {} });
}

function anTrackProduct(prod) {
    if (!prod || prod.id === undefined || anIsAdminDevice()) return;
    anCloseProductView();
    const now = Date.now();
    const dk = anDateKey(now);
    const ck = getUniqueClientKey();
    const name = String(prod.name || "").slice(0, 120);

    const counts = {};
    const sets = {};
    counts[`products/${prod.id}/views`] = 1;
    sets[`products/${prod.id}/name`] = name;

    let seen = {};
    try { seen = JSON.parse(localStorage.getItem("sw_an_prod_" + dk) || "{}"); } catch (e) {}
    if (!seen[prod.id]) {
        seen[prod.id] = 1;
        counts[`products/${prod.id}/viewers`] = 1;
        try { localStorage.setItem("sw_an_prod_" + dk, JSON.stringify(seen)); } catch (e) {}
    }
    anQueue({ dateKey: dk, counts: counts, sets: sets });

    const c2 = {}; const s2 = {};
    c2[`products/${prod.id}/views`] = 1;
    s2[`products/${prod.id}/name`] = name;
    s2[`products/${prod.id}/last`] = now;
    anQueue({ base: `clients/${ck}`, counts: c2, sets: s2 });

    window.__anProdOpen = { id: prod.id, name: name, at: now };
}

/* login kora user ke tar phone/browser er sathe jure rakha */
function anLinkUser() {
    if (!(typeof currentUser !== "undefined" && currentUser && currentUser.phone)) return;
    const phone = normalizeBdPhone(currentUser.phone);
    if (!phone) return;
    const ck = getUniqueClientKey();
    const marker = "sw_an_link_" + phone;
    let linked = "";
    try { linked = localStorage.getItem(marker) || ""; } catch (e) {}
    if (linked === ck) return;
    const sets = {}; sets[ck] = true;
    anQueue({ base: `phones/${phone}`, counts: {}, sets: sets });
    try { localStorage.setItem(marker, ck); } catch (e) {}
}

const __origSetViewVisibility12 = setViewVisibility;
setViewVisibility = function (activeViewId) {
    if (activeViewId !== "product-details-view") { try { anCloseProductView(); } catch (e) {} }
    __origSetViewVisibility12(activeViewId);
};
document.addEventListener("visibilitychange", function () { if (document.hidden) anCloseProductView(); });
window.addEventListener("pagehide", function () { anCloseProductView(); });

const __origCheckAuthUIState12 = checkAuthUIState;
checkAuthUIState = function () {
    __origCheckAuthUIState12();
    try { anLinkUser(); } catch (e) {}
};

/* Aggregation e product er "dur" (shomoy) ar jora holo */
function anAggregate(days) {
    const agg = { visitors: 0, pv: 0, sessions: 0, dur: 0, pages: {}, products: {}, series: [], hours: null };
    days.forEach(function (d) {
        const x = d.data || {};
        agg.visitors += anNum(x.visitors);
        agg.pv += anNum(x.pv);
        agg.sessions += anNum(x.sessions);
        agg.dur += anNum(x.dur);
        const pages = x.pages || {};
        Object.keys(pages).forEach(function (k) { agg.pages[k] = (agg.pages[k] || 0) + anNum(pages[k]); });
        const prods = x.products || {};
        Object.keys(prods).forEach(function (id) {
            const p = prods[id];
            if (!p || typeof p !== "object") return;
            const cur = agg.products[id] = agg.products[id] || { views: 0, viewers: 0, dur: 0, name: "" };
            cur.views += anNum(p.views);
            cur.viewers += anNum(p.viewers);
            cur.dur += anNum(p.dur);
            if (p.name) cur.name = p.name;
        });
        agg.series.push({ key: d.key, value: anNum(x.visitors) });
        if (days.length === 1) agg.hours = x.hours || {};
    });
    return agg;
}

function renderAnProductsList(agg) {
    const box = document.getElementById("an-products");
    if (!box) return;
    const ids = Object.keys(agg.products).sort(function (a, b) {
        return agg.products[b].viewers - agg.products[a].viewers || agg.products[b].views - agg.products[a].views;
    }).slice(0, 10);
    if (!ids.length) {
        box.innerHTML = `<div class="an-empty">এখনো কোনো প্রোডাক্ট ভিউ ডাটা নেই। কেউ প্রোডাক্ট খুললেই এখানে দেখা যাবে।</div>`;
        return;
    }
    const top = Math.max(agg.products[ids[0]].viewers, 1);
    box.innerHTML = ids.map(function (id) {
        const p = agg.products[id];
        const live = (Array.isArray(allProducts) ? allProducts : []).find(function (x) { return String(x.id) === String(id); });
        const img = live && live.img ? live.img : "";
        const name = (live && live.name) || p.name || `Product #${id}`;
        const avg = p.views ? formatDurationHuman(Math.round(p.dur / p.views)) : "0s";
        return `<div class="an-prod">
            ${img ? `<img src="${escapeHtmlAttr(img)}" alt="" onerror="this.style.visibility='hidden'">` : `<img alt="" style="visibility:hidden;">`}
            <div class="an-prod-main">
                <div class="an-bar-top"><b style="font-size:0.9rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtmlAttr(name)}</b><span style="white-space:nowrap;">${anFmt(p.viewers)} jon · ${anFmt(p.views)} bar</span></div>
                <div class="an-bar"><span style="width:${Math.max(4, Math.round((p.viewers * 100) / top))}%;"></span></div>
                <div style="font-size:0.72rem; color:#9ca3af; margin-top:4px;">Gor-e koto khon: <b style="color:#6b7280;">${escapeHtmlAttr(avg)}</b> (proti bar) · Mot: ${escapeHtmlAttr(formatDurationHuman(p.dur))}</div>
            </div>
        </div>`;
    }).join("");
}

const __origRenderAnalytics12 = renderAnalytics;
renderAnalytics = function (agg, days) {
    __origRenderAnalytics12(agg, days);
    try { renderAnProductsList(agg); } catch (e) {}
};

/* "Exclude this device" tick box */
function addAnalyticsExtras() {
    const note = document.getElementById("an-note");
    if (!note || document.getElementById("an-exclude-row")) return;
    const row = document.createElement("div");
    row.id = "an-exclude-row";
    row.style.cssText = "display:flex; align-items:center; justify-content:space-between; gap:10px; margin-top:12px; padding:10px 12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; font-size:0.8rem; color:#475569;";
    row.innerHTML = `<span>Ei device (amar phone) er visit gona hobe na</span><input type="checkbox" id="an-exclude" ${anIsAdminDevice() ? "checked" : ""}>`;
    note.parentNode.insertBefore(row, note);
    document.getElementById("an-exclude").addEventListener("change", function () {
        try { localStorage.setItem("sw_an_exclude", this.checked ? "1" : "0"); } catch (e) {}
    });
}
const __origEnsureAnalyticsPane12 = ensureAnalyticsPane;
ensureAnalyticsPane = function () {
    __origEnsureAnalyticsPane12();
    try { addAnalyticsExtras(); } catch (e) {}
};

/* ---------------------------------------------------------------
   2) Customer details e: kon product dekhse, koto khon
   --------------------------------------------------------------- */
function ensureUserActStyles() {
    if (document.getElementById("uact-styles")) return;
    const st = document.createElement("style");
    st.id = "uact-styles";
    st.textContent = `
        .uact-card { margin-top: 12px; padding: 12px; background: linear-gradient(180deg, #fff7fb, #fff); border: 1px solid #fbcfe8; border-radius: 14px; box-sizing: border-box; }
        .uact-title { font-size: 0.86rem; font-weight: 800; color: #9d174d; display: flex; align-items: center; gap: 7px; margin-bottom: 8px; }
        .uact-chips { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }
        .uact-chip { background: #fdf2f8; border: 1px solid #fbcfe8; color: #9d174d; font-size: 0.7rem; font-weight: 800; padding: 4px 10px; border-radius: 999px; }
        .uact-row { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-top: 1px dashed #fce7f3; }
        .uact-row img { width: 40px; height: 40px; border-radius: 9px; object-fit: cover; background: #fce7f3; flex-shrink: 0; }
        .uact-main { min-width: 0; flex: 1; }
        .uact-main b { display: block; font-size: 0.8rem; color: #0f172a; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .uact-main span { display: block; font-size: 0.7rem; color: #64748b; margin-top: 2px; }
        .uact-time { font-size: 0.78rem; font-weight: 800; color: #be185d; white-space: nowrap; }
        .uact-empty { font-size: 0.78rem; color: #94a3b8; text-align: center; padding: 10px 0; }
    `;
    document.head.appendChild(st);
}

function enhanceUserDetailsModal(userKey) {
    const modal = document.getElementById("admin-user-details-modal");
    if (!modal) return;
    const users = safeJsonParse("sw_users", []);
    const user = (Array.isArray(users) ? users : []).find(function (u, idx) {
        const cleanP = normalizeBdPhone(u.phone);
        return (cleanP || String(u.id || idx)) === String(userKey);
    });
    if (!user) return;
    const phone = normalizeBdPhone(user.phone);
    if (!phone) return;

    ensureUserActStyles();
    const closeBtns = modal.querySelectorAll('button[onclick="closeAdminUserDetailsModal()"]');
    const lastClose = closeBtns[closeBtns.length - 1];
    if (!lastClose || !lastClose.parentNode) return;
    if (modal.querySelector(".uact-card")) return;

    const card = document.createElement("div");
    card.className = "uact-card";
    card.innerHTML = `<div class="uact-title"><i class="fa-solid fa-bag-shopping"></i> Activity &amp; Products</div><div class="uact-empty">Loading…</div>`;
    lastClose.parentNode.insertBefore(card, lastClose);

    loadUserActivity(phone).then(function (info) {
        const prods = info.products;
        const chips = `
            <div class="uact-chips">
                <span class="uact-chip">Visits: ${info.sessions}</span>
                <span class="uact-chip">Time on site: ${escapeHtmlAttr(formatDurationHuman(info.siteSec))}</span>
                <span class="uact-chip">Products viewed: ${prods.length}</span>
            </div>`;
        const rows = prods.length ? prods.map(function (p) {
            const live = (Array.isArray(allProducts) ? allProducts : []).find(function (x) { return String(x.id) === String(p.id); });
            const img = live && live.img ? live.img : "";
            const name = (live && live.name) || p.name || `Product #${p.id}`;
            return `<div class="uact-row">
                ${img ? `<img src="${escapeHtmlAttr(img)}" alt="" onerror="this.style.visibility='hidden'">` : `<img alt="" style="visibility:hidden;">`}
                <div class="uact-main"><b>${escapeHtmlAttr(name)}</b><span>${p.views} bar dekhse${p.last ? " · last: " + escapeHtmlAttr(formatReadableOrderDate(p.last)) : ""}</span></div>
                <div class="uact-time">${escapeHtmlAttr(formatDurationHuman(p.dur))}</div>
            </div>`;
        }).join("") : `<div class="uact-empty">এখনো কোনো প্রোডাক্ট দেখেনি।<br><small>(এই আপডেটের পর থেকে ডাটা জমা হবে)</small></div>`;
        card.innerHTML = `<div class="uact-title"><i class="fa-solid fa-bag-shopping"></i> Activity &amp; Products</div>${chips}${rows}`;
    }).catch(function () {
        card.innerHTML = `<div class="uact-title"><i class="fa-solid fa-bag-shopping"></i> Activity &amp; Products</div><div class="uact-empty">ডাটা লোড করা যায়নি।</div>`;
    });
}

function loadUserActivity(phone) {
    const keys = new Set();
    let sessions = 0, siteSec = 0;

    const actMap = safeJsonParse("sw_user_activity", {});
    Object.values(actMap || {}).forEach(function (a) {
        if (a && typeof a === "object" && normalizeBdPhone(a.phone) === phone) {
            if (a.clientKey) keys.add(String(a.clientKey));
            sessions++;
            siteSec += anNum(a.durationSec);
        }
    });
    const orders = safeJsonParse("sw_orders", []);
    (Array.isArray(orders) ? orders : []).forEach(function (o) {
        if (o && (normalizeBdPhone(o.userPhone) === phone || normalizeBdPhone(o.phone) === phone) && o.clientKey) keys.add(String(o.clientKey));
    });

    const finish = function () {
        const merged = {};
        return Promise.all(Array.from(keys).map(function (ck) {
            return firebaseDb.ref(`store_sync/analytics/clients/${ck}/products`).once("value").then(function (s) { return s.val(); }).catch(function () { return null; });
        })).then(function (list) {
            list.forEach(function (obj) {
                if (!obj) return;
                Object.keys(obj).forEach(function (id) {
                    const p = obj[id];
                    if (!p || typeof p !== "object") return;
                    const cur = merged[id] = merged[id] || { id: id, views: 0, dur: 0, last: 0, name: "" };
                    cur.views += anNum(p.views);
                    cur.dur += anNum(p.dur);
                    cur.last = Math.max(cur.last, anNum(p.last));
                    if (p.name) cur.name = p.name;
                });
            });
            const products = Object.keys(merged).map(function (k) { return merged[k]; }).sort(function (a, b) { return b.dur - a.dur || b.views - a.views; });
            return { products: products, sessions: sessions, siteSec: siteSec };
        });
    };

    if (!firebaseReady12()) return Promise.resolve({ products: [], sessions: sessions, siteSec: siteSec });
    return firebaseDb.ref(`store_sync/analytics/phones/${phone}`).once("value").then(function (s) {
        const v = s.val();
        if (v && typeof v === "object") Object.keys(v).forEach(function (k) { keys.add(k); });
    }).catch(function () {}).then(finish);
}

const __origOpenAdminUserDetailsModal12 = openAdminUserDetailsModal;
openAdminUserDetailsModal = function (userKey) {
    __origOpenAdminUserDetailsModal12(userKey);
    try { enhanceUserDetailsModal(userKey); } catch (e) {}
};

/* ---------------------------------------------------------------
   3) Order Approve / Delivered -> customer er bell e live notification
      (customer er nijer phone e order status bodlalei toiri hoy)
   --------------------------------------------------------------- */
function localizeNotif(n) {
    if (!n || !n.i18n) return n;
    const lang = (typeof getLangCode === "function" && getLangCode() === "en") ? "en" : "bn";
    const pack = n.i18n[lang];
    if (!pack) return n;
    return Object.assign({}, n, { title: pack.title || n.title, message: pack.message || n.message });
}

function getLocalNotifs() {
    const arr = safeJsonParse("sw_local_notifs", []);
    return Array.isArray(arr) ? arr : [];
}

function checkOrderStatusChanges() {
    if (window.__adminSessionActive) return;
    let orders = [];
    try { orders = getOrdersForCurrentViewer(); } catch (e) { return; }
    if (!Array.isArray(orders)) return;

    const savedSeen = safeJsonParse("sw_order_status_seen", null);
    const map = savedSeen && typeof savedSeen === "object" ? savedSeen : {};
    const first = savedSeen === null;
    const local = getLocalNotifs();
    let changed = false;
    const now = Date.now();
    const brand = getNotifBrandName();

    orders.forEach(function (o) {
        const st = normalizeOrderStatus(o.status);
        const prev = map[o.id];
        if (prev === undefined) {
            map[o.id] = st;
            changed = true;
            return;
        }
        if (prev === st) return;
        map[o.id] = st;
        changed = true;
        if (first || (st !== "Approved" && st !== "Delivered")) return;

        const approved = st === "Approved";
        const id = `local_${o.id}_${st}`;
        if (local.some(function (n) { return n.id === id; })) return;
        local.unshift({
            id: id,
            local: true,
            orderId: o.id,
            type: approved ? "order_approved" : "order_delivered",
            audience: "all",
            title: approved ? "অর্ডার কনফার্ম হয়েছে ✅" : "অর্ডার ডেলিভারি হয়েছে 🎉",
            message: approved
                ? `আপনার অর্ডার #${o.id} অ্যাপ্রুভ করা হয়েছে। শীঘ্রই আপনার ঠিকানায় পাঠানো হবে।`
                : `আপনার অর্ডার #${o.id} ডেলিভারি হয়েছে। ${brand} থেকে কেনাকাটার জন্য ধন্যবাদ!`,
            i18n: {
                bn: {
                    title: approved ? "অর্ডার কনফার্ম হয়েছে ✅" : "অর্ডার ডেলিভারি হয়েছে 🎉",
                    message: approved
                        ? `আপনার অর্ডার #${o.id} অ্যাপ্রুভ করা হয়েছে। শীঘ্রই আপনার ঠিকানায় পাঠানো হবে।`
                        : `আপনার অর্ডার #${o.id} ডেলিভারি হয়েছে। ${brand} থেকে কেনাকাটার জন্য ধন্যবাদ!`
                },
                en: {
                    title: approved ? "Order confirmed ✅" : "Order delivered 🎉",
                    message: approved
                        ? `Your order #${o.id} has been approved. It will be shipped to you soon.`
                        : `Your order #${o.id} has been delivered. Thank you for shopping with ${brand}!`
                }
            },
            expiry: "",
            status: "published",
            createdAt: now,
            updatedAt: now
        });
        window.__newLocalNotif = true;
    });

    if (changed) {
        try { localStorage.setItem("sw_order_status_seen", JSON.stringify(map)); } catch (e) {}
    }
    if (window.__newLocalNotif) {
        window.__newLocalNotif = false;
        try { localStorage.setItem("sw_local_notifs", JSON.stringify(local.slice(0, 50))); } catch (e) {}
        try { onNotificationsChanged(true); } catch (e) {}
    }
}

/* Bell e: admin er toiri notification + customer er nijer device er order notification */
const __origGetVisibleNotifs12 = getVisibleNotifs;
getVisibleNotifs = function () {
    const base = __origGetVisibleNotifs12().filter(function (n) { return !n.auto; });
    const mine = getLocalNotifs().map(localizeNotif);
    return base.concat(mine).sort(function (a, b) {
        return Number(b.updatedAt || b.createdAt || 0) - Number(a.updatedAt || a.createdAt || 0);
    });
};

/* Admin side theke ar alada notification pathano hobe na (duplicate hoto); purano ta muche dibe */
createOrderStatusNotification = function (orderId) {
    const autoId = `auto_${orderId}`;
    const items = getNotifStore();
    if (items.some(function (n) { return n.id === autoId; })) {
        saveNotifItems(items.filter(function (n) { return n.id !== autoId; }));
    }
};

window.addEventListener("firebase:synced", function (e) {
    if (e && e.detail && e.detail.key === "sw_orders") checkOrderStatusChanges();
});
setInterval(checkOrderStatusChanges, 15000);
window.addEventListener("load", function () { setTimeout(checkOrderStatusChanges, 1800); });
const __origCheckAuthUIState12b = checkAuthUIState;
checkAuthUIState = function () {
    __origCheckAuthUIState12b();
    try { setTimeout(checkOrderStatusChanges, 300); } catch (e) {}
};

/* ---------------------------------------------------------------
   4) Language: live save (Firebase) + section-wise control
   --------------------------------------------------------------- */
function pushToFirebaseWithResult(path, value, label) {
    if (!firebaseReady12()) {
        showSuccessModal("সতর্কতা!", `${label} শুধু এই ডিভাইসে সেভ হয়েছে (Firebase কানেক্ট হয়নি)। ইন্টারনেট চেক করে আবার চেষ্টা করুন।`, null, true);
        return Promise.resolve(false);
    }
    return firebaseDb.ref(path).set(sanitizeForFirebase(value)).then(function () { return true; }).catch(function (err) {
        showSuccessModal("ত্রুটি!", `${label} Firebase এ সেভ হয়নি: ${(err && err.message) || "permission error"}`, null, true);
        return false;
    });
}

/* Site language (Whole site) */
function hookLanguagePush() {
    if (typeof setSiteLanguage === "function" && !setSiteLanguage.__push12) {
        const orig = setSiteLanguage;
        setSiteLanguage = function (langCode) {
            orig(langCode);
            if (window.__adminSessionActive) {
                const lang = langCode === "en" ? "en" : "bn";
                pushToFirebaseWithResult("store_sync/sw_site_lang", lang, "ভাষা");
            }
        };
        setSiteLanguage.__push12 = true;
    }
    if (typeof applySectionFontStyle === "function" && !applySectionFontStyle.__push12) {
        const origF = applySectionFontStyle;
        applySectionFontStyle = function (sectionKey, styleValue) {
            origF(sectionKey, styleValue);
            if (window.__adminSessionActive && firebaseReady12()) {
                try {
                    const saved = JSON.parse(localStorage.getItem("sw_section_font_styles") || "{}");
                    firebaseDb.ref("store_sync/sw_section_font_styles").set(sanitizeForFirebase(saved)).catch(function () {});
                } catch (e) {}
            }
        };
        applySectionFontStyle.__push12 = true;
    }
}

/* Section-wise language */
const LANG_SECTIONS = [
    ["categories", "Categories (ক্যাটাগরি নাম)"],
    ["auth", "Login / Signup"],
    ["account", "My Account (Profile, Address, Wishlist)"],
    ["orders", "Orders History & Payment"],
    ["support", "Support (Help & Contact)"],
    ["header", "Top bar, Search & Menu"],
    ["nav", "Bottom Menu (Home, Brand, Cart)"],
    ["checkout", "Cart & Checkout"],
    ["footer", "Footer"]
];

function getLangSections() {
    const s = safeJsonParse("sw_lang_sections", {});
    return s && typeof s === "object" ? s : {};
}

function getSectionLang(section) {
    const v = getLangSections()[section];
    return v === "bn" || v === "en" ? v : getLangCode();
}

function sectionOfElement(el) {
    if (!el || !el.closest) return "general";
    if (el.closest("#social-support-section, #ac-pane-support")) return "support";
    if (el.closest("#ac-pane-orders, #ac-pane-payments, #user-order-details-modal")) return "orders";
    if (el.closest("#auth-container")) return "auth";
    if (el.closest("#account-view")) return "account";
    if (el.closest("#categories-view")) return "categories";
    if (el.closest("#checkout-view, #cart-sidebar")) return "checkout";
    if (el.closest(".bottom-nav")) return "nav";
    if (el.closest("footer")) return "footer";
    if (el.closest(".top-bar, .header, #mobile-menu-drawer")) return "header";
    return "general";
}

/* Category nam: ekhon "categories" section er language onujayi */
function getDisplayCategoryName(rawCatName) {
    const clean = String(rawCatName || "").trim();
    if (!clean) return "";
    const lang = getSectionLang("categories");

    const custom = getCatTranslationsMap()[clean];
    if (custom && custom[lang]) return custom[lang];

    const fromDict = dictCategoryLookup(clean, lang);
    if (fromDict) return fromDict;

    const hasBangla = /[\u0980-\u09FF]/.test(clean);
    if (lang === "en" && !hasBangla) return clean.charAt(0).toUpperCase() + clean.slice(1);
    return clean;
}

/* Text translator: proti section nijer language e */
function translateScopeNow(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (node) {
        const parent = node.parentElement;
        if (!parent) return;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "OPTION") return;
        const raw = node.nodeValue;
        const trimmed = raw.replace(/\s+/g, " ").trim();
        if (!trimmed) return;
        const out = translateLangString(trimmed, getSectionLang(sectionOfElement(parent)));
        if (out !== trimmed) {
            const lead = (raw.match(/^\s*/) || [""])[0];
            const tail = (raw.match(/\s*$/) || [""])[0];
            node.nodeValue = lead + out + tail;
        }
    });

    root.querySelectorAll("[placeholder], [title]").forEach(function (el) {
        const lang = getSectionLang(sectionOfElement(el));
        ["placeholder", "title"].forEach(function (attr) {
            const val = el.getAttribute(attr);
            if (!val) return;
            const out = translateLangString(val.trim(), lang);
            if (out !== val.trim()) el.setAttribute(attr, out);
        });
    });
}

/* data-i18n wala jinis gulo (top bar, nav, cart, checkout, footer, login...) section onujayi */
function applySectionOverrides() {
    if (typeof SITE_TRANSLATIONS !== "object") return;
    const g = getLangCode();
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
        const lang = getSectionLang(sectionOfElement(el));
        if (lang === g) return;
        const dict = SITE_TRANSLATIONS[lang];
        const key = el.getAttribute("data-i18n");
        if (dict && dict[key] !== undefined && el.innerText !== dict[key]) el.innerText = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
        const lang = getSectionLang(sectionOfElement(el));
        if (lang === g) return;
        const dict = SITE_TRANSLATIONS[lang];
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict && dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });
}

function applyAllLanguageNow() {
    try { if (typeof applySiteLanguageUI === "function") applySiteLanguageUI(getLangCode()); } catch (e) {}
    try { applySectionOverrides(); } catch (e) {}
    try { refreshLanguageDependentUI(); } catch (e) {}
}

function renderLangSectionControl(force) {
    const tab = document.getElementById("tab-language");
    if (!tab) return;
    const saved = getLangSections();
    const sig = JSON.stringify(saved);
    const existing = document.getElementById("lsc-card");
    if (!force && existing && window.__lscSig === sig) return;
    if (existing && !force && isAdminTypingNow && isAdminTypingNow()) return;

    window.__lscDraft = Object.assign({}, saved);
    const rows = LANG_SECTIONS.map(function (s) {
        const cur = saved[s[0]] === "bn" || saved[s[0]] === "en" ? saved[s[0]] : "auto";
        const seg = ["auto", "bn", "en"].map(function (v) {
            const label = v === "auto" ? "Auto" : (v === "bn" ? "বাংলা" : "English");
            return `<button type="button" data-v="${v}" class="${cur === v ? "on" : ""}">${label}</button>`;
        }).join("");
        return `<div class="lsc-row"><span>${escapeHtmlAttr(s[1])}</span><div class="lsc-seg" data-sec="${s[0]}">${seg}</div></div>`;
    }).join("");

    const html = `
        <div class="prod-step-title"><i class="fa-solid fa-sliders"></i> Section-wise Language Control</div>
        <div style="font-size:0.78rem; color:#64748b; line-height:1.55; margin-bottom:6px;">
            Je section er jonno <b>বাংলা</b> ba <b>English</b> bachbhen, shudhu sei section oi language e dekhabe.
            <b>Auto</b> mane upore "Site Language Change" er language follow korbe. Save korle sob user er phone e live update hobe.
        </div>
        ${rows}
        <button type="button" class="acc-submit-btn" id="lsc-save" style="margin-top:12px;"><i class="fa-solid fa-floppy-disk"></i> Save Language Settings</button>
    `;

    if (!document.getElementById("lsc-styles")) {
        const st = document.createElement("style");
        st.id = "lsc-styles";
        st.textContent = `
            .lsc-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 0; border-top: 1px dashed #e2e8f0; flex-wrap: wrap; }
            .lsc-row > span { font-size: 0.82rem; font-weight: 700; color: #0f172a; min-width: 0; flex: 1 1 150px; }
            .lsc-seg { display: inline-flex; background: #f1f5f9; border-radius: 999px; padding: 3px; gap: 2px; }
            .lsc-seg button { border: none; background: transparent; padding: 6px 11px; border-radius: 999px; font-size: 0.74rem; font-weight: 800; color: #64748b; cursor: pointer; font-family: inherit; }
            .lsc-seg button.on { background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; box-shadow: 0 3px 8px rgba(216, 27, 122, 0.3); }
        `;
        document.head.appendChild(st);
    }

    let card = existing;
    if (!card) {
        card = document.createElement("div");
        card.id = "lsc-card";
        card.className = "prod-form-card";
        card.style.marginTop = "12px";
        tab.appendChild(card);
        /* script.js er language tab click handler ei card er click dhorbe na */
        card.addEventListener("click", function (e) { e.stopPropagation(); });
    }
    card.innerHTML = html;
    window.__lscSig = sig;

    card.querySelectorAll(".lsc-seg").forEach(function (seg) {
        seg.querySelectorAll("button").forEach(function (b) {
            b.addEventListener("click", function () {
                seg.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); });
                b.classList.add("on");
                window.__lscDraft[seg.getAttribute("data-sec")] = b.getAttribute("data-v");
            });
        });
    });
    document.getElementById("lsc-save").addEventListener("click", saveLangSections);
}

function saveLangSections() {
    const payload = {};
    LANG_SECTIONS.forEach(function (s) {
        const v = (window.__lscDraft || {})[s[0]];
        payload[s[0]] = v === "bn" || v === "en" ? v : "auto";
    });
    try { localStorage.setItem("sw_lang_sections", JSON.stringify(payload)); } catch (e) {}
    window.__lscSig = "";
    applyAllLanguageNow();
    pushToFirebaseWithResult("store_sync/sw_lang_sections", payload, "ভাষার সেটিংস").then(function (ok) {
        if (ok) showSuccessModal("সফলভাবে সেভ হয়েছে!", "Section অনুযায়ী ভাষা সেভ হয়েছে। সব user এর phone এ লাইভ আপডেট হবে।");
    });
    renderLangSectionControl(true);
}

function attachLangSectionsListener() {
    if (!firebaseReady12()) { setTimeout(attachLangSectionsListener, 700); return; }
    if (window.__lscListener) return;
    window.__lscListener = true;
    firebaseDb.ref("store_sync/sw_lang_sections").on("value", function (snap) {
        const val = snap.val();
        if (val === null || val === undefined || typeof val !== "object") return;
        try {
            if (typeof __nativeProtoSetItem === "function") __nativeProtoSetItem.call(window.localStorage, "sw_lang_sections", JSON.stringify(val));
            else localStorage.setItem("sw_lang_sections", JSON.stringify(val));
        } catch (e) {}
        window.__lscSig = "";
        applyAllLanguageNow();
        try { renderLangSectionControl(false); } catch (e) {}
    });
}

const __origRenderAdminDashboardData12 = renderAdminDashboardData;
renderAdminDashboardData = function () {
    __origRenderAdminDashboardData12();
    try { renderLangSectionControl(false); } catch (e) {}
};

/* ---------------------------------------------------------------
   5) Maintenance: Firebase save result bole dibe + brand fallback
   --------------------------------------------------------------- */
function buildMaintenanceHtml(m) {
    const brand = getPrintBrand();
    const wa = brand.phone ? `<a class="mtv-contact" href="https://wa.me/${escapeHtmlAttr(brand.phone)}" target="_blank" rel="noopener">💬 WhatsApp Support</a>` : "";
    return `
    <div class="mtv-card">
        <div class="mtv-head"><div class="mtv-logo">${brand.logo ? `<img src="${escapeHtmlAttr(brand.logo)}" alt="" onerror="this.style.display='none'">` : `<b>${escapeHtmlAttr(brand.name)}</b>`}</div></div>
        <div class="mtv-body">
            <div class="mtv-ill">${MT_ILLUSTRATION}</div>
            <span class="mtv-pill">UNDER MAINTENANCE</span>
            <div class="mtv-title">We'll Be Back Soon!</div>
            <p class="mtv-msg">${escapeHtmlAttr(m.message)}</p>
            <div class="mtv-eta">
                <div class="mtv-eta-t"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> Estimated Return</div>
                <div class="mtv-eta-v">${escapeHtmlAttr(m.returnText || "Coming Soon")}</div>
            </div>
            <div class="mtv-thanks">Thank you for your patience ❤️</div>
            ${wa}
        </div>
        <div class="mtv-foot" id="mtv-foot">© ${escapeHtmlAttr(brand.name)}</div>
        <div class="mtv-admin" id="mtv-admin">
            <input type="password" id="mtv-pass" placeholder="Admin password">
            <button type="button" id="mtv-go">Enter</button>
            <small id="mtv-err"></small>
        </div>
    </div>`;
}

function saveMaintenanceSettings() {
    const next = {
        on: document.getElementById("mt-toggle").checked,
        message: document.getElementById("mt-msg").value.trim() || MT_DEFAULT_MSG,
        returnText: document.getElementById("mt-return").value.trim()
    };
    const wasOn = getMaintenance().on;
    const doSave = function () {
        const payload = { on: next.on, message: next.message, returnText: next.returnText, updatedAt: Date.now() };
        try { localStorage.setItem("sw_maintenance", JSON.stringify(payload)); } catch (e) {}
        applyMaintenanceOverlay();
        updateMaintenanceCardBadge();
        pushToFirebaseWithResult("store_sync/sw_maintenance", payload, "Maintenance সেটিংস").then(function (ok) {
            if (ok) {
                showSuccessModal(next.on ? "Maintenance চালু!" : "সাইট লাইভ!", next.on ? "ওয়েবসাইট এখন সবার জন্য বন্ধ (সব ফোনে লাইভ)। শুধু আপনি Admin হিসেবে ঢুকতে পারবেন।" : "ওয়েবসাইট আবার সবার জন্য চালু হয়েছে।");
            }
        });
    };
    if (next.on && !wasOn && typeof ntfConfirm === "function") {
        ntfConfirm("Maintenance চালু করবেন?", "চালু করলে ওয়েবসাইট সব ভিজিটরের জন্য সাথে সাথে বন্ধ হয়ে যাবে।", "Turn ON", doSave, "pink");
    } else {
        doSave();
    }
}

/* ---------------------------------------------------------------
   6) Init (page load er por)
   --------------------------------------------------------------- */
window.addEventListener("load", function () {
    setTimeout(function () {
        hookLanguagePush();

        /* applySiteLanguageUI er upor section override */
        if (typeof applySiteLanguageUI === "function" && !applySiteLanguageUI.__sec12) {
            const orig = applySiteLanguageUI;
            applySiteLanguageUI = function (code) {
                orig(code);
                try { applySectionOverrides(); } catch (e) {}
            };
            applySiteLanguageUI.__sec12 = true;
        }
        applyAllLanguageNow();
        renderLangSectionControl(false);
        attachLangSectionsListener();
    }, 400);
});
/* =====================================================================
   admin-fixes-13.js  -  Discount Offer Timer (ঘণ্টা / দিন)
   script.js er ekdom shesh e, admin-fixes-12.js code er NICHE paste korun.
   Ager kono code muchben na. index.html e kono change lagbe na.

   Ja ja hobe:
   1) Admin > Discounts e proti product er niche "অফার কতক্ষণ থাকবে" box
      (ঘণ্টা / দিন, quick button: 6h, 12h, 24h, 2d, 3d, 7d)
   2) Upore ekta "সব ডিসকাউন্ট প্রোডাক্টে একসাথে টাইমার" card
   3) Customer er product card e sundor countdown pill, product details e
      boro "Limited Time Offer" countdown box
   4) Time shesh hole offer nijei bondho, dam ager dame fire ashe (cart o thik hoy)
   5) Sob Firebase e live save, shobar phone e ek shomoy dekhabe
      (Firebase server time use kora hoyeche, tai user er phone er clock vul hole-o somossha nai)
   ===================================================================== */

/* ---------------------------------------------------------------
   0) Server time (user er phone er clock er upor nirbhor korbe na)
   --------------------------------------------------------------- */
window.__srvOffset = 0;
window.__srvOffsetReady = false;
window.__otmRaw = false;

function nowSrv13() {
    return Date.now() + (window.__srvOffset || 0);
}

function attachServerTimeOffset13() {
    if (typeof firebaseReady12 !== "function" || !firebaseReady12()) {
        setTimeout(attachServerTimeOffset13, 800);
        return;
    }
    if (window.__otmOffAttached) return;
    window.__otmOffAttached = true;
    firebaseDb.ref(".info/serverTimeOffset").on("value", function (snap) {
        const v = Number(snap.val());
        if (Number.isFinite(v)) {
            window.__srvOffset = v;
            window.__srvOffsetReady = true;
        }
    });
}

/* ---------------------------------------------------------------
   1) Discount getter gulo ekhon expiry bojhe
   --------------------------------------------------------------- */
const __origGetDiscountPercent13 = getDiscountPercent;
const __origGetFlatDiscountTk13 = getFlatDiscountTk;

function isOfferExpired13(p) {
    const end = Number(p && p.offerEndsAt) || 0;
    return end > 0 && end <= nowSrv13();
}

getDiscountPercent = function (prod) {
    if (!window.__otmRaw && isOfferExpired13(prod)) return 0;
    return __origGetDiscountPercent13(prod);
};

getFlatDiscountTk = function (prod) {
    if (!window.__otmRaw && isOfferExpired13(prod)) return 0;
    return __origGetFlatDiscountTk13(prod);
};

/* Firebase theke product ashle asol (raw) discount ta e thakbe, expiry diye muche jabe na */
const __origNormalizeProductsList13 = normalizeProductsList;
normalizeProductsList = function (rawProds) {
    window.__otmRaw = true;
    try {
        return __origNormalizeProductsList13(rawProds);
    } finally {
        window.__otmRaw = false;
    }
};

function rawHasDiscount13(p) {
    return __origGetDiscountPercent13(p) > 0 || __origGetFlatDiscountTk13(p) > 0;
}

function hasActiveOffer13(p) {
    if (!p) return false;
    const end = Number(p.offerEndsAt) || 0;
    if (end <= nowSrv13()) return false;
    return getDiscountPercent(p) > 0 || getFlatDiscountTk(p) > 0;
}

/* ---------------------------------------------------------------
   2) Time helpers
   --------------------------------------------------------------- */
function pad2_13(n) { return String(n).padStart(2, "0"); }

function otmParts13(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    return {
        d: Math.floor(s / 86400),
        h: Math.floor((s % 86400) / 3600),
        m: Math.floor((s % 3600) / 60),
        s: s % 60
    };
}

function otmShort13(ms) {
    const p = otmParts13(ms);
    const en = (typeof getLangCode === "function" && getLangCode() === "en");
    const dayTxt = p.d > 0 ? `${p.d}${en ? "d" : " দিন"} ` : "";
    return `${dayTxt}${pad2_13(p.h)}:${pad2_13(p.m)}:${pad2_13(p.s)}`;
}

function otmDateText13(ts) {
    return typeof notifAdminDate === "function" ? notifAdminDate(ts) : new Date(ts).toLocaleString();
}

function otmT13(bn, en) {
    return (typeof getLangCode === "function" && getLangCode() === "en") ? en : bn;
}

/* ---------------------------------------------------------------
   3) Styles
   --------------------------------------------------------------- */
function ensureOtmStyles13() {
    if (document.getElementById("otm-styles")) return;
    const st = document.createElement("style");
    st.id = "otm-styles";
    st.textContent = `
        .prod-img-wrap { position: relative; }

        /* ---- Product card pill ---- */
        .otm-pill { position: absolute; left: 8px; bottom: 8px; max-width: calc(100% - 64px); display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 999px; color: #fff; font-size: 0.68rem; font-weight: 800; letter-spacing: 0.2px; line-height: 1;
            background: linear-gradient(90deg, #be123c, #ec4899); box-shadow: 0 4px 12px rgba(190, 18, 60, 0.4); z-index: 3; pointer-events: none; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .otm-pill i { font-size: 0.7rem; animation: otmPulse 1.2s ease-in-out infinite; }
        @keyframes otmPulse { 0%,100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.25); opacity: 0.7; } }

        /* ---- Product details box ---- */
        .otm-det { margin: 4px 0 14px; padding: 12px; border-radius: 18px; background: linear-gradient(180deg, #fff1f7, #ffe3f0); border: 1px solid #f9a8d4; box-sizing: border-box; }
        .otm-det-head { display: flex; align-items: center; gap: 10px; }
        .otm-flame { width: 38px; height: 38px; flex-shrink: 0; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f97316, #e11d48); color: #fff; font-size: 1rem; box-shadow: 0 4px 10px rgba(225, 29, 72, 0.35); }
        .otm-det-head > div { flex: 1; min-width: 0; }
        .otm-det-head b { display: block; font-size: 0.95rem; color: #9d174d; }
        .otm-det-head small { display: block; font-size: 0.74rem; color: #6b7280; margin-top: 1px; }
        .otm-live { display: inline-flex; align-items: center; gap: 5px; background: #fee2e2; color: #b91c1c; font-size: 0.64rem; font-weight: 800; padding: 3px 9px; border-radius: 999px; letter-spacing: 0.5px; }
        .otm-live i { width: 6px; height: 6px; border-radius: 50%; background: #dc2626; animation: otmPulse 1.2s infinite; }
        .otm-boxes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }
        .otm-boxes > div { background: linear-gradient(180deg, #4a1233, #2d0a20); border-radius: 14px; padding: 9px 4px 7px; text-align: center; box-shadow: 0 5px 12px rgba(74, 18, 51, 0.25); }
        .otm-boxes b { display: block; font-size: 1.45rem; font-weight: 800; color: #ffd1e8; line-height: 1.1; font-variant-numeric: tabular-nums; }
        .otm-boxes span { display: block; font-size: 0.62rem; color: #f9a8d4; margin-top: 3px; letter-spacing: 0.5px; text-transform: uppercase; }
        .otm-det-foot { margin-top: 10px; text-align: center; font-size: 0.74rem; color: #9d174d; font-weight: 700; }
        .otm-det-foot i { margin-right: 4px; }

        /* ---- Admin ---- */
        .otm-admin { margin-top: 10px; padding: 10px; border-radius: 12px; background: #fffbeb; border: 1px solid #fde68a; box-sizing: border-box; }
        .otm-a-head { font-size: 0.8rem; font-weight: 800; color: #92400e; display: flex; align-items: center; gap: 6px; }
        .otm-a-status { margin: 6px 0 8px; font-size: 0.74rem; font-weight: 700; padding: 5px 9px; border-radius: 8px; background: #f1f5f9; color: #64748b; }
        .otm-a-status.on { background: #dcfce7; color: #15803d; }
        .otm-a-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
        .otm-a-row input, .otm-a-row select { border: 1px solid #fcd34d; border-radius: 9px; padding: 7px 9px; font-size: 0.82rem; font-family: inherit; background: #fff; color: #0f172a; min-width: 0; }
        .otm-a-row input { width: 78px; }
        .otm-btn-set { border: none; cursor: pointer; background: linear-gradient(90deg, #d97706, #f59e0b); color: #fff; font-weight: 800; font-size: 0.78rem; padding: 8px 13px; border-radius: 999px; }
        .otm-btn-rm { border: 1px solid #fecaca; cursor: pointer; background: #fff1f2; color: #be123c; font-weight: 800; font-size: 0.76rem; padding: 7px 12px; border-radius: 999px; }
        .otm-chips { display: flex; gap: 5px; flex-wrap: wrap; margin-top: 8px; }
        .otm-chips button { border: 1px solid #fcd34d; background: #fff; color: #92400e; border-radius: 999px; padding: 4px 10px; font-size: 0.72rem; font-weight: 800; cursor: pointer; }
    `;
    document.head.appendChild(st);
}

/* ---------------------------------------------------------------
   4) Product card pill (home grid)
   --------------------------------------------------------------- */
function decorateCardTimers13() {
    ensureOtmStyles13();
    document.querySelectorAll("#product-grid .product-card").forEach(function (card) {
        card.querySelectorAll(".otm-pill").forEach(function (x) { x.remove(); });
        const m = String(card.getAttribute("onclick") || "").match(/openProductDetails\((\d+)\)/);
        if (!m) return;
        const prod = (Array.isArray(allProducts) ? allProducts : []).find(function (p) { return String(p.id) === m[1]; });
        if (!hasActiveOffer13(prod)) return;

        const end = Number(prod.offerEndsAt);
        const wrap = card.querySelector(".prod-img-wrap") || card;
        const el = document.createElement("div");
        el.className = "otm-pill";
        el.setAttribute("data-otm-end", String(end));
        el.setAttribute("data-otm-mode", "short");
        el.innerHTML = `<i class="fa-solid fa-bolt"></i><span class="otm-pill-t">${otmShort13(end - nowSrv13())}</span>`;
        wrap.appendChild(el);
    });
}

const __origRenderProducts13 = renderProducts;
renderProducts = function (list) {
    __origRenderProducts13(list);
    try { decorateCardTimers13(); } catch (e) {}
};

/* ---------------------------------------------------------------
   5) Product details countdown box
   --------------------------------------------------------------- */
function decorateDetailTimer13(id) {
    ensureOtmStyles13();
    const old = document.getElementById("otm-det-box");
    if (old) old.remove();

    const prod = (Array.isArray(allProducts) ? allProducts : []).find(function (p) { return String(p.id) === String(id); });
    if (!hasActiveOffer13(prod)) return;
    const priceEl = document.getElementById("det-price");
    if (!priceEl) return;

    const end = Number(prod.offerEndsAt);
    const p = otmParts13(end - nowSrv13());
    const box = document.createElement("div");
    box.id = "otm-det-box";
    box.className = "otm-det";
    box.setAttribute("data-otm-end", String(end));
    box.setAttribute("data-otm-mode", "box");
    box.innerHTML = `
        <div class="otm-det-head">
            <span class="otm-flame"><i class="fa-solid fa-fire"></i></span>
            <div><b>Limited Time Offer</b><small>${otmT13("অফার শেষ হতে বাকি", "Offer ends in")}</small></div>
            <span class="otm-live"><i></i>LIVE</span>
        </div>
        <div class="otm-boxes">
            <div><b data-p="d">${pad2_13(p.d)}</b><span>${otmT13("দিন", "Days")}</span></div>
            <div><b data-p="h">${pad2_13(p.h)}</b><span>${otmT13("ঘণ্টা", "Hours")}</span></div>
            <div><b data-p="m">${pad2_13(p.m)}</b><span>${otmT13("মিনিট", "Min")}</span></div>
            <div><b data-p="s">${pad2_13(p.s)}</b><span>${otmT13("সেকেন্ড", "Sec")}</span></div>
        </div>
        <div class="otm-det-foot"><i class="fa-regular fa-clock"></i>${otmT13("অফার শেষ", "Ends")}: ${escapeHtmlAttr(otmDateText13(end))}</div>
    `;
    priceEl.insertAdjacentElement("afterend", box);
}

const __origOpenProductDetails13 = openProductDetails;
openProductDetails = function (id) {
    __origOpenProductDetails13(id);
    try { decorateDetailTimer13(id); } catch (e) {}
};

/* ---------------------------------------------------------------
   6) Cart price sync (offer shesh hole cart e-o ager dam)
   --------------------------------------------------------------- */
function syncCartPrices13() {
    let changed = false;
    (Array.isArray(cart) ? cart : []).forEach(function (item) {
        const prod = (Array.isArray(allProducts) ? allProducts : []).find(function (p) { return p.id === item.id; });
        if (!prod) return;
        const unit = getEffectiveUnitPrice(prod);
        if (Number(item.price) !== unit) {
            item.price = unit;
            item.originalPrice = Math.max(0, Math.round(Number(prod.price || 0)));
            item.discountPercent = getDiscountPercent(prod);
            item.flatDiscountTk = getFlatDiscountTk(prod);
            changed = true;
        }
    });
    if (changed) {
        try { updateCartUI(); } catch (e) {}
        const chk = document.getElementById("checkout-view");
        if (chk && chk.style.display !== "none") {
            try { renderCheckoutOrderSummary(); } catch (e) {}
        }
    }
    return changed;
}

const __origShowCheckoutView13 = showCheckoutView;
showCheckoutView = function () {
    try { syncCartPrices13(); } catch (e) {}
    __origShowCheckoutView13();
};

const __origFinalizeAppOrder13 = finalizeAppOrder;
finalizeAppOrder = function () {
    try { syncCartPrices13(); } catch (e) {}
    return __origFinalizeAppOrder13.apply(this, arguments);
};

const __origOrderViaWhatsApp13 = orderViaWhatsApp;
orderViaWhatsApp = function () {
    try { syncCartPrices13(); } catch (e) {}
    return __origOrderViaWhatsApp13.apply(this, arguments);
};

/* ---------------------------------------------------------------
   7) Admin: set / remove timer
   --------------------------------------------------------------- */
function otmDurationLabel13(n, unit) {
    return unit === "d" ? `${n} দিন` : `${n} ঘণ্টা`;
}

function otmReadDuration13(numId, unitId) {
    const n = Number((document.getElementById(numId) || {}).value);
    const unit = (document.getElementById(unitId) || {}).value === "d" ? "d" : "h";
    if (!Number.isFinite(n) || n <= 0) {
        showSuccessModal("ভুল সংখ্যা!", "কত ঘণ্টা বা কত দিন অফার থাকবে তা সঠিকভাবে লিখুন (যেমন: 24)।", null, true);
        return null;
    }
    const ms = n * (unit === "d" ? 86400000 : 3600000);
    if (ms > 365 * 86400000) {
        showSuccessModal("ভুল সংখ্যা!", "সর্বোচ্চ ৩৬৫ দিন পর্যন্ত টাইমার দেওয়া যায়।", null, true);
        return null;
    }
    return { n: n, unit: unit, ms: ms };
}

function setOfferTimer13(ids, dur) {
    const idSet = ids.map(String);
    const startedAt = nowSrv13();
    const end = startedAt + dur.ms;
    let cnt = 0;

    allProducts = allProducts.map(function (p) {
        if (idSet.indexOf(String(p.id)) < 0) return p;
        if (!rawHasDiscount13(p)) return p;
        cnt++;
        return Object.assign({}, p, { offerEndsAt: end, offerStartedAt: startedAt });
    });

    if (!cnt) {
        showSuccessModal("সতর্কতা!", "আগে প্রোডাক্টে % বা ৳ ডিসকাউন্ট দিন, তারপর টাইমার সেট করুন।", null, true);
        return;
    }
    safeLocalStorageSet("sw_products", allProducts);
    window.__otmExpKey = undefined;
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("সফল!", `${cnt}টি প্রোডাক্টে ${otmDurationLabel13(dur.n, dur.unit)} এর অফার টাইমার চালু হয়েছে। সব ইউজারের ফোনে লাইভ দেখাবে।`);
}

function removeOfferTimer13(ids) {
    const idSet = ids.map(String);
    let cnt = 0;
    allProducts = allProducts.map(function (p) {
        if (idSet.indexOf(String(p.id)) < 0 || !p.offerEndsAt) return p;
        cnt++;
        const copy = Object.assign({}, p);
        delete copy.offerEndsAt;
        delete copy.offerStartedAt;
        return copy;
    });
    if (!cnt) {
        showSuccessModal("সতর্কতা!", "এখানে কোনো টাইমার চালু নেই।", null, true);
        return;
    }
    safeLocalStorageSet("sw_products", allProducts);
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("রিমুভ হয়েছে!", "টাইমার মুছে ফেলা হয়েছে। ডিসকাউন্ট এখন স্থায়ী (সময়সীমা ছাড়া) থাকবে।", null, true);
}

/* Discount remove korle porer timer o muche jabe (jeno pore notun discount e purano timer na lage) */
function pruneDeadTimers13() {
    let changed = false;
    allProducts = allProducts.map(function (p) {
        if (Number(p.offerEndsAt) > 0 && !rawHasDiscount13(p)) {
            changed = true;
            const copy = Object.assign({}, p);
            delete copy.offerEndsAt;
            delete copy.offerStartedAt;
            return copy;
        }
        return p;
    });
    if (changed) safeLocalStorageSet("sw_products", allProducts);
}

[
    "saveSingleProductDiscount", "saveSingleProductFlatTkDiscount",
    "removeSingleProductDiscount", "removeSingleProductFlatTkDiscount",
    "applyDiscountToAllProducts", "applyFlatTkDiscountToAllProducts",
    "removeDiscountFromAllProducts", "removeFlatTkDiscountFromAllProducts",
    "removeAllOffersFromAllProducts"
].forEach(function (name) {
    const orig = window[name];
    if (typeof orig !== "function") return;
    window[name] = function () {
        const r = orig.apply(this, arguments);
        try { pruneDeadTimers13(); } catch (e) {}
        return r;
    };
});

/* Admin discount list e timer box boshano */
function buildOtmChips13(numId, unitId) {
    const chips = [["6", "h", "6 ঘণ্টা"], ["12", "h", "12 ঘণ্টা"], ["24", "h", "24 ঘণ্টা"], ["2", "d", "2 দিন"], ["3", "d", "3 দিন"], ["7", "d", "7 দিন"]];
    return `<div class="otm-chips">${chips.map(function (c) {
        return `<button type="button" data-n="${c[0]}" data-u="${c[1]}" data-num="${numId}" data-unit="${unitId}">${c[2]}</button>`;
    }).join("")}</div>`;
}

function bindOtmChips13(root) {
    root.querySelectorAll(".otm-chips button").forEach(function (b) {
        b.addEventListener("click", function () {
            const n = document.getElementById(b.getAttribute("data-num"));
            const u = document.getElementById(b.getAttribute("data-unit"));
            if (n) n.value = b.getAttribute("data-n");
            if (u) u.value = b.getAttribute("data-u");
        });
    });
}

function decorateAdminDiscountRows13() {
    ensureOtmStyles13();
    const list = document.getElementById("admin-discount-products-list");
    if (!list) return;

    list.querySelectorAll(".discount-prod-row").forEach(function (row) {
        if (row.querySelector(".otm-admin")) return;
        const inp = row.querySelector('input[id^="disc-pct-"]');
        if (!inp) return;
        const id = inp.id.replace("disc-pct-", "");
        const prod = allProducts.find(function (p) { return String(p.id) === id; });
        if (!prod) return;

        const end = Number(prod.offerEndsAt) || 0;
        const active = hasActiveOffer13(prod);
        const statusAttr = active ? `data-otm-end="${end}" data-otm-mode="admin"` : "";
        const statusText = active
            ? `বাকি: ${otmShort13(end - nowSrv13())} · শেষ: ${otmDateText13(end)}`
            : (rawHasDiscount13(prod) ? "কোনো সময়সীমা নেই (অফার স্থায়ী)" : "আগে ডিসকাউন্ট দিন, তারপর টাইমার সেট করুন");

        const box = document.createElement("div");
        box.className = "otm-admin";
        box.innerHTML = `
            <div class="otm-a-head"><i class="fa-solid fa-hourglass-half"></i> অফার কতক্ষণ থাকবে</div>
            <div class="otm-a-status ${active ? "on" : ""}" ${statusAttr}>${escapeHtmlAttr(statusText)}</div>
            <div class="otm-a-row">
                <input type="number" min="1" id="otm-n-${id}" placeholder="যেমন: 24">
                <select id="otm-u-${id}"><option value="h">ঘণ্টা</option><option value="d">দিন</option></select>
                <button type="button" class="otm-btn-set" data-act="set">⏱ টাইমার সেট</button>
                <button type="button" class="otm-btn-rm" data-act="rm">রিমুভ</button>
            </div>
            ${buildOtmChips13(`otm-n-${id}`, `otm-u-${id}`)}
        `;
        row.appendChild(box);
        bindOtmChips13(box);

        box.querySelector('[data-act="set"]').addEventListener("click", function () {
            const dur = otmReadDuration13(`otm-n-${id}`, `otm-u-${id}`);
            if (dur) setOfferTimer13([id], dur);
        });
        box.querySelector('[data-act="rm"]').addEventListener("click", function () {
            removeOfferTimer13([id]);
        });
    });

    ensureGlobalTimerCard13();
}

function ensureGlobalTimerCard13() {
    if (document.getElementById("otm-global-card")) return;
    const list = document.getElementById("admin-discount-products-list");
    const anchor = list ? list.closest(".discount-box-card") : null;
    if (!anchor || !anchor.parentNode) return;

    const card = document.createElement("div");
    card.id = "otm-global-card";
    card.className = "discount-box-card";
    card.innerHTML = `
        <div class="discount-box-title"><i class="fa-solid fa-hourglass-half"></i> অফারের সময়সীমা (সব ডিসকাউন্ট প্রোডাক্টে একসাথে)</div>
        <div class="discount-box-sub">যেসব প্রোডাক্টে এখন % বা ৳ ডিসকাউন্ট চালু আছে, সবগুলোতে একসাথে টাইমার বসবে। সময় শেষ হলে অফার নিজে থেকে বন্ধ হয়ে আগের দাম ফিরে আসবে। প্রতিটি প্রোডাক্টে আলাদা টাইমারও দেওয়া যাবে (নিচে)।</div>
        <div class="otm-a-row" style="margin-top:4px;">
            <input type="number" min="1" id="otm-n-all" placeholder="যেমন: 24" style="border:1px solid #fcd34d; border-radius:9px; padding:8px 9px; width:84px; font-size:0.84rem;">
            <select id="otm-u-all" style="border:1px solid #fcd34d; border-radius:9px; padding:8px 9px; font-size:0.84rem;"><option value="h">ঘণ্টা</option><option value="d">দিন</option></select>
            <button type="button" class="otm-btn-set" id="otm-all-set">⏱ সবগুলোতে সেট করুন</button>
            <button type="button" class="otm-btn-rm" id="otm-all-rm">সব টাইমার রিমুভ</button>
        </div>
        ${buildOtmChips13("otm-n-all", "otm-u-all")}
    `;
    anchor.parentNode.insertBefore(card, anchor);
    bindOtmChips13(card);

    document.getElementById("otm-all-set").addEventListener("click", function () {
        const dur = otmReadDuration13("otm-n-all", "otm-u-all");
        if (!dur) return;
        const ids = allProducts.filter(rawHasDiscount13).map(function (p) { return p.id; });
        if (!ids.length) {
            showSuccessModal("সতর্কতা!", "কোনো প্রোডাক্টে ডিসকাউন্ট চালু নেই। আগে ডিসকাউন্ট দিন।", null, true);
            return;
        }
        setOfferTimer13(ids, dur);
    });
    document.getElementById("otm-all-rm").addEventListener("click", function () {
        removeOfferTimer13(allProducts.filter(function (p) { return p.offerEndsAt; }).map(function (p) { return p.id; }));
    });
}

const __origRenderAdminDiscountList13 = renderAdminDiscountList;
renderAdminDiscountList = function () {
    const ae = document.activeElement;
    const list = document.getElementById("admin-discount-products-list");
    if (ae && ae.id && /^otm-/.test(ae.id) && list && list.querySelector(".otm-admin")) return;
    __origRenderAdminDiscountList13();
    try { decorateAdminDiscountRows13(); } catch (e) {}
};

/* ---------------------------------------------------------------
   8) Live ticker + expiry handling
   --------------------------------------------------------------- */
function otmOnOfferChange13() {
    try { filterProducts(); } catch (e) {}
    try { syncCartPrices13(); } catch (e) {}
    try { renderWishlistGrid(); } catch (e) {}

    const det = document.getElementById("product-details-view");
    if (det && det.style.display !== "none" && currentDetailProduct) {
        try { openProductDetails(currentDetailProduct.id); } catch (e) {}
    }

    /* Admin session: expired offer gulo clean kore Firebase e save */
    if (window.__adminSessionActive && window.__srvOffsetReady) {
        const now = nowSrv13();
        let cleaned = false;
        allProducts = allProducts.map(function (p) {
            if (Number(p.offerEndsAt) > 0 && Number(p.offerEndsAt) <= now) {
                cleaned = true;
                const copy = Object.assign({}, p, { discountPercent: 0, flatDiscountTk: 0 });
                delete copy.offerEndsAt;
                delete copy.offerStartedAt;
                return copy;
            }
            return p;
        });
        if (cleaned) {
            safeLocalStorageSet("sw_products", allProducts);
            window.__otmExpKey = "";
            try { filterProducts(); } catch (e) {}
        }
        const dash = document.getElementById("inline-admin-dashboard");
        if (dash && dash.style.display !== "none") {
            try { renderAdminDashboardData(); } catch (e) {}
        }
    }
}

function otmTick13() {
    const now = nowSrv13();

    document.querySelectorAll("[data-otm-end]").forEach(function (el) {
        const end = Number(el.getAttribute("data-otm-end"));
        const left = end - now;
        if (left <= 0) return;
        const mode = el.getAttribute("data-otm-mode");

        if (mode === "short") {
            const t = el.querySelector(".otm-pill-t");
            if (t) t.textContent = otmShort13(left);
        } else if (mode === "box") {
            const p = otmParts13(left);
            ["d", "h", "m", "s"].forEach(function (k) {
                const n = el.querySelector(`[data-p="${k}"]`);
                if (n) n.textContent = pad2_13(p[k]);
            });
        } else if (mode === "admin") {
            el.textContent = `বাকি: ${otmShort13(left)} · শেষ: ${otmDateText13(end)}`;
        }
    });

    const exp = (Array.isArray(allProducts) ? allProducts : [])
        .filter(function (p) { return Number(p.offerEndsAt) > 0 && Number(p.offerEndsAt) <= now; })
        .map(function (p) { return `${p.id}:${p.offerEndsAt}`; })
        .join(",");

    if (exp !== window.__otmExpKey) {
        const first = window.__otmExpKey === undefined;
        window.__otmExpKey = exp;
        if (!first || exp) otmOnOfferChange13();
    }
}

window.addEventListener("load", function () {
    setTimeout(function () {
        ensureOtmStyles13();
        attachServerTimeOffset13();
        try { decorateCardTimers13(); } catch (e) {}
        if (!window.__otmTicker) window.__otmTicker = setInterval(otmTick13, 1000);
    }, 500);
});

/* =====================================================================
   admin-fixes-14.js
   script.js er ekdom shesh e, admin-fixes-13.js code er NICHE paste korun.
   Ager kono code muchben na. index.html e kono change lagbe na.

   Ja ja hobe:
   1) Admin > Categories ar Brands e Search box
   2) Search suggestion + click korle card e scroll
   3) Total Categories / Total Brands card
   4) Category / Brand card e serial number + product count
   5) Order Approve / Delivered / Reject korle popup

   Brand + Banner design আগের মতোই থাকবে।
   ===================================================================== */

/* ---------------------------------------------------------------
   1) Styles
   --------------------------------------------------------------- */
(function injectAdm14Styles() {
    if (document.getElementById("adm14-styles")) return;
    const st = document.createElement("style");
    st.id = "adm14-styles";
    st.textContent = `
        /* Summary card */
        .adm14-sum { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 20px; background: linear-gradient(135deg, #3b0f2b, #6d1a4d); color: #fff; margin: 6px 0 12px; box-shadow: 0 8px 20px rgba(59, 15, 43, 0.25); box-sizing: border-box; }
        .adm14-sum-ico { width: 46px; height: 46px; border-radius: 14px; background: rgba(255, 255, 255, 0.14); display: flex; align-items: center; justify-content: center; font-size: 1.25rem; color: #ffb3d9; flex-shrink: 0; }
        .adm14-sum-main { flex: 1; min-width: 0; }
        .adm14-sum-main span { display: block; font-size: 0.68rem; letter-spacing: 0.8px; font-weight: 800; color: #f9a8d4; }
        .adm14-sum-main b { display: block; font-size: 1.9rem; line-height: 1.1; font-weight: 800; }
        .adm14-sum-main small { display: block; font-size: 0.72rem; opacity: 0.8; margin-top: 2px; }
        .adm14-sum-side { text-align: center; background: rgba(255, 255, 255, 0.12); border-radius: 14px; padding: 7px 12px; flex-shrink: 0; }
        .adm14-sum-side small { display: block; font-size: 0.62rem; letter-spacing: 0.5px; color: #f9a8d4; font-weight: 700; }
        .adm14-sum-side b { font-size: 1.15rem; font-weight: 800; }

        /* Search */
        .adm14-search { position: relative; margin-bottom: 12px; }
        .adm14-search-field { display: flex; align-items: center; gap: 8px; background: #fff; border: 1.5px solid #f9a8d4; border-radius: 999px; padding: 0 12px; box-sizing: border-box; }
        .adm14-search-field:focus-within { border-color: #d81b7a; box-shadow: 0 0 0 3px rgba(216, 27, 122, 0.12); }
        .adm14-search-field > i { color: #d81b7a; }
        .adm14-search-field input { flex: 1; min-width: 0; border: none; outline: none; background: transparent; padding: 12px 0; font-size: 0.92rem; font-family: inherit; color: #0f172a; }
        .adm14-clear { display: none; width: 24px; height: 24px; border: none; border-radius: 50%; background: #e2e8f0; color: #334155; font-size: 0.72rem; cursor: pointer; align-items: center; justify-content: center; padding: 0; flex-shrink: 0; }
        .adm14-sug { position: absolute; left: 0; right: 0; top: calc(100% + 6px); z-index: 30; background: #fff; border: 1px solid #fbcfe8; border-radius: 18px; box-shadow: 0 16px 36px rgba(15, 23, 42, 0.2); max-height: 280px; overflow-y: auto; display: none; padding: 6px; box-sizing: border-box; }
        .adm14-sug.open { display: block; }
        .adm14-sug-head { font-size: 0.7rem; font-weight: 800; color: #9d174d; padding: 6px 10px 4px; letter-spacing: 0.4px; }
        .adm14-sug-item { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 12px; cursor: pointer; }
        .adm14-sug-item:hover, .adm14-sug-item:active { background: #fff1f7; }
        .adm14-sug-no { width: 26px; height: 26px; border-radius: 50%; background: #fce7f3; color: #be185d; font-size: 0.7rem; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .adm14-sug-img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; background: #fce7f3; flex-shrink: 0; border: 1px solid #fbcfe8; }
        .adm14-sug-name { flex: 1; min-width: 0; font-size: 0.88rem; font-weight: 700; color: #0f172a; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .adm14-sug-name small { display: block; font-size: 0.7rem; font-weight: 500; color: #94a3b8; overflow: hidden; text-overflow: ellipsis; }
        .adm14-sug-extra { font-size: 0.7rem; color: #64748b; font-weight: 700; white-space: nowrap; }
        .adm14-sug-empty { padding: 14px; text-align: center; color: #94a3b8; font-size: 0.82rem; }
        .adm14-empty { display: none; text-align: center; color: #94a3b8; font-size: 0.84rem; padding: 14px; background: #f8fafc; border: 1px dashed #e2e8f0; border-radius: 14px; margin-bottom: 10px; }

        /* Serial / head row on cards */
        .adm14-numbered { margin-top: 14px !important; }
        .adm14-headrow { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; }
        .adm14-no { background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; font-size: 0.74rem; font-weight: 800; padding: 3px 12px; border-radius: 999px; box-shadow: 0 4px 10px rgba(216, 27, 122, 0.3); }
        .adm14-chip { background: #fff0f7; color: #9d174d; border: 1px solid #fbcfe8; font-size: 0.7rem; font-weight: 800; padding: 3px 10px; border-radius: 999px; }
        .adm14-flash { animation: adm14Flash 1.8s ease; }
        @keyframes adm14Flash { 0%, 100% { box-shadow: 0 0 0 0 rgba(216, 27, 122, 0); } 20%, 60% { box-shadow: 0 0 0 4px rgba(216, 27, 122, 0.45); } }
    `;
    document.head.appendChild(st);
})();

/* ---------------------------------------------------------------
   2) Data helpers
   --------------------------------------------------------------- */
function adm14Pad(n) { return String(n).padStart(2, "0"); }

const ADM14 = {
    cat: { boxId: "admin-category-list-box", cardSel: ".modern-cat-card", name: "Categories", bn: "ক্যাটাগরি", icon: "fa-layer-group", ph: "ক্যাটাগরি খুঁজুন... (লিখলেই সাজেস্ট করবে)" },
    brand: { boxId: "admin-brand-list-box", cardSel: ".modern-brand-card", name: "Brands", bn: "ব্র্যান্ড", icon: "fa-crown", ph: "ব্র্যান্ড খুঁজুন... (লিখলেই সাজেস্ট করবে)" }
};

window.__adm14 = {
    cat: { q: "", sel: null, selName: "" },
    brand: { q: "", sel: null, selName: "" }
};

function adm14Items(kind) {
    const items = [];
    let serial = 0;

    if (kind === "cat") {
        (Array.isArray(categories) ? categories : []).forEach(function (c, idx) {
            if (!c || !c.name || c.name === "সব") return;

            let disp = c.name;
            try { disp = getDisplayCategoryName(c.name) || c.name; } catch (e) {}

            items.push({
                idx: idx,
                serial: ++serial,
                name: c.name,
                disp: disp,
                img: c.img || "",
                count: (Array.isArray(allProducts) ? allProducts : []).filter(function (p) {
                    return p.category === c.name;
                }).length
            });
        });
    } else {
        (Array.isArray(brands) ? brands : []).forEach(function (b, idx) {
            const nm = getBrandName(b);
            if (!nm || nm === "সব ব্র্যান্ড") return;

            items.push({
                idx: idx,
                serial: ++serial,
                name: nm,
                disp: nm,
                img: getBrandImg(b) || "",
                count: (Array.isArray(allProducts) ? allProducts : []).filter(function (p) {
                    return p.brand === nm;
                }).length
            });
        });
    }

    return items;
}

function adm14CardFor(kind, idx) {
    const anchor = document.getElementById(
        kind === "cat" ? `cat-name-edit-${idx}` : `brand-img-edit-${idx}`
    );
    return anchor ? anchor.closest(ADM14[kind].cardSel) : null;
}

function adm14Matches(item, q) {
    return item.name.toLowerCase().indexOf(q) > -1 ||
        String(item.disp).toLowerCase().indexOf(q) > -1;
}

/* ---------------------------------------------------------------
   3) Search + summary UI
   --------------------------------------------------------------- */
function adm14EnsureTools(kind) {
    const cfg = ADM14[kind];
    const box = document.getElementById(cfg.boxId);

    if (!box || !box.parentNode) return false;
    if (document.getElementById(`adm14-${kind}-tools`)) return true;

    const wrap = document.createElement("div");
    wrap.id = `adm14-${kind}-tools`;

    wrap.innerHTML = `
        <div class="adm14-sum">
            <div class="adm14-sum-ico"><i class="fa-solid ${cfg.icon}"></i></div>
            <div class="adm14-sum-main">
                <span>TOTAL ${cfg.name.toUpperCase()}</span>
                <b id="adm14-${kind}-total">00</b>
                <small id="adm14-${kind}-note"></small>
            </div>
            <div class="adm14-sum-side"><small>SHOWING</small><b id="adm14-${kind}-show">00</b></div>
        </div>
        <div class="adm14-search">
            <div class="adm14-search-field">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="text" id="adm14-${kind}-input" placeholder="${cfg.ph}" autocomplete="off">
                <button type="button" class="adm14-clear" id="adm14-${kind}-clear" aria-label="Clear">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
            <div class="adm14-sug" id="adm14-${kind}-sug"></div>
        </div>
        <div class="adm14-empty" id="adm14-${kind}-empty">এই নামে কিছু পাওয়া যায়নি।</div>
    `;

    box.parentNode.insertBefore(wrap, box);

    const input = document.getElementById(`adm14-${kind}-input`);
    const clear = document.getElementById(`adm14-${kind}-clear`);
    const sug = document.getElementById(`adm14-${kind}-sug`);

    input.addEventListener("focus", function () {
        adm14RenderSug(kind);
    });

    input.addEventListener("click", function () {
        adm14RenderSug(kind);
    });

    input.addEventListener("input", function () {
        const st = window.__adm14[kind];

        st.q = input.value;
        st.sel = null;
        st.selName = "";

        clear.style.display = input.value ? "inline-flex" : "none";

        adm14RenderSug(kind);
        adm14ApplyFilter(kind);
    });

    clear.addEventListener("click", function () {
        const st = window.__adm14[kind];

        st.q = "";
        st.sel = null;
        st.selName = "";

        input.value = "";
        clear.style.display = "none";
        sug.classList.remove("open");

        adm14ApplyFilter(kind);
        input.focus();
    });

    sug.addEventListener("click", function (e) {
        const it = e.target.closest(".adm14-sug-item");
        if (it) adm14Select(kind, Number(it.getAttribute("data-idx")));
    });

    return true;
}

document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest(".adm14-search")) return;

    document.querySelectorAll(".adm14-sug.open").forEach(function (s) {
        s.classList.remove("open");
    });
});

function adm14RenderSug(kind) {
    const sug = document.getElementById(`adm14-${kind}-sug`);
    if (!sug) return;

    const st = window.__adm14[kind];
    const items = adm14Items(kind);
    const q = st.sel !== null ? "" : st.q.trim().toLowerCase();

    const list = items.filter(function (it) {
        return !q || adm14Matches(it, q);
    });

    const label = ADM14[kind].bn;
    let html = "";

    if (!items.length) {
        html = `<div class="adm14-sug-empty">এখনো কোনো ${label} যোগ করা হয়নি।</div>`;
    } else if (!list.length) {
        html = `<div class="adm14-sug-empty">"${escapeHtmlAttr(st.q)}" নামে কোনো ${label} নেই।</div>`;
    } else {
        html = `<div class="adm14-sug-head">${q ? `মিলেছে ${list.length}টি` : `সেভ করা ${label} (${items.length}টি)`} — ক্লিক করুন</div>` +
            list.map(function (it) {
                const extra = `${it.count} টি পণ্য`;
                const sub = (it.disp && it.disp !== it.name)
                    ? `<small>${escapeHtmlAttr(it.disp)}</small>`
                    : "";

                return `<div class="adm14-sug-item" data-idx="${it.idx}">
                    <span class="adm14-sug-no">${adm14Pad(it.serial)}</span>
                    ${it.img ? `<img class="adm14-sug-img" loading="lazy" src="${escapeHtmlAttr(it.img)}" alt="" onerror="this.style.visibility='hidden'">` : ""}
                    <span class="adm14-sug-name">${escapeHtmlAttr(it.name)}${sub}</span>
                    <span class="adm14-sug-extra">${extra}</span>
                </div>`;
            }).join("");
    }

    sug.innerHTML = html;
    sug.classList.add("open");
}

function adm14Select(kind, idx) {
    const it = adm14Items(kind).find(function (x) {
        return x.idx === idx;
    });

    if (!it) return;

    const st = window.__adm14[kind];

    st.sel = idx;
    st.selName = it.name;
    st.q = it.name;

    const input = document.getElementById(`adm14-${kind}-input`);
    const clear = document.getElementById(`adm14-${kind}-clear`);
    const sug = document.getElementById(`adm14-${kind}-sug`);

    if (input) input.value = it.name;
    if (clear) clear.style.display = "inline-flex";
    if (sug) sug.classList.remove("open");

    adm14ApplyFilter(kind);

    setTimeout(function () {
        const card = adm14CardFor(kind, idx);
        if (!card) return;

        try {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
        } catch (e) {
            card.scrollIntoView();
        }

        card.classList.remove("adm14-flash");
        void card.offsetWidth;
        card.classList.add("adm14-flash");
    }, 60);
}

function adm14ApplyFilter(kind) {
    const st = window.__adm14[kind];
    const items = adm14Items(kind);

    if (st.sel !== null) {
        const stillThere = items.find(function (i) {
            return i.idx === st.sel && i.name === st.selName;
        });

        if (!stillThere) {
            st.sel = null;
            st.selName = "";
            st.q = "";

            const input = document.getElementById(`adm14-${kind}-input`);
            const clear = document.getElementById(`adm14-${kind}-clear`);

            if (input) input.value = "";
            if (clear) clear.style.display = "none";
        }
    }

    const q = st.q.trim().toLowerCase();
    let shown = 0;

    items.forEach(function (it) {
        const card = adm14CardFor(kind, it.idx);
        if (!card) return;

        const ok = st.sel !== null
            ? it.idx === st.sel
            : (!q || adm14Matches(it, q));

        card.style.display = ok ? "" : "none";
        if (ok) shown++;
    });

    const total = document.getElementById(`adm14-${kind}-total`);
    const show = document.getElementById(`adm14-${kind}-show`);
    const note = document.getElementById(`adm14-${kind}-note`);
    const empty = document.getElementById(`adm14-${kind}-empty`);

    if (total) total.innerText = adm14Pad(items.length);
    if (show) show.innerText = adm14Pad(shown);

    if (note) {
        note.innerText = kind === "cat"
            ? `অ্যাডমিন প্যানেলে মোট ${items.length}টি ক্যাটাগরি যোগ করা আছে`
            : `মোট ${items.length}টি ব্র্যান্ড · ${(Array.isArray(allProducts) ? allProducts.length : 0)}টি প্রোডাক্ট`;
    }

    if (empty) {
        empty.style.display = (items.length > 0 && shown === 0) ? "block" : "none";
    }
}

/* ---------------------------------------------------------------
   4) Card serial number + product count
   --------------------------------------------------------------- */
function adm14DecorateCards(kind) {
    adm14Items(kind).forEach(function (it) {
        const card = adm14CardFor(kind, it.idx);
        if (!card) return;

        card.classList.add("adm14-numbered");

        let head = card.querySelector(":scope > .adm14-headrow");

        if (!head) {
            head = document.createElement("div");
            head.className = "adm14-headrow";
            card.insertBefore(head, card.firstChild);
        }

        head.innerHTML = `<span class="adm14-no">#${adm14Pad(it.serial)}</span><span class="adm14-chip">${it.count} টি পণ্য</span>`;
    });
}

/* ---------------------------------------------------------------
   5) Admin render hook
   Brand + Banner design untouched
   --------------------------------------------------------------- */
function adm14Refresh() {
    ["cat", "brand"].forEach(function (kind) {
        if (!adm14EnsureTools(kind)) return;

        adm14DecorateCards(kind);
        adm14ApplyFilter(kind);
    });
}

const __origRenderAdminDashboardData14 = renderAdminDashboardData;

renderAdminDashboardData = function () {
    __origRenderAdminDashboardData14();

    try {
        adm14Refresh();
    } catch (e) {}
};

window.addEventListener("load", function () {
    setTimeout(function () {
        try {
            adm14Refresh();
        } catch (e) {}
    }, 500);
});

/* ---------------------------------------------------------------
   6) Order status: success / decline popup
   --------------------------------------------------------------- */
const __origUpdateOrderStatus14 = updateOrderStatus;

updateOrderStatus = function (orderId, newStatus, customRejectReason) {
    __origUpdateOrderStatus14(
        orderId,
        newStatus,
        customRejectReason === undefined ? "" : customRejectReason
    );

    try {
        const st = normalizeOrderStatus(newStatus);
        const orders = safeJsonParse("sw_orders", []);

        const ord = (Array.isArray(orders) ? orders : []).find(function (o) {
            return String(o.id) === String(orderId);
        });

        const reason = (ord && ord.rejectReason) || customRejectReason || "";

        if (st === "Approved") {
            showSuccessModal(
                "অর্ডার অ্যাপ্রুভ হয়েছে!",
                `অর্ডার #${orderId} সফলভাবে অ্যাপ্রুভ করা হয়েছে। কাস্টমার নোটিফিকেশন পাবে।`
            );
        } else if (st === "Delivered") {
            showSuccessModal(
                "ডেলিভারি সম্পন্ন!",
                `অর্ডার #${orderId} ডেলিভারড হিসেবে মার্ক করা হয়েছে। কাস্টমার নোটিফিকেশন পাবে।`
            );
        } else if (st === "Rejected") {
            showSuccessModal(
                "অর্ডার রিজেক্ট হয়েছে!",
                `অর্ডার #${orderId} রিজেক্ট করা হয়েছে।${reason ? " কারণ: " + reason : ""}`,
                null,
                true
            );
        } else {
            showSuccessModal(
                "পেন্ডিং এ ফেরানো হয়েছে!",
                `অর্ডার #${orderId} আবার Pending অবস্থায় রাখা হয়েছে।`
            );
        }
    } catch (e) {}
};
/* =====================================================================
   admin-fixes-15.js  -  Product theke back asle ager scroll position e ferot
   script.js er ekdom shesh e, admin-fixes-14.js code er NICHE paste korun.
   Ager kono code muchben na. index.html e kono change lagbe na.

   Bug: niche scroll kore product e dhukle, back dile list ekdom upore chole jeto.
   Fix: product khular ager scroll position mone rekhe, back dile oikhanei ferot ashbe.
   ===================================================================== */

window.__shopScrollY = null;

function isViewShown15(id) {
    const el = document.getElementById(id);
    return Boolean(el) && el.style.display !== "none";
}

function scrollToY15(y) {
    try {
        window.scrollTo({ top: y, left: 0, behavior: "instant" });
    } catch (e) {
        window.scrollTo(0, y);
    }
}

/* Product khular ager scroll position save */
const __origOpenProductDetails15 = openProductDetails;
openProductDetails = function (id) {
    if (isViewShown15("shop-view")) {
        window.__shopScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    } else {
        /* wishlist / onno jaygा theke khulle shop list er position lagbe na */
        window.__shopScrollY = null;
    }
    return __origOpenProductDetails15(id);
};

/* Back (Go Back / Home) dile ager position e ferot */
const __origShowShopView15 = showShopView;
showShopView = function () {
    const comingFromDetails = isViewShown15("product-details-view");
    const savedY = window.__shopScrollY;

    __origShowShopView15.apply(this, arguments);

    if (comingFromDetails && savedY !== null && savedY > 0) {
        scrollToY15(savedY);
        requestAnimationFrame(function () { scrollToY15(savedY); });
        setTimeout(function () { scrollToY15(savedY); }, 80);
    }
};
/* =====================================================================
   admin-fixes-17.js  -  Activity: choto 2-column card + tap korle puro tothyo
   script.js er ekdom shesh e, admin-fixes-16 (jodi thake) / admin-fixes-15.js
   er NICHE paste korun. Ager kono code muchben na.
   index.html e kono change lagbe na.

   Ja ja hobe:
   1) Active Visitors ar Previous Sessions: product card er moto choto card,
      pashapashi 2 ta kore  (ek screen e 4-6 jon dekha jabe)
   2) Choto card e: Online/Offline, USER/GUEST, nam, device, IP, koto khon
   3) Card e tap korle puro tothyo khule jabe: Phone, puro Device (screen size shoho),
      IP (shohor + company shoho), Entered, Last seen / Entry-Exit, Time spent
   4) Ager shob function (Clear History, More Visitor History, live time) same thakbe
   ===================================================================== */

(function injectCompactActivityStyles17() {
    if (document.getElementById("cv-styles")) return;
    const st = document.createElement("style");
    st.id = "cv-styles";
    st.textContent = `
        #tab-activity #actv2-active-list,
        #tab-activity #admin-activity-list-box { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; align-items: start; }
        #tab-activity .actv2-empty { grid-column: 1 / -1; }

        .cv-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 10px; cursor: pointer; min-width: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        .cv-card.cv-on { background: #f0fdf4; border-color: #bbf7d0; }
        .cv-card.cv-regb { border-color: #86efac; }
        .cv-card.open { grid-column: 1 / -1; }

        .cv-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
        .cv-st { display: flex; align-items: center; gap: 5px; font-size: 0.68rem; font-weight: 800; color: #64748b; }
        .cv-on .cv-st { color: #15803d; }
        .cv-dot { width: 7px; height: 7px; border-radius: 50%; background: #94a3b8; flex-shrink: 0; }
        .cv-on .cv-dot { background: #22c55e; animation: cvPulse 1.4s ease-in-out infinite; }
        @keyframes cvPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        .cv-tag { font-size: 0.6rem; font-weight: 800; padding: 1px 7px; border-radius: 5px; letter-spacing: 0.3px; white-space: nowrap; }
        .cv-tag.reg { background: #dcfce7; color: #15803d; }
        .cv-tag.gst { background: #f1f5f9; color: #64748b; }

        .cv-name { font-size: 0.9rem; font-weight: 800; color: #0f172a; margin: 7px 0 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .cv-sm { font-size: 0.72rem; color: #64748b; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; line-height: 1.5; }
        .cv-bot { display: flex; align-items: center; justify-content: space-between; margin-top: 7px; padding-top: 7px; border-top: 1px solid #e5e7eb; }
        .cv-dur { display: flex; align-items: center; gap: 5px; color: #64748b; }
        .cv-dur i { font-size: 0.78rem; }
        #tab-activity .cv-card .actv2-dur,
        #tab-activity .cv-card .cv-pdur { color: #be185d; font-size: 0.92rem; font-weight: 800; }
        .cv-chev { font-size: 0.72rem; color: #94a3b8; transition: transform 0.2s; }
        .cv-card.open .cv-chev { transform: rotate(180deg); }

        .cv-detail { display: none; margin-top: 10px; padding-top: 10px; border-top: 1px dashed #e2e8f0; cursor: default; }
        .cv-card.open .cv-detail { display: block; }
        .cv-kv { display: flex; justify-content: space-between; gap: 12px; padding: 5px 0; font-size: 0.8rem; }
        .cv-kv > span:first-child { color: #64748b; white-space: nowrap; }
        .cv-kv > span:last-child { color: #0f172a; text-align: right; min-width: 0; word-break: break-word; }
        .cv-ip { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 9px 11px; margin: 6px 0; }
        .cv-ip small { display: block; font-size: 0.66rem; font-weight: 800; letter-spacing: 0.4px; color: #475569; }
        .cv-ip b { display: block; font-size: 1.1rem; color: #be185d; font-weight: 800; word-break: break-all; margin-top: 2px; }
        .cv-ip span { font-size: 0.72rem; color: #64748b; }
    `;
    document.head.appendChild(st);
})();

/* "More Visitor History" e ekhon 4 ta dekhabe (2 ta row), 3 noy */
(function fixPrevLimit17() {
    let v = 4;
    try {
        Object.defineProperty(window, "__actv2PrevLimit", {
            configurable: true,
            get: function () { return v; },
            set: function (x) { v = (Number(x) === 3) ? 4 : x; }
        });
    } catch (e) {}
})();

window.__cvOpen = window.__cvOpen || {};

function cvShortDevice(name) {
    return String(name || "Unknown Device").replace(/\s*\([^)]*\)/g, "");
}

function cvIsReg(act) {
    return act.isRegistered !== undefined ? Boolean(act.isRegistered) : Boolean(act.phone);
}

function cvName(act, isReg) {
    if (!isReg) return "Guest";
    let n = String(act.accountName || "").trim();
    if (!n) n = String(act.userName || "").split(" (")[0].trim();
    return n || "Customer";
}

function cvIpBox(act) {
    const loc = getActivityLocationText(act);
    if (!act.clientIp) {
        return `<div class="cv-ip"><small>IP ADDRESS</small><b style="color:#94a3b8;">N/A</b><span>IP পাওয়া যায়নি</span></div>`;
    }
    return `<div class="cv-ip"><small>IP ADDRESS</small><b>${escapeHtmlAttr(act.clientIp)}</b><span>${escapeHtmlAttr(loc || "Location unavailable")}</span></div>`;
}

function cvCardShell(act, isLive, durHtml, detailHtml) {
    const isReg = cvIsReg(act);
    const sid = String(act.sessionId || "");
    const open = Boolean(window.__cvOpen[sid]);
    return `
        <div class="cv-card ${isLive ? "cv-on" : "cv-off"} ${isReg ? "cv-regb" : ""} ${open ? "open" : ""}" data-sid="${escapeHtmlAttr(sid)}" role="button" tabindex="0">
            <div class="cv-top">
                <span class="cv-st"><i class="cv-dot"></i>${isLive ? "Online" : "Offline"}</span>
                <span class="cv-tag ${isReg ? "reg" : "gst"}">${isReg ? "USER" : "GUEST"}</span>
            </div>
            <div class="cv-name">${escapeHtmlAttr(cvName(act, isReg))}</div>
            <div class="cv-sm">${escapeHtmlAttr(cvShortDevice(act.deviceName))}</div>
            <div class="cv-sm">${escapeHtmlAttr(act.clientIp || "IP N/A")}</div>
            <div class="cv-bot">
                <span class="cv-dur"><i class="fa-regular fa-clock"></i>${durHtml}</span>
                <i class="fa-solid fa-chevron-down cv-chev"></i>
            </div>
            <div class="cv-detail">${detailHtml}</div>
        </div>
    `;
}

function cvDeviceRow(act) {
    const scr = act.screenInfo ? ` <span style="color:#94a3b8;">(${escapeHtmlAttr(act.screenInfo)})</span>` : "";
    return `<div class="cv-kv"><span>Device</span><span>${escapeHtmlAttr(act.deviceName || "Unknown Device")}${scr}</span></div>`;
}

/* patch 5 er function override: Active visitor card */
function buildActiveVisitorCard(act, now, durMap) {
    const enteredTs = Number(act.enteredAt || now);
    const lastTs = Number(act.lastActiveAt || enteredTs);
    const isReg = cvIsReg(act);
    const sid = String(act.sessionId || "");
    const durText = formatDurationHuman(Math.max(0, Math.round((now - enteredTs) / 1000)));
    durMap[sid] = durText;

    const durHtml = `<span class="actv2-dur" data-sid="${escapeHtmlAttr(sid)}">${escapeHtmlAttr(durText)}</span>`;
    const detail = `
        ${isReg && act.phone ? `<div class="cv-kv"><span>Phone</span><span>+88${escapeHtmlAttr(act.phone)}</span></div>` : ""}
        ${cvDeviceRow(act)}
        ${cvIpBox(act)}
        <div class="cv-kv"><span>Entered</span><span>${escapeHtmlAttr(formatReadableOrderDate(enteredTs))}</span></div>
        <div class="cv-kv"><span>Last seen</span><span>${escapeHtmlAttr(formatReadableOrderDate(lastTs))}</span></div>
        <div class="cv-kv"><span>Time spent</span><span><span class="actv2-dur" data-sid="${escapeHtmlAttr(sid)}">${escapeHtmlAttr(durText)}</span></span></div>
    `;
    return cvCardShell(act, true, durHtml, detail);
}

/* patch 5 er function override: Previous session card */
function buildPreviousVisitorCard(act) {
    const enteredTs = Number(act.enteredAt || 0);
    const lastTs = Number(act.lastActiveAt || enteredTs);
    const exitTs = Number(act.exitedAt || lastTs);
    const isReg = cvIsReg(act);
    const durText = formatDurationHuman(Math.max(0, Number(act.durationSec || Math.round((lastTs - enteredTs) / 1000))));

    const durHtml = `<span class="cv-pdur">${escapeHtmlAttr(durText)}</span>`;
    const detail = `
        ${isReg && act.phone ? `<div class="cv-kv"><span>Phone</span><span>+88${escapeHtmlAttr(act.phone)}</span></div>` : ""}
        ${cvDeviceRow(act)}
        ${cvIpBox(act)}
        <div class="cv-kv"><span>Entry &amp; Exit</span><span>${escapeHtmlAttr(formatEntryExitRange(enteredTs, exitTs))}</span></div>
        <div class="cv-kv"><span>Duration</span><span><span class="cv-pdur">${escapeHtmlAttr(durText)}</span></span></div>
    `;
    return cvCardShell(act, false, durHtml, detail);
}

/* Card e tap = open / close  (detail er bhitore tap korle bondho hobe na, jeno IP copy kora jay) */
document.addEventListener("click", function (e) {
    const card = e.target && e.target.closest ? e.target.closest(".cv-card") : null;
    if (!card) return;
    if (e.target.closest(".cv-detail")) return;
    const sid = card.getAttribute("data-sid");
    window.__cvOpen[sid] = !window.__cvOpen[sid];
    window.__actv2ActiveKey = "";
    window.__actv2PrevKey = "";
    try { renderAdminActivitySection(); } catch (err) {}
});

window.addEventListener("load", function () {
    setTimeout(function () {
        window.__actv2ActiveKey = "";
        window.__actv2PrevKey = "";
        try { renderAdminActivitySection(); } catch (e) {}
    }, 400);
});
/* =====================================================================
   admin-fixes-18.js
   script.js er ekdom shesh e, ager shob patch er NICHE paste korun.
   Ager kono code muchben na. index.html e kono change lagbe na.
   (Ei file nijei shompurno, onno patch er upor nirbhor kore na.)

   Ja ja hobe:
   A) Products option:
      - Category er moto: upore "Total Products" card, Search box (click korle shob
        product suggest, likhle filter), suggestion e click korle oi product card chole ashe
      - Proti product card e serial (#01, #02...) + brand
   B) Orders option:
      - Notun "History" option: Today / Yesterday / Last 7 days / Last 30 days
        (Bangladesh time onujayi, raat 12 ta theke notun din)
      - Pending / Approved / Delivered / Rejected click korle SHOB shomoyer oi status er
        shob order ashbe (date filter er shathe milabe na). Date option alada.
      - Proti pill e choto number (koyta order), history chip e-o number
      - Proti order card e serial (#01, #02...) - status change hole oi list theke
        sore jabe ar serial nijei thik hoye jabe
      - Notun order e thik somoy (createdAt) save hobe
   ===================================================================== */

(function injectStyles18() {
    if (document.getElementById("s18-styles")) return;
    const st = document.createElement("style");
    st.id = "s18-styles";
    st.textContent = `
        /* ---------- Products tools ---------- */
        .pf18-sum { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 20px; background: linear-gradient(135deg, #3b0f2b, #6d1a4d); color: #fff; margin: 6px 0 12px; box-shadow: 0 8px 20px rgba(59, 15, 43, 0.25); box-sizing: border-box; }
        .pf18-sum-ico { width: 46px; height: 46px; border-radius: 14px; background: rgba(255, 255, 255, 0.14); display: flex; align-items: center; justify-content: center; font-size: 1.25rem; color: #ffb3d9; flex-shrink: 0; }
        .pf18-sum-main { flex: 1; min-width: 0; }
        .pf18-sum-main span { display: block; font-size: 0.68rem; letter-spacing: 0.8px; font-weight: 800; color: #f9a8d4; }
        .pf18-sum-main b { display: block; font-size: 1.9rem; line-height: 1.1; font-weight: 800; }
        .pf18-sum-main small { display: block; font-size: 0.72rem; opacity: 0.85; margin-top: 2px; }
        .pf18-sum-side { text-align: center; background: rgba(255, 255, 255, 0.12); border-radius: 14px; padding: 7px 12px; flex-shrink: 0; }
        .pf18-sum-side small { display: block; font-size: 0.62rem; letter-spacing: 0.5px; color: #f9a8d4; font-weight: 700; }
        .pf18-sum-side b { font-size: 1.15rem; font-weight: 800; }

        .pf18-search { position: relative; margin-bottom: 12px; }
        .pf18-field { display: flex; align-items: center; gap: 8px; background: #fff; border: 1.5px solid #f9a8d4; border-radius: 999px; padding: 0 12px; box-sizing: border-box; }
        .pf18-field:focus-within { border-color: #d81b7a; box-shadow: 0 0 0 3px rgba(216, 27, 122, 0.12); }
        .pf18-field > i { color: #d81b7a; }
        .pf18-field input { flex: 1; min-width: 0; border: none; outline: none; background: transparent; padding: 12px 0; font-size: 0.92rem; font-family: inherit; color: #0f172a; }
        .pf18-clear { display: none; width: 24px; height: 24px; border: none; border-radius: 50%; background: #e2e8f0; color: #334155; font-size: 0.72rem; cursor: pointer; align-items: center; justify-content: center; padding: 0; flex-shrink: 0; }
        .pf18-sug { position: absolute; left: 0; right: 0; top: calc(100% + 6px); z-index: 30; background: #fff; border: 1px solid #fbcfe8; border-radius: 18px; box-shadow: 0 16px 36px rgba(15, 23, 42, 0.2); max-height: 300px; overflow-y: auto; display: none; padding: 6px; box-sizing: border-box; }
        .pf18-sug.open { display: block; }
        .pf18-sug-head { font-size: 0.7rem; font-weight: 800; color: #9d174d; padding: 6px 10px 4px; letter-spacing: 0.4px; }
        .pf18-item { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 12px; cursor: pointer; }
        .pf18-item:hover, .pf18-item:active { background: #fff1f7; }
        .pf18-no { width: 26px; height: 26px; border-radius: 50%; background: #fce7f3; color: #be185d; font-size: 0.68rem; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .pf18-img { width: 36px; height: 36px; border-radius: 10px; object-fit: cover; background: #fce7f3; flex-shrink: 0; border: 1px solid #fbcfe8; }
        .pf18-name { flex: 1; min-width: 0; font-size: 0.86rem; font-weight: 700; color: #0f172a; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .pf18-name small { display: block; font-size: 0.7rem; font-weight: 500; color: #94a3b8; overflow: hidden; text-overflow: ellipsis; }
        .pf18-extra { font-size: 0.66rem; font-weight: 800; white-space: nowrap; padding: 2px 8px; border-radius: 999px; }
        .pf18-st-a { background: #dcfce7; color: #15803d; }
        .pf18-st-c { background: #fef3c7; color: #b45309; }
        .pf18-st-o { background: #fee2e2; color: #b91c1c; }
        .pf18-sug-empty { padding: 14px; text-align: center; color: #94a3b8; font-size: 0.82rem; }
        .pf18-empty { display: none; text-align: center; color: #94a3b8; font-size: 0.84rem; padding: 14px; background: #f8fafc; border: 1px dashed #e2e8f0; border-radius: 14px; margin-bottom: 10px; }
        .pf18-headrow, .ord18-headrow { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; }
        .pf18-badge, .ord18-no { background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; font-size: 0.74rem; font-weight: 800; padding: 3px 12px; border-radius: 999px; box-shadow: 0 4px 10px rgba(216, 27, 122, 0.3); }
        .pf18-chip, .ord18-day { background: #fff0f7; color: #9d174d; border: 1px solid #fbcfe8; font-size: 0.7rem; font-weight: 800; padding: 3px 10px; border-radius: 999px; max-width: 60%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .pf18-flash { animation: pf18Flash 1.8s ease; }
        @keyframes pf18Flash { 0%, 100% { box-shadow: 0 0 0 0 rgba(216, 27, 122, 0); } 20%, 60% { box-shadow: 0 0 0 4px rgba(216, 27, 122, 0.45); } }

        /* ---------- Orders ---------- */
        #admin-order-filter-pills .ord-pill-btn[data-cnt]::after { content: attr(data-cnt); display: inline-block; margin-left: 6px; min-width: 18px; padding: 1px 6px; border-radius: 999px; background: rgba(15, 23, 42, 0.1); font-size: 0.68rem; font-weight: 800; text-align: center; line-height: 1.4; }
        #ord18-bar { margin: 10px 0 12px; }
        .ord18-lbl { font-size: 0.74rem; font-weight: 800; color: #9d174d; letter-spacing: 0.3px; margin: 0 2px 8px; display: flex; align-items: center; gap: 6px; }
        .ord18-chips { display: flex; gap: 6px; flex-wrap: wrap; }
        .ord18-chip { border: 1px solid #fbcfe8; background: #fff7fb; color: #9d174d; border-radius: 999px; padding: 7px 12px; font-size: 0.78rem; font-weight: 800; cursor: pointer; font-family: inherit; }
        .ord18-chip::after { content: attr(data-cnt); margin-left: 6px; background: #fce7f3; border-radius: 999px; padding: 1px 7px; font-size: 0.68rem; }
        .ord18-chip.on { background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; border-color: transparent; box-shadow: 0 4px 10px rgba(216, 27, 122, 0.3); }
        .ord18-chip.on::after { background: rgba(255, 255, 255, 0.25); }
        .ord18-show { margin: 10px 2px 0; font-size: 0.8rem; color: #475569; }
        .ord18-show b { color: #be185d; font-size: 1rem; }
        .ord18-empty { display: none; margin-top: 10px; text-align: center; color: #94a3b8; font-size: 0.84rem; padding: 14px; background: #f8fafc; border: 1px dashed #e2e8f0; border-radius: 14px; }
    `;
    document.head.appendChild(st);
})();

function s18Pad(n) { return String(n).padStart(2, "0"); }

/* =====================================================================
   A) PRODUCTS: summary + search + serial
   ===================================================================== */
window.__pf18 = { q: "", sel: null };

function pf18Items() {
    return (Array.isArray(allProducts) ? allProducts : []).map(function (p, i) {
        return {
            id: String(p.id), serial: i + 1,
            name: String(p.name || ""), brand: String(p.brand || ""), cat: String(p.category || ""),
            img: p.img || "", stock: p.stock || "Available"
        };
    });
}

function pf18Match(it, q) {
    return it.name.toLowerCase().indexOf(q) > -1 || it.brand.toLowerCase().indexOf(q) > -1 || it.cat.toLowerCase().indexOf(q) > -1;
}

function pf18CardFor(id) {
    const a = document.getElementById("prod-name-" + id);
    return a ? a.closest(".modern-admin-prod-card") : null;
}

function pf18EnsureTools() {
    const box = document.getElementById("admin-product-list-box");
    if (!box || !box.parentNode) return false;
    if (document.getElementById("pf18-tools")) return true;

    /* ager (sada) search box ta lukiye dewa, notun ta tar jaygay */
    const oldInput = document.getElementById("admin-prod-search-input");
    if (oldInput) {
        const holder = oldInput.closest(".order-search-box") || oldInput.parentElement;
        if (holder) holder.style.display = "none";
        oldInput.value = "";
    }

    const wrap = document.createElement("div");
    wrap.id = "pf18-tools";
    wrap.innerHTML = `
        <div class="pf18-sum">
            <div class="pf18-sum-ico"><i class="fa-solid fa-cube"></i></div>
            <div class="pf18-sum-main"><span>TOTAL PRODUCTS</span><b id="pf18-total">00</b><small id="pf18-note"></small></div>
            <div class="pf18-sum-side"><small>SHOWING</small><b id="pf18-show">00</b></div>
        </div>
        <div class="pf18-search">
            <div class="pf18-field">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="text" id="pf18-input" placeholder="প্রোডাক্ট খুঁজুন... (লিখলেই সাজেস্ট করবে)" autocomplete="off">
                <button type="button" class="pf18-clear" id="pf18-clear" aria-label="Clear"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="pf18-sug" id="pf18-sug"></div>
        </div>
        <div class="pf18-empty" id="pf18-empty">এই নামে কোনো প্রোডাক্ট পাওয়া যায়নি।</div>
    `;
    box.parentNode.insertBefore(wrap, box);

    const input = document.getElementById("pf18-input");
    const clear = document.getElementById("pf18-clear");
    const sug = document.getElementById("pf18-sug");

    input.addEventListener("focus", pf18RenderSug);
    input.addEventListener("click", pf18RenderSug);
    input.addEventListener("input", function () {
        window.__pf18.q = input.value;
        window.__pf18.sel = null;
        clear.style.display = input.value ? "inline-flex" : "none";
        pf18RenderSug();
        pf18Apply();
    });
    clear.addEventListener("click", function () {
        window.__pf18.q = ""; window.__pf18.sel = null;
        input.value = "";
        clear.style.display = "none";
        sug.classList.remove("open");
        pf18Apply();
        input.focus();
    });
    sug.addEventListener("click", function (e) {
        const it = e.target.closest(".pf18-item");
        if (it) pf18Select(it.getAttribute("data-id"));
    });
    return true;
}

document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest(".pf18-search")) return;
    document.querySelectorAll(".pf18-sug.open").forEach(function (s) { s.classList.remove("open"); });
});

function pf18StockCls(s) { return s === "Coming Soon" ? "pf18-st-c" : (s === "Stock Out" ? "pf18-st-o" : "pf18-st-a"); }

function pf18RenderSug() {
    const sug = document.getElementById("pf18-sug");
    if (!sug) return;
    const st = window.__pf18;
    const items = pf18Items();
    const q = st.sel !== null ? "" : st.q.trim().toLowerCase();
    const list = items.filter(function (it) { return !q || pf18Match(it, q); });

    let html = "";
    if (!items.length) {
        html = `<div class="pf18-sug-empty">এখনো কোনো প্রোডাক্ট যোগ করা হয়নি।</div>`;
    } else if (!list.length) {
        html = `<div class="pf18-sug-empty">"${escapeHtmlAttr(st.q)}" নামে কোনো প্রোডাক্ট নেই।</div>`;
    } else {
        html = `<div class="pf18-sug-head">${q ? `মিলেছে ${list.length}টি` : `সেভ করা প্রোডাক্ট (${items.length}টি)`} — ক্লিক করুন</div>` +
            list.map(function (it) {
                return `<div class="pf18-item" data-id="${escapeHtmlAttr(it.id)}">
                    <span class="pf18-no">${s18Pad(it.serial)}</span>
                    ${it.img ? `<img class="pf18-img" loading="lazy" src="${escapeHtmlAttr(it.img)}" alt="" onerror="this.style.visibility='hidden'">` : ""}
                    <span class="pf18-name">${escapeHtmlAttr(it.name)}<small>${escapeHtmlAttr([it.brand, it.cat].filter(Boolean).join(" · "))}</small></span>
                    <span class="pf18-extra ${pf18StockCls(it.stock)}">${escapeHtmlAttr(it.stock)}</span>
                </div>`;
            }).join("");
    }
    sug.innerHTML = html;
    sug.classList.add("open");
}

function pf18Select(id) {
    const it = pf18Items().find(function (x) { return x.id === String(id); });
    if (!it) return;
    window.__pf18.sel = it.id;
    window.__pf18.q = it.name;
    const input = document.getElementById("pf18-input");
    const clear = document.getElementById("pf18-clear");
    const sug = document.getElementById("pf18-sug");
    if (input) input.value = it.name;
    if (clear) clear.style.display = "inline-flex";
    if (sug) sug.classList.remove("open");

    pf18Apply();
    setTimeout(function () {
        const card = pf18CardFor(it.id);
        if (!card) return;
        try { card.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { card.scrollIntoView(); }
        card.classList.remove("pf18-flash");
        void card.offsetWidth;
        card.classList.add("pf18-flash");
    }, 60);
}

function pf18Apply() {
    const st = window.__pf18;
    const items = pf18Items();

    if (st.sel !== null && !items.some(function (i) { return i.id === st.sel; })) {
        st.sel = null; st.q = "";
        const input = document.getElementById("pf18-input");
        const clear = document.getElementById("pf18-clear");
        if (input) input.value = "";
        if (clear) clear.style.display = "none";
    }

    const q = st.q.trim().toLowerCase();
    let shown = 0;
    items.forEach(function (it) {
        const card = pf18CardFor(it.id);
        if (!card) return;
        const ok = st.sel !== null ? it.id === st.sel : (!q || pf18Match(it, q));
        card.style.display = ok ? "" : "none";
        if (ok) shown++;
    });

    const avail = items.filter(function (i) { return i.stock === "Available"; }).length;
    const coming = items.filter(function (i) { return i.stock === "Coming Soon"; }).length;
    const out = items.filter(function (i) { return i.stock === "Stock Out"; }).length;

    const set = function (id, v) { const el = document.getElementById(id); if (el) el.innerText = v; };
    set("pf18-total", s18Pad(items.length));
    set("pf18-show", s18Pad(shown));
    set("pf18-note", `Available ${avail} · Coming Soon ${coming} · Stock Out ${out}`);
    const empty = document.getElementById("pf18-empty");
    if (empty) empty.style.display = (items.length > 0 && shown === 0) ? "block" : "none";
}

function pf18Decorate() {
    pf18Items().forEach(function (it) {
        const card = pf18CardFor(it.id);
        if (!card) return;
        card.style.marginTop = "14px";
        let head = card.querySelector(":scope > .pf18-headrow");
        if (!head) {
            head = document.createElement("div");
            head.className = "pf18-headrow";
            card.insertBefore(head, card.firstChild);
        }
        head.innerHTML = `<span class="pf18-badge">#${s18Pad(it.serial)}</span><span class="pf18-chip">${escapeHtmlAttr(it.brand || it.cat || "Product")}</span>`;
    });
}

function pf18Refresh() {
    if (!pf18EnsureTools()) return;
    pf18Decorate();
    pf18Apply();
}

const __origRenderAdminProductListSection18 = renderAdminProductListSection;
renderAdminProductListSection = function () {
    __origRenderAdminProductListSection18();
    try { pf18Refresh(); } catch (e) {}
};

/* =====================================================================
   B) ORDERS: history filter + counts + serial
   ===================================================================== */
window.__ord18Date = "all";

function ord18Now() {
    return (typeof nowSrv13 === "function") ? nowSrv13() : Date.now();
}

/* Bangladesh (UTC+6) onujayi din er number */
function ord18DayIdx(ts) {
    return Math.floor((Number(ts) + 6 * 3600 * 1000) / 86400000);
}

function ord18Ts(ord) {
    if (!ord) return 0;
    const c = Number(ord.createdAt);
    if (Number.isFinite(c) && c > 0) return c;
    const raw = String(ord.date || "");
    const t = Date.parse(raw);
    if (Number.isFinite(t)) return t;
    const m = raw.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})[,\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);
    if (m) {
        let h = Number(m[4]);
        const ap = (m[7] || "").toUpperCase();
        if (ap === "PM" && h < 12) h += 12;
        if (ap === "AM" && h === 12) h = 0;
        const t2 = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), h, Number(m[5]), Number(m[6] || 0)).getTime();
        if (Number.isFinite(t2)) return t2;
    }
    return 0;
}

function ord18InRange(ts, key, now) {
    if (key === "all") return true;
    if (!ts) return false;
    const today = ord18DayIdx(now);
    const d = ord18DayIdx(ts);
    if (key === "today") return d === today;
    if (key === "yesterday") return d === today - 1;
    if (key === "7d") return d >= today - 6 && d <= today;
    if (key === "30d") return d >= today - 29 && d <= today;
    return true;
}

function ord18DayLabel(ts, now) {
    if (!ts) return "";
    const d = ord18DayIdx(ts), today = ord18DayIdx(now);
    if (d === today) return "Today";
    if (d === today - 1) return "Yesterday";
    const dt = new Date(Number(ts) + 6 * 3600 * 1000);
    const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${dt.getUTCDate()} ${mon[dt.getUTCMonth()]}`;
}

const ORD18_CHIPS = [["today", "Today"], ["yesterday", "Yesterday"], ["7d", "Last 7 days"], ["30d", "Last 30 days"]];
const ORD18_LABELS = { today: "Today", yesterday: "Yesterday", "7d": "Last 7 days", "30d": "Last 30 days" };

function ord18EnsureUI() {
    const pills = document.getElementById("admin-order-filter-pills");
    if (!pills || document.getElementById("ord18-bar")) return;

    const bar = document.createElement("div");
    bar.id = "ord18-bar";
    bar.innerHTML = `
        <div class="ord18-lbl"><i class="fa-regular fa-calendar-days"></i> History (Bangladesh time)</div>
        <div class="ord18-chips">${ORD18_CHIPS.map(function (c) { return `<button type="button" class="ord18-chip" data-d="${c[0]}" data-cnt="0">${c[1]}</button>`; }).join("")}</div>
        <div class="ord18-show" id="ord18-show"></div>
        <div class="ord18-empty" id="ord18-empty">এই সময়ে কোনো অর্ডার নেই।</div>
    `;
    pills.insertAdjacentElement("afterend", bar);

    bar.querySelectorAll(".ord18-chip").forEach(function (b) {
        b.addEventListener("click", function () {
            const k = b.getAttribute("data-d");
            window.__ord18Date = window.__ord18Date === k ? "all" : k;
            if (window.__ord18Date !== "all") currentAdminOrderFilter = "All";
            renderAdminOrdersSection();
        });
    });
}

function ord18Post() {
    const box = document.getElementById("admin-orders-container");
    if (!box) return;
    ord18EnsureUI();

    const raw = safeJsonParse("sw_orders", []);
    const orders = Array.isArray(raw) ? raw.filter(Boolean) : [];
    const byId = new Map(orders.map(function (o) { return [String(o.id), o]; }));
    const now = ord18Now();
    const date = window.__ord18Date || "all";

    /* status pill er number */
    const cnt = { all: orders.length, pending: 0, approved: 0, delivered: 0, rejected: 0 };
    orders.forEach(function (o) {
        const s = normalizeOrderStatus(o.status).toLowerCase();
        if (cnt[s] !== undefined) cnt[s]++;
    });
    document.querySelectorAll("#admin-order-filter-pills .ord-pill-btn").forEach(function (btn) {
        const key = String(btn.innerText || "").trim().toLowerCase();
        if (cnt[key] !== undefined) btn.setAttribute("data-cnt", String(cnt[key]));
        if (date !== "all") btn.classList.remove("active");
    });

    /* history chip er number + active */
    document.querySelectorAll("#ord18-bar .ord18-chip").forEach(function (ch) {
        const k = ch.getAttribute("data-d");
        const n = orders.filter(function (o) { return ord18InRange(ord18Ts(o), k, now); }).length;
        ch.setAttribute("data-cnt", String(n));
        ch.classList.toggle("on", date === k);
    });

    /* card gulo: date filter + serial */
    const cards = Array.prototype.filter.call(box.children, function (c) {
        return c.querySelector && c.querySelector(".order-card-id");
    });
    let shown = 0;
    cards.forEach(function (card) {
        const m = String(card.querySelector(".order-card-id").innerText || "").match(/#\s*(\d+)/);
        const ord = m ? byId.get(m[1]) : null;
        const ts = ord ? ord18Ts(ord) : 0;
        const ok = date === "all" || (ord && ord18InRange(ts, date, now));
        card.style.display = ok ? "" : "none";
        if (!ok) return;
        shown++;

        let head = card.querySelector(":scope > .ord18-headrow");
        if (!head) {
            head = document.createElement("div");
            head.className = "ord18-headrow";
            card.insertBefore(head, card.firstChild);
        }
        const html = `<span class="ord18-no">#${s18Pad(shown)}</span><span class="ord18-day">${escapeHtmlAttr(ord18DayLabel(ts, now))}</span>`;
        if (head.getAttribute("data-h") !== html) {
            head.innerHTML = html;
            head.setAttribute("data-h", html);
        }
    });

    const label = date !== "all" ? ORD18_LABELS[date] : (currentAdminOrderFilter || "All");
    const showEl = document.getElementById("ord18-show");
    if (showEl) showEl.innerHTML = `<b>${s18Pad(shown)}</b> টি অর্ডার দেখাচ্ছে · ${escapeHtmlAttr(label)}`;
    const empty = document.getElementById("ord18-empty");
    if (empty) empty.style.display = (date !== "all" && cards.length > 0 && shown === 0) ? "block" : "none";
}

const __origRenderAdminOrdersSection18 = renderAdminOrdersSection;
renderAdminOrdersSection = function () {
    __origRenderAdminOrdersSection18();
    try { ord18Post(); } catch (e) {}
};

/* Status pill (Pending/Approved/...) chaple date filter bondho, shob shomoyer oi status er order */
const __origSetAdminOrderFilter18 = setAdminOrderFilter;
setAdminOrderFilter = function (filterName, btnEl) {
    window.__ord18Date = "all";
    __origSetAdminOrderFilter18(filterName, btnEl);
};

/* Notun order e thik somoy (createdAt) save */
const __origFinalizeAppOrder18 = finalizeAppOrder;
finalizeAppOrder = function () {
    const before = (safeJsonParse("sw_orders", []) || []).length;
    const result = __origFinalizeAppOrder18.apply(this, arguments);
    try {
        const orders = safeJsonParse("sw_orders", []);
        if (Array.isArray(orders) && orders.length > before && orders[0] && !orders[0].createdAt) {
            orders[0].createdAt = ord18Now();
            safeLocalStorageSet("sw_orders", orders);
        }
    } catch (e) {}
    return result;
};

window.addEventListener("load", function () {
    setTimeout(function () {
        try { pf18Refresh(); } catch (e) {}
        try { ord18Post(); } catch (e) {}
    }, 600);
});
/* =====================================================================
   admin-fixes-19.js  -  Orders section er design thik kora
   script.js er ekdom shesh e, admin-fixes-18.js code er NICHE paste korun.
   Ager kono code muchben na. (Eta 18 er upor nirbhor kore, tai 18 thaka lagbe.)

   Ja ja bodlabe:
   1) All / Pending / Approved / Delivered / Rejected : ek line e 5 ta soman tile,
      upore boro number (koyta order), niche nam
   2) History: ekta card e 4 ta tile (Today / Yesterday / 7 Days / 30 Days)
      upore number, niche nam. Chalu thakle "Show all" button ashbe
   3) "Showing" bar: ekta sundor line e koyta order dekhacche + kon filter
   Serial (#01...) ager moto order card e thakbe.
   ===================================================================== */

(function injectOrderUiStyles19() {
    if (document.getElementById("s19-styles")) return;
    const st = document.createElement("style");
    st.id = "s19-styles";
    st.textContent = `
        /* ---- Status tiles ---- */
        #admin-order-filter-pills { display: grid !important; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; margin-bottom: 10px; }
        #admin-order-filter-pills .ord-pill-btn { display: flex !important; flex-direction: column-reverse; align-items: center; justify-content: center; gap: 2px; min-width: 0; margin: 0 !important; padding: 8px 2px !important; font-size: 0.64rem !important; font-weight: 800 !important; line-height: 1.2; border-radius: 14px !important; white-space: nowrap; text-align: center; }
        #admin-order-filter-pills .ord-pill-btn[data-cnt]::after { content: attr(data-cnt) !important; display: block !important; margin: 0 !important; padding: 0 !important; min-width: 0 !important; background: none !important; font-size: 1.15rem !important; font-weight: 800 !important; line-height: 1.1 !important; }

        /* ---- History card ---- */
        #ord18-bar.ord19-card { background: #fff; border: 1px solid #fbcfe8; border-radius: 18px; padding: 10px; margin: 0 0 4px; box-sizing: border-box; }
        .ord19-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; font-size: 0.78rem; font-weight: 800; color: #9d174d; }
        .ord19-head small { font-weight: 600; color: #94a3b8; margin-left: 4px; }
        .ord19-reset { display: none; border: none; background: #fee2e2; color: #b91c1c; font-size: 0.68rem; font-weight: 800; padding: 4px 10px; border-radius: 999px; cursor: pointer; font-family: inherit; }
        .ord19-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
        .ord19-chip { display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 8px 2px; border: 1px solid #fbcfe8; background: #fff7fb; border-radius: 14px; cursor: pointer; font-family: inherit; min-width: 0; margin: 0; }
        .ord19-chip::after { content: none !important; }
        .ord19-n { font-size: 1.1rem; font-weight: 800; color: #be185d; line-height: 1.1; }
        .ord19-t { font-size: 0.64rem; font-weight: 800; color: #9d174d; white-space: nowrap; }
        .ord19-chip.on { background: linear-gradient(135deg, #d81b7a, #ee4a92); border-color: transparent; box-shadow: 0 4px 10px rgba(216, 27, 122, 0.3); }
        .ord19-chip.on .ord19-n, .ord19-chip.on .ord19-t { color: #fff; }

        /* ---- Showing bar ---- */
        .ord19-showbar { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin: 10px 0; padding: 9px 12px; background: #fff7fb; border: 1px solid #fbcfe8; border-radius: 14px; font-size: 0.82rem; color: #475569; box-sizing: border-box; }
        .ord19-showbar b { font-size: 1rem; color: #be185d; font-weight: 800; }
        .ord19-tag { background: linear-gradient(90deg, #d81b7a, #ee4a92); color: #fff; font-size: 0.7rem; font-weight: 800; padding: 3px 11px; border-radius: 999px; white-space: nowrap; }
    `;
    document.head.appendChild(st);
})();

/* ager ord18EnsureUI er jaygay (function override) */
function ord18EnsureUI() {
    const pills = document.getElementById("admin-order-filter-pills");
    if (!pills || document.getElementById("ord18-bar")) return;

    const bar = document.createElement("div");
    bar.id = "ord18-bar";
    bar.className = "ord19-card";
    const chips = [["today", "Today"], ["yesterday", "Yesterday"], ["7d", "7 Days"], ["30d", "30 Days"]];
    bar.innerHTML = `
        <div class="ord19-head">
            <span><i class="fa-regular fa-calendar-days"></i> History<small>Bangladesh time</small></span>
            <button type="button" class="ord19-reset" id="ord19-reset">Show all ✕</button>
        </div>
        <div class="ord19-grid">
            ${chips.map(function (c) { return `<button type="button" class="ord18-chip ord19-chip" data-d="${c[0]}"><span class="ord19-n">0</span><span class="ord19-t">${c[1]}</span></button>`; }).join("")}
        </div>
    `;
    pills.insertAdjacentElement("afterend", bar);

    const show = document.createElement("div");
    show.id = "ord18-show";
    show.className = "ord19-showbar";
    bar.insertAdjacentElement("afterend", show);

    const empty = document.createElement("div");
    empty.id = "ord18-empty";
    empty.className = "ord18-empty";
    empty.innerText = "এই সময়ে কোনো অর্ডার নেই।";
    show.insertAdjacentElement("afterend", empty);

    bar.querySelectorAll(".ord19-chip").forEach(function (b) {
        b.addEventListener("click", function () {
            const k = b.getAttribute("data-d");
            window.__ord18Date = window.__ord18Date === k ? "all" : k;
            if (window.__ord18Date !== "all") currentAdminOrderFilter = "All";
            renderAdminOrdersSection();
        });
    });
    document.getElementById("ord19-reset").addEventListener("click", function () {
        window.__ord18Date = "all";
        renderAdminOrdersSection();
    });
}

/* ager ord18Post er jaygay (function override) */
function ord18Post() {
    const box = document.getElementById("admin-orders-container");
    if (!box) return;
    ord18EnsureUI();

    const raw = safeJsonParse("sw_orders", []);
    const orders = Array.isArray(raw) ? raw.filter(Boolean) : [];
    const byId = new Map(orders.map(function (o) { return [String(o.id), o]; }));
    const now = ord18Now();
    const date = window.__ord18Date || "all";

    /* status tile er number */
    const cnt = { all: orders.length, pending: 0, approved: 0, delivered: 0, rejected: 0 };
    orders.forEach(function (o) {
        const s = normalizeOrderStatus(o.status).toLowerCase();
        if (cnt[s] !== undefined) cnt[s]++;
    });
    document.querySelectorAll("#admin-order-filter-pills .ord-pill-btn").forEach(function (btn) {
        const key = String(btn.innerText || "").trim().toLowerCase();
        if (cnt[key] !== undefined) btn.setAttribute("data-cnt", String(cnt[key]));
        if (date !== "all") btn.classList.remove("active");
    });

    /* history tile er number + active */
    document.querySelectorAll("#ord18-bar .ord19-chip").forEach(function (ch) {
        const k = ch.getAttribute("data-d");
        const n = orders.filter(function (o) { return ord18InRange(ord18Ts(o), k, now); }).length;
        const nEl = ch.querySelector(".ord19-n");
        if (nEl) nEl.innerText = String(n);
        ch.classList.toggle("on", date === k);
    });
    const reset = document.getElementById("ord19-reset");
    if (reset) reset.style.display = date !== "all" ? "inline-block" : "none";

    /* card gulo: date filter + serial */
    const cards = Array.prototype.filter.call(box.children, function (c) {
        return c.querySelector && c.querySelector(".order-card-id");
    });
    let shown = 0;
    cards.forEach(function (card) {
        const m = String(card.querySelector(".order-card-id").innerText || "").match(/#\s*(\d+)/);
        const ord = m ? byId.get(m[1]) : null;
        const ts = ord ? ord18Ts(ord) : 0;
        const ok = date === "all" || (ord && ord18InRange(ts, date, now));
        card.style.display = ok ? "" : "none";
        if (!ok) return;
        shown++;

        let head = card.querySelector(":scope > .ord18-headrow");
        if (!head) {
            head = document.createElement("div");
            head.className = "ord18-headrow";
            card.insertBefore(head, card.firstChild);
        }
        const html = `<span class="ord18-no">#${s18Pad(shown)}</span><span class="ord18-day">${escapeHtmlAttr(ord18DayLabel(ts, now))}</span>`;
        if (head.getAttribute("data-h") !== html) {
            head.innerHTML = html;
            head.setAttribute("data-h", html);
        }
    });

    const label = date !== "all" ? ORD18_LABELS[date] : (currentAdminOrderFilter || "All");
    const showEl = document.getElementById("ord18-show");
    if (showEl) {
        showEl.innerHTML = `<span><b>${s18Pad(shown)}</b> orders showing</span><span class="ord19-tag">${escapeHtmlAttr(label)}</span>`;
    }
    const empty = document.getElementById("ord18-empty");
    if (empty) empty.style.display = (date !== "all" && cards.length > 0 && shown === 0) ? "block" : "none";
}

window.addEventListener("load", function () {
    setTimeout(function () {
        try { renderAdminOrdersSection(); } catch (e) {}
    }, 700);
});
/* =====================================================================
   admin-fixes-20.js  -  Categories page: ছবি admin er moto GOL frame e
   script.js er ekdom shesh e, ager shob patch er NICHE paste korun.
   Ager kono code muchben na. Shudhu CSS, kono function bodlay na.

   Ager bug: admin e ছবি gol frame e shajaleo homepage er "সব ক্যাটাগরি" page e
   ছবি choukona/lomba ghor e boshto, tai dui pashe faka dora thakto.
   Ekhon: admin er moto gol frame, ar admin e jemon zoom/left-right/up-down
   korechen, hubohu temoni dekhabe.
   ===================================================================== */
(function injectCategoryCircle20() {
    if (document.getElementById("cat-circle-20")) return;
    const st = document.createElement("style");
    st.id = "cat-circle-20";
    st.textContent = `
        #all-categories-grid-cards .cat-card-thumb-box {
            width: 100% !important;
            height: auto !important;
            aspect-ratio: 1 / 1;
            margin: 0 auto 10px !important;
            border-radius: 50% !important;
            overflow: hidden !important;
            border: 3px solid #fbcfe8;
            box-sizing: border-box;
            padding: 0 !important;
            position: relative;
        }
        #all-categories-grid-cards .cat-card-thumb-box img {
            width: 100% !important;
            height: 100% !important;
            max-width: none !important;
            object-fit: cover !important;
            display: block;
        }
    `;
    document.head.appendChild(st);
})();
/* =====================================================================
   admin-fixes-21.js  -  Brands page header + Brands menu icon
   script.js er ekdom shesh e, ager shob patch er NICHE paste korun.
   Ager kono code muchben na. index.html e kono change lagbe na.

   Ja ja bodlabe:
   1) Niche menu te "Brands" er "C" icon er jaygay dokan (store) icon
   2) Brands page er upor er hero card: notun design (mukut watermark, ring,
      2 ta alada chip: koyta brand + koyta ponno)
   3) 100% Original / Fast Delivery / Secure Payment / Support 24/7:
      ek line e 4 ta soman ghor, proti ta te gol icon
   Baki kichu bodlay na.
   ===================================================================== */

(function injectBrandHeaderStyles21() {
    if (document.getElementById("bh21-styles")) return;
    const st = document.createElement("style");
    st.id = "bh21-styles";
    st.textContent = `
        /* ---- Hero card ---- */
        #brand-view .brand-hero-showcase { position: relative !important; overflow: hidden !important; border-radius: 20px !important; padding: 18px 16px 16px !important; background: linear-gradient(135deg, #fff3f9 0%, #ffd3e7 100%) !important; border: 1px solid #f9c4dc !important; box-sizing: border-box; }
        #brand-view .brand-hero-showcase::before { content: "\\f521" !important; font-family: "Font Awesome 6 Free" !important; font-weight: 900 !important; position: absolute !important; right: -6px !important; top: -8px !important; left: auto !important; bottom: auto !important; width: auto !important; height: auto !important; font-size: 96px !important; line-height: 1 !important; color: #e83e8c !important; opacity: 0.12 !important; transform: rotate(14deg) !important; background: none !important; pointer-events: none; }
        #brand-view .brand-hero-showcase::after { content: "" !important; position: absolute !important; right: 26px !important; bottom: -34px !important; left: auto !important; top: auto !important; width: 96px !important; height: 96px !important; border-radius: 50% !important; border: 14px solid rgba(232, 62, 140, 0.1) !important; background: none !important; pointer-events: none; }
        #brand-view .brand-hero-showcase > * { position: relative; z-index: 1; }

        #brand-view .brand-hero-kicker { display: flex !important; align-items: center; gap: 8px; font-size: 0.7rem !important; font-weight: 800 !important; letter-spacing: 1.4px !important; color: #b0155f !important; }
        #brand-view .brand-hero-kicker::before { content: ""; width: 22px; height: 2px; border-radius: 2px; background: #d81b7a; flex-shrink: 0; }
        #brand-view .brand-hero-heading { font-size: 1.45rem !important; line-height: 1.2 !important; margin: 8px 0 6px !important; color: #3b0f2b !important; font-weight: 800 !important; }
        #brand-view .brand-hero-heading span { color: #d81b7a !important; }
        #brand-view .brand-hero-sub { font-size: 0.82rem !important; line-height: 1.5; color: #6b3a55 !important; margin: 0 0 12px !important; }

        /* count chips (pill container) */
        #brand-view #brand-hero-count-pill { display: flex !important; flex-wrap: wrap; gap: 8px; background: none !important; border: none !important; box-shadow: none !important; padding: 0 !important; margin: 0 !important; }
        .bh21-chip { display: inline-flex; align-items: center; gap: 6px; background: #fff; border: 1px solid #f4bcd6; border-radius: 999px; padding: 6px 12px; font-size: 0.76rem; font-weight: 800; color: #9d174d; }
        .bh21-chip i { color: #d81b7a; font-size: 0.85rem; }

        /* ---- Trust strip: 4 soman ghor ---- */
        #brand-view .brand-trust-strip { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 6px !important; background: none !important; border: none !important; box-shadow: none !important; padding: 0 !important; margin: 10px 0 0 !important; }
        #brand-view .brand-trust-item { display: flex !important; flex-direction: column !important; align-items: center !important; justify-content: flex-start !important; gap: 6px !important; text-align: center; background: #fff !important; border: 1px solid #f1e4ea !important; border-radius: 14px !important; padding: 10px 4px 8px !important; min-width: 0; box-shadow: none !important; }
        #brand-view .brand-trust-item i { width: 34px; height: 34px; border-radius: 50%; display: flex !important; align-items: center; justify-content: center; background: #fde7f1; color: #d81b7a !important; font-size: 0.95rem !important; margin: 0 !important; }
        #brand-view .brand-trust-item span { font-size: 0.68rem !important; font-weight: 700 !important; line-height: 1.25 !important; color: #0f172a; }
    `;
    document.head.appendChild(st);
})();

/* 1) Niche menu: "Brands" icon = dokan (store) */
function applyBrandNavIcon21() {
    const icon = document.querySelector("#nav-brand i");
    if (icon) icon.className = "fa-solid fa-store";
}
applyBrandNavIcon21();
window.addEventListener("load", applyBrandNavIcon21);

/* 2) Hero count: 2 ta alada chip */
function applyBrandChips21() {
    const pill = document.getElementById("brand-hero-count-pill");
    if (!pill) return;
    const brandCount = (Array.isArray(brands) ? brands : []).filter(function (b) {
        const n = getBrandName(b);
        return n && n !== "সব ব্র্যান্ড";
    }).length;
    const prodCount = Array.isArray(allProducts) ? allProducts.length : 0;
    pill.innerHTML =
        `<span class="bh21-chip"><i class="fa-solid fa-award"></i>${brandCount}টি প্রিমিয়াম ব্র্যান্ড</span>` +
        `<span class="bh21-chip"><i class="fa-solid fa-box"></i>${prodCount}টি পণ্য</span>`;
}

const __origRenderBrandsUI21 = renderBrandsUI;
renderBrandsUI = function () {
    __origRenderBrandsUI21.apply(this, arguments);
    try { applyBrandChips21(); } catch (e) {}
};

window.addEventListener("load", function () {
    setTimeout(function () { try { applyBrandChips21(); } catch (e) {} }, 300);
});
/* Brands menu icon = tags (ট্যাগ) */
(function () {
    function setBrandIcon() {
        var i = document.querySelector("#nav-brand i");
        if (i) i.className = "fa-solid fa-tags";
    }
    setBrandIcon();
    window.addEventListener("load", function () {
        setBrandIcon();
        setTimeout(setBrandIcon, 100);
    });
})();
/* =====================================================================
   admin-fixes-22.js
   1) Publish hang + notification fix (loading + success/error popup)
   2) Product e joto khushi extra picture
   3) Product details: swipe slider + "2 / 5" counter + thumbnail + fullscreen viewer
   4) Phone back button: site theke ber na hoye age-r page e jabe
   5) "XX টি পণ্য" er jaygay Sort icon (Latest / Price low-high / high-low)
   ===================================================================== */
(function () {
    function $(id) { return document.getElementById(id); }
    function esc(s) { return escapeHtmlAttr(s); }

    /* ---------------- Styles ---------------- */
    const st = document.createElement("style");
    st.id = "s22-styles";
    st.textContent = `
        /* loading */
        #pg22-loading { position: fixed; inset: 0; z-index: 100002; background: rgba(15,23,42,.55); display: none; align-items: center; justify-content: center; flex-direction: column; gap: 12px; color: #fff; font-weight: 800; font-size: .95rem; }
        #pg22-loading.show { display: flex; }
        .pg22-spin { width: 46px; height: 46px; border-radius: 50%; border: 5px solid rgba(255,255,255,.3); border-top-color: #ff7ab8; animation: pg22spin .8s linear infinite; }
        @keyframes pg22spin { to { transform: rotate(360deg); } }

        /* admin extra images */
        #pg22-extra { margin: 12px 0; padding: 12px; background: #fff7fb; border: 1px dashed #f472b6; border-radius: 14px; box-sizing: border-box; }
        .pg22-title { font-size: .84rem; font-weight: 800; color: #9d174d; margin-bottom: 4px; }
        .pg22-sub { font-size: .72rem; color: #64748b; margin-bottom: 10px; line-height: 1.5; }
        .pg22-row { display: flex; gap: 6px; align-items: center; margin-bottom: 8px; }
        .pg22-row .pg22-no { width: 22px; height: 22px; border-radius: 50%; background: #fce7f3; color: #be185d; font-size: .68rem; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .pg22-row input[type=text] { flex: 1; min-width: 0; padding: 9px 10px; border: 1px solid #f9a8d4; border-radius: 10px; font-size: .8rem; background: #fff; font-family: inherit; }
        .pg22-row img { width: 38px; height: 38px; object-fit: cover; border-radius: 8px; border: 1px solid #fbcfe8; display: none; flex-shrink: 0; }
        .pg22-x { width: 30px; height: 30px; border: none; border-radius: 50%; background: #fee2e2; color: #b91c1c; font-weight: 800; cursor: pointer; flex-shrink: 0; }
        .pg22-btns { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
        .pg22-btns button, .pg22-btns label { border: none; cursor: pointer; background: linear-gradient(90deg,#d81b7a,#ee4a92); color: #fff; font-weight: 800; font-size: .76rem; padding: 9px 14px; border-radius: 999px; font-family: inherit; }
        .pg22-btns label { background: #0f172a; }

        /* gallery */
        #pg22-counter { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,.68); color: #fff; font-size: .76rem; font-weight: 800; padding: 4px 12px; border-radius: 999px; pointer-events: none; font-variant-numeric: tabular-nums; }
        .pg22-nav { position: absolute; top: 50%; transform: translateY(-50%); z-index: 5; width: 34px; height: 34px; border-radius: 50%; border: 1px solid #fbcfe8; background: rgba(255,255,255,.88); color: #be185d; font-size: .85rem; cursor: pointer; display: flex; align-items: center; justify-content: center; padding: 0; }
        .pg22-prev { left: 8px; } .pg22-next { right: 8px; }
        #det-thumb-strip { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
        #det-thumb-strip::-webkit-scrollbar { display: none; }
        #det-thumb-strip .thumb-item { flex: 0 0 auto; }
        #det-thumb-strip .thumb-item.active { outline: 2px solid #d81b7a; outline-offset: 1px; }

        /* lightbox */
        #pg-lightbox { position: fixed; inset: 0; z-index: 100050; background: #000; display: none; flex-direction: column; }
        #pg-lightbox.open { display: flex; }
        .lb22-top { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; color: #fff; font-weight: 800; }
        .lb22-close { width: 38px; height: 38px; border-radius: 50%; border: none; background: rgba(255,255,255,.18); color: #fff; font-size: 1.1rem; cursor: pointer; }
        .lb22-stage { flex: 1; min-height: 0; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; touch-action: pan-y; }
        .lb22-stage img { max-width: 100%; max-height: 100%; object-fit: contain; user-select: none; -webkit-user-drag: none; }
        .lb22-thumbs { display: flex; gap: 8px; overflow-x: auto; padding: 10px 12px 14px; scrollbar-width: none; justify-content: flex-start; }
        .lb22-thumbs::-webkit-scrollbar { display: none; }
        .lb22-thumbs img { width: 54px; height: 54px; flex: 0 0 auto; object-fit: cover; border-radius: 10px; opacity: .5; border: 2px solid transparent; }
        .lb22-thumbs img.on { opacity: 1; border-color: #ff7ab8; }

        /* sort */
        #sort-btn22 { position: relative; width: 40px; height: 40px; border-radius: 50%; border: 1.5px solid #f9a8d4; background: #fff0f7; color: #be185d; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; flex-shrink: 0; }
        #sort-btn22 .sdot { position: absolute; top: 5px; right: 5px; width: 9px; height: 9px; border-radius: 50%; background: #d81b7a; border: 2px solid #fff; display: none; }
        #sort-btn22.on .sdot { display: block; }
        #sort-ov22 { position: fixed; inset: 0; z-index: 100040; background: rgba(0,0,0,.5); display: none; align-items: flex-end; justify-content: center; }
        #sort-ov22.open { display: flex; }
        .sort22-sheet { width: 100%; max-width: 520px; background: #ededf3; border-radius: 26px 26px 0 0; padding: 6px 0 14px; animation: sort22up .22s ease-out; }
        @keyframes sort22up { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .sort22-grab { width: 42px; height: 4px; border-radius: 4px; background: #c4c4cf; margin: 8px auto 6px; }
        .sort22-row { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; border-bottom: 1px solid #dcdce5; font-size: 1.05rem; color: #1f2937; cursor: pointer; }
        .sort22-row:last-child { border-bottom: none; }
        .sort22-radio { width: 26px; height: 26px; border-radius: 50%; border: 2px solid #555; box-sizing: border-box; display: flex; align-items: center; justify-content: center; }
        .sort22-row.on .sort22-radio { border-color: #4a63a8; }
        .sort22-row.on .sort22-radio::after { content: ""; width: 14px; height: 14px; border-radius: 50%; background: #4a63a8; }
    `;
    document.head.appendChild(st);

    /* =================================================================
       1) PUBLISH FIX + unlimited pictures
       ================================================================= */
    function readCompressed(file, maxDim, q) {
        return new Promise(function (res, rej) {
            const r = new FileReader();
            r.onerror = rej;
            r.onload = function (e) {
                const im = new Image();
                im.onerror = rej;
                im.onload = function () {
                    let w = im.width, h = im.height;
                    if (w > maxDim || h > maxDim) {
                        if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
                        else { w = Math.round(w * maxDim / h); h = maxDim; }
                    }
                    const c = document.createElement("canvas");
                    c.width = w; c.height = h;
                    c.getContext("2d").drawImage(im, 0, 0, w, h);
                    res(c.toDataURL("image/jpeg", q));
                };
                im.src = e.target.result;
            };
            r.readAsDataURL(file);
        });
    }

    function renumberRows() {
        document.querySelectorAll("#pg22-rows .pg22-row").forEach(function (r, i) {
            const n = r.querySelector(".pg22-no");
            if (n) n.textContent = String(i + 4);
        });
        const c = $("pg22-count");
        if (c) c.textContent = String(document.querySelectorAll("#pg22-rows .pg22-row").length);
    }

    function addExtraRow(value) {
        const rows = $("pg22-rows");
        if (!rows) return;
        const row = document.createElement("div");
        row.className = "pg22-row";
        row.innerHTML = `<span class="pg22-no"></span><input type="text" class="pg22-url" placeholder="ছবির লিংক (URL)"><img alt=""><button type="button" class="pg22-x" aria-label="Remove">✕</button>`;
        const inp = row.querySelector("input");
        const prev = row.querySelector("img");
        const upd = function () {
            const v = inp.value.trim();
            if (v) { prev.src = v; prev.style.display = "block"; } else { prev.style.display = "none"; }
        };
        inp.addEventListener("input", upd);
        row.querySelector(".pg22-x").addEventListener("click", function () { row.remove(); renumberRows(); });
        if (value) { inp.value = value; upd(); }
        rows.appendChild(row);
        renumberRows();
    }

    function ensureExtraImgBox() {
        if ($("pg22-extra")) return;
        const d = $("ap-desc");
        if (!d) return;
        const holder = d.closest(".form-group, .input-group, .prod-field") || d.parentElement;
        if (!holder || !holder.parentNode) return;
        const box = document.createElement("div");
        box.id = "pg22-extra";
        box.innerHTML = `
            <div class="pg22-title"><i class="fa-solid fa-images"></i> আরও ছবি যোগ করুন (যতগুলো খুশি) — এখন: <span id="pg22-count">0</span> টি</div>
            <div class="pg22-sub">উপরের ৩টি ছাড়াও যত ইচ্ছা ছবি দিতে পারবেন। কাস্টমার ছবিতে swipe করে সব ছবি দেখবে।</div>
            <div id="pg22-rows"></div>
            <div class="pg22-btns">
                <button type="button" id="pg22-add">+ ছবির লিংক</button>
                <label for="pg22-multi">🖼 Gallery থেকে অনেক ছবি</label>
                <input type="file" id="pg22-multi" accept="image/*" multiple style="display:none;">
            </div>`;
        holder.parentNode.insertBefore(box, holder);
        $("pg22-add").addEventListener("click", function () { addExtraRow(""); });
        $("pg22-multi").addEventListener("change", async function (e) {
            const files = Array.from(e.target.files || []);
            e.target.value = "";
            if (!files.length) return;
            showLoading("ছবি প্রসেস হচ্ছে...");
            try {
                for (const f of files) {
                    if (!f.type.startsWith("image/")) continue;
                    try { addExtraRow(await readCompressed(f, 800, 0.78)); } catch (er) {}
                }
            } finally { hideLoading(); }
        });
    }

    function showLoading(msg) {
        let el = $("pg22-loading");
        if (!el) {
            el = document.createElement("div");
            el.id = "pg22-loading";
            document.body.appendChild(el);
        }
        el.innerHTML = `<div class="pg22-spin"></div><div>${esc(msg || "অপেক্ষা করুন...")}</div>`;
        el.classList.add("show");
    }
    function hideLoading() { const el = $("pg22-loading"); if (el) el.classList.remove("show"); }

    function safeModal(t, m, cb, isErr) {
        try { showSuccessModal(t, m, cb || null, Boolean(isErr)); }
        catch (e) { try { alert(t + "\n" + m); } catch (x) {} }
    }

    let publishing = false;
    window.addNewProductByAdmin = function () {
        if (publishing) return;
        const g = function (id) { const e = $(id); return e ? String(e.value || "").trim() : ""; };
        const name = g("ap-name");
        const price = Number(g("ap-price"));
        const img = g("ap-img");
        if (!name || !price || !img) {
            safeModal("ত্রুটি!", "প্রোডাক্টের নাম, দাম এবং প্রথম ছবি আবশ্যক!", null, true);
            return;
        }

        publishing = true;
        const btn = document.querySelector('[onclick*="addNewProductByAdmin"]');
        const btnHtml = btn ? btn.innerHTML : "";
        if (btn) { btn.disabled = true; btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> প্রকাশ হচ্ছে...`; }
        showLoading("প্রোডাক্ট পাবলিশ হচ্ছে...");

        setTimeout(function () {
            let added = false;
            try {
                const extras = Array.from(document.querySelectorAll("#pg22-rows .pg22-url")).map(function (i) { return i.value.trim(); }).filter(Boolean);
                const base = [g("ap-img"), g("ap-img2"), g("ap-img3")];
                const images = base.concat(extras).filter(Boolean);
                const chk = $("ap-is-new") || $("ap-isnew");
                const flatEl = $("ap-discount-flat") || $("ap-flat-tk");
                const pctEl = $("ap-discount-pct");

                const newProd = {
                    id: Date.now(),
                    name: name,
                    titleStyle: normalizeTitleStyleKey(g("ap-title-style") || "normal"),
                    brand: g("ap-brand-select"),
                    category: g("ap-cat"),
                    price: price,
                    discountPercent: pctEl ? getDiscountPercent({ discountPercent: pctEl.value }) : 0,
                    flatDiscountTk: flatEl ? getFlatDiscountTk({ flatDiscountTk: flatEl.value }) : 0,
                    cost: Number(g("ap-cost")) || 0,
                    stock: g("ap-stock") || "Available",
                    isNew: Boolean(chk && chk.checked),
                    img: images[0],
                    img2: images[1] || "",
                    img3: images[2] || "",
                    images: images,
                    description: g("ap-desc")
                };

                allProducts.unshift(newProd);
                added = true;
                if (!safeLocalStorageSet("sw_products", allProducts)) {
                    allProducts.shift();
                    added = false;
                    throw new Error("STORAGE_FULL");
                }
                brands = normalizeBrandsArray(brands, allProducts);
                safeLocalStorageSet("sw_brands", brands);

                /* form reset */
                ["ap-name", "ap-price", "ap-discount-pct", "ap-discount-flat", "ap-flat-tk", "ap-cost", "ap-img", "ap-img2", "ap-img3", "ap-desc"].forEach(function (id) { const e = $(id); if (e) e.value = ""; });
                const ts = $("ap-title-style"); if (ts) ts.value = "normal";
                if (chk) chk.checked = false;
                ["ap-img-preview", "ap-img2-preview", "ap-img3-preview", "prev-ap-img1", "prev-ap-img2", "prev-ap-img3"].forEach(function (id) { const e = $(id); if (e) { e.src = ""; e.style.display = "none"; } });
                ["ap-img-file", "ap-img2-file", "ap-img3-file"].forEach(function (id) { const e = $(id); if (e) e.value = ""; });
                const rows = $("pg22-rows"); if (rows) rows.innerHTML = "";
                renumberRows();
                const stock = $("ap-stock"); if (stock) stock.value = "Available";
                document.querySelectorAll(".p-status-pill").forEach(function (b, i) { b.classList.toggle("active", i === 0); });

                currentCategory = "সব";
                currentBrand = "সব ব্র্যান্ড";
                refreshAllStoreViewsAfterSync();

                hideLoading();
                safeModal("অভিনন্দন!", `প্রোডাক্ট সফলভাবে পাবলিশ হয়েছে! (মোট ${images.length}টি ছবি)`);
            } catch (err) {
                hideLoading();
                const full = err && err.message === "STORAGE_FULL";
                safeModal("পাবলিশ হয়নি!", full
                    ? "ছবির সাইজ বেশি হয়ে মেমোরি ভরে গেছে। Gallery থেকে ছবি না দিয়ে ছবির লিংক (URL) ব্যবহার করুন, অথবা ছবির সংখ্যা কমান।"
                    : "কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন। (" + ((err && err.message) || "error") + ")", null, true);
            } finally {
                publishing = false;
                if (btn) { btn.disabled = false; btn.innerHTML = btnHtml; }
            }
        }, 80);
    };

    /* =================================================================
       2) PRODUCT DETAILS: swipe slider + counter + thumbs + fullscreen
       ================================================================= */
    const G = { imgs: [], i: 0, bound: false, lastTouch: 0 };

    function imagesOf(p) {
        let a = Array.isArray(p.images) ? p.images.filter(Boolean) : [];
        if (!a.length) a = [p.img, p.img2, p.img3].filter(Boolean);
        return a;
    }

    function updateThumbs() {
        const strip = $("det-thumb-strip");
        if (!strip) return;
        strip.querySelectorAll(".thumb-item").forEach(function (t, i) {
            t.classList.toggle("active", i === G.i);
            if (i === G.i) {
                const left = t.offsetLeft - (strip.clientWidth - t.clientWidth) / 2;
                try { strip.scrollTo({ left: left, behavior: "smooth" }); } catch (e) { strip.scrollLeft = left; }
            }
        });
    }

    function goTo(i, dir) {
        const n = G.imgs.length;
        if (!n) return;
        G.i = ((i % n) + n) % n;
        const main = $("det-main-img");
        if (main) {
            main.style.transition = "none";
            main.style.transform = dir ? `translateX(${dir * 45}px)` : "";
            main.style.opacity = dir ? "0.2" : "1";
            main.src = G.imgs[G.i];
            void main.offsetWidth;
            main.style.transition = "transform .25s ease, opacity .25s ease";
            main.style.transform = "";
            main.style.opacity = "1";
        }
        const c = $("pg22-counter");
        if (c) c.textContent = `${G.i + 1} / ${n}`;
        updateThumbs();
    }

    function setupGallery(prod) {
        const main = $("det-main-img");
        const strip = $("det-thumb-strip");
        if (!main || !strip || !prod) return;
        G.imgs = imagesOf(prod);
        G.i = 0;
        const wrap = main.parentElement;
        wrap.style.position = "relative";
        wrap.style.overflow = "hidden";
        wrap.style.touchAction = "pan-y";
        main.draggable = false;
        main.style.transform = "";
        main.style.opacity = "1";

        strip.innerHTML = "";
        G.imgs.forEach(function (u, i) {
            const d = document.createElement("div");
            d.className = "thumb-item" + (i === 0 ? " active" : "");
            d.innerHTML = `<img src="${esc(u)}" alt="Thumb" draggable="false">`;
            d.addEventListener("click", function () { goTo(i, i > G.i ? 1 : -1); });
            strip.appendChild(d);
        });
        strip.style.display = G.imgs.length > 1 ? "flex" : "none";

        let counter = $("pg22-counter");
        if (!counter) {
            counter = document.createElement("div");
            counter.id = "pg22-counter";
            wrap.appendChild(counter);
        }
        counter.textContent = `1 / ${G.imgs.length}`;
        counter.style.display = G.imgs.length > 1 ? "block" : "none";

        if (!$("pg22-prev")) {
            const p = document.createElement("button");
            p.id = "pg22-prev"; p.type = "button"; p.className = "pg22-nav pg22-prev"; p.innerHTML = "❮";
            const n = document.createElement("button");
            n.id = "pg22-next"; n.type = "button"; n.className = "pg22-nav pg22-next"; n.innerHTML = "❯";
            p.addEventListener("click", function (e) { e.stopPropagation(); goTo(G.i - 1, -1); });
            n.addEventListener("click", function (e) { e.stopPropagation(); goTo(G.i + 1, 1); });
            wrap.appendChild(p); wrap.appendChild(n);
        }
        const show = G.imgs.length > 1 ? "flex" : "none";
        $("pg22-prev").style.display = show;
        $("pg22-next").style.display = show;

        if (!G.bound) {
            G.bound = true;
            let sx = 0, sy = 0, dx = 0, drag = false, moved = false;
            wrap.addEventListener("touchstart", function (e) {
                if (e.target.closest(".pg22-nav")) return;
                const t = e.touches[0];
                sx = t.clientX; sy = t.clientY; dx = 0; drag = true; moved = false;
                $("det-main-img").style.transition = "none";
            }, { passive: true });
            wrap.addEventListener("touchmove", function (e) {
                if (!drag) return;
                const t = e.touches[0];
                dx = t.clientX - sx;
                const dy = t.clientY - sy;
                if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 6) {
                    moved = true;
                    if (G.imgs.length > 1) $("det-main-img").style.transform = `translateX(${dx}px)`;
                }
            }, { passive: true });
            wrap.addEventListener("touchend", function () {
                if (!drag) return;
                drag = false;
                G.lastTouch = Date.now();
                const m = $("det-main-img");
                m.style.transition = "transform .2s ease";
                if (moved && Math.abs(dx) > 50 && G.imgs.length > 1) {
                    goTo(G.i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
                } else {
                    m.style.transform = "";
                    if (!moved) openLightbox(G.i);
                }
            });
            wrap.addEventListener("click", function (e) {
                if (e.target.closest(".pg22-nav")) return;
                if (Date.now() - G.lastTouch < 600) return;
                openLightbox(G.i);
            });
        }
    }

    const __origOpenProductDetails22 = window.openProductDetails;
    window.openProductDetails = function (id) {
        __origOpenProductDetails22(id);
        try {
            const prod = allProducts.find(function (p) { return p.id === id; });
            setupGallery(prod);
        } catch (e) {}
    };

    /* ---- Fullscreen viewer ---- */
    function lbShow(i, dir) {
        const n = G.imgs.length;
        if (!n) return;
        G.i = ((i % n) + n) % n;
        const img = $("lb22-img");
        img.style.transition = "none";
        img.style.transform = dir ? `translateX(${dir * 50}px)` : "";
        img.style.opacity = dir ? "0.2" : "1";
        img.src = G.imgs[G.i];
        void img.offsetWidth;
        img.style.transition = "transform .25s ease, opacity .25s ease";
        img.style.transform = "";
        img.style.opacity = "1";
        $("lb22-count").textContent = `${G.i + 1} / ${n}`;
        const th = $("lb22-thumbs");
        th.querySelectorAll("img").forEach(function (t, k) {
            t.classList.toggle("on", k === G.i);
            if (k === G.i) {
                const left = t.offsetLeft - (th.clientWidth - t.clientWidth) / 2;
                try { th.scrollTo({ left: left, behavior: "smooth" }); } catch (e) { th.scrollLeft = left; }
            }
        });
    }

    function ensureLightbox() {
        if ($("pg-lightbox")) return;
        const ov = document.createElement("div");
        ov.id = "pg-lightbox";
        ov.innerHTML = `
            <div class="lb22-top"><span id="lb22-count">1 / 1</span><button type="button" class="lb22-close" id="lb22-close">✕</button></div>
            <div class="lb22-stage" id="lb22-stage">
                <button type="button" class="pg22-nav pg22-prev" id="lb22-prev">❮</button>
                <img id="lb22-img" alt="" draggable="false">
                <button type="button" class="pg22-nav pg22-next" id="lb22-next">❯</button>
            </div>
            <div class="lb22-thumbs" id="lb22-thumbs"></div>`;
        document.body.appendChild(ov);
        $("lb22-close").addEventListener("click", closeLightbox);
        $("lb22-prev").addEventListener("click", function () { lbShow(G.i - 1, -1); });
        $("lb22-next").addEventListener("click", function () { lbShow(G.i + 1, 1); });
        const stage = $("lb22-stage");
        let sx = 0, dx = 0, drag = false;
        stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; dx = 0; drag = true; $("lb22-img").style.transition = "none"; }, { passive: true });
        stage.addEventListener("touchmove", function (e) { if (!drag) return; dx = e.touches[0].clientX - sx; $("lb22-img").style.transform = `translateX(${dx}px)`; }, { passive: true });
        stage.addEventListener("touchend", function () {
            if (!drag) return; drag = false;
            const im = $("lb22-img");
            im.style.transition = "transform .2s ease";
            if (Math.abs(dx) > 50 && G.imgs.length > 1) lbShow(G.i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
            else im.style.transform = "";
        });
    }

    function openLightbox(i) {
        if (!G.imgs.length) return;
        ensureLightbox();
        const th = $("lb22-thumbs");
        th.innerHTML = G.imgs.map(function (u, k) { return `<img src="${esc(u)}" data-k="${k}" alt="">`; }).join("");
        th.querySelectorAll("img").forEach(function (t) {
            t.addEventListener("click", function () { const k = Number(t.getAttribute("data-k")); lbShow(k, k > G.i ? 1 : -1); });
        });
        const multi = G.imgs.length > 1;
        $("lb22-prev").style.display = multi ? "flex" : "none";
        $("lb22-next").style.display = multi ? "flex" : "none";
        th.style.display = multi ? "flex" : "none";
        $("pg-lightbox").classList.add("open");
        lbShow(i, 0);
    }

    function closeLightbox() {
        const ov = $("pg-lightbox");
        if (ov) ov.classList.remove("open");
        goTo(G.i, 0);
    }

    /* =================================================================
       3) PHONE BACK BUTTON
       ================================================================= */
    let curView = "shop-view";
    let noPush = false;

    const __origSVV22 = window.setViewVisibility;
    window.setViewVisibility = function (id) {
        __origSVV22(id);
        if (!noPush && id !== curView) {
            try { history.pushState({ sw: 1, v: id }, ""); } catch (e) {}
        }
        curView = id;
    };

    function closeTopOverlay() {
        const m = $("custom-success-modal");
        if (m && m.classList.contains("active")) { closeSuccessModal(); return true; }
        const lb = $("pg-lightbox");
        if (lb && lb.classList.contains("open")) { closeLightbox(); return true; }
        const so = $("sort-ov22");
        if (so && so.classList.contains("open")) { so.classList.remove("open"); return true; }
        const od = $("user-order-details-modal");
        if (od && od.style.display === "flex") { closeUserOrderDetailsModal(); return true; }
        const np = $("nbp-panel");
        if (np && np.classList.contains("open")) { closeNotifPanel(); return true; }
        const cs = $("cart-sidebar");
        if (cs && cs.classList.contains("active")) { cs.classList.remove("active"); return true; }
        const dr = $("mobile-menu-drawer");
        if (dr && dr.classList.contains("active")) { closeDrawerIfOpen(); return true; }
        const ad = $("inline-admin-dashboard");
        if (ad && ad.style.display === "flex") { closeInlineAdmin(); return true; }
        return false;
    }

    function showViewNoPush(target) {
        noPush = true;
        try {
            if (target === "shop-view") showShopView();
            else if (target === "account-view") showAccountView();
            else if (target === "brand-view") showBrandGridView();
            else if (target === "categories-view") showAllCategoriesView();
            else window.setViewVisibility(target);
        } catch (e) {
            try { window.setViewVisibility(target); } catch (x) {}
        } finally { noPush = false; }
        curView = target;
    }

    window.addEventListener("popstate", function (e) {
        const s = e.state;
        if (!s || !s.sw) return;
        if (closeTopOverlay()) {
            try { history.pushState({ sw: 1, v: curView }, ""); } catch (x) {}
            return;
        }
        if (s.base) { history.back(); return; }
        const t = s.v || "shop-view";
        if (t !== curView) showViewNoPush(t);
    });

    window.addEventListener("load", function () {
        try {
            history.replaceState({ sw: 1, base: 1 }, "");
            history.pushState({ sw: 1, v: "shop-view" }, "");
        } catch (e) {}
    });

    /* =================================================================
       4) SORT (icon + bottom sheet)
       ================================================================= */
    window.__sort22 = "latest";

    function sortList(list) {
        const a = Array.isArray(list) ? list.slice() : [];
        if (window.__sort22 === "low") a.sort(function (x, y) { return getEffectiveUnitPrice(x) - getEffectiveUnitPrice(y); });
        else if (window.__sort22 === "high") a.sort(function (x, y) { return getEffectiveUnitPrice(y) - getEffectiveUnitPrice(x); });
        return a;
    }

    const __origRenderProducts22 = window.renderProducts;
    window.renderProducts = function (list) {
        __origRenderProducts22(sortList(list));
        try { ensureSortBtn(); } catch (e) {}
    };

    function ensureSortBtn() {
        const badge = $("total-prod-badge");
        if (!badge) return;
        badge.style.display = "none";
        let btn = $("sort-btn22");
        if (!btn) {
            btn = document.createElement("button");
            btn.id = "sort-btn22";
            btn.type = "button";
            btn.setAttribute("aria-label", "Sort");
            btn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20V5M4 9l4-4 4 4"/><path d="M16 4v15M12 15l4 4 4-4"/></svg><span class="sdot"></span>`;
            btn.addEventListener("click", openSort);
            badge.parentNode.insertBefore(btn, badge);
        }
        btn.classList.toggle("on", window.__sort22 !== "latest");
    }

    function openSort() {
        let ov = $("sort-ov22");
        if (!ov) {
            ov = document.createElement("div");
            ov.id = "sort-ov22";
            ov.addEventListener("click", function (e) { if (e.target === ov) ov.classList.remove("open"); });
            document.body.appendChild(ov);
        }
        const opts = [["latest", "Sort by latest"], ["low", "Sort by price: low to high"], ["high", "Sort by price: high to low"]];
        ov.innerHTML = `<div class="sort22-sheet"><div class="sort22-grab"></div>${opts.map(function (o) {
            return `<div class="sort22-row ${window.__sort22 === o[0] ? "on" : ""}" data-m="${o[0]}"><span>${o[1]}</span><span class="sort22-radio"></span></div>`;
        }).join("")}</div>`;
        ov.querySelectorAll(".sort22-row").forEach(function (r) {
            r.addEventListener("click", function () {
                window.__sort22 = r.getAttribute("data-m");
                ov.classList.remove("open");
                filterProducts();
                ensureSortBtn();
            });
        });
        ov.classList.add("open");
    }

    /* =================================================================
       5) Init / hooks
       ================================================================= */
    const __origRenderAdminDashboardData22 = window.renderAdminDashboardData;
    window.renderAdminDashboardData = function () {
        __origRenderAdminDashboardData22();
        try { ensureExtraImgBox(); } catch (e) {}
    };

    window.addEventListener("load", function () {
        setTimeout(function () {
            try { ensureExtraImgBox(); } catch (e) {}
            try { ensureSortBtn(); } catch (e) {}
            try { filterProducts(); } catch (e) {}
        }, 700);
    });
})();
/* =====================================================================
   admin-fixes-23.js
   1) Brand + Category: search soho picker
   2) Brand e "None" option (None dile brand name dekhabe na)
   3) Extra photo Gallery button fix
   ===================================================================== */
(function () {
    function $(id) { return document.getElementById(id); }
    const esc = escapeHtmlAttr;

    /* ---------------- Styles ---------------- */
    const st = document.createElement("style");
    st.id = "s23-styles";
    st.textContent = `
        .sp23-btn { width: 100%; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 14px 16px; border: 1px solid #e2e8f0; border-radius: 18px; background: #fff; color: #0f172a; font-size: 1rem; font-family: inherit; text-align: left; cursor: pointer; }
        .sp23-btn .sp23-lbl { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .sp23-btn i { color: #d81b7a; font-size: .9rem; }

        #sp23-ov { position: fixed; inset: 0; z-index: 100045; background: rgba(0,0,0,.5); display: none; align-items: flex-end; justify-content: center; }
        #sp23-ov.open { display: flex; }
        .sp23-sheet { width: 100%; max-width: 520px; max-height: 82vh; display: flex; flex-direction: column; background: #fff; border-radius: 24px 24px 0 0; padding: 12px 14px 16px; box-sizing: border-box; animation: sp23up .22s ease-out; }
        @keyframes sp23up { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .sp23-head { display: flex; align-items: center; justify-content: space-between; margin: 2px 2px 10px; font-weight: 800; color: #9d174d; }
        .sp23-x { width: 32px; height: 32px; border: none; border-radius: 50%; background: #f1f5f9; color: #334155; font-weight: 800; cursor: pointer; }
        .sp23-search { display: flex; align-items: center; gap: 8px; border: 1.5px solid #f9a8d4; border-radius: 999px; padding: 0 12px; margin-bottom: 8px; }
        .sp23-search i { color: #d81b7a; }
        .sp23-search input { flex: 1; min-width: 0; border: none; outline: none; padding: 12px 0; font-size: .95rem; font-family: inherit; background: transparent; }
        .sp23-list { overflow-y: auto; -webkit-overflow-scrolling: touch; }
        .sp23-item { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 10px; border-bottom: 1px solid #f1f5f9; font-size: .98rem; color: #0f172a; cursor: pointer; }
        .sp23-item.on { color: #be185d; font-weight: 800; }
        .sp23-item.none { color: #64748b; font-style: italic; }
        .sp23-empty { text-align: center; padding: 20px; color: #94a3b8; font-size: .85rem; }

        #pg22-extra .pg22-btns button { border: none; cursor: pointer; color: #fff; font-weight: 800; font-size: .76rem; padding: 10px 14px; border-radius: 999px; font-family: inherit; background: linear-gradient(90deg,#d81b7a,#ee4a92); }
        #pg22-extra .pg22-btns #pg23-pick { background: #0f172a; }
    `;
    document.head.appendChild(st);

    /* ================================================================
       1) Searchable picker (Brand + Category)
       ================================================================ */
    function openPicker(sel, title, sync) {
        let ov = $("sp23-ov");
        if (!ov) {
            ov = document.createElement("div");
            ov.id = "sp23-ov";
            ov.addEventListener("click", function (e) { if (e.target === ov) ov.classList.remove("open"); });
            document.body.appendChild(ov);
        }
        ov.innerHTML = `
            <div class="sp23-sheet">
                <div class="sp23-head"><span>${esc(title)}</span><button type="button" class="sp23-x" id="sp23-x">✕</button></div>
                <div class="sp23-search"><i class="fa-solid fa-magnifying-glass"></i><input type="text" id="sp23-q" placeholder="খুঁজুন..." autocomplete="off"></div>
                <div class="sp23-list" id="sp23-list"></div>
            </div>`;
        ov.classList.add("open");

        const list = $("sp23-list");
        const q = $("sp23-q");
        $("sp23-x").addEventListener("click", function () { ov.classList.remove("open"); });

        const render = function () {
            const term = q.value.trim().toLowerCase();
            const opts = Array.from(sel.options).map(function (o, i) { return { i: i, v: o.value, t: o.text }; });
            const shown = opts.filter(function (o) { return !term || o.t.toLowerCase().indexOf(term) > -1; });
            if (!shown.length) {
                list.innerHTML = `<div class="sp23-empty">কিছু পাওয়া যায়নি।</div>`;
                return;
            }
            list.innerHTML = shown.map(function (o) {
                const on = o.i === sel.selectedIndex;
                return `<div class="sp23-item ${on ? "on" : ""} ${o.v === "" ? "none" : ""}" data-i="${o.i}"><span>${esc(o.t)}</span>${on ? '<i class="fa-solid fa-check"></i>' : ""}</div>`;
            }).join("");
        };
        render();
        q.addEventListener("input", render);
        list.addEventListener("click", function (e) {
            const it = e.target.closest(".sp23-item");
            if (!it) return;
            sel.selectedIndex = Number(it.getAttribute("data-i"));
            sel.dispatchEvent(new Event("change", { bubbles: true }));
            sync();
            ov.classList.remove("open");
        });
        setTimeout(function () { try { q.focus(); } catch (e) {} }, 120);
    }

    function enhanceSelect(selId, title) {
        const sel = $(selId);
        if (!sel || sel.dataset.sp23) return;
        sel.dataset.sp23 = "1";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sp23-btn";
        btn.innerHTML = `<span class="sp23-lbl"></span><i class="fa-solid fa-magnifying-glass"></i>`;
        sel.style.display = "none";
        sel.parentNode.insertBefore(btn, sel.nextSibling);

        const sync = function () {
            const o = sel.options[sel.selectedIndex];
            btn.querySelector(".sp23-lbl").textContent = o ? o.text : "Select";
        };
        sync();
        new MutationObserver(sync).observe(sel, { childList: true });
        sel.addEventListener("change", sync);
        btn.addEventListener("click", function () { openPicker(sel, title, sync); });
    }

    /* ================================================================
       2) Brand "None" option
       ================================================================ */
    function fixBrandSelect(prev) {
        const s = $("ap-brand-select");
        if (!s) return;
        if (!Array.from(s.options).some(function (o) { return o.value === ""; })) {
            const o = document.createElement("option");
            o.value = "";
            o.textContent = "None";
            s.insertBefore(o, s.firstChild);
        }
        const hasPrev = prev !== null && prev !== undefined && Array.from(s.options).some(function (o) { return o.value === prev; });
        if (hasPrev) s.value = prev;
        else if (s.options.length > 1) s.selectedIndex = 1;   /* default: prothom brand */
        s.dispatchEvent(new Event("change", { bubbles: true }));
    }

    const __origRenderBrandsUI23 = window.renderBrandsUI;
    window.renderBrandsUI = function () {
        const s = $("ap-brand-select");
        const prev = s ? s.value : null;
        __origRenderBrandsUI23.apply(this, arguments);
        try { fixBrandSelect(prev); } catch (e) {}
    };

    /* Brand na thakle brand name hide */
    function productNoBrand(p) { return p && !String(p.brand || "").trim(); }

    function hideEmptyBrandsOnCards() {
        document.querySelectorAll("#product-grid .product-card").forEach(function (card) {
            const m = String(card.getAttribute("onclick") || "").match(/openProductDetails\((\d+)\)/);
            if (!m) return;
            const p = (Array.isArray(allProducts) ? allProducts : []).find(function (x) { return String(x.id) === m[1]; });
            const b = card.querySelector(".prod-brand");
            if (b) b.style.display = productNoBrand(p) ? "none" : "";
        });
    }

    const __origRenderProducts23 = window.renderProducts;
    window.renderProducts = function (list) {
        __origRenderProducts23(list);
        try { hideEmptyBrandsOnCards(); } catch (e) {}
    };

    const __origOpenProductDetails23 = window.openProductDetails;
    window.openProductDetails = function (id) {
        __origOpenProductDetails23(id);
        try {
            const p = allProducts.find(function (x) { return x.id === id; });
            const d = $("det-brand");
            if (d) d.style.display = productNoBrand(p) ? "none" : "";
        } catch (e) {}
    };

    /* ================================================================
       3) Extra photo: Gallery button fix
       ================================================================ */
    function renumber() {
        const rows = document.querySelectorAll("#pg22-rows .pg22-row");
        rows.forEach(function (r, i) {
            const n = r.querySelector(".pg22-no");
            if (n) n.textContent = String(i + 4);
        });
        const c = $("pg22-count");
        if (c) c.textContent = String(rows.length);
    }

    function addRow(value) {
        const rows = $("pg22-rows");
        if (!rows) return;
        const row = document.createElement("div");
        row.className = "pg22-row";
        row.innerHTML = `<span class="pg22-no"></span><input type="text" class="pg22-url" placeholder="ছবির লিংক (URL)"><img alt=""><button type="button" class="pg22-x" aria-label="Remove">✕</button>`;
        const inp = row.querySelector("input");
        const prev = row.querySelector("img");
        const upd = function () {
            const v = inp.value.trim();
            if (v) { prev.src = v; prev.style.display = "block"; } else { prev.style.display = "none"; }
        };
        inp.addEventListener("input", upd);
        row.querySelector(".pg22-x").addEventListener("click", function () { row.remove(); renumber(); });
        if (value) { inp.value = value; upd(); }
        rows.appendChild(row);
        renumber();
    }

    function compressFile(file, maxDim, q) {
        return new Promise(function (resolve, reject) {
            const url = URL.createObjectURL(file);
            const im = new Image();
            im.onerror = function () { URL.revokeObjectURL(url); reject(new Error("load")); };
            im.onload = function () {
                try {
                    let w = im.naturalWidth || im.width, h = im.naturalHeight || im.height;
                    if (w > maxDim || h > maxDim) {
                        if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
                        else { w = Math.round(w * maxDim / h); h = maxDim; }
                    }
                    const c = document.createElement("canvas");
                    c.width = w; c.height = h;
                    c.getContext("2d").drawImage(im, 0, 0, w, h);
                    const out = c.toDataURL("image/jpeg", q);
                    URL.revokeObjectURL(url);
                    resolve(out);
                } catch (e) { URL.revokeObjectURL(url); reject(e); }
            };
            im.src = url;
        });
    }

    function fixGalleryBox() {
        const box = $("pg22-extra");
        if (!box || box.dataset.fx23) return;
        const btns = box.querySelector(".pg22-btns");
        if (!btns) return;
        box.dataset.fx23 = "1";

        btns.innerHTML = `
            <button type="button" id="pg23-add">+ ছবির লিংক</button>
            <button type="button" id="pg23-pick">🖼 Gallery থেকে অনেক ছবি</button>
            <input type="file" id="pg23-file" accept="image/*" multiple style="position:absolute; left:-9999px; width:1px; height:1px; opacity:0;">
        `;

        const pick = $("pg23-pick");
        const file = $("pg23-file");

        $("pg23-add").addEventListener("click", function () { addRow(""); });
        pick.addEventListener("click", function () { file.click(); });

        file.addEventListener("change", async function () {
            const files = Array.from(file.files || []);
            if (!files.length) return;

            const oldText = pick.innerHTML;
            pick.disabled = true;
            pick.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> প্রসেস হচ্ছে...`;

            let ok = 0, fail = 0;
            for (const f of files) {
                try {
                    addRow(await compressFile(f, 800, 0.75));
                    ok++;
                } catch (e) { fail++; }
            }

            file.value = "";
            pick.disabled = false;
            pick.innerHTML = oldText;

            if (fail) {
                showSuccessModal("কিছু ছবি যোগ হয়নি!", `${ok}টি ছবি যোগ হয়েছে, ${fail}টি হয়নি। (HEIC/অন্য ফরম্যাটের ছবি হলে JPG/PNG দিন)`, null, true);
            }
        });
    }

    /* ================================================================
       Init
       ================================================================ */
    function initAll() {
        try { fixBrandSelect($("ap-brand-select") ? $("ap-brand-select").value : null); } catch (e) {}
        try { enhanceSelect("ap-brand-select", "ব্র্যান্ড বাছাই করুন"); } catch (e) {}
        try { enhanceSelect("ap-cat", "ক্যাটাগরি বাছাই করুন"); } catch (e) {}
        try { fixGalleryBox(); } catch (e) {}
        try { hideEmptyBrandsOnCards(); } catch (e) {}
    }

    const __origRenderAdminDashboardData23 = window.renderAdminDashboardData;
    window.renderAdminDashboardData = function () {
        __origRenderAdminDashboardData23();
        try { initAll(); } catch (e) {}
    };

    window.addEventListener("load", function () {
        setTimeout(initAll, 1000);
    });
})();
/* =====================================================================
   admin-fixes-24.js
   Extra photo: Gallery button bad, Image 3 - Image 7 (same style card)
   ===================================================================== */
(function () {
    function $(id) { return document.getElementById(id); }

    const st = document.createElement("style");
    st.id = "s24-styles";
    st.textContent = `
        #pg22-extra { background: transparent !important; border: none !important; padding: 0 !important; margin: 10px 0 !important; }
        #pg22-extra .pg22-title, #pg22-extra .pg22-sub, #pg22-extra .pg22-btns { display: none !important; }
        #pg22-rows { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
        .am24-card { background: #fff; border: 1px solid #fce7f3; border-radius: 18px; padding: 12px 8px 10px; text-align: center; min-width: 0; box-sizing: border-box; }
        .am24-card > i { color: #e11d48; font-size: 1rem; }
        .am24-card > b { display: block; color: #be123c; font-size: .86rem; margin: 6px 0 8px; }
        .am24-card input { width: 100%; box-sizing: border-box; padding: 8px 8px; border: 1px solid #e2e8f0; border-radius: 10px; font-size: .78rem; font-family: inherit; background: #fff; }
        .am24-card > span { display: block; color: #94a3b8; font-size: .78rem; margin-top: 8px; }
        .am24-card img { display: none; width: 100%; height: 56px; object-fit: cover; border-radius: 8px; margin-top: 8px; border: 1px solid #fbcfe8; }
    `;
    document.head.appendChild(st);

    let building = false;

    function buildCards() {
        const rows = $("pg22-rows");
        if (!rows || building) return;
        building = true;
        rows.innerHTML = "";
        for (let n = 3; n <= 7; n++) {
            const card = document.createElement("div");
            card.className = "am24-card";
            card.innerHTML = `<i class="fa-regular fa-image"></i><b>Image ${n}</b><input type="text" class="pg22-url" placeholder="URL ${n}" autocomplete="off"><img alt=""><span>Optional</span>`;
            const inp = card.querySelector("input");
            const prev = card.querySelector("img");
            inp.addEventListener("input", function () {
                const v = inp.value.trim();
                if (v) { prev.src = v; prev.style.display = "block"; }
                else { prev.style.display = "none"; }
            });
            rows.appendChild(card);
        }
        building = false;
    }

    function setup() {
        const box = $("pg22-extra");
        const rows = $("pg22-rows");
        if (!box || !rows) return;
        box.dataset.fx23 = "1";          /* purano gallery button logic bondho */
        if (!rows.dataset.am24) {
            rows.dataset.am24 = "1";
            buildCards();
            /* publish er por rows khali hole abar card boshabe */
            new MutationObserver(function () {
                if (!building && rows.children.length === 0) buildCards();
            }).observe(rows, { childList: true });
        }
    }

    const __orig24 = window.renderAdminDashboardData;
    window.renderAdminDashboardData = function () {
        __orig24();
        try { setup(); } catch (e) {}
    };

    window.addEventListener("load", function () {
        setTimeout(setup, 1200);
        setTimeout(setup, 2500);
    });
})();
/* =====================================================================
   gallery-image-fix.js  -  Image 3, 4, 5, 6, 7 e Gallery theke ছবি nawa
   script.js er ekdom shesh e paste korun. Ager kono code muchben na.

   Ja kore: "Image 3" ... "Image 7" box e click korle phone er Gallery khulbe,
   ছবি bachhle oi box er URL ghor e boshe jabe ar chhoto preview dekhabe
   (Image 1 / Image 2 er moto). Image 1 ar 2 ke ar chhuy na.
   ===================================================================== */

function galFix7() {
    for (let n = 3; n <= 7; n++) {
        const urlInput = document.querySelector('input[placeholder="URL ' + n + '"]');
        if (!urlInput || urlInput.getAttribute("data-galfix") === "1") continue;
        urlInput.setAttribute("data-galfix", "1");

        const box = urlInput.closest(".prod-sub-img-box") || urlInput.parentElement;
        if (!box) continue;

        if (!urlInput.id) urlInput.id = "galfix-url-" + n;

        /* preview chhobi */
        let prev = box.querySelector("img");
        if (!prev) {
            prev = document.createElement("img");
            prev.className = "prod-mini-thumb";
            prev.alt = "Img " + n;
            prev.style.display = "none";
            box.appendChild(prev);
        }
        if (!prev.id) prev.id = "galfix-prev-" + n;

        /* nijer file input */
        const fi = document.createElement("input");
        fi.type = "file";
        fi.accept = "image/*";
        fi.style.display = "none";
        box.appendChild(fi);
        fi.addEventListener("change", function (e) {
            handleGalleryImageUpload(e, urlInput.id, prev.id);
            setTimeout(function () { fi.value = ""; }, 300);
        });

        /* "Image N" likha jaygay click korle Gallery */
        const trigger = box.querySelector(".prod-sub-trigger") || box.firstElementChild;
        if (trigger && trigger !== urlInput) {
            trigger.style.cursor = "pointer";
            trigger.addEventListener("click", function (e) {
                e.preventDefault();
                fi.click();
            });
        }

        /* URL likhle preview */
        urlInput.addEventListener("input", function () {
            const v = urlInput.value.trim();
            if (v) { prev.src = v; prev.style.display = "block"; } else { prev.style.display = "none"; }
        });
    }
}

window.addEventListener("load", function () {
    setTimeout(galFix7, 500);
    setTimeout(galFix7, 2000);
});

(function hookGalFix7() {
    const orig = renderAdminDashboardData;
    renderAdminDashboardData = function () {
        orig.apply(this, arguments);
        try { galFix7(); } catch (e) {}
    };
})();
/* =====================================================================
   admin-fixes-25.js  -  "Delete All" button (Products / Categories / Brands / Banners)
   script.js er ekdom shesh e, admin-fixes-21.js code er NICHE paste korun.
   Ager kono code muchben na. index.html e kono change lagbe na.

   Ja ja hobe:
   1) Admin > Products, Categories, Brands ar Banners e list er upore
      ekta "Delete All" bar (koyta ache sheta o dekhabe)
   2) Button e chaple confirm box ashbe, "হ্যাঁ" dile ekbare shob muche jabe
   3) Firebase e live save hobe, shob user er phone theke-o sathe sathe muche jabe
      (offline thaka user online ashle tokhon muche jabe)
   4) Categories e "সব" ar Brands e "সব ব্র্যান্ড" thakbe (eta site er filter er jonno dorkar)
   5) Product muchle user der cart / wishlist theke-o oi product sore jabe
   6) Banner shob muchle homepage er banner slider lukiye jabe
   7) Reload dilew purano default product / banner ar ferot ashbe na
   ===================================================================== */

(function injectDeleteAllStyles22() {
    if (document.getElementById("da22-styles")) return;
    const st = document.createElement("style");
    st.id = "da22-styles";
    st.textContent = `
        .da22-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 0 0 12px; padding: 10px 12px; background: #fff5f5; border: 1px dashed #fca5a5; border-radius: 14px; box-sizing: border-box; }
        .da22-txt { min-width: 0; }
        .da22-txt b { display: block; font-size: 0.84rem; color: #991b1b; }
        .da22-txt small { display: block; font-size: 0.72rem; color: #b45309; margin-top: 2px; }
        .da22-btn { border: none; cursor: pointer; background: linear-gradient(90deg, #dc2626, #ef4444); color: #fff; font-weight: 800; font-size: 0.78rem; padding: 9px 14px; border-radius: 999px; white-space: nowrap; font-family: inherit; box-shadow: 0 5px 12px rgba(220, 38, 38, 0.3); flex-shrink: 0; }
        .da22-btn.off { background: #e2e8f0; color: #94a3b8; box-shadow: none; cursor: not-allowed; }
    `;
    document.head.appendChild(st);
})();

/* ---------------------------------------------------------------
   0) "Khali" obostha mone rakha
   Firebase khali list save kore na (null hoye jay), tai products ar banners
   khali holey alada flag (store_sync/sw_empty) e likhe rakha hoy.
   --------------------------------------------------------------- */
const EMPTY_KEY_MAP22 = { sw_products: "products", sw_banners: "banners" };

function emptyFlags22() {
    const f = safeJsonParse("sw_empty_flags", {});
    return f && typeof f === "object" && !Array.isArray(f) ? f : {};
}

function setEmptyFlagLocal22(name, on) {
    const f = emptyFlags22();
    if (on) f[name] = true; else delete f[name];
    try { localStorage.setItem("sw_empty_flags", JSON.stringify(f)); } catch (e) {}
    /* default product / banner jeno reload e ferot na ashe */
    if (on) {
        if (name === "products") defaultProducts.length = 0;
        if (name === "banners") defaultBanners.length = 0;
    }
}

/* page khular shathe shathe (onload er age) */
(function initEmptyFlags22() {
    const f = emptyFlags22();
    if (f.products) defaultProducts.length = 0;
    if (f.banners) defaultBanners.length = 0;
})();

/* Firebase push er upor wrapper: khali holey flag on, noile flag off */
const __origPushStoreKey22 = pushStoreKeyToFirebase;
pushStoreKeyToFirebase = function (key, value) {
    __origPushStoreKey22(key, value);

    const name = EMPTY_KEY_MAP22[key];
    if (!name || isApplyingRemoteSync) return;

    const isEmpty = Array.isArray(value) && value.length === 0;
    setEmptyFlagLocal22(name, isEmpty);

    if (!firebaseReady12() || !window.__adminSessionActive) return;
    try {
        const ref = firebaseDb.ref(`store_sync/sw_empty/${name}`);
        if (isEmpty) ref.set(true).catch(function () {});
        else ref.remove().catch(function () {});
    } catch (e) {}
};

/* ---------------------------------------------------------------
   1) Onno user der phone e "khali" apply kora
   --------------------------------------------------------------- */
function purgeDeadCartAndWishlist22() {
    const ids = new Set((Array.isArray(allProducts) ? allProducts : []).map(function (p) { return String(p.id); }));
    cart = (Array.isArray(cart) ? cart : []).filter(function (i) { return ids.has(String(i.id)); });
    wishlist = (Array.isArray(wishlist) ? wishlist : []).filter(function (id) { return ids.has(String(id)); });
    try { safeLocalStorageSet("sw_wishlist", wishlist); } catch (e) {}
    try { updateCartUI(); } catch (e) {}
    try { refreshAccountCounters(); } catch (e) {}
}

function applyEmptyLocal22(name) {
    const wasApplying = isApplyingRemoteSync;
    isApplyingRemoteSync = true;
    try {
        if (name === "products") {
            allProducts = [];
            try { localStorage.setItem("sw_products", "[]"); } catch (e) {}
            purgeDeadCartAndWishlist22();
            refreshAllStoreViewsAfterSync();

            const det = document.getElementById("product-details-view");
            if (det && det.style.display !== "none" && typeof showShopView === "function") showShopView();
        } else if (name === "banners") {
            try { localStorage.setItem("sw_banners", "[]"); } catch (e) {}
            currentBannerIndex = 0;
            renderBanners();
            try { updateBannerPosition(); } catch (e) {}
            const dash = document.getElementById("inline-admin-dashboard");
            if (dash && dash.style.display !== "none") renderAdminDashboardData();
        }
    } finally {
        isApplyingRemoteSync = wasApplying;
    }
}

function attachEmptyFlagListener22() {
    if (!firebaseReady12()) { setTimeout(attachEmptyFlagListener22, 700); return; }
    if (window.__emptyFlagListener22) return;
    window.__emptyFlagListener22 = true;

    firebaseDb.ref("store_sync/sw_empty").on("value", function (snap) {
        const v = snap.val() || {};
        ["products", "banners"].forEach(function (name) {
            const on = Boolean(v[name]);
            setEmptyFlagLocal22(name, on);
            if (on) applyEmptyLocal22(name);
        });
    });
}

/* Banner na thakle homepage er slider lukiye dewa */
const __origRenderBanners22 = renderBanners;
renderBanners = function () {
    __origRenderBanners22.apply(this, arguments);
    try {
        const n = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners)).length;
        const track = document.getElementById("banner-slides-track");
        const dots = document.getElementById("slider-dots");
        const holder = track && track.parentElement;
        if (holder && holder !== document.body && !holder.querySelector("#product-grid, #circle-category-bar, #search-input")) {
            holder.style.display = n ? "" : "none";
        }
        if (dots) dots.style.display = n ? "" : "none";
    } catch (e) {}
};

/* ---------------------------------------------------------------
   2) Delete All functions
   --------------------------------------------------------------- */
function da22Done(title, what) {
    const live = firebaseReady12();
    showSuccessModal(
        title,
        live
            ? `${what} সব ইউজারের সাইট থেকেও লাইভ মুছে যাচ্ছে।`
            : `${what} শুধু এই ডিভাইসে মুছেছে (Firebase কানেক্ট নেই)। ইন্টারনেট চেক করে আবার চেষ্টা করুন।`,
        null,
        true
    );
}

function deleteAllProducts22() {
    allProducts = [];
    currentCategory = "সব";
    currentBrand = "সব ব্র্যান্ড";
    setEmptyFlagLocal22("products", true);
    safeLocalStorageSet("sw_products", allProducts);
    purgeDeadCartAndWishlist22();
    refreshAllStoreViewsAfterSync();
    renderAdminDashboardData();
    da22Done("সব প্রোডাক্ট ডিলিট হয়েছে!", "সব প্রোডাক্ট মুছে ফেলা হয়েছে।");
}

function deleteAllCategories22() {
    let keep = (Array.isArray(categories) ? categories : []).filter(function (c) { return c && c.name === "সব"; });
    if (!keep.length) {
        keep = [{ name: "সব", img: defaultCategories[0].img, crop: { scale: 1, x: 0, y: 0 } }];
    }
    categories = keep;
    currentCategory = "সব";
    safeLocalStorageSet("sw_categories", categories);
    refreshAllStoreViewsAfterSync();
    renderAdminDashboardData();
    da22Done("সব ক্যাটাগরি ডিলিট হয়েছে!", "সব ক্যাটাগরি মুছে ফেলা হয়েছে।");
}

function deleteAllBrands22() {
    let keep = (Array.isArray(brands) ? brands : []).filter(function (b) { return getBrandName(b) === "সব ব্র্যান্ড"; });
    if (!keep.length) {
        keep = [{ name: "সব ব্র্যান্ড", img: "", status: "Available", crop: { scale: 1, x: 0, y: 0 } }];
    }
    brands = keep;
    currentBrand = "সব ব্র্যান্ড";
    safeLocalStorageSet("sw_brands", brands);
    refreshAllStoreViewsAfterSync();
    renderAdminDashboardData();
    da22Done("সব ব্র্যান্ড ডিলিট হয়েছে!", "সব ব্র্যান্ড মুছে ফেলা হয়েছে।");
}

function deleteAllBanners22() {
    setEmptyFlagLocal22("banners", true);
    safeLocalStorageSet("sw_banners", []);
    currentBannerIndex = 0;
    renderBanners();
    try { updateBannerPosition(); } catch (e) {}
    renderAdminDashboardData();
    da22Done("সব ব্যানার ডিলিট হয়েছে!", "সব ব্যানার মুছে ফেলা হয়েছে।");
}

/* ---------------------------------------------------------------
   3) Admin bar (button)
   --------------------------------------------------------------- */
const DA22_CFG = {
    products: {
        boxId: "admin-product-list-box", title: "সব প্রোডাক্ট একসাথে ডিলিট", unit: "প্রোডাক্ট",
        count: function () { return Array.isArray(allProducts) ? allProducts.length : 0; },
        run: function () { deleteAllProducts22(); }
    },
    categories: {
        boxId: "admin-category-list-box", title: "সব ক্যাটাগরি একসাথে ডিলিট", unit: "ক্যাটাগরি",
        count: function () { return (Array.isArray(categories) ? categories : []).filter(function (c) { return c && c.name && c.name !== "সব"; }).length; },
        run: function () { deleteAllCategories22(); }
    },
    brands: {
        boxId: "admin-brand-list-box", title: "সব ব্র্যান্ড একসাথে ডিলিট", unit: "ব্র্যান্ড",
        count: function () { return (Array.isArray(brands) ? brands : []).filter(function (b) { const n = getBrandName(b); return n && n !== "সব ব্র্যান্ড"; }).length; },
        run: function () { deleteAllBrands22(); }
    },
    banners: {
        boxId: "admin-banner-list-box", title: "সব ব্যানার একসাথে ডিলিট", unit: "ব্যানার",
        count: function () { return normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners)).length; },
        run: function () { deleteAllBanners22(); }
    }
};

function da22Confirm(title, msg, yesLabel, fn) {
    if (typeof ntfConfirm === "function") ntfConfirm(title, msg, yesLabel, fn);
    else if (window.confirm(msg)) fn();
}

function onDeleteAllClick22(kind) {
    const cfg = DA22_CFG[kind];
    const n = cfg.count();
    if (n === 0) return;
    da22Confirm(
        `সব ${cfg.unit} ডিলিট করবেন?`,
        `${n}টি ${cfg.unit} মুছে যাবে। এটি সব ইউজারের সাইট থেকেও এখনই মুছে যাবে এবং আর ফেরানো যাবে না। দরকার হলে আগে Settings থেকে ডাটা ব্যাকআপ নামিয়ে নিন।`,
        "হ্যাঁ, সব ডিলিট",
        function () { cfg.run(); }
    );
}

function ensureDeleteAllBars22() {
    Object.keys(DA22_CFG).forEach(function (kind) {
        const cfg = DA22_CFG[kind];
        const box = document.getElementById(cfg.boxId);
        if (!box || !box.parentNode) return;

        let bar = document.getElementById("da22-bar-" + kind);
        if (!bar) {
            bar = document.createElement("div");
            bar.id = "da22-bar-" + kind;
            bar.className = "da22-bar";
            bar.innerHTML = `
                <div class="da22-txt"><b>${cfg.title}</b><small id="da22-sub-${kind}"></small></div>
                <button type="button" class="da22-btn" id="da22-btn-${kind}"><i class="fa-solid fa-trash-can"></i> Delete All</button>
            `;
            box.parentNode.insertBefore(bar, box);
            bar.querySelector("button").addEventListener("click", function () { onDeleteAllClick22(kind); });
        } else if (bar.nextElementSibling !== box) {
            box.parentNode.insertBefore(bar, box);
        }
    });
}

function updateDeleteAllBars22() {
    Object.keys(DA22_CFG).forEach(function (kind) {
        const n = DA22_CFG[kind].count();
        const sub = document.getElementById("da22-sub-" + kind);
        const btn = document.getElementById("da22-btn-" + kind);
        if (sub) sub.textContent = n > 0 ? `মোট ${n} টি আছে` : "মুছে ফেলার মতো কিছু নেই";
        if (btn) {
            btn.disabled = n === 0;
            btn.classList.toggle("off", n === 0);
        }
    });
}

const __origRenderAdminDashboardData22 = renderAdminDashboardData;
renderAdminDashboardData = function () {
    __origRenderAdminDashboardData22();
    try {
        ensureDeleteAllBars22();
        updateDeleteAllBars22();
    } catch (e) {}
};

window.addEventListener("load", function () {
    setTimeout(function () {
        try { ensureDeleteAllBars22(); updateDeleteAllBars22(); } catch (e) {}
        attachEmptyFlagListener22();
    }, 700);
});
/* =====================================================================
   bulk-delete-and-brand-sort.js
   script.js er ekdom shesh e paste korun. Ager kono code muchben na.
   index.html e kono change lagbe na.

   1) Brands page e brand gulo A, B, C ... Z (alphabet) onujayi sajano thakbe.
      Notun brand dile nijer okhor onujayi sothik jaygay boshe jabe.
      (Admin e brand list ager moto ache, shudhu customer page ar product form er
       brand dropdown sajano hoy.)
   2) Admin e "সব ডিলিট" button: Products, Categories, Brands, Banners
      - Click korle confirm box ashbe (DELETE likhe nishchit korte hobe)
      - Delete hole Firebase theke muche jabe ar shob user er phone e live muche jabe
      - Categories / Brands e "সব" (All) entry ta thakbe (site er jonno dorkar)
   ===================================================================== */

/* ---------------------------------------------------------------
   0) Default sample data (ekta sample product / sample banner) bondho,
      jeno shob delete korar por abar sample ফিরে na ashe
   --------------------------------------------------------------- */
try { defaultProducts.length = 0; } catch (e) {}
try { defaultBanners.length = 0; } catch (e) {}

/* ---------------------------------------------------------------
   1) Brand A -> Z
   --------------------------------------------------------------- */
function brandSort25(list) {
    if (!Array.isArray(list)) return list;
    const head = [];
    const rest = [];
    list.forEach(function (b) {
        (getBrandName(b) === "সব ব্র্যান্ড" ? head : rest).push(b);
    });
    rest.sort(function (a, b) {
        return String(getBrandName(a)).trim().localeCompare(String(getBrandName(b)).trim(), "en", { sensitivity: "base", numeric: true });
    });
    return head.concat(rest);
}

const __origRenderBrandsUI25 = renderBrandsUI;
renderBrandsUI = function () {
    const saved = brands;
    try {
        brands = brandSort25(saved);
        return __origRenderBrandsUI25.apply(this, arguments);
    } finally {
        brands = saved;
    }
};

/* ---------------------------------------------------------------
   2) Delete All
   --------------------------------------------------------------- */
(function injectWipeStyles25() {
    if (document.getElementById("wipe25-styles")) return;
    const st = document.createElement("style");
    st.id = "wipe25-styles";
    st.textContent = `
        .wipe25-btn { width: 100%; margin: 10px 0; border: 1.5px solid #fecaca; background: #fff1f2; color: #b91c1c; font-weight: 800; font-size: 0.86rem; padding: 11px; border-radius: 14px; cursor: pointer; font-family: inherit; display: flex; align-items: center; justify-content: center; gap: 8px; box-sizing: border-box; }
        .wipe25-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        #wipe25-ov { position: fixed; inset: 0; z-index: 2147483000; background: rgba(15, 23, 42, 0.6); display: flex; align-items: center; justify-content: center; padding: 18px; box-sizing: border-box; }
        .wipe25-card { width: min(90vw, 350px); background: #fff; border-radius: 22px; padding: 22px 18px 16px; text-align: center; box-shadow: 0 24px 60px rgba(15, 23, 42, 0.4); font-family: inherit; }
        .wipe25-ico { width: 58px; height: 58px; margin: 0 auto 10px; border-radius: 50%; background: #fee2e2; color: #dc2626; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; }
        .wipe25-t { font-size: 1.08rem; font-weight: 800; color: #0f172a; }
        .wipe25-m { font-size: 0.84rem; color: #64748b; line-height: 1.55; margin: 8px 2px 12px; }
        .wipe25-in { width: 100%; box-sizing: border-box; border: 1.5px solid #fca5a5; border-radius: 12px; padding: 11px 12px; font-size: 0.95rem; text-align: center; letter-spacing: 1px; font-family: inherit; }
        .wipe25-row { display: flex; gap: 10px; margin-top: 14px; }
        .wipe25-row button { flex: 1; border: none; border-radius: 999px; padding: 11px 6px; font-weight: 800; font-size: 0.86rem; cursor: pointer; font-family: inherit; }
        .wipe25-cancel { background: #f1f5f9; color: #334155; }
        .wipe25-go { background: #dc2626; color: #fff; }
        .wipe25-go:disabled { background: #fca5a5; cursor: not-allowed; }
    `;
    document.head.appendChild(st);
})();

const WIPE25_FB = {
    products: ["store_sync/sw_products", "products"],
    banners: ["store_sync/sw_banners", "banners"],
    categories: ["store_sync/sw_categories", "categories"],
    brands: ["store_sync/sw_brands", "brands"]
};

function wipe25FbReady() {
    return typeof firebaseInitialized !== "undefined" && firebaseInitialized && typeof firebaseDb !== "undefined" && firebaseDb;
}

function wipe25Count(type) {
    if (type === "products") return Array.isArray(allProducts) ? allProducts.length : 0;
    if (type === "categories") return (Array.isArray(categories) ? categories : []).filter(function (c) { return c && c.name && c.name !== "সব"; }).length;
    if (type === "brands") return (Array.isArray(brands) ? brands : []).filter(function (b) { const n = getBrandName(b); return n && n !== "সব ব্র্যান্ড"; }).length;
    if (type === "banners") return normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners)).length;
    return 0;
}

const WIPE25_META = {
    products: { label: "প্রোডাক্ট", btn: "wipe25-products" },
    categories: { label: "ক্যাটাগরি", btn: "wipe25-categories" },
    brands: { label: "ব্র্যান্ড", btn: "wipe25-brands" },
    banners: { label: "ব্যানার", btn: "wipe25-banners" }
};

function wipe25Anchor(type) {
    if (type === "products") return { el: document.querySelector("#tab-products .prod-list-header-row"), pos: "afterend" };
    if (type === "categories") return { el: document.querySelector("#tab-categories .prod-list-header-row"), pos: "afterend" };
    if (type === "brands") return { el: document.getElementById("adm14-brand-tools") || document.getElementById("admin-brand-list-box"), pos: "beforebegin" };
    return { el: document.getElementById("admin-banner-list-box"), pos: "beforebegin" };
}

function wipe25EnsureButtons() {
    Object.keys(WIPE25_META).forEach(function (type) {
        const meta = WIPE25_META[type];
        let btn = document.getElementById(meta.btn);
        if (!btn) {
            const a = wipe25Anchor(type);
            if (!a.el) return;
            btn = document.createElement("button");
            btn.type = "button";
            btn.id = meta.btn;
            btn.className = "wipe25-btn";
            btn.addEventListener("click", function () { wipe25Ask(type); });
            a.el.insertAdjacentElement(a.pos, btn);
        }
        const n = wipe25Count(type);
        btn.disabled = n === 0;
        btn.innerHTML = n === 0
            ? `<i class="fa-solid fa-trash-can"></i> কোনো ${meta.label} নেই`
            : `<i class="fa-solid fa-trash-can"></i> সব ${meta.label} ডিলিট করুন (${n})`;
    });
}

function wipe25Ask(type) {
    const meta = WIPE25_META[type];
    const n = wipe25Count(type);
    if (!n) return;

    const old = document.getElementById("wipe25-ov");
    if (old) old.remove();
    const ov = document.createElement("div");
    ov.id = "wipe25-ov";
    ov.innerHTML = `
        <div class="wipe25-card">
            <div class="wipe25-ico"><i class="fa-solid fa-triangle-exclamation"></i></div>
            <div class="wipe25-t">সব ${meta.label} ডিলিট করবেন?</div>
            <div class="wipe25-m">${n}টি ${meta.label} সবার ফোন থেকেও মুছে যাবে। এটা আর ফেরানো যাবে না।<br>নিশ্চিত করতে নিচে <b>DELETE</b> লিখুন।</div>
            <input type="text" class="wipe25-in" id="wipe25-in" placeholder="DELETE" autocomplete="off" autocapitalize="characters">
            <div class="wipe25-row">
                <button type="button" class="wipe25-cancel" id="wipe25-cancel">বাতিল</button>
                <button type="button" class="wipe25-go" id="wipe25-go" disabled>সব ডিলিট করুন</button>
            </div>
        </div>
    `;
    document.body.appendChild(ov);

    const input = document.getElementById("wipe25-in");
    const go = document.getElementById("wipe25-go");
    const close = function () { if (ov.parentNode) ov.parentNode.removeChild(ov); };
    input.addEventListener("input", function () { go.disabled = input.value.trim().toUpperCase() !== "DELETE"; });
    document.getElementById("wipe25-cancel").addEventListener("click", close);
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    go.addEventListener("click", function () {
        if (go.disabled) return;
        close();
        wipe25Run(type);
    });
}

/* Ei device e local data khali kora + screen refresh */
function wipe25ApplyLocal(type) {
    if (type === "products") {
        allProducts = [];
        try { localStorage.setItem("sw_products", "[]"); } catch (e) {}
        currentBrand = "সব ব্র্যান্ড";
    } else if (type === "banners") {
        try { localStorage.setItem("sw_banners", "[]"); } catch (e) {}
        try { renderBanners(); } catch (e) {}
    } else if (type === "categories") {
        const keep = (Array.isArray(categories) ? categories : []).filter(function (c) { return c && c.name === "সব"; });
        categories = keep.length ? keep : [{ name: "সব", img: defaultCategories[0].img, crop: { scale: 1, x: 0, y: 0 } }];
        try { localStorage.setItem("sw_categories", JSON.stringify(categories)); } catch (e) {}
        currentCategory = "সব";
    } else if (type === "brands") {
        const keep = (Array.isArray(brands) ? brands : []).filter(function (b) { return getBrandName(b) === "সব ব্র্যান্ড"; });
        brands = keep.length ? keep : [{ name: "সব ব্র্যান্ড", img: "", status: "Available", crop: { scale: 1, x: 0, y: 0 } }];
        try { localStorage.setItem("sw_brands", JSON.stringify(brands)); } catch (e) {}
        currentBrand = "সব ব্র্যান্ড";
    }
    try { refreshAllStoreViewsAfterSync(); } catch (e) {}
    try { renderAdminDashboardData(); } catch (e) {}
}

function wipe25MarkSeen(type, ts) {
    const seen = safeJsonParse("sw_wipe_seen", {});
    seen[type] = ts;
    try { localStorage.setItem("sw_wipe_seen", JSON.stringify(seen)); } catch (e) {}
}

function wipe25Run(type) {
    const ts = Date.now();
    wipe25ApplyLocal(type);
    wipe25MarkSeen(type, ts);

    let pushed = false;
    if (wipe25FbReady()) {
        try {
            const paths = WIPE25_FB[type];
            if (type === "products" || type === "banners") {
                paths.forEach(function (p) { firebaseDb.ref(p).remove().catch(function () {}); });
                firebaseDb.ref("store_sync/sw_wipe/" + type).set(ts).catch(function () {});
            } else {
                const payload = sanitizeForFirebase(type === "categories" ? categories : brands);
                paths.forEach(function (p) { firebaseDb.ref(p).set(payload).catch(function () {}); });
            }
            pushed = true;
        } catch (e) {}
    }

    const label = WIPE25_META[type].label;
    if (pushed) {
        showSuccessModal("ডিলিট হয়েছে!", `সব ${label} মুছে ফেলা হয়েছে। সবার ফোনেও লাইভ মুছে যাচ্ছে।`, null, true);
    } else {
        showSuccessModal("সতর্কতা!", `সব ${label} শুধু এই ডিভাইসে মুছেছে। Firebase কানেক্ট হয়নি, ইন্টারনেট চেক করে আবার চেষ্টা করুন।`, null, true);
    }
}

/* Onno user der phone: products / banners khali hole local o khali */
function wipe25AttachListener() {
    if (!wipe25FbReady()) { setTimeout(wipe25AttachListener, 800); return; }
    if (window.__wipe25Listener) return;
    window.__wipe25Listener = true;

    firebaseDb.ref("store_sync/sw_wipe").on("value", function (snap) {
        const v = snap.val() || {};
        const seen = safeJsonParse("sw_wipe_seen", {});
        ["products", "banners"].forEach(function (type) {
            const ts = Number(v[type]) || 0;
            if (!ts || ts <= (Number(seen[type]) || 0)) return;

            firebaseDb.ref("store_sync/sw_" + type).once("value").then(function (s) {
                const val = s.val();
                const empty = val === null || val === undefined ||
                    (Array.isArray(val) && !val.length) ||
                    (typeof val === "object" && !Object.keys(val).length);
                /* ekhono khali hole-i muchbo; notun data thakle normal listener ta boshabe */
                if (empty) wipe25ApplyLocal(type);
                wipe25MarkSeen(type, ts);
            }).catch(function () {});
        });
    });
}

/* Banner na thakle slider er jaygata lukano */
const __origRenderBanners25 = renderBanners;
renderBanners = function () {
    __origRenderBanners25.apply(this, arguments);
    try {
        const slider = document.getElementById("banner-slider");
        const has = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners)).length > 0;
        if (slider) slider.style.display = has ? "" : "none";
    } catch (e) {}
};

const __origRenderAdminDashboardData25 = renderAdminDashboardData;
renderAdminDashboardData = function () {
    __origRenderAdminDashboardData25();
    try { wipe25EnsureButtons(); } catch (e) {}
};

window.addEventListener("load", function () {
    setTimeout(function () {
        try { wipe25EnsureButtons(); } catch (e) {}
        try { renderBanners(); } catch (e) {}
        try { renderBrandsUI(); } catch (e) {}
        wipe25AttachListener();
    }, 600);
});
/* =====================================================================
   zoom-fix.js  -  Brands page / Admin panel e "zoom" hoye jawa fix (Android)
   script.js er ekdom shesh e paste korun. Ager kono code muchben na.
   Shudhu ei bug ta fix kore, onno kichu bodlay na.

   Karon: kono ekta jinis (brand grid / admin card) screen er cheye choura hoye
   jacchilo, tai Chrome page ta ke zoom/choura kore dekhacchilo.
   Fix: 1) shob kichu screen er moddhe thakte bade 2) viewport lock (zoom-out bondho)
        3) Brands / Admin khulle zoom reset
   ===================================================================== */

(function zoomFix26() {
    const BASE = "width=device-width, initial-scale=1, minimum-scale=1, viewport-fit=cover";

    /* 1) viewport: kokhono zoom-out hobe na */
    let meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "viewport");
        document.head.appendChild(meta);
    }
    meta.setAttribute("content", BASE);

    /* 2) CSS: screen er baire jete dibe na */
    if (!document.getElementById("zoomfix26-styles")) {
        const st = document.createElement("style");
        st.id = "zoomfix26-styles";
        st.textContent = `
            html, body { max-width: 100%; overflow-x: hidden !important; }
            .bottom-nav { left: 0; right: 0; width: 100%; max-width: 100vw; box-sizing: border-box; }

            #brand-view { max-width: 100%; overflow-x: hidden; box-sizing: border-box; }
            #brand-view .brand-grid-container,
            #brand-view .brand-showcase-grid { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; width: 100%; max-width: 100%; box-sizing: border-box; }
            #brand-view .brand-card-item { min-width: 0; max-width: 100%; box-sizing: border-box; }
            #brand-view .brand-card-media { max-width: 100%; overflow: hidden; }
            #brand-view img { max-width: 100%; }

            #inline-admin-dashboard { max-width: 100vw; overflow-x: hidden; box-sizing: border-box; }
            .admin-v2-overview-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
            .admin-v2-modules-grid, .admin-cc-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
            .admin-v2-stat-card, .admin-v2-mod-card, .admin-cc-card { min-width: 0; box-sizing: border-box; }
        `;
        document.head.appendChild(st);
    }

    /* 3) zoom reset (Brands / Admin khulle) */
    window.vpReset26 = function () {
        const m = document.querySelector('meta[name="viewport"]');
        if (!m) return;
        m.setAttribute("content", BASE + ", maximum-scale=1");
        setTimeout(function () { m.setAttribute("content", BASE); }, 350);
    };

    if (typeof showBrandGridView === "function") {
        const o = showBrandGridView;
        showBrandGridView = function () {
            const r = o.apply(this, arguments);
            window.vpReset26();
            return r;
        };
    }
    if (typeof openInlineAdmin === "function") {
        const o2 = openInlineAdmin;
        openInlineAdmin = function () {
            const r = o2.apply(this, arguments);
            window.vpReset26();
            return r;
        };
    }
    window.addEventListener("load", function () { setTimeout(window.vpReset26, 300); });
})();
/* =====================================================================
   admin-fixes-23.js  -  Hang fix + loading feedback + speed
   script.js er ekdom shesh e, admin-fixes-22.js code er NICHE paste korun.
   Ager kono code muchben na. index.html e kono change lagbe na.

   Ja ja hobe:
   1) Admin panel er jekono button chaple SATHE SATHE upore "লোড হচ্ছে…" pill + gulabi bar
      ashbe (ager moto hang hoye kichu dekhato na). Double-tap e duibar kaj hobe na.
   2) Product publish korle upore live timer ("পাবলিশ হচ্ছে… 7.3s") dekhabe, shesh e
      toast e dekhabe kothay koto shomoy legeche (prostuti / local save / Firebase)
   3) Firebase e save hocche kina, upore "☁️ সার্ভারে সেভ হচ্ছে…" dekhabe
   4) Admin render ager moto ekbare shob list "+=" kore na (onek fast)
   5) Data na bodlale admin tab bodlate ar bar bar shob kichu abar render hobe na
   6) Nijer likhe dewa data Firebase theke abar ese duibar render hobe na
   7) Customer der phone e admin-only live data (activity/presence) ar download hobe na
   8) Notun upload kora chobi ager cheye choto (720px) hobe + Settings e
      "ছবি ছোট করুন" button (ager boro chobi gulo ekbare choto kore dibe)
   9) Phone er storage bhorti hole ager moto chupchap save fail hobe na
   ===================================================================== */

/* ---------------------------------------------------------------
   0) Styles + Busy pill + Toast
   --------------------------------------------------------------- */
(function injectA23Styles() {
    if (document.getElementById("a23-styles")) return;
    const st = document.createElement("style");
    st.id = "a23-styles";
    st.textContent = `
        #a23-bar { position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 100085; display: none; overflow: hidden; background: rgba(216, 27, 122, 0.15); }
        #a23-bar.on { display: block; }
        #a23-bar i { position: absolute; top: 0; bottom: 0; width: 40%; border-radius: 3px; background: linear-gradient(90deg, #d81b7a, #ee4a92); animation: a23Slide 1.1s ease-in-out infinite; }
        @keyframes a23Slide { 0% { left: -40%; } 100% { left: 100%; } }
        #a23-pill { position: fixed; top: 12px; left: 50%; transform: translateX(-50%); z-index: 100086; display: none; align-items: center; gap: 9px; padding: 9px 16px; border-radius: 999px; background: #3b0f2b; color: #fff; font-size: 0.82rem; font-weight: 800; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3); max-width: 92vw; white-space: nowrap; font-variant-numeric: tabular-nums; }
        #a23-pill.on { display: flex; }
        .a23-spin { width: 16px; height: 16px; border-radius: 50%; border: 2.5px solid rgba(255, 255, 255, 0.35); border-top-color: #ff8cc6; animation: a23Rot 0.7s linear infinite; flex-shrink: 0; }
        @keyframes a23Rot { to { transform: rotate(360deg); } }
        #a23-toast { position: fixed; left: 50%; bottom: 88px; transform: translateX(-50%); z-index: 100087; display: none; max-width: 92vw; padding: 11px 16px; border-radius: 16px; background: #0f172a; color: #fff; font-size: 0.8rem; font-weight: 700; line-height: 1.5; text-align: center; box-shadow: 0 10px 26px rgba(0, 0, 0, 0.35); box-sizing: border-box; }
        #a23-toast.on { display: block; }
    `;
    document.head.appendChild(st);
})();

const A23 = { tokens: new Map(), seq: 0, tick: null };

function a23Now() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
function a23Secs(ms) { return (Math.max(0, ms) / 1000).toFixed(1) + "s"; }

function ensureA23UI() {
    if (!document.body || document.getElementById("a23-pill")) return;
    const bar = document.createElement("div");
    bar.id = "a23-bar";
    bar.innerHTML = "<i></i>";
    const pill = document.createElement("div");
    pill.id = "a23-pill";
    pill.innerHTML = '<span class="a23-spin"></span><span class="a23-t"></span>';
    const toast = document.createElement("div");
    toast.id = "a23-toast";
    document.body.appendChild(bar);
    document.body.appendChild(pill);
    document.body.appendChild(toast);
}

function a23Busy(label, prio) {
    const id = ++A23.seq;
    A23.tokens.set(id, { label: label, t0: a23Now(), prio: prio || 0 });
    a23Paint();
    return id;
}

function a23Idle(id) {
    if (A23.tokens.delete(id)) a23Paint();
}

function a23Paint() {
    ensureA23UI();
    const bar = document.getElementById("a23-bar");
    const pill = document.getElementById("a23-pill");
    if (!bar || !pill) return;

    if (!A23.tokens.size) {
        bar.classList.remove("on");
        pill.classList.remove("on");
        if (A23.tick) { clearInterval(A23.tick); A23.tick = null; }
        return;
    }
    let best = null;
    A23.tokens.forEach(function (v) { if (!best || v.prio >= best.prio) best = v; });
    const sec = (a23Now() - best.t0) / 1000;
    pill.querySelector(".a23-t").textContent = best.label + (sec >= 1 ? " · " + sec.toFixed(1) + "s" : "");
    bar.classList.add("on");
    pill.classList.add("on");
    if (!A23.tick) A23.tick = setInterval(a23Paint, 200);
}

function a23Toast(text, ms) {
    ensureA23UI();
    const t = document.getElementById("a23-toast");
    if (!t) return;
    t.textContent = text;
    t.classList.add("on");
    clearTimeout(t.__h);
    t.__h = setTimeout(function () { t.classList.remove("on"); }, ms || 5000);
}

/* ---------------------------------------------------------------
   1) Button click: sathe sathe loading dekhano (hang er feel nai)
   Click ta ~2 frame por replay kora hoy, tai age pill screen e ashe,
   tarpor bhari kaj shuru hoy.
   --------------------------------------------------------------- */
const A23_SCOPES = "#inline-admin-dashboard, #ntf-confirm-overlay, #admin-login-modal";
const A23_SKIP = ".mt-switch, .lsc-seg button, .mt-chips button, .otm-chips button, .adm14-clear, .pf18-clear, [data-a23-instant]";

window.__a23Replay = false;
window.__a23Pending = false;
window.__pub23 = null;

function a23BtnText(btn) {
    return String(btn.innerText || btn.textContent || "").replace(/\s+/g, " ").trim();
}

function a23LabelFor(txt) {
    if (/পাবলিশ|publish/i.test(txt)) return "পাবলিশ হচ্ছে…";
    if (/delete|ডিলিট|remove|রিমুভ/i.test(txt)) return "ডিলিট হচ্ছে…";
    if (/save|সেভ|update|আপডেট/i.test(txt)) return "সেভ হচ্ছে…";
    return "লোড হচ্ছে…";
}

function a23StartPublish() {
    if (window.__pub23 && !window.__pub23.done) return;
    const p = { t0: a23Now(), done: false };
    p.tok = a23Busy("প্রোডাক্ট পাবলিশ হচ্ছে…", 2);
    p.guard = setTimeout(function () { a23PubFinish(false); }, 90000);
    window.__pub23 = p;
}

function a23PubFinish(ok) {
    const p = window.__pub23;
    if (!p || p.done) return;
    p.done = true;
    window.__pub23 = null;
    clearTimeout(p.guard);
    clearTimeout(p.tmo);
    if (p.tok) a23Idle(p.tok);
    if (!ok) return;

    const total = a23Now() - p.t0;
    const parts = [];
    if (p.tSave0) parts.push("প্রস্তুতি " + a23Secs(p.tSave0 - p.t0));
    if (p.tSave0 && p.tSave1) parts.push("লোকাল সেভ " + a23Secs(p.tSave1 - p.tSave0));
    if (p.tAck && p.tSave1) parts.push("Firebase " + a23Secs(p.tAck - p.tSave1));
    a23Toast("⏱ পাবলিশ হতে মোট " + a23Secs(total) + (parts.length ? "  ( " + parts.join(" · ") + " )" : ""), 14000);
}

document.addEventListener("click", function (e) {
    if (window.__a23Replay || !e.isTrusted) return;
    const t = e.target;
    if (!t || !t.closest) return;
    const btn = t.closest("button");
    if (!btn || btn.disabled) return;

    const scope = btn.closest(A23_SCOPES);
    if (!scope) return;
    if (scope.id === "inline-admin-dashboard" && scope.style.display === "none") return;
    if (btn.closest("label") || btn.matches(A23_SKIP) || btn.closest(".mt-switch")) return;

    const oc = btn.getAttribute("onclick") || "";
    if (/copyParcelSticker|downloadDataBackup|window\.open/i.test(oc)) return;

    e.stopImmediatePropagation();
    e.preventDefault();
    if (window.__a23Pending) return;
    window.__a23Pending = true;

    const txt = a23BtnText(btn);
    if (/প্রোডাক্ট\s*পাবলিশ|publish\s*product/i.test(txt)) a23StartPublish();

    const tok = a23Busy(a23LabelFor(txt), 0);
    const failSafe = setTimeout(function () { window.__a23Pending = false; a23Idle(tok); }, 20000);

    requestAnimationFrame(function () {
        setTimeout(function () {
            window.__a23Replay = true;
            try {
                btn.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
            } catch (err) {
                try { console.error(err); } catch (e2) {}
            } finally {
                window.__a23Replay = false;
                window.__a23Pending = false;
            }
            clearTimeout(failSafe);
            requestAnimationFrame(function () { setTimeout(function () { a23Idle(tok); }, 0); });
        }, 30);
    });
}, true);

/* Popup ashle publish shesh (success hole timing toast, error hole shudhu bondho) */
const __origShowSuccessModal23 = showSuccessModal;
showSuccessModal = function (title, message, callback, isError) {
    try {
        const p = window.__pub23;
        if (p && !p.done) {
            if (isError) {
                a23PubFinish(false);
            } else if (p.tSave1 && !p.tAck) {
                p.waitAck = true;
                p.tmo = setTimeout(function () { a23PubFinish(true); }, 8000);
            } else {
                a23PubFinish(true);
            }
        }
    } catch (e) {}
    return __origShowSuccessModal23.apply(this, arguments);
};

/* ---------------------------------------------------------------
   2) Local save timing + phone storage bhorti hole Firebase e tobu pathano
   --------------------------------------------------------------- */
const __origSafeSet23 = safeLocalStorageSet;
safeLocalStorageSet = function (key, value) {
    const p = window.__pub23;
    if (p && key === "sw_products") p.tSave0 = p.tSave0 || a23Now();

    const ok = __origSafeSet23.apply(this, arguments);

    if (p && key === "sw_products") p.tSave1 = a23Now();

    if (!ok && window.__adminSessionActive && !isApplyingRemoteSync && FIREBASE_SYNC_KEYS.indexOf(key) > -1) {
        try {
            let payload = value;
            if (key === "sw_order_serial") payload = Number(value);
            else if (typeof value === "string") { try { payload = JSON.parse(value); } catch (e) {} }
            pushStoreKeyToFirebase(key, payload);
            a23Toast("⚠ ফোনের স্টোরেজ ভর্তি, তাই শুধু Firebase এ সেভ হয়েছে। Settings > \"ছবি ছোট করুন\" চাপুন।", 9000);
        } catch (e) {}
    }
    return ok;
};

/* ---------------------------------------------------------------
   3) Firebase: save track + echo skip + admin-only listener lazy
   --------------------------------------------------------------- */
function a23Stable(v) {
    if (v === null || v === undefined) return "null";
    if (typeof v !== "object") return JSON.stringify(v);
    if (Array.isArray(v)) return "[" + v.map(a23Stable).join(",") + "]";
    const ks = Object.keys(v).filter(function (k) { return v[k] !== undefined && v[k] !== null; }).sort();
    return "{" + ks.map(function (k) { return JSON.stringify(k) + ":" + a23Stable(v[k]); }).join(",") + "}";
}

const A23_ECHO = {
    "/store_sync/sw_products": { key: "sw_products", norm: function (v) { return normalizeProductsList(v); } },
    "/store_sync/sw_categories": { key: "sw_categories", norm: function (v) { return normalizeCategoriesArray(v); } },
    "/store_sync/sw_brands": { key: "sw_brands", norm: function (v) { return normalizeBrandsArray(v, allProducts); } },
    "/store_sync/sw_banners": { key: "sw_banners", norm: function (v) { return normalizeBannersArray(v); } }
};
const A23_LAZY_PATHS = ["/store_sync/user_activity", "/store_sync/user_presence"];
window.__a23LazyOn = [];

function a23WrapEcho(suffix, cfg, cb) {
    return function (snap) {
        try {
            const remote = snap.val();
            if (Array.isArray(remote) && remote.length) {
                const local = safeJsonParse(cfg.key, null);
                if (Array.isArray(local) && local.length && a23Stable(cfg.norm(remote)) === a23Stable(cfg.norm(local))) {
                    window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: cfg.key } }));
                    return;
                }
            }
        } catch (e) {}
        return cb.apply(this, arguments);
    };
}

function a23TrackSet(url, p) {
    if (!p || typeof p.then !== "function" || !window.__adminSessionActive) return;
    if (!/\/store_sync\/sw_[a-z_]+$/.test(url)) return;
    const tok = a23Busy("☁️ সার্ভারে সেভ হচ্ছে…", 1);
    const done = function () {
        a23Idle(tok);
        const pb = window.__pub23;
        if (pb && /\/sw_products$/.test(url) && !pb.tAck) {
            pb.tAck = a23Now();
            if (pb.waitAck) a23PubFinish(true);
        }
    };
    p.then(done, done);
    setTimeout(done, 45000);
}

function a23PatchFirebase() {
    if (window.__a23FbPatched) return true;
    try {
        const fb = window.firebase;
        const Ref = fb && fb.database && fb.database.Reference && fb.database.Reference.prototype;
        if (!Ref || typeof Ref.on !== "function" || typeof Ref.set !== "function") return false;
        window.__a23FbPatched = true;

        const origOn = Ref.on;
        const origSet = Ref.set;

        Ref.set = function () {
            const p = origSet.apply(this, arguments);
            try { a23TrackSet(String(this.toString()), p); } catch (e) {}
            return p;
        };

        Ref.on = function (evt, cb) {
            try {
                if (evt === "value" && typeof cb === "function") {
                    const url = String(this.toString());

                    if (!window.__adminSessionActive && A23_LAZY_PATHS.some(function (s) { return url.endsWith(s); })) {
                        window.__a23LazyOn.push({ ref: this, args: arguments });
                        return cb;
                    }

                    const keys = Object.keys(A23_ECHO);
                    for (let i = 0; i < keys.length; i++) {
                        if (url.endsWith(keys[i])) {
                            const args = Array.prototype.slice.call(arguments);
                            args[1] = a23WrapEcho(keys[i], A23_ECHO[keys[i]], cb);
                            return origOn.apply(this, args);
                        }
                    }
                }
            } catch (e) {}
            return origOn.apply(this, arguments);
        };

        window.__a23OrigOn = origOn;
        return true;
    } catch (e) {
        return false;
    }
}

function a23FlushLazyListeners() {
    const list = window.__a23LazyOn.splice(0);
    const orig = window.__a23OrigOn;
    if (!orig) return;
    list.forEach(function (it) {
        try { orig.apply(it.ref, it.args); } catch (e) {}
    });
}

if (!a23PatchFirebase()) {
    let a23Tries = 0;
    const a23Iv = setInterval(function () {
        if (a23PatchFirebase() || ++a23Tries > 400) clearInterval(a23Iv);
    }, 25);
}

/* Admin panel khulle tokhon admin-only live data (activity / presence) shuru hobe */
const __origOpenInlineAdmin23 = openInlineAdmin;
openInlineAdmin = function () {
    const r = __origOpenInlineAdmin23.apply(this, arguments);
    try { a23FlushLazyListeners(); } catch (e) {}
    return r;
};

/* ---------------------------------------------------------------
   4) Background kaj komano (shobar phone e)
   --------------------------------------------------------------- */
/* Activity section shudhu admin panel khola thakle render hobe */
const __origRenderActivity23 = renderAdminActivitySection;
renderAdminActivitySection = function () {
    const dash = document.getElementById("inline-admin-dashboard");
    if (!dash || dash.style.display === "none") return;
    return __origRenderActivity23.apply(this, arguments);
};

/* trackUserActivity: 4 second er moddhe bar bar likhbe na */
const __origTrack23 = trackUserActivity;
let __lastTrackAt23 = 0;
let __lastTrackLeaving23 = false;
trackUserActivity = function (isLeaving) {
    const now = Date.now();
    if (!isLeaving && !__lastTrackLeaving23 && now - __lastTrackAt23 < 4000) return;
    __lastTrackAt23 = now;
    __lastTrackLeaving23 = Boolean(isLeaving);
    return __origTrack23.apply(this, arguments);
};

/* ---------------------------------------------------------------
   5) innerHTML "+=" loop ke O(n) kora
   (ager moto: proti card e pura list abar parse hoto, ekhon shudhu notun ta)
   --------------------------------------------------------------- */
const A23_BUFFER_IDS = [
    "product-grid", "admin-product-list-box", "admin-orders-container", "admin-discount-products-list",
    "admin-users-list-box", "admin-category-list-box", "admin-brand-list-box", "admin-banner-list-box",
    "all-categories-grid-cards", "brand-grid-cards", "circle-category-bar", "udash-orders-list",
    "udash-wishlist-grid", "cart-items"
];

function a23Bufferize(el) {
    if (!el || el.__buf23) return;
    const d = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
    if (!d || !d.get || !d.set) return;
    let shadow = null;
    try {
        Object.defineProperty(el, "innerHTML", {
            configurable: true,
            get: function () { return shadow !== null ? shadow : d.get.call(el); },
            set: function (v) {
                const s = String(v === null || v === undefined ? "" : v);
                if (shadow !== null && s.length > shadow.length && s.startsWith(shadow)) {
                    el.insertAdjacentHTML("beforeend", s.slice(shadow.length));
                } else {
                    d.set.call(el, s);
                }
                shadow = s;
            }
        });
        el.__buf23 = true;
    } catch (e) {}
}

function a23BufferizeAll() {
    A23_BUFFER_IDS.forEach(function (id) { a23Bufferize(document.getElementById(id)); });
}
a23BufferizeAll();

/* ---------------------------------------------------------------
   6) Admin dashboard: data na bodlale abar shob render korbe na
   --------------------------------------------------------------- */
const A23_DIRTY_KEYS = new Set([
    "sw_products", "sw_categories", "sw_brands", "sw_banners", "sw_config", "sw_social",
    "sw_brand_hero_cfg", "sw_orders", "sw_users", "sw_notifications", "sw_local_notifs",
    "sw_cat_translations", "sw_lang_sections", "sw_site_lang", "sw_lang", "sw_empty_flags",
    "sw_maintenance", "sw_section_font_styles", "sw_alert_prefs"
]);
window.__a23Dirty = true;

const __setItem23 = Storage.prototype.setItem;
Storage.prototype.setItem = function (k) {
    if (this === window.localStorage && A23_DIRTY_KEYS.has(k)) window.__a23Dirty = true;
    return __setItem23.apply(this, arguments);
};

function a23UiSig() {
    let exp = 0;
    try {
        const n = (typeof nowSrv13 === "function") ? nowSrv13() : Date.now();
        (Array.isArray(allProducts) ? allProducts : []).forEach(function (p) {
            if (Number(p.offerEndsAt) > 0 && Number(p.offerEndsAt) <= n) exp++;
        });
    } catch (e) {}
    const val = function (id) { const el = document.getElementById(id); return el ? el.value : ""; };
    return [
        exp,
        (typeof getLangCode === "function" ? getLangCode() : ""),
        (typeof currentAdminOrderFilter !== "undefined" ? currentAdminOrderFilter : ""),
        window.__ord18Date || "",
        val("admin-order-search-input"), val("admin-user-search-input"), val("admin-prod-search-input")
    ].join("|");
}

let __rendered23 = false;
let __lastSig23 = "";
const __origRenderDash23 = renderAdminDashboardData;
renderAdminDashboardData = function () {
    if (isApplyingRemoteSync && typeof isAdminTypingNow === "function" && isAdminTypingNow()) return;

    const sig = a23UiSig();
    if (__rendered23 && !window.__a23Dirty && sig === __lastSig23) return;

    window.__a23Dirty = false;
    try {
        return __origRenderDash23.apply(this, arguments);
    } finally {
        __rendered23 = true;
        __lastSig23 = sig;
        try { a23EnsureSettingsCard(); } catch (e) {}
    }
};

/* Offer expiry hole admin list abar render korte hobe */
if (typeof otmOnOfferChange13 === "function") {
    const __origOtmChange23 = otmOnOfferChange13;
    otmOnOfferChange13 = function () {
        window.__a23Dirty = true;
        return __origOtmChange23.apply(this, arguments);
    };
}

/* ---------------------------------------------------------------
   7) Chobi: choto upload + "ছবি ছোট করুন" (ager boro chobi shob)
   --------------------------------------------------------------- */
function handleGalleryImageUpload(event, targetInputId, previewId, cropPrefixId = null) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showSuccessModal("ভুল ফাইল!", "দয়া করে একটি ছবি (Image) ফাইল সিলেক্ট করুন।", null, true);
        return;
    }

    const tok = a23Busy("ছবি প্রসেস হচ্ছে…");
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = function () {
        try {
            const maxDim = /banner/i.test(String(targetInputId)) ? 1000 : 720;
            let w = img.naturalWidth || img.width;
            let h = img.naturalHeight || img.height;
            const s = Math.min(1, maxDim / Math.max(w, h));
            w = Math.max(1, Math.round(w * s));
            h = Math.max(1, Math.round(h * s));

            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);

            const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
            const inputEl = document.getElementById(targetInputId);
            if (inputEl) {
                inputEl.value = dataUrl;
                inputEl.dispatchEvent(new Event("input", { bubbles: true }));
            }
            const prevEl = previewId ? document.getElementById(previewId) : null;
            if (prevEl) {
                prevEl.src = dataUrl;
                prevEl.style.display = "block";
            }
            if (cropPrefixId) syncMediaCropLive(cropPrefixId, dataUrl);
        } finally {
            URL.revokeObjectURL(url);
            a23Idle(tok);
        }
    };
    img.onerror = function () {
        URL.revokeObjectURL(url);
        a23Idle(tok);
        showSuccessModal("ভুল ফাইল!", "ছবিটি পড়া যায়নি, অন্য একটি ছবি দিন।", null, true);
    };
    img.src = url;
}

function a23IsBigDataUrl(s) {
    return typeof s === "string" && s.indexOf("data:image/") === 0 && s.length > 60000;
}

function a23Recompress(src, maxDim, quality) {
    return new Promise(function (resolve) {
        const img = new Image();
        img.onload = function () {
            try {
                let w = img.naturalWidth || img.width;
                let h = img.naturalHeight || img.height;
                const s = Math.min(1, maxDim / Math.max(w, h));
                w = Math.max(1, Math.round(w * s));
                h = Math.max(1, Math.round(h * s));
                const c = document.createElement("canvas");
                c.width = w;
                c.height = h;
                const ctx = c.getContext("2d");
                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, w, h);
                ctx.drawImage(img, 0, 0, w, h);
                resolve(c.toDataURL("image/jpeg", quality));
            } catch (e) { resolve(src); }
        };
        img.onerror = function () { resolve(src); };
        img.src = src;
    });
}

async function optimizeAllImages23() {
    const jobs = [];
    const add = function (obj, key, max, group) {
        if (obj && typeof obj === "object" && a23IsBigDataUrl(obj[key])) jobs.push({ obj: obj, key: key, max: max, group: group });
    };

    (Array.isArray(allProducts) ? allProducts : []).forEach(function (p) {
        add(p, "img", 720, "products"); add(p, "img2", 720, "products"); add(p, "img3", 720, "products");
    });
    (Array.isArray(categories) ? categories : []).forEach(function (c) { add(c, "img", 400, "categories"); });
    (Array.isArray(brands) ? brands : []).forEach(function (b) { add(b, "img", 600, "brands"); });
    const banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
    banners.forEach(function (b) { add(b, "url", 1000, "banners"); });

    if (!jobs.length) {
        a23Toast("✅ কোনো বড় ছবি নেই, সব ঠিক আছে।", 4000);
        return;
    }

    const tok = a23Busy("ছবি ছোট হচ্ছে…", 2);
    const changed = {};
    let saved = 0;
    let done = 0;

    try {
        for (let i = 0; i < jobs.length; i++) {
            const j = jobs[i];
            const tk = A23.tokens.get(tok);
            if (tk) tk.label = "ছবি ছোট হচ্ছে " + (i + 1) + "/" + jobs.length;
            const src = j.obj[j.key];
            const out = await a23Recompress(src, j.max, 0.72);
            if (out && out.length < src.length * 0.85) {
                saved += src.length - out.length;
                j.obj[j.key] = out;
                changed[j.group] = true;
                done++;
            }
            await new Promise(function (r) { setTimeout(r, 0); });
        }

        if (changed.products) safeLocalStorageSet("sw_products", allProducts);
        if (changed.categories) safeLocalStorageSet("sw_categories", categories);
        if (changed.brands) safeLocalStorageSet("sw_brands", brands);
        if (changed.banners) safeLocalStorageSet("sw_banners", banners);
        refreshAllStoreViewsAfterSync();
    } finally {
        a23Idle(tok);
    }

    window.__a23Dirty = true;
    a23UpdateSizeInfo();
    a23Toast("✅ " + done + "টি ছবি ছোট হয়েছে · " + (saved / 1048576).toFixed(1) + " MB কমেছে", 8000);
}

function a23SizeText() {
    const mb = function (k) { try { return ((localStorage.getItem(k) || "").length / 1048576); } catch (e) { return 0; } };
    const p = mb("sw_products"), c = mb("sw_categories"), b = mb("sw_brands"), n = mb("sw_banners");
    const total = p + c + b + n;
    return "প্রোডাক্ট " + p.toFixed(1) + " MB · ব্যানার " + n.toFixed(1) + " MB · মোট " + total.toFixed(1) +
        " MB" + (total > 3.5 ? "  ⚠ প্রায় ভর্তি (ফোনের সীমা ~5 MB)" : "");
}

function a23UpdateSizeInfo() {
    const el = document.getElementById("a23-size-info");
    if (el) el.textContent = a23SizeText();
}

function a23EnsureSettingsCard() {
    const tab = document.getElementById("tab-settings");
    if (!tab) return;
    if (document.getElementById("a23-opt-card")) { a23UpdateSizeInfo(); return; }

    const card = document.createElement("div");
    card.id = "a23-opt-card";
    card.className = "prod-form-card";
    card.style.marginTop = "14px";
    card.innerHTML = `
        <div class="prod-step-title"><i class="fa-solid fa-gauge-high"></i> Speed Boost: ছবি ছোট করুন</div>
        <div style="font-size:0.78rem; color:#64748b; line-height:1.55; margin-bottom:8px;">
            বড় ছবির কারণে সাইট ও Admin Panel ধীর হয়। এই বাটন সব বড় ছবি ছোট (~720px) করবে। দেখতে প্রায় একই থাকবে, কিন্তু অনেক দ্রুত লোড হবে।
        </div>
        <div id="a23-size-info" style="font-size:0.78rem; font-weight:700; color:#9d174d; background:#fff0f7; border:1px solid #fbcfe8; border-radius:10px; padding:8px 10px; margin-bottom:10px;"></div>
        <button type="button" class="acc-submit-btn" id="a23-opt-btn"><i class="fa-solid fa-compress"></i> ছবি ছোট করুন</button>
    `;
    tab.appendChild(card);
    a23UpdateSizeInfo();

    document.getElementById("a23-opt-btn").addEventListener("click", function () {
        const run = function () { optimizeAllImages23(); };
        if (typeof ntfConfirm === "function") {
            ntfConfirm("সব বড় ছবি ছোট করবেন?", "বড় ছবিগুলো ছোট (~720px) হবে এবং সব ইউজারের কাছে লাইভ আপডেট হবে। আগের বড় ছবি আর ফেরত আসবে না।", "হ্যাঁ, ছোট করুন", run, "pink");
        } else if (window.confirm("সব বড় ছবি ছোট করবেন?")) {
            run();
        }
    });
}

/* ---------------------------------------------------------------
   8) Init
   --------------------------------------------------------------- */
window.addEventListener("load", function () {
    ensureA23UI();
    a23BufferizeAll();
    setTimeout(a23BufferizeAll, 800);
    if (!window.__a23FbPatched) a23PatchFirebase();
    setTimeout(function () { try { a23EnsureSettingsCard(); } catch (e) {} }, 900);
});
