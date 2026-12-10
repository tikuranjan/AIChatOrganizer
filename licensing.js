// AI Chat Organizer v1.3.9 — Licensing & 2-Day Free Trial Engine

const ACO_BILLING_CONFIG = {
  TRIAL_DURATION_MS: 2 * 24 * 60 * 60 * 1000, // 2 days (48 hours)
  PLANS: {
    monthly: {
      id: "monthly",
      priceUsd: 8,
      interval: "month",
      // Replace with your live Stripe Payment Link or Lemon Squeezy Checkout URL.
      // Placeholder URLs (example.com) are refused by the side panel.
      checkoutUrl: "https://your-checkout-provider.example.com/buy/monthly-8usd"
    },
    yearly: {
      id: "yearly",
      priceUsd: 60,
      interval: "year",
      checkoutUrl: "https://your-checkout-provider.example.com/buy/yearly-60usd"
    }
  },
  // REQUIRED for production: POST { licenseKey } -> { valid: true, plan: "monthly"|"yearly", expiresAt: ms }
  // The server is the only source of truth for Pro status.
  VERIFY_API_URL: "",
  // Development only. Must stay false in any build you ship. Enables local format-only keys.
  ALLOW_LOCAL_KEYS: false
};

const ACO_DAY_MS = 24 * 60 * 60 * 1000;
// Fallback expiry used only when the server omits expiresAt. Ideally the server always sends it.
const ACO_SUBSCRIPTION_DAYS = { monthly: 31, yearly: 366 };

function computeLicenseStatus(billing = {}) {
  const now = Date.now();

  // Active paid subscription
  if (billing.isPro) {
    if (!billing.expiresAt || billing.expiresAt > now) {
      return {
        state: "pro",
        allowed: true,
        plan: billing.plan || "yearly",
        remainingMs: billing.expiresAt ? billing.expiresAt - now : Infinity
      };
    }
  }

  const trialStart = billing.trialStartAt || now;
  const trialEndsAt = trialStart + ACO_BILLING_CONFIG.TRIAL_DURATION_MS;
  const remainingMs = Math.max(0, trialEndsAt - now);

  if (remainingMs > 0) {
    return {
      state: "trial",
      allowed: true,
      trialEndsAt,
      remainingMs
    };
  }

  return {
    state: "expired",
    allowed: false,
    trialEndsAt,
    remainingMs: 0
  };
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

async function storeActivatedBilling(fields) {
  const { billing = {} } = await chrome.storage.local.get("billing");
  const updated = { ...billing, isPro: true, activatedAt: Date.now(), ...fields };
  await chrome.storage.local.set({ billing: updated });
  return { ok: true, billing: updated };
}

async function verifyAndActivateLicenseKey(rawKey) {
  const key = (rawKey || "").trim().toUpperCase();
  if (!key) return { ok: false, errorKey: "errEnterKey", error: "Please enter a license key." };

  // 1. Server verification (the only production path)
  if (ACO_BILLING_CONFIG.VERIFY_API_URL) {
    let data;
    try {
      const resp = await fetch(ACO_BILLING_CONFIG.VERIFY_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey: key })
      });
      data = await resp.json();
      if (!resp.ok || !data || !data.valid) {
        return { ok: false, errorKey: data && data.error ? null : "errInvalidKey", error: (data && data.error) || "Invalid or expired license key." };
      }
    } catch (err) {
      return { ok: false, errorKey: "errLicenseServer", error: "Could not reach license server. Please try again." };
    }
    const plan = data.plan === "monthly" ? "monthly" : "yearly";
    const expiresAt =
      typeof data.expiresAt === "number" ? data.expiresAt : Date.now() + ACO_SUBSCRIPTION_DAYS[plan] * ACO_DAY_MS;
    return storeActivatedBilling({ plan, licenseKey: key, expiresAt });
  }

  // 2. No server configured: refuse by default. Local keys are dev-only.
  if (!ACO_BILLING_CONFIG.ALLOW_LOCAL_KEYS) {
    return { ok: false, errorKey: "errLicensingNotConfigured", error: "Licensing is not configured yet. Please try again later." };
  }
  const validPattern = /^(PRO|YEAR|MONTH)-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
  if (!validPattern.test(key) && key !== "DEMO-PRO-2026") {
    return { ok: false, errorKey: "errInvalidKeyFormat", error: "Invalid key format. Use PRO-XXXX-XXXX-XXXX." };
  }
  const plan = key.startsWith("MONTH-") ? "monthly" : "yearly";
  return storeActivatedBilling({ plan, licenseKey: key, expiresAt: null });
}

if (typeof window !== "undefined") {
  window.ACO_BILLING_CONFIG = ACO_BILLING_CONFIG;
  window.computeLicenseStatus = computeLicenseStatus;
  window.formatRemainingTime = formatRemainingTime;
  window.verifyAndActivateLicenseKey = verifyAndActivateLicenseKey;
}
