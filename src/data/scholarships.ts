export interface ScholarshipTrack {
  title: string;
  summary: string;
  whenToUse: string;
  tags: string[];
}

export interface DocumentChecklistItem {
  title: string;
  detail: string;
}

export interface ResourceCard {
  title: string;
  detail: string;
}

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
      "Mulai lebih awal. Tes bahasa dan surat rekomendasi butuh waktu.",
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

export const documentChecklist: DocumentChecklistItem[] = [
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

export const resourceCards: ResourceCard[] = [
  {
    title: "Latihan essay dengan AI lokal",
    detail:
      "Buka chat buat brainstorming, rapikan struktur, atau latihan jawaban.",
  },
  {
    title: "Update komunitas",
    detail:
      "Buka Facebook Beasiswa88 kalau kamu butuh update terbaru.",
  },
  {
    title: "Checklist sebelum submit",
    detail:
      "Luangkan 15 menit buat cek nama file, tanggal, dan syarat wajib.",
  },
];
