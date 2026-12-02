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

const KEY_TO_DB_NODE = {
    "sw_products": "products",
    "sw_categories": "categories",
    "sw_brands": "brands",
    "sw_banners": "banners",
    "sw_config": "config",
    "sw_social": "social",
    "sw_brand_hero_cfg": "brandHeroConfig",
    "sw_orders": "orders",
    "sw_users": "users",
    "sw_order_serial": "orderSerial",
    "sw_site_lang": "siteLang"
};

const FIREBASE_SYNC_KEYS = Object.keys(KEY_TO_DB_NODE);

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
const pendingPushTimers = {};
const lastPushedSerialized = {};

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

function notifyLiveBadgeState() {
    if (typeof window.refreshFirebaseLiveUI === "function") {
        window.refreshFirebaseLiveUI();
    }
}

function initFirebaseRealtimeSync() {
    try {
        if (firebaseInitialized && firebaseDb) {
            if (!firebaseListenersAttached) attachFirebaseListeners();
            notifyLiveBadgeState();
            return true;
        }

        if (typeof window.firebase === "undefined" || !window.firebase.database) {
            firebaseConnectionState = "waiting_sdk";
            notifyLiveBadgeState();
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
                notifyLiveBadgeState();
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
        notifyLiveBadgeState();
        return true;
    } catch (err) {
        firebaseConnectionState = "error";
        notifyLiveBadgeState();
        if (firebaseInitRetries < 30) {
            firebaseInitRetries++;
            setTimeout(initFirebaseRealtimeSync, 250);
        }
        return false;
    }
}

function writePayloadToFirebaseImmediate(key, payload) {
    if (!firebaseInitialized || !firebaseDb || isApplyingRemoteSync) return;
    try {
        const cleanPayload = sanitizeForFirebase(payload);
        const serialized = JSON.stringify(cleanPayload);
        lastPushedSerialized[key] = serialized;

        const promises = [firebaseDb.ref(`store_sync/${key}`).set(cleanPayload)];
        const directNode = KEY_TO_DB_NODE[key];
        if (directNode) {
            promises.push(firebaseDb.ref(`store_sync/${directNode}`).set(cleanPayload));
        }

        Promise.all(promises).then(() => {
            lastFirebaseSyncAt = Date.now();
        }).catch(() => {});
    } catch (err) {}
}

function pushStoreKeyToFirebase(key, value) {
    if (!firebaseInitialized || !firebaseDb || isApplyingRemoteSync) return;
    if (!FIREBASE_SYNC_KEYS.includes(key)) return;

    clearTimeout(pendingPushTimers[key]);
    pendingPushTimers[key] = setTimeout(() => {
        writePayloadToFirebaseImmediate(key, value);
    }, 120);
}

function syncAllLocalStoreToFirebase() {
    if (!firebaseInitialized || !firebaseDb) return;
    FIREBASE_SYNC_KEYS.forEach(key => {
        const raw = localStorage.getItem(key);
        if (raw !== null) {
            const parsed = key === "sw_order_serial" ? Number(raw) : safeJsonParse(key, null);
            if (parsed !== null && parsed !== undefined) {
                writePayloadToFirebaseImmediate(key, parsed);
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
                    writePayloadToFirebaseImmediate(key, localVal);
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
        notifyLiveBadgeState();
        if (firebaseConnectionState === "connected") {
            trackUserActivity(false);
        }
    });

    firebaseDb.ref("store_sync/sw_products").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        const normalized = normalizeProductsList(val);
        const serialized = JSON.stringify(normalized);
        if (localStorage.getItem("sw_products") === serialized && Array.isArray(window.allProducts)) return;

        isApplyingRemoteSync = true;
        allProducts = normalized;
        localStorage.setItem("sw_products", serialized);
        brands = normalizeBrandsArray(safeJsonParse("sw_brands", defaultBrands), allProducts);
        filterProducts();
        renderBrandsUI();
        renderAdminDashboardData();
        notifyLiveBadgeState();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_products" } }));
    });

    firebaseDb.ref("store_sync/sw_categories").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        const normalized = normalizeCategoriesArray(val);
        const serialized = JSON.stringify(normalized);
        if (localStorage.getItem("sw_categories") === serialized) return;

        isApplyingRemoteSync = true;
        categories = normalized;
        localStorage.setItem("sw_categories", serialized);
        renderCategoriesUI();
        renderAdminDashboardData();
        notifyLiveBadgeState();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_categories" } }));
    });

    firebaseDb.ref("store_sync/sw_brands").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        const normalized = normalizeBrandsArray(val, allProducts);
        const serialized = JSON.stringify(normalized);
        if (localStorage.getItem("sw_brands") === serialized) return;

        isApplyingRemoteSync = true;
        brands = normalized;
        localStorage.setItem("sw_brands", serialized);
        renderBrandsUI();
        renderAdminDashboardData();
        notifyLiveBadgeState();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_brands" } }));
    });

    firebaseDb.ref("store_sync/sw_banners").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val) || !val.length) return;
        const norm = normalizeBannersArray(val);
        const serialized = JSON.stringify(norm);
        if (localStorage.getItem("sw_banners") === serialized) return;

        isApplyingRemoteSync = true;
        localStorage.setItem("sw_banners", serialized);
        renderBanners();
        renderAdminDashboardData();
        notifyLiveBadgeState();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_banners" } }));
    });

    firebaseDb.ref("store_sync/sw_config").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        const merged = { ...safeJsonParse("sw_config", {}), ...val };
        if (!merged.password) merged.password = DEFAULT_ADMIN_PASS;
        const serialized = JSON.stringify(merged);
        if (localStorage.getItem("sw_config") === serialized) return;

        isApplyingRemoteSync = true;
        localStorage.setItem("sw_config", serialized);
        loadAdminSettingsToUI();
        updateCheckoutTotalSummary();
        notifyLiveBadgeState();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_config" } }));
    });

    firebaseDb.ref("store_sync/sw_social").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        const serialized = JSON.stringify(val);
        if (localStorage.getItem("sw_social") === serialized) return;

        isApplyingRemoteSync = true;
        localStorage.setItem("sw_social", serialized);
        renderAdminDashboardData();
        notifyLiveBadgeState();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_social" } }));
    });

    firebaseDb.ref("store_sync/sw_brand_hero_cfg").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        const serialized = JSON.stringify(val);
        if (localStorage.getItem("sw_brand_hero_cfg") === serialized) return;

        isApplyingRemoteSync = true;
        localStorage.setItem("sw_brand_hero_cfg", serialized);
        renderBrandsUI();
        loadBrandHeroInputsInAdmin();
        notifyLiveBadgeState();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_brand_hero_cfg" } }));
    });

    firebaseDb.ref("store_sync/sw_order_serial").on("value", (snap) => {
        const val = Number(snap.val());
        if (!Number.isInteger(val) || val < START_ORDER_SERIAL - 1 || val > MAX_SAFE_SERIAL) return;
        isApplyingRemoteSync = true;
        const curLocal = Number(localStorage.getItem("sw_order_serial") || (START_ORDER_SERIAL - 1));
        if (val > curLocal) {
            localStorage.setItem("sw_order_serial", String(val));
        }
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
    });

    firebaseDb.ref("store_sync/sw_orders").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        isApplyingRemoteSync = true;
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
        renderAdminDashboardData();
        notifyLiveBadgeState();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_orders" } }));
    });

    firebaseDb.ref("store_sync/sw_users").on("value", (snap) => {
        const val = snap.val();
        if (!Array.isArray(val)) return;
        isApplyingRemoteSync = true;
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
        notifyLiveBadgeState();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
        window.dispatchEvent(new CustomEvent("firebase:synced", { detail: { key: "sw_users" } }));
    });

    firebaseDb.ref("store_sync/user_presence").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        isApplyingRemoteSync = true;
        const mergedPresence = { ...safeJsonParse("sw_user_presence", {}), ...val };
        localStorage.setItem("sw_user_presence", JSON.stringify(mergedPresence));
        renderAdminUsersSection();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
    });

    firebaseDb.ref("store_sync/user_activity").on("value", (snap) => {
        const val = snap.val();
        isApplyingRemoteSync = true;
        const nextActivity = (val && typeof val === "object") ? val : {};
        localStorage.setItem("sw_user_activity", JSON.stringify(nextActivity));
        renderAdminActivitySection();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
    });

    firebaseDb.ref("store_sync/saved_addresses").on("value", (snap) => {
        const val = snap.val();
        if (!val || typeof val !== "object") return;
        isApplyingRemoteSync = true;
        Object.keys(val).forEach(addrKey => {
            if (addrKey && val[addrKey] && typeof val[addrKey] === "object") {
                localStorage.setItem(`sw_saved_address_${addrKey}`, JSON.stringify(val[addrKey]));
            }
        });
        applySavedAddressToCheckout();
        lastFirebaseSyncAt = Date.now();
        isApplyingRemoteSync = false;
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
        const strVal = typeof value === "string" ? value : JSON.stringify(value);
        localStorage.setItem(key, strVal);
        if (FIREBASE_SYNC_KEYS.includes(key) && !isApplyingRemoteSync) {
            const payload = key === "sw_order_serial"
                ? Number(strVal)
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
        localStorage.getItem("sw_site_lang") ||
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

function refreshNewMediaCropper(kind) {
    if (kind === "cat") {
        const val = document.getElementById("new-cat-img")?.value.trim() || "";
        syncMediaCropLive("new-cat", val);
    } else if (kind === "brand") {
        const val = document.getElementById("new-brand-img-input")?.value.trim() || "";
        syncMediaCropLive("new-brand", val);
    } else if (kind === "banner") {
        const val = document.getElementById("new-banner-url")?.value.trim() || "";
        syncMediaCropLive("new-banner", val);
    }
}

function resetNewMediaCropper(kind) {
    if (kind === "cat") resetMediaCrop("new-cat");
    else if (kind === "brand") resetMediaCrop("new-brand");
    else if (kind === "banner") resetMediaCrop("new-banner");
}

function updateNewMediaCropper(kind) {
    refreshNewMediaCropper(kind);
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
            <div class="qty-controls" style="border:1px solid var(--border-color); border-radius:8px; padding:4px 8px;">
                <button onclick="updateDetailQty(-1)">-</button>
                <span id="det-qty-val">1</span>
                <button onclick="updateDetailQty(1)">+</button>
            </div>
            <button style="flex:1; min-width:130px; background:var(--pink-primary); color:white; border:none; padding:11px 16px; border-radius:8px; cursor:pointer; font-size:0.9rem; font-weight:bold;" onclick="addDetailProductToCart()">
                <i class="fa-solid fa-cart-plus"></i> কার্টে যোগ করুন
            </button>
            <button style="flex:1; min-width:130px; background:#059669; color:white; border:none; padding:11px 16px; border-radius:8px; cursor:pointer; font-size:0.9rem; font-weight:bold;" onclick="buyDetailProductNow()">
                <i class="fa-solid fa-bolt"></i> এখনই কিনুন
            </button>
        `;
    }

    setViewVisibility("product-details-view");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function changeMainDetailImage(imgUrl, thumbEl) {
    document.getElementById("det-main-img").src = imgUrl;
    document.querySelectorAll(".thumb-item").forEach(t => t.classList.remove("active"));
    if (thumbEl) thumbEl.classList.add("active");
}

function updateDetailQty(delta) {
    if (currentDetailQty + delta >= 1) {
        currentDetailQty += delta;
        const qtySpan = document.getElementById("det-qty-val");
        if (qtySpan) qtySpan.innerText = currentDetailQty;
        if (currentDetailProduct) {
            document.getElementById("det-price").innerHTML = formatPriceHtml(currentDetailProduct, currentDetailQty);
        }
    }
}

function addDetailProductToCart() {
    if (!currentDetailProduct) return;
    if ((currentDetailProduct.stock || "Available") !== "Available") {
        showSuccessModal("স্টক নেই!", "এই প্রোডাক্টটি বর্তমানে অর্ডার করার জন্য উপলব্ধ নয়।", null, true);
        return;
    }
    addToCart(currentDetailProduct.id, currentDetailQty);
    showSuccessModal("কার্টে যুক্ত হয়েছে!", `${currentDetailQty}টি ${currentDetailProduct.name} কার্টে যুক্ত হয়েছে!`);
}

function buyDetailProductNow() {
    if (!currentDetailProduct) return;
    if ((currentDetailProduct.stock || "Available") !== "Available") {
        showSuccessModal("স্টক নেই!", "এই প্রোডাক্টটি বর্তমানে অর্ডার করার জন্য উপলব্ধ নয়।", null, true);
        return;
    }
    addToCart(currentDetailProduct.id, currentDetailQty);
    showCheckoutView();
}

function renderProducts(list) {
    removeProductRatingUI();
    const grid = document.getElementById("product-grid");
    const badge = document.getElementById("total-prod-badge");
    if (!grid) return;

    grid.innerHTML = "";
    if (badge) badge.innerText = `${list.length} টি পণ্য`;

    if (list.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:var(--text-muted); padding:25px;">কোনো প্রোডাক্ট পাওয়া যায়নি।</p>`;
        return;
    }

    list.forEach(p => {
        const isWished = wishlist.includes(p.id);
        const stockStatus = p.stock || "Available";
        const pct = getDiscountPercent(p);
        const flatTk = getFlatDiscountTk(p);

        let badgeHtml = "";
        if (stockStatus === "Stock Out") {
            badgeHtml = `<div class="product-badge badge-stockout">Stock Out</div>`;
        } else if (stockStatus === "Coming Soon") {
            badgeHtml = `<div class="product-badge badge-coming">Coming Soon</div>`;
        } else if (pct > 0 && flatTk > 0) {
            badgeHtml = `<div class="product-badge badge-discount">${pct}% OFF + ৳${flatTk} ছাড়</div>`;
        } else if (flatTk > 0) {
            badgeHtml = `<div class="product-badge badge-flat-sar">৳${flatTk} ছাড়</div>`;
        } else if (pct > 0) {
            badgeHtml = `<div class="product-badge badge-discount">${pct}% OFF</div>`;
        } else if (p.isNew) {
            badgeHtml = `<div class="product-badge badge-new">New</div>`;
        }

        let buttonHtml = "";
        if (stockStatus === "Stock Out") {
            buttonHtml = `<button class="add-to-cart-btn btn-disabled" disabled><i class="fa-solid fa-ban"></i> স্টক আউট</button>`;
        } else if (stockStatus === "Coming Soon") {
            buttonHtml = `<button class="add-to-cart-btn btn-coming-soon" disabled><i class="fa-regular fa-clock"></i> শীঘ্রই আসছে</button>`;
        } else {
            buttonHtml = `<button class="add-to-cart-btn" onclick="addToCart(${p.id})"><i class="fa-solid fa-cart-plus"></i> কার্টে যোগ করুন</button>`;
        }

        const priceHtml = formatPriceHtml(p, 1);
        const styledTitleHtml = formatStyledProductTitleHtml(p);

        grid.innerHTML += `
            <div class="product-card">
                <div class="product-img-wrap" onclick="openProductDetails(${p.id})">
                    ${badgeHtml}
                    <button class="wishlist-btn ${isWished ? "active" : ""}" onclick="event.stopPropagation(); toggleWishlist(${p.id})">
                        <i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i>
                    </button>
                    <img src="${escapeHtmlAttr(p.img)}" alt="${escapeHtmlAttr(p.name)}" onerror="this.src='https://via.placeholder.com/150/fff0f3/e83e8c?text=Beauty'">
                </div>
                <div class="product-info">
                    <div class="product-brand-label">${escapeHtmlAttr(p.brand || "Glazed by K-Beauty")}</div>
                    <h4 class="product-title" onclick="openProductDetails(${p.id})">${styledTitleHtml}</h4>
                    <div class="price-row">${priceHtml}</div>
                    ${buttonHtml}
                </div>
            </div>
        `;
    });
}

function filterProducts() {
    const searchInput = document.getElementById("search-input");
    const q = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const titleEl = document.getElementById("current-cat-title");

    const filtered = allProducts.filter(p => {
        const matchCat = currentCategory === "সব" || p.category === currentCategory;
        const matchBrand = currentBrand === "সব ব্র্যান্ড" || p.brand === currentBrand;
        const matchSearch = !q ||
            (p.name && p.name.toLowerCase().includes(q)) ||
            (p.brand && p.brand.toLowerCase().includes(q)) ||
            (p.category && p.category.toLowerCase().includes(q));
        return matchCat && matchBrand && matchSearch;
    });

    const allLabel = isEnglishSiteActive() ? "All Products" : "সব প্রোডাক্ট";
    const shownCatLabel = getDisplayCategoryName(currentCategory);

    if (titleEl) {
        if (q) {
            titleEl.innerText = isEnglishSiteActive() ? `Search: "${q}"` : `সার্চ: "${q}"`;
        } else if (currentBrand !== "সব ব্র্যান্ড") {
            titleEl.innerText = currentBrand;
        } else if (currentCategory !== "সব") {
            titleEl.innerText = shownCatLabel;
        } else {
            titleEl.innerText = allLabel;
        }
    }

    renderProducts(filtered);
}

function toggleCart(open = null) {
    if (enforceBannedUserGuard()) return;
    const sidebar = document.getElementById("cart-sidebar");
    const overlay = document.querySelectorAll(".drawer-overlay")[1];

    if (open === true) {
        sidebar.classList.add("active");
        overlay.classList.add("active");
    } else if (open === false) {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    } else {
        sidebar.classList.toggle("active");
        overlay.classList.toggle("active");
    }
}

function addToCart(id, qtyToAdd = 1) {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    const prod = allProducts.find(p => p.id === id);
    if (!prod || (prod.stock || "Available") !== "Available") return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += qtyToAdd;
    } else {
        cart.push({ ...prod, qty: qtyToAdd });
    }
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartCountBadge = document.getElementById("cart-count");
    const cartTotalSpan = document.getElementById("cart-total");

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountBadge) cartCountBadge.innerText = totalItems;

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-msg">কার্টে এখনো কোনো প্রোডাক্ট নেই।</p>`;
        if (cartTotalSpan) cartTotalSpan.innerText = "0";
        return;
    }

    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const liveProd = allProducts.find(p => p.id === item.id) || item;
        const unitPrice = getEffectiveUnitPrice(liveProd);
        const itemTotal = unitPrice * item.qty;
        total += itemTotal;

        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${escapeHtmlAttr(liveProd.img)}" alt="${escapeHtmlAttr(liveProd.name)}" onerror="this.src='https://via.placeholder.com/60/fff0f3/e83e8c?text=Item'">
                <div class="cart-item-info">
                    <h5>${escapeHtmlAttr(liveProd.name)}</h5>
                    <p>৳${unitPrice} × ${item.qty} = ৳${itemTotal}</p>
                    <div class="qty-controls">
                        <button onclick="changeQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty(${item.id}, 1)">+</button>
                        <button class="remove-item-btn" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
    });

    if (cartTotalSpan) cartTotalSpan.innerText = total;
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
}

function saveCart() {
    safeLocalStorageSet("sw_cart", cart);
}

function toggleWishlist(id) {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    const idx = wishlist.indexOf(id);
    if (idx === -1) wishlist.push(id);
    else wishlist.splice(idx, 1);

    safeLocalStorageSet("sw_wishlist", wishlist);
    filterProducts();
    renderWishlistGrid();
    refreshAccountCounters();
}

function renderWishlistGrid() {
    const wishGrid = document.getElementById("udash-wishlist-grid");
    if (!wishGrid) return;

    wishGrid.innerHTML = "";
    const wishedProducts = allProducts.filter(p => wishlist.includes(p.id));

    if (wishedProducts.length === 0) {
        wishGrid.innerHTML = `<p style="color:var(--text-muted); font-size:0.85rem;">আপনার পছন্দের তালিকায় কোনো পণ্য নেই।</p>`;
        return;
    }

    wishedProducts.forEach(p => {
        const effPrice = getEffectiveUnitPrice(p);
        wishGrid.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; border:1px solid var(--border-color); border-radius:8px; padding:8px; background:#fff;">
                <div style="display:flex; align-items:center; gap:8px;">
                    <img src="${escapeHtmlAttr(p.img)}" style="width:45px; height:45px; object-fit:cover; border-radius:6px;">
                    <div>
                        <div style="font-weight:bold; font-size:0.85rem;">${escapeHtmlAttr(p.name)}</div>
                        <div style="color:var(--pink-primary); font-weight:bold; font-size:0.8rem;">৳${effPrice}</div>
                    </div>
                </div>
                <div style="display:flex; gap:6px;">
                    <button style="background:var(--pink-primary); color:white; border:none; padding:5px 10px; border-radius:6px; cursor:pointer; font-size:0.75rem;" onclick="addToCart(${p.id}); toggleCart(true);">কার্টে নিন</button>
                    <button style="background:#fee2e2; color:#ef4444; border:none; padding:5px 8px; border-radius:6px; cursor:pointer; font-size:0.75rem;" onclick="toggleWishlist(${p.id})"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `;
    });
}

function getDeliveryChargeAmount() {
    const config = safeJsonParse("sw_config", {});
    const areaSelect = document.getElementById("order-delivery-area");
    const distSelect = document.getElementById("order-district");
    const distVal = distSelect ? distSelect.value : "";

    let area = areaSelect ? areaSelect.value : "inside";
    const detected = detectDeliveryAreaByDistrict(distVal);
    if (detected) {
        area = detected;
        if (areaSelect) areaSelect.value = detected;
    }

    const insideFee = Number(config.insideTk) || 60;
    const outsideFee = Number(config.outsideTk) || 120;
    return area === "outside" ? outsideFee : insideFee;
}

function getCartSubtotalAmount() {
    return cart.reduce((sum, item) => {
        const liveProd = allProducts.find(p => p.id === item.id) || item;
        const unitPrice = getEffectiveUnitPrice(liveProd);
        return sum + (unitPrice * item.qty);
    }, 0);
}

function updateCheckoutTotalSummary() {
    const subtotalEl = document.getElementById("chk-subtotal");
    const delFeeEl = document.getElementById("chk-delivery-fee");
    const grandTotalEl = document.getElementById("chk-grand-total");

    const subtotal = getCartSubtotalAmount();
    const deliveryFee = getDeliveryChargeAmount();
    const grandTotal = subtotal + deliveryFee;

    if (subtotalEl) subtotalEl.innerText = subtotal;
    if (delFeeEl) delFeeEl.innerText = deliveryFee;
    if (grandTotalEl) grandTotalEl.innerText = grandTotal;
}

function renderCheckoutOrderSummary() {
    const summaryBox = document.getElementById("checkout-order-summary-box");
    if (!summaryBox) return;

    if (!cart || cart.length === 0) {
        summaryBox.innerHTML = `<p class="empty-msg">কোনো প্রোডাক্ট সিলেক্ট করা হয়নি।</p>`;
        updateCheckoutTotalSummary();
        return;
    }

    summaryBox.innerHTML = "";
    cart.forEach(item => {
        const liveProd = allProducts.find(p => p.id === item.id) || item;
        const unitPrice = getEffectiveUnitPrice(liveProd);
        const lineTotal = unitPrice * item.qty;

        summaryBox.innerHTML += `
            <div class="checkout-summary-item">
                <div class="checkout-item-left">
                    <img src="${escapeHtmlAttr(liveProd.img)}" alt="${escapeHtmlAttr(liveProd.name)}" onerror="this.src='https://via.placeholder.com/46/fff0f3/e83e8c?text=Item'">
                    <div>
                        <div class="checkout-item-name">${escapeHtmlAttr(liveProd.name)}</div>
                        <div class="checkout-item-meta">৳${unitPrice} × ${item.qty}</div>
                    </div>
                </div>
                <div class="checkout-item-total">৳${lineTotal}</div>
            </div>
        `;
    });

    updateCheckoutTotalSummary();
}

function proceedToCheckout() {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    if (cart.length === 0) {
        showSuccessModal("কার্ট খালি!", "অর্ডার করতে আগে কার্টে পণ্য যুক্ত করুন।", null, true);
        return;
    }
    toggleCart(false);
    showCheckoutView();
}

function getNextSequentialOrderId() {
    const orders = safeJsonParse("sw_orders", []);
    let maxExistingId = START_ORDER_SERIAL - 1;

    orders.forEach(o => {
        const numId = Number(o && o.id);
        if (Number.isInteger(numId) && numId >= START_ORDER_SERIAL && numId <= MAX_SAFE_SERIAL && numId > maxExistingId) {
            maxExistingId = numId;
        }
    });

    const savedSerial = Number(localStorage.getItem("sw_order_serial") || 0);
    const validSavedSerial = (Number.isInteger(savedSerial) && savedSerial >= START_ORDER_SERIAL - 1 && savedSerial <= MAX_SAFE_SERIAL)
        ? savedSerial
        : (START_ORDER_SERIAL - 1);

    const nextId = Math.max(maxExistingId, validSavedSerial) + 1;
    safeLocalStorageSet("sw_order_serial", String(nextId));
    return nextId;
}

function finalizeAppOrder() {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);

    const nameInput = getCheckoutCustomerNameInput();
    const customerName = nameInput ? nameInput.value.trim() : "";

    const distSelect = document.getElementById("order-district");
    const searchInput = document.getElementById("district-search-input");
    const areaSelect = document.getElementById("order-delivery-area");

    const district = (distSelect && distSelect.value.trim()) || (searchInput && searchInput.value.trim()) || "";
    let deliveryArea = areaSelect ? areaSelect.value : "inside";
    const detected = detectDeliveryAreaByDistrict(district);
    if (detected) {
        deliveryArea = detected;
        if (areaSelect) areaSelect.value = detected;
    }

    const thana = document.getElementById("order-thana").value.trim();
    const fullAddress = document.getElementById("order-full-address").value.trim();
    const phone = normalizeBdPhone(document.getElementById("order-phone").value.trim());

    if (!customerName) {
        showSuccessModal("নাম প্রয়োজন!", "দয়া করে আপনার নাম লিখুন।", null, true);
        return;
    }

    if (!district || !thana || !fullAddress || !phone) {
        showSuccessModal("তথ্য অসম্পূর্ণ!", "দয়া করে জেলা, থানা, সম্পূর্ণ ঠিকানা ও মোবাইল নম্বর দিন।", null, true);
        return;
    }

    if (!isValidBdPhone(phone)) {
        showSuccessModal("ভুল মোবাইল নম্বর!", "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)।", null, true);
        return;
    }

    const subtotal = getCartSubtotalAmount();
    const deliveryFee = getDeliveryChargeAmount();
    const total = subtotal + deliveryFee;

    const orderItems = cart.map(item => {
        const liveProd = allProducts.find(p => p.id === item.id) || item;
        return {
            id: item.id,
            name: item.name,
            qty: item.qty,
            price: getEffectiveUnitPrice(liveProd)
        };
    });

    const prodSummary = orderItems.map(i => `${i.name} (${i.qty}x)`).join(", ");
    const orderId = getNextSequentialOrderId();

    const orders = safeJsonParse("sw_orders", []);
    const newOrder = {
        id: orderId,
        clientKey: getUniqueClientKey(),
        userPhone: currentUser && currentUser.phone ? normalizeBdPhone(currentUser.phone) : phone,
        customerName,
        name: customerName,
        phone,
        district,
        thana,
        fullAddress,
        address: `${fullAddress}, ${thana}, ${district}`,
        deliveryArea,
        subtotal,
        deliveryFee,
        total,
        productSummary: prodSummary,
        items: orderItems,
        status: "Pending",
        date: new Date().toLocaleDateString("bn-BD"),
        timestamp: Date.now()
    };

    orders.unshift(newOrder);
    safeLocalStorageSet("sw_orders", orders);

    saveUserAddressToStorage({
        customerName,
        name: customerName,
        district,
        thana,
        fullAddress,
        phone,
        area: deliveryArea
    });

    cart = [];
    saveCart();
    updateCartUI();
    refreshAccountCounters();
    renderUserOrdersHistory();
    renderUserPaymentHistory();

    showSuccessModal(
        "অর্ডার সফলভাবে সম্পন্ন হয়েছে!",
        `আপনার অর্ডার আইডি #${orderId} সফলভাবে গ্রহণ করা হয়েছে। মোট প্রদেয় ৳${total}।`,
        () => { showShopView(); }
    );
}

function orderViaWhatsApp() {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);
    if (cart.length === 0) {
        showSuccessModal("কার্ট খালি!", "অর্ডার করতে আগে কার্টে পণ্য যুক্ত করুন।", null, true);
        return;
    }
    const config = safeJsonParse("sw_config", {});
    const phone = (config.phone || "8801339885546").replace(/[^0-9]/g, "");
    let total = 0;
    let msg = "আসসালামু আলাইকুম! আমি নিচের পণ্যগুলো অর্ডার করতে চাচ্ছি:\n\n";
    cart.forEach(item => {
        const liveProd = allProducts.find(p => p.id === item.id) || item;
        const unitPrice = getEffectiveUnitPrice(liveProd);
        const lineTotal = unitPrice * item.qty;
        total += lineTotal;
        msg += `• ${item.name} (${item.qty}x) = ৳${lineTotal}\n`;
    });
    msg += `\nমোট মূল্য: ৳${total}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
}

function switchAccountTab(tab) {
    const loginTab = document.getElementById("btn-login-tab");
    const signupTab = document.getElementById("btn-signup-tab");
    const loginBox = document.getElementById("login-form-box");
    const signupBox = document.getElementById("signup-form-box");

    if (tab === "login") {
        loginTab.classList.add("active");
        signupTab.classList.remove("active");
        loginBox.style.display = "block";
        signupBox.style.display = "none";
    } else {
        signupTab.classList.add("active");
        loginTab.classList.remove("active");
        signupBox.style.display = "block";
        loginBox.style.display = "none";
    }
}

function togglePassVisibility(inputId, iconEl) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === "password") {
        input.type = "text";
        iconEl.classList.remove("fa-eye");
        iconEl.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        iconEl.classList.remove("fa-eye-slash");
        iconEl.classList.add("fa-eye");
    }
}

function submitAccount(type) {
    const users = safeJsonParse("sw_users", []);

    if (type === "signup") {
        const name = document.getElementById("signup-name").value.trim();
        const phone = normalizeBdPhone(document.getElementById("signup-phone").value.trim());
        const pass = document.getElementById("signup-pass").value.trim();

        if (!name || !phone || !pass) {
            showSuccessModal("তথ্য অসম্পূর্ণ!", "দয়া করে আপনার নাম, মোবাইল নম্বর ও পাসওয়ার্ড দিন।", null, true);
            return;
        }
        if (!isValidBdPhone(phone)) {
            showSuccessModal("ভুল মোবাইল নম্বর!", "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)।", null, true);
            return;
        }
        if (pass.length < 6) {
            showSuccessModal("দুর্বল পাসওয়ার্ড!", "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।", null, true);
            return;
        }
        if (users.some(u => normalizeBdPhone(u.phone) === phone)) {
            showSuccessModal("অ্যাকাউন্ট বিদ্যমান!", "এই মোবাইল নম্বর দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট খোলা আছে।", null, true);
            return;
        }

        const newUser = {
            id: Date.now(),
            clientKey: getUniqueClientKey(),
            name,
            phone,
            pass,
            isBanned: false,
            createdAt: new Date().toLocaleDateString("bn-BD")
        };
        users.push(newUser);
        safeLocalStorageSet("sw_users", users);

        currentUser = newUser;
        localStorage.setItem("sw_logged_user", JSON.stringify(currentUser));
        recordUserPresence(false);
        checkAuthUIState();
        showSuccessModal("স্বাগতম!", "আপনার অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!");
    } else {
        const phone = normalizeBdPhone(document.getElementById("login-phone").value.trim());
        const pass = document.getElementById("login-pass").value.trim();

        const found = users.find(u => normalizeBdPhone(u.phone) === phone && u.pass === pass);
        if (!found) {
            showSuccessModal("লগইন ব্যর্থ!", "মোবাইল নম্বর অথবা পাসওয়ার্ড সঠিক নয়।", null, true);
            return;
        }

        if (found.isBanned) {
            showSuccessModal(
                "অ্যাকাউন্ট ব্যান করা হয়েছে!",
                "অ্যাডমিন আপনার অ্যাকাউন্টটি ব্যান করেছেন। লগইন করা সম্ভব নয়।",
                null,
                true
            );
            return;
        }

        found.clientKey = getUniqueClientKey();
        safeLocalStorageSet("sw_users", users);

        currentUser = found;
        localStorage.setItem("sw_logged_user", JSON.stringify(currentUser));
        recordUserPresence(false);
        checkAuthUIState();
        showSuccessModal("সফলভাবে লগইন হয়েছে!", `স্বাগতম, ${found.name}!`);
    }
}

function checkAuthUIState() {
    const authBox = document.getElementById("auth-container");
    const dashCard = document.getElementById("user-dashboard-card");

    if (currentUser && !isCurrentUserBannedInStore()) {
        if (authBox) authBox.style.display = "none";
        if (dashCard) dashCard.style.display = "block";
        const welcomeTitle = document.getElementById("udash-welcome-title");
        if (welcomeTitle) welcomeTitle.innerText = `Welcome, ${currentUser.name}!`;
        backToAccountMenu();
        refreshAccountCounters();
        recordUserPresence(false);
    } else {
        if (authBox) authBox.style.display = "block";
        if (dashCard) dashCard.style.display = "none";
    }
}

function backToAccountMenu() {
    const menuView = document.getElementById("my-account-menu-view");
    const subpanelBox = document.getElementById("account-subpanel-box");
    if (menuView) menuView.style.display = "block";
    if (subpanelBox) subpanelBox.style.display = "none";
    refreshAccountCounters();
}

function switchMyAccountTab(tabName) {
    if (enforceBannedUserGuard()) return;
    recordUserPresence(false);

    const menuView = document.getElementById("my-account-menu-view");
    const subpanelBox = document.getElementById("account-subpanel-box");
    const headingEl = document.getElementById("subpanel-heading");

    if (menuView) menuView.style.display = "none";
    if (subpanelBox) subpanelBox.style.display = "block";

    document.querySelectorAll(".ac-sub-pane").forEach(el => el.style.display = "none");

    const titleMap = {
        profile: "My Profile",
        orders: "My Orders",
        addresses: "My Address",
        wishlist: "Wishlist",
        payments: "Payment History",
        password: "Change Password",
        support: "Help & Support"
    };
    if (headingEl) headingEl.innerText = titleMap[tabName] || "My Account";

    const targetPane = document.getElementById(`ac-pane-${tabName}`);
    if (targetPane) targetPane.style.display = "block";

    if (tabName === "profile") {
        document.getElementById("edit-acc-name").value = currentUser ? (currentUser.name || "") : "";
        document.getElementById("edit-acc-phone").value = currentUser ? (currentUser.phone || "") : "";
    } else if (tabName === "orders") {
        renderUserOrdersHistory();
    } else if (tabName === "addresses") {
        loadSavedAddressIntoAccountForm();
    } else if (tabName === "wishlist") {
        renderWishlistGrid();
    } else if (tabName === "payments") {
        renderUserPaymentHistory();
    }
}

function refreshAccountCounters() {
    const orders = getCurrentUserOrders();
    const ordersSub = document.getElementById("tile-orders-sub");
    const wishSub = document.getElementById("tile-wishlist-sub");

    if (ordersSub) {
        ordersSub.innerText = `${orders.length} ${orders.length === 1 ? "order" : "orders"} placed`;
    }
    if (wishSub) {
        wishSub.innerText = `${wishlist.length} ${wishlist.length === 1 ? "item" : "items"} saved`;
    }
}

function saveAccountDetails() {
    if (enforceBannedUserGuard()) return;
    const newName = document.getElementById("edit-acc-name").value.trim();
    if (!newName) {
        showSuccessModal("নাম খালি!", "দয়া করে আপনার নাম লিখুন।", null, true);
        return;
    }

    currentUser.name = newName;
    localStorage.setItem("sw_logged_user", JSON.stringify(currentUser));

    const users = safeJsonParse("sw_users", []);
    const idx = users.findIndex(u => normalizeBdPhone(u.phone) === normalizeBdPhone(currentUser.phone));
    if (idx !== -1) {
        users[idx].name = newName;
        safeLocalStorageSet("sw_users", users);
    }

    const welcomeTitle = document.getElementById("udash-welcome-title");
    if (welcomeTitle) welcomeTitle.innerText = `Welcome, ${newName}!`;
    showSuccessModal("আপডেট সম্পন্ন!", "আপনার প্রোফাইল তথ্য সফলভাবে সেভ হয়েছে।");
}

function changeUserPassword() {
    if (enforceBannedUserGuard()) return;
    const currPass = document.getElementById("curr-acc-pass").value.trim();
    const newPass = document.getElementById("new-acc-pass").value.trim();

    if (!currPass || !newPass) {
        showSuccessModal("তথ্য অসম্পূর্ণ!", "বর্তমান ও নতুন উভয় পাসওয়ার্ড লিখুন।", null, true);
        return;
    }
    if (newPass.length < 6) {
        showSuccessModal("দুর্বল পাসওয়ার্ড!", "নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।", null, true);
        return;
    }

    const users = safeJsonParse("sw_users", []);
    const idx = users.findIndex(u => normalizeBdPhone(u.phone) === normalizeBdPhone(currentUser.phone));
    const storedPass = idx !== -1 ? users[idx].pass : currentUser.pass;

    if (currPass !== storedPass) {
        showSuccessModal("ভুল পাসওয়ার্ড!", "আপনার বর্তমান পাসওয়ার্ড সঠিক নয়।", null, true);
        return;
    }

    currentUser.pass = newPass;
    localStorage.setItem("sw_logged_user", JSON.stringify(currentUser));
    if (idx !== -1) {
        users[idx].pass = newPass;
        safeLocalStorageSet("sw_users", users);
    }

    document.getElementById("curr-acc-pass").value = "";
    document.getElementById("new-acc-pass").value = "";
    showSuccessModal("পাসওয়ার্ড পরিবর্তিত!", "আপনার পাসওয়ার্ড সফলভাবে আপডেট হয়েছে।");
}

function getCurrentUserOrders() {
    const allOrders = safeJsonParse("sw_orders", []);
    const myClientKey = getUniqueClientKey();
    const myPhone = currentUser && currentUser.phone ? normalizeBdPhone(currentUser.phone) : "";

    return allOrders.filter(o => {
        const orderPhone = normalizeBdPhone(o.userPhone || o.phone);
        if (myPhone && orderPhone === myPhone) return true;
        if (o.clientKey && o.clientKey === myClientKey) return true;
        return false;
    });
}

function getStatusBadgeMeta(rawStatus) {
    const st = normalizeOrderStatus(rawStatus);
    if (st === "Approved") return { label: "Approved", cls: "st-approved" };
    if (st === "Delivered") return { label: "Delivered", cls: "st-delivered" };
    if (st === "Rejected") return { label: "Rejected", cls: "st-rejected" };
    return { label: "Pending", cls: "st-pending" };
}

function formatReadableOrderDate(ordOrTs) {
    const ts = typeof ordOrTs === "number" ? ordOrTs : (ordOrTs && ordOrTs.timestamp ? Number(ordOrTs.timestamp) : 0);
    if (ts > 0) {
        try {
            return new Date(ts).toLocaleString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            });
        } catch (e) {}
    }
    return (ordOrTs && ordOrTs.date) ? ordOrTs.date : "N/A";
}

function buildOrderItemsListHtml(ord) {
    if (Array.isArray(ord.items) && ord.items.length > 0) {
        return ord.items.map(item => {
            const pName = escapeHtmlAttr(item.name || "Product");
            const pQty = Number(item.qty || 1);
            const pPrice = Number(item.price || 0);
            return `<div class="ord-item-line"><span>${pName} <b>× ${pQty}</b></span><span>৳${pPrice * pQty}</span></div>`;
        }).join("");
    }
    return `<div class="ord-item-line"><span>${escapeHtmlAttr(ord.productSummary || "Order Items")}</span><span>৳${Number(ord.total || 0)}</span></div>`;
}

function renderUserOrdersHistory() {
    const listBox = document.getElementById("udash-orders-list");
    const stripBox = document.getElementById("udash-order-summary-strip");
    if (!listBox) return;

    const myOrders = getCurrentUserOrders();

    if (stripBox) {
        const pendingCnt = myOrders.filter(o => normalizeOrderStatus(o.status) === "Pending").length;
        const approvedCnt = myOrders.filter(o => normalizeOrderStatus(o.status) === "Approved").length;
        const deliveredCnt = myOrders.filter(o => normalizeOrderStatus(o.status) === "Delivered").length;
        const rejectedCnt = myOrders.filter(o => normalizeOrderStatus(o.status) === "Rejected").length;

        stripBox.innerHTML = `
            <div class="u-mini-pill">Total: <b>${myOrders.length}</b></div>
            <div class="u-mini-pill p-pend">Pending: <b>${pendingCnt}</b></div>
            <div class="u-mini-pill p-app">Approved: <b>${approvedCnt}</b></div>
            <div class="u-mini-pill p-del">Delivered: <b>${deliveredCnt}</b></div>
            <div class="u-mini-pill p-rej">Rejected: <b>${rejectedCnt}</b></div>
        `;
    }

    if (myOrders.length === 0) {
        listBox.innerHTML = `<p style="color:var(--text-muted); font-size:0.85rem;">আপনি এখনো কোনো অর্ডার করেননি।</p>`;
        return;
    }

    listBox.innerHTML = "";
    myOrders.forEach(o => {
        const badge = getStatusBadgeMeta(o.status);
        const stNorm = normalizeOrderStatus(o.status);
        const dateStr = formatReadableOrderDate(o);
        const itemsHtml = buildOrderItemsListHtml(o);
        const reasonHtml = (stNorm === "Rejected" && o.rejectReason)
            ? `<div class="ord-reject-reason-box"><i class="fa-solid fa-circle-info"></i> <b>বাতিলের কারণ:</b> ${escapeHtmlAttr(o.rejectReason)}</div>`
            : "";

        listBox.innerHTML += `
            <div class="modern-order-card">
                <div class="mod-ord-top">
                    <div>
                        <div class="mod-ord-id">Order #${o.id}</div>
                        <div class="mod-ord-date"><i class="fa-regular fa-clock"></i> ${escapeHtmlAttr(dateStr)}</div>
                    </div>
                    <span class="order-status-badge ${badge.cls}">${badge.label}</span>
                </div>
                <div class="mod-ord-items">${itemsHtml}</div>
                <div class="mod-ord-addr"><i class="fa-solid fa-location-dot"></i> ${escapeHtmlAttr(o.address || `${o.fullAddress || ""}, ${o.thana || ""}, ${o.district || ""}`)}</div>
                ${reasonHtml}
                <div class="mod-ord-foot">
                    <span>Cash on Delivery</span>
                    <span class="mod-ord-total">৳${Number(o.total || 0)}</span>
                </div>
            </div>
        `;
    });
}

function renderUserPaymentHistory() {
    const payBox = document.getElementById("udash-payments-list");
    if (!payBox) return;

    const myOrders = getCurrentUserOrders();
    if (myOrders.length === 0) {
        payBox.innerHTML = `<p style="color:var(--text-muted); font-size:0.85rem;">কোনো পেমেন্ট হিস্ট্রি পাওয়া যায়নি।</p>`;
        return;
    }

    payBox.innerHTML = "";
    myOrders.forEach(o => {
        const badge = getStatusBadgeMeta(o.status);
        const dateStr = formatReadableOrderDate(o);
        payBox.innerHTML += `
            <div class="modern-payment-row">
                <div>
                    <div class="mod-pay-title">Order #${o.id} · Cash on Delivery</div>
                    <div class="mod-pay-date">${escapeHtmlAttr(dateStr)}</div>
                </div>
                <div style="text-align:right;">
                    <div class="mod-pay-amt">৳${Number(o.total || 0)}</div>
                    <span class="order-status-badge ${badge.cls}" style="font-size:0.68rem; padding:2px 7px;">${badge.label}</span>
                </div>
            </div>
        `;
    });
}

function logoutUser() {
    recordUserPresence(true);
    currentUser = null;
    localStorage.removeItem("sw_logged_user");
    checkAuthUIState();
}

function triggerAdminSecret() {
    secretClicks++;
    if (secretClicks >= 3) {
        secretClicks = 0;
        toggleMobileMenu();
        openAdminModal();
    }
}

function openAdminModal() {
    document.getElementById("admin-login-modal").classList.add("active");
    document.getElementById("modal-overlay-bg").classList.add("active");
}

function closeAdminModal() {
    document.getElementById("admin-login-modal").classList.remove("active");
    document.getElementById("modal-overlay-bg").classList.remove("active");
    document.getElementById("admin-secret-pass").value = "";
}

function verifyAdminPassword() {
    const pass = document.getElementById("admin-secret-pass").value.trim();
    const config = safeJsonParse("sw_config", {});
    const savedPass = config.password || DEFAULT_ADMIN_PASS;

    if (pass === savedPass) {
        closeAdminModal();
        openInlineAdmin();
    } else {
        showSuccessModal("ভুল পাসওয়ার্ড!", "অ্যাডমিন পাসওয়ার্ড সঠিক নয়।", null, true);
    }
}

const adminSectionTitles = {
    "tab-overview": "Overview",
    "tab-orders": "Orders",
    "tab-products": "Products",
    "tab-categories": "Categories",
    "tab-brands": "Brands",
    "tab-banners": "Banners",
    "tab-support": "Support",
    "tab-discount": "Discounts",
    "tab-reports": "Reports",
    "tab-users": "Users",
    "tab-activity": "Activity",
    "tab-language": "Language",
    "tab-settings": "Settings"
};

function setupAdminControlCenterUI() {
    const dashBody = document.querySelector("#inline-admin-dashboard .admin-dash-body");
    if (!dashBody) return;

    const existingMenu = document.getElementById("admin-control-center-menu");
    const existingDetail = document.getElementById("admin-section-detail-wrap");
    if (existingMenu && existingDetail) return;

    const tabButtons = Array.from(dashBody.querySelectorAll(".dash-tabs .dash-tab-btn"));
    const tabContents = Array.from(dashBody.querySelectorAll(".dash-tab-content"));
    const tabsBar = dashBody.querySelector(".dash-tabs");
    if (!tabButtons.length || !tabContents.length) return;

    const iconMap = {
        "tab-overview": "fa-solid fa-gauge-high",
        "tab-orders": "fa-solid fa-bag-shopping",
        "tab-products": "fa-solid fa-box-open",
        "tab-categories": "fa-solid fa-layer-group",
        "tab-brands": "fa-solid fa-copyright",
        "tab-banners": "fa-regular fa-images",
        "tab-support": "fa-solid fa-headset",
        "tab-discount": "fa-solid fa-tags",
        "tab-reports": "fa-solid fa-chart-column",
        "tab-users": "fa-solid fa-users",
        "tab-activity": "fa-solid fa-wave-square",
        "tab-language": "fa-solid fa-language",
        "tab-settings": "fa-solid fa-gear"
    };

    const menuWrap = document.createElement("div");
    menuWrap.id = "admin-control-center-menu";
    menuWrap.className = "admin-cc-menu";

    const headerNote = document.createElement("div");
    headerNote.className = "admin-cc-header";
    headerNote.innerHTML = `
        <div class="admin-cc-title">Admin Control Center</div>
        <div class="admin-cc-sub">যেকোনো সেকশনে ক্লিক করে ম্যানেজ করুন</div>
    `;
    menuWrap.appendChild(headerNote);

    const grid = document.createElement("div");
    grid.className = "admin-cc-grid";

    tabButtons.forEach(btn => {
        const targetId = btn.getAttribute("data-tab");
        if (!targetId) return;
        const label = adminSectionTitles[targetId] || btn.innerText.trim();
        const iconClass = iconMap[targetId] || "fa-solid fa-sliders";

        const cardBtn = document.createElement("button");
        cardBtn.type = "button";
        cardBtn.className = "admin-cc-card";
        cardBtn.setAttribute("data-target-tab", targetId);
        cardBtn.innerHTML = `
            <span class="admin-cc-icon"><i class="${iconClass}"></i></span>
            <span class="admin-cc-label">${escapeHtmlAttr(label)}</span>
        `;
        cardBtn.addEventListener("click", () => openAdminControlSection(targetId));
        grid.appendChild(cardBtn);
    });

    menuWrap.appendChild(grid);

    const detailWrap = document.createElement("div");
    detailWrap.id = "admin-section-detail-wrap";
    detailWrap.className = "admin-section-detail-wrap";
    detailWrap.style.display = "none";

    const topBar = document.createElement("div");
    topBar.className = "admin-detail-topbar";
    topBar.innerHTML = `
        <button type="button" class="admin-back-cc-btn" onclick="backToAdminControlCenter()">
            <i class="fa-solid fa-arrow-left"></i> Control Center
        </button>
        <div id="admin-active-section-title" class="admin-detail-section-title">Section</div>
    `;
    detailWrap.appendChild(topBar);

    if (tabsBar) tabsBar.style.display = "none";

    tabContents.forEach(pane => {
        detailWrap.appendChild(pane);
    });

    dashBody.innerHTML = "";
    dashBody.appendChild(menuWrap);
    dashBody.appendChild(detailWrap);
}

function openAdminControlSection(tabId) {
    setupAdminControlCenterUI();
    ensureExtraAdminHelpersExist();

    const menuWrap = document.getElementById("admin-control-center-menu");
    const detailWrap = document.getElementById("admin-section-detail-wrap");
    const titleEl = document.getElementById("admin-active-section-title");

    if (menuWrap) menuWrap.style.display = "none";
    if (detailWrap) detailWrap.style.display = "block";
    if (titleEl) titleEl.innerText = adminSectionTitles[tabId] || "Section";

    document.querySelectorAll(".dash-tab-content").forEach(c => c.classList.remove("active"));
    const targetPane = document.getElementById(tabId);
    if (targetPane) targetPane.classList.add("active");

    if (tabId === "tab-users") renderAdminUsersSection();
    else if (tabId === "tab-orders") renderAdminOrdersSection();
    else if (tabId === "tab-products") renderAdminProductListSection();
    else if (tabId === "tab-reports") renderAdminReportsSection();
    else if (tabId === "tab-discount") renderAdminDiscountSection();
    else if (tabId === "tab-activity") renderAdminActivitySection();
    else renderAdminDashboardData();
}

function backToAdminControlCenter() {
    setupAdminControlCenterUI();
    const menuWrap = document.getElementById("admin-control-center-menu");
    const detailWrap = document.getElementById("admin-section-detail-wrap");
    if (detailWrap) detailWrap.style.display = "none";
    if (menuWrap) menuWrap.style.display = "block";
    renderAdminDashboardData();
}

function openInlineAdmin() {
    setupAdminControlCenterUI();
    ensureExtraAdminHelpersExist();
    document.getElementById("inline-admin-dashboard").classList.add("active");
    document.getElementById("dash-overlay").classList.add("active");
    backToAdminControlCenter();
    renderAdminDashboardData();
}

function closeInlineAdmin() {
    document.getElementById("inline-admin-dashboard").classList.remove("active");
    document.getElementById("dash-overlay").classList.remove("active");
}

function switchDashTab(evt, tabId) {
    openAdminControlSection(tabId);
}

function setAdminOrderFilter(filterName, btnEl) {
    currentAdminOrderFilter = filterName;
    document.querySelectorAll(".ord-pill-btn").forEach(b => b.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    renderAdminOrdersSection();
}

function renderAdminDashboardData() {
    ensureExtraAdminHelpersExist();
    const orders = safeJsonParse("sw_orders", []);

    let approvedCount = 0;
    let pendingCount = 0;
    let deliveredCount = 0;
    let rejectedCount = 0;

    orders.forEach(o => {
        const st = normalizeOrderStatus(o.status);
        if (st === "Approved") approvedCount++;
        else if (st === "Delivered") deliveredCount++;
        else if (st === "Rejected") rejectedCount++;
        else pendingCount++;
    });

    const elApp = document.getElementById("admin-count-approved");
    const elPend = document.getElementById("admin-count-pending");
    const elDel = document.getElementById("admin-count-delivered");
    const elRej = document.getElementById("admin-count-rejected");

    if (elApp) elApp.innerText = formatTwoDigitCount(approvedCount);
    if (elPend) elPend.innerText = formatTwoDigitCount(pendingCount);
    if (elDel) elDel.innerText = formatTwoDigitCount(deliveredCount);
    if (elRej) elRej.innerText = formatTwoDigitCount(rejectedCount);

    renderAdminOrdersSection();
    renderAdminProductListSection();
    renderAdminReportsSection();
    renderAdminDiscountSection();
    renderAdminUsersSection();
    renderAdminActivitySection();
    loadBrandHeroInputsInAdmin();

    const catListBox = document.getElementById("admin-category-list-box");
    if (catListBox) {
        catListBox.innerHTML = "";
        categories.forEach((cObj, idx) => {
            const safeCatName = escapeJsSingleQuote(cObj.name);
            const cropPrefix = `cat-item-${idx}`;
            const cropperHtml = buildCropperControlsHtml(
                cropPrefix,
                cObj.crop,
                "cat-crop-stage",
                cObj.img,
                "ক্যাটাগরি ফ্রেম ক্রপ"
            );

            catListBox.innerHTML += `
                <div class="admin-cat-edit-card">
                    <div class="admin-cat-edit-top">
                        <div class="admin-cat-thumb-preview">
                            <img src="${escapeHtmlAttr(cObj.img)}" style="transform:${getCropTransformCss(cObj.crop)};" onerror="this.src='https://via.placeholder.com/46/fff0f3/e83e8c?text=Cat'">
                        </div>
                        <div class="admin-cat-edit-fields">
                            <input type="text" id="edit-cat-name-${idx}" value="${escapeHtmlAttr(cObj.name)}" class="plain-input admin-cat-name-input" placeholder="ক্যাটাগরির নাম">
                            <div class="photo-input-combo" style="margin-top:6px;">
                                <input type="text" id="edit-cat-img-${idx}" value="${escapeHtmlAttr(cObj.img)}" class="plain-input admin-cat-img-input" placeholder="ছবির URL বা Gallery" oninput="syncMediaCropLive('${cropPrefix}', this.value)">
                                <label for="edit-cat-file-${idx}" class="gallery-upload-btn" style="padding:7px 9px; font-size:0.74rem;">
                                    <i class="fa-solid fa-images"></i> Gallery
                                </label>
                                <input type="file" id="edit-cat-file-${idx}" accept="image/*" style="display:none;" onchange="handleGalleryImageUpload(event, 'edit-cat-img-${idx}', null, '${cropPrefix}')">
                            </div>
                        </div>
                    </div>
                    ${cropperHtml}
                    <div class="admin-cat-edit-actions">
                        <button type="button" class="cat-save-edit-btn" onclick="saveCategoryEdit(${idx})">
                            <i class="fa-solid fa-floppy-disk"></i> Save
                        </button>
                        ${cObj.name !== "সব"
                            ? `<button type="button" class="cat-del-btn" onclick="deleteCategory('${safeCatName}')"><i class="fa-solid fa-trash"></i> Delete</button>`
                            : `<span class="cat-default-tag">Default</span>`
                        }
                    </div>
                </div>
            `;
        });
    }

    const brandListBox = document.getElementById("admin-brand-list-box");
    if (brandListBox) {
        brandListBox.innerHTML = "";
        brands.forEach((bItem, idx) => {
            const bName = getBrandName(bItem);
            if (!bName || bName === "সব ব্র্যান্ড") return;
            const bImg = getBrandImg(bItem);
            const bCrop = getBrandCrop(bItem);
            const pCount = allProducts.filter(p => p.brand === bName).length;
            const bStatus = getBrandStatus(bItem, pCount);
            const safeBName = escapeJsSingleQuote(bName);
            const cropPrefix = `brand-item-${idx}`;
            const cropperHtml = buildCropperControlsHtml(
                cropPrefix,
                bCrop,
                "brand-crop-stage",
                bImg || FALLBACK_IMG_URL,
                "ব্র্যান্ড ফ্রেম ক্রপ"
            );

            brandListBox.innerHTML += `
                <div class="admin-brand-edit-card">
                    <div class="admin-brand-edit-top">
                        <div class="admin-brand-thumb-preview">
                            ${bImg
                                ? `<img src="${escapeHtmlAttr(bImg)}" style="transform:${getCropTransformCss(bCrop)};" onerror="this.src='https://via.placeholder.com/48/fff0f3/e83e8c?text=Brand'">`
                                : `<div class="brand-mini-letter">${escapeHtmlAttr(bName.charAt(0).toUpperCase())}</div>`
                            }
                        </div>
                        <div class="admin-brand-edit-fields">
                            <input type="text" id="edit-brand-name-${idx}" value="${escapeHtmlAttr(bName)}" class="plain-input admin-brand-name-input" placeholder="ব্র্যান্ডের নাম">
                            <select id="edit-brand-status-${idx}" class="plain-input admin-brand-status-select" style="margin-top:6px;">
                                <option value="Available" ${bStatus === "Available" ? "selected" : ""}>Available (Explore)</option>
                                <option value="Coming Soon" ${bStatus === "Coming Soon" ? "selected" : ""}>Coming Soon</option>
                                <option value="Stock Out" ${bStatus === "Stock Out" ? "selected" : ""}>Stock Out</option>
                            </select>
                            <div class="photo-input-combo" style="margin-top:6px;">
                                <input type="text" id="edit-brand-img-${idx}" value="${escapeHtmlAttr(bImg)}" class="plain-input admin-brand-img-input" placeholder="ব্র্যান্ড ছবির URL বা Gallery" oninput="syncMediaCropLive('${cropPrefix}', this.value)">
                                <label for="edit-brand-file-${idx}" class="gallery-upload-btn" style="padding:7px 9px; font-size:0.74rem;">
                                    <i class="fa-solid fa-images"></i> Gallery
                                </label>
                                <input type="file" id="edit-brand-file-${idx}" accept="image/*" style="display:none;" onchange="handleGalleryImageUpload(event, 'edit-brand-img-${idx}', null, '${cropPrefix}')">
                            </div>
                        </div>
                    </div>
                    ${cropperHtml}
                    <div class="admin-brand-edit-actions">
                        <button type="button" class="brand-save-edit-btn" onclick="saveBrandEdit(${idx})">
                            <i class="fa-solid fa-floppy-disk"></i> Save
                        </button>
                        <button type="button" class="brand-del-btn" onclick="deleteBrandByAdmin('${safeBName}')">
                            <i class="fa-solid fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `;
        });
    }

    const bannerBox = document.getElementById("admin-banner-list-box");
    const banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
    if (bannerBox) {
        bannerBox.innerHTML = "";
        banners.forEach((bObj, i) => {
            const cropPrefix = `banner-item-${i}`;
            const cropperHtml = buildCropperControlsHtml(
                cropPrefix,
                bObj.crop,
                "banner-crop-stage",
                bObj.url,
                "ব্যানার ফ্রেম ক্রপ"
            );

            bannerBox.innerHTML += `
                <div class="admin-banner-edit-card">
                    <div class="admin-banner-edit-top">
                        <div class="admin-banner-thumb-preview">
                            <img src="${escapeHtmlAttr(bObj.url)}" style="transform:${getCropTransformCss(bObj.crop)};" onerror="this.src='https://via.placeholder.com/90x45/fff0f3/e83e8c?text=Banner'">
                        </div>
                        <div class="admin-banner-edit-fields">
                            <div class="photo-input-combo">
                                <input type="text" id="edit-banner-url-${i}" value="${escapeHtmlAttr(bObj.url)}" class="plain-input" placeholder="ব্যানার ছবির URL বা Gallery" oninput="syncMediaCropLive('${cropPrefix}', this.value)">
                                <label for="edit-banner-file-${i}" class="gallery-upload-btn" style="padding:7px 9px; font-size:0.74rem;">
                                    <i class="fa-solid fa-images"></i> Gallery
                                </label>
                                <input type="file" id="edit-banner-file-${i}" accept="image/*" style="display:none;" onchange="handleGalleryImageUpload(event, 'edit-banner-url-${i}', null, '${cropPrefix}')">
                            </div>
                        </div>
                    </div>
                    ${cropperHtml}
                    <div class="admin-banner-edit-actions">
                        <button type="button" class="banner-save-edit-btn" onclick="saveBannerEdit(${i})">
                            <i class="fa-solid fa-floppy-disk"></i> Save
                        </button>
                        <button type="button" class="banner-del-btn" onclick="removeBanner(${i})">
                            <i class="fa-solid fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `;
        });
    }

    const social = safeJsonParse("sw_social", {});
    if (document.getElementById("sup-wa")) document.getElementById("sup-wa").value = social.supWa || "";
    if (document.getElementById("sup-messenger")) document.getElementById("sup-messenger").value = social.supMessenger || "";
    if (document.getElementById("soc-fb")) document.getElementById("soc-fb").value = social.fb || "";
    if (document.getElementById("soc-wa")) document.getElementById("soc-wa").value = social.wa || "";
    if (document.getElementById("soc-messenger")) document.getElementById("soc-messenger").value = social.messenger || "";

    if (typeof window.refreshFirebaseLiveUI === "function") {
        window.refreshFirebaseLiveUI();
    }
}

function renderAdminOrdersSection() {
    const ordersContainer = document.getElementById("admin-orders-container");
    if (!ordersContainer) return;

    const orders = safeJsonParse("sw_orders", []);
    const searchEl = document.getElementById("admin-order-search-input");
    const q = searchEl ? searchEl.value.toLowerCase().trim() : "";

    const filteredOrders = orders.filter(o => {
        const stNorm = normalizeOrderStatus(o.status);
        const matchFilter = currentAdminOrderFilter === "All" || stNorm === currentAdminOrderFilter;
        const custName = getOrderCustomerName(o);
        const matchSearch = !q ||
            String(o.id).toLowerCase().includes(q) ||
            String(custName).toLowerCase().includes(q) ||
            String(o.phone || "").toLowerCase().includes(q) ||
            String(o.address || "").toLowerCase().includes(q) ||
            String(o.district || "").toLowerCase().includes(q) ||
            String(o.thana || "").toLowerCase().includes(q) ||
            String(o.productSummary || "").toLowerCase().includes(q);
        return matchFilter && matchSearch;
    });

    ordersContainer.innerHTML = "";

    if (filteredOrders.length === 0) {
        ordersContainer.innerHTML = `<p style="color:var(--text-muted); font-size:0.85rem; text-align:center; padding:18px;">কোনো অর্ডার পাওয়া যায়নি।</p>`;
        return;
    }

    filteredOrders.forEach(o => {
        const stNorm = normalizeOrderStatus(o.status);
        const badge = getStatusBadgeMeta(stNorm);
        const dateStr = formatReadableOrderDate(o);
        const itemsHtml = buildOrderItemsListHtml(o);
        const isEditingThis = Boolean(editingOrderStatusMap[o.id]);
        const customerName = getOrderCustomerName(o) || "N/A";
        const stickerText = buildParcelStickerText(o);

        const reasonHtml = (stNorm === "Rejected" && o.rejectReason)
            ? `<div class="ord-reject-reason-box"><i class="fa-solid fa-circle-info"></i> <b>রিজেক্টের কারণ:</b> ${escapeHtmlAttr(o.rejectReason)}</div>`
            : "";

        let actionControlsHtml = "";
        if (stNorm === "Pending" || isEditingThis) {
            actionControlsHtml = `
                <div class="ord-action-row">
                    <button type="button" class="ord-btn-approve" onclick="approveOrder(${o.id})">
                        <i class="fa-solid fa-check"></i> Approve
                    </button>
                    <button type="button" class="ord-btn-reject" onclick="openRejectReasonPrompt(${o.id})">
                        <i class="fa-solid fa-xmark"></i> Reject
                    </button>
                    <button type="button" class="ord-btn-del" onclick="deleteOrderByAdmin(${o.id})" title="Delete Order">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
        } else {
            actionControlsHtml = `
                <div class="ord-action-row">
                    <button type="button" class="ord-btn-change-status" onclick="enableOrderStatusEdit(${o.id})">
                        <i class="fa-solid fa-pen-to-square"></i> Change Status
                    </button>
                    <button type="button" class="ord-btn-del" onclick="deleteOrderByAdmin(${o.id})" title="Delete Order">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
        }

        ordersContainer.innerHTML += `
            <div class="modern-order-card admin-ord-card" data-order-id="${o.id}">
                <div class="mod-ord-top">
                    <div>
                        <div class="mod-ord-id">Order #${o.id}</div>
                        <div class="mod-ord-date"><i class="fa-regular fa-clock"></i> ${escapeHtmlAttr(dateStr)}</div>
                    </div>
                    <span class="order-status-badge ${badge.cls}">${badge.label}</span>
                </div>
                <div class="mod-ord-cust">
                    <span><i class="fa-solid fa-user"></i> <b>${escapeHtmlAttr(customerName)}</b></span>
                    <span><i class="fa-solid fa-phone"></i> <b>${escapeHtmlAttr(o.phone || "N/A")}</b></span>
                </div>
                <div class="mod-ord-addr"><i class="fa-solid fa-location-dot"></i> ${escapeHtmlAttr(o.address || `${o.fullAddress || ""}, ${o.thana || ""}, ${o.district || ""}`)}</div>
                <div class="parcel-sticker-box">
                    <div class="parcel-sticker-head">
                        <span class="parcel-sticker-title"><i class="fa-solid fa-box"></i> Parcel Info</span>
                        <button type="button" class="parcel-copy-btn" onclick="copyParcelSticker(${o.id}, this)">
                            <i class="fa-regular fa-copy"></i> Copy
                        </button>
                    </div>
                    <pre class="parcel-sticker-text">${escapeHtmlAttr(stickerText)}</pre>
                </div>
                <div class="mod-ord-items">${itemsHtml}</div>
                ${reasonHtml}
                <div class="mod-ord-foot">
                    <span>Total Amount</span>
                    <span class="mod-ord-total">৳${Number(o.total || 0)}</span>
                </div>
                ${actionControlsHtml}
            </div>
        `;
    });
}

function enableOrderStatusEdit(orderId) {
    editingOrderStatusMap[orderId] = true;
    renderAdminOrdersSection();
}

function setOrderStatusByAdmin(orderId, newStatus, rejectReason = "") {
    const orders = safeJsonParse("sw_orders", []);
    const idx = orders.findIndex(o => String(o.id) === String(orderId));
    if (idx === -1) return;

    const cleanStatus = normalizeOrderStatus(newStatus);
    orders[idx].status = cleanStatus;
    if (cleanStatus === "Rejected") {
        orders[idx].rejectReason = rejectReason || orders[idx].rejectReason || "অ্যাডমিন কর্তৃক বাতিল করা হয়েছে।";
    } else {
        delete orders[idx].rejectReason;
    }

    delete editingOrderStatusMap[orderId];
    safeLocalStorageSet("sw_orders", orders);

    renderAdminDashboardData();
    refreshAccountCounters();
    renderUserOrdersHistory();
    renderUserPaymentHistory();

    showSuccessModal("স্ট্যাটাস আপডেট!", `Order #${orderId} এখন ${cleanStatus} হিসেবে সেভ হয়েছে।`);
}

function approveOrder(orderId) {
    setOrderStatusByAdmin(orderId, "Approved");
}

function openRejectReasonPrompt(orderId) {
    pendingRejectOrderId = orderId;
    const existingModal = document.getElementById("reject-reason-modal");
    if (existingModal) existingModal.remove();

    const modal = document.createElement("div");
    modal.id = "reject-reason-modal";
    modal.className = "custom-success-modal active";
    modal.style.zIndex = "4100";
    modal.innerHTML = `
        <div class="success-modal-card" style="text-align:left; max-width:360px;">
            <h3 style="margin-bottom:6px; color:#ef4444;"><i class="fa-solid fa-circle-xmark"></i> অর্ডার রিজেক্ট করুন</h3>
            <p style="font-size:0.8rem; color:#64748b; margin-bottom:10px;">Order #${orderId} বাতিল করার কারণ লিখুন (কাস্টমার দেখতে পাবেন):</p>
            <textarea id="reject-reason-input" rows="3" placeholder="যেমন: স্টক শেষ / ভুল ঠিকানা / কাস্টমার সাড়া দেননি..." class="plain-input" style="margin-bottom:12px; resize:vertical;"></textarea>
            <div style="display:flex; gap:8px; justify-content:flex-end;">
                <button type="button" style="background:#e2e8f0; color:#334155; border:none; padding:8px 14px; border-radius:8px; cursor:pointer; font-weight:bold;" onclick="closeRejectReasonModal()">বাতিল</button>
                <button type="button" style="background:#ef4444; color:white; border:none; padding:8px 14px; border-radius:8px; cursor:pointer; font-weight:bold;" onclick="confirmRejectOrderWithReason()">কনফার্ম রিজেক্ট</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    const inp = document.getElementById("reject-reason-input");
    if (inp) inp.focus();
}

function closeRejectReasonModal() {
    pendingRejectOrderId = null;
    const modal = document.getElementById("reject-reason-modal");
    if (modal) modal.remove();
}

function confirmRejectOrderWithReason() {
    if (!pendingRejectOrderId) return;
    const inp = document.getElementById("reject-reason-input");
    const reason = inp ? inp.value.trim() : "";
    if (!reason) {
        showSuccessModal("কারণ লিখুন!", "অর্ডার রিজেক্ট করার কারণ লেখা আবশ্যক।", null, true);
        return;
    }
    const targetId = pendingRejectOrderId;
    closeRejectReasonModal();
    setOrderStatusByAdmin(targetId, "Rejected", reason);
}

function deleteOrderByAdmin(orderId) {
    const orders = safeJsonParse("sw_orders", []);
    const updated = orders.filter(o => String(o.id) !== String(orderId));
    safeLocalStorageSet("sw_orders", updated);
    delete editingOrderStatusMap[orderId];
    renderAdminDashboardData();
    refreshAccountCounters();
    renderUserOrdersHistory();
    renderUserPaymentHistory();
}

function renderAdminReportsSection() {
    const orders = safeJsonParse("sw_orders", []);
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfWeek = startOfToday - (6 * 24 * 60 * 60 * 1000);
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

    let todaySales = 0;
    let weekSales = 0;
    let monthSales = 0;
    let pendingAmt = 0;
    let approvedAmt = 0;
    let rejectedAmt = 0;

    const pendingOrders = [];
    const approvedOrders = [];
    const rejectedOrders = [];

    orders.forEach(o => {
        const amt = Number(o.total || 0);
        const stNorm = normalizeOrderStatus(o.status);
        const ts = Number(o.timestamp || o.id || 0);

        if (stNorm === "Pending") {
            pendingAmt += amt;
            pendingOrders.push(o);
        } else if (stNorm === "Approved" || stNorm === "Delivered") {
            approvedAmt += amt;
            approvedOrders.push(o);
            if (ts >= startOfToday) todaySales += amt;
            if (ts >= startOfWeek) weekSales += amt;
            if (ts >= startOfMonth) monthSales += amt;
        } else if (stNorm === "Rejected") {
            rejectedAmt += amt;
            rejectedOrders.push(o);
        }
    });

    if (document.getElementById("rep-today")) document.getElementById("rep-today").innerText = `৳${todaySales}`;
    if (document.getElementById("rep-week")) document.getElementById("rep-week").innerText = `৳${weekSales}`;
    if (document.getElementById("rep-monthly")) document.getElementById("rep-monthly").innerText = `৳${monthSales}`;
    if (document.getElementById("rep-pending")) document.getElementById("rep-pending").innerText = `৳${pendingAmt}`;
    if (document.getElementById("rep-approved")) document.getElementById("rep-approved").innerText = `৳${approvedAmt}`;
    if (document.getElementById("rep-rejected")) document.getElementById("rep-rejected").innerText = `৳${rejectedAmt}`;

    renderReportListBox("report-pending-list", pendingOrders, "কোনো পেন্ডিং অর্ডার নেই।");
    renderReportListBox("report-approved-list", approvedOrders, "কোনো অ্যাপ্রুভড অর্ডার নেই।");
    renderReportListBox("report-rejected-list", rejectedOrders, "কোনো রিজেক্টেড অর্ডার নেই।");
}

function renderReportListBox(boxId, list, emptyMsg) {
    const box = document.getElementById(boxId);
    if (!box) return;

    if (!list || list.length === 0) {
        box.innerHTML = `<div class="rep-empty-note">${emptyMsg}</div>`;
        return;
    }

    box.innerHTML = list.map(o => {
        const custName = getOrderCustomerName(o) || "Customer";
        return `
            <div class="rep-order-row">
                <div>
                    <div class="rep-ord-main">Order #${o.id} · <b>৳${Number(o.total || 0)}</b></div>
                    <div class="rep-ord-sub">${escapeHtmlAttr(custName)} · ${escapeHtmlAttr(o.phone || "N/A")} · ${escapeHtmlAttr(formatReadableOrderDate(o))}</div>
                </div>
                <span class="rep-ord-prod">${escapeHtmlAttr(o.productSummary || "Items")}</span>
            </div>
        `;
    }).join("");
}

function toggleRevealUserPass(phoneKey) {
    revealedUserPasswords[phoneKey] = !revealedUserPasswords[phoneKey];
    renderAdminUsersSection();
}

function toggleBanUserByAdmin(phoneKey) {
    const cleanTarget = normalizeBdPhone(phoneKey);
    const users = safeJsonParse("sw_users", []);
    const idx = users.findIndex(u => normalizeBdPhone(u.phone) === cleanTarget);
    if (idx === -1) return;

    const nextBanState = !Boolean(users[idx].isBanned);
    users[idx].isBanned = nextBanState;
    safeLocalStorageSet("sw_users", users);

    if (nextBanState && currentUser && normalizeBdPhone(currentUser.phone) === cleanTarget) {
        currentUser = null;
        localStorage.removeItem("sw_logged_user");
        checkAuthUIState();
    }

    renderAdminUsersSection();
    showSuccessModal(
        nextBanState ? "ইউজার ব্যান করা হয়েছে!" : "ব্যান তুলে নেওয়া হয়েছে!",
        nextBanState
            ? `${users[idx].name} (${users[idx].phone}) অ্যাকাউন্টটি ব্যান করা হয়েছে।`
            : `${users[idx].name} (${users[idx].phone}) অ্যাকাউন্টটি পুনরায় সক্রিয় করা হয়েছে।`
    );
}

function renderAdminUsersSection() {
    const listBox = document.getElementById("admin-users-list-box");
    const countPill = document.getElementById("admin-users-count-pill");
    if (!listBox) return;

    const users = safeJsonParse("sw_users", []);
    const searchEl = document.getElementById("admin-user-search-input");
    const q = searchEl ? searchEl.value.toLowerCase().trim() : "";

    const filteredUsers = users.filter(u => {
        if (!q) return true;
        return (u.name && u.name.toLowerCase().includes(q)) ||
               (u.phone && String(u.phone).toLowerCase().includes(q));
    });

    if (countPill) {
        countPill.innerText = `${filteredUsers.length} ${filteredUsers.length === 1 ? "User" : "Users"}`;
    }

    if (filteredUsers.length === 0) {
        listBox.innerHTML = `<p style="color:var(--text-muted); font-size:0.85rem; text-align:center; padding:18px;">কোনো রেজিস্টার্ড ইউজার পাওয়া যায়নি।</p>`;
        return;
    }

    listBox.innerHTML = "";
    filteredUsers.forEach(u => {
        const cleanPhone = normalizeBdPhone(u.phone);
        const safePhoneJs = escapeJsSingleQuote(cleanPhone);
        const isBanned = Boolean(u.isBanned);
        const isActiveNow = isUserCurrentlyActive(u);
        const isPassShown = Boolean(revealedUserPasswords[cleanPhone]);
        const maskedPass = "•".repeat(Math.max(6, String(u.pass || "").length));
        const shownPass = isPassShown ? (u.pass || "") : maskedPass;

        let statusBadgeHtml = "";
        if (isBanned) {
            statusBadgeHtml = `<span class="usr-badge is-banned"><i class="fa-solid fa-ban"></i> Banned</span>`;
        } else if (isActiveNow) {
            statusBadgeHtml = `<span class="usr-badge is-active"><i class="fa-solid fa-circle"></i> Active</span>`;
        } else {
            statusBadgeHtml = `<span class="usr-badge is-offline"><i class="fa-regular fa-circle"></i> Offline</span>`;
        }

        const banBtnHtml = isBanned
            ? `<button type="button" class="usr-unban-btn" onclick="toggleBanUserByAdmin('${safePhoneJs}')"><i class="fa-solid fa-rotate-left"></i> Unban</button>`
            : `<button type="button" class="usr-ban-btn" onclick="toggleBanUserByAdmin('${safePhoneJs}')"><i class="fa-solid fa-ban"></i> Ban</button>`;

        listBox.innerHTML += `
            <div class="modern-user-card ${isBanned ? "user-card-banned" : ""}">
                <div class="mod-usr-top">
                    <div class="mod-usr-identity">
                        <div class="mod-usr-avatar"><i class="fa-regular fa-user"></i></div>
                        <div>
                            <div class="mod-usr-name">${escapeHtmlAttr(u.name || "Customer")}</div>
                            <div class="mod-usr-phone"><i class="fa-solid fa-phone"></i> ${escapeHtmlAttr(u.phone || "")}</div>
                        </div>
                    </div>
                    ${statusBadgeHtml}
                </div>

                <div class="mod-usr-pass-row">
                    <div class="mod-usr-pass-text">
                        <i class="fa-solid fa-key"></i> Password: <b>${escapeHtmlAttr(shownPass)}</b>
                    </div>
                    <button type="button" class="usr-eye-btn" onclick="toggleRevealUserPass('${safePhoneJs}')" title="Show/Hide Password">
                        <i class="fa-regular ${isPassShown ? "fa-eye-slash" : "fa-eye"}"></i>
                        <span>${isPassShown ? "Hide" : "Show"}</span>
                    </button>
                </div>

                <div class="mod-usr-foot">
                    <span class="mod-usr-joined">Joined: ${escapeHtmlAttr(u.createdAt || "N/A")}</span>
                    ${banBtnHtml}
                </div>
            </div>
        `;
    });
}

function renderAdminProductListSection() {
    const prodListBox = document.getElementById("admin-product-list-box");
    const totalCountEl = document.getElementById("admin-prod-total-count");
    const availCountEl = document.getElementById("admin-prod-avail-count");

    const availableCount = allProducts.filter(p => (p.stock || "Available") === "Available").length;
    if (totalCountEl) totalCountEl.innerText = formatTwoDigitCount(allProducts.length);
    if (availCountEl) availCountEl.innerText = formatTwoDigitCount(availableCount);

    if (!prodListBox) return;
    prodListBox.innerHTML = "";

    const searchEl = document.getElementById("admin-prod-search-input");
    const q = searchEl ? searchEl.value.toLowerCase().trim() : "";

    const listToShow = allProducts.filter(p => {
        if (!q) return true;
        return (p.name && p.name.toLowerCase().includes(q)) ||
               (p.brand && p.brand.toLowerCase().includes(q)) ||
               (p.category && p.category.toLowerCase().includes(q));
    });

    if (listToShow.length === 0) {
        prodListBox.innerHTML = `<p style="color:var(--text-muted); font-size:0.82rem; text-align:center; padding:14px;">কোনো প্রোডাক্ট পাওয়া যায়নি।</p>`;
        return;
    }

    listToShow.forEach(p => {
        const curStock = p.stock || "Available";
        const pct = getDiscountPercent(p);
        const flatTk = getFlatDiscountTk(p);
        const effPrice = getEffectiveUnitPrice(p);
        const curStyleKey = normalizeTitleStyleKey(p.titleStyle);

        const styleOptionsHtml = Object.entries(PRODUCT_TITLE_STYLES)
            .map(([val, cfg]) => `<option value="${escapeHtmlAttr(val)}" ${curStyleKey === val ? "selected" : ""}>${escapeHtmlAttr(cfg.label)}</option>`)
            .join("");

        let offerSummaryText = "";
        if (pct > 0 && flatTk > 0) offerSummaryText = ` · ${pct}% OFF + ৳${flatTk} ছাড়`;
        else if (flatTk > 0) offerSummaryText = ` · ৳${flatTk} ছাড়`;
        else if (pct > 0) offerSummaryText = ` · ${pct}% OFF`;

        prodListBox.innerHTML += `
            <div class="admin-prod-manage-card">
                <div class="admin-prod-top-row">
                    <img src="${escapeHtmlAttr(p.img)}" onerror="this.src='https://via.placeholder.com/52/fff0f3/e83e8c?text=Prod'">
                    <div class="admin-prod-meta">
                        <div class="admin-prod-name">${formatStyledProductTitleHtml(p)}</div>
                        <div class="admin-prod-sub">৳${effPrice} (মূল্য ৳${p.price}${offerSummaryText}) · ${escapeHtmlAttr(p.brand || "")} · ${escapeHtmlAttr(p.category || "")}</div>
                    </div>
                </div>
                <div class="admin-prod-controls">
                    <input type="number" id="edit-prod-price-${p.id}" value="${Number(p.price || 0)}" min="1" class="plain-input" style="max-width:96px; padding:6px 8px; font-size:0.78rem;" title="মূল্য ৳">
                    <select id="edit-prod-style-${p.id}" class="admin-stock-select" title="Product Title Style">
                        ${styleOptionsHtml}
                    </select>
                    <select id="edit-prod-stock-${p.id}" class="admin-stock-select">
                        <option value="Available" ${curStock === "Available" ? "selected" : ""}>Available</option>
                        <option value="Coming Soon" ${curStock === "Coming Soon" ? "selected" : ""}>Coming Soon</option>
                        <option value="Stock Out" ${curStock === "Stock Out" ? "selected" : ""}>Stock Out</option>
                    </select>
                    <button type="button" class="admin-save-stock-btn" onclick="updateProductAdmin(${p.id})">Save</button>
                    <button type="button" class="admin-del-prod-btn" onclick="deleteProduct(${p.id})"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `;
    });
}

function updateProductAdmin(id) {
    const stockSelect = document.getElementById(`edit-prod-stock-${id}`);
    const styleSelect = document.getElementById(`edit-prod-style-${id}`);
    const priceInput = document.getElementById(`edit-prod-price-${id}`);
    const prod = allProducts.find(p => p.id === id);
    if (!prod) return;

    if (stockSelect) {
        prod.stock = stockSelect.value;
    }
    if (styleSelect) {
        prod.titleStyle = normalizeTitleStyleKey(styleSelect.value);
    }
    if (priceInput) {
        const nextPrice = Math.round(Number(priceInput.value));
        if (nextPrice > 0) prod.price = nextPrice;
    }

    saveProductsAndRefresh();
    showSuccessModal("আপডেট সম্পন্ন!", `${prod.name} সফলভাবে আপডেট হয়েছে।`);
}

function addNewProductFromAdmin() {
    ensureProductTitleStylePickerExists();
    const name = document.getElementById("ap-name").value.trim();
    const brand = document.getElementById("ap-brand-select").value;
    const category = document.getElementById("ap-cat").value;
    const titleStyleEl = document.getElementById("ap-title-style");
    const titleStyle = normalizeTitleStyleKey(titleStyleEl ? titleStyleEl.value : "normal");
    const price = parseInt(document.getElementById("ap-price").value);
    const cost = parseInt(document.getElementById("ap-cost").value) || 0;
    const stock = document.getElementById("ap-stock") ? document.getElementById("ap-stock").value : "Available";
    const isNew = document.getElementById("ap-is-new").checked;
    const img = document.getElementById("ap-img").value.trim() || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=400";
    const img2 = document.getElementById("ap-img2").value.trim();
    const img3 = document.getElementById("ap-img3").value.trim();
    const description = document.getElementById("ap-desc").value.trim();

    if (!name || !price) {
        showSuccessModal("তথ্য অসম্পূর্ণ!", "দয়া করে প্রোডাক্টের নাম এবং মূল্য লিখুন।", null, true);
        return;
    }

    const newProd = {
        id: Date.now(),
        name,
        brand,
        category,
        titleStyle,
        price,
        discountPercent: 0,
        flatDiscountTk: 0,
        cost,
        stock,
        isNew,
        img,
        img2,
        img3,
        description
    };

    allProducts.unshift(newProd);
    saveProductsAndRefresh();

    document.getElementById("ap-name").value = "";
    if (titleStyleEl) titleStyleEl.value = "normal";
    document.getElementById("ap-price").value = "";
    document.getElementById("ap-cost").value = "";
    document.getElementById("ap-img").value = "";
    document.getElementById("ap-img2").value = "";
    document.getElementById("ap-img3").value = "";
    document.getElementById("ap-desc").value = "";
    document.getElementById("ap-is-new").checked = false;
    ["ap-img-preview", "ap-img2-preview", "ap-img3-preview"].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.src = "";
            el.style.display = "none";
        }
    });

    showSuccessModal("সফলভাবে যুক্ত হয়েছে!", "নতুন প্রোডাক্ট সফলভাবে যুক্ত হয়েছে!");
}

function addNewProductByAdmin() {
    return addNewProductFromAdmin();
}

function saveProductsAndRefresh() {
    allProducts = normalizeProductsList(allProducts);
    safeLocalStorageSet("sw_products", allProducts);
    brands = normalizeBrandsArray(brands, allProducts);
    safeLocalStorageSet("sw_brands", brands);
    filterProducts();
    renderBrandsUI();
    renderAdminDashboardData();
}

function deleteProduct(id) {
    allProducts = allProducts.filter(p => p.id !== id);
    saveProductsAndRefresh();
}

function renderAdminDiscountSection() {
    const allPctInput = document.getElementById("all-discount-percent-input");
    const allFlatInput = document.getElementById("all-flat-tk-input");
    if (allPctInput && allProducts.length > 0) {
        const firstPct = getDiscountPercent(allProducts[0]);
        const allSamePct = allProducts.every(p => getDiscountPercent(p) === firstPct);
        allPctInput.value = allSamePct && firstPct > 0 ? firstPct : "";
    }
    if (allFlatInput && allProducts.length > 0) {
        const firstFlat = getFlatDiscountTk(allProducts[0]);
        const allSameFlat = allProducts.every(p => getFlatDiscountTk(p) === firstFlat);
        allFlatInput.value = allSameFlat && firstFlat > 0 ? firstFlat : "";
    }

    const listBox = document.getElementById("admin-discount-products-list");
    if (!listBox) return;

    if (!allProducts.length) {
        listBox.innerHTML = `<p style="color:var(--text-muted); font-size:0.82rem; text-align:center; padding:12px;">কোনো প্রোডাক্ট নেই।</p>`;
        return;
    }

    listBox.innerHTML = allProducts.map(p => {
        const pct = getDiscountPercent(p);
        const flatTk = getFlatDiscountTk(p);
        const effPrice = getEffectiveUnitPrice(p);
        const hasAnyOffer = pct > 0 || flatTk > 0;

        let badgePreview = `<span class="disc-status-none">No Discount</span>`;
        if (pct > 0 && flatTk > 0) {
            badgePreview = `<span class="disc-status-active">${pct}% OFF + ৳${flatTk} ছাড় → ৳${effPrice}</span>`;
        } else if (flatTk > 0) {
            badgePreview = `<span class="disc-status-sar">৳${flatTk} ছাড় → ৳${effPrice}</span>`;
        } else if (pct > 0) {
            badgePreview = `<span class="disc-status-active">${pct}% OFF → ৳${effPrice}</span>`;
        }

        return `
            <div class="single-discount-row">
                <div class="single-disc-top">
                    <img src="${escapeHtmlAttr(p.img)}" alt="${escapeHtmlAttr(p.name)}" onerror="this.src='https://via.placeholder.com/44/fff0f3/e83e8c?text=Prod'">
                    <div class="single-disc-info">
                        <div class="single-disc-name">${escapeHtmlAttr(p.name)}</div>
                        <div class="single-disc-meta">আসল দাম: <b>৳${p.price}</b> · ${badgePreview}</div>
                    </div>
                </div>
                <div class="single-disc-actions">
                    <div class="disc-input-mini-wrap">
                        <input type="number" id="single-disc-pct-${p.id}" min="0" max="99" value="${pct > 0 ? pct : ""}" placeholder="%" class="plain-input single-disc-input" title="% Discount">
                        <span class="disc-unit-tag">%</span>
                    </div>
                    <div class="disc-input-mini-wrap">
                        <input type="number" id="single-disc-tk-${p.id}" min="0" value="${flatTk > 0 ? flatTk : ""}" placeholder="৳ ছাড়" class="plain-input single-disc-input" title="Flat Taka Discount">
                        <span class="disc-unit-tag">৳</span>
                    </div>
                    <button type="button" class="single-disc-save-btn" onclick="saveSingleProductDiscount(${p.id})">Save</button>
                    ${hasAnyOffer
                        ? `<button type="button" class="single-disc-remove-btn" onclick="removeSingleProductDiscount(${p.id})">Remove</button>`
                        : ""
                    }
                </div>
            </div>
        `;
    }).join("");
}

function applyDiscountToAllProducts() {
    const inputEl = document.getElementById("all-discount-percent-input");
    const rawVal = inputEl ? Number(inputEl.value) : NaN;

    if (!Number.isFinite(rawVal) || rawVal < 0 || rawVal >= 100) {
        showSuccessModal("ভুল শতাংশ!", "০ থেকে ৯৯ এর মধ্যে সঠিক ডিসকাউন্ট (%) সংখ্যা দিন।", null, true);
        return;
    }

    const pct = Math.round(rawVal);
    allProducts = allProducts.map(p => ({
        ...p,
        discountPercent: pct
    }));

    saveProductsAndRefresh();
    showSuccessModal(
        pct > 0 ? "ডিসকাউন্ট চালু হয়েছে!" : "ডিসকাউন্ট রিমুভ হয়েছে!",
        pct > 0
            ? `সব প্রোডাক্টে ${pct}% ডিসকাউন্ট সফলভাবে সেট করা হয়েছে!`
            : "সব প্রোডাক্টের % ডিসকাউন্ট রিমুভ করা হয়েছে।"
    );
}

function removeDiscountFromAllProducts() {
    allProducts = allProducts.map(p => ({
        ...p,
        discountPercent: 0
    }));
    const inputEl = document.getElementById("all-discount-percent-input");
    if (inputEl) inputEl.value = "";
    saveProductsAndRefresh();
    showSuccessModal("রিমুভ সম্পন্ন!", "সব প্রোডাক্ট থেকে % ডিসকাউন্ট রিমুভ করা হয়েছে।");
}

function applyFlatTkDiscountToAllProducts() {
    const inputEl = document.getElementById("all-flat-tk-input");
    const rawVal = inputEl ? Number(inputEl.value) : NaN;

    if (!Number.isFinite(rawVal) || rawVal < 0) {
        showSuccessModal("ভুল টাকা!", "সঠিক ডিসকাউন্ট টাকার পরিমাণ (৳) লিখুন (যেমন: 50 বা 100)।", null, true);
        return;
    }

    const flatTk = Math.round(rawVal);
    allProducts = allProducts.map(p => ({
        ...p,
        flatDiscountTk: flatTk
    }));

    saveProductsAndRefresh();
    showSuccessModal(
        flatTk > 0 ? "টাকা ছাড় চালু হয়েছে!" : "টাকা ছাড় রিমুভ হয়েছে!",
        flatTk > 0
            ? `সব প্রোডাক্টে সরাসরি ৳${flatTk} ছাড় সফলভাবে সেট করা হয়েছে!`
            : "সব প্রোডাক্টের ৳ ছাড় রিমুভ করা হয়েছে।"
    );
}

function removeFlatTkDiscountFromAllProducts() {
    allProducts = allProducts.map(p => ({
        ...p,
        flatDiscountTk: 0
    }));
    const inputEl = document.getElementById("all-flat-tk-input");
    if (inputEl) inputEl.value = "";
    saveProductsAndRefresh();
    showSuccessModal("রিমুভ সম্পন্ন!", "সব প্রোডাক্ট থেকে ৳ ছাড় রিমুভ করা হয়েছে।");
}

function saveSingleProductDiscount(prodId) {
    const pctInput = document.getElementById(`single-disc-pct-${prodId}`);
    const tkInput = document.getElementById(`single-disc-tk-${prodId}`);

    const rawPct = pctInput && pctInput.value.trim() !== "" ? Number(pctInput.value) : 0;
    const rawTk = tkInput && tkInput.value.trim() !== "" ? Number(tkInput.value) : 0;

    if (!Number.isFinite(rawPct) || rawPct < 0 || rawPct >= 100) {
        showSuccessModal("ভুল শতাংশ!", "% ডিসকাউন্ট ০ থেকে ৯৯ এর মধ্যে হতে হবে।", null, true);
        return;
    }
    if (!Number.isFinite(rawTk) || rawTk < 0) {
        showSuccessModal("ভুল টাকা!", "টাকা ছাড় (৳) ০ বা তার বেশি হতে হবে।", null, true);
        return;
    }

    const pct = Math.round(rawPct);
    const flatTk = Math.round(rawTk);

    const target = allProducts.find(p => p.id === prodId);
    if (!target) return;

    target.discountPercent = pct;
    target.flatDiscountTk = flatTk;

    saveProductsAndRefresh();
    showSuccessModal("অফার সেভ হয়েছে!", `${target.name} প্রোডাক্টের অফার সফলভাবে আপডেট হয়েছে।`);
}

function removeSingleProductDiscount(prodId) {
    const target = allProducts.find(p => p.id === prodId);
    if (!target) return;

    target.discountPercent = 0;
    target.flatDiscountTk = 0;

    saveProductsAndRefresh();
    showSuccessModal("অফার রিমুভ হয়েছে!", `${target.name} প্রোডাক্টের ডিসকাউন্ট রিমুভ করা হয়েছে।`);
}

function addNewCategoryFromAdmin() {
    const nameInput = document.getElementById("new-cat-name");
    const imgInput = document.getElementById("new-cat-img");
    const prevEl = document.getElementById("new-cat-img-preview");

    const name = nameInput ? nameInput.value.trim() : "";
    const img = (imgInput && imgInput.value.trim()) || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200";
    const crop = readCropperValues("new-cat");

    if (!name) return;
    if (!categories.some(c => c.name === name)) {
        categories.push({ name, img, crop });
        safeLocalStorageSet("sw_categories", categories);
        renderCategoriesUI();
        renderAdminDashboardData();
        if (nameInput) nameInput.value = "";
        if (imgInput) imgInput.value = "";
        if (prevEl) {
            prevEl.src = "";
            prevEl.style.display = "none";
        }
        resetMediaCrop("new-cat");
        showSuccessModal("ক্যাটাগরি যুক্ত হয়েছে!", `${name} ক্যাটাগরি সফলভাবে যুক্ত হয়েছে।`);
    }
}

function addNewCategory() {
    return addNewCategoryFromAdmin();
}

function saveCategoryEdit(idx) {
    const cObj = categories[idx];
    if (!cObj) return;

    const nameEl = document.getElementById(`edit-cat-name-${idx}`);
    const imgEl = document.getElementById(`edit-cat-img-${idx}`);
    const cropPrefix = `cat-item-${idx}`;

    const oldName = cObj.name;
    const nextName = (nameEl && nameEl.value.trim()) || oldName;
    const nextImg = (imgEl && imgEl.value.trim()) || cObj.img || "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=200";
    const nextCrop = readCropperValues(cropPrefix);

    categories[idx] = {
        ...cObj,
        name: nextName,
        img: nextImg,
        crop: nextCrop
    };

    if (oldName !== nextName && oldName !== "সব") {
        allProducts = allProducts.map(p => p.category === oldName ? { ...p, category: nextName } : p);
        safeLocalStorageSet("sw_products", allProducts);
        if (currentCategory === oldName) currentCategory = nextName;
    }

    safeLocalStorageSet("sw_categories", categories);
    renderCategoriesUI();
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("আপডেট সম্পন্ন!", `${nextName} ক্যাটাগরি সফলভাবে সেভ হয়েছে।`);
}

function deleteCategory(catName) {
    if (catName === "সব") return;
    categories = categories.filter(c => c.name !== catName);
    safeLocalStorageSet("sw_categories", categories);
    if (currentCategory === catName) currentCategory = "সব";
    renderCategoriesUI();
    filterProducts();
    renderAdminDashboardData();
}

function addNewBrandFromAdmin() {
    const nameInput = document.getElementById("new-brand-name-input");
    const imgInput = document.getElementById("new-brand-img-input");
    const statusSelect = document.getElementById("new-brand-status-select");
    const prevEl = document.getElementById("new-brand-img-preview");

    const bName = nameInput ? nameInput.value.trim() : "";
    const bImg = imgInput ? imgInput.value.trim() : "";
    const bStatus = statusSelect ? statusSelect.value : "Available";
    const bCrop = readCropperValues("new-brand");

    if (!bName) {
        showSuccessModal("ব্র্যান্ডের নাম দিন!", "দয়া করে নতুন ব্র্যান্ডের নাম লিখুন।", null, true);
        return;
    }

    const existingIdx = brands.findIndex(b => getBrandName(b).toLowerCase() === bName.toLowerCase());
    if (existingIdx !== -1) {
        brands[existingIdx] = {
            name: getBrandName(brands[existingIdx]),
            img: bImg || getBrandImg(brands[existingIdx]),
            status: normalizeBrandStatus(bStatus),
            crop: bCrop
        };
    } else {
        brands.push({
            name: bName,
            img: bImg,
            status: normalizeBrandStatus(bStatus),
            crop: bCrop
        });
    }

    brands = normalizeBrandsArray(brands, allProducts);
    safeLocalStorageSet("sw_brands", brands);

    if (nameInput) nameInput.value = "";
    if (imgInput) imgInput.value = "";
    if (statusSelect) statusSelect.value = "Available";
    if (prevEl) {
        prevEl.src = "";
        prevEl.style.display = "none";
    }
    resetMediaCrop("new-brand");

    renderBrandsUI();
    renderAdminDashboardData();
    showSuccessModal("ব্র্যান্ড আপডেট হয়েছে!", `${bName} ব্র্যান্ডটি সফলভাবে সেভ হয়েছে।`);
}

function addNewBrandByAdmin() {
    return addNewBrandFromAdmin();
}

function saveBrandEdit(idx) {
    const bItem = brands[idx];
    if (!bItem) return;

    const oldName = getBrandName(bItem);
    const nameEl = document.getElementById(`edit-brand-name-${idx}`);
    const statusEl = document.getElementById(`edit-brand-status-${idx}`);
    const imgEl = document.getElementById(`edit-brand-img-${idx}`);
    const cropPrefix = `brand-item-${idx}`;

    const nextName = (nameEl && nameEl.value.trim()) || oldName;
    const nextStatus = normalizeBrandStatus(statusEl ? statusEl.value : "Available");
    const nextImg = imgEl ? imgEl.value.trim() : getBrandImg(bItem);
    const nextCrop = readCropperValues(cropPrefix);

    brands[idx] = {
        name: nextName,
        img: nextImg,
        status: nextStatus,
        crop: nextCrop
    };

    if (oldName && oldName !== nextName) {
        allProducts = allProducts.map(p => p.brand === oldName ? { ...p, brand: nextName } : p);
        safeLocalStorageSet("sw_products", allProducts);
        if (currentBrand === oldName) currentBrand = nextName;
    }

    brands = normalizeBrandsArray(brands, allProducts);
    safeLocalStorageSet("sw_brands", brands);

    renderBrandsUI();
    filterProducts();
    renderAdminDashboardData();
    showSuccessModal("আপডেট সম্পন্ন!", `${nextName} ব্র্যান্ড সফলভাবে সেভ হয়েছে।`);
}

function deleteBrandByAdmin(brandName) {
    if (!brandName || brandName === "সব ব্র্যান্ড") return;
    brands = brands.filter(b => getBrandName(b) !== brandName);
    brands = normalizeBrandsArray(brands, allProducts);
    safeLocalStorageSet("sw_brands", brands);
    if (currentBrand === brandName) currentBrand = "সব ব্র্যান্ড";
    renderBrandsUI();
    filterProducts();
    renderAdminDashboardData();
}

function addNewBannerFromAdmin() {
    const input = document.getElementById("new-banner-url");
    const prevEl = document.getElementById("new-banner-img-preview");
    const url = input ? input.value.trim() : "";
    const crop = readCropperValues("new-banner");

    if (!url) return;
    const banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
    banners.push({ url, crop });
    safeLocalStorageSet("sw_banners", banners);
    if (input) input.value = "";
    if (prevEl) {
        prevEl.src = "";
        prevEl.style.display = "none";
    }
    resetMediaCrop("new-banner");
    renderBanners();
    renderAdminDashboardData();
}

function addBannerImage() {
    return addNewBannerFromAdmin();
}

function saveBannerEdit(idx) {
    const banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
    if (!banners[idx]) return;

    const urlEl = document.getElementById(`edit-banner-url-${idx}`);
    const cropPrefix = `banner-item-${idx}`;

    const nextUrl = (urlEl && urlEl.value.trim()) || banners[idx].url;
    const nextCrop = readCropperValues(cropPrefix);

    banners[idx] = {
        url: nextUrl,
        crop: nextCrop
    };

    safeLocalStorageSet("sw_banners", banners);
    renderBanners();
    updateBannerPosition();
    renderAdminDashboardData();
    showSuccessModal("আপডেট সম্পন্ন!", "ব্যানার ছবি ও ফ্রেম সফলভাবে সেভ হয়েছে।");
}

function removeBanner(index) {
    let banners = normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners));
    if (banners.length <= 1) {
        showSuccessModal("বাধ্যতামূলক!", "কমপক্ষে একটি ব্যানার থাকতে হবে।", null, true);
        return;
    }
    banners.splice(index, 1);
    safeLocalStorageSet("sw_banners", banners);
    currentBannerIndex = 0;
    renderBanners();
    updateBannerPosition();
    renderAdminDashboardData();
}

function saveSocialSettings() {
    const social = {
        supWa: document.getElementById("sup-wa").value.trim(),
        supMessenger: document.getElementById("sup-messenger").value.trim(),
        fb: document.getElementById("soc-fb").value.trim(),
        wa: document.getElementById("soc-wa").value.trim(),
        messenger: document.getElementById("soc-messenger").value.trim()
    };
    safeLocalStorageSet("sw_social", social);
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "সাপোর্ট ও সোশ্যাল মিডিয়া লিংক সফলভাবে আপডেট হয়েছে!");
}

function saveSocialLinks() {
    return saveSocialSettings();
}

function openSupportLink(type) {
    const social = safeJsonParse("sw_social", {});
    const config = safeJsonParse("sw_config", {});
    let url = "";

    if (type === "wa") {
        const fallbackPhone = (config.phone || "8801339885546").replace(/[^0-9]/g, "");
        url = social.supWa || social.wa || `https://wa.me/${fallbackPhone}`;
    } else if (type === "messenger") {
        url = social.supMessenger || social.messenger || "https://m.me";
    }

    if (url) window.open(url, "_blank");
    else showSuccessModal("লিংক সেট করা নেই", "অ্যাডমিন প্যানেল থেকে সাপোর্ট লিংক সেট করুন।", null, true);
}

function openSocialLink(type) {
    const social = safeJsonParse("sw_social", {});
    const config = safeJsonParse("sw_config", {});
    let url = "";

    if (type === "fb") url = social.fb || "https://facebook.com";
    else if (type === "wa") {
        const fallbackPhone = (config.phone || "8801339885546").replace(/[^0-9]/g, "");
        url = social.wa || social.supWa || `https://wa.me/${fallbackPhone}`;
    } else if (type === "messenger") url = social.messenger || social.supMessenger || "https://m.me";

    if (url) window.open(url, "_blank");
    else showSuccessModal("লিংক সেট করা নেই", "অ্যাডমিন প্যানেল থেকে সোশ্যাল লিংক সেট করুন।", null, true);
}

function saveStoreSettings() {
    const prevConfig = safeJsonParse("sw_config", {});
    const brandName = document.getElementById("set-brand-name").value.trim() || "Glazed by K-Beauty";
    const logoUrl = document.getElementById("set-logo-url").value.trim();
    const adminPass = document.getElementById("set-admin-pass").value.trim() || prevConfig.password || DEFAULT_ADMIN_PASS;
    const whatsappNum = document.getElementById("set-whatsapp-num").value.trim() || "8801339885546";
    const insideTk = parseInt(document.getElementById("set-inside-tk").value) || 60;
    const outsideTk = parseInt(document.getElementById("set-outside-tk").value) || 120;

    const config = {
        ...prevConfig,
        brandName,
        logoUrl,
        password: adminPass,
        phone: whatsappNum,
        insideTk,
        outsideTk,
        logoHeight: Number(prevConfig.logoHeight) || 42
    };

    safeLocalStorageSet("sw_config", config);
    loadAdminSettingsToUI();
    updateCheckoutTotalSummary();
    showSuccessModal("সফলভাবে সেভ হয়েছে!", "সাইট ও অ্যাডমিন সেটিংস সফলভাবে আপডেট হয়েছে!");
}

function saveAdminSettings() {
    return saveStoreSettings();
}

function loadAdminSettingsToUI() {
    const config = safeJsonParse("sw_config", {});
    const bName = config.brandName || "Glazed by K-Beauty";
    const logoHeight = Number(config.logoHeight) || 42;

    if (document.getElementById("set-brand-name")) document.getElementById("set-brand-name").value = bName;
    if (document.getElementById("set-logo-url")) document.getElementById("set-logo-url").value = config.logoUrl || "";
    if (document.getElementById("set-admin-pass")) document.getElementById("set-admin-pass").value = config.password || DEFAULT_ADMIN_PASS;
    if (document.getElementById("set-whatsapp-num")) document.getElementById("set-whatsapp-num").value = config.phone || "8801339885546";
    if (document.getElementById("set-inside-tk")) document.getElementById("set-inside-tk").value = config.insideTk || 60;
    if (document.getElementById("set-outside-tk")) document.getElementById("set-outside-tk").value = config.outsideTk || 120;

    const bannerLogoUrlInput = document.getElementById("banner-page-logo-url");
    const bannerLogoPrev = document.getElementById("banner-page-logo-preview");
    if (bannerLogoUrlInput) bannerLogoUrlInput.value = config.logoUrl || "";
    if (bannerLogoPrev && config.logoUrl) {
        bannerLogoPrev.src = config.logoUrl;
        bannerLogoPrev.style.display = "block";
    }

    const titleEl = document.getElementById("site-title");
    if (titleEl) titleEl.innerText = `${bName} | অরিজিনাল বিউটি প্রোডাক্টের অনলাইন শপ`;

    const drawerBrandTitle = document.getElementById("drawer-brand-title");
    if (drawerBrandTitle) drawerBrandTitle.innerText = bName;

    const logoImg = document.getElementById("brand-logo");
    if (logoImg) {
        logoImg.alt = bName;
        if (config.logoUrl) logoImg.src = config.logoUrl;
    }

    updatePageLogoSize(logoHeight, false);
}

function downloadDataBackup() {
    const data = {
        products: allProducts,
        categories: categories,
        brands: brands,
        banners: normalizeBannersArray(safeJsonParse("sw_banners", defaultBanners)),
        orders: safeJsonParse("sw_orders", []),
        users: safeJsonParse("sw_users", []),
        config: safeJsonParse("sw_config", {}),
        social: safeJsonParse("sw_social", {}),
        brandHeroConfig: getBrandHeroConfig()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "glazed_by_k_beauty_backup.json";
    a.click();
    URL.revokeObjectURL(url);
}

function showSuccessModal(title, msg, callback = null, isError = false) {
    const titleEl = document.getElementById("success-modal-title");
    const msgEl = document.getElementById("success-modal-msg");
    const iconCircle = document.getElementById("success-icon-circle");
    const iconEl = document.getElementById("success-modal-icon");

    if (titleEl) titleEl.innerText = title;
    if (msgEl) msgEl.innerText = msg;
    successCallback = callback;

    if (isError) {
        if (iconCircle) iconCircle.style.background = "#ef4444";
        if (iconEl) iconEl.className = "fa-solid fa-xmark";
    } else {
        if (iconCircle) iconCircle.style.background = "#10b981";
        if (iconEl) iconEl.className = "fa-solid fa-check";
    }

    const modal = document.getElementById("custom-success-modal");
    const overlay = document.getElementById("modal-overlay-bg");
    if (modal) modal.classList.add("active");
    if (overlay) overlay.classList.add("active");
}

function closeSuccessModal() {
    const modal = document.getElementById("custom-success-modal");
    const overlay = document.getElementById("modal-overlay-bg");
    if (modal) modal.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
    if (typeof successCallback === "function") {
        const cb = successCallback;
        successCallback = null;
        cb();
    }
}
