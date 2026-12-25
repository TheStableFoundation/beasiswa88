import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell">
        <p className="footer__mission">Indonesia maju, mulai dari pendidikan.</p>
        <div className="footer__row">
          <p>
            Beasiswa88 adalah program dari{" "}
            <a
              href="https://thestablefoundation.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              The Stable Foundation
            </a>
            , asosiasi nirlaba di Swedia.
          </p>
          <nav aria-label="Lainnya">
            <Link href="/contact">Kontak</Link>
            <Link href="/privacy-policy">Privasi</Link>
            <Link href="/terms-of-user">Ketentuan</Link>
            <a
              href="https://www.facebook.com/beasiswa88"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
