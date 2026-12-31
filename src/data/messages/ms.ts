import type { Messages } from "./types";

export const msMessages: Messages = {
  meta: {
    siteName: "HAIRUL IQWAN // I.E",
    homeTitle: "Hairul Iqwan | Arkitek Sistem & Automasi AI",
    homeDescription:
      "Automasi dagangan, portal MIB dan sistem AI yang dibina untuk beroperasi 24/7 — hasil kejuruteraan Hairul Iqwan.",
    projectsTitle: "Kajian Kes Kejuruteraan | HAIRUL IQWAN // I.E",
    projectsDescription:
      "Seni bina, kawalan operasi dan nota pelaksanaan bagi sistem OWLFX, QFX, AtommotA serta AI Gunaan.",
    sandboxTitle: "Sandbox Interaktif | HAIRUL IQWAN // I.E",
    sandboxDescription:
      "Simulasi langsung enjin risiko QFX, logik audit ledger dan kawalan guardrail.",
    securityTitle: "Kejuruteraan & Postur Keselamatan | HAIRUL IQWAN // I.E",
    securityDescription:
      "Sempadan kepercayaan, prinsip frontend tanpa rahsia, pengendalian input dan seni bina Content Security Policy.",
    contactTitle: "Hubungi & Profil Eksekutif | HAIRUL IQWAN // I.E",
    contactDescription:
      "Saluran pertanyaan profesional dan penghantaran terkawal Profil Eksekutif.",
  },
  accessibility: {
    skipToContent: "Langkau ke kandungan utama",
    backToTop: "Kembali ke atas",
  },
  nav: {
    primaryNavLabel: "Navigasi utama",
    mobileNavLabel: "Navigasi mudah alih",
    systems: "Sistem",
    projects: "Projek",
    sandbox: "Uji Sistem",
    security: "Keselamatan",
    contact: "Hubungi",
    executiveBrief: "Hubungi Saya",
    linkedin: "LinkedIn",
    github: "GitHub",
    menuOpen: "Buka menu navigasi",
    menuClose: "Tutup menu navigasi",
  },
  languageSwitcher: {
    groupLabel: "Pilihan bahasa",
    enShort: "EN",
    msShort: "BM",
    enFull: "English",
    msFull: "Bahasa Melayu",
  },
  executiveBriefModal: {
    title: "Dapatkan Profil Eksekutif",
    description:
      "Masukkan nama dan alamat emel anda. Sahkan emel untuk menerima PDF. Profil Eksekutif akan dihantar ke alamat emel yang disahkan dalam tempoh 24 jam.",
    fullNameLabel: "Nama penuh",
    fullNamePlaceholder: "Nama penuh anda",
    emailLabel: "Alamat emel",
    emailPlaceholder: "nama@syarikat.com",
    honeypotLabel: "Laman web syarikat (biarkan kosong)",
    submitButton: "TERUSKAN",
    submittingButton: "MENGHANTAR KOD...",
    closeLabel: "Tutup dialog",
    privacyNotice:
      "Privasi & Penyimpanan: Hanya nama, emel, status pengesahan, status penghantaran dan cap masa direkodkan untuk penghantaran dokumen. Alamat emel anda tidak dimasukkan ke dalam senarai pemasaran. Rekod dijadualkan untuk dipadam atau dianonimkan selepas 30 hari penghantaran.",
    identityBoundaryNote:
      "Nota Pengesahan: Pengesahan emel sekali guna mengesahkan akses peti masuk untuk tujuan penghantaran; ia bukan pengesahan identiti undang-undang bagi nama yang dimasukkan.",
    validation: {
      nameRequired: "Sila masukkan nama penuh anda.",
      nameTooShort: "Nama penuh mesti sekurang-kurangnya 2 aksara.",
      emailRequired: "Sila masukkan alamat emel anda.",
      emailInvalid: "Sila masukkan alamat emel yang sah.",
      codeRequired: "Sila masukkan kod pengesahan 6 digit.",
      codeInvalid: "Kod pengesahan mestilah 6 digit.",
    },
    verificationStep: {
      stepBadge: "LANGKAH 02 // PENGESAHAN EMEL",
      codeLabel: "Kod pengesahan sekali guna",
      codePlaceholder: "Kod 6 digit (cth. 482910)",
      verifyButton: "SAHKAN & GILIRKAN PENGHANTARAN",
      verifyingButton: "MENGESAHKAN...",
      resendButton: "HANTAR SEMULA KOD",
      resendingButton: "MENGHANTAR SEMULA...",
      backToEditButton: "TUKAR EMEL",
      mockPreviewLabel: "MOD MOCK SELAMAT // KOD OTP DIJANA:",
      mockPreviewDisclaimer:
        "Kredensial penyedia emel luaran belum dikonfigurasikan dalam persekitaran ini. Gunakan kod pengesahan sekali guna di atas untuk menguji aliran penuh pengesahan dan penghantaran PDF peribadi.",
      useCodeButton: "GUNA KOD",
    },
    confirmedStep: {
      stepBadge: "LANGKAH 03 // PENGHANTARAN DIREKODKAN",
      heading:
        "Emel Disahkan — Penghantaran Profil Eksekutif Dalam Baris Gilir",
      slaNotice:
        "Profil Eksekutif akan dihantar ke alamat emel yang disahkan dalam tempoh 24 jam.",
      requestIdLabel: "ID Permintaan",
      deliveryStatusLabel: "Status Penghantaran",
      refreshStatusButton: "SEMAK STATUS",
      newRequestButton: "PERMINTAAN BAHARU",
      deliveryModeLive: "PENYEDIA LANGSUNG",
      deliveryModeMock: "PENYESUAI MOCK",
      statusValues: {
        PENDING_VERIFICATION: "Menunggu Pengesahan",
        VERIFIED: "Disahkan",
        QUEUED: "Dalam Baris Gilir",
        SENT: "Dihantar",
        FAILED_RETRYABLE: "Cubaan Semula Gagal",
        MANUAL_FOLLOW_UP: "Tindakan Susulan Manual",
        EXPIRED: "Tamat Tempoh",
      },
    },
    states: {
      previewNotice:
        "Aliran penghantaran terkawal: memerlukan pengesahan emel sekali guna sebelum penghantaran PDF peribadi (sasaran penghantaran dalam tempoh 24 jam).",
      success:
        "Permintaan diterima. Sila semak emel untuk mengesahkan alamat anda. Selepas pengesahan, Profil Eksekutif akan dihantar dalam tempoh 24 jam.",
    },
  },
  footer: {
    positioning:
      "Sistem perisian praktikal merangkumi automasi aliran kerja, teknologi kuantitatif, infrastruktur web dan AI gunaan.",
    navigationHeading: "Navigasi",
    governanceHeading: "Kepercayaan & Bahasa",
    privacyNote:
      "Notis Privasi: Tiada kuki penjejakan atau analitik pihak ketiga diaktifkan. Maklumat pertanyaan dan Profil Eksekutif hanya dikumpul apabila dihantar secara eksplisit.",
    socialPendingNote:
      "Pautan LinkedIn, GitHub dan saluran hubungan rasmi yang disahkan akan dipaparkan di sini selepas disahkan oleh pemilik.",
    copyright: "© 2026 Hairul Iqwan // I.E (IqwanEngine).",
  },
  homePage: {
    // ==========================================
    // Engineered by IqwanEngine (I.E)
    // Hero Section Localization - BM (Refined)
    // ==========================================
    hero: {
      eyebrow: "AUTOMASI SISTEM, ALGO TRADING & AI // MALAYSIA",
      headline: "Automasi Dagangan, Portal MIB & Sistem AI Yang Beroperasi 24/7.",
      supportingCopy:
        "Saya membina automasi Python, portal sedia-broker dan pipeline dagangan algoritmik yang menghapuskan kerja manual serta memastikan operasi berjalan tanpa henti.",
      identityLine: "HAIRUL IQWAN // I.E — IQWANENGINE",
      primaryCta: "Terokai Projek",
      secondaryCta: "Cuba Sandbox Langsung",
      briefCta: "Muat Turun Profil Eksekutif",
      projectsLink: "Lihat Kajian Kes",
      securityLink: "Tahap Keselamatan",
      linksPendingNote:
        "Berpangkalan di Malaysia • Terbuka untuk projek pembangunan sistem, automasi & konsultasi teknikal.",
      snapshotHeader: "PROFIL // PIPELINE SISTEM LANGSUNG",
      snapshotBadge: "BEROPERASI 24/7",
      profileSummaryLabel: "Apa Yang Saya Bina",
      profileSummary:
        "Automasi dagangan, portal MIB dan sistem AI yang direka untuk beroperasi dengan stabil sepanjang masa.",
      focusAreasLabel: "Keupayaan Utama",
      focusAreas: [
        "Automasi Dagangan",
        "Portal MIB & Broker",
        "Bot AI & Telegram",
        "Sistem Terjamin Selamat",
      ],
      interfaceMetaLabel: "Status Sistem",
      interfaceMetaValue:
        "TradingView / Broker API → Enjin Python → MT5 / Portal MIB",
      pipelineLabel: "PIPELINE ISYARAT LANGSUNG",
      pipelineStages: [
        "TradingView / Broker API",
        "Enjin Python",
        "MT5 / Portal MIB",
      ],
    },
    showcase: {
      eyebrow: "SISTEM TERBUKTI // PAPARAN VISUAL",
      title: "Sistem Yang Dibina & Beroperasi",
      description:
        "Gambaran pantas empat sistem berfungsi merangkumi portal broker, dagangan algoritmik, automasi pelaksanaan dan AI komuniti.",
      viewDetailsCta: "Lihat Butiran",
    },
    portals: {
      eyebrow: "AKSES PANTAS // TEROKAI HASIL KERJA",
      title: "Terus Ke Perkara Yang Penting",
      description:
        "Tiga pintu masuk untuk pembuat keputusan: bukti sistem, simulasi langsung dan seni bina keselamatan.",
      items: [
        {
          id: "projects",
          title: "Sistem & Projek",
          description:
            "Empat sistem terdokumentasi dengan seni bina, kawalan dan sempadan status yang jujur.",
          cta: "Lihat Sistem",
        },
        {
          id: "sandbox",
          title: "Sandbox Interaktif",
          description:
            "Cuba enjin risiko, audit ledger dan simulator guardrail — tanpa pendaftaran, tanpa rangkaian.",
          cta: "Buka Sandbox",
        },
        {
          id: "security",
          title: "Seni Bina Keselamatan",
          description:
            "Bagaimana data, input dan rahsia dilindungi pada setiap lapisan.",
          cta: "Semak Keselamatan",
        },
      ],
    },
    topology: {
      eyebrow: "03 // TOPOLOGI SISTEM",
      title: "Peta Kejuruteraan Sistem Berkategori",
      description:
        "Gambaran berstruktur bagi domain kejuruteraan, komponen runtime dan kawalan keselamatan merentas portfolio.",
      badge: "PETA PORTFOLIO BERKATEGORI",
      disclaimer:
        "Gambaran seni bina untuk demonstrasi sahaja: rajah ini menghimpunkan keupayaan portfolio mengikut domain dan tidak mendakwa semua komponen beroperasi sebagai satu runtime langsung yang bersepadu.",
      svgTitle: "Topologi Kejuruteraan Sistem Berkategori Hairul Iqwan",
      svgDescription:
        "Topologi portfolio berkategori yang berpusat pada HAIRUL IQWAN // I.E dan Lapisan Kejuruteraan Sistem, bercabang kepada Sistem Kuantitatif (Pine Script, FastAPI, Risk Engine, MT5 Bridge), Infrastruktur Web & Data (Next.js / APIs, Supabase, AppSheet, Audit & Sync), serta AI Gunaan & Automasi (Python Workflows, Local / Cloud AI, Voice / Desktop Tools, Telemetry), disokong oleh Keselamatan, Pengesahan dan Pengelogan.",
      textAlternativeSummary:
        "Alternatif teks: Pecahan topologi sistem berkategori",
      rootNode: "HAIRUL IQWAN // I.E",
      layerNode: "LAPISAN KEJURUTERAAN SISTEM",
      foundationNode: "KESELAMATAN / PENGESAHAN / LOG",
      groups: [
        {
          id: "quantitative",
          title: "SISTEM KUANTITATIF",
          nodes: ["Pine Script", "FastAPI", "Risk Engine", "MT5 Bridge"],
        },
        {
          id: "web-data",
          title: "INFRASTRUKTUR WEB & DATA",
          nodes: ["Next.js / APIs", "Supabase", "AppSheet", "Audit & Sync"],
        },
        {
          id: "applied-ai",
          title: "AI GUNAAN & AUTOMASI",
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
      eyebrow: "04 // PETA KEUPAYAAN",
      title: "Keupayaan Kejuruteraan & Prinsip Kerja",
      description:
        "Domain kejuruteraan praktikal berdasarkan aliran kerja sebenar dengan jenis bukti yang boleh disemak, tanpa skor peratusan rekaan.",
      scopeLabel: "Skop Keupayaan",
      evidenceLabel: "Jenis Bukti",
      groups: [
        {
          id: "workflow-automation",
          domain: "Automasi Aliran Kerja",
          scope:
            "Integrasi API, tugasan berjadual, peringatan operasi, penyelarasan data",
          evidence:
            "Rajah aliran kerja, proses sebelum/selepas, contoh log larian",
        },
        {
          id: "python-engineering",
          domain: "Kejuruteraan Python",
          scope:
            "Skrip automasi, pemprosesan data, utiliti backend, servis integrasi",
          evidence: "Kod terpilih, gambaran repositori, keputusan ujian",
        },
        {
          id: "web-data-infrastructure",
          domain: "Infrastruktur Web & Data",
          scope:
            "Sistem frontend, papan pemuka, Supabase, aliran kerja bersambung API",
          evidence: "Rajah seni bina, tangkapan skrin UI yang disanitasi",
        },
        {
          id: "quantitative-systems",
          domain: "Sistem Kuantitatif",
          scope:
            "Pine Script, payload amaran, logik risiko, jambatan pelaksanaan MT5",
          evidence:
            "Rajah isyarat-ke-pelaksanaan, kes ujian, contoh payload webhook dummy",
        },
        {
          id: "applied-ai",
          domain: "AI Gunaan",
          scope:
            "Aliran kerja AI tempatan/awan, antaramuka pembantu, pipeline kandungan",
          evidence: "Rajah aliran kerja, sempadan model, contoh output",
        },
        {
          id: "operational-security",
          domain: "Keselamatan Operasi",
          scope:
            "Pengasingan akses, pengurusan rahsia, pengesahan input, log audit",
          evidence: "Rajah sempadan ancaman, nota konfigurasi, bukti ujian",
        },
      ],
      principlesEyebrow: "08 // KAEDAH KERJA",
      principlesTitle: "Lima Prinsip Kerja Kejuruteraan",
      principles: [
        {
          number: "01",
          title: "Kejuruteraan berteraskan masalah",
          description:
            "Kenal pasti bottleneck operasi terlebih dahulu sebelum memilih teknologi atau rangka kerja.",
        },
        {
          number: "02",
          title: "Sistem telus",
          description:
            "Bezakan data produksi sebenar, data demonstrasi mock dan anggaran secara jelas.",
        },
        {
          number: "03",
          title: "Automasi dengan kawalan",
          description:
            "Setiap automasi memerlukan pengesahan input, pengelogan dan kawalan kegagalan.",
        },
        {
          number: "04",
          title: "Kebolehselenggaraan",
          description:
            "Struktur kod dan dokumentasi teknikal mesti memudahkan penyelenggaraan jangka panjang.",
        },
        {
          number: "05",
          title: "Penghantaran berulang",
          description:
            "Pecahkan kerja kompleks kepada deliverable yang kecil, boleh diuji dan boleh disahkan.",
        },
      ],
      nextStepLabel: "Teruskan meneroka dokumentasi seni bina",
      exploreProjectsCta: "Teroka Kajian Kes",
      securityOverviewCta: "Semak Postur Keselamatan",
    },
  },
  shellPages: {
    home: {
      badge: "BAHASA: BM",
      eyebrow: "SENI BINA SISTEM & AUTOMASI // MALAYSIA",
      title: "Rangka Aplikasi & Laluan Dwibahasa Sedia",
      description:
        "Navigasi global, menu mudah alih, jalur telemetri, struktur footer serta laluan Bahasa Inggeris dan Bahasa Melayu kini aktif.",
      activeLocaleLabel: "Atribut HTML lang aktif",
      activeLocaleValue: "ms",
      routeLabel: "Laluan Aktif",
      nextStepNote:
        "Bahagian Hero Eksekutif, Peta Keupayaan, Topologi Sistem, Kajian Kes dan Sandbox Interaktif akan diisi pada langkah pembangunan seterusnya.",
      exploreProjectsCta: "Lihat Laluan Projek",
      securityOverviewCta: "Lihat Laluan Keselamatan",
    },
    projects: {
      badge: "LALUAN: /ms/projects",
      eyebrow: "KAJIAN KES KEJURUTERAAN // RANGKA",
      title: "Sistem & Kajian Kes",
      description:
        "Gambaran seni bina berstruktur bagi sistem OWLFX, QFX, AtommotA dan AI Gunaan.",
      pendingNote:
        "Kad kajian kes terperinci dan rajah aliran data akan diisi pada Langkah 5.",
      backHomeCta: "Kembali ke Laman Utama BM",
    },
    security: {
      badge: "LALUAN: /ms/security",
      eyebrow: "SENI BINA KESELAMATAN & KEPERCAYAAN // RANGKA",
      title: "Kejuruteraan & Postur Keselamatan",
      description:
        "Sempadan frontend tanpa rahsia, pengesahan input, had kadar permintaan dan reka bentuk Content Security Policy.",
      pendingNote:
        "Gambaran penuh seni bina keselamatan dan kawalan CSP akan dilengkapkan pada Langkah 8.",
      backHomeCta: "Kembali ke Laman Utama BM",
    },
    contact: {
      badge: "LALUAN: /ms/contact",
      eyebrow: "SALURAN TERUS",
      title: "Mari Bina Sesuatu Yang Beroperasi 24/7",
      description:
        "Ada sistem untuk dibina, aliran kerja untuk diautomasikan atau operasi dagangan untuk dilancarkan? Hubungi terus atau minta Profil Eksekutif.",
      pendingNote: "Semua saluran di bawah telah disahkan dan aktif.",
      requestBriefCta: "Muat Turun Profil Eksekutif",
      backHomeCta: "Kembali ke Laman Utama BM",
      channelsHeading: "Saluran Terus",
      channelsDescription:
        "Pilih saluran yang sesuai — saya biasanya membalas dalam beberapa jam.",
      briefHeading: "Permintaan Profil Eksekutif",
      briefDescription:
        "Dapatkan ringkasan PDF padat tentang sistem dibina, pendekatan seni bina dan cara saya boleh membantu pasukan anda.",
      briefNote:
        "Pengesahan emel diperlukan sebelum penghantaran PDF peribadi. Biasanya dipenuhi dalam tempoh 24 jam.",
      availabilityNote:
        "Berpangkalan di Selangor, Malaysia (UTC+8) • Terbuka untuk pembinaan sistem, automasi dan konsultasi.",
    },
    notFound: {
      badge: "TIDAK DITEMUI",
      headerTitle: "STATUS 404 // LALUAN TIDAK DITEMUI",
      title: "Sumber yang diminta tidak dapat ditemui",
      description:
        "Laluan yang diminta tidak sepadan dengan mana-mana halaman yang tersedia dalam antaramuka Portfolio V4.",
      returnHomeCta: "KEMBALI KE LAMAN UTAMA BM",
    },
  },
};
