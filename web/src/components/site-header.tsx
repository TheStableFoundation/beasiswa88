import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

const navItems = [
  { href: "/#rencana", label: "Rencana" },
  { href: "/#beasiswa", label: "Beasiswa" },
  { href: "/#faq", label: "Tanya jawab" },
  { href: "/account", label: "Masuk" },
];

export function SiteHeader() {
  return (
    <header className="header">
      <div className="shell header__inner">
        <Link href="/" className="brand">
          <BrandMark />
          <span>Beasiswa88</span>
        </Link>
        <nav aria-label="Utama">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
