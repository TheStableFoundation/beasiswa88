export const metadata = {
  title: "Contact",
  description: "Kontak Beasiswa88.",
};

export default function ContactPage() {
  return (
    <section className="section-block privacy-page">
      <div className="shell privacy-shell">
        <div className="section-heading privacy-intro">
          <div className="eyebrow">Contact</div>
          <h1>Contact</h1>
          <p>
            Kalau kamu mau tanya sesuatu, hubungi Beasiswa88 lewat email atau
            Facebook.
          </p>
        </div>

        <aside className="privacy-summary">
          <p className="content-card__eyebrow">Ringkasan</p>
          <p className="privacy-summary__copy">
            Untuk pertanyaan umum, paling cepat lewat email. Untuk update, buka
            Facebook Beasiswa88.
          </p>
        </aside>

        <div className="content-card content-card--privacy">
          <article className="privacy-block">
            <span className="privacy-block__number">01</span>
            <div>
              <h2>1. Email</h2>
              <p>
                Kirim email ke {" "}
                <a className="inline-link" href="mailto:hello@beasiswa88.5mb.app">
                  hello@beasiswa88.5mb.app
                </a>
                .
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">02</span>
            <div>
              <h2>2. Facebook</h2>
              <p>
                Untuk update dan posting terbaru, buka {" "}
                <a
                  className="inline-link"
                  href="https://www.facebook.com/beasiswa88"
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook Beasiswa88
                </a>
                .
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">03</span>
            <div>
              <h2>3. What to include</h2>
              <p>
                Biar lebih cepat dibaca, tulis pertanyaanmu dengan singkat dan
                jelas.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
