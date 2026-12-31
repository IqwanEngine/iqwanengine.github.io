import type {
  CaseStudiesSectionLabels,
  CaseStudy,
  EvidenceCertaintyStatus,
  SupportedLocale,
} from '@/types/project';
import type { BadgeVariant } from '@/components/ui';

export const STATUS_BADGE_VARIANTS: Record<EvidenceCertaintyStatus, BadgeVariant> = {
  IMPLEMENTED: 'operational',
  'IN-PROGRESS': 'gold',
  PROPOSED: 'neutral',
  'OWNER-PROVIDED': 'warning',
  SIMULATED: 'warning',
  'NEEDS-VERIFICATION': 'warning',
};

const sectionLabels: Record<SupportedLocale, CaseStudiesSectionLabels> = {
  en: {
    featuredEyebrow: '05 // FEATURED CASE STUDIES',
    featuredTitle: 'Engineering Case Studies',
    featuredDescription:
      'Four systems across enterprise operations, quantitative execution, distributed community bots and applied AI — documented with explicit status boundaries and operational controls.',
    viewCaseStudyCta: 'Inspect Architecture',
    viewAllProjectsCta: 'VIEW ALL 4 SYSTEMS',
    inspectArchitectureCta: 'Inspect Architecture',
    caseStudyViewLabel: 'CASE STUDY VIEW',
    closeCaseStudyCta: 'Close Case Study',
    pageEyebrow: 'SYSTEMS & PROJECTS // ARCHITECTURE INDEX',
    pageTitle: 'Systems & Projects',
    pageDescription:
      'Four working systems across broker operations, algorithmic trading, community automation and applied AI — each documented with real architecture, operational controls and honest status boundaries.',
    pageNotice:
      'TRANSPARENCY NOTICE: Status badges distinguish IMPLEMENTED, IN-PROGRESS, PROPOSED and OWNER-PROVIDED records. No unverified user counts, ROI, uptime or latency figures are claimed.',
    quickJumpLabel: 'SYSTEM INDEX',
    audienceLabel: 'PRIMARY AUDIENCE',
    statusLabel: 'STATUS',
    pillars: {
      challenge: '01 // Challenge & Scope',
      architecture: '02 // Architecture & Data Flow',
      controls: '03 // Security & Operational Controls',
      outcomeAndEvidence: '04 // Outcome, Evidence & Limitations',
    },
    fields: {
      context: 'Context',
      problem: 'Problem',
      contribution: 'Contribution',
      components: 'System Components',
      componentNameHeader: 'Component',
      componentRoleHeader: 'Documented Role',
      diagrams: 'Architecture & Flow Diagrams',
      migrationStageHeader: 'Stage',
      migrationChoiceHeader: 'Deployment Choice',
      migrationDescriptionHeader: 'Operational Framing',
      operationalNotesTitle: 'Migration & Operational Responsibilities',
      subprojectsTitle: 'Subprojects & Individual Statuses',
      outcome: 'Verified Outcome Statement',
      evidenceChecklist: 'Evidence & Verification Checklist',
      evidenceVerified: 'VERIFIED',
      evidencePending: 'PENDING VERIFICATION',
      limitations: 'Limitations & Disclosure Boundaries',
    },
    statusLabels: {
      IMPLEMENTED: 'IMPLEMENTED',
      'IN-PROGRESS': 'IN-PROGRESS',
      PROPOSED: 'PROPOSED',
      'OWNER-PROVIDED': 'OWNER-PROVIDED',
      SIMULATED: 'SIMULATED',
      'NEEDS-VERIFICATION': 'NEEDS-VERIFICATION',
    },
    statusCleanLabels: {
      IMPLEMENTED: 'Live System',
      'IN-PROGRESS': 'In Progress',
      PROPOSED: 'Concept',
      'OWNER-PROVIDED': 'Documented',
      SIMULATED: 'Simulated',
      'NEEDS-VERIFICATION': 'Under Review',
    },
  },
  ms: {
    featuredEyebrow: '05 // KAJIAN KES KEJURUTERAAN',
    featuredTitle: 'Kajian Kes Kejuruteraan',
    featuredDescription:
      'Empat sistem merangkumi operasi perusahaan, pelaksanaan kuantitatif, bot komuniti teragih dan AI gunaan — didokumentasikan dengan sempadan status dan kawalan operasi yang jelas.',
    viewCaseStudyCta: 'Periksa Seni Bina',
    viewAllProjectsCta: 'LIHAT SEMUA 4 SISTEM',
    inspectArchitectureCta: 'Periksa Seni Bina',
    caseStudyViewLabel: 'PAPARAN KAJIAN KES',
    closeCaseStudyCta: 'Tutup Kajian Kes',
    pageEyebrow: 'SISTEM & PROJEK // INDEKS SENI BINA',
    pageTitle: 'Sistem & Projek',
    pageDescription:
      'Empat sistem berfungsi merangkumi operasi broker, dagangan algoritmik, automasi komuniti dan AI gunaan — setiap satu didokumentasikan dengan seni bina sebenar, kawalan operasi dan sempadan status yang jujur.',
    pageNotice:
      'NOTIS KETELUSAN: Lencana status membezakan rekod IMPLEMENTED, IN-PROGRESS, PROPOSED dan OWNER-PROVIDED. Tiada angka pengguna, ROI, uptime atau latensi tanpa pengesahan diterbitkan.',
    quickJumpLabel: 'INDEKS SISTEM',
    audienceLabel: 'AUDIENS UTAMA',
    statusLabel: 'STATUS',
    pillars: {
      challenge: '01 // Cabaran & Skop',
      architecture: '02 // Seni Bina & Aliran Data',
      controls: '03 // Kawalan Keselamatan & Operasi',
      outcomeAndEvidence: '04 // Hasil, Bukti & Had Sistem',
    },
    fields: {
      context: 'Konteks',
      problem: 'Masalah',
      contribution: 'Sumbangan',
      components: 'Komponen Sistem',
      componentNameHeader: 'Komponen',
      componentRoleHeader: 'Peranan yang Dinyatakan',
      diagrams: 'Rajah Seni Bina & Aliran',
      migrationStageHeader: 'Peringkat',
      migrationChoiceHeader: 'Pilihan Deployment',
      migrationDescriptionHeader: 'Penerangan Operasi',
      operationalNotesTitle: 'Laluan Migrasi & Tanggungjawab Operasi',
      subprojectsTitle: 'Subprojek & Status Individu',
      outcome: 'Pernyataan Hasil yang Disahkan',
      evidenceChecklist: 'Senarai Semak Bukti & Pengesahan',
      evidenceVerified: 'DISAHKAN',
      evidencePending: 'MENUNGGU PENGESAHAN',
      limitations: 'Had Sistem & Sempadan Pendedahan',
    },
    statusLabels: {
      IMPLEMENTED: 'DILAKSANAKAN',
      'IN-PROGRESS': 'DALAM PEMBANGUNAN',
      PROPOSED: 'CADANGAN',
      'OWNER-PROVIDED': 'DIBEKALKAN PEMILIK',
      SIMULATED: 'SIMULASI',
      'NEEDS-VERIFICATION': 'PERLU PENGESAHAN',
    },
    statusCleanLabels: {
      IMPLEMENTED: 'Sistem Langsung',
      'IN-PROGRESS': 'Dalam Pembangunan',
      PROPOSED: 'Konsep',
      'OWNER-PROVIDED': 'Terdokumentasi',
      SIMULATED: 'Simulasi',
      'NEEDS-VERIFICATION': 'Dalam Semakan',
    },
  },
};

const caseStudiesByLocale: Record<SupportedLocale, CaseStudy[]> = {
  en: [
    {
      id: 'system-01-owlfx',
      code: 'SYSTEM 01',
      slug: 'owlfx',
      name: 'OWLFX Enterprise Web, MIB Portal & Automated Audit Ecosystem',
      shortTitle: 'OWLFX Enterprise & Audit Ecosystem',
      audience: 'Business owners, MIB networks, operations leaders and fintech stakeholders',
      status: 'OWNER-PROVIDED',
      statusNote:
        'Core web portals and operational tooling documented from owner inventory; specific scale figures and live integration states remain subject to formal verification.',
      summary:
        'An integrated web portal, MIB dashboard, client-data synchronization and audit environment connecting external broker feeds, structured database storage and operational reporting.',
      tags: ['Web Infrastructure', 'Supabase', 'Broker Sync', 'Audit Controls', 'Vercel'],
      challenge: {
        context:
          'Multi-Introducing Broker (MIB) operations and financial-technology client workflows require unified visibility across registration portals, market intelligence views, administrative audit tools and external broker ecosystems.',
        problem:
          'Client records, partner dashboards and operational updates were fragmented across separate portals and manual spreadsheets, creating reconciliation friction between external broker API data and internal operational records.',
        contribution:
          'Designed and integrated the web portal architecture, administrative audit interface, partner dashboard views, structured data synchronization layer and operational communication hooks.',
      },
      architecture: {
        overview:
          'External broker and market data enter through a server-side API integration and validation/mapping layer before persistence in Supabase storage. Administrative audit views and partner/AppSheet dashboards consume separated access scopes for operational reporting.',
        components: [
          {
            name: 'owlfx.my',
            role: 'Main web portal, registration flow (/daftar) and Macro Intelligence Terminal (/news).',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'admin.owlfx.my',
            role: 'Administrative panel encompassing Institutional Audit and Kick Studio modules.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'dashboard.owlfx.my',
            role: 'MIB ecosystem dashboard portal supporting PU Prime and VT Markets workflows, hosted on Vercel.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'AppSheet — Owl Algo Dashboard',
            role: 'Operational dashboard view for day-to-day workflow visibility.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'AppSheet — OWL DATABASE',
            role: 'Structured operational data management and ecosystem record view.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'OWLFX Assistant',
            role: 'Communication integration documented as using Meta WhatsApp Business Cloud API.',
            status: 'NEEDS-VERIFICATION',
          },
        ],
        diagrams: [
          {
            id: 'owlfx-logical-flow',
            label: 'LOGICAL ARCHITECTURE',
            badgeVariant: 'warning',
            caption:
              'Logical data flow from external broker sources through validation and storage to separated administrative and dashboard consumers. Internal schema tables are intentionally omitted.',
            steps: [
              {
                id: 'owlfx-s1',
                connectorLabel: 'API Integration',
                nodes: [
                  {
                    id: 'broker-source',
                    label: 'Broker / External Data Source',
                    sublabel: 'Valetax API & partner feeds',
                  },
                ],
              },
              {
                id: 'owlfx-s2',
                connectorLabel: 'Normalized Payload',
                nodes: [
                  {
                    id: 'validation-mapping',
                    label: 'Validation & Mapping Layer',
                    sublabel: 'Server-side schema & discrepancy checks',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'owlfx-s3',
                connectorLabel: 'Role-Scoped Access',
                nodes: [
                  {
                    id: 'supabase-storage',
                    label: 'Supabase Storage',
                    sublabel: 'Sanitized relational records & RLS',
                    tone: 'operational',
                  },
                ],
              },
              {
                id: 'owlfx-s4',
                connectorLabel: 'Aggregated Output',
                nodes: [
                  {
                    id: 'admin-audit',
                    label: 'Admin / Audit',
                    sublabel: 'admin.owlfx.my',
                  },
                  {
                    id: 'dashboard-appsheet',
                    label: 'Dashboard / AppSheet',
                    sublabel: 'dashboard.owlfx.my & AppSheet',
                  },
                ],
              },
              {
                id: 'owlfx-s5',
                nodes: [
                  {
                    id: 'operational-reporting',
                    label: 'Operational Reporting',
                    sublabel: 'Reconciliation & audit visibility',
                  },
                ],
              },
            ],
          },
        ],
      },
      controls: {
        summary:
          'Access separation, server-only credential isolation and non-sensitive audit logging govern data movement between external feeds and internal dashboards.',
        items: [
          'Least-privilege access separation between administrative audit roles and standard dashboard users.',
          'Supabase Row Level Security (RLS) policy design verified across distinct user roles before production reliance.',
          'Broker API keys and service-role credentials isolated strictly on server-side execution environments.',
          'Webhook signature verification required for any inbound external callback endpoints.',
          'Audit logging structured to exclude passwords, access tokens and unnecessary client personal data.',
          'Public demonstrations restricted to synthetic or sanitized aggregate records only.',
        ],
      },
      outcomeAndEvidence: {
        outcome:
          'Developed an integrated web and operations environment for client data management, broker-data synchronization and administrative visibility. Specific scale figures are published only where supported by verified records.',
        evidenceChecklist: [
          { label: 'Sanitized main portal screenshots excluding personal data', verified: false },
          { label: 'Dashboard views populated with synthetic or aggregate data', verified: false },
          { label: 'API → validation → database → dashboard architecture diagram', verified: true },
          { label: 'Sanitized discrepancy reconciliation report sample', verified: false },
          { label: 'Verified RLS and role-separation test evidence', verified: false },
          { label: 'Audited snapshot verification for any published user-scale figure', verified: false },
        ],
        limitations: [
          'Historical user-scale references (such as registered account counts) are withheld from public claims until snapshot definitions, dates and aggregate queries are formally verified.',
          'References to partner broker ecosystems (PU Prime, VT Markets, Valetax API) describe integration context only and do not imply commercial endorsement.',
          'Internal database table names and sensitive operational structures are intentionally omitted from public documentation.',
        ],
      },
    },
    {
      id: 'system-02-qfx',
      code: 'SYSTEM 02',
      slug: 'qfx',
      name: 'QFX Quantitative Pine Script & Hybrid Algorithmic Execution Pipeline',
      shortTitle: 'QFX Quantitative Execution Pipeline',
      audience: 'MIB networks, quantitative trading technology clients, developers and technical leads',
      status: 'OWNER-PROVIDED',
      statusNote:
        'Explicitly distinguishes the local development prototype (Ngrok + Windows Task Scheduler) from the target managed deployment architecture (Linux VPS, Docker/systemd, separate MT5 node).',
      summary:
        'A hybrid quantitative signal-to-execution pipeline connecting TradingView Pine Script alerts to a FastAPI validation tier, Python risk engine and isolated MetaTrader 5 bridge.',
      tags: ['Pine Script v5/v6', 'FastAPI', 'Python Risk Engine', 'MetaTrader 5', 'Webhook Security'],
      challenge: {
        context:
          'Quantitative trading workflows often originate in TradingView Pine Script indicators, but translating chart alerts into controlled MetaTrader 5 execution requires deterministic risk checks and strict operational boundaries.',
        problem:
          'Direct alert-to-broker execution without schema validation, duplicate-alert protection and contract-aware position sizing exposes accounts to malformed payloads, replay risks and uncontrolled lot sizing.',
        contribution:
          'Built custom Pine Script indicator logic, FastAPI webhook intake and validation, Python risk-evaluation rules, an MT5 execution bridge and a structured migration plan from local prototype to managed hosting.',
      },
      architecture: {
        overview:
          'The pipeline separates signal generation (TradingView Pine Script) from webhook validation (FastAPI), deterministic risk evaluation (Python Risk Engine) and terminal execution (MetaTrader 5). Local development relied on Ngrok and Windows Task Scheduler, whereas the target production architecture isolates a Linux container/API tier behind managed HTTPS ingress and communicates over a private authenticated link to a dedicated MT5 execution node.',
        components: [
          {
            name: 'TradingView Pine Script v5/v6',
            role: 'Indicators & signal projects: Atommota FX, OWLAlgo Premium v9.1, OWLFX ZeroDivisionEngine v5, OWLFX-VIP-SMC (invite-only where access control is enabled).',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'FastAPI Webhook & Validator',
            role: 'Receives JSON alert payloads, validates schema/version, checks signatures and enforces replay/idempotency rules.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Python Risk Engine',
            role: 'Evaluates risk limits, contract-aware position sizing, SL/TP boundaries and trade permission decisions.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'MT5 Terminal + Python Bridge',
            role: 'Translates approved risk-engine instructions into MetaTrader 5 execution commands on an isolated execution node.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Ngrok & Windows Task Scheduler',
            role: 'Local development tunnel and prototype startup/watchdog only — explicitly not the target enterprise deployment architecture.',
            status: 'IN-PROGRESS',
          },
        ],
        diagrams: [
          {
            id: 'qfx-local-prototype',
            label: 'LOCAL DEVELOPMENT / PROTOTYPE',
            badgeVariant: 'warning',
            caption:
              'LOCAL DEVELOPMENT / PROTOTYPE ONLY: Ngrok and Windows Task Scheduler were used for local alert testing and prototype process recovery. This is not the target production topology.',
            steps: [
              {
                id: 'qfx-dev-1',
                connectorLabel: 'Webhook Test',
                nodes: [
                  {
                    id: 'tv-dev',
                    label: 'TradingView Alert',
                    sublabel: 'Pine Script v5/v6 JSON payload',
                  },
                ],
              },
              {
                id: 'qfx-dev-2',
                connectorLabel: 'Local Tunnel',
                nodes: [
                  {
                    id: 'ngrok-dev',
                    label: 'Ngrok Development Tunnel',
                    sublabel: 'Local prototype ingress only',
                    tone: 'warning',
                  },
                ],
              },
              {
                id: 'qfx-dev-3',
                connectorLabel: 'Local IPC',
                nodes: [
                  {
                    id: 'fastapi-dev',
                    label: 'Local FastAPI / Python Risk Engine',
                    sublabel: 'Validation & sizing on dev workstation',
                  },
                ],
              },
              {
                id: 'qfx-dev-4',
                nodes: [
                  {
                    id: 'mt5-dev',
                    label: 'Local MT5 Terminal / Bridge',
                    sublabel: 'Windows Task Scheduler (prototype startup / watchdog only)',
                    tone: 'warning',
                  },
                ],
              },
            ],
          },
          {
            id: 'qfx-target-deployment',
            label: 'TARGET DEPLOYMENT TOPOLOGY',
            badgeVariant: 'gold',
            caption:
              'TARGET DEPLOYMENT TOPOLOGY (MIGRATION PLAN): Separates managed HTTPS ingress and a Dockerized Linux API/risk tier from an isolated MT5 execution node connected via private authenticated link.',
            steps: [
              {
                id: 'qfx-tgt-1',
                connectorLabel: 'HTTPS JSON',
                nodes: [
                  {
                    id: 'tv-tgt',
                    label: 'TradingView / Pine Script Alert',
                    sublabel: 'Signed webhook event',
                  },
                ],
              },
              {
                id: 'qfx-tgt-2',
                connectorLabel: 'TLS Termination',
                nodes: [
                  {
                    id: 'waf-tgt',
                    label: 'DNS + WAF / Secure Ingress',
                    sublabel: 'Cloudflare or equivalent reverse proxy',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'qfx-tgt-3',
                connectorLabel: 'Private Authenticated Link (VPN / mTLS)',
                nodes: [
                  {
                    id: 'vps-tgt',
                    label: 'Linux VPS / Managed Container Host',
                    sublabel:
                      'Dockerized FastAPI + systemd restart policy · Schema/Signature · Idempotency · Risk Policy · Audit Log',
                    tone: 'operational',
                  },
                ],
              },
              {
                id: 'qfx-tgt-4',
                connectorLabel: 'Bridge Command',
                nodes: [
                  {
                    id: 'mt5-node-tgt',
                    label: 'Dedicated MT5 Execution Node',
                    sublabel: 'Isolated Windows VPS when required by MT5 runtime',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'qfx-tgt-5',
                nodes: [
                  {
                    id: 'mt5-terminal-tgt',
                    label: 'MT5 Terminal + Python Bridge',
                    sublabel: 'Supervised execution process & health checks',
                  },
                ],
              },
            ],
          },
        ],
        migrationPath: {
          title: 'Migration Path & Operational Responsibilities',
          intro:
            'Moving from a workstation prototype to controlled operation requires explicit separation between development tooling, pilot environments and production targets.',
          rows: [
            {
              stage: 'Local development',
              deploymentChoice: 'Local machine + Ngrok test tunnel',
              description:
                'Development ingress for testing TradingView alerts; not production hosting.',
            },
            {
              stage: 'Controlled pilot',
              deploymentChoice: 'Small managed VPS or container host, HTTPS ingress, restricted access and monitoring',
              description:
                'Pilot environment with explicitly defined operating window and documented recovery procedure.',
            },
            {
              stage: 'Production target',
              deploymentChoice: 'Linux VPS/managed host running Dockerized FastAPI, reverse proxy or Cloudflare Tunnel, systemd supervision and monitored logs',
              description:
                'Managed webhook/risk-processing tier; production readiness remains subject to load, security, recovery and failover tests.',
            },
            {
              stage: 'MT5 execution',
              deploymentChoice: 'Dedicated Windows VPS/node when required by MT5 terminal/runtime dependencies',
              description:
                'Isolated execution host with private network access, supervised terminal process and documented recovery.',
            },
          ],
          operationalNotes: [
            'Use Docker restart policies and systemd supervision for the Linux API and risk-processing tier.',
            'Keep the MT5 bridge on a separate, access-restricted execution node when platform dependencies require Windows rather than assuming Linux container portability.',
            'Connect the API/risk tier and MT5 execution node over a private network/VPN or mTLS channel; never expose the MT5 control interface to the public internet.',
            'A single VPS is not high availability — failover, redundancy, disaster recovery and 24/7 uptime are not claimed until implemented and tested.',
          ],
        },
      },
      controls: {
        summary:
          'Every inbound signal passes structural, cryptographic, replay and risk-policy gates before any order instruction reaches the execution bridge.',
        items: [
          'Payload schema and version validation before risk evaluation.',
          'Webhook source authentication and signature verification.',
          'Idempotency / duplicate-alert detection to prevent double execution.',
          'Explicit retry and timeout boundaries across webhook and bridge calls.',
          'Pre-trade risk-limit and contract-aware position-sizing checks.',
          'Structured decision logging recording ACCEPTED, REJECTED or ERROR states.',
          'Credential isolation and proprietary Pine Script IP protection (no public source-code or parameter exposure).',
        ],
      },
      outcomeAndEvidence: {
        outcome:
          'Established a modular Pine Script-to-MT5 execution architecture with an explicit local-to-managed migration path and deterministic risk-validation rules. Live trading performance and latency metrics are intentionally omitted without controlled test methodology.',
        evidenceChecklist: [
          { label: 'Pine Script → FastAPI → Risk Engine → MT5 flow diagrams', verified: true },
          { label: 'Sanitized JSON webhook payload example without real credentials', verified: true },
          { label: 'Documented schema checks and risk guardrails', verified: true },
          { label: 'Sanitized indicator screenshots hiding proprietary parameters', verified: false },
          { label: 'Test logs demonstrating ACCEPTED / REJECTED execution flows', verified: false },
          { label: 'Verified process watchdog and recovery test records', verified: false },
        ],
        limitations: [
          'Does not claim high accuracy, zero downtime, low latency or profitability; any future latency metric must specify start/end points, sample count, environment and median/percentile methodology.',
          'Target Linux VPS + dedicated MT5 node topology represents the planned migration architecture rather than an already-deployed multi-node production cluster.',
          'Proprietary Pine Script source code and internal strategy parameters are protected intellectual property and are not disclosed publicly.',
        ],
      },
    },
    {
      id: 'system-03-atommota',
      code: 'SYSTEM 03',
      slug: 'atommota',
      name: 'AtommotA Distributed Bot & Community Automation Infrastructure',
      shortTitle: 'AtommotA Bot Infrastructure',
      audience: 'MIB networks, community operators, client service teams and operations managers',
      status: 'OWNER-PROVIDED',
      statusNote:
        'Logical multi-bot separation and Streamlit operational dashboard documented from owner architecture inventory.',
      summary:
        'A multi-bot Telegram automation ecosystem separating member verification, community anti-spam protection, scheduled broadcasting and lead tracking behind an operational Streamlit dashboard.',
      tags: ['Telegram Bots', 'Python', 'Streamlit', 'Community Automation', 'Lead Tracking'],
      challenge: {
        context:
          'Growing trading and technology communities require consistent onboarding verification, spam moderation, scheduled announcements and structured lead tracking without manual moderator bottlenecks.',
        problem:
          'Combining onboarding checks, moderation rules, broadcast scheduling and lead tracking into a single monolithic script makes permissions, rate control and operational visibility hard to maintain.',
        contribution:
          'Separated community automation into three role-specific bot modules backed by shared state and a Streamlit operational control dashboard.',
      },
      architecture: {
        overview:
          'Telegram user events enter the bot layer and route logically to Gatekeeper (verification), Sentinel (anti-spam/security) or Commander (broadcasting/lead tracking). Shared operational state feeds a Streamlit dashboard for operator oversight.',
        components: [
          {
            name: 'Atom_GatekeeperBot',
            role: 'Member entry verification and onboarding access control.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Atom_SentinelBot',
            role: 'Community anti-spam filtering and automated moderation monitoring.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Atom_CommanderBot',
            role: 'Scheduled broadcasting and structured lead tracking.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'dashboard.py / Streamlit',
            role: 'Operational control dashboard for reviewing bot activity and lead summaries.',
            status: 'OWNER-PROVIDED',
          },
        ],
        diagrams: [
          {
            id: 'atommota-logical-flow',
            label: 'LOGICAL SEPARATION OF RESPONSIBILITIES',
            badgeVariant: 'warning',
            caption:
              'Represents logical responsibility separation across Gatekeeper, Sentinel and Commander modules. This is not claimed as full microservices isolation where bots share a single process or host.',
            steps: [
              {
                id: 'atom-s1',
                connectorLabel: 'Webhook / Polling',
                nodes: [
                  {
                    id: 'tg-users',
                    label: 'Telegram Users / Events',
                    sublabel: 'Commands, joins & messages',
                  },
                ],
              },
              {
                id: 'atom-s2',
                connectorLabel: 'Event Dispatch',
                nodes: [
                  {
                    id: 'tg-layer',
                    label: 'Telegram Bot Layer',
                    sublabel: 'Role-based command & event routing',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'atom-s3',
                connectorLabel: 'State Sync',
                nodes: [
                  {
                    id: 'gatekeeper',
                    label: 'Gatekeeper',
                    sublabel: 'Member verification',
                  },
                  {
                    id: 'sentinel',
                    label: 'Sentinel',
                    sublabel: 'Anti-spam & security',
                  },
                  {
                    id: 'commander',
                    label: 'Commander',
                    sublabel: 'Broadcasts & leads',
                  },
                ],
              },
              {
                id: 'atom-s4',
                connectorLabel: 'Operator View',
                nodes: [
                  {
                    id: 'shared-state',
                    label: 'Shared Data / State',
                    sublabel: 'Sanitized event & lead records',
                    tone: 'operational',
                  },
                ],
              },
              {
                id: 'atom-s5',
                nodes: [
                  {
                    id: 'streamlit-dash',
                    label: 'Streamlit Dashboard',
                    sublabel: 'dashboard.py operational oversight',
                  },
                ],
              },
            ],
          },
        ],
      },
      controls: {
        summary:
          'Bot credentials, command permissions, rate controls and log sanitization are separated from public community interactions.',
        items: [
          'Bot tokens and configuration secrets managed strictly via environment variables.',
          'Anti-spam throttling and rate-control rules enforced on high-frequency community events.',
          'Explicit operator permission model restricting broadcast and administrative commands.',
          'Structured retry and failure handling for outbound Telegram API calls.',
          'Event logs sanitized to exclude bot tokens and sensitive user identifiers.',
        ],
      },
      outcomeAndEvidence: {
        outcome:
          'Structured community onboarding, moderation and broadcast workflows into distinct functional bot roles with centralized Streamlit visibility. Live community volume metrics are not published without verified operational logs.',
        evidenceChecklist: [
          { label: 'Sanitized bot interaction screenshots hiding user data', verified: false },
          { label: 'Bot responsibility separation diagram', verified: true },
          { label: 'Sample scheduled broadcast using synthetic data', verified: false },
          { label: 'Sanitized event logs free of tokens or sensitive user IDs', verified: false },
          { label: 'Documented retry, failure handling and permission model', verified: true },
        ],
        limitations: [
          'Logical separation across three bots does not imply isolated microservices deployment if modules execute on a single host or shared runtime.',
          'Live member counts, delivery rates and response SLAs are withheld until backed by verifiable audit logs.',
        ],
      },
    },
    {
      id: 'system-04-applied-ai',
      code: 'SYSTEM 04',
      slug: 'applied-ai',
      name: 'Applied AI, Digital Products & Telemetry',
      shortTitle: 'Applied AI, Products & Telemetry',
      audience: 'HR, software engineering teams, enterprise clients, government/GLC and AI product stakeholders',
      status: 'IN-PROGRESS',
      statusNote:
        'Umbrella portfolio across four distinct subprojects spanning PROPOSED concepts, IN-PROGRESS prototypes and IMPLEMENTED personal/lab tooling.',
      summary:
        'Four applied engineering initiatives covering clinical information architecture (HealthAtlas.my), hybrid local/cloud AI media workflows (IqwanStudio), edge voice automation and desktop/lab telemetry.',
      tags: ['Applied AI', 'Ollama', 'HealthTech Concept', 'Edge Automation', 'Telemetry'],
      challenge: {
        context:
          'Beyond trading and enterprise portals, practical systems engineering spans structured health-information concepts, hybrid local-GPU/cloud AI pipelines, edge voice workflows and lightweight desktop telemetry.',
        problem:
          'Experimental AI and personal automation tools are frequently over-claimed as clinical or production-ready platforms, or inadvertently expose internal ports, local IP addresses and private network details.',
        contribution:
          'Architected and prototyped four distinct systems while enforcing strict maturity labels, clinical/privacy disclaimers and complete sanitization of internal host, port and network identifiers.',
      },
      architecture: {
        overview:
          'Each subproject operates on an independent maturity track: HealthAtlas.my is a structured product concept; IqwanEngine Editor / IqwanStudio and the Home Edge Voice Assistant are active prototypes balancing local execution with cloud APIs; and Desktop & Network Telemetry runs as implemented local tooling and controlled lab experiments.',
        components: [
          {
            name: 'HealthAtlas.my',
            role: 'Clinical directory, guided symptom exploration, medication reference and family health tracker concept.',
            status: 'PROPOSED',
          },
          {
            name: 'IqwanEngine Editor / IqwanStudio',
            role: 'Hybrid storyboard-to-video AI workflow combining local Ollama GPU inference with cloud APIs and a local web dashboard.',
            status: 'IN-PROGRESS',
          },
          {
            name: 'Home Edge Voice Assistant',
            role: 'Wake-word triggered assistant prototype with reminder automation and an HTML knowledge-base portal.',
            status: 'IN-PROGRESS',
          },
          {
            name: 'Desktop & Network Telemetry',
            role: 'Python telemetry bridge (ie_wallpaper_telemetry.py) for Lively Wallpaper and Rainmeter, plus controlled VirtualBox/Kali Linux lab experiments.',
            status: 'IMPLEMENTED',
          },
        ],
        diagrams: [
          {
            id: 'applied-ai-hybrid-flow',
            label: 'HYBRID LOCAL / CLOUD AI WORKFLOW (IQWANSTUDIO)',
            badgeVariant: 'gold',
            caption:
              'Illustrative hybrid workflow separating local GPU inference (Ollama) from cloud API tasks with explicit job-status tracking. Internal hostnames and local ports are intentionally withheld.',
            steps: [
              {
                id: 'ai-s1',
                connectorLabel: 'Job Submission',
                nodes: [
                  {
                    id: 'storyboard-input',
                    label: 'Idea / Storyboard Input',
                    sublabel: 'Structured prompt & scene manifest',
                  },
                ],
              },
              {
                id: 'ai-s2',
                connectorLabel: 'Task Routing',
                nodes: [
                  {
                    id: 'local-ollama',
                    label: 'Local GPU Runtime (Ollama)',
                    sublabel: 'Private local inference & drafting',
                    tone: 'operational',
                  },
                  {
                    id: 'cloud-api',
                    label: 'Cloud AI API',
                    sublabel: 'Specialized synthesis tasks',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'ai-s3',
                nodes: [
                  {
                    id: 'job-output',
                    label: 'File & Job Output Manager',
                    sublabel: 'Job status, error handling & sanitized asset storage',
                  },
                ],
              },
            ],
          },
        ],
        subprojects: [
          {
            id: 'healthatlas',
            code: '04.A',
            name: 'HealthAtlas.my',
            status: 'PROPOSED',
            summary:
              'A health-information product concept focused on structured clinical directory information, guided symptom exploration and family health tracking.',
            highlights: [
              'Structured clinical directory & medication reference taxonomy.',
              'Guided symptom exploration workflow and family health tracking model.',
            ],
            disclaimer:
              'CLINICAL & PRIVACY DISCLAIMER: HealthAtlas.my is a product concept and does NOT provide medical diagnosis, clinical treatment or professional medical advice. Any future public deployment requires authoritative medical sources, qualified specialist review and strict health-data privacy controls.',
          },
          {
            id: 'iqwanstudio',
            code: '04.B',
            name: 'IqwanEngine Editor / IqwanStudio',
            status: 'IN-PROGRESS',
            summary:
              'An AI storyboard-to-video workflow combining local GPU execution via Ollama with cloud APIs and a local web dashboard for job orchestration.',
            highlights: [
              'Structured idea/storyboard ingestion and task splitting between local runtime and cloud APIs.',
              'Explicit job status tracking, file/output management and error handling.',
              'Data privacy boundary keeping sensitive drafts on local compute.',
            ],
            disclaimer:
              'SECURITY BOUNDARY: Internal host addresses, local dashboard ports and private development endpoints are intentionally withheld from public documentation.',
          },
          {
            id: 'voice-assistant',
            code: '04.C',
            name: 'Home Edge Voice Assistant & Automation',
            status: 'IN-PROGRESS',
            summary:
              'A local voice-assistant prototype combining wake-word triggers, reminder automation and an HTML portal for personal knowledge-base operations.',
            highlights: [
              'Event-driven reminder automation and structured HTML knowledge-base portal.',
              'Explicit user-control boundaries around voice trigger activation.',
            ],
            disclaimer:
              'PRIVACY & CAPABILITY BOUNDARY: Does not claim continuous always-listening operation or 100% on-device processing for every function unless explicitly verified.',
          },
          {
            id: 'desktop-telemetry',
            code: '04.D',
            name: 'Desktop & Network Telemetry',
            status: 'IMPLEMENTED',
            summary:
              'A Python telemetry bridge (ie_wallpaper_telemetry.py) feeding system metrics to Lively Wallpaper and Rainmeter widgets, alongside controlled VirtualBox/Kali Linux audit lab experiments.',
            highlights: [
              'Lightweight Python bridge collecting desktop resource metrics for live UI widgets.',
              'Controlled virtualized lab environment for network configuration and security audit experiments.',
            ],
            disclaimer:
              'SANITIZATION NOTICE: Internal IP addresses, MAC addresses, Wi-Fi credentials, personal device identifiers and home network topology are strictly excluded.',
          },
        ],
      },
      controls: {
        summary:
          'Privacy boundaries, clinical disclaimers and internal-network sanitization are enforced across all four subprojects.',
        items: [
          'Explicit separation between local inference data and outbound cloud API payloads.',
          'Clinical non-diagnostic disclaimer and specialist-review requirement for HealthAtlas.my.',
          'Complete omission of internal hostnames, local ports, private IPs, MAC addresses and Wi-Fi credentials.',
          'Controlled virtualized lab isolation (VirtualBox/Kali Linux) for network audit experiments.',
        ],
      },
      outcomeAndEvidence: {
        outcome:
          'Demonstrates breadth across product architecture, hybrid local/cloud AI orchestration, edge automation and desktop telemetry while preserving honest maturity labels and strict privacy boundaries.',
        evidenceChecklist: [
          { label: 'Individual status summary for each of the 4 subprojects', verified: true },
          { label: 'Hybrid AI / editor workflow diagram', verified: true },
          { label: 'Sanitized screenshots free of internal ports and private data', verified: false },
          { label: 'Documented local vs. cloud data-flow boundaries', verified: true },
          { label: 'Clinical and voice-privacy disclaimers published', verified: true },
        ],
        limitations: [
          'HealthAtlas.my is a proposed concept and has not undergone clinical validation or regulatory review.',
          'IqwanStudio and the Home Edge Voice Assistant are active prototypes; production SLAs and benchmarks are not claimed.',
        ],
      },
    },
  ],
  ms: [
    {
      id: 'system-01-owlfx',
      code: 'SISTEM 01',
      slug: 'owlfx',
      name: 'Ekosistem Web Perusahaan OWLFX, Portal MIB & Audit Automatik',
      shortTitle: 'Ekosistem Perusahaan & Audit OWLFX',
      audience: 'Pemilik perniagaan, rangkaian MIB, pemimpin operasi dan pemegang taruh fintech',
      status: 'OWNER-PROVIDED',
      statusNote:
        'Portal web teras dan alat operasi didokumentasikan daripada inventori pemilik; angka skala khusus dan status integrasi langsung tertakluk kepada pengesahan rasmi.',
      summary:
        'Persekitaran portal web, dashboard MIB, penyelarasan data klien dan audit yang menghubungkan sumber broker luaran, penyimpanan pangkalan data berstruktur dan pelaporan operasi.',
      tags: ['Infrastruktur Web', 'Supabase', 'Penyelarasan Broker', 'Kawalan Audit', 'Vercel'],
      challenge: {
        context:
          'Operasi Multi-Introducing Broker (MIB) dan aliran kerja klien teknologi kewangan memerlukan keterlihatan bersepadu merangkumi portal pendaftaran, paparan risikan pasaran, alat audit pentadbiran dan ekosistem broker luaran.',
        problem:
          'Rekod klien, dashboard rakan kongsi dan kemas kini operasi terpecah antara portal berasingan dan hamparan manual, sekali gus mewujudkan geseran penyelarasan antara data API broker luaran dan rekod operasi dalaman.',
        contribution:
          'Mereka bentuk dan mengintegrasikan seni bina portal web, antara muka audit pentadbiran, paparan dashboard rakan kongsi, lapisan penyelarasan data berstruktur serta sambungan komunikasi operasi.',
      },
      architecture: {
        overview:
          'Data broker dan pasaran luaran masuk melalui integrasi API sebelah pelayan serta lapisan pengesahan/pemetaan sebelum disimpan dalam Supabase. Paparan audit pentadbiran dan dashboard rakan kongsi/AppSheet menggunakan skop akses yang diasingkan untuk pelaporan operasi.',
        components: [
          {
            name: 'owlfx.my',
            role: 'Portal web utama, aliran pendaftaran (/daftar) dan Macro Intelligence Terminal (/news).',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'admin.owlfx.my',
            role: 'Panel pentadbiran yang merangkumi modul Institutional Audit dan Kick Studio.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'dashboard.owlfx.my',
            role: 'Portal dashboard ekosistem MIB untuk aliran kerja PU Prime dan VT Markets, dihoskan pada Vercel.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'AppSheet — Owl Algo Dashboard',
            role: 'Paparan dashboard operasi untuk pemantauan aliran kerja harian.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'AppSheet — OWL DATABASE',
            role: 'Pengurusan data operasi berstruktur dan paparan rekod ekosistem.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'OWLFX Assistant',
            role: 'Integrasi komunikasi yang dinyatakan menggunakan Meta WhatsApp Business Cloud API.',
            status: 'NEEDS-VERIFICATION',
          },
        ],
        diagrams: [
          {
            id: 'owlfx-logical-flow',
            label: 'SENI BINA LOGIK',
            badgeVariant: 'warning',
            caption:
              'Aliran data logik daripada sumber broker luaran melalui pengesahan dan penyimpanan kepada pengguna pentadbiran serta dashboard yang diasingkan. Nama jadual dalaman sengaja tidak dipaparkan.',
            steps: [
              {
                id: 'owlfx-s1',
                connectorLabel: 'Integrasi API',
                nodes: [
                  {
                    id: 'broker-source',
                    label: 'Sumber Broker / Data Luaran',
                    sublabel: 'Valetax API & suapan rakan kongsi',
                  },
                ],
              },
              {
                id: 'owlfx-s2',
                connectorLabel: 'Muatan Ternormal',
                nodes: [
                  {
                    id: 'validation-mapping',
                    label: 'Lapisan Pengesahan & Pemetaan',
                    sublabel: 'Semakan skema & percanggahan sebelah pelayan',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'owlfx-s3',
                connectorLabel: 'Akses Mengikut Peranan',
                nodes: [
                  {
                    id: 'supabase-storage',
                    label: 'Penyimpanan Supabase',
                    sublabel: 'Rekod hubungan tersanitasi & RLS',
                    tone: 'operational',
                  },
                ],
              },
              {
                id: 'owlfx-s4',
                connectorLabel: 'Output Agregat',
                nodes: [
                  {
                    id: 'admin-audit',
                    label: 'Admin / Audit',
                    sublabel: 'admin.owlfx.my',
                  },
                  {
                    id: 'dashboard-appsheet',
                    label: 'Dashboard / AppSheet',
                    sublabel: 'dashboard.owlfx.my & AppSheet',
                  },
                ],
              },
              {
                id: 'owlfx-s5',
                nodes: [
                  {
                    id: 'operational-reporting',
                    label: 'Pelaporan Operasi',
                    sublabel: 'Penyelarasan & keterlihatan audit',
                  },
                ],
              },
            ],
          },
        ],
      },
      controls: {
        summary:
          'Pengasingan akses, pengasingan kelayakan di pelayan sahaja dan pengelogan audit tanpa data sensitif mengawal pergerakan data antara suapan luaran dan dashboard dalaman.',
        items: [
          'Pengasingan akses least-privilege antara peranan audit pentadbiran dan pengguna dashboard biasa.',
          'Reka bentuk polisi Supabase Row Level Security (RLS) disemak merentasi peranan pengguna berbeza sebelum kebergantungan produksi.',
          'Kunci API broker dan kelayakan service-role diasingkan sepenuhnya dalam persekitaran pelayan.',
          'Pengesahan tandatangan webhook diwajibkan bagi sebarang endpoint panggilan balik luaran.',
          'Log audit distrukturkan supaya tidak merekodkan kata laluan, token akses atau data peribadi pelanggan yang tidak perlu.',
          'Demonstrasi awam dihadkan kepada rekod sintetik atau data agregat yang telah disanitasi.',
        ],
      },
      outcomeAndEvidence: {
        outcome:
          'Membangunkan persekitaran web dan operasi bersepadu untuk pengurusan data klien, penyelarasan data broker dan keterlihatan pentadbiran. Angka skala khusus hanya diterbitkan apabila disokong oleh rekod yang disahkan.',
        evidenceChecklist: [
          { label: 'Tangkapan skrin portal utama tersanitasi tanpa data peribadi', verified: false },
          { label: 'Paparan dashboard menggunakan data sintetik atau agregat', verified: false },
          { label: 'Rajah seni bina API → pengesahan → pangkalan data → dashboard', verified: true },
          { label: 'Contoh laporan penyelarasan percanggahan yang disanitasi', verified: false },
          { label: 'Bukti ujian RLS dan pengasingan peranan yang disahkan', verified: false },
          { label: 'Pengesahan snapshot teraudit bagi sebarang angka skala pengguna', verified: false },
        ],
        limitations: [
          'Rujukan skala pengguna terdahulu (seperti jumlah akaun berdaftar) tidak diterbitkan sebagai dakwaan rasmi sehingga definisi snapshot, tarikh dan query agregat disahkan.',
          'Penyebutan ekosistem broker rakan kongsi (PU Prime, VT Markets, Valetax API) menerangkan konteks integrasi sahaja dan tidak memberi gambaran pengesahan komersial.',
          'Nama jadual pangkalan data dalaman dan struktur operasi sensitif sengaja tidak didedahkan pada laman awam.',
        ],
      },
    },
    {
      id: 'system-02-qfx',
      code: 'SISTEM 02',
      slug: 'qfx',
      name: 'Skrip Pine Kuantitatif QFX & Saluran Pelaksanaan Algoritma Hibrid',
      shortTitle: 'Saluran Pelaksanaan Kuantitatif QFX',
      audience: 'Rangkaian MIB, klien teknologi dagangan kuantitatif, pembangun dan ketua teknikal',
      status: 'OWNER-PROVIDED',
      statusNote:
        'Membezakan secara jelas prototaip pembangunan tempatan (Ngrok + Windows Task Scheduler) daripada seni bina sasaran terurus (Linux VPS, Docker/systemd, nod MT5 berasingan).',
      summary:
        'Saluran isyarat-ke-pelaksanaan kuantitatif hibrid yang menghubungkan amaran TradingView Pine Script kepada lapisan pengesahan FastAPI, enjin risiko Python dan jambatan MetaTrader 5 terasing.',
      tags: ['Pine Script v5/v6', 'FastAPI', 'Enjin Risiko Python', 'MetaTrader 5', 'Keselamatan Webhook'],
      challenge: {
        context:
          'Aliran kerja dagangan kuantitatif sering bermula daripada indikator TradingView Pine Script, namun penukaran amaran carta kepada pelaksanaan MetaTrader 5 memerlukan semakan risiko deterministik dan sempadan operasi yang ketat.',
        problem:
          'Pelaksanaan terus daripada amaran ke broker tanpa pengesahan skema, perlindungan amaran pendua dan pengiraan saiz posisi berasaskan kontrak mendedahkan akaun kepada muatan rosak, risiko ulangan dan saiz lot tidak terkawal.',
        contribution:
          'Membina logik indikator Pine Script tersuai, lapisan penerimaan dan pengesahan webhook FastAPI, peraturan penilaian risiko Python, jambatan pelaksanaan MT5 serta pelan migrasi berstruktur daripada prototaip tempatan kepada pengehosan terurus.',
      },
      architecture: {
        overview:
          'Saluran ini memisahkan penjanaan isyarat (TradingView Pine Script) daripada pengesahan webhook (FastAPI), penilaian risiko deterministik (Python Risk Engine) dan pelaksanaan terminal (MetaTrader 5). Pembangunan tempatan menggunakan Ngrok dan Windows Task Scheduler, manakala seni bina produksi sasaran mengasingkan lapisan API/kontena Linux di belakang ingress HTTPS terurus serta berkomunikasi melalui pautan peribadi terautentikasi ke nod pelaksanaan MT5 khusus.',
        components: [
          {
            name: 'TradingView Pine Script v5/v6',
            role: 'Indikator & projek isyarat: Atommota FX, OWLAlgo Premium v9.1, OWLFX ZeroDivisionEngine v5, OWLFX-VIP-SMC (jemputan sahaja apabila kawalan akses diaktifkan).',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Webhook & Pengesah FastAPI',
            role: 'Menerima muatan JSON amaran, mengesahkan skema/versi, menyemak tandatangan dan menguatkuasakan peraturan ulangan/idempotency.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Enjin Risiko Python',
            role: 'Menilai had risiko, saiz posisi berasaskan kontrak, sempadan SL/TP dan keputusan kebenaran dagangan.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Terminal MT5 + Jambatan Python',
            role: 'Menterjemah arahan enjin risiko yang diluluskan kepada arahan pelaksanaan MetaTrader 5 pada nod pelaksanaan terasing.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Ngrok & Windows Task Scheduler',
            role: 'Terowong pembangunan tempatan dan pemula/watchdog prototaip sahaja — bukan seni bina deployment perusahaan sasaran.',
            status: 'IN-PROGRESS',
          },
        ],
        diagrams: [
          {
            id: 'qfx-local-prototype',
            label: 'LOCAL DEVELOPMENT / PROTOTYPE',
            badgeVariant: 'warning',
            caption:
              'PEMBANGUNAN TEMPATAN / PROTOTAIP SAHAJA: Ngrok dan Windows Task Scheduler digunakan untuk ujian amaran tempatan dan pemulihan proses prototaip. Ia bukan topologi produksi sasaran.',
            steps: [
              {
                id: 'qfx-dev-1',
                connectorLabel: 'Ujian Webhook',
                nodes: [
                  {
                    id: 'tv-dev',
                    label: 'Amaran TradingView',
                    sublabel: 'Muatan JSON Pine Script v5/v6',
                  },
                ],
              },
              {
                id: 'qfx-dev-2',
                connectorLabel: 'Terowong Tempatan',
                nodes: [
                  {
                    id: 'ngrok-dev',
                    label: 'Terowong Pembangunan Ngrok',
                    sublabel: 'Ingress prototaip tempatan sahaja',
                    tone: 'warning',
                  },
                ],
              },
              {
                id: 'qfx-dev-3',
                connectorLabel: 'IPC Tempatan',
                nodes: [
                  {
                    id: 'fastapi-dev',
                    label: 'FastAPI Tempatan / Enjin Risiko Python',
                    sublabel: 'Pengesahan & saiz posisi pada mesin pembangunan',
                  },
                ],
              },
              {
                id: 'qfx-dev-4',
                nodes: [
                  {
                    id: 'mt5-dev',
                    label: 'Terminal / Jambatan MT5 Tempatan',
                    sublabel: 'Windows Task Scheduler (permulaan / watchdog prototaip sahaja)',
                    tone: 'warning',
                  },
                ],
              },
            ],
          },
          {
            id: 'qfx-target-deployment',
            label: 'TARGET DEPLOYMENT TOPOLOGY',
            badgeVariant: 'gold',
            caption:
              'TOPOLOGI DEPLOYMENT SASARAN (PELAN MIGRASI): Memisahkan ingress HTTPS terurus dan lapisan API/risiko Linux dalam Docker daripada nod pelaksanaan MT5 terasing yang disambungkan melalui pautan peribadi terautentikasi.',
            steps: [
              {
                id: 'qfx-tgt-1',
                connectorLabel: 'HTTPS JSON',
                nodes: [
                  {
                    id: 'tv-tgt',
                    label: 'Amaran TradingView / Pine Script',
                    sublabel: 'Peristiwa webhook bertandatangan',
                  },
                ],
              },
              {
                id: 'qfx-tgt-2',
                connectorLabel: 'Penamatan TLS',
                nodes: [
                  {
                    id: 'waf-tgt',
                    label: 'DNS + WAF / Ingress Selamat',
                    sublabel: 'Cloudflare atau reverse proxy setara',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'qfx-tgt-3',
                connectorLabel: 'Pautan Peribadi Terautentikasi (VPN / mTLS)',
                nodes: [
                  {
                    id: 'vps-tgt',
                    label: 'Linux VPS / Hos Kontena Terurus',
                    sublabel:
                      'FastAPI dalam Docker + polisi mula semula systemd · Pengesahan Skema/Tandatangan · Idempotency · Polisi Risiko · Log Audit',
                    tone: 'operational',
                  },
                ],
              },
              {
                id: 'qfx-tgt-4',
                connectorLabel: 'Arahan Jambatan',
                nodes: [
                  {
                    id: 'mt5-node-tgt',
                    label: 'Nod Pelaksanaan MT5 Khusus',
                    sublabel: 'Windows VPS terasing apabila diperlukan oleh runtime MT5',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'qfx-tgt-5',
                nodes: [
                  {
                    id: 'mt5-terminal-tgt',
                    label: 'Terminal MT5 + Jambatan Python',
                    sublabel: 'Proses pelaksanaan dipantau & semakan kesihatan',
                  },
                ],
              },
            ],
          },
        ],
        migrationPath: {
          title: 'Laluan Migrasi & Tanggungjawab Operasi',
          intro:
            'Peralihan daripada prototaip stesen kerja kepada operasi terkawal memerlukan pemisahan yang jelas antara alat pembangunan, persekitaran rintis dan sasaran produksi.',
          rows: [
            {
              stage: 'Pembangunan tempatan',
              deploymentChoice: 'Mesin tempatan + terowong ujian Ngrok',
              description:
                'Ingress pembangunan untuk menguji amaran TradingView; bukan pengehosan produksi.',
            },
            {
              stage: 'Rintis terkawal',
              deploymentChoice: 'VPS terurus kecil atau hos kontena, ingress HTTPS, akses terhad dan pemantauan',
              description:
                'Persekitaran rintis dengan tetingkap operasi yang jelas dan prosedur pemulihan terdokumentasi.',
            },
            {
              stage: 'Sasaran produksi',
              deploymentChoice: 'Linux VPS/hos terurus menjalankan FastAPI dalam Docker, reverse proxy atau Cloudflare Tunnel, penyeliaan systemd dan log dipantau',
              description:
                'Lapisan pemprosesan webhook/risiko terurus; kesediaan produksi tertakluk kepada ujian beban, keselamatan, pemulihan dan failover.',
            },
            {
              stage: 'Pelaksanaan MT5',
              deploymentChoice: 'Windows VPS/nod khusus apabila diperlukan oleh kebergantungan terminal/runtime MT5',
              description:
                'Hos pelaksanaan terasing dengan akses rangkaian peribadi, proses terminal dipantau dan pemulihan terdokumentasi.',
            },
          ],
          operationalNotes: [
            'Gunakan polisi mula semula Docker dan penyeliaan systemd bagi lapisan API dan pemprosesan risiko Linux.',
            'Kekalkan jambatan MT5 pada nod pelaksanaan berasingan dengan akses terhad apabila kebergantungan platform memerlukan Windows dan bukannya mengandaikan keserasian kontena Linux.',
            'Sambungkan lapisan API/risiko dan nod pelaksanaan MT5 melalui rangkaian peribadi/VPN atau saluran mTLS; jangan dedahkan antara muka kawalan MT5 ke internet awam.',
            'Satu VPS tunggal bukanlah ketersediaan tinggi (HA) — failover, redundansi, pemulihan bencana dan uptime 24/7 tidak didakwa selagi belum dilaksanakan dan diuji.',
          ],
        },
      },
      controls: {
        summary:
          'Setiap isyarat masuk melalui pintu semakan struktur, kriptografi, ulangan dan polisi risiko sebelum sebarang arahan pesanan dihantar ke jambatan pelaksanaan.',
        items: [
          'Pengesahan skema dan versi muatan sebelum penilaian risiko.',
          'Pengesahan sumber webhook dan semakan tandatangan.',
          'Pengesanan idempotency / amaran pendua untuk mengelakkan pelaksanaan berganda.',
          'Had retry dan timeout yang jelas merentasi panggilan webhook dan jambatan.',
          'Semakan had risiko pra-dagangan dan pengiraan saiz posisi berasaskan kontrak.',
          'Pengelogan keputusan berstruktur yang merekodkan status ACCEPTED, REJECTED atau ERROR.',
          'Pengasingan kelayakan dan perlindungan harta intelek Pine Script (tiada pendedahan kod sumber atau parameter sulit).',
        ],
      },
      outcomeAndEvidence: {
        outcome:
          'Membentuk seni bina pelaksanaan Pine Script-ke-MT5 yang modular dengan laluan migrasi tempatan-ke-terurus yang jelas serta peraturan pengesahan risiko deterministik. Metrik prestasi dagangan dan latensi langsung sengaja tidak diterbitkan tanpa metodologi ujian terkawal.',
        evidenceChecklist: [
          { label: 'Rajah aliran Pine Script → FastAPI → Enjin Risiko → MT5', verified: true },
          { label: 'Contoh muatan webhook JSON tersanitasi tanpa kelayakan sebenar', verified: true },
          { label: 'Senarai semakan skema dan pagar risiko terdokumentasi', verified: true },
          { label: 'Tangkapan skrin indikator tersanitasi yang menyembunyikan parameter sensitif', verified: false },
          { label: 'Log ujian yang menunjukkan aliran ACCEPTED / REJECTED', verified: false },
          { label: 'Rekod ujian watchdog dan pemulihan proses yang disahkan', verified: false },
        ],
        limitations: [
          'Tidak mendakwa ketepatan tinggi, sifar gangguan, latensi rendah atau keuntungan; sebarang metrik latensi masa hadapan mesti menyatakan titik mula/akhir, bilangan sampel, persekitaran dan metodologi median/persentil.',
          'Topologi Linux VPS + nod MT5 khusus menggambarkan seni bina migrasi yang dirancang dan bukannya kluster produksi berbilang nod yang telah sedia beroperasi.',
          'Kod sumber Pine Script proprietari dan parameter strategi dalaman adalah harta intelek terlindung dan tidak didedahkan secara awam.',
        ],
      },
    },
    {
      id: 'system-03-atommota',
      code: 'SISTEM 03',
      slug: 'atommota',
      name: 'Infrastruktur Bot Teragih & Automasi Komuniti AtommotA',
      shortTitle: 'Infrastruktur Bot AtommotA',
      audience: 'Rangkaian MIB, pengendali komuniti, pasukan khidmat pelanggan dan pengurus operasi',
      status: 'OWNER-PROVIDED',
      statusNote:
        'Pemisahan logik berbilang bot dan dashboard operasi Streamlit didokumentasikan daripada inventori seni bina pemilik.',
      summary:
        'Ekosistem automasi Telegram berbilang bot yang memisahkan pengesahan ahli, perlindungan anti-spam komuniti, penyiaran berjadual dan penjejakan prospek melalui dashboard operasi Streamlit.',
      tags: ['Bot Telegram', 'Python', 'Streamlit', 'Automasi Komuniti', 'Penjejakan Prospek'],
      challenge: {
        context:
          'Komuniti dagangan dan teknologi yang berkembang memerlukan pengesahan kemasukan yang konsisten, moderasi spam, pengumuman berjadual dan penjejakan prospek berstruktur tanpa kesesakan moderator manual.',
        problem:
          'Menggabungkan semakan kemasukan, peraturan moderasi, penjadualan siaran dan penjejakan prospek ke dalam satu skrip monolitik menyukarkan kawalan kebenaran, had kadar dan keterlihatan operasi.',
        contribution:
          'Mengasingkan automasi komuniti kepada tiga modul bot khusus mengikut peranan yang disokong oleh keadaan kongsi dan dashboard kawalan operasi Streamlit.',
      },
      architecture: {
        overview:
          'Peristiwa pengguna Telegram memasuki lapisan bot dan disalurkan secara logik kepada Gatekeeper (pengesahan), Sentinel (anti-spam/keselamatan) atau Commander (penyiaran/penjejakan prospek). Keadaan operasi kongsi menyalurkan data kepada dashboard Streamlit untuk pemantauan pengendali.',
        components: [
          {
            name: 'Atom_GatekeeperBot',
            role: 'Pengesahan kemasukan ahli dan kawalan akses pendaftaran.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Atom_SentinelBot',
            role: 'Penapisan anti-spam komuniti dan pemantauan moderasi automatik.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'Atom_CommanderBot',
            role: 'Penyiaran berjadual dan penjejakan prospek berstruktur.',
            status: 'OWNER-PROVIDED',
          },
          {
            name: 'dashboard.py / Streamlit',
            role: 'Dashboard kawalan operasi untuk menyemak aktiviti bot dan ringkasan prospek.',
            status: 'OWNER-PROVIDED',
          },
        ],
        diagrams: [
          {
            id: 'atommota-logical-flow',
            label: 'PEMISAHAN TANGGUNGJAWAB SECARA LOGIK',
            badgeVariant: 'warning',
            caption:
              'Menggambarkan pemisahan tanggungjawab secara logik merentasi modul Gatekeeper, Sentinel dan Commander. Ia tidak didakwa sebagai pengasingan microservices penuh sekiranya bot berjalan dalam satu proses atau hos.',
            steps: [
              {
                id: 'atom-s1',
                connectorLabel: 'Webhook / Polling',
                nodes: [
                  {
                    id: 'tg-users',
                    label: 'Pengguna / Peristiwa Telegram',
                    sublabel: 'Arahan, kemasukan & mesej',
                  },
                ],
              },
              {
                id: 'atom-s2',
                connectorLabel: 'Penghalaan Peristiwa',
                nodes: [
                  {
                    id: 'tg-layer',
                    label: 'Lapisan Bot Telegram',
                    sublabel: 'Penghalaan arahan & peristiwa mengikut peranan',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'atom-s3',
                connectorLabel: 'Penyelarasan Keadaan',
                nodes: [
                  {
                    id: 'gatekeeper',
                    label: 'Gatekeeper',
                    sublabel: 'Pengesahan ahli',
                  },
                  {
                    id: 'sentinel',
                    label: 'Sentinel',
                    sublabel: 'Anti-spam & keselamatan',
                  },
                  {
                    id: 'commander',
                    label: 'Commander',
                    sublabel: 'Siaran & prospek',
                  },
                ],
              },
              {
                id: 'atom-s4',
                connectorLabel: 'Paparan Pengendali',
                nodes: [
                  {
                    id: 'shared-state',
                    label: 'Data / Keadaan Kongsi',
                    sublabel: 'Rekod peristiwa & prospek tersanitasi',
                    tone: 'operational',
                  },
                ],
              },
              {
                id: 'atom-s5',
                nodes: [
                  {
                    id: 'streamlit-dash',
                    label: 'Dashboard Streamlit',
                    sublabel: 'Pemantauan operasi dashboard.py',
                  },
                ],
              },
            ],
          },
        ],
      },
      controls: {
        summary:
          'Kelayakan bot, kebenaran arahan, kawalan kadar dan sanitasi log diasingkan daripada interaksi komuniti awam.',
        items: [
          'Token bot dan konfigurasi rahsia diuruskan secara ketat melalui pemboleh ubah persekitaran.',
          'Peraturan pendikitan anti-spam dan kawalan kadar dikuatkuasakan pada peristiwa komuniti berfrekuensi tinggi.',
          'Model kebenaran pengendali yang jelas menghadkan arahan siaran dan pentadbiran.',
          'Pengendalian retry dan kegagalan berstruktur bagi panggilan keluar API Telegram.',
          'Log peristiwa disanitasi supaya tidak mengandungi token bot atau pengecam pengguna sensitif.',
        ],
      },
      outcomeAndEvidence: {
        outcome:
          'Menstrukturkan aliran kerja pengesahan komuniti, moderasi dan penyiaran kepada peranan bot yang berasingan dengan keterlihatan terpusat melalui Streamlit. Metrik volum komuniti langsung tidak diterbitkan tanpa log operasi yang disahkan.',
        evidenceChecklist: [
          { label: 'Tangkapan skrin interaksi bot tersanitasi tanpa data pengguna', verified: false },
          { label: 'Rajah pemisahan tanggungjawab bot', verified: true },
          { label: 'Contoh siaran berjadual menggunakan data sintetik', verified: false },
          { label: 'Log peristiwa tersanitasi tanpa token atau ID pengguna sensitif', verified: false },
          { label: 'Model retry, pengendalian kegagalan dan kebenaran terdokumentasi', verified: true },
        ],
        limitations: [
          'Pemisahan logik merentasi tiga bot tidak bermaksud deployment microservices terasing sekiranya modul berjalan pada satu hos atau runtime kongsi.',
          'Bilangan ahli langsung, kadar penghantaran dan SLA respons tidak diterbitkan tanpa log audit yang boleh disahkan.',
        ],
      },
    },
    {
      id: 'system-04-applied-ai',
      code: 'SISTEM 04',
      slug: 'applied-ai',
      name: 'AI Gunaan, Produk Digital & Telemetri',
      shortTitle: 'AI Gunaan, Produk & Telemetri',
      audience: 'HR, pasukan kejuruteraan perisian, klien perusahaan, agensi kerajaan/GLC dan pemegang taruh produk AI',
      status: 'IN-PROGRESS',
      statusNote:
        'Portfolio payung bagi empat subprojek berbeza merangkumi konsep CADANGAN, prototaip DALAM PEMBANGUNAN dan alat peribadi/makmal yang DILAKSANAKAN.',
      summary:
        'Empat inisiatif kejuruteraan gunaan merangkumi seni bina maklumat kesihatan (HealthAtlas.my), aliran kerja media AI hibrid tempatan/awan (IqwanStudio), automasi suara pinggir dan telemetri desktop/makmal.',
      tags: ['AI Gunaan', 'Ollama', 'Konsep HealthTech', 'Automasi Pinggir', 'Telemetri'],
      challenge: {
        context:
          'Di luar portal perusahaan dan sistem dagangan, kejuruteraan sistem praktikal turut merangkumi konsep maklumat kesihatan berstruktur, saluran AI GPU tempatan/awan hibrid, aliran kerja suara pinggir dan telemetri desktop ringan.',
        problem:
          'Alat AI eksperimental dan automasi peribadi sering didakwa secara berlebihan sebagai platform klinikal atau produksi, atau secara tidak sengaja mendedahkan port dalaman, alamat IP tempatan dan butiran rangkaian peribadi.',
        contribution:
          'Mereka bentuk dan membangunkan prototaip empat sistem berbeza sambil menguatkuasakan label kematangan yang jujur, penafian klinikal/privasi serta sanitasi penuh pengecam hos, port dan rangkaian dalaman.',
      },
      architecture: {
        overview:
          'Setiap subprojek beroperasi pada landasan kematangan tersendiri: HealthAtlas.my ialah konsep produk berstruktur; IqwanEngine Editor / IqwanStudio dan Pembantu Suara Pinggir Rumah ialah prototaip aktif yang mengimbangi pelaksanaan tempatan dengan API awan; manakala Telemetri Desktop & Rangkaian berjalan sebagai alat tempatan terlaksana dan eksperimen makmal terkawal.',
        components: [
          {
            name: 'HealthAtlas.my',
            role: 'Konsep direktori klinikal, penerokaan simptom berpandu, rujukan ubat dan penjejak kesihatan keluarga.',
            status: 'PROPOSED',
          },
          {
            name: 'IqwanEngine Editor / IqwanStudio',
            role: 'Aliran kerja AI storyboard-ke-video hibrid yang menggabungkan inferens GPU tempatan Ollama dengan API awan serta dashboard web tempatan.',
            status: 'IN-PROGRESS',
          },
          {
            name: 'Pembantu Suara Pinggir Rumah',
            role: 'Prototaip pembantu berpicu kata kunci dengan automasi peringatan dan portal pangkalan pengetahuan HTML.',
            status: 'IN-PROGRESS',
          },
          {
            name: 'Telemetri Desktop & Rangkaian',
            role: 'Jambatan telemetri Python (ie_wallpaper_telemetry.py) untuk Lively Wallpaper dan Rainmeter, serta eksperimen makmal VirtualBox/Kali Linux terkawal.',
            status: 'IMPLEMENTED',
          },
        ],
        diagrams: [
          {
            id: 'applied-ai-hybrid-flow',
            label: 'ALIRAN KERJA AI TEMPATAN / AWAN HIBRID (IQWANSTUDIO)',
            badgeVariant: 'gold',
            caption:
              'Aliran kerja hibrid ilustrasi yang memisahkan inferens GPU tempatan (Ollama) daripada tugasan API awan dengan penjejakan status kerja yang jelas. Nama hos dalaman dan port tempatan sengaja tidak didedahkan.',
            steps: [
              {
                id: 'ai-s1',
                connectorLabel: 'Penyerahan Kerja',
                nodes: [
                  {
                    id: 'storyboard-input',
                    label: 'Input Idea / Storyboard',
                    sublabel: 'Prompt berstruktur & manifes adegan',
                  },
                ],
              },
              {
                id: 'ai-s2',
                connectorLabel: 'Penghalaan Tugasan',
                nodes: [
                  {
                    id: 'local-ollama',
                    label: 'Runtime GPU Tempatan (Ollama)',
                    sublabel: 'Inferens & draf tempatan peribadi',
                    tone: 'operational',
                  },
                  {
                    id: 'cloud-api',
                    label: 'API AI Awan',
                    sublabel: 'Tugasan sintesis khusus',
                    tone: 'gold',
                  },
                ],
              },
              {
                id: 'ai-s3',
                nodes: [
                  {
                    id: 'job-output',
                    label: 'Pengurus Fail & Output Kerja',
                    sublabel: 'Status kerja, pengendalian ralat & simpanan aset tersanitasi',
                  },
                ],
              },
            ],
          },
        ],
        subprojects: [
          {
            id: 'healthatlas',
            code: '04.A',
            name: 'HealthAtlas.my',
            status: 'PROPOSED',
            summary:
              'Konsep produk maklumat kesihatan yang memfokuskan maklumat direktori klinikal berstruktur, penerokaan simptom berpandu dan penjejakan kesihatan keluarga.',
            highlights: [
              'Taksonomi direktori klinikal berstruktur dan rujukan ubat.',
              'Aliran penerokaan simptom berpandu dan model penjejakan kesihatan keluarga.',
            ],
            disclaimer:
              'PENAFIAN KLINIKAL & PRIVASI: HealthAtlas.my ialah konsep produk dan TIDAK menyediakan diagnosis perubatan, rawatan klinikal atau nasihat perubatan profesional. Sebarang pembangunan awam masa hadapan memerlukan sumber berautoriti, semakan pakar bertauliah dan kawalan privasi data kesihatan yang ketat.',
          },
          {
            id: 'iqwanstudio',
            code: '04.B',
            name: 'IqwanEngine Editor / IqwanStudio',
            status: 'IN-PROGRESS',
            summary:
              'Aliran kerja AI storyboard-ke-video yang menggabungkan pelaksanaan GPU tempatan melalui Ollama bersama API awan dan dashboard web tempatan untuk orkestrasi kerja.',
            highlights: [
              'Kemasukan idea/storyboard berstruktur dan pembahagian tugasan antara runtime tempatan dan API awan.',
              'Penjejakan status kerja yang jelas, pengurusan fail/output dan pengendalian ralat.',
              'Sempadan privasi data yang mengekalkan draf sensitif pada pengkomputeran tempatan.',
            ],
            disclaimer:
              'SEMPADAN KESELAMATAN: Alamat hos dalaman, port dashboard tempatan dan endpoint pembangunan peribadi sengaja tidak didedahkan pada halaman awam.',
          },
          {
            id: 'voice-assistant',
            code: '04.C',
            name: 'Pembantu Suara Pinggir Rumah & Automasi',
            status: 'IN-PROGRESS',
            summary:
              'Prototaip pembantu suara tempatan yang menggabungkan pencetus kata kunci, automasi peringatan dan portal HTML untuk operasi pangkalan pengetahuan peribadi.',
            highlights: [
              'Automasi peringatan berasaskan peristiwa dan portal pangkalan pengetahuan HTML berstruktur.',
              'Sempadan kawalan pengguna yang jelas terhadap pengaktifan pencetus suara.',
            ],
            disclaimer:
              'SEMPADAN PRIVASI & KEUPAYAAN: Tidak mendakwa operasi pendengaran berterusan (always-listening) atau pemprosesan 100% pada peranti bagi semua fungsi kecuali dibuktikan secara khusus.',
          },
          {
            id: 'desktop-telemetry',
            code: '04.D',
            name: 'Telemetri Desktop & Rangkaian',
            status: 'IMPLEMENTED',
            summary:
              'Jambatan telemetri Python (ie_wallpaper_telemetry.py) yang menyalurkan metrik sistem kepada widget Lively Wallpaper dan Rainmeter, bersama eksperimen makmal audit VirtualBox/Kali Linux terkawal.',
            highlights: [
              'Jambatan Python ringan yang mengumpul metrik sumber desktop untuk paparan widget langsung.',
              'Persekitaran makmal maya terkawal bagi konfigurasi rangkaian dan eksperimen audit keselamatan.',
            ],
            disclaimer:
              'NOTIS SANITASI: Alamat IP dalaman, alamat MAC, kelayakan Wi-Fi, pengecam peranti peribadi dan topologi rangkaian rumah dikecualikan sepenuhnya.',
          },
        ],
      },
      controls: {
        summary:
          'Sempadan privasi, penafian klinikal dan sanitasi rangkaian dalaman dikuatkuasakan merentasi keempat-empat subprojek.',
        items: [
          'Pengasingan jelas antara data inferens tempatan dan muatan API awan keluar.',
          'Penafian bukan diagnostik klinikal dan keperluan semakan pakar bagi HealthAtlas.my.',
          'Pengecualian penuh nama hos dalaman, port tempatan, IP peribadi, alamat MAC dan kelayakan Wi-Fi.',
          'Pengasingan makmal maya terkawal (VirtualBox/Kali Linux) bagi eksperimen audit rangkaian.',
        ],
      },
      outcomeAndEvidence: {
        outcome:
          'Menunjukkan keluasan keupayaan merentasi seni bina produk, orkestrasi AI tempatan/awan hibrid, automasi pinggir dan telemetri desktop sambil mengekalkan label kematangan yang jujur serta sempadan privasi yang ketat.',
        evidenceChecklist: [
          { label: 'Ringkasan status individu bagi setiap satu daripada 4 subprojek', verified: true },
          { label: 'Rajah aliran kerja AI / editor hibrid', verified: true },
          { label: 'Tangkapan skrin tersanitasi tanpa port dalaman dan data peribadi', verified: false },
          { label: 'Sempadan aliran data tempatan lwn. awan terdokumentasi', verified: true },
          { label: 'Penafian klinikal dan privasi suara diterbitkan', verified: true },
        ],
        limitations: [
          'HealthAtlas.my ialah konsep cadangan dan belum menjalani pengesahan klinikal atau semakan kawal selia.',
          'IqwanStudio dan Pembantu Suara Pinggir Rumah ialah prototaip aktif; SLA produksi dan penanda aras prestasi tidak didakwa.',
        ],
      },
    },
  ],
};

export function getCaseStudies(locale: SupportedLocale): CaseStudy[] {
  return caseStudiesByLocale[locale];
}

export function getCaseStudiesSectionLabels(
  locale: SupportedLocale,
): CaseStudiesSectionLabels {
  return sectionLabels[locale];
}
