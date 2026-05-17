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
              Beasiswa88 membantu pelajar dan mahasiswa Indonesia menyusun
              langkah, merapikan dokumen, dan bekerja dengan ritme yang lebih
              tenang. Tidak penuh distraksi. Tidak terasa seperti dikejar-kejar.
            </p>

            <div className="hero-actions">
              <a href="#jalur" className="button button--primary">
                Lihat jalur beasiswa
              </a>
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
              Mulai di web untuk struktur dan arah. Lanjut ke app native saat
              kamu butuh writing help yang lebih privat.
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
                <p className="hero-panel__eyebrow">Cara kerja</p>
                <ol className="hero-panel__steps">
                  <li>Pilih satu target beasiswa yang realistis.</li>
                  <li>Rapikan CV, essay, dan dokumen utama.</li>
                  <li>Pakai AI privat di aplikasi native saat mentok.</li>
                </ol>
              </div>
            </div>

            <div className="hero-panel__note">
              <strong>Catatan kecil.</strong>
              <p>
                Web ini dibuat sebagai companion yang ringan. Untuk pengalaman
                AI privat, arahnya memang ke aplikasi native Beasiswa88.
              </p>
              <Link href="/privacy" className="inline-link">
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
            <h2>Mulai dari jalur, bukan dari panik.</h2>
            <p>
              Banyak pendaftar lelah duluan karena semuanya terasa mendesak.
              Mulai dari kategori yang paling cocok, lalu kerjakan yang paling
              dekat ke tangan.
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
            <h2>Empat hal yang paling sering bikin submit mepet.</h2>
            <p>
              Beasiswa jarang gagal karena satu hal besar saja. Biasanya karena
              detail-detail kecil yang baru dibereskan di akhir.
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
            <h2>Karena persiapan yang baik seharusnya terasa lebih manusiawi.</h2>
            <p>
              Beasiswa88 bukan portal yang berisik. Ia lebih dekat ke meja kerja
              yang rapi: cukup jelas untuk dipakai, cukup tenang untuk membantu
              kamu berpikir.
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
            <h2>
              Butuh bantuan essay atau interview? Di situlah aplikasi native
              masuk.
            </h2>
            <p>
              Web companion ini fokus pada struktur dan arahan. Untuk percakapan
              yang lebih personal, brainstorming, dan latihan jawaban,
              Beasiswa88 juga punya arah ke AI privat yang berjalan langsung di
              perangkat.
            </p>
          </div>
          <div className="callout-card">
            <p className="callout-card__label">
              Contoh bantuan yang biasanya dicari
            </p>
            <ul className="stack-list stack-list--compact">
              <li>
                <strong>Outline essay</strong>
                <span>Biar tidak menatap halaman kosong terlalu lama.</span>
              </li>
              <li>
                <strong>Latihan interview</strong>
                <span>
                  Supaya jawabanmu terdengar lebih jujur dan terstruktur.
                </span>
              </li>
              <li>
                <strong>Rapikan CV</strong>
                <span>
                  Fokus pada hasil dan dampak, bukan sekadar daftar aktivitas.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-block" id="faq">
        <div className="shell section-shell">
          <div className="section-heading">
            <div className="eyebrow">FAQ</div>
            <h2>Pertanyaan yang biasanya muncul di awal.</h2>
            <p>
              Beberapa hal memang lebih enak dijelaskan dengan jujur dari awal.
            </p>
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
              <h2>Mulai dari target yang paling mungkin. Itu sudah cukup bagus.</h2>
              <p>
                Tidak perlu menyelesaikan semua hal hari ini. Cukup satu target,
                satu checklist, satu draft yang lebih baik daripada kemarin.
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
              <Link href="/privacy" className="button button--secondary">
                Privacy policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
