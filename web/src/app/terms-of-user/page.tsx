import { LegalPage } from "@/components/legal-page";

export const metadata = {
  title: "Ketentuan",
  description: "Syarat penggunaan website Beasiswa88.",
};

export default function TermsOfUserPage() {
  return (
    <LegalPage
      title="Ketentuan pemakaian"
      summary="Pakai web ini dengan wajar, cek sumber resmi, dan jangan anggap web ini sebagai keputusan akhir beasiswa."
      sections={[
        {
          heading: "Hanya informasi",
          body: "Website ini dibuat untuk panduan awal. Informasi final seperti deadline, syarat, dan nominal tetap harus kamu cek di sumber resmi tiap program.",
        },
        {
          heading: "Tanggung jawabmu",
          body: "Kamu tetap bertanggung jawab atas dokumen, pilihan program, dan keputusan untuk mendaftar. Beasiswa88 tidak mengirim aplikasi atas nama kamu.",
        },
        {
          heading: "Layanan luar",
          body: "Website ini bisa menaut ke Facebook atau layanan lain. Kalau kamu buka layanan itu, aturan mereka yang berlaku.",
        },
        {
          heading: "App native",
          body: "Beberapa fitur Beasiswa88, termasuk AI privat, ada di app native. Pengalaman di web dan app bisa berbeda.",
        },
        {
          heading: "Perubahan",
          body: "Kami bisa mengubah isi website atau halaman ini kapan saja kalau memang perlu.",
        },
      ]}
    />
  );
}
