import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div className="site-footer__brand-block">
          <div className="brand-mark__symbol site-footer__symbol" aria-hidden="true">
            <span className="brand-mark__symbol-ring brand-mark__symbol-ring--orange" />
            <span className="brand-mark__symbol-ring brand-mark__symbol-ring--light" />
            <span className="brand-mark__symbol-spark" />
          </div>

          <div>
            <p className="site-footer__brand">Beasiswa88</p>
            <p className="site-footer__copy">
              Biar persiapan beasiswa terasa lebih tenang.
            </p>
            <p className="site-footer__copy">
              Program dari{" "}
              <a
                className="inline-link"
                href="https://thestablefoundation.org/"
                target="_blank"
                rel="noreferrer"
              >
                The Stable Foundation
              </a>
            </p>
          </div>
        </div>

        <div className="site-footer__links">
          <Link href="/account">Account</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-of-user">Terms of user</Link>
          <Link href="/contact">Contact</Link>
          <a
            href="https://www.facebook.com/beasiswa88"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
