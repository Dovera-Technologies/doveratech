import { CONTACT_EMAIL, COMPANY_NAME } from "../lib/site";

const restaurantItems = [
  "Mobile-first menu, hours and location",
  "Contact or booking form",
  "Google Business Profile set up and linked to the site",
  "Online ordering or a quote form (Growth and up)",
  "Local search work for your area (Growth and up)",
];

const tradeItems = [
  "A page for each service you offer",
  "Quote request form that goes straight to your inbox",
  "Google Business Profile set up and linked to the site",
  "Local search work for your service area (Growth and up)",
  "AI phone answering for missed calls (Pro and up)",
];

const packages = [
  { name: "Starter", text: "One to five pages, mobile design, contact form, Google Business Profile setup." },
  { name: "Growth", text: "Starter plus online ordering or a quote or booking form, local search work, and three months of edits." },
  { name: "Pro", text: "Growth plus AI phone answering setup, custom copy and analytics." },
  { name: "Premium", text: "Pro plus custom integrations and setup for more than one location." },
];

const addOns = [
  "Social media post templates",
  "Photography and video for social posts",
  "Logo design",
  "Colour scheme",
  "Layout and navigation fixes for an existing site",
  "Copywriting, when you need new text",
  "Listings on Bing, Yelp, Apple Maps and other directories",
  "Print-ready menu and a QR code",
  "AI phone answering and text follow-up",
  "Owner training, so you can update your own site",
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
    q: "How do I pay?",
    a: "By Interac e-Transfer, bank wire, card, certified cheque or bank draft. We don't accept personal cheques.",
  },
  {
    q: "Do I have to commit before I see anything?",
    a: "No. We build the mockup first, and you decide after you have seen it.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <a className="wordmark" href="#top">
            {COMPANY_NAME}
          </a>
          <nav aria-label="Main">
            <ul className="nav-links">
              <li>
                <a href="#what-we-build">What we build</a>
              </li>
              <li>
                <a href="#how-it-works">How it works</a>
              </li>
              <li>
                <a href="#add-ons">Add-ons</a>
              </li>
              <li>
                <a href="#questions">Questions</a>
              </li>
              <li>
                <a className="button small" href="#contact">
                  Get a free mockup
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <div>
              <h1 id="hero-title">Your website, shown to you before you pay for it.</h1>
              <p className="lede">
                We build websites for restaurants and trades. Tell us your business name and we&apos;ll
                make a free mockup of your site, so you can see it before you decide.
              </p>
              <div className="actions">
                <a className="button" href="#contact">
                  Get a free mockup
                </a>
                <a className="button ghost" href="#what-we-build">
                  See what&apos;s included
                </a>
              </div>
            </div>

            <figure className="assemble" style={{ margin: 0 }}>
              <div className="mock-frame">
                <div className="mock-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>sample-restaurant.example</span>
                </div>
                <div className="mock-site">
                  <header>
                    <span>Harbour Kitchen</span>
                    <span style={{ fontWeight: 400, fontSize: "0.9rem" }}>Book a table</span>
                  </header>
                  <div className="hero-block">
                    <strong>Lunch and dinner, six days a week.</strong>
                    <span style={{ fontSize: "0.95rem" }}>Order online or call to book.</span>
                  </div>
                  <div className="menu">
                    <div>
                      <span>
                        Grilled trout
                        <small>Lemon, herbs, seasonal greens</small>
                      </span>
                      <span>$24</span>
                    </div>
                    <div>
                      <span>
                        Lentil soup
                        <small>House bread</small>
                      </span>
                      <span>$11</span>
                    </div>
                    <div>
                      <span>
                        Seasonal pie
                        <small>Ask about today&apos;s flavour</small>
                      </span>
                      <span>$9</span>
                    </div>
                  </div>
                </div>
              </div>
              <figcaption className="mock-caption">
                Sample mockup for a restaurant. It is not a real business.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="what-we-build" className="light section" aria-labelledby="what-title">
          <div className="wrap">
            <div className="section-head">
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
                {restaurantItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="split">
              <div>
                <h3>Plumbers, electricians and small crews</h3>
                <p className="note">Trades that need calls and quote requests from the local area.</p>
              </div>
              <ul>
                {tradeItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: "clamp(48px, 7vw, 88px)" }}>
              <h3 style={{ marginBottom: 24 }}>Packages</h3>
              <ul className="packages">
                {packages.map((p) => (
                  <li key={p.name}>
                    <strong>{p.name}</strong>
                    <p>{p.text}</p>
                  </li>
                ))}
              </ul>
              <p className="muted" style={{ marginTop: 20, fontSize: "0.95rem" }}>
                Prices are quoted once we know which package fits your business.
              </p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section" aria-labelledby="how-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="how-title">From a name to a live site, in three steps.</h2>
            </div>
            <ol className="steps">
              <li>
                <h3>We look at your business.</h3>
                <p>We check your Google listing and any current site, and note what&apos;s missing.</p>
              </li>
              <li>
                <h3>You see a free mockup.</h3>
                <p>We build a sample site for your business before you commit to anything.</p>
              </li>
              <li>
                <h3>You choose a package.</h3>
                <p>We agree the scope in writing, then build and launch the site on your domain.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="add-ons" className="light section" aria-labelledby="addons-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="addons-title">Add-ons, when you want more than the site.</h2>
              <p>Add-ons are quoted separately, once your package is chosen.</p>
            </div>
            <ul className="addons">
              {addOns.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="questions" className="section" aria-labelledby="faq-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="faq-title">Questions</h2>
            </div>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="cta" aria-labelledby="cta-title">
          <div className="wrap">
            <h2 id="cta-title">Get a free mockup of your site.</h2>
            <p>Send us your business name and your Google listing link. We&apos;ll reply with a mockup.</p>
            <a className="button on-signal" href={`mailto:${CONTACT_EMAIL}?subject=Free%20mockup%20request`}>
              Email us for a free mockup
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <span>{COMPANY_NAME}. Websites for restaurants and trades.</span>
          <span>© 2026 {COMPANY_NAME}</span>
        </div>
      </footer>
    </>
  );
}
