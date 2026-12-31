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
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    honeypotLabel: string;
    submitButton: string;
    submittingButton: string;
    closeLabel: string;
    privacyNotice: string;
    identityBoundaryNote: string;
    validation: {
      nameRequired: string;
      nameTooShort: string;
      emailRequired: string;
      emailInvalid: string;
      codeRequired: string;
      codeInvalid: string;
    };
    verificationStep: {
      stepBadge: string;
      codeLabel: string;
      codePlaceholder: string;
      verifyButton: string;
      verifyingButton: string;
      resendButton: string;
      resendingButton: string;
      backToEditButton: string;
      mockPreviewLabel: string;
      mockPreviewDisclaimer: string;
      useCodeButton: string;
    };
    confirmedStep: {
      stepBadge: string;
      heading: string;
      slaNotice: string;
      requestIdLabel: string;
      deliveryStatusLabel: string;
      refreshStatusButton: string;
      newRequestButton: string;
      deliveryModeLive: string;
      deliveryModeMock: string;
      statusValues: Record<
        | "PENDING_VERIFICATION"
        | "VERIFIED"
        | "QUEUED"
        | "SENT"
        | "FAILED_RETRYABLE"
        | "MANUAL_FOLLOW_UP"
        | "EXPIRED",
        string
      >;
    };
    states: {
      previewNotice: string;
      success: string;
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
      groups: Array<{
        id: string;
        domain: string;
        scope: string;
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
