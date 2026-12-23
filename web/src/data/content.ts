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
  { value: "4", label: "jalur utama" },
  { value: "1", label: "tempat buat mulai" },
  { value: "100%", label: "fokus ke persiapan nyata" },
];

export const scholarshipTracks: ScholarshipTrack[] = [
  {
    title: "Beasiswa dalam negeri",
    summary:
      "Cocok kalau kamu mau fokus ke kampus dan program di Indonesia.",
    whenToUse:
      "Mulai dari kampus target, syarat inti, lalu deadline.",
    tags: ["S1", "S2", "Indonesia"],
  },
  {
    title: "Beasiswa luar negeri",
    summary:
      "Cocok kalau kamu lagi siapin tes bahasa, essay, dan negara tujuan.",
    whenToUse:
      "Mulai lebih awal. Skor bahasa dan surat rekomendasi butuh waktu.",
    tags: ["Global", "Essay", "Timeline panjang"],
  },
  {
    title: "Exchange dan short course",
    summary:
      "Pilihan bagus kalau kamu mau pengalaman luar tanpa komitmen panjang.",
    whenToUse:
      "Pas buat mahasiswa aktif yang butuh target lebih pendek.",
    tags: ["Exchange", "Short course", "Mahasiswa aktif"],
  },
  {
    title: "Pendanaan parsial",
    summary:
      "Masuk akal kalau beasiswa penuh belum ketemu, tapi kamu tetap mau jalan.",
    whenToUse:
      "Bisa digabung dengan tabungan, kerja sampingan, atau bantuan kampus.",
    tags: ["Parsial", "Fleksibel", "Strategi biaya"],
  },
];

export const checklist: ChecklistItem[] = [
  {
    title: "CV yang rapi",
    detail:
      "Tulis pengalaman yang relevan, hasilnya, dan dampaknya. Jangan cuma daftar jabatan.",
  },
  {
    title: "Essay yang jujur",
    detail:
      "Jelaskan kenapa kamu pilih program itu dan apa yang memang ingin kamu kerjakan.",
  },
  {
    title: "Surat rekomendasi",
    detail:
      "Hubungi pemberi rekomendasi lebih awal. Biar mereka punya waktu nulis yang bagus.",
  },
  {
    title: "Dokumen pendukung",
    detail:
      "Cek transkrip, sertifikat bahasa, paspor, portofolio, dan nama file sebelum mepet.",
  },
];

export const features: FeatureItem[] = [
  {
    title: "Peta awal yang ringkas",
    detail:
      "Biar kamu tidak mulai dari semuanya sekaligus.",
  },
  {
    title: "Checklist yang kepakai",
    detail:
      "Bukan teori panjang. Langsung tahu apa yang perlu dirapikan dulu.",
  },
  {
    title: "AI privat di app",
    detail:
      "Pakai app native saat kamu butuh brainstorming essay, CV, atau latihan interview.",
  },
  {
    title: "Komunitas Beasiswa88",
    detail:
      "Buka Facebook Beasiswa88 kalau kamu butuh update dan dorongan kecil.",
  },
];

export const weeklyPlan: ChecklistItem[] = [
  {
    title: "Hari 1: pilih target",
    detail:
      "Pilih satu atau dua jalur yang paling masuk akal buat profilmu.",
  },
  {
    title: "Hari 2: kumpulkan bahan",
    detail:
      "Siapkan CV lama, transkrip, sertifikat, dan draft essay yang sudah ada.",
  },
  {
    title: "Hari 3: rapikan cerita utama",
    detail:
      "Tentukan apa yang mau kamu tonjolkan: motivasi, pengalaman, dan arahmu.",
  },
  {
    title: "Hari 4: cek lagi",
    detail:
      "Baca ulang. Hapus bagian yang terlalu umum. Lalu cek syarat resmi sekali lagi.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Apakah Beasiswa88 menggantikan sumber resmi beasiswa?",
    answer:
      "Tidak. Deadline, syarat, dan nominal tetap harus kamu cek di sumber resmi.",
  },
  {
    question: "Apakah AI ada di web ini?",
    answer:
      "Belum. Web ini buat arah awal. AI privat ada di app native Beasiswa88.",
  },
  {
    question: "Siapa yang cocok pakai Beasiswa88?",
    answer:
      "Siswa, mahasiswa, fresh graduate, atau siapa pun yang lagi rapikan persiapan beasiswa.",
  },
  {
    question: "Siapa di balik Beasiswa88?",
    answer:
      "Beasiswa88 adalah program dari The Stable Foundation, asosiasi nirlaba di Swedia.",
  },
  {
    question: "Kalau saya bingung mulai dari mana?",
    answer:
      "Mulai dari satu target yang paling mungkin. Lalu rapikan CV, dokumen, dan satu draft essay.",
  },
];
