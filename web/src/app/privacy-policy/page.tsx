export const metadata = {
  title: "Privacy policy",
  description: "Privacy policy untuk website Beasiswa88.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section-block privacy-page">
      <div className="shell privacy-shell">
        <div className="section-heading privacy-intro">
          <div className="eyebrow">Privacy policy</div>
          <h1>Privacy policy</h1>
          <p>
            Singkatnya: web ini dipakai buat baca panduan dan buka link
            Beasiswa88.
          </p>
        </div>

        <aside className="privacy-summary">
          <p className="content-card__eyebrow">Ringkasan</p>
          <p className="privacy-summary__copy">
            Kami tidak minta essay, CV, atau dokumen pribadimu di web.
          </p>
        </aside>

        <div className="content-card content-card--privacy">
          <article className="privacy-block">
            <span className="privacy-block__number">01</span>
            <div>
              <h2>1. Website usage</h2>
              <p>
                Website ini buat panduan dan link ke komunitas Beasiswa88.
                Server log standar bisa menyimpan IP, browser, dan waktu akses.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">02</span>
            <div>
              <h2>2. Personal information</h2>
              <p>
                Web ini tidak meminta essay, CV, atau dokumen beasiswa. Kalau
                kamu kirim email atau DM, kami hanya melihat info yang kamu
                kirim.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">03</span>
            <div>
              <h2>3. AI and private writing help</h2>
              <p>
                Fitur AI privat ada di app native Beasiswa88. Tujuannya supaya
                proses nulis tetap dekat dengan perangkatmu.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">04</span>
            <div>
              <h2>4. External links</h2>
              <p>
                Kalau kamu buka Facebook atau layanan lain, aturan privasi mereka
                yang berlaku.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">05</span>
            <div>
              <h2>5. Contact</h2>
              <p>
                Ada pertanyaan? Email ke {" "}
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
