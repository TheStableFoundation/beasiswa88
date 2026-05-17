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
              Scholarship prep that feels calmer, clearer, and more human.
            </p>
          </div>
        </div>

        <div className="site-footer__links">
          <Link href="/privacy">Privacy</Link>
          <a
            href="https://www.facebook.com/beasiswa88"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
          <a href="mailto:hello@beasiswa88.5mb.app">hello@beasiswa88.5mb.app</a>
        </div>
      </div>
    </footer>
  );
}
