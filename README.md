# Dôvera Technologies website

The website for Dôvera Technologies, a small studio that builds websites and custom software for local businesses in Ontario. The site introduces the services, shows the packages and add-ons, explains the process, and lets clients pay a deposit online through Stripe.

## What the site contains

| Route | Purpose |
| --- | --- |
| `/` | Home page: hero, services, how it works, packages and add-ons, FAQ and contact |
| `/payments` | Pay online: choose a package and add-ons, get an estimate or set a custom amount, then pay by card through Stripe |
| `/payments/complete` | Thank-you page shown after a payment |
| `/terms` | Terms and conditions |

## Stack

- Next.js 15 (App Router) exported as static files (`output: "export"`), so the build produces plain files in `out/`
- React 19 and TypeScript
- framer-motion for the interactive price book and the process timeline
- Stripe: `@stripe/stripe-js` in the browser and the Stripe REST API from a server function
- Self-hosted fonts in `app/fonts/` (Cormorant Garamond and Bricolage Grotesque)

## Getting started

```bash
npm install
npm run dev      # local development server at http://localhost:3000
npm run build    # static export written to out/
```

The site is static, so `next start` doesn't apply. To preview the built site:

```bash
npm run build
python3 -m http.server 3300 --directory out
```

Open `/payments.html` rather than `/payments` with this server, because it doesn't map clean URLs to files.

## Project layout

```
app/
  layout.tsx          root layout, fonts and metadata
  page.tsx            home page and section content
  globals.css         design tokens (on :root) and all styles
  icon.png            favicon
  fonts/              self-hosted font files
  payments/           the payment page and its thank-you page
  terms/              terms and conditions
components/
  SiteHeader.tsx      top navigation
  SiteFooter.tsx      footer
  PricingFolder.tsx   leather price book (client component)
  OrbitTimeline.tsx   process timeline (client component)
  EnquiryTriage.tsx   enquiry triage demo
  HeroShowcase.tsx    hero visual
  PackagesShowcase.tsx packages section
  PromptBox.tsx       prompt input demo
  AiVisibility.tsx    AI visibility section
  PaymentsPanel.tsx   package, add-on and amount selection, then the payment step (client)
  PaymentCheckout.tsx Stripe Payment Element for one selection (client)
  Reveal.tsx          scroll reveal wrapper
  Effects.tsx         shared visual effects
  Flourish.tsx        decorative section divider
lib/
  site.ts             contact details, company name and asset path helper
  payment-items.json  packages, add-ons and their prices in cents (CAD)
functions/api/
  create-payment-intent.js  Cloudflare Pages Function that creates a Stripe PaymentIntent
api/
  create-payment-intent.js  the same endpoint for Vercel (legacy, see Deployment)
public/brand/
  dovera-mark.png     logo mark used in the header and timeline centre
  dovera-lockup.png   logo lockup
```

## Editing content

- **Contact details** are in `lib/site.ts`: `CONTACT_EMAIL`, `CONTACT_PHONE` and `WHATSAPP_NUMBER`. The WhatsApp number is blank, so that link is hidden until it's filled in.
- **Page copy and sections** are in `app/page.tsx`. Process stages are the `orbitSteps` list.
- **Package descriptions** on the price book are in `app/page.tsx`. **Prices** for packages and add-ons are in `lib/payment-items.json`.
- **Colours and spacing** are CSS custom properties on `:root` in `app/globals.css`. Change them there rather than in individual components.

## Payments

Visitors choose a package and any add-ons, then pick one of two amount options:

- **Get an estimate** (default): the deposit is worked out from the package and add-ons. No prices are shown in the form.
- **Set a custom amount**: the visitor types an amount in Canadian dollars, at least $0.50.

The browser sends only ids and an optional custom amount. The server looks up prices in `lib/payment-items.json`, so a visitor can't choose a price except through the custom amount.

The default deposit is a share of the one-time total: 50% for Starter and Growth, 40% for Pro and Premium. Monthly plans, the rush fee and per-page extras aren't part of the online payment.

The price list is in `lib/payment-items.json`. Amounts are in cents, so `600000` is $6,000.00. The prices came from the team's launch plan and are marked as proposed, so check them before changing them.

### Environment variables

| Name | Where | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Build time | Publishable key (`pk_test_…` or `pk_live_…`). Built into the page, so it must be set before the build runs. |
| `STRIPE_SECRET_KEY` | Runtime | Secret key (`sk_test_…` or `sk_live_…`). Keep it encrypted in the host's settings. Never commit it or paste it into the code. |
| `NODE_VERSION` | Cloudflare build | Set to `22`. |

Test payments with card `4242 4242 4242 4242`, any future expiry, any CVC and any postal code.

## Assets in a subfolder

If the site is served from a subfolder (for example `https://example.com/doveratech/`), set `BASE_PATH` at build time. `next.config.mjs` uses it for routing, and `ASSET_BASE` in `lib/site.ts` prefixes files from `public/`:

```bash
BASE_PATH=/doveratech npm run build
```

Leave it unset when the site is served from the domain root.

## Design notes

- Palette: gold on espresso, with ivory text and Cormorant Garamond headings. Tokens are defined in `app/globals.css`.
- The price book, the process timeline and the payment step use motion. Check them with reduced motion turned on before changing them.

## Deployment

The site deploys from the `main` branch.

- **Cloudflare Pages (current host):** Build command `npm run build`, build output directory `out`, framework preset None, environment `NODE_VERSION=22`. The payment endpoint runs from `functions/`.
- **Vercel (legacy):** runs `npm run build` and serves `out/`. The payment endpoint runs from `api/`. This stays in place until the domain has moved to Cloudflare.

Once the custom domain points at Cloudflare, remove the `api/` folder and the Vercel project.
