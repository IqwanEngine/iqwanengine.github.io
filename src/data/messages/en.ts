import type { Messages } from "./types";

export const enMessages: Messages = {
  meta: {
    siteName: "HAIRUL IQWAN // I.E",
    homeTitle: "Hairul Iqwan | Systems Architect & AI Automation",
    homeDescription:
      "Trading automation, MIB portals and AI systems built to run 24/7 — engineered by Hairul Iqwan.",
    projectsTitle: "Engineering Case Studies | HAIRUL IQWAN // I.E",
    projectsDescription:
      "Architecture, operational controls and implementation notes across OWLFX, QFX, AtommotA and Applied AI systems.",
    sandboxTitle: "Interactive Sandbox | HAIRUL IQWAN // I.E",
    sandboxDescription:
      "Hands-on simulations of the QFX risk engine, ledger audit logic and guardrail controls.",
    securityTitle: "Engineering & Security Posture | HAIRUL IQWAN // I.E",
    securityDescription:
      "Trust boundaries, zero-secret frontend principles, input handling and Content Security Policy architecture.",
    contactTitle: "Contact & Executive Brief | HAIRUL IQWAN // I.E",
    contactDescription:
      "Professional enquiry channels and controlled Executive Brief delivery.",
  },
  accessibility: {
    skipToContent: "Skip to main content",
    backToTop: "Back to top",
  },
  nav: {
    primaryNavLabel: "Primary navigation",
    mobileNavLabel: "Mobile navigation",
    systems: "Systems",
    projects: "Projects",
    sandbox: "Sandbox",
    security: "Security",
    contact: "Contact",
    executiveBrief: "Contact Me",
    linkedin: "LinkedIn",
    github: "GitHub",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
  },
  languageSwitcher: {
    groupLabel: "Language selection",
    enShort: "EN",
    msShort: "BM",
    enFull: "English",
    msFull: "Bahasa Melayu",
  },
  executiveBriefModal: {
    title: "Request the Executive Brief",
    description:
      "Enter your name and email address. Verify your email to receive the PDF. Your Executive Brief will be sent to your verified email address within 24 hours.",
    fullNameLabel: "Full name",
    fullNamePlaceholder: "Your full name",
    emailLabel: "Email address",
    emailPlaceholder: "name@company.com",
    honeypotLabel: "Company website (leave blank)",
    submitButton: "CONTINUE",
    submittingButton: "SENDING CODE...",
    closeLabel: "Close dialog",
    privacyNotice:
      "Privacy & Retention: Only your name, email, verification state, delivery state and timestamps are recorded for document delivery. Your email is never added to a marketing list. Records are scheduled for deletion or anonymization 30 days after delivery.",
    identityBoundaryNote:
      "Verification Note: One-time email verification confirms inbox access for delivery; it does not assert legal identity verification of the supplied name.",
    validation: {
      nameRequired: "Please enter your full name.",
      nameTooShort: "Full name must be at least 2 characters.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address.",
      codeRequired: "Please enter the 6-digit verification code.",
      codeInvalid: "Verification code must be 6 digits.",
    },
    verificationStep: {
      stepBadge: "STEP 02 // EMAIL VERIFICATION",
      codeLabel: "One-time verification code",
      codePlaceholder: "6-digit code (e.g. 482910)",
      verifyButton: "VERIFY & QUEUE DELIVERY",
      verifyingButton: "VERIFYING...",
      resendButton: "RESEND CODE",
      resendingButton: "RESENDING...",
      backToEditButton: "CHANGE EMAIL",
      mockPreviewLabel: "SAFE MOCK MODE // GENERATED OTP:",
      mockPreviewDisclaimer:
        "External email provider credentials are not configured in this environment. Use the single-use verification code above to test the full verification and private PDF delivery workflow.",
      useCodeButton: "USE CODE",
    },
    confirmedStep: {
      stepBadge: "STEP 03 // DELIVERY TRACKED",
      heading: "Email Verified — Executive Brief Delivery Queued",
      slaNotice:
        "Your Executive Brief will be sent to your verified email address within 24 hours.",
      requestIdLabel: "Request ID",
      deliveryStatusLabel: "Delivery Status",
      refreshStatusButton: "CHECK STATUS",
      newRequestButton: "NEW REQUEST",
      deliveryModeLive: "LIVE PROVIDER",
      deliveryModeMock: "MOCK ADAPTER",
      statusValues: {
        PENDING_VERIFICATION: "Pending Verification",
        VERIFIED: "Verified",
        QUEUED: "Queued",
        SENT: "Sent",
        FAILED_RETRYABLE: "Retry Failed",
        MANUAL_FOLLOW_UP: "Manual Follow-up",
        EXPIRED: "Expired",
      },
    },
    states: {
      previewNotice:
        "Protected delivery workflow: requires one-time email verification before private PDF dispatch (target delivery within 24 hours).",
      success:
        "Request received. Please check your email to verify the address. Once verified, your Executive Brief will be sent within 24 hours.",
    },
  },
  footer: {
    positioning:
      "Practical software systems across workflow automation, quantitative technology, web infrastructure and applied AI.",
    navigationHeading: "Navigation",
    governanceHeading: "Trust & Locale",
    privacyNote:
      "Privacy Notice: No tracking cookies or third-party analytics are active. Contact and Executive Brief details are collected only when explicitly submitted.",
    socialPendingNote:
      "Verified LinkedIn, GitHub and direct contact channels will appear here once confirmed by the owner.",
    copyright: "© 2026 Hairul Iqwan // I.E (IqwanEngine).",
  },
  homePage: {
    // ==========================================
    // Engineered by IqwanEngine (I.E)
    // Hero Section Localization - EN (Refined)
    // ==========================================
    hero: {
      eyebrow: "FULL-STACK AUTOMATION, ALGO TRADING & APPLIED AI // MALAYSIA",
      headline: "Trading Automation, MIB Portals & AI Systems Built to Run 24/7.",
      supportingCopy:
        "I engineer Python automation, broker-ready portals and algorithmic trading pipelines that remove manual work and keep operations moving around the clock.",
      identityLine: "HAIRUL IQWAN // I.E — IQWANENGINE",
      primaryCta: "Explore Projects",
      secondaryCta: "Try Live Sandbox",
      briefCta: "Download Executive Brief",
      projectsLink: "See Live Case Studies",
      securityLink: "How I Secure Systems",
      linksPendingNote:
        "Based in Malaysia • Available for system architecture, custom automation & technical consulting.",
      snapshotHeader: "PROFILE // LIVE SYSTEM PIPELINE",
      snapshotBadge: "RUNNING 24/7",
      profileSummaryLabel: "What I Build",
      profileSummary:
        "Trading automation, MIB portals and AI systems engineered to run reliably around the clock.",
      focusAreasLabel: "Core Capabilities",
      focusAreas: [
        "Trading Automation",
        "MIB & Broker Portals",
        "AI & Telegram Bots",
        "Security-First Builds",
      ],
      interfaceMetaLabel: "System Status",
      interfaceMetaValue:
        "TradingView / Broker API → Python Engine → MT5 / MIB Portal",
      pipelineLabel: "LIVE SIGNAL PIPELINE",
      pipelineStages: [
        "TradingView / Broker API",
        "Python Engine",
        "MT5 / MIB Portal",
      ],
    },
    showcase: {
      eyebrow: "DEPLOYED SYSTEMS // VISUAL SHOWCASE",
      title: "Systems Built, Shipped & Running",
      description:
        "A quick look at four working systems spanning broker portals, algorithmic trading, execution automation and community AI.",
      viewDetailsCta: "View Details",
    },
    portals: {
      eyebrow: "QUICK ACCESS // EXPLORE THE WORK",
      title: "Go Straight to What Matters",
      description:
        "Three entry points for busy decision-makers: system proof, hands-on simulation and security architecture.",
      items: [
        {
          id: "projects",
          title: "Systems & Projects",
          description:
            "Four documented systems with architecture, controls and honest status boundaries.",
          cta: "View Systems",
        },
        {
          id: "sandbox",
          title: "Interactive Sandbox",
          description:
            "Try the risk engine, ledger audit and guardrail simulators — no signup, no network.",
          cta: "Open Sandbox",
        },
        {
          id: "security",
          title: "Security Architecture",
          description:
            "How data, inputs and secrets are protected across every layer.",
          cta: "Review Security",
        },
      ],
    },
    topology: {
      eyebrow: "03 // SYSTEM TOPOLOGY",
      title: "Categorized Systems Engineering Map",
      description:
        "Structural overview of engineering domains, runtime components and shared security controls across the portfolio.",
      badge: "CATEGORIZED PORTFOLIO MAP",
      disclaimer:
        "Demonstration-only architectural overview: this diagram groups portfolio capabilities by domain and does not claim that every displayed component runs as one live integrated runtime.",
      svgTitle: "Hairul Iqwan Systems Engineering Categorized Topology",
      svgDescription:
        "A categorized portfolio topology rooted at HAIRUL IQWAN // I.E and the Systems Engineering Layer, branching into Quantitative Systems (Pine Script, FastAPI, Risk Engine, MT5 Bridge), Web & Data Infrastructure (Next.js / APIs, Supabase, AppSheet, Audit & Sync), and Applied AI & Automation (Python Workflows, Local / Cloud AI, Voice / Desktop Tools, Telemetry), underpinned by Security, Validation and Logging.",
      textAlternativeSummary:
        "Text alternative: Categorized systems topology breakdown",
      rootNode: "HAIRUL IQWAN // I.E",
      layerNode: "SYSTEMS ENGINEERING LAYER",
      foundationNode: "SECURITY / VALIDATION / LOGGING",
      groups: [
        {
          id: "quantitative",
          title: "QUANTITATIVE SYSTEMS",
          nodes: ["Pine Script", "FastAPI", "Risk Engine", "MT5 Bridge"],
        },
        {
          id: "web-data",
          title: "WEB & DATA INFRASTRUCTURE",
          nodes: ["Next.js / APIs", "Supabase", "AppSheet", "Audit & Sync"],
        },
        {
          id: "applied-ai",
          title: "APPLIED AI & AUTOMATION",
          nodes: [
            "Python Workflows",
            "Local / Cloud AI",
            "Voice / Desktop Tools",
            "Telemetry",
          ],
        },
      ],
    },
    capabilities: {
      eyebrow: "04 // CAPABILITY MAP",
      title: "Engineering Capabilities & Working Principles",
      description:
        "Practical engineering domains grounded in delivered workflows, with verifiable evidence types rather than synthetic skill scores.",
      scopeLabel: "Scope",
      evidenceLabel: "Evidence Types",
      groups: [
        {
          id: "workflow-automation",
          domain: "Workflow Automation",
          scope:
            "API integration, scheduled jobs, operational reminders, data sync",
          evidence: "Workflow diagram, before/after process, sample run log",
        },
        {
          id: "python-engineering",
          domain: "Python Engineering",
          scope:
            "Automation scripts, data processing, backend utilities, integration services",
          evidence: "Selected code, repository snapshot, test result",
        },
        {
          id: "web-data-infrastructure",
          domain: "Web & Data Infrastructure",
          scope:
            "Frontend systems, dashboards, Supabase, API-connected workflows",
          evidence: "Architecture diagram, sanitized UI screenshots",
        },
        {
          id: "quantitative-systems",
          domain: "Quantitative Systems",
          scope:
            "Pine Script, alert payloads, risk logic, MT5 execution bridge",
          evidence:
            "Signal-to-execution diagram, test cases, dummy webhook payload",
        },
        {
          id: "applied-ai",
          domain: "Applied AI",
          scope:
            "Local/cloud AI workflows, assistant interfaces, content pipelines",
          evidence: "Workflow diagram, model boundary, sample output",
        },
        {
          id: "operational-security",
          domain: "Operational Security",
          scope:
            "Access separation, secret management, validation, audit logging",
          evidence:
            "Threat boundary diagram, configuration notes, test evidence",
        },
      ],
      principlesEyebrow: "08 // WORKING APPROACH",
      principlesTitle: "Five Engineering Working Principles",
      principles: [
        {
          number: "01",
          title: "Problem-first engineering",
          description:
            "Identify the operational bottleneck before selecting any technology or framework.",
        },
        {
          number: "02",
          title: "Transparent systems",
          description:
            "Distinguish real production data, mock demonstration data and estimates clearly.",
        },
        {
          number: "03",
          title: "Automation with guardrails",
          description:
            "Every automated workflow requires input validation, logging and failure controls.",
        },
        {
          number: "04",
          title: "Maintainability",
          description:
            "Code structure and technical documentation must support long-term maintenance.",
        },
        {
          number: "05",
          title: "Iterative delivery",
          description:
            "Break complex initiatives into small, testable and verifiable deliverables.",
        },
      ],
      nextStepLabel: "Continue exploring architecture documentation",
      exploreProjectsCta: "Explore Case Studies",
      securityOverviewCta: "Review Security Posture",
    },
  },
  shellPages: {
    home: {
      badge: "LOCALE: EN",
      eyebrow: "SYSTEMS ARCHITECTURE & AUTOMATION // MALAYSIA",
      title: "Application Shell & Bilingual Routing Ready",
      description:
        "Global navigation, mobile menu, telemetry strip, footer structure and English/Bahasa Melayu locale routing are active.",
      activeLocaleLabel: "Active HTML lang",
      activeLocaleValue: "en",
      routeLabel: "Active Route",
      nextStepNote:
        "Executive Hero, Capability Map, System Topology, Case Studies and Interactive Sandbox sections will be populated in subsequent build steps.",
      exploreProjectsCta: "View Projects Route",
      securityOverviewCta: "View Security Route",
    },
    projects: {
      badge: "ROUTE: /en/projects",
      eyebrow: "ENGINEERING CASE STUDIES // SHELL",
      title: "Systems & Case Studies",
      description:
        "Structured architecture overviews for OWLFX, QFX, AtommotA and Applied AI systems.",
      pendingNote:
        "Detailed case-study cards and data-flow diagrams will be populated in Step 5.",
      backHomeCta: "Return to English Home",
    },
    security: {
      badge: "ROUTE: /en/security",
      eyebrow: "SECURITY & TRUST ARCHITECTURE // SHELL",
      title: "Engineering & Security Posture",
      description:
        "Zero-secret frontend boundaries, input validation, rate limiting and Content Security Policy design.",
      pendingNote:
        "Full security architecture overview and CSP controls will be completed in Step 8.",
      backHomeCta: "Return to English Home",
    },
    contact: {
      badge: "ROUTE: /en/contact",
      eyebrow: "DIRECT CHANNELS",
      title: "Let’s Build Something That Runs 24/7",
      description:
        "Have a system to build, a workflow to automate or a trading operation to streamline? Reach out directly or request the Executive Brief.",
      pendingNote:
        "All channels below are verified and active.",
      requestBriefCta: "Download Executive Brief",
      backHomeCta: "Return to English Home",
      channelsHeading: "Direct Channels",
      channelsDescription:
        "Pick the channel that suits you — I usually reply within a few hours.",
      briefHeading: "Executive Brief Request",
      briefDescription:
        "Get a concise PDF summary of systems built, architecture approach and how I can help your team.",
      briefNote:
        "Verified email confirmation required before private PDF delivery. Typically fulfilled within 24 hours.",
      availabilityNote:
        "Based in Selangor, Malaysia (UTC+8) • Open to system builds, automation and consulting.",
    },
    notFound: {
      badge: "UNRESOLVED",
      headerTitle: "STATUS 404 // ROUTE NOT FOUND",
      title: "Requested resource could not be located",
      description:
        "The requested path does not match an available route in the Portfolio V4 interface.",
      returnHomeCta: "RETURN TO ENGLISH HOME",
    },
  },
};
