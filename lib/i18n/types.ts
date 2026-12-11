import type { AudienceRole, EcosystemLayer, OriModuleId } from '@/lib/ecosystem/modules';
import type { ContactValidationErrorCode, InquiryCategory } from '@/lib/validation/contact';

export type Locale = 'en' | 'bn' | 'hi';

export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'bn', 'hi'] as const;

export interface LocaleOption {
  code: Locale;
  nativeLabel: string;
  englishName: string;
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { code: 'en', nativeLabel: 'English', englishName: 'English' },
  { code: 'bn', nativeLabel: 'বাংলা', englishName: 'Bengali' },
  { code: 'hi', nativeLabel: 'हिंदी', englishName: 'Hindi' },
] as const;

export interface ModuleCopy {
  shortRole: string;
  summary: string;
  fieldValue: string;
  platformPlaceholderNote: string;
  plannedInputs: readonly string[];
  plannedOutputs: readonly string[];
}

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
    pilotLocation: string;
    pilotNote: string;
    sprintNotice: string;
  };
  nav: {
    home: string;
    about: string;
    technology: string;
    solutions: string;
    contact: string;
    platformCta: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
    backToWebsite: string;
  };
  layers: Record<EcosystemLayer | 'all', string>;
  modules: Record<OriModuleId, ModuleCopy>;
  home: {
    heroKicker: string;
    heroHeadline: string;
    heroIntro: string;
    primaryCta: string;
    secondaryCta: string;
    heroImageCaption: string;
    heroPilotLabel: string;
    heroPilotValue: string;
    heroLanguagesLabel: string;
    heroLanguagesValue: string;
    heroStageLabel: string;
    heroStageValue: string;
    problemKicker: string;
    problemTitle: string;
    problemIntro: string;
    problemPoints: readonly {
      index: string;
      title: string;
      description: string;
    }[];
    problemImageCaption: string;
    ecosystemKicker: string;
    ecosystemTitle: string;
    ecosystemIntro: string;
    ecosystemFilterLabel: string;
    howItWorksKicker: string;
    howItWorksTitle: string;
    howItWorksIntro: string;
    howItWorksSteps: readonly {
      step: string;
      title: string;
      description: string;
      modulesLabel: string;
    }[];
    featuredKicker: string;
    featuredTitle: string;
    featuredIntro: string;
    featuredCta: string;
    impactKicker: string;
    impactTitle: string;
    impactIntro: string;
    impactDisclosure: string;
    impactPillars: readonly {
      index: string;
      title: string;
      detail: string;
      horizon: string;
    }[];
    closingTitle: string;
    closingBody: string;
    closingPrimaryCta: string;
    closingSecondaryCta: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    missionLabel: string;
    missionTitle: string;
    missionBody: string;
    visionLabel: string;
    visionTitle: string;
    visionBody: string;
    whyKicker: string;
    whyTitle: string;
    whyParagraphs: readonly string[];
    pilotContextTitle: string;
    pilotContextItems: readonly {
      label: string;
      value: string;
    }[];
    approachKicker: string;
    approachTitle: string;
    approachPrinciples: readonly {
      index: string;
      title: string;
      body: string;
    }[];
    mitraCaption: string;
  };
  technology: {
    kicker: string;
    title: string;
    lead: string;
    scopeBanner: string;
    architectureTitle: string;
    architectureIntro: string;
    layerDescriptions: Record<EcosystemLayer, { title: string; summary: string }>;
    selectedModuleLabel: string;
    connectedModulesLabel: string;
    plannedInputsLabel: string;
    plannedOutputsLabel: string;
    readinessTitle: string;
    readinessIntro: string;
    readinessHeaders: {
      service: string;
      modules: string;
      role: string;
      status: string;
    };
    statusLabels: {
      planned: string;
      'contract-defined': string;
      disconnected: string;
    };
    serviceRoles: Record<string, string>;
  };
  solutions: {
    kicker: string;
    title: string;
    lead: string;
    roleTabs: Record<AudienceRole, string>;
    roles: Record<
      AudienceRole,
      {
        title: string;
        subtitle: string;
        phaseLabel: string;
        description: string;
        workflowsTitle: string;
        workflows: readonly string[];
        modulesUsedLabel: string;
        primaryAction: string;
      }
    >;
    fieldImageCaption: string;
    irrigationCaption: string;
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    honestyNoticeTitle: string;
    honestyNoticeBody: string;
    detailsTitle: string;
    pilotOfficeLabel: string;
    pilotOfficeValue: string;
    competitionLabel: string;
    competitionValue: string;
    languagesSupportedLabel: string;
    languagesSupportedValue: string;
    responseScopeLabel: string;
    responseScopeValue: string;
    formTitle: string;
    fields: {
      fullName: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      phone: { label: string; placeholder: string };
      organization: { label: string; placeholder: string };
      location: { label: string; placeholder: string };
      category: { label: string };
      message: { label: string; placeholder: string };
    };
    categories: Record<InquiryCategory, string>;
    validation: Record<ContactValidationErrorCode, string>;
    submitButton: string;
    resetButton: string;
    successTitle: string;
    successBody: string;
    successSummaryTitle: string;
    copySummaryButton: string;
    copiedLabel: string;
    sendAnotherButton: string;
  };
  platform: {
    workspaceLabel: string;
    foundationBannerTitle: string;
    foundationBannerBody: string;
    roleSwitchLabel: string;
    roleFarmer: string;
    roleMitra: string;
    sidebarGroups: {
      overview: string;
      interfaces: string;
      fieldIntelligence: string;
      advisory: string;
      engine: string;
    };
    overviewNav: string;
    notificationsTitle: string;
    notificationsEmptyNote: string;
    notificationsButtonLabel: string;
    notificationsItems: readonly {
      id: string;
      title: string;
      detail: string;
      category: string;
    }[];
    profileButtonLabel: string;
    profileTitle: string;
    profileRolePlaceholder: string;
    profileRegionLabel: string;
    profileAuthStatusLabel: string;
    profileAuthStatusValue: string;
    profileMitraLabel: string;
    profileMitraValue: string;
    profileSignInNote: string;
    viewStateLabel: string;
    viewStates: {
      ready: string;
      loading: string;
      empty: string;
      error: string;
    };
    overviewTitle: string;
    overviewSubtitle: string;
    overviewCards: readonly {
      label: string;
      value: string;
      note: string;
    }[];
    moduleBlueprintTitle: string;
    moduleAwaitingDataTitle: string;
    moduleAwaitingDataBody: string;
    moduleConnectedTitle: string;
    moduleArchitectureChecklistTitle: string;
    emptyStateTitle: string;
    emptyStateBody: string;
    emptyStateAction: string;
    errorStateTitle: string;
    errorStateBody: string;
    errorStateAction: string;
    loadingCaption: string;
    openSidebarLabel: string;
    closeSidebarLabel: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    ecosystemTitle: string;
    pilotTitle: string;
    pilotAddress: string;
    honestyNote: string;
    copyright: string;
  };
}
