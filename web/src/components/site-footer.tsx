import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div>
          <p className="site-footer__brand">Beasiswa88</p>
          <p className="site-footer__copy">
            Scholarship prep that feels calmer, clearer, and more human.
          </p>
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
