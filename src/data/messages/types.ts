// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/data/messages/types.ts
// Purpose: Strict TypeScript Contract for Localized Messages
// ==========================================

export interface Messages {
  meta: {
    siteName: string;
    homeTitle: string;
    homeDescription: string;
    projectsTitle: string;
    projectsDescription: string;
    sandboxTitle: string;
    sandboxDescription: string;
    securityTitle: string;
    securityDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  accessibility: {
    skipToContent: string;
    backToTop: string;
  };
  nav: {
    primaryNavLabel: string;
    mobileNavLabel: string;
    systems: string;
    projects: string;
    sandbox: string;
    security: string;
    contact: string;
    executiveBrief: string;
    linkedin: string;
    github: string;
    menuOpen: string;
    menuClose: string;
  };
  languageSwitcher: {
    groupLabel: string;
    enShort: string;
    msShort: string;
    enFull: string;
    msFull: string;
  };
  executiveBriefModal: {
    title: string;
    description: string;
    detailsStepBadge: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitButton: string;
    closeLabel: string;
    privacyNotice: string;
    validation: {
      nameRequired: string;
      nameTooShort: string;
      emailRequired: string;
      emailInvalid: string;
    };
    states: {
      handoffNotice: string;
    };
    whatsappStep: {
      stepBadge: string;
      heading: string;
      body: string;
      question: string;
      detailsHeading: string;
      nameLabel: string;
      emailLabel: string;
      agreeButton: string;
      declineButton: string;
      prefilledMessage: string;
    };
  };
  footer: {
    positioning: string;
    navigationHeading: string;
    governanceHeading: string;
    privacyNote: string;
    socialPendingNote: string;
    copyright: string;
  };
  homePage: {
    hero: {
      eyebrow: string;
      headline: string;
      supportingCopy: string;
      identityLine: string;
      primaryCta: string;
      secondaryCta: string;
      briefCta: string;
      projectsLink: string;
      securityLink: string;
      linksPendingNote: string;
      snapshotHeader: string;
      snapshotBadge: string;
      profileSummaryLabel: string;
      profileSummary?: string;
      profileSummaryPoints?: string[];
      focusAreasLabel: string;
      focusAreas: string[];
      interfaceMetaLabel: string;
      interfaceMetaValue: string;
      pipelineLabel: string;
      pipelineStages: string[];
    };
    showcase: {
      eyebrow: string;
      title: string;
      description: string;
      viewDetailsCta: string;
    };
    portals: {
      eyebrow: string;
      title: string;
      description: string;
      items: Array<{
        id: "projects" | "sandbox" | "security";
        title: string;
        description: string;
        cta: string;
      }>;
    };
    topology: {
      eyebrow: string;
      title: string;
      description: string;
      badge: string;
      disclaimer: string;
      svgTitle: string;
      svgDescription: string;
      textAlternativeSummary: string;
      rootNode: string;
      layerNode: string;
      foundationNode: string;
      groups: Array<{
        id: string;
        title: string;
        nodes: string[];
      }>;
    };
    capabilities: {
      eyebrow: string;
      title: string;
      description: string;
      scopeLabel: string;
      evidenceLabel: string;
      pillarLabel: string;
      groups: Array<{
        id: string;
        domain: string;
        scope: string;
        capabilities: string[];
        evidence: string;
      }>;
      principlesEyebrow: string;
      principlesTitle: string;
      principles: Array<{
        number: string;
        title: string;
        description: string;
      }>;
      nextStepLabel: string;
      exploreProjectsCta: string;
      securityOverviewCta: string;
    };
  };
  shellPages: {
    home: {
      badge: string;
      eyebrow: string;
      title: string;
      description: string;
      activeLocaleLabel: string;
      activeLocaleValue: string;
      routeLabel: string;
      nextStepNote: string;
      exploreProjectsCta: string;
      securityOverviewCta: string;
    };
    projects: {
      badge: string;
      eyebrow: string;
      title: string;
      description: string;
      pendingNote: string;
      backHomeCta: string;
    };
    security: {
      badge: string;
      eyebrow: string;
      title: string;
      description: string;
      pendingNote: string;
      backHomeCta: string;
    };
    contact: {
      badge: string;
      eyebrow: string;
      title: string;
      description: string;
      pendingNote: string;
      requestBriefCta: string;
      backHomeCta: string;
      channelsHeading: string;
      channelsDescription: string;
      briefHeading: string;
      briefDescription: string;
      briefNote: string;
      availabilityNote: string;
    };
    notFound: {
      badge: string;
      headerTitle: string;
      title: string;
      description: string;
      returnHomeCta: string;
    };
  };
}
