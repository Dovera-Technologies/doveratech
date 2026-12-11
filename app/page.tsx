import { ASSET_BASE, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_DISPLAY, WHATSAPP_NUMBER, COMPANY_NAME } from "../lib/site";
import SiteHeader from "../components/SiteHeader";
import Reveal from "../components/Reveal";
import HeroShowcase from "../components/HeroShowcase";
import PricingFolder from "../components/PricingFolder";
import PromptBox from "../components/PromptBox";
import Flourish from "../components/Flourish";
import EnquiryTriage from "../components/EnquiryTriage";
import OrbitTimeline from "../components/OrbitTimeline";
import SiteFooter from "../components/SiteFooter";
import AiVisibility from "../components/AiVisibility";

const orbitSteps = [
  {
    title: "Brief",
    summary: "Tell us about your business. We look at what you have online now and list what is missing.",
    you: "Send your business name, your Google listing, and your logo and photos if you have them.",
    we: "Check your current online presence and write down what needs to change.",
  },
  {
    title: "Mockup",
    summary: "We build a sample site for your business before you commit to anything.",
    you: "Look over the sample and tell us what you would like changed.",
    we: "Build the free mockup, so you can see your business on a real page first.",
  },
  {
    title: "Agreement",
    summary: "We agree the scope in writing. Your written quote confirms the final price before you sign.",
    you: "Choose a package and sign the quote.",
    we: "Write up the scope, the pages and the price, and send them for your signature.",
  },
  {
    title: "Build",
    summary: "We design the pages, write the text if you need it, and set up the contact form.",
    you: "Answer our questions and send anything we are still missing.",
    we: "Design and build the site, set up Google Business Profile, and prepare it for review.",
  },
  {
    title: "Review",
    summary: "You see every page before anything goes live.",
    you: "Read through each page and send us your changes.",
    we: "Make the changes you ask for and check the site on phones and computers.",
  },
  {
    title: "Launch",
    summary: "We launch the site on your domain. You pay the rest at launch, and ongoing care is quoted separately.",
    you: "Pay the balance at launch.",
    we: "Put the site live on your domain.",
  },
];

const tiers = [
  {
    name: "Starter",
    price: "$6,000",
    text: "One to five pages, mobile design, a contact form, and Google Business Profile setup.",
    fit: "Trades and small shops getting online for the first time.",
    includes: ["One to five pages", "Mobile-friendly design", "Contact form", "Google Business Profile setup"],
  },
  {
    name: "Growth",
    price: "$9,000",
    text: "Starter plus online ordering or a quote or booking form, local search work, and three months of edits.",
    fit: "Single-location restaurants and cafes.",
    includes: ["Everything in Starter", "Online ordering, or a quote or booking form", "Local search work", "Three months of edits"],
  },
  {
    name: "Pro",
    price: "$12,500",
    text: "Growth plus AI phone answering setup, custom copy, and analytics.",
    fit: "Busy restaurants and multi-crew trades.",
    includes: ["Everything in Growth", "AI phone answering setup", "Custom copy", "Analytics setup"],
  },
  {
    name: "Premium",
    price: "$25,000",
    text: "Pro plus custom integrations and setup for more than one location.",
    fit: "Larger and multi-location businesses.",
    includes: ["Everything in Pro", "Custom integrations", "Setup for more than one location"],
  },
];

const addOns = [
  { name: "AI assistant visibility (ChatGPT and similar)", price: "Quoted", text: "Makes your business facts easy for AI assistants and search to read: structured data, clear service and hours pages, and matching listings. No placement in any AI answer is guaranteed." },
  { name: "Social media post templates", price: "$1,200", text: "12 branded post templates for two platforms, with a brand kit." },
  { name: "SEO optimization", price: "$3,000", text: "Page titles, descriptions, schema, mobile speed, and Search Console setup." },
  { name: "Online business setup", price: "$900", text: "Bing, Yelp, Apple Maps, Facebook and other directories, up to five listings." },
  { name: "AI phone receptionist setup", price: "$5,000", text: "Answers the calls you miss. Monthly service from $199." },
  { name: "Photography and video package", price: "$1,750", text: "Six social posts: four photo and two video." },
  { name: "UX and UI improvements", price: "$1,200", text: "An audit of your current site, plus up to three layout and navigation fixes." },
  { name: "Colour scheme", price: "$500", text: "A palette, accessibility contrast checks, and a one-page colour sheet." },
  { name: "New logo", price: "$1,500", text: "Concepts, two revision rounds, and final vector and PNG files." },
  { name: "Copywriting", price: "$400", text: "Up to five pages, then $100 per extra page. We often tidy your own text." },
  { name: "Online ordering setup", price: "$1,500", text: "A free or flat-fee ordering tool, your menu uploaded, payments connected, and test orders." },
  { name: "Digital or print-ready menu", price: "$600", text: "Web and print layout, a print-ready PDF, and a QR code." },
  { name: "Review requests", price: "$400", text: "Automated requests for Google reviews, with reply templates. Monthly from $99." },
  { name: "Owner training", price: "$350", text: "A one-hour session, a recording, and a one-page guide." },
  { name: "Extra pages", price: "$100", text: "Per page, beyond what your package includes." },
];

const reasons = [
  {
    title: "See it before you pay.",
    text: "We build a free mockup of your site first. You decide once you have seen it.",
  },
  {
    title: "Built for restaurants and trades.",
    text: "Menus, quote requests and calls come first, not a generic brochure.",
  },
  {
    title: "We handle the setup.",
    text: "Google Business Profile, directory listings, the domain and the launch are part of the job.",
  },
  {
    title: "Ordering and call answering when you need them.",
    text: "Add them to any package, so orders can come straight to you and fewer calls go unanswered.",
  },
];

const team = [
  {
    initials: "SA",
    name: "Sayeed A.",
    role: "Director and project manager",
    text: "Runs projects, pricing and contracts.",
  },
  {
    initials: "VL",
    name: "Vincent L.",
    role: "Director",
    text: "Leads the build and reviews every project.",
  },
  {
    initials: "AS",
    name: "Alan S.",
    role: "Sales and marketing",
    text: "Talks with local owners and keeps every project moving.",
  },
];

const steps = [
  {
    title: "Tell us about your business.",
    text: "Send your business name and your Google listing. We check what you have now and what is missing.",
  },
  {
    title: "See your free mockup.",
    text: "We build a sample site for your business before you commit to anything.",
  },
  {
    title: "Choose a package and launch.",
    text: "We agree the scope in writing, then build the site and launch it on your domain.",
  },
];

const faqs = [
  {
    q: "Do I need a website already?",
    a: "No. If you don't have one, we build a new one. If you do, we can improve it or rebuild it.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your business name, your logo if you have one, photos if you have them, and the services you want listed. We can write the text for you.",
  },
  {
    q: "Do I have to commit before I see anything?",
    a: "No. We build the mockup first, and you decide after you have seen it.",
  },
  {
    q: "How do I pay?",
    a: "By Interac e-Transfer, bank wire, card, certified cheque or bank draft. We don't accept personal cheques, so every payment is guaranteed funds.",
  },
  {
    q: "Who owns the domain?",
    a: "We register your domain in our account so renewals never lapse, then transfer it to you when your final payment clears.",
  },
  {
    q: "Where do you work?",
    a: "We build sites for businesses across Ontario. We visit local businesses in person in Halton, Hamilton and London.",
  },
];

const aiFeatures = [
  {
    title: "AI receptionist",
    tag: "Add-on: $5,000 setup",
    text: "Answers the calls you miss and sends the caller the information they asked for, such as hours, the menu or a booking link.",
  },
  {
    title: "Website assistant",
    tag: "Quoted per project",
    text: "A chat on your site that answers questions about hours, the menu, parking and bookings, using your own information.",
  },
  {
    title: "Booking requests",
    tag: "Quoted per project",
    text: "Requests for a table, a quote or an appointment go to your inbox and calendar, and the guest gets a confirmation.",
  },
  {
    title: "Review replies",
    tag: "Quoted per project",
    text: "Drafts a reply to each new review in your voice. You approve every reply before it is posted.",
  },
  {
    title: "Online ordering",
    tag: "Add-on: $1,500",
    text: "Orders from your menu with payments connected, sent to the kitchen or to your inbox.",
  },
  {
    title: "Menu and copy drafts",
    tag: "Add-on: copywriting, $400",
    text: "Drafts menu descriptions, service pages and quote-request wording for you to edit. You keep the final say.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-mark" src={`${ASSET_BASE}/brand/dovera-mark.png`} alt="" aria-hidden="true" />
          <div className="wrap">
            <div>
              <p className="eyebrow">Websites for restaurants and trades</p>
              <h1 id="hero-title">Your website, shown to you before you pay for it.</h1>
              <p className="lede">
                Tell us your business name and we&apos;ll make a free mockup of your site, so you can see it
                before you decide.
              </p>
              <div className="actions">
                <a className="button" href="#contact">
                  Get a free mockup
                </a>
                <a className="button ghost" href="#pricing">
                  See pricing
                </a>
              </div>
            </div>

            <figure className="assemble" style={{ margin: 0 }}>
              <HeroShowcase />
            </figure>
          </div>
        </section>

        <section id="how-it-works" className="section" aria-labelledby="how-title">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">How it works</p>
                <h2 id="how-title">From a name to a live site, in three steps.</h2>
              </div>
              <ol className="steps" data-stagger>
                {steps.map((s, i) => (
                  <li key={s.title}>
                    <span className="step-num" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section id="process" className="section orb-section" aria-labelledby="process-title">
          <div className="wrap">
            <Flourish />
            <Reveal>
              <div className="section-head">
                <h2 id="process-title">Six stages, one written plan.</h2>
                <p>Every site follows these stages. Nothing is built until the scope is agreed in writing.</p>
              </div>
              <OrbitTimeline steps={orbitSteps} />
            </Reveal>
          </div>
        </section>

        <section id="what-we-build" className="light section" aria-labelledby="what-title">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">What we build</p>
                <h2 id="what-title">Sites built around how your customers reach you.</h2>
                <p>
                  A restaurant needs a menu and a way to order or book. A trade needs a way to get a quote
                  request. Here is what goes into each.
                </p>
              </div>

              <div className="split">
                <div>
                  <h3>Restaurants and cafes</h3>
                  <p className="note">Single-location businesses, from a neighbourhood cafe to a busy kitchen.</p>
                </div>
                <ul>
                  <li>Mobile-first menu, hours and location</li>
                  <li>Contact or booking form</li>
                  <li>Google Business Profile set up and linked to the site</li>
                  <li>Online ordering or a quote form (Growth and up)</li>
                  <li>Local search work for your area (Growth and up)</li>
                </ul>
              </div>

              <div className="split">
                <div>
                  <h3>Plumbers, electricians and small crews</h3>
                  <p className="note">Trades that need calls and quote requests from the local area.</p>
                </div>
                <ul>
                  <li>A page for each service you offer</li>
                  <li>Quote request form that goes straight to your inbox</li>
                  <li>Google Business Profile set up and linked to the site</li>
                  <li>Local search work for your service area (Growth and up)</li>
                  <li>AI phone answering for missed calls (Pro and up)</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="ai" className="section" aria-labelledby="ai-title">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">AI features</p>
                <h2 id="ai-title">Things we can add so customers get answers, not voicemail.</h2>
                <p>
                  Each one can be added to your site. Some are priced as add-ons, others are quoted with your
                  package.
                </p>
              </div>
              <ul className="ai-grid" data-stagger>
                {aiFeatures.map((f) => (
                  <li key={f.title} data-tilt data-spot>
                    <span className="ai-tag">{f.tag}</span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </li>
                ))}
              </ul>
              <PromptBox />
              <div className="aiv-wrap">
                <AiVisibility />
              </div>
              <p className="ai-foot">
                AI features use third-party services that carry their own monthly costs. We confirm the exact costs
                in writing before any work starts.
              </p>
              <div className="actions" style={{ marginTop: 28 }}>
                <a className="button" href="#contact">
                  Get a free mockup
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="live" className="light section" aria-labelledby="live-title">
          <div className="wrap live-grid">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">AI in action</p>
                <h2 id="live-title">A new enquiry, read, sorted and answered in draft.</h2>
                <p>The assistant reads each message, tags what the guest wants and drafts a reply for you to approve.</p>
              </div>
            </Reveal>
            <Reveal>
              <EnquiryTriage />
            </Reveal>
          </div>
        </section>

        <section id="pricing" className="section" aria-labelledby="pricing-title">
          <div className="wrap">
            <Flourish />
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">Pricing</p>
                <h2 id="pricing-title">Four packages, one-time price.</h2>
                <p>Prices are in Canadian dollars, plus HST. Your quote confirms the final price before you sign.</p>
              </div>
              <div className="price-folder">
                <PricingFolder tiers={tiers} />
              </div>
              <ul className="sr-only">
                {tiers.map((t) => (
                  <li key={t.name}>
                    {t.name}: {t.price}. {t.text} Best for {t.fit}
                  </li>
                ))}
              </ul>
              <p className="fine">
                You pay a deposit to start and the rest at launch. Ongoing care and monthly services are quoted
                separately.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="add-ons" className="light section" aria-labelledby="addons-title">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">Add-ons</p>
                <h2 id="addons-title">More than the site, when you want it.</h2>
                <p>Add-ons are priced on their own and quoted with your package.</p>
              </div>
              <ul className="addon-grid" data-stagger>
                {addOns.map((a, i) => (
                  <li key={a.name} className={`addon-card${a.name.startsWith("AI assistant") ? " is-featured" : ""}`} data-tilt data-spot>
                    <div className="addon-top">
                      <span className="addon-num" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {a.name.startsWith("AI assistant") ? <span className="addon-badge">New</span> : null}
                    </div>
                    <h3>{a.name}</h3>
                    <p>{a.text}</p>
                    <p className="addon-cost">{a.price}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="why-us" className="section" aria-labelledby="why-title">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">Why us</p>
                <h2 id="why-title">Why choose Dôvera Technologies.</h2>
              </div>
              <ul className="reasons">
                {reasons.map((r, i) => (
                  <li key={r.title}>
                    <span className="step-num" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="team" className="light section" aria-labelledby="team-title">
          <div className="wrap">
            <Flourish tone="light" />
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">Who we are</p>
                <h2 id="team-title">The people behind your site.</h2>
              </div>
              <ul className="team">
                {team.map((m) => (
                  <li key={m.name}>
                    <span className="monogram" aria-hidden="true">
                      {m.initials}
                    </span>
                    <h3>{m.name}</h3>
                    <p className="team-role">{m.role}</p>
                    <p>{m.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="questions" className="section" aria-labelledby="faq-title">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">Questions</p>
                <h2 id="faq-title">Good questions, short answers.</h2>
              </div>
              <div className="faq" data-stagger>
                {faqs.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="cta" aria-labelledby="cta-title">
          <div className="wrap">
            <Flourish />
            <Reveal>
              <div className="contact-head">
                <p className="eyebrow">Contact us</p>
                <h2 id="cta-title">Talk to us about your site.</h2>
                <p>Email us or call the office.</p>
              </div>
            </Reveal>
            <Reveal>
              <div className="contact-cards" data-stagger>
                <article className="contact-card" data-tilt data-spot>
                  <p className="contact-kicker">Email</p>
                  <p className="contact-value">{CONTACT_EMAIL}</p>
                  <a className="button" href={`mailto:${CONTACT_EMAIL}`}>
                    Email us
                  </a>
                </article>
                <article className="contact-card" data-tilt data-spot>
                  <p className="contact-kicker">Office phone</p>
                  <p className="contact-value">{CONTACT_PHONE_DISPLAY}</p>
                  <a className="button ghost" href={`tel:${CONTACT_PHONE}`}>
                    Call us
                  </a>
                </article>
                {WHATSAPP_NUMBER ? (
                  <article className="contact-card" data-tilt data-spot>
                    <p className="contact-kicker">WhatsApp</p>
                    <p className="contact-value">Send us a message.</p>
                    <a className="button ghost" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  </article>
                ) : null}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
