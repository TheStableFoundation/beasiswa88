import type { Phase } from "@/lib/plan";

export const phases: Phase[] = [
  {
    id: "target",
    title: "Pilih target",
    from: 1,
    to: 14,
    tasks: [
      { id: "syarat", label: "Baca syarat di halaman resmi sampai selesai" },
      { id: "cocok", label: "Pastikan kamu memenuhi syarat wajib" },
      { id: "program", label: "Catat kampus dan program yang kamu tuju" },
    ],
  },
  {
    id: "dokumen",
    title: "Dokumen dan rekomendasi",
    from: 15,
    to: 40,
    tasks: [
      { id: "rekomendasi", label: "Minta surat rekomendasi" },
      { id: "bahasa", label: "Daftar atau kirim skor tes bahasa" },
      { id: "berkas", label: "Kumpulkan ijazah, transkrip, dan paspor" },
      { id: "cv", label: "Rapikan CV: pengalaman, hasil, dan dampaknya" },
    ],
  },
  {
    id: "essay",
    title: "Essay",
    from: 41,
    to: 70,
    tasks: [
      { id: "draf", label: "Tulis draf pertama sampai selesai" },
      { id: "cerita", label: "Jelaskan kenapa program itu dan apa rencanamu" },
      { id: "masukan", label: "Minta satu orang membaca dan memberi masukan" },
    ],
  },
  {
    id: "cek",
    title: "Cek ulang",
    from: 71,
    to: 81,
    tasks: [
      { id: "nama", label: "Cek nama file, ukuran, dan format" },
      { id: "form", label: "Isi semua kolom formulir" },
      { id: "resmi", label: "Cocokkan lagi dengan syarat resmi" },
    ],
  },
  {
    id: "kirim",
    title: "Kirim",
    from: 82,
    to: 88,
    tasks: [
      { id: "kirim", label: "Kirim sebelum hari terakhir" },
      { id: "bukti", label: "Simpan bukti pengiriman" },
    ],
  },
];

export const faqs = [
  {
    question: "Apakah Beasiswa88 menggantikan sumber resmi beasiswa?",
    answer:
      "Tidak. Deadline, syarat, dan nominal tetap harus kamu cek di sumber resmi.",
  },
  {
    question: "Apakah harus punya akun?",
    answer:
      "Tidak. Rencana dan centangmu disimpan di browser ini. Kalau ganti perangkat, centangnya tidak ikut pindah.",
  },
  {
    question: "Apakah AI ada di web ini?",
    answer: "Belum. AI privat ada di app native Beasiswa88.",
  },
  {
    question: "Siapa di balik Beasiswa88?",
    answer:
      "Beasiswa88 adalah program dari The Stable Foundation, asosiasi nirlaba di Swedia.",
  },
  {
    question: "Kalau saya bingung mulai dari mana?",
    answer:
      "Pilih satu beasiswa di atas, lalu kerjakan tugas pertama di rencanamu.",
  },
];
