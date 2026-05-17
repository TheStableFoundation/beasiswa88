export const metadata = {
  title: "Privacy",
  description: "Privacy policy for Beasiswa88 web companion.",
};

export default function PrivacyPage() {
  return (
    <section className="section-block privacy-page">
      <div className="shell privacy-shell">
        <div className="section-heading privacy-intro">
          <div className="eyebrow">Privacy</div>
          <h1>Privacy policy</h1>
          <p>
            Beasiswa88 web companion is designed to stay simple. This page
            explains what is collected on the website and what stays outside it.
          </p>
        </div>

        <aside className="privacy-summary">
          <p className="content-card__eyebrow">Ringkasan</p>
          <p className="privacy-summary__copy">
            Halaman ini mencakup website usage, personal information, AI and
            private writing help, external links, dan contact.
          </p>
        </aside>

        <div className="content-card content-card--privacy">
          <article className="privacy-block">
            <span className="privacy-block__number">01</span>
            <div>
              <h2>1. Website usage</h2>
              <p>
                The public website is mainly informational. It shows scholarship
                guidance, feature explanations, and links to the Beasiswa88
                community. If standard server logs exist, they may include basic
                technical data such as IP address, browser type, and request
                time.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">02</span>
            <div>
              <h2>2. Personal information</h2>
              <p>
                This web companion does not ask you to upload essays, CVs, or
                private scholarship documents. If you contact Beasiswa88
                directly by email or social media, the information you choose to
                send is the information that may be seen by the team handling
                the message.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">03</span>
            <div>
              <h2>3. AI and private writing help</h2>
              <p>
                The private AI experience described in Beasiswa88 belongs to the
                native app direction, where the model is intended to run
                on-device. That means your scholarship drafting workflow can
                stay closer to your own device instead of being sent to a remote
                server.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">04</span>
            <div>
              <h2>4. External links</h2>
              <p>
                This website links to external services such as Facebook. Once
                you open those services, their own privacy terms and data
                practices apply.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">05</span>
            <div>
              <h2>5. Contact</h2>
              <p>
                For questions about privacy, reach out at{" "}
                <a className="inline-link" href="mailto:hello@beasiswa88.5mb.app">
                  hello@beasiswa88.5mb.app
                </a>
                .
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
