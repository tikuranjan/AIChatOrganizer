# Polar.sh setup for ThreadVault Pro

This is what you do in the Polar dashboard, and the values to paste into `licensing.js`. Nothing secret goes into the extension: the license validation endpoint is public and needs only your organization ID.

## 1. Products

Create two products (Catalog → Products):
- **ThreadVault Pro — Monthly**: recurring, $7.99 per month
- **ThreadVault Pro — Yearly**: recurring, $59.99 per year

On each product, add the **License Keys** benefit. Leave the activation limit unset. The extension validates keys with the public validation endpoint, which does not use activations.

**Tax behavior:** set each product's tax behavior to **Inclusive**. The extension says "Prices include tax", so the price at checkout must match. The default, *Location-based*, adds tax on top for customers in the United States, Canada, and India, which would make that label wrong for them.

## 2. Values to copy

| Where | Value | Put it in `licensing.js` |
|---|---|---|
| Settings → Organization | Organization ID | `POLAR.ORGANIZATION_ID` |
| Each product's License Keys benefit (copy its ID from the benefit page or the API) | Benefit IDs | `POLAR.BENEFIT_PLANS` (monthly and yearly, each mapped to its plan) |
| Each product's checkout link | Checkout links | `PLANS.monthly.checkoutUrl`, `PLANS.yearly.checkoutUrl` |

Keep the mapping exact: a key from a product not listed in `BENEFIT_PLANS` is rejected.

## 3. The 20% first-100 discount

Create one discount (Discounts → New):
- **Type:** percentage, 20%
- **Duration:** forever (20% off every payment, with no time limit)
- **Products:** both Pro products
- **Maximum redemptions:** 100
- **Maximum redemptions per customer:** 1 (one redemption per person)
- **Ends at:** leave empty

Then pin the discount to **both checkout links** (Checkout Link → Discount). The discount then applies automatically, and no code is needed.

## 4. Turn the offer on

In `licensing.js`, set:
- `OFFER.enabled` to `true`
- `OFFER.endsAt` to `null` (the offer has no time limit)
- `OFFER.prices` to your list prices (`monthly: 8`, `yearly: 60`), if they change

Set `OFFER.enabled` to `false` when the 100 slots are gone, or sooner if you want. The extension cannot see the remaining count: Polar enforces the cap, so after 100 redemptions a late buyer simply pays full price at checkout. Check the count in the Polar dashboard now and then.

## 5. Test in the sandbox first

1. Change `POLAR.API_BASE` to `https://sandbox-api.polar.sh/v1/customer-portal/license-keys`, and use sandbox organization, product, benefit, and checkout values.
2. Buy a test subscription, then activate its key in the extension.
3. Cancel the test subscription. Force a re-check (set `validatedAt` to 8 days ago in the extension's storage, or wait) and confirm Pro is removed.
4. Confirm the discount applies at checkout and the redemption count goes up.
5. Switch every value back to production before you publish.

## 6. Before you publish

- **Store listing privacy disclosure:** the extension sends the license key and organization ID to `api.polar.sh` when a key is activated or re-checked. Disclose this.
- **Limits you chose:** keys have no activation limit, so one key can work on any number of browsers. If you want a per-browser limit, that needs Polar's activation endpoints (the extension does not do this yet).
- **Offline behavior:** Pro continues for up to 21 days without a successful re-check (7 days, then a 14-day grace period).
- **Checkout placeholders:** the extension refuses any checkout link that still contains `REPLACE_WITH` or `example.com`, so you will see "Checkout is not configured yet" until the real links are in.
