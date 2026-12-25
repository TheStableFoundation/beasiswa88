export const metadata = {
  title: "Terms of user",
  description: "Syarat penggunaan website Beasiswa88.",
};

export default function TermsOfUserPage() {
  return (
    <section className="section-block privacy-page">
      <div className="shell privacy-shell">
        <div className="section-heading privacy-intro">
          <div className="eyebrow">Terms of user</div>
          <h1>Terms of user</h1>
          <p>
            Halaman ini menjelaskan aturan dasar saat kamu memakai website
            Beasiswa88.
          </p>
        </div>

        <aside className="privacy-summary">
          <p className="content-card__eyebrow">Ringkasan</p>
          <p className="privacy-summary__copy">
            Pakai web ini dengan wajar, cek sumber resmi, dan jangan anggap web
            ini sebagai keputusan akhir beasiswa.
          </p>
        </aside>

        <div className="content-card content-card--privacy">
          <article className="privacy-block">
            <span className="privacy-block__number">01</span>
            <div>
              <h2>1. Informational use</h2>
              <p>
                Website ini dibuat untuk panduan awal. Informasi final seperti
                deadline, syarat, dan nominal tetap harus kamu cek di sumber
                resmi tiap program.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">02</span>
            <div>
              <h2>2. Your responsibility</h2>
              <p>
                Kamu tetap bertanggung jawab atas dokumen, pilihan program, dan
                keputusan untuk mendaftar. Beasiswa88 tidak mengirim aplikasi
                atas nama kamu.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">03</span>
            <div>
              <h2>3. External services</h2>
              <p>
                Website ini bisa menaut ke Facebook atau layanan lain. Kalau
                kamu buka layanan itu, aturan mereka yang berlaku.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">04</span>
            <div>
              <h2>4. Native app</h2>
              <p>
                Beberapa fitur Beasiswa88, termasuk AI privat, ada di app native.
                Pengalaman di web dan app bisa berbeda.
              </p>
            </div>
          </article>

          <article className="privacy-block">
            <span className="privacy-block__number">05</span>
            <div>
              <h2>5. Changes</h2>
              <p>
                Kami bisa mengubah isi website atau halaman ini kapan saja kalau
                memang perlu.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
