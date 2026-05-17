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
      "Cocok untuk kamu yang ingin fokus pada universitas dan program di Indonesia dengan proses dokumen yang lebih familiar.",
    whenToUse:
      "Mulai dari riset kampus, syarat administrasi, lalu susun timeline pendaftaran.",
    tags: ["S1", "S2", "Indonesia"],
  },
  {
    title: "Beasiswa luar negeri",
    summary:
      "Bagus buat yang sedang menyiapkan kemampuan bahasa, essay personal, dan strategi memilih negara tujuan.",
    whenToUse:
      "Mulai lebih awal supaya ada waktu untuk tes bahasa dan surat rekomendasi.",
    tags: ["Global", "Essay", "Timeline panjang"],
  },
  {
    title: "Exchange dan short course",
    summary:
      "Pilihan ringan kalau kamu ingin pengalaman internasional tanpa komitmen studi penuh beberapa tahun.",
    whenToUse:
      "Pas untuk mahasiswa aktif yang butuh program singkat dan target yang lebih fleksibel.",
    tags: ["Exchange", "Short course", "Mahasiswa aktif"],
  },
  {
    title: "Pendanaan parsial",
    summary:
      "Sering jadi opsi realistis saat beasiswa penuh belum cocok, tapi kamu tetap ingin bergerak maju.",
    whenToUse:
      "Gabungkan dengan tabungan, kerja sampingan, atau bantuan kampus supaya rencana tetap jalan.",
    tags: ["Parsial", "Fleksibel", "Strategi biaya"],
  },
];

export const documentChecklist: DocumentChecklistItem[] = [
  {
    title: "CV yang rapi",
    detail:
      "Tulis pengalaman yang relevan, kegiatan organisasi, pencapaian, dan dampaknya. Jangan cuma daftar jabatan.",
  },
  {
    title: "Essay yang jujur",
    detail:
      "Fokus pada alasan kamu memilih program, perubahan yang ingin kamu buat, dan bukti bahwa kamu serius.",
  },
  {
    title: "Surat rekomendasi",
    detail:
      "Hubungi pemberi rekomendasi lebih awal. Kirim CV dan ringkasan tujuanmu supaya mereka bisa menulis lebih kuat.",
  },
  {
    title: "Dokumen pendukung",
    detail:
      "Cek transkrip, sertifikat bahasa, paspor, portofolio, dan format file sebelum hari terakhir.",
  },
];

export const resourceCards: ResourceCard[] = [
  {
    title: "Latihan essay dengan AI lokal",
    detail:
      "Gunakan chat di aplikasi ini untuk brainstorming, merapikan struktur, dan latihan menjawab pertanyaan umum.",
  },
  {
    title: "Update komunitas",
    detail:
      "Untuk posting terbaru dan pengumuman komunitas, cek halaman Facebook Beasiswa88 secara berkala.",
  },
  {
    title: "Checklist sebelum submit",
    detail:
      "Luangkan 15 menit terakhir untuk baca ulang nama file, tanggal, syarat wajib, dan kontak yang dipakai.",
  },
];
