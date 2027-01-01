// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/data/portfolioEvidence.ts
// Purpose: Bilingual (EN & MS) Profile, Contact & Project Evidence Registry
// ==========================================

export type ProjectCategory =
  "FINTECH & WEB" | "ALGO & QUANT" | "AI & AUTOMATION" | "DESKTOP & HUD";

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  title: string;
  status: string;
  liveUrl?: string;
  images: string[];
  metrics: string;
  summary: string;
  stack: string[];
}

export interface ProfileMediaItem {
  avatarUrl: string;
  name: string;
  role: string;
}

const PROFILE_MEDIA_BY_LOCALE: Record<"en" | "ms", ProfileMediaItem> = {
  en: {
    avatarUrl: "/project/hi-profile.webp",
    name: "Hairul Iqwan",
    role: "Full-Stack Agentic Systems Engineer",
  },
  ms: {
    avatarUrl: "/project/hi-profile.webp",
    name: "Hairul Iqwan",
    role: "Arkitek Sistem & Automasi Sistem AI",
  },
};

export const PROFILE_MEDIA = PROFILE_MEDIA_BY_LOCALE.en;

export function getProfileMedia(locale?: string): ProfileMediaItem {
  const isMalay = locale === "ms" || locale === "bm";
  return isMalay ? PROFILE_MEDIA_BY_LOCALE.ms : PROFILE_MEDIA_BY_LOCALE.en;
}

export const CONTACT_CHANNELS = {
  github: "https://github.com/IqwanEngine",
  linkedin: "https://www.linkedin.com/in/iqwanengine-automation/",
  email: "hairuliqwan352@gmail.com",
  telegram: "https://t.me/H1Goldz",
  tiktok: "https://www.tiktok.com/@iqwan.owlfx",
  instagram: "https://www.instagram.com/iqwan.owlfx/",
  whatsappNumber: "60172135172",
  getWhatsAppUrl: (lang: "en" | "bm") => {
    const message =
      lang === "bm"
        ? "Hai Iqwan, saya dapat contact daripada portfolio IqwanEngine anda. Boleh kita berbincang?"
        : "Hi Iqwan, I found your contact from your IqwanEngine portfolio. I'd like to connect with you.";
    return `https://wa.me/60172135172?text=${encodeURIComponent(message)}`;
  },
};

const PORTFOLIO_PROJECTS_BY_LOCALE: Record<"en" | "ms", ProjectItem[]> = {
  en: [
    {
      id: "owlfx-web",
      category: "FINTECH & WEB",
      title: "OWLFX Institutional Trading Ecosystem",
      status: "LIVE PRODUCTION",
      liveUrl: "https://owlfx.my",
      images: ["/project/owlfx.my 1.webp", "/project/owlfx.my 2.webp"],
      metrics: "5,840+ Active Traders • 14 States • $18.4M+ Volume",
      summary:
        "Official multi-region web infrastructure serving MY & ID trading communities with automated onboarding and IB routing.",
      stack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    },
    {
      id: "owlfx-crm",
      category: "FINTECH & WEB",
      title: "OWLFX × VT Market Partner & Clearance Desk",
      status: "LIVE PRODUCTION",
      liveUrl: "https://dashboard.owlfx.my/",
      images: ["/project/dashboard 1.webp", "/project/dashboard 2.webp"],
      metrics: "Multi-Tier RBAC • Real-Time Rebate & Client Verification",
      summary:
        "Centralized CRM gateway for Superadmins, BDMs, and Introducing Brokers with role-verified access control.",
      stack: ["React", "Supabase", "PostgreSQL", "RBAC Auth"],
    },
    {
      id: "owlalgo-admin",
      category: "AI & AUTOMATION",
      title: "Autonomous Database & 2-Week Compliance Auditor",
      status: "LIVE INTERNAL SYSTEM",
      liveUrl: "https://admin.owlfx.my/",
      images: ["/project/admin 1.webp", "/project/admin 2.webp"],
      metrics: "4,468+ Records Audited • Zero-Duplication Script Generator",
      summary:
        "Automated audit engine that filters inactive/demo accounts and generates clean access-revocation scripts automatically.",
      stack: ["Python", "FastAPI", "SQL", "Automation Engine"],
    },
    {
      id: "owlfx-news",
      category: "AI & AUTOMATION",
      title: "OWLFX AI Predictive Volatility & Macro Terminal",
      status: "BETA / IN PROGRESS",
      liveUrl: "https://www.owlfx.my/news",
      images: ["/project/news 1.webp", "/project/news 2.webp"],
      metrics: "IQ-MACRO-V4 Model • DXY Correlation & Liquidity Radar",
      summary:
        "Automated macro-intelligence terminal analyzing 30-day XAUUSD volatility ranges and high-impact economic catalysts.",
      stack: ["React", "Python AI", "Macro API", "Supabase"],
    },
    {
      id: "owlalgo-tv",
      category: "ALGO & QUANT",
      title: "OWLALGO Multi-Timeframe Quantitative Engine",
      status: "PUBLISHED SCRIPT",
      liveUrl: "https://www.tradingview.com/script/2ZIMV08M-OWLALGO/",
      images: ["/project/TV 1.webp", "/project/TV 2.webp"],
      metrics: "Multi-Timeframe SMC (M5–1H) • Real-Time XAUUSD Structure",
      summary:
        "Proprietary TradingView Pine Script engine mapping institutional market structure (BOS, CHoCH) and equilibrium zones.",
      stack: ["Pine Script v5/v6", "Quantitative Logic", "Webhooks"],
    },
    {
      id: "iqwanengine-fx",
      category: "ALGO & QUANT",
      title: "IQWANENGINE FX (QFX) Hybrid Execution Pipeline",
      status: "ACTIVE SYSTEM",
      images: ["/project/Iqwanengine FX 1.webp"],
      metrics: "Automated MT5 Execution • Dynamic Break-Even & Risk Guard",
      summary:
        "End-to-end algorithmic execution bridge connecting TradingView webhooks to FastAPI risk management and MetaTrader 5.",
      stack: ["Python", "FastAPI", "MetaTrader 5", "Pine Script"],
    },
    {
      id: "atommota-ecosystem",
      category: "AI & AUTOMATION",
      title: "AtommotA Multi-Bot Telegram Command Center",
      status: "ACTIVE ECOSYSTEM",
      images: [
        "/project/Atommota 1.webp",
        "/project/Atommota 2.webp",
        "/project/Bot 1.webp",
        "/project/Bot 2.webp",
      ],
      metrics: "3 Autonomous Bots • Automated VIP Gatekeeping & Alerts",
      summary:
        "AI-driven community and signal automation ecosystem powered by Gatekeeper, Sentinel, and Commander Telegram bots.",
      stack: ["Python", "Telegram Bot API", "Streamlit", "Ngrok"],
    },
    {
      id: "ai-recruiter",
      category: "AI & AUTOMATION",
      title: "IqwanEngine Interactive AI Recruiter Terminal",
      status: "DEPLOYED",
      images: [
        "/project/Ai Recruitment 1.webp",
        "/project/Ai Recruitment 2.webp",
      ],
      metrics: "LLM Context Routing • Automated Candidate & Client Q&A",
      summary:
        "Conversational engineering terminal built to answer technical queries and showcase system capabilities interactively.",
      stack: ["React", "TypeScript", "Flask", "Gemini / Groq API"],
    },
    {
      id: "ie-desktop-hud",
      category: "DESKTOP & HUD",
      title: "IE Assistant & Live Wallpaper Telemetry HUD",
      status: "PRODUCTION UTILITY",
      images: [
        "/project/IE ASSISTANT.webp",
        "/project/IE ASSISTANT 2.webp",
        "/project/Dekstop 1.webp",
        "/project/Dekstop 2.webp",
      ],
      metrics: "Real-Time CPU/GPU/Network Telemetry • Voice & Quick Launcher",
      summary:
        "Custom Windows desktop telemetry bridge and voice-enabled AI assistant built for workstation monitoring and rapid workflow execution.",
      stack: ["Python", "Lively Wallpaper", "SpeechRecognition", "Edge-TTS"],
    },
  ],
  ms: [
    {
      id: "owlfx-web",
      category: "FINTECH & WEB",
      title: "Ekosistem & Infrastruktur Web Rasmi OWLFX",
      status: "PRODUKSI LANGSUNG",
      liveUrl: "https://owlfx.my",
      images: ["/project/owlfx.my 1.webp", "/project/owlfx.my 2.webp"],
      metrics: "5,840+ Trader Aktif • 14 Negeri • $18.4J+ Jumlah Dagangan",
      summary:
        "Platform web rasmi berbilang wilayah untuk komuniti Malaysia & Indonesia dengan sistem pendaftaran automatik dan pengurusan rakan niaga IB.",
      stack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    },
    {
      id: "owlfx-crm",
      category: "FINTECH & WEB",
      title: "Portal CRM & Clearance Desk (OWLFX × VT Market)",
      status: "PRODUKSI LANGSUNG",
      liveUrl: "https://dashboard.owlfx.my/",
      images: ["/project/dashboard 1.webp", "/project/dashboard 2.webp"],
      metrics: "Kawalan Akses Multi-Peranan • Pengesahan Klien Masa Nyata",
      summary:
        "Gerbang operasi CRM berpusat untuk Superadmin, BDM, dan Introducing Broker (IB) dengan pengesahan rebat dan keselamatan akses mengikut peranan.",
      stack: ["React", "Supabase", "PostgreSQL", "RBAC Auth"],
    },
    {
      id: "owlalgo-admin",
      category: "AI & AUTOMATION",
      title: "Enjin Audit Pangkalan Data & Pembersihan Automatik",
      status: "SISTEM DALAMAN AKTIF",
      liveUrl: "https://admin.owlfx.my/",
      images: ["/project/admin 1.webp", "/project/admin 2.webp"],
      metrics: "4,468+ Rekod Diaudit • Penjana Skrip Sifar-Duplikasi",
      summary:
        "Pusat kawalan audit 2 minggu yang menapis akaun tidak aktif atau demo secara automatik serta menjana skrip pemadaman akses dengan pantas.",
      stack: ["Python", "FastAPI", "SQL", "Automation Engine"],
    },
    {
      id: "owlfx-news",
      category: "AI & AUTOMATION",
      title: "Terminal Volatiliti AI & Berita Makro OWLFX",
      status: "BETA / DALAM PEMBANGUNAN",
      liveUrl: "https://www.owlfx.my/news",
      images: ["/project/news 1.webp", "/project/news 2.webp"],
      metrics: "Model IQ-MACRO-V4 • Radar Korelasi DXY & Kecairan Pasaran",
      summary:
        "Terminal risikan makro automatik yang menganalisis struktur 30-hari XAUUSD, pemangkin berita ekonomi berimpak tinggi, dan julat volatiliti.",
      stack: ["React", "Python AI", "Macro API", "Supabase"],
    },
    {
      id: "owlalgo-tv",
      category: "ALGO & QUANT",
      title: "Enjin Kuantitatif Multi-Timeframe OWLALGO",
      status: "SKRIP DITERBITKAN",
      liveUrl: "https://www.tradingview.com/script/2ZIMV08M-OWLALGO/",
      images: ["/project/TV 1.webp", "/project/TV 2.webp"],
      metrics: "Analisis SMC (M5–1H) • Struktur Pasaran XAUUSD Masa Nyata",
      summary:
        "Indikator proprietari TradingView Pine Script yang memetakan struktur pasaran institusi (BOS, CHoCH), zon keseimbangan, dan isyarat dagangan.",
      stack: ["Pine Script v5/v6", "Quantitative Logic", "Webhooks"],
    },
    {
      id: "iqwanengine-fx",
      category: "ALGO & QUANT",
      title: "Enjin Pelaksanaan Hibrid IQWANENGINE FX (QFX)",
      status: "SISTEM AKTIF",
      images: ["/project/Iqwanengine FX 1.webp"],
      metrics: "Pelaksanaan Automatik MT5 • Kawalan Risiko & Break-Even",
      summary:
        "Jambatan dagangan algoritmik menyeluruh yang menghubungkan webhook TradingView ke enjin pengurusan risiko FastAPI dan MetaTrader 5.",
      stack: ["Python", "FastAPI", "MetaTrader 5", "Pine Script"],
    },
    {
      id: "atommota-ecosystem",
      category: "AI & AUTOMATION",
      title: "Pusat Kawalan Multi-Bot Telegram AtommotA",
      status: "EKOSISTEM AKTIF",
      images: [
        "/project/Atommota 1.webp",
        "/project/Atommota 2.webp",
        "/project/Bot 1.webp",
        "/project/Bot 2.webp",
      ],
      metrics: "3 Bot Autonomi • Penapisan Keahlian VIP & Isyarat Automatik",
      summary:
        "Ekosistem automasi komuniti dan isyarat dagangan berasaskan AI yang digerakkan oleh bot Telegram Gatekeeper, Sentinel, dan Commander.",
      stack: ["Python", "Telegram Bot API", "Streamlit", "Ngrok"],
    },
    {
      id: "ai-recruiter",
      category: "AI & AUTOMATION",
      title: "Terminal Interaktif AI Recruiter IqwanEngine",
      status: "DILANCARKAN",
      images: [
        "/project/Ai Recruitment 1.webp",
        "/project/Ai Recruitment 2.webp",
      ],
      metrics: "Penghalaan Konteks LLM • Soal Jawab Teknikal Automatik",
      summary:
        "Terminal kejuruteraan berasaskan perbualan AI yang dibina untuk menjawab soalan teknikal dan mempamerkan keupayaan sistem secara interaktif.",
      stack: ["React", "TypeScript", "Flask", "Gemini / Groq API"],
    },
    {
      id: "ie-desktop-hud",
      category: "DESKTOP & HUD",
      title: "Pembantu Suara IE & HUD Telemetri Desktop",
      status: "UTILITI PRODUKSI",
      images: [
        "/project/IE ASSISTANT.webp",
        "/project/IE ASSISTANT 2.webp",
        "/project/Dekstop 1.webp",
        "/project/Dekstop 2.webp",
      ],
      metrics: "Telemetri CPU/GPU/Rangkaian • Kawalan Suara & Pelancar Pantas",
      summary:
        "Paparan telemetri desktop Windows masa nyata dan pembantu AI kawalan suara untuk pemantauan sistem dan pelaksanaan tugasan pantas.",
      stack: ["Python", "Lively Wallpaper", "SpeechRecognition", "Edge-TTS"],
    },
  ],
};

export const PORTFOLIO_PROJECTS = PORTFOLIO_PROJECTS_BY_LOCALE.en;

export function getPortfolioProjects(locale?: string): ProjectItem[] {
  const isMalay = locale === "ms" || locale === "bm";
  return isMalay
    ? PORTFOLIO_PROJECTS_BY_LOCALE.ms
    : PORTFOLIO_PROJECTS_BY_LOCALE.en;
}
