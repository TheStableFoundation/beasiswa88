import { LegalPage } from "@/components/legal-page";

export const metadata = {
  title: "Privasi",
  description: "Kebijakan privasi website Beasiswa88.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Kebijakan privasi"
      summary="Kami tidak minta essay, CV, atau dokumen pribadimu di web."
      sections={[
        {
          heading: "Pemakaian website",
          body: "Website ini buat panduan dan link ke komunitas Beasiswa88. Server log standar bisa menyimpan IP, browser, dan waktu akses.",
        },
        {
          heading: "Rencana dan centangmu",
          body: "Target, tanggal yang kamu isi, dan centang rencana disimpan di browser perangkatmu. Data itu tidak dikirim ke server kami. Hapus data situs di browser untuk menghapusnya.",
        },
        {
          heading: "Informasi pribadi",
          body: "Web ini tidak meminta essay, CV, atau dokumen beasiswa. Kalau kamu buat akun, kami menerima email dan password untuk proses masuk. Kalau kamu kirim email atau DM, kami hanya melihat info yang kamu kirim.",
        },
        {
          heading: "AI dan bantuan menulis",
          body: "Fitur AI privat ada di app native Beasiswa88. Tujuannya supaya proses nulis tetap dekat dengan perangkatmu.",
        },
        {
          heading: "Tautan luar",
          body: "Kalau kamu buka Facebook atau layanan lain, aturan privasi mereka yang berlaku.",
        },
        {
          heading: "Kontak",
          body: (
            <>
              Ada pertanyaan? Email ke{" "}
              <a href="mailto:beasiswa88@smbcloud.email">
                beasiswa88@smbcloud.email
              </a>
              .
            </>
          ),
        },
      ]}
    />
  );
}
