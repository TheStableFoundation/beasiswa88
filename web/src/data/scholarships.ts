export type Scholarship = {
  id: string;
  name: string;
  forWhom: string;
  /** ISO 8601 with offset. Null when each campus sets its own date. */
  deadline: string | null;
  deadlineNote: string;
  /** Something to do before the deadline, or a condition that rules people out. */
  warning?: string;
  url: string;
  /** The day we last read the official page. */
  checked: string;
};

export const scholarships: Scholarship[] = [
  {
    id: "si",
    name: "Swedish Institute (Swedia)",
    forWhom: "Global Professionals, S2 di Swedia. Butuh minimal 3.000 jam pengalaman kerja.",
    deadline: "2027-02-24T14:59:00+01:00",
    deadlineNote: "Portal beasiswa buka 8 sampai 24 Februari 2027.",
    warning:
      "Daftar dulu program master di universityadmissions.se paling lambat 15 Januari 2027.",
    url: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/",
    checked: "2026-12-25",
  },
  {
    id: "fulbright-s2",
    name: "Fulbright Master's Degree",
    forWhom:
      "S2 di Amerika Serikat. IPK minimal 3.0 dan TOEFL ITP 550 atau setara.",
    deadline: "2027-02-15T23:59:00+07:00",
    deadlineNote:
      "AMINEF menulis 15 Februari tanpa jam. Kirim sehari lebih awal.",
    url: "https://www.aminef.or.id/grants-for-indonesians/fulbright-programs/scholarship/fulbright-masters-degree-scholarship/",
    checked: "2026-12-25",
  },
  {
    id: "nl",
    name: "NL Scholarship",
    forWhom: "S1 atau S2 di Belanda. €5.000 di tahun pertama, bukan biaya penuh.",
    deadline: null,
    deadlineNote: "Tahun ajaran 2027/2028 sudah dibuka. Tiap kampus beda tanggal.",
    url: "https://www.studyinnl.org/finances/nl-scholarship",
    checked: "2026-12-25",
  },
];
