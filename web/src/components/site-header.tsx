import Link from "next/link";

const navItems = [
  { href: "#jalur", label: "Jalur" },
  { href: "#checklist", label: "Checklist" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link href="/" className="brand-mark" aria-label="Beasiswa88 home">
          <span className="brand-mark__badge">88</span>
          <span className="brand-mark__text">Beasiswa88</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </a>
          ))}
          <Link href="/privacy" className="site-nav__link">
            Privacy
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
