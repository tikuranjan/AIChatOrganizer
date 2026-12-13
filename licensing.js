// AI Chat Box v1.9.20 — Licensing: 7-day trial + Free Forever + Polar.sh Pro

const ACO_DAY_MS = 24 * 60 * 60 * 1000;

const ACO_BILLING_CONFIG = {
  TRIAL_DURATION_MS: 7 * ACO_DAY_MS, // 7 days full access
  // When the free trial starts:
  //   "install"   - at extension install (current behaviour)
  //   "first_use" - when the first chat is saved
  // Must match TRIAL_START_MODE in background.js (the service worker cannot read this file).
  TRIAL_START_MODE: "install",
  FREE_LIMITS: { maxFolders: 3, maxPrompts: 5 },

  // ---- Polar.sh (merchant of record + license keys) ----
  // The validation endpoint needs NO token, so these values are safe to ship.
  POLAR: {
    // Production endpoint. Use the Polar sandbox only in a private test build.
    // (only in a private test build, never in the store build).
    API_BASE: "https://api.polar.sh/v1/customer-portal/license-keys",
    ORGANIZATION_ID: "05eefec2-2ef6-40d0-8282-84ffc135f818",
    // License-key benefit of each product -> plan. Keys from other products are rejected.
    BENEFIT_PLANS: {
      "0cfd8675-3188-4fdc-b450-f512d9e695ec": "monthly",
      "82fd8ae5-4989-40ba-884b-081f5371f848": "yearly"
    },
    REVALIDATE_DAYS: 7,      // re-check the key with Polar this often (when online)
    OFFLINE_GRACE_DAYS: 14   // keep Pro this long without a successful re-check
  },

  // Checkout links from Polar. Attach the 20% discount to each link (pinned), so no code is needed.
  PLANS: {
    monthly: { id: "monthly", interval: "month", checkoutUrl: "https://buy.polar.sh/polar_cl_UoWMonM1pzONNBE5gH9moSl7XJVbMs5z2CeaJ4fVfGv" },
    yearly: { id: "yearly", interval: "year", checkoutUrl: "https://buy.polar.sh/polar_cl_EvaqUz8EmuisCyyXpy5pfOZDkub58MQ8516Be1M7OkA" }
  },

  // Early-bird offer: 20% off for the first 100 customers, forever (no time limit).
  // Polar enforces the 100-redemption cap on the discount itself. The extension cannot see how many
  // are left, so set enabled to false yourself (and publish an update) once the 100 are gone.
  // Prices shown in the banner come from ACO_PRICES (the store prices), never from this block.
  OFFER: {
    enabled: true,
    percent: 20,
    // "once": the discount applies to the first payment only; renewals are full price.
    // Must match the Duration set on the Polar discount ("Once").
    duration: "once",
    startsAt: null,               // optional date, e.g. "2027-01-01T00:00:00Z"
    endsAt: null                  // leave null: the offer has no time limit
  }
};


// Only production Polar checkout links are allowed: api.polar.sh/v1/checkout-links/polar_cl_…/redirect
// or buy.polar.sh/… Sandbox links, placeholders and anything else are refused.
function checkoutLinkIsAllowed(url) {
  if (typeof url !== "string" || /REPLACE_WITH/.test(url)) return false;
  return /^https:\/\/api\.polar\.sh\/v1\/checkout-links\/polar_cl_[A-Za-z0-9]+\/redirect$/.test(url) ||
    /^https:\/\/buy\.polar\.sh\/[A-Za-z0-9_\-\/]+$/.test(url);
}

function polarIsConfigured() {
  const p = ACO_BILLING_CONFIG.POLAR;
  return Boolean(p.ORGANIZATION_ID) && !/REPLACE_WITH/.test(p.ORGANIZATION_ID) &&
    !Object.keys(p.BENEFIT_PLANS).some((id) => /REPLACE_WITH/.test(id));
}

function computeLicenseStatus(billing = {}) {
  const now = Date.now();

  // 1. Active paid Pro subscription (validated with Polar; offline grace applies)
  if (billing.isPro) {
    const cfg = ACO_BILLING_CONFIG.POLAR;
    const graceEnd = billing.validatedAt
      ? billing.validatedAt + (cfg.REVALIDATE_DAYS + cfg.OFFLINE_GRACE_DAYS) * ACO_DAY_MS
      : Infinity; // activations stored before validation tracking existed keep working
    const notExpired = !billing.expiresAt || billing.expiresAt > now;
    if (notExpired && now <= graceEnd) {
      return {
        state: "pro",
        allowed: true,
        hasProAccess: true,
        plan: billing.plan || "yearly",
        remainingMs: billing.expiresAt ? billing.expiresAt - now : Infinity
      };
    }
  }

  // 2. 7-day full-access free trial
  const trialStart = billing.trialStartAt || now;
  const trialEndsAt = trialStart + ACO_BILLING_CONFIG.TRIAL_DURATION_MS;
  const remainingMs = Math.max(0, trialEndsAt - now);

  if (remainingMs > 0) {
    return { state: "trial", allowed: true, hasProAccess: true, trialEndsAt, remainingMs };
  }

  // 3. Free Forever tier
  return { state: "free", allowed: true, hasProAccess: false, trialEndsAt, remainingMs: 0 };
}

function formatRemainingTime(ms, lang = "en") {
  const totalMinutes = Math.max(1, Math.floor(ms / 60000));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;
  const uD = typeof acoT === "function" ? acoT(lang, "unitDay") : "d";
  const uH = typeof acoT === "function" ? acoT(lang, "unitHour") : "h";
  const uM = typeof acoT === "function" ? acoT(lang, "unitMin") : "m";
  if (days > 0) return `${days}${uD} ${hours}${uH}`;
  if (hours > 0) return `${hours}${uH} ${mins}${uM}`;
  return `${mins}${uM}`;
}

// ---- Polar validation ----
// Returns {ok:true, plan, expiresAt, keyId, benefitId, validatedAt}
// or {ok:false, errorKey, network} where network=true means "could not reach Polar" (not a verdict on the key).
async function validatePolarKey(key) {
  const cfg = ACO_BILLING_CONFIG.POLAR;
  let resp;
  try {
    resp = await fetch(`${cfg.API_BASE}/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ key, organization_id: cfg.ORGANIZATION_ID })
    });
  } catch (_) {
    return { ok: false, network: true, errorKey: "errLicenseServer" };
  }
  // 404 = not found, revoked, disabled or expired (Polar's documented meaning)
  if (resp.status === 404) return { ok: false, errorKey: "errInvalidKey" };
  if (resp.status >= 500 || resp.status === 429) return { ok: false, network: true, errorKey: "errLicenseServer" };
  if (!resp.ok) return { ok: false, errorKey: "errInvalidKey" };

  let data;
  try {
    data = await resp.json();
  } catch (_) {
    return { ok: false, network: true, errorKey: "errLicenseServer" };
  }
  if (!data || data.status !== "granted") return { ok: false, errorKey: "errInvalidKey" };

  const plan = cfg.BENEFIT_PLANS[data.benefit_id];
  if (!plan) return { ok: false, errorKey: "errWrongProduct" };

  const expiresAt = data.expires_at ? Date.parse(data.expires_at) : null;
  if (expiresAt && expiresAt <= Date.now()) return { ok: false, errorKey: "errInvalidKey" };

  return { ok: true, plan, expiresAt, keyId: data.id, benefitId: data.benefit_id, validatedAt: Date.now() };
}

async function storeActivatedBilling(fields) {
  const { billing = {} } = await chrome.storage.local.get("billing");
  const updated = { ...billing, isPro: true, activatedAt: billing.activatedAt || Date.now(), ...fields };
  await chrome.storage.local.set({ billing: updated });
  return { ok: true, billing: updated };
}

async function verifyAndActivateLicenseKey(rawKey) {
  const key = (rawKey || "").trim();
  if (!key) return { ok: false, errorKey: "errEnterKey", error: "Please enter a license key." };
  if (!polarIsConfigured()) {
    return { ok: false, errorKey: "errLicensingNotConfigured", error: "Licensing is not configured yet. Please try again later." };
  }
  const result = await validatePolarKey(key);
  if (!result.ok) return { ok: false, errorKey: result.errorKey, error: result.errorKey };
  return storeActivatedBilling({
    plan: result.plan,
    licenseKey: key,
    expiresAt: result.expiresAt,
    validatedAt: result.validatedAt,
    polarKeyId: result.keyId,
    polarBenefitId: result.benefitId
  });
}

// Re-checks a stored key with Polar when due. Subscription cancellations appear here as a 404.
// Returns the billing object to store (unchanged when nothing changed or Polar was unreachable).
async function refreshLicenseIfDue(billing, now = Date.now()) {
  if (!billing || !billing.isPro || !billing.licenseKey || !polarIsConfigured()) return billing;
  const due = !billing.validatedAt || now - billing.validatedAt > ACO_BILLING_CONFIG.POLAR.REVALIDATE_DAYS * ACO_DAY_MS;
  if (!due) return billing;
  const result = await validatePolarKey(billing.licenseKey);
  if (result.ok) {
    return { ...billing, plan: result.plan, expiresAt: result.expiresAt, validatedAt: result.validatedAt,
      polarKeyId: result.keyId, polarBenefitId: result.benefitId };
  }
  if (result.network) return billing; // offline: keep access until the grace period ends
  return { ...billing, isPro: false, revokedAt: now, revokeReason: result.errorKey };
}

// ---- First-100 offer ----
function offerIsActive(now = Date.now()) {
  const o = ACO_BILLING_CONFIG.OFFER;
  if (!o.enabled) return false;
  if (o.startsAt && now < Date.parse(o.startsAt)) return false;
  if (o.endsAt && now >= Date.parse(o.endsAt)) return false;
  return true;
}

// Offer prices = store price minus the offer percentage, rounded to the cent.
function offerPrices(lang = "en") {
  const o = ACO_BILLING_CONFIG.OFFER;
  const list = typeof ACO_PRICES !== "undefined" ? ACO_PRICES : { monthly: 7.99, yearly: 59.99 };
  const f = (price) => acoFormatPrice(lang, Math.round(price * (100 - o.percent)) / 100, 2);
  return { monthly: f(list.monthly), yearly: f(list.yearly) };
}

if (typeof window !== "undefined") {
  window.ACO_BILLING_CONFIG = ACO_BILLING_CONFIG;
  window.computeLicenseStatus = computeLicenseStatus;
  window.formatRemainingTime = formatRemainingTime;
  window.verifyAndActivateLicenseKey = verifyAndActivateLicenseKey;
  window.refreshLicenseIfDue = refreshLicenseIfDue;
  window.offerIsActive = offerIsActive;
  window.offerPrices = offerPrices;
  window.polarIsConfigured = polarIsConfigured;
}
