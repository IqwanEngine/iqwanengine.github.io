// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/data/trust-pages.ts
// Purpose: Bilingual (EN & MS) content for /services and /privacy pages
// ==========================================
import type { SupportedLocale } from "@/types/project";

export interface ServiceOffering {
  index: string;
  tag: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeline: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServicesCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  description: string;
  metricsStrip: Array<{ value: string; label: string }>;
  offeringsHeading: string;
  offeringsDescription: string;
  offerings: ServiceOffering[];
  processHeading: string;
  process: ProcessStep[];
  ctaHeading: string;
  ctaDescription: string;
  whatsappCta: string;
  briefPdfCta: string;
  contactCta: string;
}

export interface PrivacySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PrivacyCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lastUpdated: string;
  summary: string;
  sections: PrivacySection[];
  contactHeading: string;
  contactText: string;
  contactCta: string;
}

export const SERVICES_COPY: Record<SupportedLocale, ServicesCopy> = {
  en: {
    metaTitle: "Services & Architecture | IqwanEngine",
    metaDescription:
      "Production trading automation, MIB/IB CRM portals, TradingView/MT5 execution bridges, and Telegram AI ecosystems built by Hairul Iqwan.",
    eyebrow: "CAPABILITIES // ENGINEERING ENGAGEMENTS",
    title: "Systems Built for MIBs, IBs & Trading Teams",
    description:
      "End-to-end engineering for broker operations, rebate portals, quantitative execution bridges, and community automation designed to run 24/7.",
    metricsStrip: [
      { value: "5,840+", label: "Active Traders Supported" },
      { value: "14 States", label: "Regional Coverage (MY & ID)" },
      { value: "$18.4M+", label: "Volume Operations Tracked" },
      { value: "4,468+", label: "Records Audited Automatically" },
    ],
    offeringsHeading: "Core Build Tracks",
    offeringsDescription:
      "Modular architecture tailored to broker workflows, Introducing Broker networks, and quantitative trading desks.",
    offerings: [
      {
        index: "01",
        tag: "FINTECH & WEB",
        title: "MIB / IB Portals & Rebate CRM",
        summary:
          "Multi-tier Superadmin, BDM, and IB dashboards with role-based access control, automated onboarding, client verification, and real-time rebate visibility.",
        deliverables: [
          "Next.js / React responsive web portal",
          "Supabase PostgreSQL schema with RBAC policies",
          "Broker onboarding & partner tracking flows",
          "Live operational metrics & export views",
        ],
        timeline: "2–4 weeks",
      },
      {
        index: "02",
        tag: "ALGO & QUANT",
        title: "TradingView Pine Script & MT5 Execution Bridges",
        summary:
          "Custom Pine Script indicators, risk-sizing engines, webhook validation pipelines, and low-latency MT5 execution bridges built around strict risk rules.",
        deliverables: [
          "Custom Pine Script strategy/indicator logic",
          "Server-verified webhook routing & logging",
          "MT5 EA / Python bridge integration",
          "Lot sizing, drawdown & session guardrails",
        ],
        timeline: "1–3 weeks",
      },
      {
        index: "03",
        tag: "COMMUNITY AI",
        title: "Telegram Bot Ecosystems & Anti-Spam Automation",
        summary:
          "Multi-bot architectures separating member verification (Gatekeeper), anti-spam moderation (Sentinel), and scheduled announcements/lead routing (Commander).",
        deliverables: [
          "Onboarding verification & access gating",
          "Real-time anti-spam & impersonation filtering",
          "Scheduled broadcast & market alert dispatch",
          "Structured lead tracking & admin notifications",
        ],
        timeline: "1–2 weeks",
      },
      {
        index: "04",
        tag: "APPLIED AI",
        title: "Compliance Auditors & Database Automation",
        summary:
          "Automated audit scripts and Python/FastAPI pipelines that eliminate manual spreadsheet reconciliation, flag inactive accounts, and produce clean operational reports.",
        deliverables: [
          "Automated CSV / SQL / CRM reconciliation",
          "Inactive & demo account flagging pipelines",
          "Scheduled compliance & revocation scripts",
          "Executive PDF / dashboard summaries",
        ],
        timeline: "1–3 weeks",
      },
    ],
    processHeading: "How We Work Together",
    process: [
      {
        step: "STEP 01",
        title: "Operational Audit & Scope",
        description:
          "We map your current broker, IB, or trading workflow, identify manual bottlenecks, and lock clear deliverables with realistic timelines.",
      },
      {
        step: "STEP 02",
        title: "Architecture & Rapid Build",
        description:
          "Production-grade TypeScript, Python, and Supabase implementation with strict validation, security headers, and responsive mobile-first UI.",
      },
      {
        step: "STEP 03",
        title: "Verification & Stress Check",
        description:
          "Live testing against edge cases, mobile layouts, permissions, and failure recovery before anything touches real traders or funds.",
      },
      {
        step: "STEP 04",
        title: "Deployment & Ongoing Support",
        description:
          "Clean handover, documentation, environment setup, and optional ongoing maintenance as your network and trading volume scale.",
      },
    ],
    ctaHeading: "Ready to Review a Concrete Scope?",
    ctaDescription:
      "Download the one-page Executive Brief PDF first, or message directly with your workflow goals for a clear scope estimate.",
    whatsappCta: "Discuss on WhatsApp",
    briefPdfCta: "Download Executive Brief (PDF)",
    contactCta: "Open Contact Channels",
  },
  ms: {
    metaTitle: "Servis & Seni Bina | IqwanEngine",
    metaDescription:
      "Automasi dagangan produksi, portal CRM MIB/IB, jambatan pelaksanaan TradingView/MT5, dan ekosistem bot Telegram AI oleh Hairul Iqwan.",
    eyebrow: "KEUPAYAAN // SKOP KEJURUTERAAN",
    title: "Sistem Dibina untuk MIB, IB & Pasukan Dagangan",
    description:
      "Kejuruteraan hujung-ke-hujung untuk operasi broker, portal rebat, jambatan pelaksanaan kuantitatif, dan automasi komuniti yang berjalan 24/7.",
    metricsStrip: [
      { value: "5,840+", label: "Pedagang Aktif Disokong" },
      { value: "14 Negeri", label: "Liputan Serantau (MY & ID)" },
      { value: "$18.4M+", label: "Operasi Volume Dijejak" },
      { value: "4,468+", label: "Rekod Diaudit Automatik" },
    ],
    offeringsHeading: "4 Trek Binaan Utama",
    offeringsDescription:
      "Seni bina modular yang disesuaikan dengan aliran kerja broker, rangkaian Introducing Broker, dan meja dagangan kuantitatif.",
    offerings: [
      {
        index: "01",
        tag: "FINTECH & WEB",
        title: "Portal MIB / IB & CRM Rebat",
        summary:
          "Papan pemuka pelbagai peringkat untuk Superadmin, BDM, dan IB lengkap dengan kawalan akses RBAC, onboarding automatik, pengesahan klien, dan paparan rebat masa nyata.",
        deliverables: [
          "Portal web responsif Next.js / React",
          "Skema Supabase PostgreSQL dengan polisi RBAC",
          "Aliran onboarding broker & penjejakan rakan niaga",
          "Metrik operasi langsung & eksport data",
        ],
        timeline: "2–4 minggu",
      },
      {
        index: "02",
        tag: "ALGO & KUANT",
        title: "Pine Script TradingView & Jambatan MT5",
        summary:
          "Indikator Pine Script tersuai, enjin pengiraan risiko, saluran webhook teresah, dan jambatan pelaksanaan MT5 berlatensi rendah berasaskan peraturan risiko ketat.",
        deliverables: [
          "Logik strategi / indikator Pine Script tersuai",
          "Penghalaan & log webhook disahkan pelayan",
          "Integrasi EA MT5 / jambatan Python",
          "Kawalan saiz lot, drawdown & sesi dagangan",
        ],
        timeline: "1–3 minggu",
      },
      {
        index: "03",
        tag: "AI KOMUNITI",
        title: "Ekosistem Bot Telegram & Anti-Spam",
        summary:
          "Seni bina pelbagai bot yang memisahkan pengesahan ahli (Gatekeeper), penapisan anti-spam (Sentinel), serta siaran berjadual dan penjejakan prospek (Commander).",
        deliverables: [
          "Pengesahan kemasukan & kawalan akses ahli",
          "Penapisan spam & penyamaran masa nyata",
          "Siaran berjadual & amaran pasaran",
          "Penjejakan prospek berstruktur & notifikasi admin",
        ],
        timeline: "1–2 minggu",
      },
      {
        index: "04",
        tag: "AI GUNAAN",
        title: "Auditor Pematuhan & Automasi Pangkalan Data",
        summary:
          "Skrip audit automatik dan saluran Python/FastAPI yang menghapuskan kerja semakan manual, menanda akaun tidak aktif, dan menjana laporan operasi yang kemas.",
        deliverables: [
          "Penyesuaian automatik CSV / SQL / CRM",
          "Saluran penandaan akaun tidak aktif & demo",
          "Skrip pematuhan & pembatalan akses berjadual",
          "Ringkasan eksekutif PDF / papan pemuka",
        ],
        timeline: "1–3 minggu",
      },
    ],
    processHeading: "Cara Kita Bekerjasama",
    process: [
      {
        step: "LANGKAH 01",
        title: "Audit Operasi & Skop",
        description:
          "Kita petakan aliran kerja broker, IB, atau dagangan sedia ada, kenal pasti kerja manual, dan kunci hasil akhir dengan jangka masa realistik.",
      },
      {
        step: "LANGKAH 02",
        title: "Seni Bina & Pembangunan Pantas",
        description:
          "Pelaksanaan TypeScript, Python, dan Supabase bertaraf produksi dengan validasi ketat, header keselamatan, dan UI responsif mesra telefon.",
      },
      {
        step: "LANGKAH 03",
        title: "Ujian & Pengesahan",
        description:
          "Ujian menyeluruh untuk kes tepi, paparan mobile, kebenaran akses, dan pemulihan ralat sebelum sistem menyentuh pedagang sebenar.",
      },
      {
        step: "LANGKAH 04",
        title: "Pelancaran & Sokongan Berterusan",
        description:
          "Penyerahan teratur, dokumentasi, tetapan persekitaran, serta sokongan penyelenggaraan berterusan apabila rangkaian anda berkembang.",
      },
    ],
    ctaHeading: "Sedia untuk Semak Skop Projek?",
    ctaDescription:
      "Muat turun ringkasan eksekutif PDF satu halaman terlebih dahulu, atau hubungi terus melalui WhatsApp dengan keperluan aliran kerja anda.",
    whatsappCta: "Bincang di WhatsApp",
    briefPdfCta: "Muat Turun Executive Brief (PDF)",
    contactCta: "Buka Saluran Hubungan",
  },
};

export const PRIVACY_COPY: Record<SupportedLocale, PrivacyCopy> = {
  en: {
    metaTitle: "Privacy Policy (PDPA Malaysia) | IqwanEngine",
    metaDescription:
      "Privacy policy and personal data protection notice aligned with Malaysia's Personal Data Protection Act 2010 (Act 709) for IqwanEngine Portfolio.",
    eyebrow: "GOVERNANCE // PDPA MALAYSIA (ACT 709)",
    title: "Privacy & Data Handling Policy",
    lastUpdated: "Last updated: January 2, 2027",
    summary:
      "This portfolio is built with privacy-by-default engineering. We do not use advertising pixels, third-party tracking cookies, or hidden behavioral analytics.",
    sections: [
      {
        id: "data-collected",
        heading: "1. Information You Voluntarily Provide",
        paragraphs: [
          "You can browse this entire portfolio, read project documentation, use the interactive Risk & Ledger Sandbox, and download the public Executive Brief PDF without submitting any personal data.",
          "If you choose to reach out through the Executive Brief modal, WhatsApp, Telegram, or Email, you voluntarily provide details such as your name, email address, and message content solely to respond to your inquiry.",
        ],
      },
      {
        id: "no-tracking",
        heading: "2. Cookies, Analytics & Third-Party Scripts",
        paragraphs: [
          "This website does not deploy marketing cookies, cross-site tracking pixels, or retargeting scripts.",
          "Strict nonce-based Content Security Policy (CSP) headers are enforced on every HTML response to prevent unauthorized script execution.",
        ],
      },
      {
        id: "purpose-handoff",
        heading: "3. Purpose & External Communication Handoff",
        paragraphs: [
          "Any contact details you enter in the inquiry dialog are prepared exclusively for your direct WhatsApp handoff to Hairul Iqwan (IqwanEngine). We do not store inquiry form submissions in a background database on this portfolio site.",
          "Once you continue to WhatsApp, Telegram, LinkedIn, GitHub, or your email client, your communication is governed by the respective platform's privacy policy.",
        ],
        bullets: [
          "Purpose: Responding to project, consulting, or collaboration inquiries.",
          "No resale: Personal information is never sold, rented, or added to spam lists.",
          "No automated profiling: Inquiries are read directly by Hairul Iqwan.",
        ],
      },
      {
        id: "pdpa-rights",
        heading: "4. Your Rights Under PDPA 2010 (Malaysia)",
        paragraphs: [
          "In accordance with Malaysia's Personal Data Protection Act 2010 (Act 709), you have the right to request access to, correction of, or deletion of any personal information you have previously shared directly via email or messaging.",
          "If you withdraw consent for continued communication regarding an inquiry, your message thread and contact record will be removed from our active correspondence upon request.",
        ],
      },
      {
        id: "retention",
        heading: "5. Retention & Security Controls",
        paragraphs: [
          "Standard hosting server logs maintained by Vercel may temporarily record basic request metadata (such as timestamp, route, and status code) strictly for uptime, security, and abuse prevention.",
          "Direct correspondence is retained only as long as necessary to address your inquiry or maintain an active professional engagement.",
        ],
      },
    ],
    contactHeading: "Data Protection Inquiries",
    contactText:
      "For access, correction, or deletion requests regarding personal data you shared directly, please email hairuliqwan352@gmail.com or visit the contact page.",
    contactCta: "Go to Contact Page",
  },
  ms: {
    metaTitle: "Polisi Privasi (PDPA Malaysia) | IqwanEngine",
    metaDescription:
      "Polisi privasi dan notis perlindungan data peribadi selaras dengan Akta Perlindungan Data Peribadi 2010 (Akta 709) Malaysia untuk Portfolio IqwanEngine.",
    eyebrow: "TADBIR URUS // PDPA MALAYSIA (AKTA 709)",
    title: "Polisi Privasi & Pengendalian Data",
    lastUpdated: "Dikemaskini: 2 Januari 2027",
    summary:
      "Portfolio ini dibina dengan prinsip privasi secara lalai. Kami tidak menggunakan piksel pengiklanan, kuki penjejakan pihak ketiga, atau analitik tingkah laku tersembunyi.",
    sections: [
      {
        id: "data-collected",
        heading: "1. Maklumat yang Anda Berikan Secara Sukarela",
        paragraphs: [
          "Anda boleh melayari keseluruhan portfolio ini, membaca dokumentasi projek, menggunakan Sandbox Risiko & Lejar, serta memuat turun PDF Executive Brief tanpa menyerahkan sebarang data peribadi.",
          "Jika anda memilih untuk menghubungi melalui dialog Executive Brief, WhatsApp, Telegram, atau E-mel, anda secara sukarela memberikan nama, alamat e-mel, dan mesej semata-mata untuk tujuan maklum balas.",
        ],
      },
      {
        id: "no-tracking",
        heading: "2. Kuki, Analitik & Skrip Pihak Ketiga",
        paragraphs: [
          "Laman web ini tidak memasang kuki pemasaran, piksel penjejakan rentas laman, atau skrip sasaran semula.",
          "Header Content Security Policy (CSP) berasaskan nonce yang ketat dikuatkuasakan pada setiap respons HTML bagi mencegah pelaksanaan skrip tidak sah.",
        ],
      },
      {
        id: "purpose-handoff",
        heading: "3. Tujuan & Penghantaran Komunikasi Luaran",
        paragraphs: [
          "Maklumat yang dimasukkan dalam dialog pertanyaan disediakan khusus untuk penghantaran terus ke WhatsApp Hairul Iqwan (IqwanEngine). Laman portfolio ini tidak menyimpan borang pertanyaan ke dalam pangkalan data latar belakang.",
          "Apabila anda meneruskan perbualan di WhatsApp, Telegram, LinkedIn, GitHub, atau aplikasi e-mel anda, komunikasi tersebut tertakluk kepada polisi privasi platform berkenaan.",
        ],
        bullets: [
          "Tujuan: Membalas pertanyaan projek, rundingan, atau kerjasama.",
          "Tiada jualan data: Maklumat peribadi tidak pernah dijual, disewa, atau dimasukkan ke senarai pemasaran.",
          "Tiada pemprofilan automatik: Setiap pertanyaan dibaca secara terus oleh Hairul Iqwan.",
        ],
      },
      {
        id: "pdpa-rights",
        heading: "4. Hak Anda di Bawah PDPA 2010 (Malaysia)",
        paragraphs: [
          "Selaras dengan Akta Perlindungan Data Peribadi 2010 (Akta 709) Malaysia, anda berhak memohon akses, pembetulan, atau pemadaman maklumat peribadi yang pernah anda kongsi secara terus melalui e-mel atau mesej.",
          "Jika anda menarik balik kebenaran untuk komunikasi lanjut, rekod perbualan aktif akan dipadamkan atas permintaan anda.",
        ],
      },
      {
        id: "retention",
        heading: "5. Tempoh Simpanan & Kawalan Keselamatan",
        paragraphs: [
          "Log pelayan hosting standard oleh Vercel mungkin merekod metadata asas permintaan (seperti masa, laluan URL, dan kod status) secara sementara khusus untuk kestabilan dan keselamatan sistem.",
          "Surat-menyurat langsung hanya disimpan selama yang diperlukan bagi menyelesaikan pertanyaan atau urusan profesional yang sedang berjalan.",
        ],
      },
    ],
    contactHeading: "Pertanyaan Perlindungan Data",
    contactText:
      "Untuk permohonan akses, pembetulan, atau pemadaman data peribadi yang telah dikongsi secara terus, sila e-mel hairuliqwan352@gmail.com atau layari halaman hubungan.",
    contactCta: "Ke Halaman Hubungan",
  },
};
