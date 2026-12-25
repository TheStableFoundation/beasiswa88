import { LegalPage } from "@/components/legal-page";

export const metadata = {
  title: "Kontak",
  description: "Kontak Beasiswa88.",
};

export default function ContactPage() {
  return (
    <LegalPage
      title="Kontak"
      summary="Untuk pertanyaan umum, paling cepat lewat email. Untuk update, buka Facebook Beasiswa88."
      sections={[
        {
          heading: "Email",
          body: (
            <a href="mailto:hello@beasiswa88.5mb.app">
              hello@beasiswa88.5mb.app
            </a>
          ),
        },
        {
          heading: "Facebook",
          body: (
            <a
              href="https://www.facebook.com/beasiswa88"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook Beasiswa88
            </a>
          ),
        },
        {
          heading: "Yang perlu ditulis",
          body: "Biar lebih cepat dibaca, tulis pertanyaanmu dengan singkat dan jelas.",
        },
      ]}
    />
  );
}
