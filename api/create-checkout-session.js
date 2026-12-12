// Creates an embedded Stripe Checkout session. The browser sends only ids (and optionally a custom
// amount). The server looks up prices in lib/payment-items.json, so a visitor can't choose a price
// except through the custom amount field.
const catalog = require("../lib/payment-items.json");

const MIN_CENTS = 50; // Stripe's minimum charge for CAD
const MAX_CENTS = 99999999; // Stripe's maximum charge for CAD

function bad(res, message) {
  return res.status(400).json({ error: message });
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return res.status(500).json({ error: "Payments are not set up yet." });
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid request." });
    }
  }

  const pkg = catalog.packages.find((p) => p.id === body.packageId);
  if (!pkg) return bad(res, "Choose a package.");

  const requested = Array.isArray(body.addonIds) ? [...new Set(body.addonIds)] : [];
  const addons = [];
  for (const id of requested) {
    const addon = catalog.addons.find((a) => a.id === id);
    if (!addon || (addon.tiers && !addon.tiers.includes(pkg.id))) {
      return bad(res, "One of the add-ons is not available for this package.");
    }
    addons.push(addon);
  }

  // Deposit to start: a share of the one-time total, per the payment plan.
  const total = pkg.amountCents + addons.reduce((sum, a) => sum + a.amountCents, 0);
  const deposit = Math.round((total * pkg.depositPercent) / 100);

  let amountCents = deposit;
  let description = `${pkg.name} package deposit`;
  if (body.customAmountCents !== undefined && body.customAmountCents !== null) {
    const custom = Number(body.customAmountCents);
    if (!Number.isInteger(custom) || custom < MIN_CENTS || custom > MAX_CENTS) {
      return bad(res, "Enter an amount between $0.50 and $999,999.99.");
    }
    amountCents = custom;
    description = "Custom payment";
  }

  const addonNames = addons.map((a) => a.name).join(", ");
  const productDescription = addonNames
    ? `${pkg.name} package with: ${addonNames}`.slice(0, 500)
    : `${pkg.name} package`;

  const origin = req.headers.origin || `https://${req.headers.host}`;
  const form = new URLSearchParams();
  form.append("ui_mode", "embedded_page");
  form.append("mode", "payment");
  form.append("return_url", `${origin}/payments/complete?session_id={CHECKOUT_SESSION_ID}`);
  form.append("line_items[0][quantity]", "1");
  form.append("line_items[0][price_data][currency]", "cad");
  form.append("line_items[0][price_data][unit_amount]", String(amountCents));
  form.append("line_items[0][price_data][product_data][name]", description);
  form.append("line_items[0][price_data][product_data][description]", productDescription);
  form.append("metadata[package]", pkg.id);
  form.append("metadata[addons]", addons.map((a) => a.id).join(",").slice(0, 500));
  form.append("metadata[custom_amount]", body.customAmountCents != null ? "yes" : "no");

  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form,
    });
    const data = await r.json();
    if (!r.ok || !data.client_secret) {
      // Logged to the Vercel function logs. Stripe's messages never include the key.
      const e = data.error || {};
      console.error("Stripe checkout session failed", {
        status: r.status,
        type: e.type,
        code: e.code,
        param: e.param,
        message: e.message,
      });
      return res.status(502).json({ error: "Could not start checkout." });
    }
    return res.status(200).json({ clientSecret: data.client_secret });
  } catch (err) {
    console.error("Could not reach Stripe", err && err.message);
    return res.status(502).json({ error: "Could not reach the payment service." });
  }
};
