// Cloudflare Pages Function. Creates a Stripe PaymentIntent for the selection. The browser sends
// only ids (and optionally a custom amount). The server looks up prices in lib/payment-items.json,
// so a visitor can't choose a price except through the custom amount field.
import catalog from "../../lib/payment-items.json"

const MIN_CENTS = 50 // Stripe's minimum charge for CAD
const MAX_CENTS = 99999999 // Stripe's maximum charge for CAD

function json(body, status = 200) {
  return Response.json(body, { status })
}

export async function onRequestPost(context) {
  const secret = context.env.STRIPE_SECRET_KEY
  if (!secret) {
    return json({ error: "Payments are not set up yet." }, 500)
  }

  let body
  try {
    body = await context.request.json()
  } catch {
    return json({ error: "Invalid request." }, 400)
  }

  const pkg = catalog.packages.find((p) => p.id === body.packageId)
  if (!pkg) return json({ error: "Choose a package." }, 400)

  const requested = Array.isArray(body.addonIds) ? [...new Set(body.addonIds)] : []
  const addons = []
  for (const id of requested) {
    const addon = catalog.addons.find((a) => a.id === id)
    if (!addon || (addon.tiers && !addon.tiers.includes(pkg.id))) {
      return json({ error: "One of the add-ons is not available for this package." }, 400)
    }
    addons.push(addon)
  }

  // Deposit to start: a share of the one-time total, per the payment plan.
  const total = pkg.amountCents + addons.reduce((sum, a) => sum + a.amountCents, 0)
  const deposit = Math.round((total * pkg.depositPercent) / 100)

  let amountCents = deposit
  let description = `${pkg.name} package deposit`
  if (body.customAmountCents !== undefined && body.customAmountCents !== null) {
    const custom = Number(body.customAmountCents)
    if (!Number.isInteger(custom) || custom < MIN_CENTS || custom > MAX_CENTS) {
      return json({ error: "Enter an amount between $0.50 and $999,999.99." }, 400)
    }
    amountCents = custom
    description = "Custom payment"
  }

  const addonNames = addons.map((a) => a.name).join(", ")
  const fullDescription = addonNames
    ? `${pkg.name} package with: ${addonNames}`.slice(0, 500)
    : `${pkg.name} package`

  const form = new URLSearchParams()
  form.append("amount", String(amountCents))
  form.append("currency", "cad")
  form.append("automatic_payment_methods[enabled]", "true")
  form.append("description", `${description}: ${fullDescription}`.slice(0, 500))
  form.append("metadata[package]", pkg.id)
  form.append("metadata[addons]", addons.map((a) => a.id).join(",").slice(0, 500))
  form.append("metadata[custom_amount]", body.customAmountCents != null ? "yes" : "no")

  try {
    const r = await fetch("https://api.stripe.com/v1/payment_intents", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form,
    })
    const data = await r.json()
    if (!r.ok || !data.client_secret) {
      // Logged to the function logs. Stripe's messages never include the key.
      const e = data.error || {}
      console.error("Stripe payment intent failed", {
        status: r.status,
        type: e.type,
        code: e.code,
        param: e.param,
        message: e.message,
      })
      return json({ error: "Could not start payment." }, 502)
    }
    return json({ clientSecret: data.client_secret })
  } catch (err) {
    console.error("Could not reach Stripe", err && err.message)
    return json({ error: "Could not reach the payment service." }, 502)
  }
}
