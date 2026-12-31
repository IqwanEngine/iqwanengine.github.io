export type EvidenceCertaintyStatus =
  | "OWNER-PROVIDED"
  | "IMPLEMENTED"
  | "IN-PROGRESS"
  | "PROPOSED"
  | "SIMULATED"
  | "NEEDS-VERIFICATION";

export type SupportedLocale = "en" | "ms";

export interface ProjectIdentifer {
  id: string;
  code: string;
  status: EvidenceCertaintyStatus;
}

export type DiagramNodeTone = "default" | "gold" | "warning" | "operational";

export interface CaseStudyDiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  tone?: DiagramNodeTone;
}

export interface CaseStudyDiagramStep {
  id: string;
  connectorLabel?: string;
  nodes: CaseStudyDiagramNode[];
}

export interface CaseStudyDiagram {
  id: string;
  label: string;
  badgeVariant: "neutral" | "gold" | "warning" | "operational";
  caption: string;
  steps: CaseStudyDiagramStep[];
}

export interface CaseStudyComponentItem {
  name: string;
  role: string;
  status?: EvidenceCertaintyStatus;
}

export interface CaseStudyMigrationRow {
  stage: string;
  deploymentChoice: string;
  description: string;
}

export interface CaseStudySubproject {
  id: string;
  code: string;
  name: string;
  status: EvidenceCertaintyStatus;
  summary: string;
  highlights: string[];
  disclaimer?: string;
}

export interface CaseStudyEvidenceItem {
  label: string;
  verified: boolean;
}

export interface CaseStudy {
  id: string;
  code: string;
  slug: string;
  name: string;
  shortTitle: string;
  audience: string;
  status: EvidenceCertaintyStatus;
  statusNote: string;
  summary: string;
  tags: string[];
  challenge: {
    context: string;
    problem: string;
    contribution: string;
  };
  architecture: {
    overview: string;
    components: CaseStudyComponentItem[];
    diagrams: CaseStudyDiagram[];
    migrationPath?: {
      title: string;
      intro: string;
      rows: CaseStudyMigrationRow[];
      operationalNotes: string[];
    };
    subprojects?: CaseStudySubproject[];
  };
  controls: {
    summary: string;
    items: string[];
  };
  outcomeAndEvidence: {
    outcome: string;
    evidenceChecklist: CaseStudyEvidenceItem[];
    limitations: string[];
  };
}

export interface CaseStudiesSectionLabels {
  featuredEyebrow: string;
  featuredTitle: string;
  featuredDescription: string;
  viewCaseStudyCta: string;
  viewAllProjectsCta: string;
  inspectArchitectureCta: string;
  caseStudyViewLabel: string;
  closeCaseStudyCta: string;
  pageEyebrow: string;
  pageTitle: string;
  pageDescription: string;
  pageNotice: string;
  quickJumpLabel: string;
  audienceLabel: string;
  statusLabel: string;
  pillars: {
    challenge: string;
    architecture: string;
    controls: string;
    outcomeAndEvidence: string;
  };
  fields: {
    context: string;
    problem: string;
    contribution: string;
    components: string;
    componentNameHeader: string;
    componentRoleHeader: string;
    diagrams: string;
    migrationStageHeader: string;
    migrationChoiceHeader: string;
    migrationDescriptionHeader: string;
    operationalNotesTitle: string;
    subprojectsTitle: string;
    outcome: string;
    evidenceChecklist: string;
    evidenceVerified: string;
    evidencePending: string;
    limitations: string;
  };
  statusLabels: Record<EvidenceCertaintyStatus, string>;
  statusCleanLabels: Record<EvidenceCertaintyStatus, string>;
}
