export type ScholarshipTrack = {
  title: string;
  summary: string;
  whenToUse: string;
  tags: string[];
};

export type ChecklistItem = {
  title: string;
  detail: string;
};

export type FeatureItem = {
  title: string;
  detail: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const quickStats = [
  { value: "4", label: "jalur beasiswa utama" },
  { value: "100%", label: "fokus pada persiapan nyata" },
  { value: "1", label: "ruang kerja yang lebih tenang" },
];

export const scholarshipTracks: ScholarshipTrack[] = [
  {
    title: "Beasiswa dalam negeri",
    summary:
      "Cocok kalau kamu ingin fokus pada kampus dan program di Indonesia dengan proses dokumen yang lebih familiar.",
    whenToUse:
      "Mulai dari daftar kampus, syarat utama, lalu susun timeline pendaftaran yang realistis.",
    tags: ["S1", "S2", "Indonesia"],
  },
  {
    title: "Beasiswa luar negeri",
    summary:
      "Pas untuk kamu yang sedang menyiapkan tes bahasa, essay personal, dan strategi memilih negara tujuan.",
    whenToUse:
      "Mulai lebih awal supaya ada waktu untuk skor bahasa, surat rekomendasi, dan revisi essay.",
    tags: ["Global", "Essay", "Timeline panjang"],
  },
  {
    title: "Exchange dan short course",
    summary:
      "Pilihan ringan kalau kamu ingin pengalaman internasional tanpa komitmen studi penuh beberapa tahun.",
    whenToUse:
      "Bagus untuk mahasiswa aktif yang butuh target lebih pendek dan lebih fleksibel.",
    tags: ["Exchange", "Short course", "Mahasiswa aktif"],
  },
  {
    title: "Pendanaan parsial",
    summary:
      "Sering jadi opsi paling realistis saat beasiswa penuh belum cocok, tapi kamu tetap ingin jalan maju.",
    whenToUse:
      "Gabungkan dengan tabungan, kerja sampingan, atau dukungan kampus supaya rencana tetap bergerak.",
    tags: ["Parsial", "Fleksibel", "Strategi biaya"],
  },
];

export const checklist: ChecklistItem[] = [
  {
    title: "CV yang rapi",
    detail:
      "Tulis pengalaman yang relevan, hasilnya, dan dampaknya. Jangan berhenti di daftar jabatan saja.",
  },
  {
    title: "Essay yang jujur",
    detail:
      "Fokus pada alasan kamu memilih program, perubahan yang ingin kamu buat, dan bukti bahwa kamu serius menjalaninya.",
  },
  {
    title: "Surat rekomendasi",
    detail:
      "Hubungi pemberi rekomendasi lebih awal. Kirim ringkasan tujuanmu supaya mereka bisa menulis dengan lebih kuat.",
  },
  {
    title: "Dokumen pendukung",
    detail:
      "Cek transkrip, sertifikat bahasa, paspor, portofolio, format file, dan nama file sebelum hari terakhir.",
  },
];

export const features: FeatureItem[] = [
  {
    title: "Peta awal yang ringkas",
    detail:
      "Mulai dari kategori beasiswa yang paling mungkin dulu. Rasanya jauh lebih ringan daripada mengejar semuanya sekaligus.",
  },
  {
    title: "Checklist yang benar-benar kepakai",
    detail:
      "Dokumen penting ditata dalam bahasa yang sederhana supaya kamu tahu apa yang harus dirapikan lebih dulu.",
  },
  {
    title: "AI privat di aplikasi native",
    detail:
      "Versi app membantu brainstorming essay, CV, dan latihan interview dengan model yang berjalan langsung di perangkat.",
  },
  {
    title: "Komunitas yang hidup",
    detail:
      "Ikuti update dan posting terbaru melalui Facebook Beasiswa88 untuk info, dorongan, dan pengingat kecil yang berguna.",
  },
];

export const weeklyPlan: ChecklistItem[] = [
  {
    title: "Hari 1 — pilih target",
    detail:
      "Putuskan satu atau dua jalur beasiswa yang masuk akal, lalu tulis apa yang membuatnya cocok untuk profilmu.",
  },
  {
    title: "Hari 2 — kumpulkan bahan",
    detail:
      "Siapkan CV lama, transkrip, sertifikat, catatan prestasi, dan draft essay yang pernah kamu tulis.",
  },
  {
    title: "Hari 3 — rapikan cerita utama",
    detail:
      "Tentukan tiga hal yang ingin kamu tonjolkan: motivasi, pengalaman, dan arah setelah menerima beasiswa.",
  },
  {
    title: "Hari 4 — cek ulang dengan kepala dingin",
    detail:
      "Baca lagi semua dokumen. Hapus bagian yang terlalu umum, rapikan detail, lalu cek syarat resmi sekali lagi.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Apakah Beasiswa88 menggantikan sumber resmi beasiswa?",
    answer:
      "Tidak. Beasiswa88 dibuat untuk membantu kamu menyiapkan aplikasi dengan lebih matang. Informasi final seperti deadline, syarat, dan nominal tetap perlu dicek di sumber resmi masing-masing program.",
  },
  {
    question: "Apakah AI tersedia di web ini?",
    answer:
      "Versi web ini fokus pada panduan, struktur, dan arahan. Asisten AI privat ada di aplikasi native Beasiswa88 agar proses menulis dan latihan terasa lebih personal dan tetap aman di perangkat.",
  },
  {
    question: "Siapa yang paling cocok memakai Beasiswa88?",
    answer:
      "Siswa SMA, mahasiswa, fresh graduate, atau siapa pun yang sedang menata essay, CV, dan strategi pendaftaran beasiswa dengan lebih serius.",
  },
  {
    question: "Apa langkah paling bagus kalau saya bingung mulai dari mana?",
    answer:
      "Mulai dari satu target beasiswa yang realistis. Setelah itu rapikan CV, kumpulkan dokumen, lalu kerjakan satu draft essay. Jangan mulai dari semua hal sekaligus.",
  },
];
