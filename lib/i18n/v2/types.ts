import type { AssistantTopicId } from '@/lib/intelligence/assistant';
import type { OperatorValidationError } from '@/lib/validation/operator';

export interface V2Translation {
  nav: {
    home: string;
    about: string;
    ecosystem: string;
    contact: string;
    farmerAccess: string;
    operatorWorkspace: string;
    philosophy: string;
  };
  home: {
    heroSupporting: string;
    coordinatesCaption: string;
    approachKicker: string;
    approachTitle: string;
    approachPhilosophy: string;
    approachLead: string;
    approachPillars: readonly {
      index: string;
      title: string;
      body: string;
    }[];
    ecosystemTitle: string;
    ecosystemSubtitle: string;
    ecosystemDiagramHint: string;
    ecosystemCta: string;
    pilotKicker: string;
    pilotTitle: string;
    pilotLead: string;
    pilotMapLabel: string;
    pilotMapCoords: string;
    pilotMapCaption: string;
    pilotFacts: readonly {
      label: string;
      value: string;
    }[];
    visionKicker: string;
    visionTitle: string;
    visionBody: string;
    visionFarmerCta: string;
    visionOperatorCta: string;
  };
  ecosystemPage: {
    kicker: string;
    title: string;
    lead: string;
    diagramTitle: string;
    diagramSubtitle: string;
    userLayerLabel: string;
    servicesLayerLabel: string;
    engineLayerLabel: string;
    inspectPrompt: string;
    openInFarmerPlatform: string;
    openInOperatorWorkspace: string;
  };
  oriconnect: {
    brandSubtitle: string;
    nav: {
      overview: string;
      myFields: string;
      intelligence: string;
      reports: string;
      help: string;
    };
    switchToOperator: string;
    greeting: string;
    farmerNameFallback: string;
    selectedFieldLabel: string;
    fieldContexts: {
      unlinked: string;
      samplePlotA: string;
    };
    setupBannerLabel: string;
    setupBannerText: string;
    fieldOverviewTitle: string;
    fieldOverviewCols: {
      field: string;
      crop: string;
      area: string;
      status: string;
    };
    fieldOverviewUnlinked: {
      field: string;
      crop: string;
      area: string;
      status: string;
      note: string;
    };
    fieldOverviewSample: {
      field: string;
      crop: string;
      area: string;
      status: string;
      note: string;
    };
    conditionsTitle: string;
    weatherLabel: string;
    weatherValue: string;
    weatherNote: string;
    rainfallLabel: string;
    rainfallValue: string;
    soilLabel: string;
    soilValue: string;
    soilNote: string;
    nextActionKicker: string;
    nextActionTitle: string;
    nextActionWhyLabel: string;
    nextActionWhy: string;
    nextActionSourceLabel: string;
    nextActionSource: string;
    nextActionButton: string;
    servicesTitle: string;
    servicesSubtitle: string;
    serviceDrawerClose: string;
    serviceSetupNoteLabel: string;
    reportsTitle: string;
    reportsSubtitle: string;
    reportsColumns: {
      report: string;
      service: string;
      date: string;
      status: string;
    };
    reportsEmptyTitle: string;
    reportsEmptyBody: string;
    myFieldsTitle: string;
    myFieldsSubtitle: string;
    myFieldsStepsTitle: string;
    myFieldsSteps: readonly string[];
    myFieldsDiagramCaption: string;
    helpTitle: string;
    helpSubtitle: string;
    helpMitraTitle: string;
    helpMitraBody: string;
    helpContactCta: string;
    helpLanguagesTitle: string;
    helpLanguagesBody: string;
  };
  assistant: {
    kicker: string;
    title: string;
    subtitle: string;
    contextLabel: string;
    farmerContextValue: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    suggestedTitle: string;
    topics: Record<AssistantTopicId, { label: string; sampleQuestion: string }>;
    inputPlaceholder: string;
    sendButton: string;
    clearButton: string;
    emptyPrompt: string;
    userLabel: string;
    assistantLabel: string;
    sourceAwareHeader: string;
    plannedSourcesLabel: string;
    statusBadgeText: string;
    foundationReplyLead: string;
    foundationReplyDetail: string;
  };
  oriserve: {
    brandSubtitle: string;
    operatorRegionTag: string;
    switchToFarmer: string;
    nav: {
      overview: string;
      farmerRegistration: string;
      farmerProfiles: string;
      fieldRegistration: string;
      fieldMeasurements: string;
      soilSampling: string;
      reportGeneration: string;
      followUps: string;
    };
    foundationNotice: string;
    overviewTitle: string;
    overviewSubtitle: string;
    overviewMetrics: readonly {
      label: string;
      value: string;
      note: string;
    }[];
    workflowQueueTitle: string;
    registrationTitle: string;
    registrationSubtitle: string;
    registrationNotice: string;
    form: {
      farmerName: string;
      village: string;
      block: string;
      phone: string;
      preferredLanguage: string;
      primaryCrop: string;
      submitButton: string;
      resetButton: string;
    };
    validation: Record<OperatorValidationError, string>;
    registrationSavedNotice: string;
    profilesTitle: string;
    profilesSubtitle: string;
    profilesEmpty: string;
    profilesColumns: {
      name: string;
      village: string;
      phone: string;
      crop: string;
      language: string;
      status: string;
    };
    sessionPreviewStatus: string;
    fieldRegTitle: string;
    fieldRegSubtitle: string;
    fieldRegChecklist: readonly string[];
    measurementsTitle: string;
    measurementsSubtitle: string;
    measurementsColumns: {
      parameter: string;
      method: string;
      status: string;
    };
    measurementsRows: readonly {
      parameter: string;
      method: string;
      status: string;
    }[];
    soilTitle: string;
    soilSubtitle: string;
    soilEmpty: string;
    soilColumns: {
      sampleId: string;
      plot: string;
      collectedBy: string;
      status: string;
    };
    reportGenTitle: string;
    reportGenSubtitle: string;
    reportGenChecklist: readonly string[];
    followUpTitle: string;
    followUpSubtitle: string;
    followUpEmpty: string;
    followUpColumns: {
      village: string;
      farmer: string;
      purpose: string;
      status: string;
    };
  };
}
