import type { V2Translation } from '@/lib/i18n/v2/types';

export const v2En: V2Translation = {
  nav: {
    home: 'Home',
    about: 'About',
    ecosystem: 'Ecosystem',
    contact: 'Contact',
    farmerAccess: 'Farmer Access',
    operatorWorkspace: 'Operator Workspace',
    philosophy: 'Rooted in Agriculture. Built for Intelligence.',
  },
  home: {
    heroSupporting:
      'Farm Origlena brings soil, weather and agricultural intelligence together to help farmers make better-informed decisions.',
    coordinatesCaption: '25.37° N · 88.26° E · Harirampur, Dakshin Dinajpur, West Bengal',
    approachKicker: 'Our Approach',
    approachTitle: 'Built from the village plot outward — never retrofitted from urban software.',
    approachPhilosophy: 'Rooted in Agriculture. Built for Intelligence.',
    approachLead:
      'Dependable agricultural guidance starts with measured soil context, clear seasonal weather awareness, and trusted human support in the farmer’s own language.',
    approachPillars: [
      {
        index: '01',
        title: 'Field-grounded inputs before advice',
        body: 'Soil profiles, plot records, and local weather windows establish verifiable context before any recommendation is offered.',
      },
      {
        index: '02',
        title: 'Two dedicated interfaces, never one crowded dashboard',
        body: 'Farmers use OriConnect for calm daily clarity; Origlena Mitra operators use OriServe for registration, sampling, and follow-up.',
      },
      {
        index: '03',
        title: 'Equal regional language dignity',
        body: 'English, Bengali, and Hindi are engineered as first-class scripts across every heading, workflow, form, and report.',
      },
    ],
    ecosystemTitle: 'Nine specialized modules operating as one agricultural system.',
    ecosystemSubtitle:
      'Select any module in the diagram below to see how field inputs, advisory services, and user interfaces connect through Ori Intelligence.',
    ecosystemDiagramHint: 'Click a module to inspect its role and connections',
    ecosystemCta: 'Explore the Full Ecosystem',
    pilotKicker: 'Pilot Initiative',
    pilotTitle: 'Grounded in Harirampur, Dakshin Dinajpur.',
    pilotLead:
      'Our initial pilot focuses on smallholder paddy, oilseed, and seasonal vegetable cultivation in Dakshin Dinajpur, West Bengal — designing workflows alongside village field reality before scaling outward.',
    pilotMapLabel: 'Harirampur Block · Field Context Schematic',
    pilotMapCoords: 'Dakshin Dinajpur · West Bengal · India',
    pilotMapCaption:
      'Illustrative parcel geometry schematic showing how Farm Origlena organizes village clusters, plots, and Origlena Mitra sampling zones. Not a live GIS layer.',
    pilotFacts: [
      { label: 'Initial Pilot Block', value: 'Harirampur, Dakshin Dinajpur' },
      { label: 'Operating Model', value: 'OriConnect (Farmers) + OriServe (Origlena Mitra)' },
      { label: 'Active Languages', value: 'English · বাংলা · हिंदी' },
      { label: 'Current Engineering Stage', value: 'Design & UI Foundation (No Live Data Connected)' },
    ],
    visionKicker: 'Farmer-First Vision',
    visionTitle: 'Clear decisions for farmers. Reliable tools for the people who support them.',
    visionBody:
      'Whether inspecting a single plot through OriConnect or registering village fields through OriServe, every screen is designed for calm comprehension, honest data boundaries, and real agricultural usefulness.',
    visionFarmerCta: 'Open Farmer Access (OriConnect)',
    visionOperatorCta: 'Open Operator Workspace (OriServe)',
  },
  ecosystemPage: {
    kicker: 'The Ori Ecosystem',
    title: 'One connected architecture from soil sample to harvest decision.',
    lead:
      'Farm Origlena separates farmer simplicity, field operations, specialized agronomic services, and future intelligence orchestration into clean, interoperable modules.',
    diagramTitle: 'Structured Ecosystem Diagram',
    diagramSubtitle:
      'Select any node to inspect how data flows between platforms, field services, and Ori Intelligence.',
    userLayerLabel: 'User Workspaces',
    servicesLayerLabel: 'Agricultural Services',
    engineLayerLabel: 'Central Intelligence Layer',
    inspectPrompt: 'Module Details & Future Data Flow',
    openInFarmerPlatform: 'View in OriConnect',
    openInOperatorWorkspace: 'View in OriServe',
  },
  oriconnect: {
    brandSubtitle: 'Farmer Platform',
    nav: {
      overview: 'Overview',
      myFields: 'My Fields',
      intelligence: 'Ori Intelligence',
      reports: 'Reports',
      help: 'Help & Support',
    },
    switchToOperator: 'OriServe Operator Workspace',
    greeting: 'Welcome back',
    farmerNameFallback: 'Farmer Account (Setup Pending)',
    selectedFieldLabel: 'Selected Field',
    fieldContexts: {
      unlinked: 'No field linked yet (Setup view)',
      samplePlotA: 'Harirampur Plot Layout Preview (No live readings)',
    },
    setupBannerLabel: 'Foundation Mode',
    setupBannerText:
      'Your farmer account and live field feeds are not connected yet. Real weather, soil, and field reports will appear here after onboarding with your Origlena Mitra.',
    fieldOverviewTitle: 'Main Field Overview',
    fieldOverviewCols: {
      field: 'Selected Field',
      crop: 'Crop Information',
      area: 'Field Area',
      status: 'Field Status',
    },
    fieldOverviewUnlinked: {
      field: 'No field registered yet',
      crop: 'Not assigned',
      area: 'Awaiting field measurement',
      status: 'Onboarding pending',
      note: 'Ask your local Origlena Mitra in Harirampur to register your field boundary and current seasonal crop.',
    },
    fieldOverviewSample: {
      field: 'Harirampur Plot A (Layout Preview)',
      crop: 'Seasonal crop not logged yet',
      area: 'Measurement pending',
      status: 'Awaiting OriScan baseline',
      note: 'This preview illustrates where your registered field summary will appear. No simulated measurements or yields are shown.',
    },
    conditionsTitle: "Today's Conditions",
    weatherLabel: 'Weather Situation (OriSky)',
    weatherValue: 'Weather feed not connected',
    weatherNote: 'Localized block-level temperature and wind context for Harirampur will appear once meteorological APIs are connected.',
    rainfallLabel: 'Rainfall Information',
    rainfallValue: 'Awaiting live forecast feed',
    soilLabel: 'Soil Condition (OriScan)',
    soilValue: 'No soil assessment on file',
    soilNote: 'Soil fertility summaries will populate only after an Origlena Mitra logs a verified field sample or lab report.',
    nextActionKicker: 'Recommended Next Action',
    nextActionTitle: 'Complete field onboarding and schedule your first OriScan soil sample',
    nextActionWhyLabel: 'Why this is recommended',
    nextActionWhy:
      'Accurate crop planning and irrigation guidance depend on verified plot boundaries and real soil baseline data rather than generic assumptions.',
    nextActionSourceLabel: 'Source & Date',
    nextActionSource: 'Farm Origlena Onboarding Checklist · Foundation Setup',
    nextActionButton: 'View Field Setup Steps',
    servicesTitle: 'Agricultural Services',
    servicesSubtitle: 'Six focused agricultural services available when you need deeper plot details.',
    serviceDrawerClose: 'Close service details',
    serviceSetupNoteLabel: 'Current Connection Status',
    reportsTitle: 'Recent Reports',
    reportsSubtitle: 'Field measurements and soil assessments recorded for your plots.',
    reportsColumns: {
      report: 'Report Title',
      service: 'Module',
      date: 'Date',
      status: 'Status',
    },
    reportsEmptyTitle: 'No field or soil reports recorded yet',
    reportsEmptyBody:
      'Once your Origlena Mitra completes field measurement and OriScan soil sampling, downloadable assessment summaries will be listed in this table.',
    myFieldsTitle: 'My Fields',
    myFieldsSubtitle: 'Manage your registered plots, crop seasons, and measurement status.',
    myFieldsStepsTitle: 'How to register your first field',
    myFieldsSteps: [
      'Meet your village Origlena Mitra operator in Harirampur with basic plot details.',
      'Record field boundaries and crop season using OriServe field registration.',
      'Collect a baseline soil sample for OriScan so seasonal advisories reflect your actual land.',
    ],
    myFieldsDiagramCaption: 'Field parcel layout placeholder — boundary geometry will appear after field measurement.',
    helpTitle: 'Help & Support',
    helpSubtitle: 'Local human guidance in Harirampur alongside clear multilingual support.',
    helpMitraTitle: 'Origlena Mitra Field Support',
    helpMitraBody:
      'Farmers do not need to navigate setup alone. Local Origlena Mitra field operators assist with farmer registration, field measurement, and OriScan soil sampling in Bengali, Hindi, and English.',
    helpContactCta: 'Open Contact Page',
    helpLanguagesTitle: 'Language Preference',
    helpLanguagesBody:
      'Switch between English, বাংলা, and हिंदी at any time from the top bar. Your preference is saved locally in your browser.',
  },
  assistant: {
    kicker: 'Ori Intelligence · Assistant Foundation',
    title: 'Agricultural Intelligence Assistant',
    subtitle:
      'Ask structured questions about your field, soil, weather, or crops. This Sprint UI foundation demonstrates how queries map to verified Ori ecosystem sources.',
    contextLabel: 'Active Context',
    farmerContextValue: 'Harirampur Pilot · Selected Field Context',
    disclaimerTitle: 'AI Knowledge Base Not Yet Connected',
    disclaimerBody:
      'Ori Intelligence AI is intentionally unconfigured in this UI foundation sprint. Submitting a question previews source-aware routing without generating unverified agricultural advice.',
    suggestedTitle: 'Suggested Agricultural Question Categories',
    topics: {
      soil: {
        label: 'Soil & Fertility',
        sampleQuestion: 'What soil details are needed before planning fertilizer for my plot?',
      },
      weather: {
        label: 'Weather & Sowing',
        sampleQuestion: 'How will rainfall forecasts inform my sowing window?',
      },
      'crop-plan': {
        label: 'Crop Planning',
        sampleQuestion: 'How does OriGrow build a seasonal crop calendar for Harirampur?',
      },
      irrigation: {
        label: 'Irrigation Timing',
        sampleQuestion: 'When will irrigation timing prompts become available for my field?',
      },
      'crop-health': {
        label: 'Crop Health',
        sampleQuestion: 'How can I log a leaf symptom for agronomist review?',
      },
      market: {
        label: 'Market Planning',
        sampleQuestion: 'What regional mandi information will OriMandi provide?',
      },
    },
    inputPlaceholder: 'Type an agricultural question to preview source-aware routing…',
    sendButton: 'Ask Ori Intelligence',
    clearButton: 'Clear Conversation',
    emptyPrompt:
      'Choose a suggested agricultural topic above or write a question below to see how Ori Intelligence prepares context-aware, source-attributed responses.',
    userLabel: 'Farmer Question',
    assistantLabel: 'Ori Intelligence (Foundation Preview)',
    sourceAwareHeader: 'Source-Aware Routing Preview',
    plannedSourcesLabel: 'Required Verified Sources',
    statusBadgeText: 'No live AI response generated',
    foundationReplyLead:
      'Ori Intelligence is not yet connected to a live agronomic knowledge base or field database, so no crop or treatment recommendation is being fabricated here.',
    foundationReplyDetail:
      'Once backend integration is enabled, this question will be evaluated strictly against your selected field record and verified outputs from the modules listed below.',
  },
  oriserve: {
    brandSubtitle: 'Operator Workspace',
    operatorRegionTag: 'Origlena Mitra · Harirampur Block',
    switchToFarmer: 'OriConnect Farmer Platform',
    nav: {
      overview: 'Operations Overview',
      farmerRegistration: 'Farmer Registration',
      farmerProfiles: 'Farmer Profiles',
      fieldRegistration: 'Field Registration',
      fieldMeasurements: 'Field Measurements',
      soilSampling: 'Soil Sampling Records',
      reportGeneration: 'Report Generation',
      followUps: 'Follow-up Management',
    },
    foundationNotice:
      'Operator UI Foundation: Workflow screens and client-side intake validation are active for review. Entries are held only in local browser session memory — no database persistence is connected yet.',
    overviewTitle: 'Origlena Mitra Operations Overview',
    overviewSubtitle:
      'Operational tools separated from the farmer dashboard to coordinate farmer registration, field measurement, OriScan sampling, and village follow-ups.',
    overviewMetrics: [
      { label: 'Assigned Pilot Block', value: 'Harirampur', note: 'Dakshin Dinajpur, West Bengal' },
      { label: 'Session Draft Profiles', value: '0', note: 'Client-side preview queue only' },
      { label: 'Soil Samples Logged', value: 'Not connected', note: 'Awaiting OriScan backend sync' },
      { label: 'Follow-up Sync', value: 'Offline preview', note: 'Supabase sync planned next phase' },
    ],
    workflowQueueTitle: 'Core Field Operator Responsibilities',
    registrationTitle: 'Farmer Registration',
    registrationSubtitle:
      'Validate and stage a new farmer intake record during assisted village onboarding.',
    registrationNotice:
      'Client-side validation preview: submitting adds a temporary entry to Farmer Profiles for this session only and does not write to a backend database.',
    form: {
      farmerName: 'Farmer Full Name',
      village: 'Village / Mouza',
      block: 'Block',
      phone: 'Mobile Number',
      preferredLanguage: 'Preferred Language',
      primaryCrop: 'Primary Seasonal Crop',
      submitButton: 'Validate & Stage Profile (Session Only)',
      resetButton: 'Reset Form',
    },
    validation: {
      required: 'This field is required.',
      name_too_short: 'Enter at least 2 characters.',
      invalid_phone: 'Enter a valid 8 to 18 digit phone number.',
    },
    registrationSavedNotice:
      'Farmer intake validated and added to the temporary session table under Farmer Profiles (not saved to a server).',
    profilesTitle: 'Farmer Profiles',
    profilesSubtitle: 'Directory of farmers staged during this preview session.',
    profilesEmpty:
      'No farmer profiles staged in this session yet. Use Farmer Registration to test client-side onboarding intake, or connect Supabase in a later sprint for persistent records.',
    profilesColumns: {
      name: 'Farmer Name',
      village: 'Village & Block',
      phone: 'Mobile',
      crop: 'Primary Crop',
      language: 'Language',
      status: 'Record State',
    },
    sessionPreviewStatus: 'Session preview only',
    fieldRegTitle: 'Field Registration',
    fieldRegSubtitle: 'Standardized workflow for linking agricultural plots to farmer profiles.',
    fieldRegChecklist: [
      'Confirm registered farmer profile and village mouza reference.',
      'Capture plot identifier, irrigation source type, and cropping season.',
      'Verify parcel boundary measurements before scheduling OriScan sampling.',
    ],
    measurementsTitle: 'Field Measurements',
    measurementsSubtitle: 'Structured land measurement parameters captured during field visits.',
    measurementsColumns: {
      parameter: 'Measurement Parameter',
      method: 'Capture Method',
      status: 'Sprint Status',
    },
    measurementsRows: [
      { parameter: 'Plot Area (Bigha / Acre / Hectare)', method: 'Operator boundary walk & unit normalization', status: 'Schema defined' },
      { parameter: 'Plot Centroid Coordinates', method: 'GPS capture scoped to Harirampur block', status: 'Awaiting device binding' },
      { parameter: 'Drainage & Slope Notes', method: 'Structured field inspection checklist', status: 'Template ready' },
    ],
    soilTitle: 'Soil Sampling Records',
    soilSubtitle: 'Track OriScan soil sample collection and laboratory custody.',
    soilEmpty:
      'No soil sampling records connected yet. Verified sample IDs and laboratory status updates will appear here without fabricated NPK or pH values.',
    soilColumns: {
      sampleId: 'Sample ID',
      plot: 'Plot Reference',
      collectedBy: 'Origlena Mitra',
      status: 'Lab / OriScan Status',
    },
    reportGenTitle: 'Report Generation',
    reportGenSubtitle: 'Generate farmer-readable field and soil summaries in English, Bengali, or Hindi.',
    reportGenChecklist: [
      'Requires a linked Farmer Profile and verified Field Measurement record.',
      'Requires at least one validated OriScan soil test or structured field inspection.',
      'Exports plain-language summaries directly to OriConnect in the farmer’s preferred script.',
    ],
    followUpTitle: 'Follow-up Management',
    followUpSubtitle: 'Coordinate seasonal return visits and OriCare escalations across village clusters.',
    followUpEmpty:
      'No follow-up visits scheduled in Sprint 1. Once live farmer onboarding begins in Harirampur, upcoming village check-ins will be prioritized here.',
    followUpColumns: {
      village: 'Village',
      farmer: 'Farmer',
      purpose: 'Visit Purpose',
      status: 'Status',
    },
  },
};
