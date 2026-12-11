import type { TranslationDictionary } from '@/lib/i18n/types';

export const en: TranslationDictionary = {
  brand: {
    name: 'Farm Origlena',
    tagline: 'The Intelligence Behind Every Harvest.',
    pilotLocation: 'Harirampur, Dakshin Dinajpur, West Bengal',
    pilotNote: 'Initial Pilot Region: Harirampur, Dakshin Dinajpur, West Bengal, India',
    sprintNotice: 'Foundation Preview — UI Architecture Only (No Live Telemetry Connected)',
  },
  nav: {
    home: 'Home',
    about: 'About',
    technology: 'Technology',
    solutions: 'Solutions',
    contact: 'Contact',
    platformCta: 'Platform Preview',
    languageLabel: 'Select language',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    backToWebsite: 'Public Website',
  },
  layers: {
    all: 'All Modules',
    interface: 'User Platforms',
    'field-sensing': 'Field & Climate Inputs',
    advisory: 'Agronomic Modules',
    intelligence: 'Core Engine',
  },
  modules: {
    oriscan: {
      shortRole: 'Soil intelligence and field testing',
      summary:
        'Structures plot-level soil testing workflows so field readings and laboratory profiles translate into clear fertility baselines.',
      fieldValue:
        'Replaces guesswork around soil nutrition with structured plot records gathered with Origlena Mitra support.',
      platformPlaceholderNote:
        'Awaiting field testing hardware adapter and verified laboratory upload pipeline. No simulated soil readings are displayed.',
      plannedInputs: ['Plot boundary & crop history', 'Origlena Mitra sample logs', 'Verified soil test values'],
      plannedOutputs: ['Plot nutrient profile', 'Seasonal baseline comparison', 'Structured input for OriGrow'],
    },
    orisky: {
      shortRole: 'Weather and climate intelligence',
      summary:
        'Organizes localized meteorological feeds and seasonal climate context tailored to block-level farming decisions.',
      fieldValue:
        'Prepares clear rainfall, temperature, and humidity context to inform sowing windows and field operations.',
      platformPlaceholderNote:
        'External weather API proxy is planned for a subsequent sprint. No simulated forecast numbers are generated here.',
      plannedInputs: ['Block-level coordinates', 'External meteorological API feed', 'Seasonal rainfall context'],
      plannedOutputs: ['Field operation weather window', 'Rainfall risk notice', 'Climate context for OriFlow'],
    },
    origrow: {
      shortRole: 'Crop planning and agricultural advisory',
      summary:
        'Coordinates seasonal crop schedules, input stages, and localized agronomic milestones grounded in plot context.',
      fieldValue:
        'Helps farmers align land preparation, sowing, and nutrition timelines in plain regional language.',
      platformPlaceholderNote:
        'Agronomic rule workflows and verified regional calendars will be connected after institutional review.',
      plannedInputs: ['OriScan soil baseline', 'OriSky seasonal outlook', 'Selected crop & sowing date'],
      plannedOutputs: ['Stage-by-stage crop calendar', 'Milestone reminders', 'Verified agronomic checklists'],
    },
    oriflow: {
      shortRole: 'Irrigation and water management',
      summary:
        'Aligns crop water needs with local weather conditions and plot drainage realities to encourage responsible water use.',
      fieldValue:
        'Supports timely irrigation planning across paddy, vegetable, and seasonal plots without wasteful scheduling.',
      platformPlaceholderNote:
        'Water scheduling logic awaits live meteorological data and plot soil moisture baselines.',
      plannedInputs: ['Crop growth stage', 'OriSky rainfall outlook', 'Plot irrigation source metadata'],
      plannedOutputs: ['Irrigation timing prompts', 'Drainage readiness reminders', 'Water log history'],
    },
    oricare: {
      shortRole: 'Crop health and disease assistance',
      summary:
        'Provides structured symptom intake and field escalation pathways connecting farmer observations with qualified review.',
      fieldValue:
        'Creates a reliable record of crop stress symptoms so farmers receive verified guidance rather than informal speculation.',
      platformPlaceholderNote:
        'Field symptom intake forms and agronomist verification queues will connect in a later backend sprint.',
      plannedInputs: ['Field observation notes', 'Crop stage & affected area', 'Mitra-assisted photo intake'],
      plannedOutputs: ['Structured issue log', 'Agronomist review ticket', 'Verified follow-up guidance'],
    },
    orimandi: {
      shortRole: 'Agricultural market intelligence',
      summary:
        'Organizes regional mandi price references, arrival context, and harvest timing visibility for smallholder planning.',
      fieldValue:
        'Brings transparent regional market context closer to harvest decisions without opaque intermediaries.',
      platformPlaceholderNote:
        'Verified regional market data adapters are scheduled for integration; no placeholder mandi prices are invented.',
      plannedInputs: ['Regional mandi feed adapters', 'Commodity grade categories', 'Harvest timing schedule'],
      plannedOutputs: ['Transparent price history view', 'Nearby market directory', 'Post-harvest planning notes'],
    },
    oriconnect: {
      shortRole: 'Farmer-facing platform',
      summary:
        'The calm, multilingual daily workspace built for farmers in English, Bengali, and Hindi with simple navigation.',
      fieldValue:
        'Unifies crop schedules, weather context, field records, and support into one clear experience.',
      platformPlaceholderNote:
        'UI foundation is live in this sprint. Farmer authentication and personal plot records will connect via Supabase.',
      plannedInputs: ['Farmer language preference', 'Registered plot profile', 'Advisory outputs from Ori modules'],
      plannedOutputs: ['Daily action overview', 'Multilingual field updates', 'Direct Origlena Mitra coordination'],
    },
    oriserve: {
      shortRole: 'Field operator and institutional dashboard',
      summary:
        'Operational workspace for Origlena Mitra field operators and partner agricultural institutions to coordinate field visits.',
      fieldValue:
        'Bridges digital intelligence and rural ground reality through assisted onboarding, soil sample logging, and regional oversight.',
      platformPlaceholderNote:
        'Operator workspace layout is prepared in this sprint. Role-based access and offline sync will follow with backend setup.',
      plannedInputs: ['Village visit schedules', 'Farmer onboarding forms', 'Field inspection records'],
      plannedOutputs: ['Cluster coordination view', 'Sample tracking queue', 'Institutional summary exports'],
    },
    'ori-intelligence': {
      shortRole: 'Central intelligence and recommendation engine',
      summary:
        'The unifying coordination layer designed to synthesize soil, weather, crop stage, and market signals into grounded guidance.',
      fieldValue:
        'Connects all eight operational modules so advice is coherent, contextual, and transparent about its inputs.',
      platformPlaceholderNote:
        'Ori Intelligence AI services are intentionally out of scope for Sprint 1 and will be engineered on verified data pipelines.',
      plannedInputs: ['Validated OriScan & OriSky feeds', 'Crop lifecycle state', 'Verified agronomic knowledge base'],
      plannedOutputs: ['Contextualized recommendations', 'Priority field notices', 'Auditable reasoning trails'],
    },
  },
  home: {
    heroKicker: 'Harirampur, Dakshin Dinajpur · Pilot Foundation',
    heroHeadline: 'Intelligence for Every Field. Confidence for Every Harvest.',
    heroIntro:
      'Farm Origlena brings soil context, weather awareness, crop planning, and field operator support into one calm, multilingual AgriTech platform built for smallholder agriculture in West Bengal and beyond.',
    primaryCta: 'Explore Origlena',
    secondaryCta: 'Discover Our Technology',
    heroImageCaption: 'Early morning across paddy fields in rural West Bengal — the landscape guiding our pilot design.',
    heroPilotLabel: 'Initial Pilot Focus',
    heroPilotValue: 'Harirampur, Dakshin Dinajpur',
    heroLanguagesLabel: 'Equal Multilingual Access',
    heroLanguagesValue: 'English · বাংলা · हिंदी',
    heroStageLabel: 'Current Release',
    heroStageValue: 'Sprint 1 Foundation',
    problemKicker: 'The Reality on the Ground',
    problemTitle: 'Farming decisions are complex, yet field information remains fragmented.',
    problemIntro:
      'Across smallholder regions like Dakshin Dinajpur, farmers navigate shifting weather, variable soil fertility, irrigation timing, and volatile markets without a unified, trustworthy system in their own language.',
    problemPoints: [
      {
        index: '01',
        title: 'Disconnected soil and weather context',
        description:
          'Soil testing, seasonal weather updates, and irrigation timing rarely speak to each other at the plot level, leaving growers to stitch decisions together informally.',
      },
      {
        index: '02',
        title: 'Language and usability barriers',
        description:
          'Most agricultural software is built for urban analysts in English rather than regional farmers and local field coordinators working outdoors in Bengali or Hindi.',
      },
      {
        index: '03',
        title: 'The missing human bridge',
        description:
          'Purely self-serve apps struggle in rural areas. Reliable adoption requires trained local Origlena Mitra operators alongside clean digital tools.',
      },
    ],
    problemImageCaption: 'Field-level soil inspection connects physical ground reality to structured digital records.',
    ecosystemKicker: 'The Ori Ecosystem',
    ecosystemTitle: 'Nine specialized modules designed as one connected architecture.',
    ecosystemIntro:
      'Instead of isolated tools, Farm Origlena organizes every layer of agricultural intelligence — from field sampling and weather context to farmer delivery and operator coordination — under a single coherent system.',
    ecosystemFilterLabel: 'Filter ecosystem by layer',
    howItWorksKicker: 'How Origlena Works',
    howItWorksTitle: 'From field observation to confident seasonal action.',
    howItWorksIntro:
      'Every step is designed around ground-level practicality: combining local Origlena Mitra assistance with structured software workflows ready for future live data and AI services.',
    howItWorksSteps: [
      {
        step: '01',
        title: 'Capture Ground Context',
        description:
          'Origlena Mitra field operators assist farmers with plot onboarding, soil sample workflows, and local field observations.',
        modulesLabel: 'OriServe · OriScan',
      },
      {
        step: '02',
        title: 'Unify Environmental Signals',
        description:
          'Structured plot baselines are paired with block-level climate context and crop lifecycle milestones as external feeds connect.',
        modulesLabel: 'OriSky · OriFlow · OriMandi',
      },
      {
        step: '03',
        title: 'Synthesize Grounded Guidance',
        description:
          'Ori Intelligence is architected to reconcile soil, weather, and verified agronomic rules into clear seasonal priorities.',
        modulesLabel: 'Ori Intelligence · OriGrow · OriCare',
      },
      {
        step: '04',
        title: 'Deliver in the Farmer’s Language',
        description:
          'Farmers review structured plans and coordinate with field support through OriConnect in English, Bengali, or Hindi.',
        modulesLabel: 'OriConnect',
      },
    ],
    featuredKicker: 'Featured Modules',
    featuredTitle: 'Built for daily clarity across field, sky, and market.',
    featuredIntro:
      'Explore the core capabilities forming the backbone of our pilot platform in Harirampur.',
    featuredCta: 'Inspect Platform Shell',
    impactKicker: 'Pilot Goals & Design Principles',
    impactTitle: 'Honest foundations before inflated claims.',
    impactIntro:
      'Because Farm Origlena is in its Sprint 1 architectural foundation phase, we publish our intended pilot objectives for Harirampur rather than invented impact numbers or unverified testimonials.',
    impactDisclosure:
      'Transparency note: No simulated farmer statistics or unverified field outcomes are presented here. Measurable pilot metrics will be documented only after live field deployment in Dakshin Dinajpur.',
    impactPillars: [
      {
        index: '01',
        title: 'Structured Soil-First Baselines',
        detail:
          'Establish repeatable plot-level record keeping through OriScan and Origlena Mitra workflows so future advisories rest on measured soil reality.',
        horizon: 'Pilot Phase Target',
      },
      {
        index: '02',
        title: 'Accessible Regional Language Delivery',
        detail:
          'Guarantee parity across Bengali, Hindi, and English from day one so farmers never encounter a second-class translated interface.',
        horizon: 'Live in Sprint 1',
      },
      {
        index: '03',
        title: 'Assisted Human + Digital Trust',
        detail:
          'Pair OriConnect with local Origlena Mitra support via OriServe, ensuring first-time digital users receive in-person onboarding.',
        horizon: 'Pilot Operating Model',
      },
      {
        index: '04',
        title: 'Institutional Readiness',
        detail:
          'Maintain clean service contracts for Supabase, FastAPI, weather adapters, and agricultural institutions without vendor lock-in.',
        horizon: 'Architectural Standard',
      },
    ],
    closingTitle: 'Explore the Farm Origlena platform foundation.',
    closingBody:
      'Inspect our interactive application shell, review the Ori ecosystem architecture, or reach out regarding our Harirampur pilot and IIT Kharagpur YIP innovation track.',
    closingPrimaryCta: 'Explore Origlena',
    closingSecondaryCta: 'Contact the Team',
  },
  about: {
    kicker: 'About Farm Origlena',
    title: 'Grounded in Harirampur. Engineered for enduring agricultural trust.',
    lead:
      'Farm Origlena is a farmer-first AgriTech platform conceived to turn fragmented field realities into calm, structured, and accessible intelligence — beginning in Harirampur, Dakshin Dinajpur, West Bengal.',
    missionLabel: 'Our Mission',
    missionTitle: 'Make dependable agricultural intelligence clear, local, and practical for every smallholder.',
    missionBody:
      'We build software and field-assisted workflows that respect farmers’ time, language, and lived knowledge — bridging soil testing, climate awareness, crop planning, and market visibility in one unified platform.',
    visionLabel: 'Our Vision',
    visionTitle: 'A connected agricultural ecosystem where every harvest decision is supported by transparent evidence.',
    visionBody:
      'From individual village plots in Dakshin Dinajpur to regional agricultural institutions and future public-sector programs, Farm Origlena aims to serve as trustworthy digital infrastructure for resilient rural livelihoods.',
    whyKicker: 'Why Farm Origlena Exists',
    whyTitle: 'Technology alone does not solve farm uncertainty — thoughtful systems do.',
    whyParagraphs: [
      'Smallholder farmers in eastern India make high-stakes decisions every week around sowing timing, soil inputs, irrigation, pest response, and harvest sales. Yet the tools available to them are either overly technical, scattered across disconnected portals, or unavailable in clear Bengali and Hindi.',
      'Farm Origlena was initiated to rethink agricultural software from the field outward. Rather than forcing farmers to adapt to dense enterprise dashboards, we designed a paired model: OriConnect for direct farmer clarity, and OriServe for Origlena Mitra field operators who support testing, onboarding, and follow-through on the ground.',
      'As an innovation initiative prepared for IIT Kharagpur YIP, Sprint 1 focuses on disciplined product design, true multilingual parity, and clean modular engineering ready for verified backend integrations in subsequent phases.',
    ],
    pilotContextTitle: 'Pilot Grounding',
    pilotContextItems: [
      { label: 'Initial Pilot Block', value: 'Harirampur, Dakshin Dinajpur' },
      { label: 'State & Country', value: 'West Bengal, India' },
      { label: 'Core Languages', value: 'English, বাংলা, हिंदी' },
      { label: 'Primary Beneficiaries', value: 'Farmers & Origlena Mitra Operators' },
    ],
    approachKicker: 'Our Farmer-First Approach',
    approachTitle: 'Four principles guiding every engineering decision.',
    approachPrinciples: [
      {
        index: '01',
        title: 'Clarity Over Complexity',
        body: 'Interfaces prioritize legible typography, generous spacing, and plain regional language over crowded charts or technical jargon.',
      },
      {
        index: '02',
        title: 'Evidence Over Speculation',
        body: 'We clearly separate UI foundation previews from live telemetry and refuse to surface unverified agronomic recommendations or invented metrics.',
      },
      {
        index: '03',
        title: 'Assisted Field Adoption',
        body: 'Origlena Mitra operators serve as trusted human partners in the village, connecting soil sample collection and digital onboarding.',
      },
      {
        index: '04',
        title: 'Built to Scale Cleanly',
        body: 'Modular TypeScript architecture prepares crisp service boundaries for Supabase, Python FastAPI, meteorological APIs, and future AI orchestration.',
      },
    ],
    mitraCaption: 'Origlena Mitra field operators bridge rural plots and structured digital records.',
  },
  technology: {
    kicker: 'Ori Ecosystem & Architecture',
    title: 'One cohesive system connecting field reality to future intelligence.',
    lead:
      'Farm Origlena is structured in four modular layers so every user interface, field sensing pipeline, agronomic module, and future AI engine evolves cleanly without monolithic coupling.',
    scopeBanner:
      'Sprint 1 Engineering Scope: Frontend foundation, multilingual system, and service contracts are live. External weather APIs, soil hardware integration, database persistence, and Ori Intelligence AI are intentionally scheduled for subsequent sprints.',
    architectureTitle: 'Interactive Ecosystem Blueprint',
    architectureIntro:
      'Select any Ori module below to inspect its layer, connected modules, planned data inputs, and expected outputs once backend pipelines are connected.',
    layerDescriptions: {
      interface: {
        title: 'User Platform Layer',
        summary: 'Role-specific multilingual workspaces for farmers (OriConnect) and field operators/institutions (OriServe).',
      },
      'field-sensing': {
        title: 'Field & Climate Input Layer',
        summary: 'Structured soil testing workflows (OriScan) and regional meteorological context (OriSky).',
      },
      advisory: {
        title: 'Agronomic Operations Layer',
        summary: 'Specialized workflows for crop planning (OriGrow), irrigation (OriFlow), crop health (OriCare), and markets (OriMandi).',
      },
      intelligence: {
        title: 'Central Orchestration Layer',
        summary: 'Ori Intelligence synthesizes verified inputs across modules into auditable, plain-language guidance in future phases.',
      },
    },
    selectedModuleLabel: 'Selected Module Blueprint',
    connectedModulesLabel: 'Connected Modules',
    plannedInputsLabel: 'Planned Inputs (Future Integration)',
    plannedOutputsLabel: 'Structured Outputs',
    readinessTitle: 'Backend & Integration Readiness',
    readinessIntro:
      'Our frontend repository defines explicit TypeScript contracts ready to bind to each planned backend service without rewriting UI components.',
    readinessHeaders: {
      service: 'Service Boundary',
      modules: 'Connected Modules',
      role: 'Architectural Responsibility',
      status: 'Sprint 1 Status',
    },
    statusLabels: {
      planned: 'Planned Phase',
      'contract-defined': 'Contract Defined',
      disconnected: 'Awaiting Backend',
    },
    serviceRoles: {
      'supabase-core':
        'Authentication, plot registry, Origlena Mitra visit logs, and row-level security schemas.',
      'fastapi-orchestrator':
        'Python domain services for soil normalization, agronomic calendars, and triage intake.',
      'weather-adapter':
        'Server-side meteorological API adapter scoped to Harirampur and Dakshin Dinajpur coordinates.',
      'ori-intelligence-engine':
        'Future grounded recommendation service combining verified plot records and regional agronomy.',
    },
  },
  solutions: {
    kicker: 'Solutions Across Agriculture',
    title: 'Designed for the people who cultivate, coordinate, and strengthen rural food systems.',
    lead:
      'Agricultural transformation succeeds when farmers, local field operators, research institutions, and public programs work from shared, transparent context.',
    roleTabs: {
      farmers: 'Farmers',
      mitra: 'Origlena Mitra',
      institutions: 'Agricultural Institutions',
      government: 'Government (Future Phase)',
    },
    roles: {
      farmers: {
        title: 'Clear seasonal support for smallholder farmers',
        subtitle: 'Delivered through OriConnect in English, বাংলা, and हिंदी',
        phaseLabel: 'Primary Pilot Focus',
        description:
          'Farmers receive a calm, readable workspace that connects soil baselines, weather context, crop planning milestones, irrigation prompts, crop health intake, and regional market references without overwhelming charts.',
        workflowsTitle: 'Planned Farmer Workflows',
        workflows: [
          'Review plot-level soil baselines logged with Origlena Mitra assistance via OriScan.',
          'Check seasonal crop calendars and milestone checklists through OriGrow in their preferred script.',
          'Align irrigation planning with local weather context once OriSky and OriFlow feeds connect.',
          'Submit crop stress observations via OriCare and review transparent market context through OriMandi.',
        ],
        modulesUsedLabel: 'Primary Modules',
        primaryAction: 'Preview Farmer Workspace',
      },
      mitra: {
        title: 'Structured field tools for Origlena Mitra operators',
        subtitle: 'Operational coordination powered by OriServe',
        phaseLabel: 'Primary Pilot Focus',
        description:
          'Origlena Mitra are local rural field operators who bridge technology and village trust. OriServe organizes farmer onboarding, soil sample collection, and field follow-ups in a clean operational dashboard.',
        workflowsTitle: 'Planned Operator Workflows',
        workflows: [
          'Onboard participating farmers in Harirampur and maintain accurate plot records.',
          'Log OriScan soil sampling visits with traceable sample identifiers.',
          'Assist farmers in capturing clear OriCare crop health observations for verified review.',
          'Coordinate seasonal check-ins across assigned village clusters.',
        ],
        modulesUsedLabel: 'Primary Modules',
        primaryAction: 'Preview Operator Workspace',
      },
      institutions: {
        title: 'Structured visibility for agricultural institutions',
        subtitle: 'Partner oversight via OriServe and modular data pipelines',
        phaseLabel: 'Pilot & Partner Track',
        description:
          'Agricultural universities, FPOs, cooperatives, and agronomy teams gain standardized field intake structures so verified guidance reaches participating growers reliably.',
        workflowsTitle: 'Planned Institutional Capabilities',
        workflows: [
          'Review standardized soil and crop observation intakes without messy paper transcription.',
          'Contribute verified regional crop advisories to power OriGrow and OriCare workflows.',
          'Track cluster-level pilot readiness across Dakshin Dinajpur blocks.',
          'Integrate via documented Python FastAPI and Supabase service boundaries.',
        ],
        modulesUsedLabel: 'Primary Modules',
        primaryAction: 'Discuss Institutional Partnership',
      },
      government: {
        title: 'Scalable digital infrastructure for public programs',
        subtitle: 'Long-term institutional roadmap',
        phaseLabel: 'Future Phase Roadmap',
        description:
          'In future phases beyond the Harirampur pilot, Farm Origlena’s modular architecture is designed to interoperate with block-level agricultural extension networks and public climate resilience initiatives.',
        workflowsTitle: 'Future Phase Design Considerations',
        workflows: [
          'District-ready multilingual delivery aligned with regional extension priorities.',
          'Strict data transparency distinguishing verified field logs from advisory models.',
          'Role-based institutional views in OriServe with privacy-respecting aggregation.',
          'Open integration patterns for public meteorological and mandi datasets.',
        ],
        modulesUsedLabel: 'Planned Ecosystem Alignment',
        primaryAction: 'Inquire About Future Phases',
      },
    },
    fieldImageCaption: 'Origlena Mitra operators bring dependable, human-centered support directly to village fields.',
    irrigationCaption: 'Coordinated water channels and crop rows reflect the precision agriculture context of West Bengal.',
  },
  contact: {
    kicker: 'Contact Farm Origlena',
    title: 'Connect with our pilot and engineering team.',
    lead:
      'Whether you are a farmer organization in Dakshin Dinajpur, an agricultural institution, or a reviewer from IIT Kharagpur YIP, we welcome thoughtful conversations.',
    honestyNoticeTitle: 'Sprint 1 Client-Side Form Preview',
    honestyNoticeBody:
      'This contact form performs complete client-side validation to demonstrate the user experience. Messages are not transmitted to a live backend server in Sprint 1.',
    detailsTitle: 'Pilot & Initiative Details',
    pilotOfficeLabel: 'Initial Pilot Region',
    pilotOfficeValue: 'Harirampur, Dakshin Dinajpur, West Bengal, India',
    competitionLabel: 'Innovation Context',
    competitionValue: 'IIT Kharagpur YIP — AgriTech Product Foundation',
    languagesSupportedLabel: 'Working Languages',
    languagesSupportedValue: 'English, বাংলা (Bengali), हिंदी (Hindi)',
    responseScopeLabel: 'Delivery Status',
    responseScopeValue: 'Client-side validation preview (backend email routing planned in next sprint)',
    formTitle: 'Send an Inquiry (Validation Preview)',
    fields: {
      fullName: { label: 'Full Name', placeholder: 'Enter your full name' },
      email: { label: 'Email Address', placeholder: 'name@example.com' },
      phone: { label: 'Phone Number (Optional)', placeholder: '+91 98000 00000' },
      organization: { label: 'Organization or Role (Optional)', placeholder: 'Farmer, FPO, University, or Institution' },
      location: { label: 'Block, District, or City', placeholder: 'e.g. Harirampur, Dakshin Dinajpur' },
      category: { label: 'Inquiry Category' },
      message: {
        label: 'Message',
        placeholder: 'Share how you would like to engage with Farm Origlena (minimum 20 characters)...',
      },
    },
    categories: {
      'farmer-pilot': 'Harirampur Farmer Pilot',
      'origlena-mitra': 'Origlena Mitra Field Program',
      institution: 'Agricultural Institution / FPO',
      'research-yip': 'IIT Kharagpur YIP / Research Review',
      general: 'General Inquiry',
    },
    validation: {
      required: 'This field is required.',
      name_too_short: 'Please enter at least 2 characters for your name.',
      invalid_email: 'Please enter a valid email address.',
      invalid_phone: 'Please enter a valid phone number (8 to 18 digits).',
      message_too_short: 'Please write at least 20 characters so we understand your inquiry.',
      message_too_long: 'Please keep your message under 1,500 characters.',
    },
    submitButton: 'Validate & Preview Submission',
    resetButton: 'Clear Form',
    successTitle: 'Form Validated Locally (Not Sent to Server)',
    successBody:
      'All fields passed client-side validation. Because Sprint 1 is a frontend foundation without a connected mail backend, this inquiry has been prepared locally and was not transmitted.',
    successSummaryTitle: 'Prepared Inquiry Summary',
    copySummaryButton: 'Copy Summary Text',
    copiedLabel: 'Summary Copied',
    sendAnotherButton: 'Prepare Another Inquiry',
  },
  platform: {
    workspaceLabel: 'Farm Origlena Platform Shell',
    foundationBannerTitle: 'Sprint 1 Application Shell — Visual Foundation Only',
    foundationBannerBody:
      'Authentication, database persistence, live weather feeds, soil sensor data, and Ori Intelligence AI are scheduled for upcoming sprints. No live telemetry is fabricated here.',
    roleSwitchLabel: 'Workspace Perspective',
    roleFarmer: 'Farmer (OriConnect)',
    roleMitra: 'Origlena Mitra (OriServe)',
    sidebarGroups: {
      overview: 'Workspace',
      interfaces: 'Platform Interfaces',
      fieldIntelligence: 'Field & Climate',
      advisory: 'Agronomic Modules',
      engine: 'Core Engine',
    },
    overviewNav: 'Platform Overview',
    notificationsTitle: 'Platform Notices',
    notificationsEmptyNote: 'No live farm alerts are active in Sprint 1.',
    notificationsButtonLabel: 'Open platform notices',
    notificationsItems: [
      {
        id: 'n1',
        title: 'Sprint 1 UI Foundation Active',
        detail: 'Navigation, multilingual switching, and module shells are ready for review.',
        category: 'System',
      },
      {
        id: 'n2',
        title: 'Backend Connections Pending',
        detail: 'Supabase authentication, FastAPI services, and weather adapters are scheduled for Sprint 2.',
        category: 'Architecture',
      },
      {
        id: 'n3',
        title: 'Pilot Region Configured',
        detail: 'Default regional metadata is scoped to Harirampur, Dakshin Dinajpur, West Bengal.',
        category: 'Pilot',
      },
    ],
    profileButtonLabel: 'Open farmer profile placeholder',
    profileTitle: 'Pilot Profile Placeholder',
    profileRolePlaceholder: 'Unauthenticated Preview Session',
    profileRegionLabel: 'Pilot Region',
    profileAuthStatusLabel: 'Authentication',
    profileAuthStatusValue: 'Planned (Supabase Auth)',
    profileMitraLabel: 'Assigned Origlena Mitra',
    profileMitraValue: 'Pending field onboarding',
    profileSignInNote: 'Real farmer and operator sign-in will be enabled once authentication is implemented in a later sprint.',
    viewStateLabel: 'UI State Preview',
    viewStates: {
      ready: 'Foundation View',
      loading: 'Loading State',
      empty: 'Empty State',
      error: 'Offline / Error State',
    },
    overviewTitle: 'Welcome to the Farm Origlena Workspace',
    overviewSubtitle:
      'A unified, multilingual application shell connecting OriConnect, OriServe, and all nine modules of the Ori ecosystem.',
    overviewCards: [
      {
        label: 'Pilot Location',
        value: 'Harirampur, Dakshin Dinajpur',
        note: 'West Bengal, India · Initial regional focus',
      },
      {
        label: 'Ecosystem Architecture',
        value: '9 Connected Modules',
        note: 'Field sensing, advisory, interfaces & Ori Intelligence',
      },
      {
        label: 'Live Data Streams',
        value: 'Not Yet Connected',
        note: 'Awaiting Sprint 2 backend & verified external APIs',
      },
      {
        label: 'Language Parity',
        value: 'English · বাংলা · हिंदी',
        note: 'Live runtime switching across every screen',
      },
    ],
    moduleBlueprintTitle: 'Module Workspace Shell',
    moduleAwaitingDataTitle: 'Awaiting Verified Data Integration',
    moduleAwaitingDataBody:
      'To maintain strict engineering honesty, this workspace displays the prepared layout and service contract rather than fabricated weather forecasts, soil pH numbers, or unverified crop advice.',
    moduleConnectedTitle: 'Connected Modules in Ecosystem',
    moduleArchitectureChecklistTitle: 'Prepared Integration Contracts',
    emptyStateTitle: 'No Field Records Connected Yet',
    emptyStateBody:
      'Once farmer authentication and plot onboarding are enabled in Sprint 2, registered plots, OriScan logs, and seasonal calendars for Harirampur will appear here.',
    emptyStateAction: 'Return to Foundation View',
    errorStateTitle: 'Service Connection Unavailable (Preview)',
    errorStateBody:
      'This state demonstrates how Farm Origlena communicates clearly when rural mobile connectivity drops or a backend service is unreachable — without freezing the interface.',
    errorStateAction: 'Retry & Restore View',
    loadingCaption: 'Loading workspace skeleton preview…',
    openSidebarLabel: 'Open platform sidebar',
    closeSidebarLabel: 'Close platform sidebar',
  },
  footer: {
    description:
      'A farmer-first AgriTech platform foundation uniting soil context, climate awareness, agronomic planning, and field operator support.',
    navigationTitle: 'Navigation',
    ecosystemTitle: 'Ori Ecosystem',
    pilotTitle: 'Initial Pilot',
    pilotAddress: 'Harirampur, Dakshin Dinajpur, West Bengal, India',
    honestyNote: 'Sprint 1 Foundation Build — UI architecture and multilingual system preview. Live APIs and AI models are not yet connected.',
    copyright: '© 2026 Farm Origlena. The Intelligence Behind Every Harvest.',
  },
};
