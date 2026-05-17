import Image from "next/image";
import Link from "next/link";
import {
  checklist,
  faqs,
  features,
  quickStats,
  scholarshipTracks,
  weeklyPlan,
} from "@/data/content";

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="hero-preamble">
              <span className="hero-preamble__item">Web companion</span>
              <span className="hero-preamble__item">Native app untuk AI privat</span>
            </div>
            <div className="eyebrow">Beasiswa88 untuk Indonesia</div>
            <h1 className="hero-title">
              Cari jalur beasiswa yang masuk akal, lalu siapkan aplikasimu
              pelan-pelan.
            </h1>
            <p className="hero-description">
              Beasiswa88 bantu kamu pilih jalur, rapikan dokumen, lalu mulai
              tanpa panik.
            </p>

            <div className="hero-actions">
              <a href="#jalur" className="button button--primary">
                Lihat jalur beasiswa
              </a>
              <Link href="/account" className="button button--secondary">
                Masuk atau daftar
              </Link>
              <a
                href="https://www.facebook.com/beasiswa88"
                target="_blank"
                rel="noreferrer"
                className="button button--secondary"
              >
                Buka Facebook Beasiswa88
              </a>
            </div>

            <div className="stats-row">
              {quickStats.map((item) => (
                <div key={item.label} className="stat-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <p className="hero-caption">
              Mulai di web. Lanjut ke app kalau kamu butuh AI privat.
            </p>
          </div>

          <div className="hero-panel">
            <div className="hero-panel__card hero-panel__card--visual">
              <div className="hero-panel__visual" aria-hidden="true">
                <span className="hero-panel__orbit hero-panel__orbit--outer" />
                <span className="hero-panel__orbit hero-panel__orbit--inner" />
                <span className="hero-panel__ring hero-panel__ring--orange" />
                <span className="hero-panel__ring hero-panel__ring--light" />
                <span className="hero-panel__spark" />
                <div className="hero-panel__visual-badge">App icon system</div>
                <div className="hero-panel__icon-frame">
                  <Image
                    src="/app-icon.jpg"
                    alt=""
                    width={232}
                    height={232}
                    priority
                    className="hero-panel__icon"
                  />
                </div>
              </div>

              <div className="hero-panel__content">
                <p className="hero-panel__eyebrow">Cara pakai</p>
                <ol className="hero-panel__steps">
                  <li>Pilih target yang realistis.</li>
                  <li>Rapikan CV, essay, dan dokumen inti.</li>
                  <li>Buka app saat kamu butuh bantuan menulis.</li>
                </ol>
              </div>
            </div>

            <div className="hero-panel__note">
              <strong>Catatan kecil.</strong>
              <p>
                Web ini buat arah awal. Kalau kamu butuh AI privat, pakainya di
                app native Beasiswa88.
              </p>
              <Link href="/privacy-policy" className="inline-link">
                Lihat privacy policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" id="jalur">
        <div className="shell section-shell">
          <div className="section-heading">
            <div className="eyebrow">Peta awal</div>
            <h2>Mulai dari jalur yang masuk akal.</h2>
            <p>
              Jangan buka semua peluang sekaligus. Pilih dulu yang paling cocok.
            </p>
          </div>

          <div className="card-grid card-grid--two">
            {scholarshipTracks.map((track, index) => (
              <article key={track.title} className="content-card content-card--track">
                <span className="content-card__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{track.title}</h3>
                <p>{track.summary}</p>
                <p className="muted-copy">{track.whenToUse}</p>
                <div className="tag-row">
                  {track.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--muted" id="checklist">
        <div className="shell section-shell">
          <div className="section-heading">
            <div className="eyebrow">Checklist dokumen</div>
            <h2>Empat hal yang sering bikin mepet.</h2>
            <p>
              Biasanya bukan karena satu masalah besar. Biasanya karena hal kecil
              yang telat dirapikan.
            </p>
          </div>

          <div className="split-grid">
            <div className="content-card content-card--list">
              <p className="content-card__eyebrow">Checklist dokumen</p>
              <ul className="stack-list">
                {checklist.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="content-card content-card--list">
              <p className="content-card__eyebrow">Ritme mingguan</p>
              <ul className="stack-list">
                {weeklyPlan.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="shell section-shell">
          <div className="section-heading">
            <div className="eyebrow">Kenapa Beasiswa88</div>
            <h2>Karena persiapan beasiswa sudah cukup bikin capek.</h2>
            <p>
              Beasiswa88 bukan portal ramai. Ini lebih mirip meja kerja yang rapi.
            </p>
          </div>

          <div className="card-grid card-grid--four">
            {features.map((feature, index) => (
              <article key={feature.title} className="content-card content-card--feature">
                <span className="feature-pill">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--accent">
        <div className="shell callout-grid">
          <div className="callout-copy">
            <div className="eyebrow eyebrow--light">AI privat</div>
            <h2>Butuh bantuan essay atau interview? Buka app-nya.</h2>
            <p>
              Web ini buat struktur dan arah. Kalau kamu mau brainstorming atau
              latihan jawaban, lanjut ke app native.
            </p>
          </div>
          <div className="callout-card">
            <p className="callout-card__label">Biasanya dipakai buat ini</p>
            <ul className="stack-list stack-list--compact">
              <li>
                <strong>Outline essay</strong>
                <span>Biar kamu tidak lama menatap halaman kosong.</span>
              </li>
              <li>
                <strong>Latihan interview</strong>
                <span>Biar jawabanmu lebih jujur dan rapi.</span>
              </li>
              <li>
                <strong>Rapikan CV</strong>
                <span>Biar isi CV terasa jelas, bukan sekadar ramai.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-block" id="faq">
        <div className="shell section-shell">
          <div className="section-heading">
            <div className="eyebrow">FAQ</div>
            <h2>Pertanyaan yang biasanya muncul duluan.</h2>
            <p>Jawaban singkat, biar kamu cepat jalan.</p>
          </div>

          <div className="faq-grid">
            {faqs.map((item, index) => (
              <article
                key={item.question}
                className="content-card content-card--faq"
              >
                <span className="faq-card__marker">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--closing">
        <div className="shell">
          <div className="closing-card">
            <div>
              <div className="eyebrow">Langkah berikutnya</div>
              <h2>Mulai dari target yang paling mungkin.</h2>
              <p>
                Tidak harus selesai hari ini. Satu target, satu checklist, satu
                draft yang lebih baik sudah bagus.
              </p>
            </div>
            <div className="closing-actions">
              <a
                href="https://www.facebook.com/beasiswa88"
                target="_blank"
                rel="noreferrer"
                className="button button--primary"
              >
                Ikuti update komunitas
              </a>
              <Link href="/privacy-policy" className="button button--secondary">
                Privacy policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
