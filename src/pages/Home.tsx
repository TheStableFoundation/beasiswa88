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
              <span className="hero__preamble-item">Native app</span>
              <span className="hero__preamble-item">AI privat di perangkat</span>
              <span className="hero__preamble-item">Untuk Indonesia</span>
            </div>
            <div className="hero__eyebrow">Beasiswa88 untuk Indonesia</div>
            <h1 className="hero__title">
              Cari jalur beasiswa yang masuk akal, lalu siapkan aplikasi kamu
              pelan-pelan.
            </h1>
            <p className="hero__copy">
              {loggedIn && user
                ? `Halo ${user.email}. Mulai dari jalur beasiswa, rapikan dokumen, lalu pakai chat AI lokal untuk latihan essay dan interview.`
                : "Aplikasi ini dibuat untuk bantu kamu memetakan peluang, menata dokumen, dan latihan dengan chat AI yang berjalan langsung di perangkat."}
            </p>

            <div className="badge-row">
              <span className="badge">On-device chat</span>
              <span className="badge">Auth bawaan</span>
              <span className="badge">Rapi, simpel, tidak ribet</span>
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
              Mulai dari arah yang paling realistis. Sisanya dirapikan sedikit
              demi sedikit.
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
                <span>Percakapan AI berjalan di perangkat kamu sendiri.</span>
              </div>
              <div className="hero__metric">
                <strong>Jernih</strong>
                <span>Langkah persiapan dibuat sesederhana mungkin.</span>
              </div>
              <div className="hero__metric">
                <strong>Fokus</strong>
                <span>Ruang kerja tenang, tidak seperti portal yang berisik.</span>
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
            Kamu tidak perlu daftar ke semua program. Pilih jalur yang paling
            cocok dengan profil, waktu, dan dokumen yang kamu punya sekarang.
          </p>
        </article>

        <article className="card card--feature">
          <div className="card__number">02</div>
          <h2 className="card__title">Rapikan dokumen lebih dulu</h2>
          <p className="card__copy">
            CV, essay, surat rekomendasi, dan bukti pendukung biasanya bikin
            stres justru di akhir. Lebih enak dirapikan dari awal.
          </p>
        </article>

        <article className="card card--feature">
          <div className="card__number">03</div>
          <h2 className="card__title">Latihan dengan AI lokal</h2>
          <p className="card__copy">
            Chat Beasiswa88 bisa bantu brainstorming, merapikan jawaban, dan
            latihan interview tanpa mengirim percakapan kamu ke server.
          </p>
        </article>
      </div>

      <section className="card section section--framed">
        <div className="section__eyebrow">Cara pakai</div>
        <h2 className="section__title">Tiga langkah yang terasa ringan</h2>
        <p className="section__copy">
          Ikuti ritme sederhana ini supaya proses aplikasi tetap tenang dan
          terasa manusiawi.
        </p>

        <ul className="list">
          <li className="list-item">
            <span className="list-item__bullet" />
            <div>
              <strong>Pilih kategori dulu.</strong>
              Jangan langsung loncat ke semua peluang sekaligus. Tentukan target
              yang realistis.
            </div>
          </li>
          <li className="list-item">
            <span className="list-item__bullet" />
            <div>
              <strong>Simpan ritme kerja.</strong>
              Bikin satu slot mingguan khusus untuk dokumen dan revisi. Sedikit,
              tapi konsisten.
            </div>
          </li>
          <li className="list-item">
            <span className="list-item__bullet" />
            <div>
              <strong>Gunakan chat saat mentok.</strong>
              Minta bantuan untuk outline essay, simulasi interview, atau
              checklist akhir sebelum submit.
            </div>
          </li>
        </ul>
      </section>
    </section>
  );
}
