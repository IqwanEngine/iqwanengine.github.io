import type { SupportedLocale } from '@/types/project';

export type VerificationStatusKind =
  | 'VERIFIED_IN_BUILD'
  | 'PENDING_LIVE_PROVISIONING';

export interface SecurityPillarItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  details: string[];
}

export interface SecurityControlRow {
  id: string;
  layer: string;
  control: string;
  status: VerificationStatusKind;
  statusLabel: string;
  evidenceNote: string;
}

export interface SecurityHeaderSpecRow {
  header: string;
  value: string;
  purpose: string;
}

export interface SecurityPostureContent {
  eyebrow: string;
  title: string;
  description: string;
  badge: string;
  boundaryNoticeTitle: string;
  boundaryNoticeBody: string;
  pillars: SecurityPillarItem[];
  cspSection: {
    eyebrow: string;
    title: string;
    badge: string;
    summary: string;
    tradeoffHeading: string;
    tradeoffPoints: string[];
    staticAlternativeHeading: string;
    staticAlternativeBody: string;
  };
  headersSection: {
    eyebrow: string;
    title: string;
    note: string;
    columnHeader: string;
    columnValue: string;
    columnPurpose: string;
    rows: SecurityHeaderSpecRow[];
  };
  privacySection: {
    eyebrow: string;
    title: string;
    badge: string;
    items: Array<{
      label: string;
      description: string;
    }>;
  };
  supabaseRlsSection: {
    eyebrow: string;
    title: string;
    badge: string;
    honestyBanner: string;
    requirements: string[];
  };
  verificationMatrix: {
    eyebrow: string;
    title: string;
    description: string;
    columnLayer: string;
    columnControl: string;
    columnStatus: string;
    columnEvidence: string;
    rows: SecurityControlRow[];
  };
  ctas: {
    viewFullSecurity: string;
    backHome: string;
    exploreSandbox: string;
    contactEnquiry: string;
  };
}

const enSecurityPosture: SecurityPostureContent = {
  eyebrow: '07 // SECURITY, PRIVACY & TRUST ARCHITECTURE',
  title: 'Engineering Controls, Trust Boundaries & Verification Status',
  description:
    'Designed with explicit trust boundaries, zero-secret frontend isolation, per-request nonce Content Security Policy, server-side schema validation and transparent distinction between tested repository controls and pending cloud provisioning.',
  badge: 'CONTROLS DOCUMENTED',
  boundaryNoticeTitle: 'ARCHITECTURAL BOUNDARY // NO FALSE WAF OR LIVE-CLOUD CLAIMS',
  boundaryNoticeBody:
    'Client-side input checks and the Sandbox Guardrail Demonstrator are educational UX simulations — they are not a Web Application Firewall (WAF). Actual enforcement occurs in server-side Route Handlers, CSP response headers and external database/edge policies once provisioned and verified.',
  pillars: [
    {
      id: 'zero-secret-frontend',
      code: 'SEC-01',
      title: 'Zero-Secret Frontend Boundary',
      summary:
        'Privileged API keys, Supabase service-role credentials, webhook signing secrets and HMAC keys are restricted strictly to server-only modules.',
      details: [
        'Runtime browser-execution guards block accidental client imports of src/lib/server/* modules.',
        'Environment security auditing flags any secret-bearing variable mistakenly prefixed with NEXT_PUBLIC_*.',
        'Private Executive Brief PDF artifacts are never stored in public/ or exposed as static URLs.',
      ],
    },
    {
      id: 'trust-boundaries',
      code: 'SEC-02',
      title: 'Explicit Trust & Runtime Isolation',
      summary:
        'Public UI, deterministic client simulations, serverless API routes and external storage adapters operate across separated trust zones.',
      details: [
        'Interactive sandbox modules run purely on synthetic in-memory datasets with zero production network access.',
        'Browser inspection, DevTools, keyboard shortcuts and text selection remain unrestricted for transparent engineering review.',
        'State-changing API endpoints enforce JSON Content-Type and Same-Origin / Sec-Fetch-Site checks.',
      ],
    },
    {
      id: 'validation-and-abuse',
      code: 'SEC-03',
      title: 'Server-Side Schema Validation & Rate Limiting',
      summary:
        'Every Executive Brief request, OTP verification and webhook event is validated against strict server-side allowlists and rate quotas.',
      details: [
        'Unexpected object keys, prototype-pollution properties and payloads exceeding 4,096 bytes are rejected.',
        'Single-use 6-digit OTPs are stored exclusively as HMAC-SHA256 hashes, expire after 15 minutes and lock after 5 failed attempts.',
        'Sliding-window rate limits protect request, verification, status and webhook endpoints using bounded memory buckets.',
      ],
    },
    {
      id: 'privacy-and-logging',
      code: 'SEC-04',
      title: 'Privacy Minimization & Retention Controls',
      summary:
        'Minimum operational fields are collected for document delivery, with automated PII scrubbing in logs and defined retention windows.',
      details: [
        'Raw client IP addresses are never stored; client headers are hashed with a daily rotating salt into truncated identifiers (anon_<16-hex>).',
        'Structured security logs automatically scrub emails, IP literals, bearer tokens and 6-digit codes, and withhold stack traces from responses.',
        'Zero tracking cookies or third-party analytics scripts are active by default.',
      ],
    },
  ],
  cspSection: {
    eyebrow: 'CSP ARCHITECTURE // NEXT.JS 16 PROXY',
    title: 'Per-Request Nonce Content Security Policy & Caching Trade-Off',
    badge: 'NONCE MODE ACTIVE',
    summary:
      'Implemented via Next.js 16 src/proxy.ts. Each HTML request receives a fresh cryptographic base64 nonce applied to script-src (\'nonce-...\' \'strict-dynamic\') and style-src, without shipping bare script-src \'self\' (which breaks Next.js App Router hydration) and without \'unsafe-eval\' in production builds.',
    tradeoffHeading: 'Documented Dynamic Rendering & CDN Caching Trade-Off',
    tradeoffPoints: [
      'Dynamic HTML Rendering: App Router layouts read per-request headers so Next.js injects the fresh nonce onto framework hydration scripts during server-side rendering.',
      'No Shared Edge HTML Caching: Because nonces must never be reused across visitors, HTML responses are rendered per request rather than statically cached at shared CDN edges.',
      'Immutable Asset Caching Preserved: Compiled JavaScript and CSS bundles under /_next/static/* remain content-hashed and long-term cacheable.',
      'Staging Support: Supports CSP_REPORT_ONLY=true so policy changes can be observed in Report-Only mode before enforcement.',
    ],
    staticAlternativeHeading: 'Static-First Alternative (Not Enabled)',
    staticAlternativeBody:
      'If static CDN HTML caching is prioritized in a future release, Next.js requires either a less strict no-nonce policy (script-src \'self\' \'unsafe-inline\') or experimental build-time Subresource Integrity (SRI). Nonce-based dynamic SSR is selected for V4 to maintain strict inline-script isolation.',
  },
  headersSection: {
    eyebrow: 'HTTP RESPONSE HARDENING',
    title: 'Configured Security Headers',
    note: 'HSTS uses max-age=31536000 without includeSubDomains or preload until HTTPS readiness across every subdomain is confirmed by the domain owner.',
    columnHeader: 'Header',
    columnValue: 'Configured Value',
    columnPurpose: 'Control Objective',
    rows: [
      {
        header: 'Content-Security-Policy',
        value:
          "default-src 'self'; script-src 'self' 'nonce-<per-request>' 'strict-dynamic'; style-src 'self' 'nonce-<per-request>'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
        purpose:
          'Restricts script execution to nonced framework bundles, blocks plugins/framing and prevents base-tag or form-target hijacking.',
      },
      {
        header: 'Strict-Transport-Security',
        value: 'max-age=31536000',
        purpose:
          'Instructs browsers to enforce HTTPS transport for the canonical origin.',
      },
      {
        header: 'X-Content-Type-Options',
        value: 'nosniff',
        purpose: 'Prevents MIME-type sniffing of scripts, styles and JSON API responses.',
      },
      {
        header: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
        purpose:
          'Limits cross-origin referrer headers to origin-only over HTTPS and omits them on downgrade.',
      },
      {
        header: 'Permissions-Policy',
        value:
          'camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()',
        purpose: 'Disables unused browser hardware, sensor and ad-topic APIs.',
      },
      {
        header: 'X-Frame-Options',
        value: 'DENY',
        purpose:
          'Legacy anti-clickjacking defense complementing CSP frame-ancestors \'none\'.',
      },
    ],
  },
  privacySection: {
    eyebrow: 'DATA MINIMIZATION & RETENTION',
    title: 'Privacy Governance & 30-Day Lifecycle Rules',
    badge: 'ZERO TRACKING COOKIES',
    items: [
      {
        label: 'Minimum Data Collection',
        description:
          'Executive Brief requests record only full name, normalized email, hashed verification/status tokens, minimized client key and lifecycle timestamps.',
      },
      {
        label: 'Identity Verification Boundary',
        description:
          'One-time email verification proves access to the recipient inbox for PDF delivery; it does not assert legal identity verification of the entered name.',
      },
      {
        label: '30-Day Post-Delivery Retention',
        description:
          'Delivered (SENT) request and outbox records are scheduled for deletion 30 days after delivery; unverified EXPIRED requests are purged after 7 days.',
      },
      {
        label: 'Cookie & Marketing Policy',
        description:
          'No tracking or analytics cookies are set. Submitted email addresses are never added to marketing lists; any operational cookie helper enforces HttpOnly, Secure and SameSite attributes.',
      },
    ],
  },
  supabaseRlsSection: {
    eyebrow: 'DATABASE & STORAGE ACCESS GOVERNANCE',
    title: 'Supabase Access & Row Level Security (RLS) Pre-Launch Requirements',
    badge: 'PENDING LIVE PROVISIONING',
    honestyBanner:
      'Transparency Notice: Supabase credentials are not provisioned in this repository environment (Safe Mock Mode is active). Row Level Security policies are NOT claimed active until applied to the live Supabase project and verified by integration tests.',
    requirements: [
      'Enable and force Row Level Security (ENABLE ROW LEVEL SECURITY / FORCE ROW LEVEL SECURITY) on public.resume_requests and public.resume_outbox with default-deny posture.',
      'Revoke all table privileges from PUBLIC, anon and authenticated roles — browser clients never connect directly to Supabase.',
      'Keep SUPABASE_SERVICE_ROLE_KEY exclusively in server-only environment variables; never expose service-role or storage keys in NEXT_PUBLIC_*.',
      'Configure the Executive Brief storage bucket with public = false and zero anonymous read policies on storage.objects.',
      'Schedule automated PostgreSQL retention cleanup (pg_cron or managed worker) matching the 30-day delivered / 7-day expired purge rules.',
    ],
  },
  verificationMatrix: {
    eyebrow: 'EVIDENCE GOVERNANCE // STEP 8',
    title: 'Implemented Controls vs. Pending Owner Provisioning',
    description:
      'Separates security controls verified against the built Next.js 16 application from external cloud controls requiring owner credentials.',
    columnLayer: 'Domain',
    columnControl: 'Security Control',
    columnStatus: 'Current Status',
    columnEvidence: 'Verification / Action Required',
    rows: [
      {
        id: 'csp-nonce',
        layer: 'Browser & SSR',
        control: 'Per-request nonce CSP via Next.js 16 src/proxy.ts (no unsafe-eval in prod)',
        status: 'VERIFIED_IN_BUILD',
        statusLabel: 'VERIFIED IN BUILD',
        evidenceNote:
          'Tested against production build and live next start HTML/hydration script tags.',
      },
      {
        id: 'sec-headers',
        layer: 'HTTP Transport',
        control: 'HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options',
        status: 'VERIFIED_IN_BUILD',
        statusLabel: 'VERIFIED IN BUILD',
        evidenceNote:
          'Configured in src/proxy.ts and next.config.ts; verified on HTML and /api/* responses.',
      },
      {
        id: 'api-validation',
        layer: 'API & Abuse Guard',
        control: 'Strict schema allowlisting, 4 KB cap, JSON/Origin checks, HMAC OTP & sliding-window rate limits',
        status: 'VERIFIED_IN_BUILD',
        statusLabel: 'VERIFIED IN BUILD',
        evidenceNote:
          'Covered by automated security and Route Handler test suites.',
      },
      {
        id: 'privacy-retention',
        layer: 'Privacy & Secrets',
        control: 'Salted client ID hashing, PII-scrubbed logs, 30-day/7-day retention sweep & zero-secret client bundle scan',
        status: 'VERIFIED_IN_BUILD',
        statusLabel: 'VERIFIED IN BUILD',
        evidenceNote:
          'Verified via unit tests and automated scan of .next/static client artifacts.',
      },
      {
        id: 'supabase-rls',
        layer: 'External Database & Storage',
        control: 'Supabase RLS default-deny policies & private PDF bucket ACLs',
        status: 'PENDING_LIVE_PROVISIONING',
        statusLabel: 'OWNER PROVISIONING REQUIRED',
        evidenceNote:
          'SQL policy spec prepared in src/lib/server/secrets.ts; must be applied and tested on live Supabase project before release.',
      },
      {
        id: 'edge-redis-turnstile',
        layer: 'External Edge & Email',
        control: 'Distributed Redis rate-limit store, Cloudflare Turnstile secret & SPF/DKIM/DMARC sender domain',
        status: 'PENDING_LIVE_PROVISIONING',
        statusLabel: 'OWNER PROVISIONING REQUIRED',
        evidenceNote:
          'Adapters operate in Safe Mock / per-instance mode until production secrets are configured in Vercel.',
      },
    ],
  },
  ctas: {
    viewFullSecurity: 'Inspect Full Security & CSP Architecture',
    backHome: 'Return to Home Overview',
    exploreSandbox: 'Open Guardrail Simulator',
    contactEnquiry: 'Contact & Executive Brief',
  },
};

const msSecurityPosture: SecurityPostureContent = {
  eyebrow: '07 // SENI BINA KESELAMATAN, PRIVASI & KEPERCAYAAN',
  title: 'Kawalan Kejuruteraan, Sempadan Kepercayaan & Status Pengesahan',
  description:
    'Direka bentuk dengan sempadan kepercayaan yang jelas, pengasingan frontend tanpa rahsia, Content Security Policy berasaskan nonce setiap permintaan, pengesahan skema pelayan serta pemisahan telus antara kawalan repositori yang diuji dengan penyediaan awan yang masih menunggu konfigurasi.',
  badge: 'KAWALAN DIDOKUMENTASIKAN',
  boundaryNoticeTitle: 'SEMPADAN SENI BINA // TIADA DAKWAAN WAF ATAU AWAN PALSU',
  boundaryNoticeBody:
    'Semakan input di bahagian pelayar dan Demonstrator Guardrail Sandbox hanyalah simulasi UX pendidikan — ia bukan Web Application Firewall (WAF). Penguatkuasaan sebenar berlaku dalam Route Handlers pelayan, pengepala respons CSP serta polisi pangkalan data/edge luaran selepas dikonfigurasikan dan diuji.',
  pillars: [
    {
      id: 'zero-secret-frontend',
      code: 'SEC-01',
      title: 'Sempadan Frontend Tanpa Rahsia',
      summary:
        'Kunci API berkeistimewaan, kredensial service-role Supabase, rahsia tandatangan webhook dan kunci HMAC dihadkan sepenuhnya kepada modul khusus pelayan.',
      details: [
        'Pengawal masa larian menyekat pengimportan tidak sengaja modul src/lib/server/* ke dalam kod pelayar.',
        'Audit keselamatan persekitaran mengesan sebarang pemboleh ubah rahsia yang tersilap menggunakan awalan NEXT_PUBLIC_*.',
        'Dokumen PDF Profil Eksekutif peribadi tidak pernah disimpan di dalam public/ atau didedahkan sebagai URL statik.',
      ],
    },
    {
      id: 'trust-boundaries',
      code: 'SEC-02',
      title: 'Pengasingan Sempadan Kepercayaan & Masa Larian',
      summary:
        'Antaramuka awam, simulasi pelayar deterministik, laluan API tanpa pelayan dan penyesuai storan luaran beroperasi dalam zon kepercayaan yang berasingan.',
      details: [
        'Modul sandbox interaktif menggunakan set data sintetik dalam memori sepenuhnya tanpa sebarang sambungan rangkaian produksi.',
        'Pemeriksaan pelayar, DevTools, pintasan papan kekunci dan pemilihan teks kekal dibenarkan untuk semakan kejuruteraan yang telus.',
        'Titik akhir API yang mengubah status menguatkuasakan semakan Content-Type JSON serta pengesahan Same-Origin / Sec-Fetch-Site.',
      ],
    },
    {
      id: 'validation-and-abuse',
      code: 'SEC-03',
      title: 'Pengesahan Skema Pelayan & Had Kadar Permintaan',
      summary:
        'Setiap permintaan Profil Eksekutif, pengesahan OTP dan acara webhook disahkan mengikut senarai putih skema pelayan dan kuota kadar yang ketat.',
      details: [
        'Medan objek yang tidak dijangka, kunci pencemaran prototaip dan muatan melebihi 4,096 bait ditolak.',
        'Kod OTP 6 digit sekali guna disimpan hanya sebagai cincangan HMAC-SHA256, luput selepas 15 minit dan dikunci selepas 5 percubaan gagal.',
        'Had kadar tetingkap gelongsor melindungi titik akhir permintaan, pengesahan, status dan webhook dengan memori yang dihadkan.',
      ],
    },
    {
      id: 'privacy-and-logging',
      code: 'SEC-04',
      title: 'Peminimumam Privasi & Kawalan Penyimpanan Data',
      summary:
        'Hanya medan operasi minimum dikumpulkan untuk penghantaran dokumen, dilengkapi penapisan PII automatik dalam log dan tempoh penyimpanan yang jelas.',
      details: [
        'Alamat IP mentah pelawat tidak disimpan; pengepala klien dicincang dengan garam harian kepada pengecam pendek (anon_<16-hex>).',
        'Log keselamatan berstruktur menapis alamat emel, IP, token pembawa dan kod 6 digit secara automatik serta menyembunyikan jejak tindanan.',
        'Tiada kuki penjejakan atau skrip analitik pihak ketiga diaktifkan secara lalai.',
      ],
    },
  ],
  cspSection: {
    eyebrow: 'SENI BINA CSP // PROKSI NEXT.JS 16',
    title: 'Content Security Policy Berasaskan Nonce & Pertimbangan Cache',
    badge: 'MOD NONCE AKTIF',
    summary:
      'Dilaksanakan melalui src/proxy.ts Next.js 16. Setiap permintaan HTML menerima nonce kriptografi base64 baharu yang diterapkan pada script-src (\'nonce-...\' \'strict-dynamic\') dan style-src, tanpa menggunakan polisi script-src \'self\' tunggal (yang merosakkan hidrasi App Router Next.js) dan tanpa \'unsafe-eval\' dalam binaan produksi.',
    tradeoffHeading: 'Pertimbangan Render Dinamik & Cache CDN yang Didokumentasikan',
    tradeoffPoints: [
      'Render HTML Dinamik: Susun atur App Router membaca pengepala setiap permintaan supaya Next.js menyuntik nonce baharu pada skrip hidrasi rangka kerja semasa render pelayan.',
      'Tiada Cache HTML Kongsi di Edge: Oleh sebab nonce tidak boleh dikitar semula antara pelawat, respons HTML dijana setiap permintaan dan tidak disimpan secara awam di CDN.',
      'Cache Aset Statik Kekal: Bungkusan JavaScript dan CSS di bawah /_next/static/* kekal dicincang kandungan dan boleh di-cache jangka panjang.',
      'Sokongan Pengujian: Menyokong pemboleh ubah CSP_REPORT_ONLY=true supaya perubahan polisi boleh diuji dalam mod Report-Only sebelum dikuatkuasakan.',
    ],
    staticAlternativeHeading: 'Alternatif Utamakan-Statik (Tidak Diaktifkan)',
    staticAlternativeBody:
      'Jika cache HTML statik CDN diutamakan pada keluaran masa hadapan, Next.js memerlukan polisi tanpa nonce yang kurang ketat (script-src \'self\' \'unsafe-inline\') atau ciri eksperimental Subresource Integrity (SRI). Mod SSR dinamik berasaskan nonce dipilih bagi V4 untuk mengekalkan kawalan skrip sebaris yang ketat.',
  },
  headersSection: {
    eyebrow: 'PENGERASAN RESPONS HTTP',
    title: 'Pengepala Keselamatan yang Dikonfigurasikan',
    note: 'HSTS menggunakan max-age=31536000 tanpa includeSubDomains atau preload sehingga kesediaan HTTPS merentas semua subdomain disahkan oleh pemilik domain.',
    columnHeader: 'Pengepala',
    columnValue: 'Nilai Konfigurasi',
    columnPurpose: 'Objektif Kawalan',
    rows: [
      {
        header: 'Content-Security-Policy',
        value:
          "default-src 'self'; script-src 'self' 'nonce-<setiap-permintaan>' 'strict-dynamic'; style-src 'self' 'nonce-<setiap-permintaan>'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
        purpose:
          'Mengehadkan pelaksanaan skrip kepada bungkusan rangka kerja ber-nonce, menyekat pemalam/pembingkaian dan menghalang penyalahgunaan base-uri atau form-action.',
      },
      {
        header: 'Strict-Transport-Security',
        value: 'max-age=31536000',
        purpose:
          'Mengarahkan pelayar menguatkuasakan sambungan HTTPS bagi domain utama.',
      },
      {
        header: 'X-Content-Type-Options',
        value: 'nosniff',
        purpose: 'Menghalang penghiduan jenis MIME bagi skrip, gaya dan respons JSON API.',
      },
      {
        header: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
        purpose:
          'Mengehadkan maklumat perujuk rentas-asal kepada asal sahaja melalui HTTPS.',
      },
      {
        header: 'Permissions-Policy',
        value:
          'camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()',
        purpose: 'Mematikan API perkakasan, sensor dan topik pengiklanan pelayar yang tidak diperlukan.',
      },
      {
        header: 'X-Frame-Options',
        value: 'DENY',
        purpose:
          'Pertahanan anti-clickjacking warisan yang melengkapkan arahan CSP frame-ancestors \'none\'.',
      },
    ],
  },
  privacySection: {
    eyebrow: 'PEMINIMUMAN & PENYIMPANAN DATA',
    title: 'Tadbir Urus Privasi & Peraturan Kitar Hayat 30 Hari',
    badge: 'TIADA KUKI PENJEJAKAN',
    items: [
      {
        label: 'Pengumpulan Data Minimum',
        description:
          'Permintaan Profil Eksekutif hanya merekodkan nama penuh, emel ternormal, cincangan token pengesahan/status, pengecam klien diminimumkan dan cap masa kitar hayat.',
      },
      {
        label: 'Sempadan Pengesahan Identiti',
        description:
          'Pengesahan emel sekali guna membuktikan akses kepada peti masuk penerima bagi tujuan penghantaran PDF; ia bukan pengesahan identiti undang-undang bagi nama yang diisi.',
      },
      {
        label: 'Penyimpanan 30 Hari Selepas Penghantaran',
        description:
          'Rekod permintaan dan outbox yang telah dihantar (SENT) dijadualkan untuk dipadam selepas 30 hari; permintaan EXPIRED yang tidak disahkan dibersihkan selepas 7 hari.',
      },
      {
        label: 'Polisi Kuki & Pemasaran',
        description:
          'Tiada kuki penjejakan atau analitik ditetapkan. Alamat emel tidak pernah dimasukkan ke dalam senarai pemasaran; pembina kuki pelayan menguatkuasakan atribut HttpOnly, Secure dan SameSite.',
      },
    ],
  },
  supabaseRlsSection: {
    eyebrow: 'TADBIR URUS AKSES PANGKALAN DATA & STORAN',
    title: 'Keperluan Pra-Pelancaran Akses Supabase & Row Level Security (RLS)',
    badge: 'MENUNGGU PENYEDIAAN AWAN',
    honestyBanner:
      'Notis Ketelusan: Kredensial Supabase belum dikonfigurasikan dalam persekitaran repositori ini (Mod Mock Selamat sedang aktif). Polisi Row Level Security TIDAK didakwa aktif sehingga diterapkan pada projek Supabase sebenar dan disahkan melalui ujian integrasi.',
    requirements: [
      'Aktifkan dan paksa Row Level Security (ENABLE ROW LEVEL SECURITY / FORCE ROW LEVEL SECURITY) pada jadual public.resume_requests dan public.resume_outbox dengan dasar tolak-lalai.',
      'Tarik balik semua keistimewaan jadual daripada peranan PUBLIC, anon dan authenticated — pelayar tidak pernah menyambung terus ke Supabase.',
      'Simpan SUPABASE_SERVICE_ROLE_KEY secara eksklusif dalam pemboleh ubah persekitaran pelayan; jangan sesekali dedahkan kunci service-role atau storan dalam NEXT_PUBLIC_*.',
      'Konfigurasikan baldi storan PDF Profil Eksekutif dengan public = false dan sifar polisi bacaan tanpa nama pada storage.objects.',
      'Jadualkan pembersihan penyimpanan PostgreSQL automatik (pg_cron atau pekerja terurus) selaras dengan peraturan pemadaman 30 hari / 7 hari.',
    ],
  },
  verificationMatrix: {
    eyebrow: 'TADBIR URUS BUKTI // LANGKAH 8',
    title: 'Kawalan Dilaksanakan lwn. Penyediaan Pemilik yang Menunggu',
    description:
      'Memisahkan kawalan keselamatan yang telah disahkan pada binaan aplikasi Next.js 16 daripada kawalan awan luaran yang memerlukan kredensial pemilik.',
    columnLayer: 'Domain',
    columnControl: 'Kawalan Keselamatan',
    columnStatus: 'Status Semasa',
    columnEvidence: 'Bukti Pengesahan / Tindakan Diperlukan',
    rows: [
      {
        id: 'csp-nonce',
        layer: 'Pelayar & SSR',
        control: 'CSP berasaskan nonce setiap permintaan melalui src/proxy.ts Next.js 16 (tiada unsafe-eval dalam prod)',
        status: 'VERIFIED_IN_BUILD',
        statusLabel: 'DISAHKAN DALAM BINAAN',
        evidenceNote:
          'Diuji terhadap binaan produksi dan tag skrip hidrasi HTML pada pelayan next start.',
      },
      {
        id: 'sec-headers',
        layer: 'Pengangkutan HTTP',
        control: 'HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options',
        status: 'VERIFIED_IN_BUILD',
        statusLabel: 'DISAHKAN DALAM BINAAN',
        evidenceNote:
          'Dikonfigurasikan dalam src/proxy.ts dan next.config.ts; disahkan pada respons HTML dan /api/*.',
      },
      {
        id: 'api-validation',
        layer: 'API & Kawalan Penyalahgunaan',
        control: 'Senarai putih skema ketat, had 4 KB, semakan JSON/Origin, OTP HMAC & had kadar tetingkap gelongsor',
        status: 'VERIFIED_IN_BUILD',
        statusLabel: 'DISAHKAN DALAM BINAAN',
        evidenceNote:
          'Diliputi oleh ujian keselamatan automatik dan ujian integrasi Route Handler.',
      },
      {
        id: 'privacy-retention',
        layer: 'Privasi & Rahsia',
        control: 'Cincangan pengecam klien bergaram, log ditapis PII, pembersihan 30-hari/7-hari & imbasan bungkusan klien sifar rahsia',
        status: 'VERIFIED_IN_BUILD',
        statusLabel: 'DISAHKAN DALAM BINAAN',
        evidenceNote:
          'Disahkan melalui ujian unit dan imbasan automatik artifak klien .next/static.',
      },
      {
        id: 'supabase-rls',
        layer: 'Pangkalan Data & Storan Luaran',
        control: 'Polisi tolak-lalai Supabase RLS & ACL baldi PDF peribadi',
        status: 'PENDING_LIVE_PROVISIONING',
        statusLabel: 'PERLU KONFIGURASI PEMILIK',
        evidenceNote:
          'Spesifikasi SQL disediakan dalam src/lib/server/secrets.ts; mesti diterapkan dan diuji pada projek Supabase sebenar sebelum pelancaran.',
      },
      {
        id: 'edge-redis-turnstile',
        layer: 'Edge Luaran & Emel',
        control: 'Storan had kadar Redis teragih, rahsia Cloudflare Turnstile & domain penghantar SPF/DKIM/DMARC',
        status: 'PENDING_LIVE_PROVISIONING',
        statusLabel: 'PERLU KONFIGURASI PEMILIK',
        evidenceNote:
          'Penyesuai beroperasi dalam Mod Mock Selamat / per-instans sehingga rahsia produksi ditetapkan di Vercel.',
      },
    ],
  },
  ctas: {
    viewFullSecurity: 'Semak Seni Bina Keselamatan & CSP Penuh',
    backHome: 'Kembali ke Gambaran Utama',
    exploreSandbox: 'Buka Simulator Guardrail',
    contactEnquiry: 'Hubungi & Profil Eksekutif',
  },
};

export function getSecurityPostureContent(
  locale: SupportedLocale,
): SecurityPostureContent {
  return locale === 'ms' ? msSecurityPosture : enSecurityPosture;
}
