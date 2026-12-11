# Dôvera Technologies website

Marketing site for Dôvera Technologies. It is a static Next.js site: a single home page with the services, process, packages and contact sections.

## Stack

- Next.js 15 (App Router) with `output: "export"`, so the build produces plain static files in `out/`
- React 19 and TypeScript
- framer-motion for the interactive pricing book and the process timeline
- Self-hosted fonts in `app/fonts/` (Cormorant Garamond and Bricolage Grotesque)

## Getting started

```bash
npm install
npm run dev      # local development server at http://localhost:3000
npm run build    # static export written to out/
```

To preview the exported site (`next start` does not apply to a static export):

```bash
npm run build
python3 -m http.server 3300 --directory out
```

## Project layout

```
app/
  layout.tsx        root layout, fonts and metadata
  page.tsx          home page and all section content
  globals.css       design tokens (on :root) and all styles
  icon.png          favicon
  fonts/            self-hosted font files
components/
  SiteHeader.tsx    top navigation
  PricingFolder.tsx leather price book (client component)
  OrbitTimeline.tsx six-stage process timeline (client component)
  EnquiryTriage.tsx enquiry triage demo
  HeroShowcase.tsx  hero visual
  PromptBox.tsx     prompt input demo
  Reveal.tsx        scroll reveal wrapper
  Flourish.tsx      decorative section divider
lib/
  site.ts           contact details, company name and asset path helper
public/brand/
  dovera-mark.png   logo mark used in the site header and timeline centre
  dovera-lockup.png logo lockup
```

## Editing content

- **Contact details** live in `lib/site.ts`: `CONTACT_EMAIL`, `CONTACT_PHONE` and `WHATSAPP_NUMBER`. They are placeholders until the business details are confirmed, so replace them before launch.
- **Page copy and sections** are in `app/page.tsx`. Package tiers are passed into `PricingFolder`, and the process stages are the `orbitSteps` list.
- **Colours and spacing** are CSS custom properties on `:root` in `app/globals.css`. Change them there rather than in individual components.

## Assets in a subfolder

If the site is served from a subfolder (for example `https://example.com/doveratech/`), set `BASE_PATH` at build time. `next.config.mjs` uses it for routing, and `ASSET_BASE` in `lib/site.ts` prefixes files from `public/`:

```bash
BASE_PATH=/doveratech npm run build
```

Leave it unset for a site served from the domain root.

## Design notes

- Palette: gold on espresso, with ivory text and Cormorant Garamond headings. Tokens are defined in `app/globals.css`.
- The pricing book and process timeline use motion. Check them with reduced motion enabled before changing them.

## Deployment

The site deploys from the `main` branch. Vercel runs `npm run build` and serves the static output in `out/`.
