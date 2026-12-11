import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { ASSET_BASE, COMPANY_NAME, CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from "../../lib/site";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "Privacy, data and accessibility terms for the Dôvera Technologies website and client sites.",
  robots: { index: true, follow: true },
};

const sections = [
  {
    id: "privacy",
    title: "Privacy and personal information",
    body: [
      "If the site collects personal information (for example through contact forms, bookings, accounts or payments), Client is responsible for its own privacy policy, for obtaining any required consents, and for complying with Canadian privacy laws. Provider will handle Client's data and any personal information only as needed to perform the services and will keep it secure using reasonable measures.",
    ],
  },
  {
    id: "client-data",
    title: "Client data and backend access",
    body: [
      "Client authorizes Provider to access the site's backend, databases, servers and accounts, including data about Client's customers and users (\"Client Data\"), as far as needed to build, test, host, support and maintain the site. Client Data belongs to Client. Provider will use it only to provide the services, and will not sell it, share it or use it for its own purposes, other than anonymous technical information about how the site performs.",
    ],
  },
  {
    id: "safeguards",
    title: "Data safeguards",
    body: [
      "Provider will limit access to Client Data to people who need it and will protect it with reasonable safeguards, such as unique logins, two-factor authentication, encrypted connections and secure password storage. Where practical, Provider will use test or sample data instead of real customer data. Provider may use reputable third-party hosting and software providers to deliver the services.",
    ],
  },
  {
    id: "incidents",
    title: "Security incidents",
    body: [
      "If Provider confirms a security incident affecting Client Data in Provider's control, Provider will tell Client without undue delay, aiming for within 72 hours, and will help Client investigate and respond. Client decides whether and how to notify its customers and any regulator.",
    ],
  },
  {
    id: "client-responsibilities",
    title: "Client's data responsibilities",
    body: [
      "Client confirms it has the right and any needed consents to collect and use Client Data and to let Provider access it, and will keep its privacy policy accurate. Client will not send Provider more sensitive data than needed, such as payment card numbers, government ID numbers or health information, unless the parties first agree in writing how it will be handled. Card payments on the site go through a payment processor, and Provider does not store card numbers. Unless a monthly care plan includes backups, Client is responsible for keeping its own backups of its data.",
    ],
  },
  {
    id: "return-deletion",
    title: "Return or deletion of data",
    body: [
      "Within 30 days after the client services agreement ends, and on Client's written request, Provider will return or delete the Client Data it holds. Provider may keep copies that the law requires it to keep, and copies in routine backups until they expire.",
    ],
  },
  {
    id: "data-loss",
    title: "Data loss and liability",
    body: [
      "Provider is not responsible for the loss, corruption or exposure of Client Data caused by Client's instructions, by access given to Client's staff or other contractors, by weak or shared passwords, or by outages or breaches at third-party providers, unless Provider failed to use reasonable care. Claims about Client Data are subject to the limits of liability in the client services agreement.",
    ],
  },
  {
    id: "email-marketing",
    title: "Email and marketing",
    body: [
      "If the services include email marketing or similar messages, Client is responsible for having the required consent from recipients and for following Canada's anti-spam law (CASL). Provider may set up the tools but is not responsible for Client's lists or message content.",
    ],
  },
  {
    id: "accessibility",
    title: "Accessibility",
    body: [
      "Provider builds sites using reasonable accessibility practices. Unless the client services agreement says otherwise, Provider does not promise compliance with any particular accessibility standard, including the Accessibility for Ontarians with Disabilities Act, and Client is responsible for determining whether any such requirement applies to its business.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <a className="skip-link" href="#terms-main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="terms-main" className="legal">
        <div className="wrap legal-wrap">
          <p className="eyebrow">Legal</p>
          <h1>Terms and conditions</h1>
          <p className="legal-lede">
            These terms cover privacy, data and accessibility for the {COMPANY_NAME} website and for client sites we build.
          </p>

          <section className="legal-defs" aria-labelledby="defs-title">
            <h2 id="defs-title">Definitions</h2>
            <p>
              In these terms, &ldquo;Provider&rdquo; means {COMPANY_NAME}. &ldquo;Client&rdquo; means a business that has
              engaged {COMPANY_NAME} to build a website. &ldquo;Client Data&rdquo; has the meaning given below. The
              &ldquo;client services agreement&rdquo; is the written agreement between Provider and a Client.
            </p>
          </section>

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="legal-section" aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`}>{s.title}</h2>
              {s.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          ))}

          <p className="legal-foot">
            Questions about these terms? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or call
            {CONTACT_PHONE_DISPLAY}.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
