import { ASSET_BASE, COMPANY_NAME } from "../lib/site";

// Footer links use the site root so they work from any page, not only the home page.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span className="footer-brand">
          <img src={`${ASSET_BASE}/brand/dovera-mark.png`} alt="" width={32} height={32} />
          <span>{COMPANY_NAME}</span>
        </span>
        <nav aria-label="Footer">
          <ul className="footer-links">
            <li>
              <a href={`${ASSET_BASE}/#packages`}>Packages</a>
            </li>
            <li>
              <a href={`${ASSET_BASE}/#add-ons`}>Add-ons</a>
            </li>
            <li>
              <a href={`${ASSET_BASE}/#questions`}>Questions</a>
            </li>
            <li>
              <a href={`${ASSET_BASE}/#contact`}>Contact</a>
            </li>
            <li>
              <a href={`${ASSET_BASE}/terms`}>Terms and conditions</a>
            </li>
          </ul>
        </nav>
        <span>© 2026 {COMPANY_NAME}. Ontario, Canada.</span>
      </div>
    </footer>
  );
}
