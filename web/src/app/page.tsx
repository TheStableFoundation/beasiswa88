import { Planner } from "@/components/planner";
import { ScholarshipList } from "@/components/scholarship-list";
import { faqs } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <Planner />

      <section className="section section--kabut" id="beasiswa">
        <div className="shell">
          <h2>Beasiswa yang sudah kami cek</h2>
          <p className="section__lead">
            Sedikit, tapi setiap baris punya sumber resmi dan tanggal
            pengecekan.
          </p>
          <ScholarshipList />
          <p className="section__note">
            LPDP belum ada di daftar karena jadwal 2027 belum bisa kami
            konfirmasi dari sumber resminya. Cek langsung di{" "}
            <a
              href="https://beasiswalpdp.kemenkeu.go.id/"
              target="_blank"
              rel="noopener noreferrer"
            >
              beasiswalpdp.kemenkeu.go.id
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section" id="app">
        <div className="shell split">
          <h2>Latihan menulis dengan AI privat</h2>
          <div>
            <p>
              App native Beasiswa88 membantu menyusun outline essay, merapikan
              CV, dan berlatih wawancara. AI-nya berjalan di perangkatmu, jadi
              tulisanmu tetap di sana.
            </p>
            <p>
              Tautan unduhan belum tersedia. Kabarnya kami umumkan di{" "}
              <a
                href="https://www.facebook.com/beasiswa88"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook Beasiswa88
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="shell split">
          <h2>Pertanyaan</h2>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
