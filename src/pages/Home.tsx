import { Link } from "react-router-dom";
import { openUrl } from "@tauri-apps/plugin-opener";
import { useAccount } from "../context/AccountContext";

export default function HomePage() {
  const { user, loggedIn } = useAccount();

  return (
    <section className="page">
      <div className="hero hero--home">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__preamble">
              <span className="hero__preamble-item">App native</span>
              <span className="hero__preamble-item">AI privat</span>
              <span className="hero__preamble-item">Indonesia</span>
            </div>
            <div className="hero__eyebrow">Beasiswa88 untuk Indonesia</div>
            <h1 className="hero__title">
              Cari jalur beasiswa yang masuk akal, lalu siapkan aplikasimu
              pelan-pelan.
            </h1>
            <p className="hero__copy">
              {loggedIn && user
                ? `Halo ${user.email}. Pilih jalur dulu, rapikan dokumen, lalu pakai chat AI buat essay dan interview.`
                : "Buat cari jalur, rapikan dokumen, dan latihan dengan chat AI yang jalan di perangkatmu."}
            </p>

            <div className="badge-row">
              <span className="badge">Chat lokal</span>
              <span className="badge">Auth simpel</span>
              <span className="badge">Tidak ribet</span>
            </div>

            <div className="hero__actions">
              <Link to="/scholarships" className="button">
                Lihat jalur beasiswa
              </Link>
              <Link to="/chat" className="button-secondary">
                Buka chat AI
              </Link>
              <button
                type="button"
                className="button-quiet"
                onClick={() => void openUrl("https://www.facebook.com/beasiswa88")}
              >
                Buka Facebook Beasiswa88
              </button>
            </div>

            <p className="hero__caption">
              Mulai dari yang paling mungkin. Itu sudah cukup.
            </p>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <span className="hero__visual-orbit hero__visual-orbit--outer" />
            <span className="hero__visual-orbit hero__visual-orbit--inner" />
            <div className="hero__symbol">
              <span className="hero__symbol-ring hero__symbol-ring--orange" />
              <span className="hero__symbol-ring hero__symbol-ring--light" />
              <span className="hero__symbol-bridge" />
              <span className="hero__symbol-spark" />
            </div>

            <div className="hero__visual-badge">Terinspirasi ikon app</div>

            <div className="hero__metrics">
              <div className="hero__metric">
                <strong>Privat</strong>
                <span>Chat jalan di perangkatmu.</span>
              </div>
              <div className="hero__metric">
                <strong>Jelas</strong>
                <span>Langkahnya dibuat sesingkat mungkin.</span>
              </div>
              <div className="hero__metric">
                <strong>Tenang</strong>
                <span>Bukan portal ramai.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid--3">
        <article className="card card--feature">
          <div className="card__number">01</div>
          <h2 className="card__title">Mulai dari yang paling mungkin</h2>
          <p className="card__copy">
            Tidak perlu daftar ke semua program. Pilih yang paling cocok dulu.
          </p>
        </article>

        <article className="card card--feature">
          <div className="card__number">02</div>
          <h2 className="card__title">Rapikan dokumen dulu</h2>
          <p className="card__copy">
            CV, essay, dan surat rekomendasi lebih enak dibereskan dari awal.
          </p>
        </article>

        <article className="card card--feature">
          <div className="card__number">03</div>
          <h2 className="card__title">Pakai AI saat mentok</h2>
          <p className="card__copy">
            Buka chat buat brainstorming, rapikan jawaban, atau latihan interview.
          </p>
        </article>
      </div>

      <section className="card section section--framed">
        <div className="section__eyebrow">Cara pakai</div>
        <h2 className="section__title">Tiga langkah biar tidak panik</h2>
        <p className="section__copy">Pakai ritme sederhana ini.</p>

        <ul className="list">
          <li className="list-item">
            <span className="list-item__bullet" />
            <div>
              <strong>Pilih kategori dulu.</strong>
              Jangan buka semua peluang sekaligus.
            </div>
          </li>
          <li className="list-item">
            <span className="list-item__bullet" />
            <div>
              <strong>Kerjain sedikit, tapi rutin.</strong>
              Sisihkan waktu buat dokumen dan revisi.
            </div>
          </li>
          <li className="list-item">
            <span className="list-item__bullet" />
            <div>
              <strong>Pakai chat saat mentok.</strong>
              Minta bantuan buat outline, interview, atau cek akhir.
            </div>
          </li>
        </ul>
      </section>
    </section>
  );
}
