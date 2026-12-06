import tk from "@/assets/images/education/TK.webp";
import sd from "@/assets/images/education/min.png";
import smp from "@/assets/images/education/smp.png";
import sma from "@/assets/images/education/logo-smada.webp";
import unisba from "@/assets/images/education/unisba.png";
import tkPortrait from "@/assets/images/education/Hanik_TK.png";
import sdPortrait from "@/assets/images/education/Hanik_MI.png";
import smpPortrait from "@/assets/images/education/Hanik_SMP.png";
import smaPortrait from "@/assets/images/education/Hanik_SMA.png";
import s1Portrait from "@/assets/images/education/Hanik_S1.png";
import figmaLogo from "@/assets/images/skills/figma.svg";
import odooLogo from "@/assets/images/skills/odoo.svg";
import drawioLogo from "@/assets/images/skills/draw-io.svg";
import wordLogo from "@/assets/images/skills/microsoft-word.svg";
import pptLogo from "@/assets/images/skills/microsoft-powerpoint.svg";
import excelLogo from "@/assets/images/skills/microsoft-excel.svg";
import canvaLogo from "@/assets/images/skills/canva.png";
import mysqlLogo from "@/assets/images/skills/mysql.svg";
import knimeLogo from "@/assets/images/skills/knime.svg";
import batikImg from "@/assets/images/batik_ecommerce_mockup_1796360084693.jpg";
import erpImg from "@/assets/images/erp_odoo_mockup_1796360085344.jpg";
import gogoalsImg from "@/assets/images/gogoals_mobile_mockup_1796360085629.jpg";
import konveksiImg from "@/assets/images/konveksi_web_mockup_1796360084777.jpg";
import sapasehatImg from "@/assets/images/sapasehat_mobile_mockup_1796360084692.jpg";
import { execFile } from "child_process";

export interface PdfDocumentItem {
  id: string;
  title: string;
  shortLabel: string;
  issuer: string;
  date: string;
  credentialCode?: string;
  durationOrScore?: string;
  category: "Dicoding" | "MSIB & ERP" | "Akademik & Seminar" | "Data & Bahasa" | "Dokumen Utama";
  coreSkills: string[];
  summary: string;
  url: string;
  previewImages?: string[];
  usePdfEmbedPreview?: boolean;
  totalPages?: number;
}

export interface CareerExploration {
  key: string;
  label: string;
  tag: string;
  headline: string;
  summary: string;
  readinessNote: string;
  activities: string[];
  accent: string;
}

export interface ToolShowcaseItem {
  id: "odoo" | "figma" | "drawio" | "word" | "ppt" | "excel" | "canva" | "mysql" | "knime";
  name: string;
  level: string;
  proof: string;
  highlight?: string;
  /** Isi dengan URL/import gambar (mis. "/assets/tools/figma.png") untuk mengganti ikon bawaan */
  iconImage?: string;
}

export interface SkillButtonItem {
  id: string;
  label: string;
  group: "hard" | "soft";
  level: string;
  proof: string;
  sourceDocId?: string;
}

export interface GalleryImageEntry {
  src: string;
  caption: string;
  isPlaceholder?: boolean;
}

export interface ExperiencePerMateriSlot {
  id: string;
  slotLabel: string;
  title: string;
  previewImage?: string;
  pdfUrl?: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  badge: string;
  title: string;
  programName: string;
  period: string;
  manualReplaceHint: string;
  galleryImages: GalleryImageEntry[];
  problem: string;
  solution: string;
  result: string;
  kemendikbudDocId?: string;
  mitraDocId?: string;
  perMateriSlots: ExperiencePerMateriSlot[];
  competencyScores?: { code: string; name: string; score: number }[];
}

export interface EducationItem {
  id: string;
  index: string;
  level: string;
  institution: string;
  programOrMajor: string;
  period: string;
  location: string;
  highlight?: string;
  notes?: string;
  photo?: string;
  portraitPhoto: string;
  docId?: string;
  isPlaceholder?: boolean;
  logoUrl?: string;
}

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  contextLabel: string;
  kind: "figma" | "konveksi" | "batik";
  externalUrl?: { label: string; href: string };
  manualReplaceHint: string;
  galleryImages: GalleryImageEntry[];
  resultGallery: GalleryImageEntry[];
  honestNote?: string;
  slide1: {
    problem: string;
    solution: string;
    tags: string[];
  };
  slide2: {
    result: string;
    learning: string;
    metrics: { label: string; value: string }[];
  };
  documents: { label: string; docId: string }[];
}

export const PROFILE = {
  degree: "S1 Teknik Informatika",
  birthDate: "2003-10-02",
  birthDateLabel: "2 Oktober 2003",
  gpa: "3.70 / 4.00",
  academicStatus: "Skripsi tuntas · Menunggu yudisium/ijazah",
  highSchool: "SMA Negeri 2 Blitar · IPA (2019–2022) · Rata-rata 85.73",
  city: "Kota Blitar, Jawa Timur",
  email: "hanikhatulhalimah@gmail.com",
  phoneDisplay: "0815-5179-184",
  whatsappUrl: "https://wa.me/628155179184",
  linkedinDisplay: "linkedin.com/in/hanik-hatul-halimah",
  linkedinUrl: "https://linkedin.com/in/hanik-hatul-halimah",
  targetAreas: ["Administrasi & Data Entry", "UI/UX Design", "ERP Odoo (Dokumentasi & Analisis)"],
  honestSummary:
    "Saya nyaman bekerja dalam alur yang terstruktur dan jelas aturannya. Namun, tetap senang menghadirkan pendekatan yang kreatif saat menata tampilan maupun alur informasi. Pengalaman saya meliputi pengelolaan data, dokumentasi dan pengujian alur ERP Odoo 17, analisis data dasar, serta pembuatan rancangan antarmuka web dan aplikasi. Saya terbuka untuk berbagai peran di bidang administrasi dan pengelolaan data, operasional sistem ERP, maupun UI/UX design. Saya juga siap menyesuaikan diri dengan kebutuhan kerja tim.",
};

export const PDF_DOCUMENTS: Record<string, PdfDocumentItem> = {
  cvHanik: {
    id: "cvHanik",
    title: "Curriculum Vitae — Hanik Hatul Halimah",
    shortLabel: "CV Hanik",
    date: "2026",
    durationOrScore: "1 Halaman PDF",
    coreSkills: ["ERP Odoo 17", "Data Management & Analytics", "UI/UX Design"],
    summary: "Lulusan Teknik Informatika berpengalaman di ERP Odoo 17, dokumentasi sistem, data dasar, dan desain antarmuka.",
    url: "/assets/file/CV_-_Hanik_Hatul_Halimah.pdf",
    usePdfEmbedPreview: true,
    totalPages: 1,
  },
  dokumenPendukung: {
    id: "dokumenPendukung",
    title: "Dokumen Pendukung — Transkrip, Nilai MSIB & Sertifikat",
    shortLabel: "Dokumen Pendukung",
    issuer: "UNISBA & Mitra",
    date: "2024–2026",
    durationOrScore: "IPK 3.70 · 144 SKS",
    category: "Dokumen Utama",
    coreSkills: ["Transkrip S1 TI", "Rekap Nilai MSIB 7", "Lampiran Sertifikat"],
    summary: "Bundel transkrip akademik, nilai kompetensi MSIB Batch 7, dan sertifikat.",
    url: "/assets/file/Dokumen_Pendukung_-_Hanik_Hatul_Halimah_8ba59325.pdf",
    usePdfEmbedPreview: true,
    totalPages: 12,
  },
  skripsi: {
    id: "skripsi",
    title: "Skripsi — E-Commerce Batik Djojo Koesoemo Blitar",
    shortLabel: "Skripsi",
    issuer: "Universitas Islam Balitar",
    date: "Jul 2026",
    durationOrScore: "UAT 91,78% · Black Box 90,44%",
    category: "Akademik & Seminar",
    coreSkills: ["Agile Scrum", "React + NestJS + MySQL", "Hotspot & Audio", "UAT n=30"],
    summary: "Laporan tugas akhir platform e-commerce & reservasi kelas membatik.",
    url: "/assets/file/SKRIPSI_-_Hanik_Hatul_Halimah_8039cf94.pdf",
    previewImages: ["/assets/previews/skripsi_p1.png"],
  },
  artikelInotek: {
    id: "artikelInotek",
    title: "Artikel SEMNAS INOTEK X 2026 — Batik Djojo Koesoemo",
    shortLabel: "Jurnal INOTEK",
    issuer: "UN PGRI Kediri & UTHM",
    date: "2026",
    credentialCode: "Paper-78 · Hal. 2478–2487",
    durationOrScore: "ISSN 2580-3336",
    category: "Akademik & Seminar",
    coreSkills: ["Penulisan Ilmiah", "Metode Agile", "UAT 91,78%"],
    summary: "Artikel prosiding nasional e-commerce Batik Djojo Koesoemo Blitar.",
    url: "/assets/file/2478-2487_-_Rancang_Bangun_Sistem_E-Commerce_Batik_Djojo_Koesoemo_Blitar_dengan_Pendekatan_Digital_Storytelling_Menggunakan_Metode_Agile_9f40e793.pdf",
    previewImages: ["/assets/previews/artikel_inotek_p1.png"],
  },
  loaInotek: {
    id: "loaInotek",
    title: "LOA Prosiding SEMNAS INOTEK X 2026",
    shortLabel: "LOA INOTEK",
    issuer: "SEMNAS INOTEK X",
    date: "30 Jun 2026",
    credentialCode: "#LOA/2026/P78",
    durationOrScore: "Accepted",
    category: "Akademik & Seminar",
    coreSkills: ["Publikasi Nasional", "Peer-Review"],
    summary: "Surat penerimaan resmi naskah Paper-78 pada SEMNAS INOTEK X 2026.",
    url: "/assets/file/LOA_PROSIDING_-_HANIK_HATUL_HALIMAH_b3f6bdad.pdf",
    previewImages: ["/assets/previews/loa_inotek_p1.png"],
    totalPages: 1,
  },
  sertifInotek: {
    id: "sertifInotek",
    title: "Sertifikat Pemakalah — SEMNAS INOTEK X 2026",
    shortLabel: "Sertif Pemakalah",
    issuer: "UN PGRI Kediri & UTHM",
    date: "08 Jul 2026",
    credentialCode: "159/FTIK-UN PGRI KD/INOTEK/PMKL/2026",
    durationOrScore: "Pemakalah Nasional",
    category: "Akademik & Seminar",
    coreSkills: ["Presentasi Riset", "Komunikasi Ilmiah"],
    summary: "Penghargaan pemakalah Seminar Nasional Inovasi Teknologi 2026.",
    url: "/assets/file/Sertifikat-Hanik_Hatul_Halimah-159_FTIK-UN_PGRI_Kd_INOTEK_PMKL_2026_a0ac8ef5.pdf",
    previewImages: ["/assets/previews/sertif_inotek_p1.png"],
    totalPages: 1,
  },
  artikelJati: {
    id: "artikelJati",
    title: "Artikel Jurnal JATI Vol. 8 No. 3 — Agung Konveksi",
    shortLabel: "Jurnal JATI",
    issuer: "JATI ITN Malang",
    date: "Jun 2024",
    credentialCode: "Hal. 3380–3386",
    durationOrScore: "e-ISSN 2598-828X",
    category: "Akademik & Seminar",
    coreSkills: ["Flowchart & DAD", "MySQL 5 Tabel", "Black Box 7/7"],
    summary: "Jurnal perancangan web pemesanan kaos custom di Agung Konveksi Blitar.",
    url: "/assets/file/9681-Article_Text-37101-1-10-20240506_0f2f5050.pdf",
    previewImages: ["/assets/previews/artikel_jati_p1.png"],
  },
  loaJati: {
    id: "loaJati",
    title: "LOA Jurnal JATI ITN Malang 2024",
    shortLabel: "LOA JATI",
    issuer: "Redaksi JATI ITN Malang",
    date: "24 Apr 2024",
    credentialCode: "ITN.1123/IV/JATI/2024",
    durationOrScore: "Vol. 8 No. 3",
    category: "Akademik & Seminar",
    coreSkills: ["Publikasi Jurnal", "Dokumentasi Sistem"],
    summary: "Surat penerimaan publikasi Jurnal JATI Volume 8 Nomor 3.",
    url: "/assets/file/LOA_8b748dae.pdf",
    previewImages: ["/assets/previews/loa_jati_p1.png"],
    totalPages: 1,
  },
  msibFinal: {
    id: "msibFinal",
    title: "Sertifikat Mitra Perusahaan & Nilai per Materi — PT Ctech ERP Indonesia",
    shortLabel: "Sertifikat Mitra (Ctech)",
    issuer: "PT Ctech ERP Indonesia",
    date: "Des 2024",
    credentialCode: "ID 10494997",
    durationOrScore: "Nilai 89–100 (10 Kompetensi)",
    category: "MSIB & ERP",
    coreSkills: ["Odoo 17 BoM/MO", "GAP & Blueprint", "UAT 40 Butir", "KNIME"],
    summary: "Sertifikat kelulusan resmi dari mitra industri plus 4 halaman penilaian per materi.",
    url: "/assets/file/cb94d658-62b6-4190-bd3d-7b052bc2682c-Hanik_Hatul_Halimah_-_CTECH_FINAL_Sertifikat-MSIB-7..pptx_9f9b81f6.pdf",
    previewImages: [
      "/assets/previews/msib_ctech_p1.png",
      "/assets/previews/msib_ctech_p2.png",
      "/assets/previews/msib_ctech_p3.png",
      "/assets/previews/msib_ctech_p4.png",
      "/assets/previews/msib_ctech_p5.png",
    ],
    totalPages: 5,
  },
  msibKemendikbud: {
    id: "msibKemendikbud",
    title: "Sertifikat Kepesertaan Resmi — Kemendikbudristek (Kampus Merdeka)",
    shortLabel: "Sertifikat Kemendikbud",
    issuer: "Kemendikbudristek · Kampus Merdeka",
    date: "Sep–Des 2024",
    credentialCode: "908 Jam · 20 SKS",
    durationOrScore: "MSIB Angkatan 7",
    category: "MSIB & ERP",
    coreSkills: ["Studi Independen Nasional", "Disiplin 908 Jam", "Kolaborasi Lintas Kampus"],
    summary: "Sertifikat kepesertaan resmi dari Pusat Kampus Merdeka Kemendikbudristek.",
    url: "/assets/file/1735537225025_9a2325d1.pdf",
    previewImages: ["/assets/previews/msib_kemendikbud_p1.png"],
    totalPages: 1,
  },
  msibLearningPath: {
    id: "msibLearningPath",
    title: "Silabus Learning Path — Ctech ERP MSIB Batch 7",
    shortLabel: "Learning Path MSIB",
    issuer: "PT Ctech ERP Indonesia",
    date: "2024",
    durationOrScore: "4.380 JP Silabus",
    category: "MSIB & ERP",
    coreSkills: ["ERP-APSI", "Odoo SOL/SOO/SOD", "Diagram & DB"],
    summary: "Silabus kompetensi teknis implementasi Odoo, sistem & data science.",
    url: "/assets/file/_Ctech__Learning_Path_MSIB_Batch_7_ef0d39cb.pdf",
    previewImages: ["/assets/previews/msib_lp_p1.png"],
  },
  msibLaporan: {
    id: "msibLaporan",
    title: "Laporan Akhir MSIB 7 — Implementasi PT EcoBumi",
    shortLabel: "Laporan Akhir MSIB",
    issuer: "PT Ctech ERP & UNISBA",
    date: "Des 2024",
    durationOrScore: "40 Butir UAT",
    category: "MSIB & ERP",
    coreSkills: ["Fishbone & BPMN", "CoA & Master Data", "Manual Book"],
    summary: "Dokumentasi lengkap konfigurasi Odoo 17 Green Manufacturer & KNIME.",
    url: "/assets/file/Laporan_Akhir_merged_e9ea1ad5.pdf",
    usePdfEmbedPreview: true,
  },
  sapasehat: {
    id: "sapasehat",
    title: "Prototipe UI Mobile Figma — SapaSehat",
    shortLabel: "Figma SapaSehat",
    issuer: "Eksplorasi Figma",
    date: "2024",
    durationOrScore: "26 Layar Mobile",
    category: "Dokumen Utama",
    coreSkills: ["Alur Telemedisin", "Pengingat Obat", "26 Layar Mobile"],
    summary: "26 layar prototipe konsultasi kesehatan & pengingat obat di Figma.",
    url: "/assets/file/SapaSehat_compressed_92504986.pdf",
    previewImages: ["/assets/previews/sapasehat_p8.png"],
  },
  gogoals: {
    id: "gogoals",
    title: "Prototipe UI Mobile Figma — GoGoals",
    shortLabel: "Figma GoGoals",
    issuer: "Eksplorasi Figma",
    date: "2024",
    durationOrScore: "15 Layar Mobile",
    category: "Dokumen Utama",
    coreSkills: ["Donut Progres 70%", "Tabungan Grup", "15 Layar Mobile"],
    summary: "15 layar prototipe tabungan kolaboratif GoGoals di Figma.",
    url: "/assets/file/GoGoals_c0d473df.pdf",
    previewImages: ["/assets/previews/gogoals_p2.png"],
  },
  dicodingAi: {
    id: "dicodingAi",
    title: "Belajar Dasar AI",
    shortLabel: "Dicoding: AI",
    issuer: "Dicoding Indonesia",
    date: "08 Jun 2024",
    credentialCode: "GRX5O39ORP0M",
    durationOrScore: "10 Jam · 2 Halaman",
    category: "Dicoding",
    coreSkills: ["Taksonomi AI & ML", "Kualitas Data", "Etika AI"],
    summary: "Dasar kecerdasan buatan, alur persiapan data, dan pemanfaatan industri.",
    url: "/assets/file/sertifikat_course_653_4070132_080624141424_19957dcd.pdf",
    previewImages: ["/assets/previews/dicoding_ai_p1.png", "/assets/previews/dicoding_ai_p2.png"],
    totalPages: 2,
  },
  dicodingVisualisasi: {
    id: "dicodingVisualisasi",
    title: "Belajar Dasar Visualisasi Data",
    shortLabel: "Dicoding: Visualisasi",
    issuer: "Dicoding Indonesia",
    date: "14 Jul 2024",
    credentialCode: "4EXGQOM69ZRL",
    durationOrScore: "16 Jam · 2 Halaman",
    category: "Dicoding",
    coreSkills: ["Grafik Bebas Bias", "Prinsip Gestalt", "Google Sheets Data"],
    summary: "Mengubah data mentah menjadi grafik laporan yang jelas dan efektif.",
    url: "/assets/file/sertifikat_course_177_4070132_140724225626_12a05f30.pdf",
    previewImages: ["/assets/previews/dicoding_vis_p1.png", "/assets/previews/dicoding_vis_p2.png"],
    totalPages: 2,
  },
  dicodingSql: {
    id: "dicodingSql",
    title: "Belajar Dasar Structured Query Language (SQL)",
    shortLabel: "Dicoding: SQL",
    issuer: "Dicoding Indonesia",
    date: "16 Jul 2024",
    credentialCode: "MRZMEOG6NPYQ",
    durationOrScore: "11 Jam · 3 Halaman",
    category: "Dicoding",
    coreSkills: ["RDBMS & DDL/DML", "SELECT & JOIN", "Agregasi Data"],
    summary: "Ekstraksi, penyaringan, dan pengelolaan data pada basis data relasional.",
    url: "/assets/file/sertifikat_course_600_4070132_160724205349_7f056705.pdf",
    previewImages: [
      "/assets/previews/dicoding_sql_p1.png",
      "/assets/previews/dicoding_sql_p2.png",
      "/assets/previews/dicoding_sql_p3.png",
    ],
    totalPages: 3,
  },
  dicodingPython: {
    id: "dicodingPython",
    title: "Memulai Pemrograman dengan Python",
    shortLabel: "Dicoding: Python",
    issuer: "Dicoding Indonesia",
    date: "21 Jul 2024",
    credentialCode: "MRZMEO89RPYQ",
    durationOrScore: "35 Jam · 3 Halaman",
    category: "Dicoding",
    coreSkills: ["List & Dictionary", "Fungsi & OOP", "Unit Testing"],
    summary: "Sintaks dasar Python, struktur data, modularisasi fungsi, & pengujian.",
    url: "/assets/file/sertifikat_course_86_4070132_210724094320_9edbd27f.pdf",
    previewImages: [
      "/assets/previews/dicoding_py_p1.png",
      "/assets/previews/dicoding_py_p2.png",
      "/assets/previews/dicoding_py_p3.png",
    ],
    totalPages: 3,
  },
  myskillEnglish: {
    id: "myskillEnglish",
    title: "Basic English — Part of Speech Introduction",
    shortLabel: "MySkill: English",
    issuer: "MySkill.id",
    date: "30 Mar 2023",
    credentialCode: "MS-30/3/2023",
    durationOrScore: "E-Learning",
    category: "Data & Bahasa",
    coreSkills: ["Part of Speech", "Tata Bahasa Dasar", "Struktur Kalimat"],
    summary: "Pelatihan dasar tata bahasa Inggris tertulis.",
    url: "/assets/file/4AMIEZrLC1VC1IDLppiCNZYKl313-1dKtBtnaU7gHOqfypR0U_64b5ad14.pdf",
    previewImages: ["/assets/previews/myskill_en_p1.png"],
    totalPages: 1,
  },
  toefl: {
    id: "toefl",
    title: "TOEFL ITP Prediction Certificate",
    shortLabel: "TOEFL Skor 560",
    issuer: "Bahasa Inggris Net",
    date: "06 Jul 2026",
    credentialCode: "EI/26/00295",
    durationOrScore: "Skor 560 (L:55·S:60·R:53)",
    category: "Data & Bahasa",
    coreSkills: ["Listening (55)", "Structure (60)", "Reading Teknis (53)"],
    summary: "Pemahaman dokumentasi teknis dan literatur berbahasa Inggris.",
    url: "/assets/file/Hanik_Hatul_Halimah_647adc5c.pdf",
    previewImages: ["/assets/previews/toefl_560_p1.png"],
    totalPages: 1,
  },
  komdigiDataScience: {
    id: "komdigiDataScience",
    title: "Pengenalan Data Science & Pemanfaatannya di Berbagai Sektor",
    shortLabel: "Kemkomdigi: Data Science",
    issuer: "DTS · Kemkomdigi",
    date: "03 Des 2026",
    credentialCode: "2299818850-49518",
    durationOrScore: "1 JP · 2 Halaman",
    category: "Data & Bahasa",
    coreSkills: ["Siklus Data Science", "Analisis Masalah", "Sektor Bisnis"],
    summary: "Pemetaan masalah bisnis berbasis pengolahan data lintas sektor.",
    url: "/assets/file/Sertifikat_HANIK_HATUL_HALIMAH_Pengenalan_Data_Science_dan_Pemanfaatannya_di_Berbagai_Sektor_80e751ef.pdf",
    previewImages: ["/assets/previews/komdigi_ds_p1.png", "/assets/previews/komdigi_ds_p2.png"],
    totalPages: 2,
  },
};

export const CAREER_EXPLORATIONS: CareerExploration[] = [
  {
    key: "admin",
    label: "Administrasi & Data Entry",
    tag: "Ketelitian",
    headline: "Menjaga akurasi input data, arsip, & dokumen operasional.",
    summary:
      "Terbiasa menyusun System Blueprint, Master Data, & 40 butir UAT dengan teliti. Excel masih tingkat dasar dan siap dilatih cepat.",
    readinessNote: "Excel masih dasar · Rapi pada Word, validasi data & SQL dasar.",
    activities: [
      "Validasi Master Data",
      "Penyusunan SOP & Laporan",
      "UAT & Pencatatan Rapi",
      "Diagram Proses Draw.io",
    ],
    accent: "oklch(0.82 0.16 88)",
  },
  {
    key: "uiux",
    label: "UI/UX Design",
    tag: "Prototyping",
    headline: "Menyusun alur layar mobile yang rapi memakai komponen Figma.",
    summary:
      "Merangkai prototipe SapaSehat (26 layar) & GoGoals (15 layar) di Figma memakai aset UI gratis; siap mendalami riset UX.",
    readinessNote: "Memakai aset gratis Figma · Fokus kejelasan alur antarmuka.",
    activities: [
      "Prototipe 26 & 15 Layar",
      "Studi Kasus Terstruktur",
      "Uji Pengguna UAT (n=30)",
      "Visualisasi Canva & Figma",
    ],
    accent: "oklch(0.72 0.17 62)",
  },
  {
    key: "erp",
    label: "ERP Odoo (Analisis)",
    tag: "MSIB 7",
    headline: "Memetakan alur bisnis & dokumen implementasi Odoo 17.",
    summary:
      "Fokus 908 jam MSIB Batch 7 pada modul Odoo 17 (Manufacturing, Purchase, Inventory), GAP Analysis, & System Blueprint.",
    readinessNote: "Pengalaman ERP spesifik di Odoo 17 (studi kasus EcoBumi).",
    activities: [
      "Odoo 17 (BoM, WC, MO)",
      "GAP Analysis (Fishbone)",
      "System Blueprint & Manual",
      "Alur Data KNIME Dasar",
    ],
    accent: "oklch(0.5 0.07 130)",
  },
];

export const TOOL_SHOWCASE: ToolShowcaseItem[] = [
  {
    id: "odoo",
    name: "Odoo 17",
    level: "Teruji di MSIB 7",
    proof:
      "Konfigurasi modul Manufacturing (BoM, WC, MO), Purchase, Inventory, & CoA pada studi kasus PT EcoBumi.",
    highlight: "Nilai ERP-APSI 100",
    iconImage: odooLogo,
  },
  {
    id: "figma",
    name: "Figma",
    level: "Dasar (Aset Gratis)",
    proof:
      "Menyusun alur prototipe mobile SapaSehat (26 layar) & GoGoals (15 layar) memakai aset UI gratis Figma.",
    highlight: "41 Layar Mobile",
    iconImage: figmaLogo,
  },
  {
    id: "drawio",
    name: "Draw.io",
    level: "Teruji di Proyek",
    proof:
      "Membuat Flowchart, DAD Level 0–1 (Agung Konveksi), & diagram BPMN O2C/P2P (MSIB Batch 7).",
    highlight: "Flowchart, DAD & BPMN",
    iconImage: drawioLogo,
  },
  {
    id: "word",
    name: "Microsoft Word",
    level: "Terbiasa Dipakai",
    proof:
      "Penulisan naskah Skripsi S1, System Blueprint, Manual Book Odoo, serta artikel JATI & INOTEK.",
    highlight: "Dokumentasi Rapi",
    iconImage: wordLogo,
  },
  {
    id: "ppt",
    name: "PowerPoint",
    level: "Terbiasa Dipakai",
    proof:
      "Menyusun materi presentasi sidang skripsi, seminar nasional INOTEK X, & evaluasi akhir MSIB 7.",
    highlight: "Presentasi & Deck",
    iconImage: pptLogo,
  },
  {
    id: "excel",
    name: "Microsoft Excel",
    level: "Dasar · Aktif Belajar",
    proof:
      "Menguasai input tabel dasar; masih perlu memperdalam rumus lanjut & siap dilatih untuk pekerjaan data.",
    highlight: "Siap Dilatih Cepat",
    iconImage: excelLogo,
  },
  {
    id: "canva",
    name: "Canva",
    level: "Terbiasa Dipakai",
    proof:
      "Membuat materi visual presentasi, infografis alur sistem, & dukungan konten visual sederhana.",
    highlight: "Visual Pendukung",
    iconImage: canvaLogo
  },
  {
    id: "mysql",
    name: "MySQL / SQL",
    level: "Sertifikat + Proyek",
    proof:
      "Skema 5 tabel web Agung Konveksi, database Skripsi Batik Djojo, & lulus sertifikasi SQL Dicoding.",
    highlight: "Dicoding SQL 11 Jam",
    iconImage: mysqlLogo
  },
  {
    id: "knime",
    name: "KNIME Analytics",
    level: "Dasar",
    proof:
      "Pembersihan data (data cleaning) & visualisasi alur kerja codeless pada modul Data Science MSIB 7.",
    highlight: "Nilai 89–91 MSIB",
    iconImage: knimeLogo
  },
];

export const HARD_SKILL_BUTTONS: SkillButtonItem[] = [
  {
    id: "hs-odoo-blueprint",
    label: "Dokumentasi ERP Odoo 17 & Blueprint",
    group: "hard",
    level: "Teruji di MSIB 7",
    proof:
      "Menyusun System Blueprint, Master Data, & Manual Book implementasi Odoo 17 selama 908 jam.",
    sourceDocId: "msibLaporan",
  },
  {
    id: "hs-gap-uat",
    label: "GAP Analysis, Fishbone & UAT",
    group: "hard",
    level: "Teruji di Proyek & MSIB",
    proof:
      "Menjalankan 40 skenario UAT di PT EcoBumi serta UAT n=30 (91,78%) & 157 skenario Black Box Skripsi.",
    sourceDocId: "skripsi",
  },
  {
    id: "hs-ui-flow",
    label: "Prototipe Alur Antarmuka Mobile",
    group: "hard",
    level: "Dasar (Aset Gratis)",
    proof:
      "Merangkai alur layar SapaSehat (26 layar) & GoGoals (15 layar) di Figma untuk kejelasan navigasi.",
    sourceDocId: "sapasehat",
  },
  {
    id: "hs-data-sql",
    label: "Pengelolaan Data & SQL Dasar",
    group: "hard",
    level: "Sertifikat + Proyek",
    proof:
      "Memahami struktur tabel relasional (5 tabel MySQL), query SELECT/JOIN (Dicoding), & Python dasar.",
    sourceDocId: "dicodingSql",
  },
  {
    id: "hs-diagram",
    label: "Pemetaan Alur (BPMN, DAD, Flowchart)",
    group: "hard",
    level: "Teruji di Jurnal & MSIB",
    proof:
      "Memetakan alur bisnis O2C/P2P dan DAD Level 0–1 untuk dokumentasi web Agung Konveksi Blitar.",
    sourceDocId: "artikelJati",
  },
];

export const SOFT_SKILL_BUTTONS: SkillButtonItem[] = [
  {
    id: "ss-teliti",
    label: "Ketelitian & Pencatatan Rapi",
    group: "soft",
    level: "Terbukti",
    proof:
      "Teruji melalui pencatatan 157 kasus uji Black Box, 40 butir UAT, dan penataan Master Data.",
  },
  {
    id: "ss-kolaborasi",
    label: "Kerja Sama Lintas Tim",
    group: "soft",
    level: "Nilai 96 MSIB 7",
    proof:
      "Berkolaborasi dalam simulasi peran divisi perusahaan selama MSIB Batch 7 dengan nilai capaian 96.",
    sourceDocId: "msibFinal",
  },
  {
    id: "ss-waktu",
    label: "Manajemen Waktu",
    group: "soft",
    level: "Terbukti",
    proof:
      "Menyelesaikan 908 jam Studi Independen MSIB paralel dengan perkuliahan dan riset jurnal.",
  },
  {
    id: "ss-english",
    label: "Bahasa Inggris Teknis (TOEFL 560)",
    group: "soft",
    level: "Sertifikat Resmi",
    proof:
      "Skor TOEFL Prediction 560 (Structure 60, Reading 53, Listening 55) + kelas Basic English MySkill.",
    sourceDocId: "toefl",
  },
  {
    id: "ss-adaptif",
    label: "Cepat Belajar dari Nol",
    group: "soft",
    level: "Siap Dibimbing",
    proof:
      "Terbuka mempelajari Excel operasional, prosedur administrasi kantor, & standar desain tim.",
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "sapasehat-figma",
    index: "01",
    title: "SapaSehat — Aplikasi Konsultasi Kesehatan & Obat",
    subtitle: "Desain UI Mobile Figma (26 Layar) · Studi Kasus Mandiri",
    contextLabel: "Figma · 26 Layar Mobile",
    kind: "figma",
    manualReplaceHint: "Ganti Manual · Wireframe / Konsep Masalah SapaSehat",
    honestNote: "Dibuat langsung di Figma memakai item UI gratis (belum uji usability responden).",
    galleryImages: [
      {
        src: sapasehatImg,
        caption: "Konsep Awal & Alur Masalah SapaSehat (Placeholder)",
        isPlaceholder: true,
      },
    ],
    resultGallery: [
      { src: "/assets/previews/sapasehat_p8.png", caption: "Layar Hasil 1: Beranda & Misi Harian" },
      { src: "/assets/previews/sapasehat_p9.png", caption: "Layar Hasil 2: Pengingat Minum Obat" },
      { src: "/assets/previews/sapasehat_p2.png", caption: "Komponen: Kartu Pengingat Obat" },
      { src: "/assets/previews/sapasehat_p3.png", caption: "Komponen: Kartu Komunitas" },
      { src: "/assets/previews/sapasehat_p4.png", caption: "Komponen: Kartu Video Tips" },
    ],
    slide1: {
      problem:
        "Pasien sering lupa jadwal dosis minum obat harian dan harus berpindah aplikasi saat ingin berkonsultasi dengan dokter.",
      solution:
        "Merancang 26 layar mobile terpadu berisi Misi Harian, jadwal Pengingat Obat otomatis, Chat Dokter, dan ringkasan Riwayat Medis.",
      tags: ["26 Layar Figma", "Pengingat Obat", "Misi Harian", "Chat Dokter"],
    },
    slide2: {
      result:
        "Terbentuk prototipe alur lengkap 26 layar dengan hierarki informasi kesehatan yang konsisten dan mudah dipindai.",
      learning:
        "Pengelompokan status prioritas (jam minum obat & progres misi) mempercepat navigasi pasien tanpa menumpuk teks.",
      metrics: [
        { label: "Total Layar", value: "26" },
        { label: "Modul Utama", value: "4 Alur" },
        { label: "Alat Desain", value: "Figma" },
      ],
    },
    documents: [{ label: "PDF Figma SapaSehat", docId: "sapasehat" }],
  },
  {
    id: "gogoals-figma",
    index: "02",
    title: "GoGoals — Aplikasi Tabungan Kolaboratif Grup",
    subtitle: "Desain UI Mobile Figma (15 Layar) · Studi Kasus Mandiri",
    contextLabel: "Figma · 15 Layar Mobile",
    kind: "figma",
    manualReplaceHint: "Ganti Manual · Wireframe / Konsep Masalah GoGoals",
    honestNote: "Dibuat langsung di Figma memakai item UI gratis sebagai latihan tata letak data.",
    galleryImages: [
      {
        src: gogoalsImg,
        caption: "Konsep Awal & Alur Masalah GoGoals (Placeholder)",
        isPlaceholder: true,
      },
    ],
    resultGallery: [
      { src: "/assets/previews/gogoals_p1.png", caption: "Layar 1: Beranda Tabungan Aktif" },
      { src: "/assets/previews/gogoals_p2.png", caption: "Layar 2: Donut Progres 70% & Tim" },
      { src: "/assets/previews/gogoals_p3.png", caption: "Layar 3: Tambah Setoran" },
      { src: "/assets/previews/gogoals_p4.png", caption: "Layar 4: Buat Target Go-Goal" },
      { src: "/assets/previews/gogoals_p5.png", caption: "Layar 5: Undangan Gabung Grup" },
      { src: "/assets/previews/gogoals_p6.png", caption: "Layar 6: Log Aktivitas Grup" },
      { src: "/assets/previews/gogoals_p7.png", caption: "Layar 7: Riwayat Target Selesai" },
      { src: "/assets/previews/gogoals_p8.png", caption: "Layar 8: Profil Pengguna" },
      { src: "/assets/previews/gogoals_p9.png", caption: "Layar 9: Edit Profil" },
    ],
    slide1: {
      problem:
        "Menabung bersama teman atau tim sering membingungkan karena progres target gabungan dan status setoran tiap anggota sulit dipantau.",
      solution:
        "Menyusun 15 layar Figma dengan Donut Chart 70% target terkumpul, status setoran Tim Go-Goal, form tambah setoran, & riwayat.",
      tags: ["15 Layar Figma", "Donut Chart 70%", "Tim Go-Goal", "Riwayat Target"],
    },
    slide2: {
      result:
        "Menghasilkan prototipe 15 layar tabungan bersama yang menampilkan nominal terkumpul, sisa target, dan status lunas anggota dalam satu layar.",
      learning:
        "Visualisasi donat persentase dan badge status ('Lunas' / 'Sisa') membuat data keuangan grup jauh lebih cepat dipahami.",
      metrics: [
        { label: "Total Layar", value: "15" },
        { label: "Visual Utama", value: "Donut 70%" },
        { label: "Alat Desain", value: "Figma" },
      ],
    },
    documents: [{ label: "PDF Figma GoGoals", docId: "gogoals" }],
  },
  {
    id: "agung-konveksi-jati",
    index: "03",
    title: "Agung Konveksi Blitar — Web Pemesanan Kaos Custom",
    subtitle: "Proyek Web, Artikel Jurnal JATI ITN Malang Vol. 8 No. 3 & LOA (2024)",
    contextLabel: "Web & Jurnal JATI · Vol. 8 No. 3",
    kind: "konveksi",
    manualReplaceHint: "Ganti Manual · Ilustrasi Masalah / Alur Agung Konveksi",
    galleryImages: [
      {
        src: konveksiImg,
        caption: "Ilustrasi Web Agung Konveksi (Placeholder)",
        isPlaceholder: true,
      },
    ],
    resultGallery: [
      {
        src: "/assets/previews/loa_jati_p1.png",
        caption: "LOA Resmi Jurnal JATI ITN Malang",
      },
      {
        src: konveksiImg,
        caption: "Contoh Slot Tambah Gambar Hasil (Ganti dg Screenshot Jurnal Hal. 3383)",
        isPlaceholder: true,
      },
    ],
    slide1: {
      problem:
        "Pemesanan kaos custom manual lewat WhatsApp membuat hitung estimasi harga lambat dan catatan ukuran/desain rentan tertukar.",
      solution:
        "Merancang Flowchart, DAD Level 0–1, & skema 5 tabel MySQL dengan kalkulator estimasi otomatis, unggah desain, dan pelacakan status.",
      tags: ["Flowchart & DAD", "5 Tabel MySQL", "Jurnal JATI Vol.8", "LOA Resmi"],
    },
    slide2: {
      result:
        "Seluruh 7 skenario uji Black Box berjalan 100% valid serta resmi diterima (LOA 24 Apr 2024) dan terbit di Jurnal JATI ITN Malang Juni 2024.",
      learning:
        "Relasi 5 tabel terstruktur (pelanggan, pesanan, desain, transaksi, admin) menjaga akurasi detail custom order hingga produksi.",
      metrics: [
        { label: "Black Box", value: "7 / 7" },
        { label: "Struktur DB", value: "5 Tabel" },
        { label: "Publikasi", value: "JATI 2024" },
      ],
    },
    documents: [
      { label: "Artikel JATI", docId: "artikelJati" },
      { label: "LOA JATI", docId: "loaJati" },
    ],
  },
  {
    id: "batik-djojo-koesoemo",
    index: "04",
    title: "Batik Djojo Koesoemo Blitar — E-Commerce & Digital Storytelling",
    subtitle: "Skripsi S1 TI, Prosiding SEMNAS INOTEK X 2026, LOA & Pemakalah",
    contextLabel: "Skripsi & INOTEK X · batikdjojokoesoemo.my.id",
    kind: "batik",
    externalUrl: {
      label: "Buka Website",
      href: "https://batikdjojokoesoemo.my.id",
    },
    manualReplaceHint: "Ganti Manual · Ilustrasi E-Commerce Batik Djojo",
    galleryImages: [
      {
        src: batikImg,
        caption: "Ilustrasi E-Commerce Batik Djojo Koesoemo (Placeholder)",
        isPlaceholder: true,
      },
    ],
    resultGallery: [
      {
        src: batikImg,
        caption: "Contoh Slot Galeri Hasil (Ganti dg Screenshot Skripsi Hal. 83–113)",
        isPlaceholder: true,
      },
    ],
    slide1: {
      problem:
        "Penjualan & reservasi kelas membatik masih via WhatsApp/PDF statis sehingga stok rawan bentrok dan filosofi motif tidak tersampaikan.",
      solution:
        "Membangun web full-stack Agile (React, NestJS, MySQL · 2 Sprint, 15 Backlog) dengan Hotspot Filosofi Motif, Audio Narasi, & Checkout WhatsApp.",
      tags: ["15 Backlog Agile", "Hotspot & Audio", "SEMNAS INOTEK X", "LOA & Pemakalah"],
    },
    slide2: {
      result:
        "Rilis aktif di batikdjojokoesoemo.my.id dengan skor UAT 91,78% (n=30, Sangat Layak), Black Box 90,44%, & terbit di Prosiding INOTEK X 2026.",
      learning:
        "Solusi digital UMKM efektif ketika alur checkout (WhatsApp + rekap PDF) dan visual cerita motif disesuaikan dengan kesiapan mitra.",
      metrics: [
        { label: "Skor UAT (n=30)", value: "91,78%" },
        { label: "Black Box", value: "90,44%" },
        { label: "Prosiding", value: "Paper-78" },
      ],
    },
    documents: [
      { label: "Skripsi", docId: "skripsi" },
      { label: "Jurnal INOTEK", docId: "artikelInotek" },
      { label: "LOA INOTEK", docId: "loaInotek" },
      { label: "Pemakalah INOTEK", docId: "sertifInotek" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "msib-batch-7",
    index: "01",
    badge: "MSIB Batch 7 · Studi Independen",
    title: "Studi Independen Bersertifikat — PT Ctech ERP Indonesia",
    programName:
      "Develop Digital Economy with Cloud Enterprise Resource Planning (ERP) Odoo – System Integration, AI & Data Scientist",
    period: "6 September – 31 Desember 2024 · 908 Jam · 20 SKS · ID 10494997",
    manualReplaceHint: "Ganti Manual / Tambah Screenshot Odoo (Laporan Hal. 39–40)",
    galleryImages: [
      {
        src: erpImg,
        caption: "Ilustrasi Odoo 17 & KNIME EcoBumi (Placeholder)",
        isPlaceholder: true,
      },
      { src: "/assets/previews/msib_lp_p1.png", caption: "Silabus Learning Path MSIB Batch 7" },
      { src: "/assets/previews/msib_ctech_p1.png", caption: "Sertifikat Kelulusan PT Ctech ERP" },
    ],
    problem:
      "Alur manufaktur ramah lingkungan studi kasus PT EcoBumi belum terintegrasi antara bahan baku, produksi, akuntansi CoA, & hak akses.",
    solution:
      "Menyusun Fishbone GAP Analysis, diagram BPMN O2C/P2P, konfigurasi Odoo 17 (MTO, BoM, WC, MO), System Blueprint, 40 butir UAT, & cleaning data KNIME.",
    result:
      "Lulus 908 jam dengan nilai 89–100 di seluruh 10 unit kompetensi (ERP-APSI 100, Digital Learning 97, Presentasi & Roles 96) + Laporan Akhir lengkap.",
    kemendikbudDocId: "msibKemendikbud",
    mitraDocId: "msibFinal",
    perMateriSlots: [
      {
        id: "materi-01",
        slotLabel: "Materi 01",
        title: "Pengenalan Digital Learning (Dummy)",
      },
      {
        id: "materi-02",
        slotLabel: "Materi 02",
        title: "ERP – APSI Perancangan Digital Economy (Dummy)",
      },
      {
        id: "materi-03",
        slotLabel: "Materi 03",
        title: "Instalasi Server & Konfigurasi Awal Odoo 17 (Dummy)",
      },
      {
        id: "materi-04",
        slotLabel: "Materi 04",
        title: "Simulasi Proses Bisnis O2C & P2P Odoo (Dummy)",
      },
      {
        id: "materi-05",
        slotLabel: "Materi 05",
        title: "Analisis Struktur Basis Data ERP (Dummy)",
      },
      {
        id: "materi-06",
        slotLabel: "Materi 06",
        title: "Migrasi Data Master & Integrasi KNIME (Dummy)",
      },
      {
        id: "materi-07",
        slotLabel: "Materi 07",
        title: "GAP Analysis & Pemetaan BPMN (Dummy)",
      },
      {
        id: "materi-08",
        slotLabel: "Materi 08",
        title: "System Blueprint & Pengujian UAT (Dummy)",
      },
      {
        id: "materi-09",
        slotLabel: "Materi 09",
        title: "Pengolahan & Visualisasi Data KNIME (Dummy)",
      },
      {
        id: "materi-10",
        slotLabel: "Materi 10",
        title: "Presentasi Proyek & Kolaborasi Divisi (Dummy)",
      },
    ],
    competencyScores: [
      { code: "K01", name: "Digital Learning", score: 97 },
      { code: "K02", name: "ERP-APSI", score: 100 },
      { code: "K03", name: "Instalasi Odoo", score: 91 },
      { code: "K04", name: "Simulasi O2C/P2P", score: 93 },
      { code: "K05", name: "Struktur DB", score: 91 },
      { code: "K06", name: "Migrasi & KNIME", score: 89 },
      { code: "K07", name: "Gap Analysis", score: 93 },
      { code: "K08", name: "Blueprint & UAT", score: 92 },
      { code: "K09", name: "Data & KNIME Viz", score: 91 },
      { code: "K10", name: "Presentasi & Roles", score: 96 },
    ],
  },
];

export const MSIB_COMPETENCY_SCORES = EXPERIENCES[0]!.competencyScores!;

export const BATIK_UAT_BREAKDOWN = [
  { group: "Validator IT (n=2)", score: 84.54 },
  { group: "Admin Mitra (n=2)", score: 92.14 },
  { group: "Pengguna (n=28)", score: 92.1 },
  { group: "Total UAT (n=30)", score: 91.78 },
  { group: "Black Box", score: 90.44 },
];

export const CERTIFICATE_CATALOG_IDS: string[] = [
  "dicodingAi",
  "dicodingVisualisasi",
  "dicodingSql",
  "dicodingPython",
  "myskillEnglish",
  "toefl",
  "komdigiDataScience",
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: "edu-tk",
    index: "01",
    level: "TK",
    institution: "TK Al-Hidayah IV Gedog I",
    programOrMajor: "Taman Kanak-Kanak",
    period: "2007 – 2010",
    location: "Kota Blitar, Jawa Timur",
    isPlaceholder: true,
    logoUrl: tk,
    portraitPhoto: tkPortrait,
  },
  {
    id: "edu-sd",
    index: "02",
    level: "SD",
    institution: "MIN Gedog Kota Blitar",
    programOrMajor: "Sekolah Dasar / Madrasah Ibtidaiyah",
    period: "2010 – 2016",
    location: "Kota Blitar, Jawa Timur",
    highlight: "Nilai Ujian Nasional (UN): <b>249,5</b>/300",
    isPlaceholder: true,    
    notes:
      "- Nilai Rata-rata Rapor:** 87,08**/100\n- Nilai Ujian Madrasah:** 88,07**/100\n- Nilai Ujian Nasional (UN)\n  - Bahasa Indonesia: **82,0**/100\n  - Matematika: **82,5**/100\n  - Ilmu Pengetahuan Alam: **85,0**/100",
    logoUrl: sd,
    portraitPhoto: sdPortrait,
  },
  {
    id: "edu-smp",
    index: "03",
    level: "SMP",
    institution: "SMP Negeri 2 Blitar",
    programOrMajor: "Sekolah Menengah Pertama / Madrasah Tsanawiyah",
    period: "2016 – 2019",
    location: "Kota Blitar, Jawa Timur",
    highlight: "Nilai Ujian Nasional (UN): <b>341,5</b>/400",
    isPlaceholder: true,
    notes: 
      "- Nilai Rata-rata Rapor: **88,4**/100\n- Nilai Ujian Sekolah: **88,5**/100\n- Nilai Ujian Nasional (UN)\n  - Bahasa Indonesia: **94,0**/100\n  - Bahasa Inggris: **80,0**/100\n  - Matematika: **90,0**/100\n  - Ilmu Pengetahuan Alam: **77,5**/100\n- Prestasi\n  - Peringkat **3** Kelas VIII I",
    logoUrl: smp,
    portraitPhoto: smpPortrait,
  },
  {
    id: "edu-sma",
    index: "04",
    level: "SMA",
    institution: "SMA Negeri 2 Blitar",
    programOrMajor: "Sekolah Menengah Atas / Madrasah Aliyah",
    period: "2019 – 2022",
    location: "Kota Blitar, Jawa Timur",
    highlight: "Nilai Ujian Sekolah: **85,73**/100",
    notes:
      "Jurusan: **IPA (Ilmu Pengetahuan Alam)**",
    logoUrl: sma,
    portraitPhoto: smaPortrait,
  },
  {
    id: "edu-s1",
    index: "05",
    level: "S1",
    institution: "Universitas Islam Balitar (UNISBA)",
    programOrMajor: "Strata 1 (S1)",
    period: "2022 – 2026",
    location: "Kota Blitar, Jawa Timur",
    highlight: "IPK: **3,70**/4,00",
    notes:
      "- Program Studi: **Teknik Informatika**\n- Skripsi: **Rancang Bangun Sistem E-Commerce Berbasis Web dengan Pendekatan Digital Storytelling Menggunakan Metode Agile (Studi Kasus: Batik Djojo Koesoemo Blitar)**\n- Publikasi\n  - **Jurnal JATI ITN Malang Vol. 8 No. 3 (2024)**\n  - **Prosiding SEMNAS INOTEK X 2026**\n- Studi Independen Bersertifikat (MSIB) Batch 7\n  - **PT. Ctech ERP Indonesia:** Develop Digital Economy With Cloud Enterprise Resource Planning Odoo - System Integration, AI & Data Scientist",
    logoUrl: unisba,
    portraitPhoto: s1Portrait,
  },
];
