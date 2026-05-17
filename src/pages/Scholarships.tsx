import { Link } from "react-router-dom";
import { openUrl } from "@tauri-apps/plugin-opener";
import {
  documentChecklist,
  resourceCards,
  scholarshipTracks,
} from "../data/scholarships";

export default function ScholarshipsPage() {
  return (
    <section className="page">
      <div className="card section section--intro">
        <div className="section__eyebrow">Peta awal</div>
        <h1 className="section__title">Mulai dari jalur, bukan dari panik.</h1>
        <p className="section__copy">
          Banyak mahasiswa capek duluan karena semuanya terasa mendesak.
          Halaman ini sengaja simpel: pilih arah, cek dokumen, lalu jalan
          sedikit demi sedikit.
        </p>
      </div>

      <div className="grid grid--2">
        {scholarshipTracks.map((track, index) => (
          <article key={track.title} className="card section card--track">
            <div className="card__number">{String(index + 1).padStart(2, "0")}</div>
            <h2 className="card__title">{track.title}</h2>
            <p className="card__copy">{track.summary}</p>
            <p className="muted">{track.whenToUse}</p>
            <div className="chip-row">
              {track.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <section className="card section section--framed">
        <div className="section__eyebrow">Checklist dokumen</div>
        <h2 className="section__title">Empat hal yang sering bikin submit mepet</h2>
        <ul className="list">
          {documentChecklist.map((item) => (
            <li key={item.title} className="list-item">
              <span className="list-item__bullet" />
              <div>
                <strong>{item.title}</strong>
                <span className="muted">{item.detail}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid grid--3">
        {resourceCards.map((item, index) => (
          <article key={item.title} className="card card--feature">
            <div className="card__number">{String(index + 1).padStart(2, "0")}</div>
            <h2 className="card__title">{item.title}</h2>
            <p className="card__copy">{item.detail}</p>
          </article>
        ))}
      </section>

      <section className="card section card--accent">
        <div className="section__eyebrow">Langkah berikutnya</div>
        <h2 className="section__title">
          Kalau kamu butuh dorongan kecil, lanjut dari sini.
        </h2>
        <div className="row-actions">
          <Link to="/chat" className="button">
            Tanya AI soal essay
          </Link>
          <button
            type="button"
            className="button-secondary"
            onClick={() => void openUrl("https://www.facebook.com/beasiswa88")}
          >
            Buka update Facebook
          </button>
        </div>
      </section>
    </section>
  );
}
