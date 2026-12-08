// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/data/portfolioEvidence.ts
// Purpose: Centralized Profile, Contact & Project Evidence Data
// ==========================================

export interface ProjectItem {
  id: string;
  category:
    "FINTECH & WEB" | "ALGO & QUANT" | "AI & AUTOMATION" | "DESKTOP & HUD";
  title: string;
  status: string;
  liveUrl?: string;
  images: string[];
  metrics: string;
  summary: string;
  stack: string[];
}

export const PROFILE_MEDIA = {
  // Jika H.I Profile.png diletak dalam public/images/, tukar ke "/images/H.I Profile.png"
  avatarUrl: "/project/H.I Profile.png",
  name: "Hairul Iqwan",
  role: "Systems Architect & AI Automation Engineer",
};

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

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: "owlfx-web",
    category: "FINTECH & WEB",
    title: "OWLFX Institutional Trading Ecosystem",
    status: "LIVE PRODUCTION",
    liveUrl: "https://owlfx.my",
    images: ["/project/owlfx.my 1.png", "/project/owlfx.my 2.png"],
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
    images: ["/project/dashboard 1.png", "/project/dashboard 2.png"],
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
    images: ["/project/admin 1.png", "/project/admin 2.png"],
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
    images: ["/project/news 1.png", "/project/news 2.png"],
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
    images: ["/project/TV 1.png", "/project/TV 2.png"],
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
    images: ["/project/Iqwanengine FX 1.png"],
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
      "/project/Atommota 1.png",
      "/project/Atommota 2.png",
      "/project/Bot 1.jpeg",
      "/project/Bot 2.jpeg",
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
    images: ["/project/Ai Recruitment 1.png", "/project/Ai Recruitment 2.png"],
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
      "/project/IE ASSISTANT.png",
      "/project/IE ASSISTANT 2.png",
      "/project/Dekstop 1.png",
      "/project/Dekstop 2.png",
    ],
    metrics: "Real-Time CPU/GPU/Network Telemetry • Voice & Quick Launcher",
    summary:
      "Custom Windows desktop telemetry bridge and voice-enabled AI assistant built for workstation monitoring and rapid workflow execution.",
    stack: ["Python", "Lively Wallpaper", "SpeechRecognition", "Edge-TTS"],
  },
];
