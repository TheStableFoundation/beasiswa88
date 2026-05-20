import Link from "next/link";

const navItems = [
  { href: "/#jalur", label: "Jalur" },
  { href: "/#checklist", label: "Checklist" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link href="/" className="brand-mark" aria-label="Beasiswa88 home">
          <span className="brand-mark__symbol" aria-hidden="true">
            <span className="brand-mark__symbol-ring brand-mark__symbol-ring--orange" />
            <span className="brand-mark__symbol-ring brand-mark__symbol-ring--light" />
            <span className="brand-mark__symbol-spark" />
          </span>
          <span className="brand-mark__meta">
            <span className="brand-mark__text">Beasiswa88</span>
            <span className="brand-mark__subtext">Mulai di web</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </Link>
          ))}
          <Link href="/account" className="site-nav__link">
            Account
          </Link>
          <Link href="/privacy-policy" className="site-nav__link">
            Privacy policy
          </Link>
          <a
            href="https://www.facebook.com/beasiswa88"
            target="_blank"
            rel="noreferrer"
            className="site-nav__button"
          >
            Facebook
          </a>
        </nav>
      </div>
    </header>
  );
}
