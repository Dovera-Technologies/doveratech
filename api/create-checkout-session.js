// Creates an embedded Stripe Checkout session. Amounts come from lib/payment-items.json on the
// server, so the browser can only ask for an item by id and never chooses the price.
const items = require("../lib/payment-items.json");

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

  const item = items.find((i) => i.id === body.itemId && i.amountCents > 0);
  if (!item) {
    return res.status(400).json({ error: "Unknown payment item." });
  }

  const origin = req.headers.origin || `https://${req.headers.host}`;
  const form = new URLSearchParams();
  form.append("ui_mode", "embedded_page");
  form.append("mode", "payment");
  form.append("return_url", `${origin}/payments/complete?session_id={CHECKOUT_SESSION_ID}`);
  form.append("line_items[0][quantity]", "1");
  form.append("line_items[0][price_data][currency]", "cad");
  form.append("line_items[0][price_data][unit_amount]", String(item.amountCents));
  form.append("line_items[0][price_data][product_data][name]", item.name);
  if (item.description) {
    form.append("line_items[0][price_data][product_data][description]", item.description);
  }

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
