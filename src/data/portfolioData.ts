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
import pythonLogo from "@/assets/images/skills/python.svg";

function withBasePath<T>(value: T): T {
  if (typeof value === "string") {
    if (value.startsWith("/assets/")) {
      return `${import.meta.env.BASE_URL}${value.slice(1)}` as T;
    }
    return value;
  }

  if (Array.isArray(value)) {
    return value.map(withBasePath) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, withBasePath(item)]),
    ) as T;
  }

  return value;
}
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
  previewOnly?: boolean;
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
  activities: { title: string; detail?: string }[];
  accent: string;
}

export interface ToolShowcaseItem {
  id: "odoo" | "figma" | "drawio" | "word" | "ppt" | "excel" | "canva" | "mysql" | "python";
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
  mediaType?: "image" | "video";
  poster?: string;
}

export interface ExperiencePerMateriSlot {
  id: string;
  slotLabel: string;
  date: string;
  title: string;
  certificateNumber: string;
  previewImage?: string;
  pdfUrl?: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  badge: string;
  title: string;
  roleTitle?: string;
  programName: string;
  period: string;
  durationHours?: number;
  creditUnits?: number;
  organizationLabels?: string[];
  workflowSteps?: string[];
  conceptualModules?: string[];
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
  kind: "figma" | "konveksi" | "batik" | "data-science";
  doi?: string;
  githubUrl?: string;
  externalUrl?: { label: string; href: string };
  figmaUrl?: string;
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
  validationTable?: {
    headers: string[];
    rows: string[][];
  };
  documents: { label: string; docId: string }[];
  resources?: { label: string; type: "Python" | "CSV" | "PDF"; href: string }[];
}

export const PROFILE = {
  fullName: "Hanik Hatul Halimah",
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
    "Saya nyaman bekerja dalam alur yang terstruktur dan jelas aturannya. Namun, tetap senang menghadirkan pendekatan yang kreatif saat menata tampilan maupun alur informasi. Pengalaman saya meliputi pengelolaan data, dokumentasi dan pengujian alur ERP Odoo 17, analisis data dasar, pengolahan data, serta pembuatan rancangan antarmuka web dan aplikasi. Saya terbuka untuk berbagai peran di bidang administrasi, data entry, sistem ERP, UI/UX design, maupun pengolahan data. Saya juga siap menyesuaikan diri dengan kebutuhan kerja tim.",
};

export const PDF_DOCUMENTS: Record<string, PdfDocumentItem> = withBasePath({
  cvHanik: {
    id: "cvHanik",
    title: "Curriculum Vitae — Hanik Hatul Halimah",
    shortLabel: "CV Hanik",
    issuer: "Hanik Hatul Halimah",
    date: "2026",
    durationOrScore: "1 Halaman PDF",
    category: "Dokumen Utama",
    coreSkills: ["ERP Odoo 17", "Data Management & Analytics", "UI/UX Design"],
    summary:
      "Lulusan Teknik Informatika berpengalaman di ERP Odoo 17, dokumentasi sistem, data dasar, dan desain antarmuka.",
    url: "/assets/sections/profile/files/CV%20-%20Hanik%20Hatul%20Halimah.pdf",
    usePdfEmbedPreview: true,
    totalPages: 1,
  },
  sertifInotek: {
    id: "sertifInotek",
    title: "SEMNAS INOTEK X 2026",
    shortLabel: "Sertif Pemakalah",
    issuer: "UN PGRI Kediri & UTHM",
    date: "08 Jul 2026",
    credentialCode: "159/FTIK-UN PGRI KD/INOTEK/PMKL/2026",
    category: "Akademik & Seminar",
    coreSkills: ["Presentasi Riset", "Komunikasi Ilmiah"],
    summary: "Penghargaan pemakalah Seminar Nasional Inovasi Teknologi 2026.",
    url: "/assets/sections/projects/batikdjojo/Sertifikat-Hanik_Hatul_Halimah-159_FTIK-UN%20PGRI%20Kd_INOTEK_PMKL_2026.pdf",
    previewImages: [
      "/assets/sections/projects/batikdjojo/Sertifikat-Hanik_Hatul_Halimah-159_FTIK-UN%20PGRI%20Kd_INOTEK_PMKL_2026_page-0001.jpg",
    ],
    totalPages: 1,
  },
  msibFinal: {
    id: "msibFinal",
    title: "Sertifikat Mitra Perusahaan & Nilai per Materi — PT Ctech ERP Indonesia",
    shortLabel: "Sertifikat Mitra (Ctech)",
    issuer: "PT Ctech ERP Indonesia",
    date: "Des 2024",
    credentialCode: "ID 10494997",
    category: "MSIB & ERP",
    coreSkills: ["Odoo 17 BoM/MO", "GAP & Blueprint", "UAT 40 Butir"],
    summary: "Sertifikat kelulusan resmi dari mitra industri.",
    url: "/assets/sections/experience/files/cb94d658-62b6-4190-bd3d-7b052bc2682c-Hanik_Hatul_Halimah_-_CTECH_FINAL_Sertifikat-MSIB-7..pptx_9f9b81f6.pdf",
    previewImages: [
      "/assets/sections/experience/previews/msib_ctech_p1.png",
      "/assets/sections/experience/previews/msib_ctech_p2.png",
      "/assets/sections/experience/previews/msib_ctech_p3.png",
      "/assets/sections/experience/previews/msib_ctech_p4.png",
      "/assets/sections/experience/previews/msib_ctech_p5.png",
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
    url: "/assets/sections/experience/files/1735537225025_9a2325d1.pdf",
    previewImages: ["/assets/sections/experience/previews/msib_kemendikbud_p1.png"],
    totalPages: 1,
  },
  dicodingAi: {
    id: "dicodingAi",
    title: "Belajar Dasar AI",
    shortLabel: "Dicoding: AI",
    issuer: "Dicoding Indonesia",
    date: "08 Jun 2024",
    credentialCode: "GRX5O39ORP0M",
    category: "AI",
    coreSkills: ["Konsep AI", "Data Readiness", "Dasar Machine Learning dan Deep Learning"],
    summary: "Dasar kecerdasan buatan, alur persiapan data, dan pemanfaatan industri.",
    url: "/assets/sections/certificates/files/sertifikat_course_653_4070132_080624141424_19957dcd.pdf",
    previewImages: [
      "/assets/sections/certificates/previews/dicoding_ai_p1.png",
      "/assets/sections/certificates/previews/dicoding_ai_p2.png",
    ],
    totalPages: 2,
  },
  dicodingVisualisasi: {
    id: "dicodingVisualisasi",
    title: "Belajar Dasar Visualisasi Data",
    shortLabel: "Dicoding: Visualisasi",
    issuer: "Dicoding Indonesia",
    date: "14 Jul 2024",
    credentialCode: "4EXGQOM69ZRL",
    category: "Data",
    coreSkills: ["Persiapan Data", "Prinsip Gestalt", "Google Sheets"],
    summary: "Mengubah data mentah menjadi grafik laporan yang jelas dan efektif.",
    url: "/assets/sections/certificates/files/sertifikat_course_177_4070132_140724225626_12a05f30.pdf",
    previewImages: [
      "/assets/sections/certificates/previews/dicoding_vis_p1.png",
      "/assets/sections/certificates/previews/dicoding_vis_p2.png",
    ],
    totalPages: 2,
  },
  dicodingSql: {
    id: "dicodingSql",
    title: "Belajar Dasar Structured Query Language (SQL)",
    shortLabel: "Dicoding: SQL",
    issuer: "Dicoding Indonesia",
    date: "16 Jul 2024",
    credentialCode: "MRZMEOG6NPYQ",
    category: "Data",
    coreSkills: ["RDBMS", "DDL/DML & Schema", "Constraints & Keys", "Basic Query"],
    summary: "Ekstraksi, penyaringan, dan pengelolaan data pada basis data relasional.",
    url: "/assets/sections/certificates/files/sertifikat_course_600_4070132_160724205349_7f056705.pdf",
    previewImages: [
      "/assets/sections/certificates/previews/dicoding_sql_p1.png",
      "/assets/sections/certificates/previews/dicoding_sql_p2.png",
      "/assets/sections/certificates/previews/dicoding_sql_p3.png",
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
    category: "Pemrograman",
    coreSkills: ["Struktur Data & Matriks", "Control Flow", "Fungsi & OOP"],
    summary: "Sintaks dasar Python, struktur data, modularisasi fungsi, & pengujian.",
    url: "/assets/sections/certificates/files/sertifikat_course_86_4070132_210724094320_9edbd27f.pdf",
    previewImages: [
      "/assets/sections/certificates/previews/dicoding_py_p1.png",
      "/assets/sections/certificates/previews/dicoding_py_p2.png",
      "/assets/sections/certificates/previews/dicoding_py_p3.png",
    ],
    totalPages: 3,
  },
  myskillEnglish: {
    id: "myskillEnglish",
    title: "Basic English — Part of Speech Introduction",
    shortLabel: "MySkill: English",
    issuer: "MySkill.id",
    date: "30 Mar 2023",
    credentialCode: "MS-30/3/2023-1dKtBtnaU7gHOqfypR0U",
    category: "Bahasa",
    coreSkills: ["Part of Speech", "Kelas Kata", "Struktur Kalimat Dasar"],
    summary: "Pelatihan dasar tata bahasa Inggris tertulis.",
    url: "/assets/sections/certificates/files/4AMIEZrLC1VC1IDLppiCNZYKl313-1dKtBtnaU7gHOqfypR0U_64b5ad14.pdf",
    previewImages: ["/assets/sections/certificates/previews/myskill_en_p1.png"],
    totalPages: 1,
  },
  toefl: {
    id: "toefl",
    title: "TOEFL ITP Prediction Certificate",
    shortLabel: "TOEFL Skor 560",
    issuer: "Bahasa Inggris Net",
    date: "06 Jul 2026",
    credentialCode: "EI/26/00295",
    category: "Bahasa",
    coreSkills: ["Listening (55)", "Structure (60)", "Reading Teknis (53)"],
    summary: "Pemahaman dokumentasi teknis dan literatur berbahasa Inggris.",
    url: "/assets/sections/certificates/files/Hanik_Hatul_Halimah_647adc5c.pdf",
    previewImages: ["/assets/sections/certificates/previews/toefl_560_p1.png"],
    totalPages: 1,
  },
  komdigiDataScience: {
    id: "komdigiDataScience",
    title: "Pengenalan Data Science & Pemanfaatannya di Berbagai Sektor",
    shortLabel: "Kemkomdigi: Data Science",
    issuer: "DTS · Kemkomdigi",
    date: "03 Des 2026",
    credentialCode: "2299818850-49518/MS/BLSDM.Komdigi/2026",
    durationOrScore: "1 JP · 2 Halaman",
    category: "Data",
    coreSkills: ["Konsep Data Science", "Peran Data Scientist", "Data Science vs Analytics", "Pemanfaatan Lintas Sektor"],    summary: "Pemetaan masalah bisnis berbasis pengolahan data lintas sektor.",
    url: "/assets/sections/certificates/files/Sertifikat_HANIK_HATUL_HALIMAH_Pengenalan_Data_Science_dan_Pemanfaatannya_di_Berbagai_Sektor_80e751ef.pdf",
    previewImages: [
      "/assets/sections/certificates/previews/komdigi_ds_p1.png",
      "/assets/sections/certificates/previews/komdigi_ds_p2.png",
    ],
    totalPages: 2,
  },
  associateDataScientist: {
    id: "associateDataScientist",
    title: "Associate Data Scientist + Python - Nasional",
    shortLabel: "Associate Data Scientist",
    issuer: "Sertifikat Nasional",
    date: "09 Feb - 31 Des 2026",
    category: "Data & Bahasa",
    coreSkills: ["Data Science", "Python"],
    summary: "Sertifikat Associate Data Scientist + Python.",
    url: "/assets/sections/projects/datascience/Sertifikat_HANIK%20HATUL%20HALIMAH_Associate%20Data%20Scientist%20%2B%20Python%20-%20Nasional.pdf",
    credentialCode: "21211993840-12847/DTA/BLSDM.Komdigi/2026",
    previewImages: [
      "/assets/sections/projects/datascience/Sertif.jpg",
    ],
    totalPages: 1,
    usePdfEmbedPreview: true,
  },
});

export const CAREER_EXPLORATIONS: CareerExploration[] = [
  {
    key: "admin",
    label: "Administrasi",
    tag: "Ketertiban Dokumen",
    headline: "Menata arsip, jadwal, dan dokumen kerja secara runtut.",
    summary:
      "Terbiasa menyusun dokumentasi terstruktur, laporan kegiatan, dan pencatatan alur kerja selama studi independen maupun penyusunan proyek akademik.",
    readinessNote: "Rapi di Word dan dokumen · Terbiasa menyusun laporan serta panduan kerja",
    activities: [
      {
        title: "Penyusunan Dokumen",
        detail: "Menyusun laporan, ringkasan progres, dan dokumen pendukung secara rapi.",
      },
      { 
        title: "Manual Book dan Panduan",
        detail: "Menulis panduan langkah penggunaan sistem beserta skenario pemakaiannya.",
      },
      { 
        title: "Pencatatan dan Arsip",
        detail: "Mengelola berkas serta catatan alur kerja agar mudah ditelusuri kembali.",
      },
      { 
        title: "Koordinasi Tim",
        detail: "Berkomunikasi dan menyelaraskan jadwal tugas bersama rekan tim maupun mentor.",
      },
    ],
    accent: "oklch(0.82 0.16 88)",
  },
  {
    key: "data entry",
    label: "Data Entry",
    tag: "Ketelitian Data",
    headline: "Menjaga kerapian input, struktur, dan validasi data.",
    summary:
      "Berpengalaman menyiapkan dan merapikan master data serta catatan transaksi pada latihan sistem dan proyek dengan pemahaman dasar pada spreadsheet dan basis data.",
    readinessNote: "Excel dasar · SQL dasar · Fokus pada akurasi input dan pengecekan data",
    activities: [
      {
        title: "Penyiapan Master Data",
        detail: "Menyusun dan mengecek kelengkapan data induk seperti produk, komponen, atau pusat kerja.",
      },
      { 
        title: "Pengecekan Konsistensi",
        detail: "Memeriksa kesesuaian format, status, dan kelengkapan data sebelum digunakan.",
      },
      { 
        title: "Struktur Tabel dan Data",
        detail: "Memahami organisasi kolom, relasi tabel, dan pengambilan data dasar dengan SQL.",
      },
      { 
        title: "Rekap dan Tabel",
        detail: "Merapikan tabel data serta rekap sederhana untuk keperluan pelaporan.",
      },
    ],
    accent: "oklch(0.82 0.16 88)",
  },
  {
    key: "erp odoo",
    label: "ERP Odoo",
    tag: "Implementasi Sistem",
    headline: "Memetakan alur bisnis & dokumen implementasi Odoo 17.",
    summary:
      "Mempelajari dan mempraktikkan alur modul ERP Odoo 17 melalui studi independen yang mencakup analisis kebutuhan, pemodelan proses, pengujian, dan dokumentasi fungsional.",
    readinessNote: "Odoo 17 · System Blueprint, GAP Analysis, BPMN, dan UAT",
    activities: [
      {
        title: "System Blueprint",
        detail: "Menyusun rancangan alur proses bisnis dan kebutuhan sistem pada skenario Odoo.",
      },
      { 
        title: "GAP Analysis",
        detail: "Mengidentifikasi perbedaan antara proses berjalan dan kebutuhan sistem menggunakan diagram pendukung.",
      },
      { 
        title: "Alur Modul dan Proses",
        detail: "Memahami keterkaitan alur operasional seperti penjualan, pembelian, persediaan, dan manufaktur.",
      },
      { 
        title: "Pengujian UAT",
        detail: "Menyusun skenario dan memeriksa kesesuaian alur sistem dengan kebutuhan pengguna.",
      },
    ],
    accent: "oklch(0.82 0.16 88)",
  },
  {
    key: "uiux design",
    label: "UI/UX Design",
    tag: "Prototyping",
    headline: "Merancang alur halaman dan tampilan yang mudah dipahami.",
    summary:
      "Terbiasa menerjemahkan alur pengguna menjadi struktur layar, wireframe, dan prototipe antarmuka web maupun aplikasi berbasis kebutuhan fitur.",
    readinessNote: "Figma · Alur navigasi dan tata letak antarmuka",
    activities: [
      {
        title: "Alur Pengguna",
        detail: "Menyusun urutan langkah interaksi pengguna dari halaman awal hingga penyelesaian tugas.",
      },
      { 
        title: "Wireframe dan Tata Letak",
        detail: "Menata struktur bagian halaman, navigasi, dan hierarki informasi agar jelas.",
      },
      { 
        title: "Prototipe Interaktif",
        detail: "Menyusun prototipe tampilan menggunakan komponen serta aset pendukung di Figma.",
      },
      { 
        title: "Konsistensi Tampilan",
        detail: "Menjaga keseragaman tipografi, jarak, dan elemen antarmuka lintas halaman.",
      },
    ],
    accent: "oklch(0.82 0.16 88)",
  },
  {
    key: "data science",
    label: "Data Scientist",
    tag: "Eksplorasi Data & Python",
    headline: "Mengolah, membersihkan, dan memvisualisasikan data secara bertahap.",
    summary:
      "Mengembangkan pemahaman data science dan Python melalui pelatihan serta sertifikasi dasar, melengkapi bekal pengolahan data, dan visualisasi data.",
    readinessNote: "Pelatihan Python dan Data Science · Dasar visualisasi data dan SQL",
    activities: [
      {
        title: "Persiapan Data",
        detail: "Mempelajari pembersihan data, penanganan nilai kosong, dan penyiapan dataset sebelum dianalisis.",
      },
      { 
        title: "Dasar Python:",
        detail: "Melatih penulisan kode Python dasar untuk mengolah dan meninjau data.",
      },
      { 
        title: "Visualisasi Data",
        detail: "Menyajikan informasi ke dalam grafik atau bagan yang jelas dan mudah dibaca.",
      },
      { 
        title: "Membaca Insight Data",
        detail: "Merangkum temuan sederhana dari data agar mudah dipahami pembaca.",
      },
    ],
    accent: "oklch(0.82 0.16 88)",
  },
];

export const TOOL_SHOWCASE: ToolShowcaseItem[] = [
  {
    id: "odoo",
    name: "Odoo 17",
    level: "Dasar–Menengah",
    proof:
      "Digunakan pada MSIB PT Ctech ERP Indonesia untuk simulasi modul, penyiapan master data, pengujian UAT, serta penyusunan blueprint, GAP analysis, dan manual book.",
    iconImage: odooLogo,
  },
  {
    id: "figma",
    name: "Figma",
    level: "Menengah",
    proof:
      "Merancang wireframe, alur navigasi, dan prototipe antarmuka pengguna pada proyek web maupun aplikasi.",
    iconImage: figmaLogo,
  },
  {
    id: "drawio",
    name: "Draw.io",
    level: "Menengah",
    proof:
      "Membuat diagram alur proses bisnis, flowchart, dan pemetaan alur sistem.",
    iconImage: drawioLogo,
  },
  {
    id: "word",
    name: "Microsoft Word",
    level: "Menengah",
    proof:
      "Penyusunan dokumentasi sistem, laporan, skenario pengujian, dan panduan penggunaan secara rapi.",
    iconImage: wordLogo,
  },
  {
    id: "ppt",
    name: "PowerPoint",
    level: "Menengah",
    proof:
      "Menyusun materi presentasi dan paparan hasil analisis maupun progres proyek.",
    iconImage: pptLogo,
  },
  {
    id: "excel",
    name: "Microsoft Excel",
    level: "Dasar",
    proof:
      "Merapikan tabel data, rekap sederhana, dan pengolahan data dasar.",
    iconImage: excelLogo,
  },
  {
    id: "canva",
    name: "Canva",
    level: "Menengah",
    proof:
      "Membuat materi visual presentasi, infografis alur sistem, & dukungan konten visual sederhana.",
    iconImage: canvaLogo,
  },
  {
    id: "mysql",
    name: "MySQL / SQL",
    level: "Dasar",
    proof:
      "Memahami struktur tabel basis data dan menyusun kueri SQL dasar.",
    iconImage: mysqlLogo,
  },
  {
    id: "python",
    name: "Python",
    level: "Dasar",
    proof:
      "Melatih dasar pemrograman dan pengolahan data.",
    iconImage: pythonLogo,
  },
];

export const HARD_SKILL_BUTTONS: SkillButtonItem[] = [
  {
    id: "hs-odoo",
    label: "Dokumentasi ERP Odoo 17",
    group: "hard",
    level: "Praktik",
    proof:
      "Menyusun System Blueprint, skenario uji, dan panduan penggunaan modul Odoo 17 pada studi independen MSIB PT Ctech ERP Indonesia.",
  },
  {
    id: "hs-master-data",
    label: "Pengelolaan Master Data",
    group: "hard",
    level: "Praktik",
    proof:
      "Menyiapkan, merapikan, dan mengimpor master data serta data transaksi pada latihan sistem Odoo 17.",
  },
  {
    id: "hs-uat",
    label: "User Acceptance Testing (UAT)",
    group: "hard",
    level: "Praktik",
    proof:
      "Menyusun skenario pengujian dan memeriksa kesesuaian alur sistem dengan kebutuhan pengguna.",
  },
  {
    id: "hs-alur-proses",
    label: "Pemetaan Alur Proses",
    group: "hard",
    level: "Menengah",
    proof:
      "Menyusun diagram alur proses bisnis, flowchart, DAD, dan diagram UML untuk mendokumentasikan alur sistem serta proyek akademik.",
  },
  {
    id: "hs-prototipe",
    label: "Prototipe Antarmuka",
    group: "hard",
    level: "Menengah",
    proof:
      "Merancang wireframe, alur navigasi, dan prototipe antarmuka web maupun aplikasi di Figma pada proyek akademik dan studi kasus.",
  },
  {
    id: "hs-gap-analysis",
    label: "GAP Analysis",
    group: "hard",
    level: "Dasar-Menengah",
    proof:
      "Mengidentifikasi perbedaan antara alur proses bisnis berjalan dan kebutuhan sistem.",
  },
  {
    id: "hs-fishbone",
    label: "Fishbone Diagram",
    group: "hard",
    level: "Dasar-Menengah",
    proof:
      "Memetakan faktor penyebab masalah pada analisis proses bisnis.",
  },
  {
    id: "hs-sql-dasar",
    label: "SQL Dasar",
    group: "hard",
    level: "Dasar",
    proof:
      "Memahami struktur tabel basis data serta menyusun kueri dasar.",
  },
  {
    id: "hs-visualisasi-data",
    label: "Visualisasi Data",
    group: "hard",
    level: "Dasar",
    proof:
      "Menyajikan data ke dalam grafik atau tabel sederhana.",
  },
  {
    id: "hs-python-dasar",
    label: "Dasar Python",
    group: "hard",
    level: "Dasar",
    proof:
      "Melatih penulisan kode Python dasar dan alur pengolahan data melalui pelatihan Associate Data Scientist + Python.",
  },
];

export const SOFT_SKILL_BUTTONS: SkillButtonItem[] = [
  {
    id: "ss-teliti",
    label: "Ketelitian",
    group: "soft",
    level: "Terbukti",
    proof:
      "Terbiasa memeriksa kerapian master data, kesesuaian alur sistem, dan kelengkapan dokumen kerja maupun pengujian.",
  },
  {
    id: "ss-rapi",
    label: "Pencatatan Rapi",
    group: "soft",
    level: "Terbukti",
    proof:
      "Terbiasa menyusun dokumentasi alur proses, laporan progres, dan catatan kebutuhan sistem secara terstruktur.",
  },
  {
    id: "ss-berpikir-kritis",
    label: "Berpikir Kritis",
    group: "soft",
    level: "Terbukti",
    proof:
      "Terbiasa menelaah alur proses, mengidentifikasi kendala atau ketidaksesuaian alur sistem, dan mencari solusi yang tepat sasaran.",
  },
  {
    id: "ss-kerja-sama",
    label: "Kerja Sama Tim",
    group: "soft",
    level: "Terbukti",
    proof:
      "Terbiasa berkolaborasi dalam tim dan kelompok diskusi saat mengerjakan proyek maupun simulasi tugas bersama.",
  },
  {
    id: "ss-komunikasi",
    label: "Komunikasi Lintas Divisi",
    group: "soft",
    level: "Terbukti",
    proof:
      "Terbiasa menyelaraskan informasi, kebutuhan alur, dan pemaparan hasil kerja dengan berbagai pihak terkait.",
  },
  {
    id: "ss-waktu",
    label: "Manajemen Waktu",
    group: "soft",
    level: "Terbukti",
    proof:
      "Terbiasa membagi waktu dan prioritas saat menyelesaikan tenggat tugas studi independen, proyek, serta perkuliahan secara bersamaan.",
  },
  {
    id: "ss-adaptif",
    label: "Adaptif",
    group: "soft",
    level: "Terbukti",
    proof:
      "Terbiasa menyesuaikan diri dengan alur kerja, aturan prosedur, serta kebutuhan tim yang berkembang.",
  },
  {
    id: "ss-bahasa-indonesia",
    label: "Bahasa Indonesia",
    group: "soft",
    level: "Utama",
    proof:
      "Digunakan dalam penyusunan dokumentasi, laporan, komunikasi tim, serta pemaparan materi secara jelas.",
  },
  {
    id: "ss-bahasa-inggris",
    label: "Bahasa Inggris",
    group: "soft",
    level: "Dasar",
    proof:
      "Memahami kosakata teknis, dokumentasi/materi pembelajaran dasar, serta komunikasi sederhana.",
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = withBasePath([
  {
    id: "sapasehat-figma",
    index: "01",
    title: "SapaSehat — Aplikasi Konsultasi Kesehatan & Obat",
    subtitle: "Desain Antarmuka Mobile di Figma · Studi Kasus Mandiri",
    contextLabel: "UI/UX DESIGN",
    kind: "figma",
    figmaUrl: "https://www.figma.com/proto/fIQRMoEzkUEyInhVA6rF4q/SapaSehat?node-id=17-60&p=f&t=EUNzsKGe0nKygnnK-1&scaling=scale-down&content-scaling=fixed&page-id=4%3A2&starting-point-node-id=6%3A29",
    honestNote: "Dirancang di Figma dengan aset UI pendukung sebagai eksplorasi mandiri (belum melalui uji kegunaan bersama responden).",
    galleryImages: [
      {
        src: "/assets/sections/projects/sapasehat/Picture2.png",
        caption: "Wireframe 1: Halaman Masuk",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/sapasehat/Picture5.png",
        caption: "Wireframe 2: Halaman Beranda",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/sapasehat/Picture7.jpg",
        caption: "Wireframe 3: Halaman Komunitas",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/sapasehat/Picture11.jpg",
        caption: "Wireframe 4: Halaman Konsultasi",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/sapasehat/Picture6.jpg",
        caption: "Wireframe 5: Halaman Pengingat Minum Obat",
        isPlaceholder: true,
      },
    ],
    resultGallery: [
      {
        src: "/assets/sections/projects/sapasehat/SapaSehat.mp4",
        caption: "Demo Prototype",
        mediaType: "video",
      },
      {
        src: "/assets/sections/projects/sapasehat/masuk.png",
        caption: "Layar Hasil 1: Halaman Masuk",
      },
      {
        src: "/assets/sections/projects/sapasehat/dashboard.png",
        caption: "Layar Hasil 2: Halaman Beranda",
      },
      {
        src: "/assets/sections/projects/sapasehat/komunitas.png",
        caption: "Layar Hasil 3: Halaman Komunitas",
      },
      {
        src: "/assets/sections/projects/sapasehat/konsultasi.png",
        caption: "Layar Hasil 4: Halaman Konsultasi",
      },
      {
        src: "/assets/sections/projects/sapasehat/pengingatobat.png",
        caption: "Layar Hasil 5: Halaman Pengingat Minum Obat",
      },
    ],
    slide1: {
      problem:
        "Pengguna yang memantau kesehatan harian sering kesulitan mengelola jadwal minum obat, melihat progres aktivitas, serta meninjau riwayat konsultasi dalam satu alur aplikasi yang rapi.",
      solution:
        "Menyusun wireframe di Balsamiq dan merancang alur antarmuka mobile di Figma yang mencakup pengingat obat, misi harian, informasi kesehatan, dan riwayat konsultasi secara terstruktur.",
      tags: ["Figma", "Balsamiq", "Prototipe Mobile", "Pengingat Obat"],
    },
    slide2: {
      result:
        "Terbentuk rancangan antarmuka 17 layar mobile di Figma dengan pembagian alur navigasi dan tata letak informasi yang konsisten pada fitur utamanya.",
      learning:
        "Pengelompokan informasi prioritas seperti jadwal pengingat obat, misi harian, dan riwayat konsultasi—membantu pengguna memindai informasi penting tanpa membuat layar terasa penuh.",
      metrics: [
        { label: "Total Layar", value: "17" },
        { label: "Alur Utama", value: "5" },
        { label: "Alat Desain", value: "Figma" },
      ],
    },
    documents: [],
  },
  {
    id: "gogoals-figma",
    index: "02",
    title: "GoGoals — Aplikasi Tabungan Kolaboratif Grup",
    subtitle: "Desain Antarmuka Mobile di Figma · Studi Kasus Mandiri",
    contextLabel: "UI/UX DESIGN",
    kind: "figma",
    figmaUrl: "https://www.figma.com/proto/vZDDr2IBfeZ47OqnMQ6LhT/GoGoals?node-id=2004-190&p=f&t=uEchVb4AkumuuM4t-1&scaling=scale-down&content-scaling=fixed&page-id=4%3A2",
    honestNote: "Dirancang di Figma dengan aset UI pendukung sebagai eksplorasi mandiri (belum melalui uji kegunaan bersama responden).",
    galleryImages: [],
    resultGallery: [
      {
        src: "/assets/sections/projects/gogoals/GoGoals.mp4",
        caption: "Demo Prototype",
        mediaType: "video",
      },
      {
        src: "/assets/sections/projects/gogoals/buatakun.png",
        caption: "Layar 1: Halaman Buat Akun",
      },
      {
        src: "/assets/sections/projects/gogoals/beranda.png",
        caption: "Layar 2: Halaman Beranda",
      },
      {
        src: "/assets/sections/projects/gogoals/buattarget.png",
        caption: "Layar 3: Halaman Buat Target Go-Goal",
      },
      {
        src: "/assets/sections/projects/gogoals/detailtarget.png",
        caption: "Layar 4: Halaman Detail Target Go-Goal",
      },
      {
        src: "/assets/sections/projects/gogoals/tambahsetoran.png",
        caption: "Layar 5: Halaman Tambah Setoran",
      },
      {
        src: "/assets/sections/projects/gogoals/notifikasi.png",
        caption: "Layar 6: Halaman Notifikasi",
      },
    ],
    slide1: {
      problem:
        "Menabung bersama teman atau kelompok sering menyulitkan karena progres target gabungan, tenggat, dan riwayat setoran kurang terpantau dalam satu tampilan.",
      solution:
        "Merancang alur antarmuka mobile di Figma yang mencakup ringkasan target tabungan bersama, notifikasi aktivitas anggota, riwayat capaian, dan pengaturan profil.",
      tags: ["Figma", "Prototipe Mobile", "Tabungan Grup"],
    },
    slide2: {
      result:
        "Tersusun rancangan antarmuka mobile GoGoals di Figma dengan alur navigasi, kartu riwayat target, dan halaman profil yang konsisten.",
      learning:
        "Memudahkan anggota kelompok membaca status capaian, notifikasi setoran, dan riwayat tabungan tanpa menumpuk informasi.",
      metrics: [
        { label: "Total Layar", value: "14" },
        { label: "Alur Utama", value: "3" },
        { label: "Alat Desain", value: "Figma" },
      ],
    },
    documents: [],
  },
  {
    id: "agung-konveksi-jati",
    index: "03",
    title: "Agung Konveksi Blitar — Sistem E-Commerce Pemesanan Kaos",
    subtitle: "Sistem E-Commerce Berbasis Web · Jurnal JATI Vol. 8 No. 3 (2024)",
    contextLabel: "PENGEMBANGAN WEB",
    kind: "konveksi",
    doi: "10.36040/jati.v8i3.9681",
    githubUrl: "https://github.com/hanikhh/Agung_Konveksi.git",
    galleryImages: [
      {
        src: "/assets/sections/projects/agungkonveksi/alurprogram.png",
        caption: "Alur Program",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/agungkonveksi/DADlevel0.png",
        caption: "DAD Level 0",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/agungkonveksi/DADlevel1.png",
        caption: "DAD Level 1",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/agungkonveksi/tabel.png",
        caption: "Struktur Basis Data Tabel Pelanggan",
        isPlaceholder: true,
      },
    ],
    resultGallery: [
      {
        src: "/assets/sections/projects/agungkonveksi/Dashboardpengunjung.png",
        caption: "Halaman Dashboard Pengunjung",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/agungkonveksi/pemesanan.png",
        caption: "Halaman Login",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/agungkonveksi/trackpesanan.png",
        caption: "Halaman Track Pemesanan",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/agungkonveksi/cek transaksi.png",
        caption: "Halaman Cek Transaksi",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/agungkonveksi/dashboardadmin.png",
        caption: "Halaman Dashboard Admin",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/agungkonveksi/Dashboardpengunjung.png",
        caption: "Halaman Dashboard Pengunjung",
        isPlaceholder: true,
      },
    ],
    slide1: {
      problem:
        "Pemesanan kaos secara manual dan melalui WhatsApp menimbulkan kendala efisiensi waktu, biaya, serta pencatatan pesanan pada operasional harian.",
      solution:
        "Merancang flowchart alur pemesanan, DAD Level 0 dan Level 1, serta struktur tabel basis data (produk kaos, pemesanan, pembayaran, pelanggan, dan pengiriman).",
      tags: ["Sistem Web", "Basis Data", "Flowchart", "DAD", "Black Box Testing", "PHP", "MySQL", "Draw.io"],
    },
    slide2: {
      result:
        "Sistem memenuhi skenario uji black box (login, estimasi pengiriman, unggah desain, pengalihan chat WhatsApp, pengelolaan data, tampilan data konsumen, dan logout).",
      learning:
        "Mempermudah promosi dan pemesanan pelanggan, menyediakan alur pembayaran online, serta menyimpan data pesanan lebih terstruktur.",
      metrics: [
        { label: "Black Box", value: "7 / 7" },
        { label: "Struktur DB", value: "5" },
        { label: "Publikasi", value: "2024" },
      ],
    },
    validationTable: {
      headers: [
        "No",
        "Masukan",
        "Harapan",
        "Hasil",
      ],
      rows: [
        ["1.", "Login", "Akses akan diberikan ketika data yang dimasukkan akurat, dan akses ditolak jika data tersebut tidak valid", "Sesuai Harapan"],
        ["2.", "Menentukan perkiraan pengiriman berdasarkan pilihan yang tersedia", "Sistem dapat menentukan perkiraan pengiriman biaya berdasarkan hasil input-an konsumen", "Sesuai Harapan"],
        ["3.", "Mengunggah gambar desain", "Dapat meng-upload foto desain", "Sesuai Harapan"],
        ["4.", "Fitur live chat (komunikasi langsung)", "Dapat membantu konsumen berkomunikasi dengan admin secara langsung", "Sesuai Harapan"],
        ["5.", "Menambah, mengubah dan menghapus data", "Dapat menambahkan, mengubah, dan menghapus pilihan jenis kain, desain cetak, model, warna, dan ukuran kaos, serta jenis pemesanan", "Sesuai Harapan"],
        ["6.", "Data konsumen", "Dapat menunjukkan pesanan pelanggan dan estimasi biayanya", "Sesuai Harapan"],
        ["7.", "Logout", "Dapat keluar atau logout dari halaman", "Sesuai Harapan"],
      ],
    },
    documents: [],
  },
  {
    id: "batik-djojo-koesoemo",
    index: "04",
    title: "Batik Djojo Koesoemo Blitar — Sistem Web E-Commerce dan Digital Storytelling",
    subtitle: "Skripsi S1 Teknik Informatika · Prosiding SEMNAS INOTEK X 2026",
    contextLabel: "PENGEMBANGAN WEB",
    kind: "batik",
    doi: "10.29407/dcw2sh55",
    githubUrl: "https://github.com/hanikhh/skripsi.git",
    externalUrl: {
      label: "Buka Website",
      href: "https://batikdjojokoesoemo.my.id",
    },
    galleryImages: [
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/UCD.png",
        caption: "UML - Use Case Diagram",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/AD.png",
        caption: "UML - Activity Diagram (Transaksi Produk)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/FC.png",
        caption: "Flowchart - Digital Storytelling (Halaman Detail Produk)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/Beranda.png",
        caption: "Wireframe 1 - Halaman Beranda Pengguna",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/DP.png",
        caption: "Wireframe 2 - Halaman Detail Produk",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/DKM.png",
        caption: "Wireframe 3 - Halaman Detail Kelas Membatik",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/DE.png",
        caption: "Wireframe 4 - Halaman Detail Event",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/CK.png",
        caption: "Wireframe 5 - Halaman Cerita Kami",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/Dashboard.png",
        caption: "Wireframe 6 - Halaman Beranda Admin",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/Seniman.png",
        caption: "Wireframe 7 - Halaman Manajemen Profil Seniman (Admin)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/rancangan/Pesanan.png",
        caption: "Wireframe 8 - Halaman Manajemen Pesanan (Admin)",
        isPlaceholder: true,
      },      {
        src: "/assets/sections/projects/batikdjojo/rancangan/Keuangan.png",
        caption: "Wireframe 9 - Halaman Laporan Keuangan (Admin)",
        isPlaceholder: true,
      },
    ], 
    resultGallery: [
      {
        src: "/assets/sections/projects/batikdjojo/hasil/d1.png",
        caption: "Layar Hasil 1 - Halaman Beranda Pengguna (A)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/d2.png",
        caption: "Layar Hasil 1 - Halaman Beranda Pengguna (B)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/d3.png",
        caption: "Layar Hasil 1 - Halaman Beranda Pengguna (C)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/dkat1.png",
        caption: "Layar Hasil 2 - Halaman Detail Produk (A)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/dkat2.png",
        caption: "Layar Hasil 2 - Halaman Detail Produk (B)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/dkat3.png",
        caption: "Layar Hasil 2 - Halaman Detail Produk (C)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/dkel1.png",
        caption: "Layar Hasil 3 - Halaman Detail Kelas Membatik (A)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/dkel2.png",
        caption: "Layar Hasil 3 - Halaman Detail Kelas Membatik (B)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/de.png",
        caption: "Layar Hasil 4 - Halaman Detail Event",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/ck1.png",
        caption: "Layar Hasil 5 - Halaman Cerita Kami (A)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/ck2.png",
        caption: "Layar Hasil 5 - Halaman Cerita Kami (B)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/ck3.png",
        caption: "Layar Hasil 5 - Halaman Cerita Kami (C)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/db.png",
        caption: "Layar Hasil 6 - Halaman Beranda Admin",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/mpsa.png",
        caption: "Layar Hasil 7 - Halaman Manajemen Profil Seniman (Admin)",
        isPlaceholder: true,
      },
      {
        src: "/assets/sections/projects/batikdjojo/hasil/mpa1.png",
        caption: "Layar Hasil 8 - Halaman Manajemen Pesanan (Admin)",
        isPlaceholder: true,
      },      {
        src: "/assets/sections/projects/batikdjojo/hasil/lka.png",
        caption: "Layar Hasil 9 - Halaman Laporan Keuangan (Admin)",
        isPlaceholder: true,
      },
    ],
    slide1: {
      problem:
        "Stok, transaksi, dan reservasi kelas batik masih manual (WhatsApp & PDF), berisiko overselling, beban admin tinggi, serta belum menyajikan filosofi batik secara interaktif.",
      solution:
        "Merancang dan Membangun web e-commerce yang mengintegrasikan katalog, reservasi kelas, CMS, laporan keuangan, konfirmasi WhatsApp, dan digital storytelling interaktif.",
      tags: ["Web E-Commerce", "Digital Storytelling", "SEMNAS INOTEK X", "Agile", "UML", "Flowchart", "UI/UX Design", "UAT", "Black Box Testing", "NestJS", "ReactJS", "MySQL"],
    },
    slide2: {
      result:
        "Berhasil di-deploy ke produksi (batikdjojokoesoemo.my.id) dengan keberhasilan uji fungsional (Black Box Testing) 90,44% dan kelayakan UAT 91,78% (Sangat Layak).",
      learning:
        "Solusi digital UMKM efektif ketika alur checkout (WhatsApp + rekap PDF) dan visual cerita motif disesuaikan dengan kesiapan mitra.",
      metrics: [
        { label: "UAT", value: "91,78%" },
        { label: "Black Box", value: "90,44%" },
        { label: "Publikasi", value: "2026" },
      ],
    },
    validationTable: {
      headers: ["Keterangan", "Jumlah Skenario", "Persentase"],
      rows: [
        ["Skenario valid", "142", "90,44%"],
        ["Skenario invalid", "15", "9,55%"],
        ["Total", "157", "100%"],
      ],
    },
    documents: [
      { label: "Sertifikat Pemakalah", docId: "sertifInotek" },
    ],
  },
  {
    id: "data-science-practice",
    index: "05",
    title: "Digital Talent Academy — Cleaning, Annotation & Exploratory Data",
    subtitle: "Digital Talent Scholarship 2026 · Pelatihan",
    contextLabel: "DATA SCIENCE",
    kind: "data-science",
    galleryImages: [],
    resultGallery: [],
    resources: [
      {
        label: "Script — Data Annotation Ulasan",
        type: "Python",
        href: "/assets/sections/projects/datascience/data_annatation.py",
      },
      {
        label: "Dataset — Ulasan Pelanggan",
        type: "CSV",
        href: "/assets/sections/projects/datascience/ulasan_pelanggan_berlabel.csv",
      },
      {
        label: "Script — Data Cleansing Insurance",
        type: "Python",
        href: "/assets/sections/projects/datascience/data_cleanising.py",
      },
      {
        label: "Dataset — Insurance",
        type: "CSV",
        href: "/assets/sections/projects/datascience/insurance.csv",
      },
      {
        label: "Script — Eksplorasi & Validasi Data",
        type: "Python",
        href: "/assets/sections/projects/datascience/eksplorasi_data.py",
      },
      {
        label: "Dataset — Women's Clothing E-Commerce",
        type: "CSV",
        href: "/assets/sections/projects/datascience/women_clothing_ecommerce_sales.csv",
      },
      {
        label: "Laporan — Data Annotation Ulasan Pelanggan",
        type: "PDF",
        href: "/assets/sections/projects/datascience/Laporan%20Praktikum%20Data%20Annotation%20Ulasan%20Pelanggan.pdf",
      },
      {
        label: "Laporan — Data Cleansing Insurance",
        type: "PDF",
        href: "/assets/sections/projects/datascience/Laporan%20Praktikum%20Data%20Cleansing%20Insurance.pdf",
      },
      {
        label: "Laporan — Menelaah & Memvalidasi Data",
        type: "PDF",
        href: "/assets/sections/projects/datascience/Laporan%20Praktikum%20Menelaah%20dan%20Memvalidasi%20Data.pdf",
      },
    ],
    slide1: {
      problem:
        "Data dari dataset insurance, e-commerce, dan ulasan pelanggan perlu diperiksa sebelum dianalisis; nilai kosong atau tidak valid dapat memengaruhi kesimpulan, sementara ulasan belum dikelompokkan menjadi sentimen dan prioritas tindak lanjut.",
      solution:
        "Menggunakan Python, Pandas, dan NumPy untuk mengeksplorasi tipe serta kualitas data, membersihkan missing value dan outlier, memvalidasi konsistensi data, serta memberi label sentimen dan prioritas pada ulasan pelanggan.",
      tags: [
        "Python",
        "Pandas",
        "NumPy",
        "Data Cleaning",
        "Data Annotation",
        "Exploratory Data Analysis",
        "CSV",
      ],
    },
    slide2: {
      result:
        "Tersedia tiga alur praktik terdokumentasi: anotasi sentimen dan prioritas ulasan, pembersihan dataset insurance, serta eksplorasi dan validasi data e-commerce.",
      learning:
        "Pemeriksaan tipe data, nilai kosong, nilai tidak valid, outlier, duplikasi, dan konsistensi perhitungan membantu menjaga kualitas data sebelum analisis.",
      metrics: [
        { label: "Alur Praktik", value: "3" },
        { label: "Ulasan Berlabel", value: "20" },
        { label: "Tools", value: "Python" },
      ],
    },
    documents: [{ label: "Sertifikat Pelatihan", docId: "associateDataScientist" }],
  },
]);

export const EXPERIENCES: ExperienceItem[] = withBasePath([
  {
    id: "msib-batch-7",
    index: "01",
    badge: "MSIB Batch 7",
    title: "Studi Independen Bersertifikat",
    roleTitle: "ERP Analyst · Manufacturing",
    programName:
      "Develop Digital Economy with Cloud Enterprise Resource Planning (ERP) Odoo – System Integration, AI & Data Scientist",
    period: "6 September – 31 Desember 2024",
    durationHours: 908,
    organizationLabels: ["Kampus Merdeka", "PT Ctech ERP Indonesia", "Odoo 17"],
    workflowSteps: [
      "Analisis Proses",
      "Konfigurasi Odoo 17",
      "Migrasi Data",
      "UAT & Dokumentasi",
    ],
    conceptualModules: ["Sales", "Purchase", "Inventory", "Manufacturing", "Accounting"],
    kemendikbudDocId: "msibKemendikbud",
    mitraDocId: "msibFinal",
    perMateriSlots: [
      {
        id: "materi-01",
        slotLabel: "Materi 01",
        date: "24 Des 2024",
        title: "Creating A System Migration Plan Document",
        certificateNumber: "2024-0469-06",
        previewImage: "/assets/sections/experience/sertifmateri/15.png",
      },
      {
        id: "materi-02",
        slotLabel: "Materi 02",
        date: "24 Des 2024",
        title: "ERP – APSI - Business",
        certificateNumber: "2024-0257-02",
        previewImage: "/assets/sections/experience/sertifmateri/15(1).png",
      },
      {
        id: "materi-03",
        slotLabel: "Materi 03",
        date: "24 Des 2024",
        title: "Transaction Demo",
        certificateNumber: "2024-0416-05",
        previewImage: "/assets/sections/experience/sertifmateri/15(2).png",
      },
      {
        id: "materi-04",
        slotLabel: "Materi 04",
        date: "24 Des 2024",
        title: "Defining and Analyzing Ongoing Business Process Elements",
        certificateNumber: "2024-0522-07",
        previewImage: "/assets/sections/experience/sertifmateri/15(3).png",
      },
      {
        id: "materi-05",
        slotLabel: "Materi 05",
        date: "24 Des 2024",
        title: "Master Data",
        certificateNumber: "20244-0628-09",
        previewImage: "/assets/sections/experience/sertifmateri/15(4).png",
      },
      {
        id: "materi-06",
        slotLabel: "Materi 06",
        date: "24 Des 2024",
        title: "Odoo Software",
        certificateNumber: "2024-0310-03",
        previewImage: "/assets/sections/experience/sertifmateri/15(5).png",
      },
      {
        id: "materi-07",
        slotLabel: "Materi 07",
        date: "24 Des 2024",
        title: "Digital Learning",
        certificateNumber: "2024-0204-01",
        previewImage: "/assets/sections/experience/sertifmateri/15(6).png",
      },
      {
        id: "materi-08",
        slotLabel: "Materi 08",
        date: "24 Des 2024",
        title: "Odoo Project Consultant Supporting Document",
        certificateNumber: "2024-0575-08",
        previewImage: "/assets/sections/experience/sertifmateri/15(7).png",
      },
      {
        id: "materi-09",
        slotLabel: "Materi 09",
        date: "24 Des 2024",
        title: "Odoo Database Simulation",
        certificateNumber: "2024-0363-04",
        previewImage: "/assets/sections/experience/sertifmateri/15(8).png",
      },
      {
        id: "materi-10",
        slotLabel: "Materi 10",
        date: "24 Des 2024",
        title: "Final Project",
        certificateNumber: "2024-0681-10",
        previewImage: "/assets/sections/experience/sertifmateri/15(9).png",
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
]);

export const MSIB_COMPETENCY_SCORES = EXPERIENCES[0]!.competencyScores!;

export const BATIK_UAT_BREAKDOWN = [
  { group: "Validator IT (n=2)", score: 84.54 },
  { group: "Admin Mitra (n=2)", score: 92.14 },
  { group: "Pengguna (n=28)", score: 92.1 },
  { group: "Total UAT (n=30)", score: 91.78 },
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
    notes: "Jurusan: **IPA (Ilmu Pengetahuan Alam)**",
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
