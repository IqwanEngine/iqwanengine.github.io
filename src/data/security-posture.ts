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
  hero: {
    flowLabel: string;
    flowLayers: Array<{ id: string; label: string; caption: string }>;
    pillarsHeading: string;
    engineersLabel: string;
    pillarsIntro: string;
    specsAccordionTitle: string;
    specsAccordionDescription: string;
  };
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
  title: 'Security Built In, Not Bolted On',
  description:
    'MIBs, trading clients and enterprise teams trust systems that treat their data with care. Here is exactly how inputs, secrets and records are protected at every layer — with clear boundaries and no “100% unhackable” promises.',
  badge: 'CONTROLS DOCUMENTED',
  boundaryNoticeTitle: 'PLAIN-TRUTH BOUNDARY // WHAT IS AND ISN’T PROTECTED',
  boundaryNoticeBody:
    'Client-side checks are convenience, not a firewall. Real enforcement happens on the server — in API routes, security headers and database policies. This page separates what is verified in this build from what still needs live cloud provisioning.',
  hero: {
    flowLabel: '4-LAYER DEFENSE FLOW',
    flowLayers: [
      {
        id: 'browser-csp',
        label: 'Browser CSP',
        caption: 'Only approved, nonced scripts run in the browser.',
      },
      {
        id: 'input-validation',
        label: 'Input Validation',
        caption: 'Every request is checked against a strict server-side schema.',
      },
      {
        id: 'server-isolation',
        label: 'Server Isolation',
        caption: 'Secrets and privileged logic stay on the server only.',
      },
      {
        id: 'database-rls',
        label: 'Database RLS',
        caption: 'Row-level policies limit each role to its own data.',
      },
    ],
    pillarsHeading: 'Why MIBs, Clients & Enterprise Teams Can Trust These Systems',
    engineersLabel: 'FOR ENGINEERS',
    pillarsIntro:
      'Security is a set of habits, not a badge. These four layers close off the most common web attack paths — injection, credential theft, abuse and data leaks.',
    specsAccordionTitle: 'Technical Security Headers & CSP Specs — For Engineers',
    specsAccordionDescription:
      'Raw response headers, nonce CSP architecture, database RLS requirements and the verification matrix. Collapsed by default for non-technical readers.',
  },
  pillars: [
    {
      id: 'zero-secret-frontend',
      code: 'SEC-01',
      title: 'Secrets Never Reach the Browser',
      summary:
        'API keys, database credentials and signing secrets stay on the server. If a visitor inspects a page, there is nothing valuable to steal.',
      details: [
        'Privileged credentials live in server-only modules and never ship in client bundles.',
        'Automatic checks flag any secret accidentally exposed as a public variable.',
        'Private documents are never stored in publicly reachable folders or static URLs.',
      ],
    },
    {
      id: 'trust-boundaries',
      code: 'SEC-02',
      title: 'Clear Separation of Trust Zones',
      summary:
        'The public interface, interactive demos, server APIs and data storage are kept apart — so a bug in one layer cannot quietly expose another.',
      details: [
        'Interactive sandbox demos use synthetic in-memory data and never touch production systems.',
        'State-changing API endpoints reject cross-site and non-JSON requests.',
        'Browser inspection and engineering review stay unrestricted for transparency.',
      ],
    },
    {
      id: 'validation-and-abuse',
      code: 'SEC-03',
      title: 'Strict Validation & Abuse Limits',
      summary:
        'Every form, verification code and webhook is checked on the server against strict allowlists and rate limits — the way it should be.',
      details: [
        'Unexpected fields, prototype-pollution properties and oversized payloads are rejected.',
        'One-time codes are stored as irreversible hashes, expire in 15 minutes and lock after 5 wrong tries.',
        'Rate limits slow brute-force and spam attempts across request, verification and status endpoints.',
      ],
    },
    {
      id: 'privacy-and-logging',
      code: 'SEC-04',
      title: 'Privacy by Default',
      summary:
        'Only the minimum data needed to deliver a document is collected, logs are scrubbed of personal details and retention has a firm end date.',
      details: [
        'Raw IP addresses are never stored; client identifiers are hashed with a daily rotating salt.',
        'Security logs automatically remove emails, IPs, tokens and codes, and never leak stack traces.',
        'No tracking cookies or third-party analytics run by default.',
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
        value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
        purpose: 'Disables unused browser hardware and sensor APIs.',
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
    title: 'Your Data, Minimized & Time-Boxed',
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
    title: 'Database Access Rules (Before Launch)',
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
    eyebrow: 'EVIDENCE GOVERNANCE // VERIFICATION',
    title: 'What Is Verified vs. What Needs Live Provisioning',
    description:
      'Separates security controls verified against the built Next.js 16 application from external cloud controls that require owner credentials.',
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
  title: 'Keselamatan Terbina Dalam, Bukan Ditampal Kemudian',
  description:
    'MIB, klien dagangan dan pasukan perusahaan mempercayai sistem yang menjaga data mereka dengan teliti. Inilah cara input, rahsia dan rekod dilindungi pada setiap lapisan — dengan sempadan yang jelas dan tanpa janji “100% tidak boleh digodam”.',
  badge: 'KAWALAN DIDOKUMENTASIKAN',
  boundaryNoticeTitle: 'SEMPADAN JUJUR // APA YANG DILINDUNGI & TIDAK',
  boundaryNoticeBody:
    'Semakan di pihak pelayar hanyalah kemudahan, bukan firewall. Penguatkuasaan sebenar berlaku di pelayan — dalam laluan API, pengepala keselamatan dan polisi pangkalan data. Halaman ini memisahkan apa yang disahkan dalam binaan ini daripada apa yang masih memerlukan penyediaan awan langsung.',
  hero: {
    flowLabel: 'ALIRAN PERTAHANAN 4 LAPISAN',
    flowLayers: [
      {
        id: 'browser-csp',
        label: 'CSP Pelayar',
        caption: 'Hanya skrip ber-nonce yang diluluskan berjalan di pelayar.',
      },
      {
        id: 'input-validation',
        label: 'Pengesahan Input',
        caption: 'Setiap permintaan disemak dengan skema pelayan yang ketat.',
      },
      {
        id: 'server-isolation',
        label: 'Pengasingan Pelayan',
        caption: 'Rahsia dan logik berkeistimewaan kekal di pelayan sahaja.',
      },
      {
        id: 'database-rls',
        label: 'RLS Pangkalan Data',
        caption: 'Polisi baris mengehadkan setiap peranan kepada data sendiri.',
      },
    ],
    pillarsHeading: 'Mengapa MIB, Klien & Pasukan Perusahaan Boleh Mempercayai Sistem Ini',
    engineersLabel: 'UNTUK JURUTERA',
    pillarsIntro:
      'Keselamatan ialah set tabiat, bukan lencana. Empat lapisan ini menutup laluan serangan web paling biasa — suntikan, kecurian kredensial, penyalahgunaan dan kebocoran data.',
    specsAccordionTitle: 'Spesifikasi Header Keselamatan & CSP Teknikal — Untuk Jurutera',
    specsAccordionDescription:
      'Pengepala respons mentah, seni bina CSP ber-nonce, keperluan RLS pangkalan data dan matriks pengesahan. Dilipat secara lalai untuk pembaca bukan teknikal.',
  },
  pillars: [
    {
      id: 'zero-secret-frontend',
      code: 'SEC-01',
      title: 'Rahsia Tidak Pernah Sampai ke Pelayar',
      summary:
        'Kunci API, kredensial pangkalan data dan rahsia tandatangan kekal di pelayan. Jika pelawat memeriksa halaman, tiada apa yang berharga untuk dicuri.',
      details: [
        'Kredensial berkeistimewaan berada dalam modul pelayan sahaja dan tidak dihantar dalam bungkusan klien.',
        'Semakan automatik menandakan sebarang rahsia yang tersilap didedahkan sebagai pemboleh ubah awam.',
        'Dokumen peribadi tidak pernah disimpan dalam folder awam atau URL statik.',
      ],
    },
    {
      id: 'trust-boundaries',
      code: 'SEC-02',
      title: 'Pengasingan Zon Kepercayaan Yang Jelas',
      summary:
        'Antaramuka awam, demo interaktif, API pelayan dan storan data dipisahkan — pepijat dalam satu lapisan tidak boleh mendedahkan lapisan lain secara senyap.',
      details: [
        'Demo sandbox interaktif menggunakan data sintetik dalam memori dan tidak pernah menyentuh sistem produksi.',
        'Titik akhir API yang mengubah status menolak permintaan rentas-asal dan bukan JSON.',
        'Pemeriksaan pelayar dan semakan kejuruteraan kekal terbuka untuk ketelusan.',
      ],
    },
    {
      id: 'validation-and-abuse',
      code: 'SEC-03',
      title: 'Pengesahan Ketat & Had Penyalahgunaan',
      summary:
        'Setiap borang, kod pengesahan dan webhook disemak di pelayan dengan senarai putih dan had kadar yang ketat — seperti sepatutnya.',
      details: [
        'Medan tidak dijangka, sifat pencemaran prototaip dan muatan terlalu besar ditolak.',
        'Kod sekali guna disimpan sebagai cincangan tidak boleh balik, luput dalam 15 minit dan dikunci selepas 5 cubaan salah.',
        'Had kadar memperlahankan cubaan brute-force dan spam merentas titik akhir permintaan, pengesahan dan status.',
      ],
    },
    {
      id: 'privacy-and-logging',
      code: 'SEC-04',
      title: 'Privasi Secara Lalai',
      summary:
        'Hanya data minimum diperlukan untuk penghantaran dokumen dikumpul, log dibersihkan daripada butiran peribadi dan penyimpanan mempunyai tarikh tamat yang jelas.',
      details: [
        'Alamat IP mentah tidak disimpan; pengecam klien dicincang dengan garam harian yang berputar.',
        'Log keselamatan menapis emel, IP, token dan kod secara automatik serta tidak mendedahkan jejak tindanan.',
        'Tiada kuki penjejakan atau analitik pihak ketiga berjalan secara lalai.',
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
        value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
        purpose:
          'Mematikan API perkakasan dan sensor pelayar yang tidak diperlukan.',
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
    title: 'Data Anda, Diminimumkan & Terhad Masa',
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
    title: 'Peraturan Akses Pangkalan Data (Sebelum Pelancaran)',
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
    eyebrow: 'TADBIR URUS BUKTI // PENGESAHAN',
    title: 'Apa Yang Disahkan lwn. Apa Yang Perlu Penyediaan Langsung',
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
