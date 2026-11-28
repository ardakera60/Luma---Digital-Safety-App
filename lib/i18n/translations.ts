export type LumaLocale = "en" | "sq" | "mk" | "sr" | "bs";

export const LOCALE_LABELS: Record<LumaLocale, { short: string; native: string }> = {
  en: { short: "EN", native: "English" },
  sq: { short: "SQ", native: "Shqip" },
  mk: { short: "MK", native: "Македонски" },
  sr: { short: "SR", native: "Српски" },
  bs: { short: "BCMS", native: "BCMS" },
};

export interface LumaDictionary {
  nav: {
    overview: string;
    footprint: string;
    exposure: string;
    connections: string;
    radar: string;
    dataTracking: string;
    profileCheck: string;
    safetyLab: string;
    protection: string;
    learning: string;
    settings: string;
    signIn: string;
    workspace: string;
    dashboard: string;
    guide: string;
    discover: string;
    inspectSites: string;
    learn: string;
    protect: string;
    platformOverview: string;
    localGuest: string;
    firebaseSync: string;
    signInSync: string;
    signOut: string;
    account: string;
    onboarding: string;
    audience: string;
    privacyIntelligence: string;
    footerTagline: string;
    footerBadge: string;
  };
  landing: {
    kicker: string;
    italicTop: string;
    headline: string;
    italicBottom: string;
    subhead: string;
    inspectPlaceholder: string;
    inspectBtn: string;
    goToDashboard: string;
    signInCta: string;
    guidedCta: string;
    liveEngine: string;
    origin: string;
    exposureWord: string;
    destination: string;
    controlWord: string;
    engineHeadline: string;
    inspectorLabel: string;
    inspectorValue: string;
    safetyLabLabel: string;
    safetyLabValue: string;
    accountLabel: string;
    accountValue: string;
    exploreMapBtn: string;
    askGuideBtn: string;
    pillarsStamp: string;
    openModule: string;
    pillar1Tag: string;
    pillar1Title: string;
    pillar1Copy: string;
    pillar2Tag: string;
    pillar2Title: string;
    pillar2Copy: string;
    pillar3Tag: string;
    pillar3Title: string;
    pillar3Copy: string;
    pillar4Tag: string;
    pillar4Title: string;
    pillar4Copy: string;
    intelligenceStamp: string;
    cap1Title: string;
    cap1Desc: string;
    cap2Title: string;
    cap2Desc: string;
    cap3Title: string;
    cap3Desc: string;
    cap4Title: string;
    cap4Desc: string;
    trust1Title: string;
    trust1Desc: string;
    trust2Title: string;
    trust2Desc: string;
    trust3Title: string;
    trust3Desc: string;
    footerDesc: string;
    footerPillars: string;
  };
  common: {
    languageLabel: string;
    breachChaseTitle: string;
    learningTitle: string;
    protectionTitle: string;
    analyze: string;
    loading: string;
    submit: string;
    cancel: string;
    save: string;
    next: string;
    previous: string;
    start: string;
    complete: string;
    score: string;
    of: string;
    correct: string;
    incorrect: string;
    continue: string;
    tryAgain: string;
    seeResults: string;
    close: string;
    open: string;
    enabled: string;
    disabled: string;
    on: string;
    off: string;
    high: string;
    medium: string;
    low: string;
    critical: string;
    safe: string;
    risk: string;
    privacy: string;
    security: string;
    data: string;
    account: string;
    signOut: string;
    guest: string;
    synced: string;
    local: string;
  };
  pages: {
    overview: {
      stamp: string;
      title: string;
      subtitle: string;
      gettingStarted: string;
      welcome: string;
      startDesc: string;
      startGuided: string;
      signInFirebase: string;
      localBanner: string;
      signInSyncBtn: string;
      radarCompletion: string;
      readinessIndicator: string;
      footprintReviewed: string;
      protectionPlan: string;
      yourScore: string;
      quickActions: string;
      startScan: string;
      viewFootprint: string;
      takeQuiz: string;
      visitLearning: string;
    };
    footprint: {
      stamp: string;
      title: string;
      subtitle: string;
      platformsTitle: string;
      platformsSubtitle: string;
      addPlatform: string;
      platformPlaceholder: string;
      analyzeBtn: string;
      yourPlatforms: string;
      noPlatforms: string;
      dataPoints: string;
      riskLevel: string;
      presetTitle: string;
      presetEveryday: string;
      presetStrong: string;
      markReviewed: string;
    };
    exposure: {
      stamp: string;
      title: string;
      subtitle: string;
      browserTitle: string;
      browserSubtitle: string;
      trackersTitle: string;
      cookiesTitle: string;
      fingerprintTitle: string;
    };
    radar: {
      stamp: string;
      title: string;
      subtitle: string;
      scoreTitle: string;
      categoriesTitle: string;
      fillPreset: string;
      presetEveryday: string;
      presetStrong: string;
      checkAll: string;
      uncheckAll: string;
    };
    connections: {
      stamp: string;
      title: string;
      subtitle: string;
      addApp: string;
      appPlaceholder: string;
      analyzeConnections: string;
      yourApps: string;
      noApps: string;
      dataShared: string;
      revokeAccess: string;
    };
    dataTracking: {
      stamp: string;
      title: string;
      subtitle: string;
      policyKicker: string;
      policyTitle: string;
      policySubtitle: string;
      notLegalAdvice: string;
      fetchUrl: string;
      pasteText: string;
      urlPlaceholder: string;
      textPlaceholder: string;
      realUrlsLabel: string;
      analyzePolicy: string;
      analyzing: string;
      trackingKicker: string;
      trackingTitle: string;
      trackingSubtitle: string;
      essential: string;
      essentialDesc: string;
      analytics: string;
      analyticsDesc: string;
      crossSite: string;
      crossSiteDesc: string;
      mobileAds: string;
      mobileAdsDesc: string;
    };
    profileCheck: {
      stamp: string;
      title: string;
      subtitle: string;
      startCheck: string;
      checkingNow: string;
      resultTitle: string;
    };
    safetyLab: {
      stamp: string;
      title: string;
      subtitle: string;
      missionTab: string;
      breachTab: string;
      casesTab: string;
      scenariosTab: string;
      startMission: string;
      missionComplete: string;
      objective: string;
      phase: string;
      saferChoices: string;
    };
    protection: {
      stamp: string;
      title: string;
      subtitle: string;
      checklistTitle: string;
      checklistSubtitle: string;
      markDone: string;
      allDone: string;
      progress: string;
      category: string;
    };
    learning: {
      stamp: string;
      title: string;
      subtitle: string;
      allModules: string;
      filterBy: string;
      module: string;
      startLesson: string;
      quizTitle: string;
      question: string;
      checkAnswer: string;
      correct: string;
      tryAgain: string;
      nextModule: string;
      prevModule: string;
      completed: string;
    };
    settings: {
      stamp: string;
      title: string;
      subtitle: string;
      audienceMode: string;
      theme: string;
      language: string;
      notifications: string;
      privacy: string;
      account: string;
      saveChanges: string;
      teen: string;
      adult: string;
      expert: string;
    };
    presentation: {
      stamp: string;
      title: string;
      subtitle: string;
      problemTitle: string;
      solutionTitle: string;
      pillarsTitle: string;
      demoTitle: string;
      impactTitle: string;
    };
    onboarding: {
      stamp: string;
      title: string;
      subtitle: string;
      step: string;
      next: string;
      finish: string;
      selectAudience: string;
      teen: string;
      adult: string;
      expert: string;
    };
  };
}

export const TRANSLATIONS: Record<LumaLocale, LumaDictionary> = {
  en: {
    nav: {
      overview: "Overview",
      footprint: "My Digital Footprint",
      exposure: "Exposure Intelligence",
      connections: "Data Connections",
      radar: "Privacy Radar",
      dataTracking: "Data & Tracking",
      profileCheck: "Profile Reality Check",
      safetyLab: "Safety Lab",
      protection: "Protection Center",
      learning: "Learning Center",
      settings: "Settings",
      signIn: "Sign In",
      workspace: "Workspace",
      dashboard: "Open Dashboard",
      guide: "LUMA Guide",
      discover: "Discover",
      inspectSites: "Inspect Sites",
      learn: "Learn",
      protect: "Protect",
      platformOverview: "Platform Overview",
      localGuest: "LOCAL GUEST",
      firebaseSync: "FIREBASE SYNC",
      signInSync: "Sign In / Sync",
      signOut: "Sign Out",
      account: "Account",
      onboarding: "Onboarding",
      audience: "Audience",
      privacyIntelligence: "Privacy Intelligence",
      footerTagline: "Your digital life. Your data. Your control.",
      footerBadge: "PRIVACY-FIRST • ZERO CREDENTIALS STORED",
    },
    landing: {
      kicker: "PERSONAL DIGITAL PRIVACY INTELLIGENCE • LUMA 2.0",
      italicTop: "Your digital life.",
      headline: "See what the internet knows.",
      italicBottom: "Your data. Your control.",
      subhead:
        "Inspect real websites, decode actual privacy policies, map your personal footprint, and build practical habits—backed by live evidence and Firebase cloud sync.",
      inspectPlaceholder: "Inspect any real website (e.g. github.com, spotify.com)",
      inspectBtn: "Inspect Live",
      goToDashboard: "Go to My Dashboard",
      signInCta: "Sign In / Create Account",
      guidedCta: "Guided Assessment",
      liveEngine: "LIVE PRIVACY ENGINE",
      origin: "ORIGIN",
      exposureWord: "EXPOSURE",
      destination: "DESTINATION",
      controlWord: "CONTROL",
      engineHeadline: "Real tools. Verified headers. Isolated Firebase sync.",
      inspectorLabel: "INSPECTOR",
      inspectorValue: "Live HTTP",
      safetyLabLabel: "SAFETY LAB",
      safetyLabValue: "LUMA OS + Cases",
      accountLabel: "ACCOUNT",
      accountValue: "Firebase Auth",
      exploreMapBtn: "Explore 12-Node Footprint Map",
      askGuideBtn: "Ask LUMA Guide Anything",
      pillarsStamp: "T H R E E   P I L L A R S",
      openModule: "Open module",
      pillar1Tag: "DISCOVER",
      pillar1Title: "Map your real digital footprint",
      pillar1Copy:
        "Explore a 12-node interactive network across public profiles, handles, device permissions, and account security—without sharing passwords.",
      pillar2Tag: "UNDERSTAND",
      pillar2Title: "Inspect real websites & policies",
      pillar2Copy:
        "Scan any public HTTPS website for real third-party scripts, security headers, and cookies—and decode legal policies with verbatim excerpts.",
      pillar3Tag: "PROTECT",
      pillar3Title: "Turn insight into practical control",
      pillar3Copy:
        "Practice real-world Safety Lab missions, generate GDPR/CCPA data requests, and track step-by-step protections synced to your Firebase account.",
      pillar4Tag: "EVIDENCE ENGINE",
      pillar4Title: "Honest findings. Zero fake scans.",
      pillar4Copy:
        "Every claim separates live HTTP observations, user-reported answers, and verified educational cases from unknown gaps.",
      intelligenceStamp: "I N T E L L I G E N C E",
      cap1Title: "Live Website Privacy Inspector",
      cap1Desc:
        "Enter any real website URL to inspect actual HTTP security headers, Set-Cookie flags, embedded third-party analytics/ad domains, and its real privacy policy links.",
      cap2Title: "Understand Before You Agree",
      cap2Desc:
        "Fetch a live HTTPS privacy policy or paste legal text to extract data collected, sharing partners, retention periods, and user controls with verbatim citations.",
      cap3Title: "LUMA OS Mission & Safety Lab",
      cap3Desc:
        "Train inside a simulated OS against prize-bait scams and grooming, explore SheSafe real-world cases, and inspect suspicious links safely offline.",
      cap4Title: "Protection Center & Interactive Learning",
      cap4Desc:
        "14 original interactive, animated privacy diagrams with live sandboxes, knowledge checks, and personalized step-by-step protection plans.",
      trust1Title: "Zero Credential Collection",
      trust1Desc:
        "LUMA never asks for third-party passwords, MFA recovery codes, private messages, or ID photos.",
      trust2Title: "Real Live Inspections",
      trust2Desc:
        "Inspects real HTTP security headers, third-party script domains, and browser exposure—never fabricated findings.",
      trust3Title: "Firebase Cloud Sync",
      trust3Desc:
        "Sign in with Google or Email to sync your privacy assessments privately to isolated Firestore storage.",
      footerDesc: "Personal Digital Privacy Intelligence",
      footerPillars: "DISCOVER • UNDERSTAND • PROTECT",
    },
    common: {
      languageLabel: "Language",
      breachChaseTitle: "Prize-Bait & Data Breach Chase",
      learningTitle: "Interactive Cybersecurity Learning Center",
      protectionTitle: "My Protection Center",
      analyze: "Analyze",
      loading: "Loading...",
      submit: "Submit",
      cancel: "Cancel",
      save: "Save",
      next: "Next",
      previous: "Previous",
      start: "Start",
      complete: "Complete",
      score: "Score",
      of: "of",
      correct: "Correct!",
      incorrect: "Incorrect",
      continue: "Continue",
      tryAgain: "Try Again",
      seeResults: "See Results",
      close: "Close",
      open: "Open",
      enabled: "Enabled",
      disabled: "Disabled",
      on: "On",
      off: "Off",
      high: "High",
      medium: "Medium",
      low: "Low",
      critical: "Critical",
      safe: "Safe",
      risk: "Risk",
      privacy: "Privacy",
      security: "Security",
      data: "Data",
      account: "Account",
      signOut: "Sign Out",
      guest: "Guest",
      synced: "Synced",
      local: "Local",
    },
    pages: {
      overview: {
        stamp: "WORKSPACE // OVERVIEW",
        title: "Your digital privacy, in one place.",
        subtitle: "Every metric below reflects your real assessment answers, live website inspections, and completed protections—never fabricated numbers.",
        gettingStarted: "GETTING STARTED",
        welcome: "Start mapping your digital privacy.",
        startDesc: "Begin with LUMA's guided onboarding, run a live inspection on any real website in Data Connections, or sign in with Firebase to sync your workspace across devices.",
        startGuided: "Start Guided Assessment",
        signInFirebase: "Sign In with Firebase",
        localBanner: "You are working in a local browser workspace. Sign in with Google or Email to sync your progress to Firebase.",
        signInSyncBtn: "Sign In to Sync",
        radarCompletion: "RADAR COMPLETION",
        readinessIndicator: "READINESS INDICATOR",
        footprintReviewed: "FOOTPRINT REVIEWED",
        protectionPlan: "PROTECTION PLAN",
        yourScore: "Your Privacy Score",
        quickActions: "Quick Actions",
        startScan: "Start a Scan",
        viewFootprint: "View My Footprint",
        takeQuiz: "Take a Privacy Quiz",
        visitLearning: "Visit Learning Center →",
      },
      footprint: {
        stamp: "DISCOVER // MY DIGITAL FOOTPRINT",
        title: "Your Digital Footprint",
        subtitle: "Select any node around your central digital identity to answer self-check questions, understand how information travels, and mark categories as reviewed.",
        platformsTitle: "My Platforms & Apps",
        platformsSubtitle: "Add platforms you use to analyze what data they may hold about you.",
        addPlatform: "Add Platform",
        platformPlaceholder: "Enter platform name (e.g. Instagram, TikTok)",
        analyzeBtn: "Analyze Footprint",
        yourPlatforms: "Your Platforms",
        noPlatforms: "No platforms added yet. Add one above to get started.",
        dataPoints: "Data Points",
        riskLevel: "Risk Level",
        presetTitle: "Quick Fill Presets",
        presetEveryday: "Everyday User",
        presetStrong: "Privacy-Aware User",
        markReviewed: "Mark Category Reviewed",
      },
      exposure: {
        stamp: "DISCOVER // EXPOSURE INTELLIGENCE",
        title: "LUMA Exposure Intelligence",
        subtitle: "Evidence-classified exposure assessment combining your real self-checks, live website HTTP inspections, and documented references.",
        browserTitle: "Browser Fingerprint",
        browserSubtitle: "Live signals your browser sends to every website you visit.",
        trackersTitle: "Active Trackers",
        cookiesTitle: "Cookie Categories",
        fingerprintTitle: "Device Fingerprint Signals",
      },
      radar: {
        stamp: "DISCOVER // PRIVACY RADAR",
        title: "Privacy Radar",
        subtitle: "A transparent 9-category privacy self-assessment. Answer honestly to visualize gaps across your digital habits and track improvements over time.",
        scoreTitle: "Your Privacy Score",
        categoriesTitle: "Privacy Categories",
        fillPreset: "Quick Fill",
        presetEveryday: "Everyday User",
        presetStrong: "Strong Privacy",
        checkAll: "Check All",
        uncheckAll: "Uncheck All",
      },
      connections: {
        stamp: "UNDERSTAND // DATA CONNECTIONS",
        title: "Your Data Connections",
        subtitle: "Inspect any real public website's live HTTP headers, third-party script connections, and privacy policy links—and explore standard ecosystem data pathways.",
        addApp: "Add App",
        appPlaceholder: "Enter app name (e.g. Spotify, Uber)",
        analyzeConnections: "Analyze Connections",
        yourApps: "Your Connected Apps",
        noApps: "No apps added yet.",
        dataShared: "Data Shared",
        revokeAccess: "Revoke Access",
      },
      dataTracking: {
        stamp: "UNDERSTAND // DATA & TRACKING",
        title: "Data & Tracking Awareness",
        subtitle: "Analyze real public privacy policies before agreeing, and understand how cookies, pixels, and device identifiers track you across the web.",
        policyKicker: "PRIVACY POLICY EXPLAINER",
        policyTitle: "Understand Before You Agree",
        policySubtitle: "Fetch any real public HTTPS privacy policy URL or paste actual policy text to extract structured disclosures and verbatim supporting excerpts.",
        notLegalAdvice: "Not Legal Advice",
        fetchUrl: "Fetch Live HTTPS Policy URL",
        pasteText: "Paste Real Policy Text",
        urlPlaceholder: "https://www.mozilla.org/en-US/privacy/websites/",
        textPlaceholder: "Paste public privacy policy or cookie notice text here (at least 40 characters)...",
        realUrlsLabel: "Real official policy URLs:",
        analyzePolicy: "Explain Policy",
        analyzing: "Analyzing live policy...",
        trackingKicker: "TRACKING MECHANISMS",
        trackingTitle: "Cookies, Pixels & Device Identifiers",
        trackingSubtitle: "Understanding what tracking mechanisms websites use.",
        essential: "Essential Cookies",
        essentialDesc: "Keep logins, security tokens, and shopping carts functioning. Safe to keep enabled.",
        analytics: "Analytics Tags",
        analyticsDesc: "Measure page speed, feature clicks, and crashes. Often optional under consent banners.",
        crossSite: "Cross-Site Pixels",
        crossSiteDesc: "Tiny embedded scripts that let ad partners recognize visits across unrelated sites.",
        mobileAds: "Mobile Ad IDs",
        mobileAdsDesc: "Resettable device identifiers (IDFA/AAID) you can disable or delete in phone settings.",
      },
      profileCheck: {
        stamp: "UNDERSTAND // PROFILE REALITY CHECK",
        title: "Profile Reality Check",
        subtitle: "Practice spotting impersonation clues, urgency tactics, and personal-data requests inside fictional training profiles. LUMA never scrapes real people's profiles.",
        startCheck: "Start Profile Check",
        checkingNow: "Checking...",
        resultTitle: "Your Profile Analysis",
      },
      safetyLab: {
        stamp: "PROTECT // LUMA SAFETY LAB",
        title: "LUMA Safety Lab",
        subtitle: "Run Mission 01 in LUMA OS, experience the 4-phase Prize-Bait Chase, explore SheSafe Cases, and practice 12 threat scenarios.",
        missionTab: "Mission 01: LUMA OS",
        breachTab: "4-Phase Breach Chase",
        casesTab: "SheSafe Cases (1–3)",
        scenariosTab: "12 Threat Scenarios & Link Tool",
        startMission: "Start Mission",
        missionComplete: "Mission Complete!",
        objective: "Objective",
        phase: "Phase",
        saferChoices: "SAFER CHOICES",
      },
      protection: {
        stamp: "PROTECT // MY PROTECTION CENTER",
        title: "My Protection Center",
        subtitle: "Turn assessment findings into practical steps. Check off individual sub-steps, add custom privacy tasks, and draft your own official data-rights requests.",
        checklistTitle: "Protection Checklist",
        checklistSubtitle: "Complete these actions to protect yourself online.",
        markDone: "Mark as Done",
        allDone: "All Done!",
        progress: "Progress",
        category: "Category",
      },
      learning: {
        stamp: "UNDERSTAND // LEARNING CENTER",
        title: "Interactive Cybersecurity Learning Center",
        subtitle: "14 hands-on visual explanations built directly inside LUMA. Explore animated diagrams, compare real-world scenarios, and test your understanding.",
        allModules: "All Modules",
        filterBy: "Filter by",
        module: "Module",
        startLesson: "Start Lesson",
        quizTitle: "Knowledge Check",
        question: "Question",
        checkAnswer: "Check Answer",
        correct: "Correct!",
        tryAgain: "Not quite — try again",
        nextModule: "Next Module",
        prevModule: "Previous Module",
        completed: "COMPLETED",
      },
      settings: {
        stamp: "CONTROL // SETTINGS & DATA",
        title: "Settings, Consent & Data Control",
        subtitle: "Inspect everything LUMA stores, export your workspace as JSON, manage Firebase cloud sync, or permanently delete your account and assessment data.",
        audienceMode: "Audience Mode",
        theme: "Theme",
        language: "Language",
        notifications: "Notifications",
        privacy: "Privacy",
        account: "Account",
        saveChanges: "Save Changes",
        teen: "Teen (13-17)",
        adult: "Young Adult (18-30)",
        expert: "Expert / Educator",
      },
      presentation: {
        stamp: "LUMA 2.0 // PITCH DECK",
        title: "LUMA 2.0 — Platform Overview",
        subtitle: "Personal Digital Privacy Intelligence for the Western Balkans",
        problemTitle: "The Problem",
        solutionTitle: "The Solution",
        pillarsTitle: "Three Pillars",
        demoTitle: "Live Demo",
        impactTitle: "Impact",
      },
      onboarding: {
        stamp: "WELCOME // ONBOARDING",
        title: "Welcome to LUMA",
        subtitle: "Let's personalize your privacy intelligence experience.",
        step: "Step",
        next: "Next Step",
        finish: "Start Exploring",
        selectAudience: "Who are you?",
        teen: "Teen (13-17)",
        adult: "Young Adult (18-30)",
        expert: "Expert / Educator",
      },
    },
  },

  sq: {
    nav: {
      overview: "Përmbledhje",
      footprint: "Gjurma Ime Digjitale",
      exposure: "Inteligjenca e Ekspozimit",
      connections: "Lidhjet e të Dhënave",
      radar: "Radari i Privatësisë",
      dataTracking: "Të Dhënat & Gjurmimi",
      profileCheck: "Verifikimi i Profilit",
      safetyLab: "Laboratori i Sigurisë",
      protection: "Qendra e Mbrojtjes",
      learning: "Qendra e Mësimit",
      settings: "Cilësimet",
      signIn: "Hyr",
      workspace: "Hapësira",
      dashboard: "Hap Panelin",
      guide: "Udhëzuesi LUMA",
      discover: "Zbulo",
      inspectSites: "Inspekto Faqe",
      learn: "Mëso",
      protect: "Mbro",
      platformOverview: "Pasqyra e Platformës",
      localGuest: "VIZITOR LOKAL",
      firebaseSync: "SINKRONIZIM FIREBASE",
      signInSync: "Hyr / Sinkronizo",
      signOut: "Dil",
      account: "Llogaria",
      onboarding: "Fillimi",
      audience: "Audienca",
      privacyIntelligence: "Inteligjenca e Privatësisë",
      footerTagline: "Jeta jote digjitale. Të dhënat e tua. Kontrolli yt.",
      footerBadge: "PRIVATËSIA E PARA • ZERO FJALËKALIME TË RUAJTURA",
    },
    landing: {
      kicker: "INTELIGJENCË PERSONALE E PRIVATËSISË DIGJITALE • LUMA 2.0",
      italicTop: "Jeta jote digjitale.",
      headline: "Shih çfarë di interneti.",
      italicBottom: "Të dhënat e tua. Kontrolli yt.",
      subhead:
        "Inspektoni faqe reale, kuptoni politikat e privatësisë, hartëzoni gjurmën tuaj digjitale dhe ndërtoni zakone praktike sigurie me sinkronizim në Firebase.",
      inspectPlaceholder: "Inspektoni çdo faqe reale (p.sh. github.com, spotify.com)",
      inspectBtn: "Inspekto Live",
      goToDashboard: "Shko te Paneli Im",
      signInCta: "Hyr / Krijo Llogari",
      guidedCta: "Vlerësim i Udhëzuar",
      liveEngine: "MOTOR LIVE I PRIVATËSISË",
      origin: "ORIGJINA",
      exposureWord: "EKSPOZIMI",
      destination: "DESTINACIONI",
      controlWord: "KONTROLLI",
      engineHeadline: "Mjete reale. Header-a të verifikuar. Sinkronizim i izoluar Firebase.",
      inspectorLabel: "INSPEKTORI",
      inspectorValue: "HTTP Live",
      safetyLabLabel: "LAB I SIGURISË",
      safetyLabValue: "LUMA OS + Raste",
      accountLabel: "LLOGARIA",
      accountValue: "Firebase Auth",
      exploreMapBtn: "Eksploro Hartën me 12 Nyje",
      askGuideBtn: "Pyet Udhëzuesin LUMA Çdo Gjë",
      pillarsStamp: "T R E   S H T Y L L A T",
      openModule: "Hap modulin",
      pillar1Tag: "ZBULO",
      pillar1Title: "Hartëzo gjurmën tënde reale digjitale",
      pillar1Copy:
        "Eksploro një rrjet interaktiv me 12 nyje në profile publike, emra përdoruesi, leje pajisjeje dhe siguri llogarie—pa ndarë fjalëkalime.",
      pillar2Tag: "KUPTO",
      pillar2Title: "Inspekto faqe & politika reale",
      pillar2Copy:
        "Skano çdo faqe publike HTTPS për skripte të palëve të treta, header-a sigurie dhe cookies—dhe zbërthe politikat ligjore me citate të sakta.",
      pillar3Tag: "MBRO",
      pillar3Title: "Ktheje njohurinë në kontroll praktik",
      pillar3Copy:
        "Praktiko misione reale në Laboratorin e Sigurisë, gjenero kërkesa GDPR/CCPA dhe ndiq mbrojtjet hap pas hapi në llogarinë tënde Firebase.",
      pillar4Tag: "MOTORI I PROVAVE",
      pillar4Title: "Gjetje të ndershme. Zero skanime të rreme.",
      pillar4Copy:
        "Çdo gjetje ndan vëzhgimet live HTTP, përgjigjet e përdoruesit dhe rastet e verifikuara edukative nga boshllëqet e panjohura.",
      intelligenceStamp: "I N T E L I G J E N C A",
      cap1Title: "Inspektori Live i Privatësisë së Faqeve",
      cap1Desc:
        "Fut çdo URL reale për të inspektuar header-at e sigurisë HTTP, flamujt Set-Cookie, domenet e palëve të treta dhe lidhjet e politikës së privatësisë.",
      cap2Title: "Kupto Përpara se të Pranosh",
      cap2Desc:
        "Merr një politikë live HTTPS ose ngjit tekstin ligjor për të nxjerrë të dhënat e mbledhura, partnerët dhe kontrollet e përdoruesit me citate.",
      cap3Title: "Misioni LUMA OS & Laboratori i Sigurisë",
      cap3Desc:
        "Trajnohuni në një sistem operativ të simuluar kundër mashtrimeve me çmime dhe joshjes online, eksploroni rastet SheSafe dhe kontrolloni linqe të dyshimta.",
      cap4Title: "Qendra e Mbrojtjes & Mësimi Interaktiv",
      cap4Desc:
        "14 diagrame origjinale interaktive të privatësisë me kontrolle njohurish dhe plane të personalizuara mbrojtjeje hap pas hapi.",
      trust1Title: "Zero Mbledhje Fjalëkalimesh",
      trust1Desc:
        "LUMA kurrë nuk kërkon fjalëkalime të palëve të treta, kode rikuperimi MFA, mesazhe private ose foto ID.",
      trust2Title: "Inspektime Reale Live",
      trust2Desc:
        "Inspekton header-a realë sigurie HTTP, domene skriptesh dhe ekspozimin e shfletuesit—kurrë gjetje të sajuara.",
      trust3Title: "Sinkronizim në Firebase Cloud",
      trust3Desc:
        "Hyr me Google ose Email për të sinkronizuar vlerësimet e tua të privatësisë në ruajtjen e izoluar Firestore.",
      footerDesc: "Inteligjencë Personale e Privatësisë Digjitale",
      footerPillars: "ZBULO • KUPTO • MBRO",
    },
    common: {
      languageLabel: "Gjuha",
      breachChaseTitle: "Ndjekja e Mashtrimit me Çmime & Rrjedhjes së të Dhënave",
      learningTitle: "Qendra Interaktive e Mësimit për Sigurinë Kibernetike",
      protectionTitle: "Qendra Ime e Mbrojtjes",
      analyze: "Analizo",
      loading: "Duke ngarkuar...",
      submit: "Dërgo",
      cancel: "Anulo",
      save: "Ruaj",
      next: "Tjetër",
      previous: "Mëparshëm",
      start: "Fillo",
      complete: "Përfunduar",
      score: "Pikë",
      of: "nga",
      correct: "Saktë!",
      incorrect: "Gabim",
      continue: "Vazhdo",
      tryAgain: "Provo Përsëri",
      seeResults: "Shiko Rezultatet",
      close: "Mbylle",
      open: "Hap",
      enabled: "Aktivizuar",
      disabled: "Çaktivizuar",
      on: "Po",
      off: "Jo",
      high: "Lartë",
      medium: "Mesëm",
      low: "Ulët",
      critical: "Kritik",
      safe: "ZGJEDHJE TË SIGURTA",
      risk: "Rrezik",
      privacy: "Privatësi",
      security: "Siguri",
      data: "Të Dhëna",
      account: "Llogari",
      signOut: "Dil",
      guest: "Vizitor",
      synced: "Sinkronizuar",
      local: "Lokal",
    },
    pages: {
      overview: {
        stamp: "HAPËSIRA // PËRMBLEDHJE",
        title: "Privatësia jote digjitale, në një vend.",
        subtitle: "Çdo tregues më poshtë pasqyron përgjigjet e tua reale, inspektimet live të faqeve dhe mbrojtjet e përfunduara—kurrë numra të sajuar.",
        gettingStarted: "SI TË FILLOSH",
        welcome: "Fillo hartëzimin e privatësisë tënde digjitale.",
        startDesc: "Fillo me orientimin e udhëzuar të LUMA, kryej një inspektim live në Lidhjet e të Dhënave, ose hyr me Firebase për të sinkronizuar.",
        startGuided: "Fillo Vlerësimin e Udhëzuar",
        signInFirebase: "Hyr me Firebase",
        localBanner: "Po punon në një hapësirë lokale të shfletuesit. Hyr me Google ose Email për të sinkronizuar progresin në Firebase.",
        signInSyncBtn: "Hyr për Sinkronizim",
        radarCompletion: "PËRFUNDIMI I RADARIT",
        readinessIndicator: "TREGUESI I GATISHMËRISË",
        footprintReviewed: "GJURMA E RISHIKUAR",
        protectionPlan: "PLANI I MBROJTJES",
        yourScore: "Pikët Tuaja të Privatësisë",
        quickActions: "Veprime të Shpejta",
        startScan: "Fillo Skanimin",
        viewFootprint: "Shiko Gjurmën Time",
        takeQuiz: "Bëj Kuizin e Privatësisë",
        visitLearning: "Vizito Qendrën e Mësimit →",
      },
      footprint: {
        stamp: "ZBULO // GJURMA IME DIGJITALE",
        title: "Gjurma Jote Digjitale",
        subtitle: "Zgjidh çdo nyje rreth identitetit tënd digjital për t'iu përgjigjur pyetjeve të vetëkontrollit dhe për të shënuar kategoritë si të rishikuara.",
        platformsTitle: "Platformat & Aplikacionet e Mia",
        platformsSubtitle: "Shto platformat që përdor për të analizuar çfarë të dhënash mund të kenë për ty.",
        addPlatform: "Shto Platformë",
        platformPlaceholder: "Fut emrin e platformës (p.sh. Instagram, TikTok)",
        analyzeBtn: "Analizo Gjurmën",
        yourPlatforms: "Platformat Tuaja",
        noPlatforms: "Nuk janë shtuar platforma ende. Shto një për të filluar.",
        dataPoints: "Pikat e të Dhënave",
        riskLevel: "Niveli i Rrezikut",
        presetTitle: "Plotësim i Shpejtë",
        presetEveryday: "Përdorues i Zakonshëm",
        presetStrong: "Përdorues i Ndërgjegjshëm",
        markReviewed: "Shëno si të Rishikuar",
      },
      exposure: {
        stamp: "ZBULO // INTELIGJENCA E EKSPOZIMIT",
        title: "Inteligjenca e Ekspozimit LUMA",
        subtitle: "Vlerësim i ekspozimit i klasifikuar me prova që kombinon vetëkontrollet e tua, inspektimet live HTTP dhe referencat e dokumentuara.",
        browserTitle: "Gjurma e Shfletuesit",
        browserSubtitle: "Sinjalet e drejtpërdrejta që shfletuesi yt u dërgon çdo faqeje.",
        trackersTitle: "Gjurmuesit Aktivë",
        cookiesTitle: "Kategoritë e Cookies",
        fingerprintTitle: "Sinjalet e Gjurmës së Pajisjes",
      },
      radar: {
        stamp: "ZBULO // RADARI I PRIVATËSISË",
        title: "Radari i Privatësisë",
        subtitle: "Një vetëvlerësim transparent me 9 kategori. Përgjigju sinqerisht për të parë boshllëqet në zakonet e tua digjitale.",
        scoreTitle: "Pikët Tuaja të Privatësisë",
        categoriesTitle: "Kategoritë e Privatësisë",
        fillPreset: "Plotëso Shpejt",
        presetEveryday: "Përdorues i Zakonshëm",
        presetStrong: "Privatësi e Fortë",
        checkAll: "Shëno të Gjitha",
        uncheckAll: "Hiq të Gjitha",
      },
      connections: {
        stamp: "KUPTO // LIDHJET E TË DHËNAVE",
        title: "Lidhjet e Tua të të Dhënave",
        subtitle: "Inspekto header-at live HTTP të çdo faqeje publike, skriptet e palëve të treta dhe lidhjet e politikave të privatësisë.",
        addApp: "Shto Aplikacion",
        appPlaceholder: "Fut emrin e aplikacionit (p.sh. Spotify, Uber)",
        analyzeConnections: "Analizo Lidhjet",
        yourApps: "Aplikacionet e Tua të Lidhura",
        noApps: "Nuk janë shtuar aplikacione ende.",
        dataShared: "Të Dhëna të Ndara",
        revokeAccess: "Revoko Aksesin",
      },
      dataTracking: {
        stamp: "KUPTO // TË DHËNAT & GJURMIMI",
        title: "Ndërgjegjësimi mbi të Dhënat & Gjurmimin",
        subtitle: "Analizo politikat reale publike të privatësisë para se të pranosh dhe kupto si cookies, pikselat dhe ID-të të gjurmojnë.",
        policyKicker: "SHPJEGUESI I POLITIKËS SË PRIVATËSISË",
        policyTitle: "Kupto Përpara se të Pranosh",
        policySubtitle: "Merr çdo URL të politikës publike HTTPS ose ngjit tekstin aktual të politikës.",
        notLegalAdvice: "Jo Këshillë Ligjore",
        fetchUrl: "Merr URL të Politikës HTTPS Live",
        pasteText: "Ngjit Tekstin Aktual të Politikës",
        urlPlaceholder: "https://www.mozilla.org/en-US/privacy/websites/",
        textPlaceholder: "Ngjit tekstin e politikës publike të privatësisë ose njoftimit të cookie-ve këtu...",
        realUrlsLabel: "URL zyrtare reale të politikave:",
        analyzePolicy: "Shpjego Politikën",
        analyzing: "Duke analizuar politikën live...",
        trackingKicker: "MEKANIZMAT E GJURMIMIT",
        trackingTitle: "Cookies, Pikselat & Identifikuesit e Pajisjes",
        trackingSubtitle: "Kuptimi i mekanizmave të gjurmimit që përdorin faqet web.",
        essential: "Cookies Thelbësore",
        essentialDesc: "Mbajnë hyrjet, token-at e sigurisë dhe shportat funksionale. Të sigurta për t'u mbajtur aktiv.",
        analytics: "Etiketat Analitike",
        analyticsDesc: "Masin shpejtësinë e faqes dhe klikimet. Shpesh opsionale nën banderolat e pëlqimit.",
        crossSite: "Pikselat Ndër-Faqe",
        crossSiteDesc: "Skripte të vogla që lejojnë partnerët e reklamave të njohin vizitat nëpër faqe të ndryshme.",
        mobileAds: "ID-të e Reklamave Mobile",
        mobileAdsDesc: "Identifikues të rivendosshëm të pajisjes (IDFA/AAID) që mund t'i çaktivizosh në cilësimet e telefonit.",
      },
      profileCheck: {
        stamp: "KUPTO // VERIFIKIMI I PROFILIT",
        title: "Verifikimi i Realitetit të Profilit",
        subtitle: "Praktiko dallimin e shenjave të imitimit, taktikave të urgjencës dhe kërkesave për të dhëna personale në profile fiktive trajnimi.",
        startCheck: "Fillo Verifikimin e Profilit",
        checkingNow: "Duke verifikuar...",
        resultTitle: "Analiza e Profilit Tuaj",
      },
      safetyLab: {
        stamp: "MBRO // LABORATORI I SIGURISË LUMA",
        title: "Laboratori i Sigurisë LUMA",
        subtitle: "Kryej Misionin 01 në LUMA OS, përjeto Ndjekjen me 4 faza, eksploro Rastet SheSafe dhe praktiko 12 skenarë kërcënimesh.",
        missionTab: "Misioni 01: LUMA OS",
        breachTab: "Ndjekja me 4 Faza",
        casesTab: "Rastet SheSafe (1–3)",
        scenariosTab: "12 Skenarë & Mjeti i Linqeve",
        startMission: "Fillo Misionin",
        missionComplete: "Misioni i Plotë!",
        objective: "Objektivi",
        phase: "Faza",
        saferChoices: "ZGJEDHJE TË SIGURTA",
      },
      protection: {
        stamp: "MBRO // QENDRA E MBROJTJES",
        title: "Qendra Ime e Mbrojtjes",
        subtitle: "Ktheji gjetjet në hapa praktikë. Shëno hapat e kryer, shto detyra personale dhe harto kërkesat e tua zyrtare për të drejtat e të dhënave.",
        checklistTitle: "Lista e Mbrojtjes",
        checklistSubtitle: "Plotëso këto veprime për të mbrojtur veten online.",
        markDone: "Shëno si të Bërë",
        allDone: "Gjithçka e Bërë!",
        progress: "Progresi",
        category: "Kategoria",
      },
      learning: {
        stamp: "KUPTO // QENDRA E MËSIMIT",
        title: "Qendra Interaktive e Mësimit për Sigurinë Kibernetike",
        subtitle: "14 shpjegime vizuale interaktive brenda LUMA. Eksploro diagrame të animuara, krahaso skenarë realë dhe testo njohuritë e tua.",
        allModules: "Të Gjitha Modulet",
        filterBy: "Filtro sipas",
        module: "Moduli",
        startLesson: "Fillo Mësimin",
        quizTitle: "Kontrolli i Njohurive",
        question: "Pyetja",
        checkAnswer: "Kontrollo Përgjigjen",
        correct: "Saktë!",
        tryAgain: "Jo saktë — provo përsëri",
        nextModule: "Moduli Tjetër",
        prevModule: "Moduli i Mëparshëm",
        completed: "PËRFUNDUAR",
      },
      settings: {
        stamp: "KONTROLL // CILËSIMET & TË DHËNAT",
        title: "Cilësimet, Pëlqimi & Kontrolli i të Dhënave",
        subtitle: "Inspekto gjithçka që ruan LUMA, eksporto hapësirën si JSON, menaxho sinkronizimin Firebase ose fshi llogarinë.",
        audienceMode: "Modaliteti i Audiencës",
        theme: "Tema",
        language: "Gjuha",
        notifications: "Njoftimet",
        privacy: "Privatësia",
        account: "Llogaria",
        saveChanges: "Ruaj Ndryshimet",
        teen: "Adoleshent (13-17)",
        adult: "I Rritur i Ri (18-30)",
        expert: "Ekspert / Edukator",
      },
      presentation: {
        stamp: "LUMA 2.0 // PREZANTIM",
        title: "LUMA 2.0 — Pasqyra e Platformës",
        subtitle: "Inteligjencë Personale e Privatësisë Digjitale për Ballkanin Perëndimor",
        problemTitle: "Problemi",
        solutionTitle: "Zgjidhja",
        pillarsTitle: "Tre Shtyllat",
        demoTitle: "Demo Live",
        impactTitle: "Ndikimi",
      },
      onboarding: {
        stamp: "MIRË SE VINI // FILLIMI",
        title: "Mirë se vini në LUMA",
        subtitle: "Le të personalizojmë përvojën tuaj të inteligjencës së privatësisë.",
        step: "Hapi",
        next: "Hapi Tjetër",
        finish: "Fillo Eksplorimin",
        selectAudience: "Kush jeni ju?",
        teen: "Adoleshent (13-17)",
        adult: "I Rritur i Ri (18-30)",
        expert: "Ekspert / Edukator",
      },
    },
  },

  mk: {
    nav: {
      overview: "Преглед",
      footprint: "Мојот Дигитален Траг",
      exposure: "Интелигенција на Изложеност",
      connections: "Поврзувања на Податоци",
      radar: "Радар за Приватност",
      dataTracking: "Податоци и Следење",
      profileCheck: "Проверка на Профил",
      safetyLab: "Лабораторија за Безбедност",
      protection: "Центар за Заштита",
      learning: "Центар за Учење",
      settings: "Поставки",
      signIn: "Најави се",
      workspace: "Работен простор",
      dashboard: "Отвори Контролна Табла",
      guide: "LUMA Водич",
      discover: "Откриј",
      inspectSites: "Провери Сајтови",
      learn: "Учи",
      protect: "Заштити",
      platformOverview: "Преглед на Платформата",
      localGuest: "ЛОКАЛЕН ГОСТИН",
      firebaseSync: "FIREBASE СИНХРОНИЗАЦИЈА",
      signInSync: "Најава / Синхронизација",
      signOut: "Одјави се",
      account: "Сметка",
      onboarding: "Почеток",
      audience: "Публика",
      privacyIntelligence: "Интелигенција на Приватност",
      footerTagline: "Твојот дигитален живот. Твои податоци. Твоја контрола.",
      footerBadge: "ПРИВАТНОСТ ПРЕД СÈ • НУЛА ЗАЧУВАНИ ЛОЗИНКИ",
    },
    landing: {
      kicker: "ЛИЧНА ДИГИТАЛНА ИНТЕЛИГЕНЦИЈА ЗА ПРИВАТНОСТ • LUMA 2.0",
      italicTop: "Твојот дигитален живот.",
      headline: "Види што знае интернетот.",
      italicBottom: "Твои податоци. Твоја контрола.",
      subhead:
        "Проверете вистински веб-страници, разберете политики за приватност, мапирајте го вашиот дигитален траг и заштитете се со Firebase синхронизација.",
      inspectPlaceholder: "Проверете вистинска веб-страница (пр. github.com, spotify.com)",
      inspectBtn: "Провери во живо",
      goToDashboard: "Оди на Контролна Табла",
      signInCta: "Најави се / Регистрирај се",
      guidedCta: "Водена Проценка",
      liveEngine: "МОТОР ЗА ПРИВАТНОСТ ВО ЖИВО",
      origin: "ПОТЕКЛО",
      exposureWord: "ИЗЛОЖЕНОСТ",
      destination: "ЦЕЛ",
      controlWord: "КОНТРОЛА",
      engineHeadline: "Вистински алатки. Верификувани хедери. Изолирана Firebase синхронизација.",
      inspectorLabel: "ИНСПЕКТОР",
      inspectorValue: "HTTP во живо",
      safetyLabLabel: "ЛАБ ЗА БЕЗБЕДНОСТ",
      safetyLabValue: "LUMA OS + Случаи",
      accountLabel: "СМЕТКА",
      accountValue: "Firebase Auth",
      exploreMapBtn: "Истражи Мапа со 12 Јазли",
      askGuideBtn: "Прашај го LUMA Водичот",
      pillarsStamp: "Т Р И   С Т О Л Б А",
      openModule: "Отвори модул",
      pillar1Tag: "ОТКРИЈ",
      pillar1Title: "Мапирај го твојот реален дигитален траг",
      pillar1Copy:
        "Истражи интерактивна мрежа од 12 јазли низ јавни профили, кориснички имиња и дозволи на уред—без споделување лозинки.",
      pillar2Tag: "РАЗБЕРИ",
      pillar2Title: "Провери вистински сајтови и политики",
      pillar2Copy:
        "Скенирај јавна HTTPS страница за скрипти од трети страни, безбедносни хедери и колачиња—и разбери правни политики со точни цитати.",
      pillar3Tag: "ЗАШТИТИ",
      pillar3Title: "Претвори го знаењето во практична контрола",
      pillar3Copy:
        "Вежбај мисии во Лабораторијата за безбедност, генерирај GDPR/CCPA барања и следи ги чекорите за заштита на твојата Firebase сметка.",
      pillar4Tag: "МОТОР НА ДОКАЗИ",
      pillar4Title: "Искрени наоди. Нула лажни скенирања.",
      pillar4Copy:
        "Секој наод ги одделува HTTP набљудувањата во живо, вашите одговори и проверените едукативни случаи.",
      intelligenceStamp: "И Н Т Е Л И Г Е Н Ц И Ј А",
      cap1Title: "Инспектор на Приватност на Сајтови во Живо",
      cap1Desc:
        "Внеси вистинска URL адреса за да провериш HTTP безбедносни хедери, Set-Cookie знамиња, домени за следење и линкови до политики.",
      cap2Title: "Разбери Пред да Се Согласиш",
      cap2Desc:
        "Преземи HTTPS политика за приватност или залепи текст за да извлечеш какви податоци се собираат и со кого се споделуваат.",
      cap3Title: "LUMA OS Мисија и Лабораторија за Безбедност",
      cap3Desc:
        "Вежбај во симулиран оперативен систем против лажни награди и онлајн манипулации, истражи SheSafe случаи и провери сомнителни линкови.",
      cap4Title: "Центар за Заштита и Интерактивно Учење",
      cap4Desc:
        "14 оригинални интерактивни дијаграми за приватност со квизови и персонализирани планови за заштита чекор-по-чекор.",
      trust1Title: "Нула Собирање Лозинки",
      trust1Desc:
        "LUMA никогаш не бара лозинки, MFA кодови за обновување, приватни пораки или фотографии од лична карта.",
      trust2Title: "Вистински Проверки во Живо",
      trust2Desc:
        "Проверува вистински HTTP безбедносни хедери, домени на скрипти и изложеност на прелистувачот—никогаш измислени наоди.",
      trust3Title: "Firebase Облак Синхронизација",
      trust3Desc:
        "Најави се со Google или Е-пошта за приватно да ги синхронизираш проценките за приватност во изолиран Firestore простор.",
      footerDesc: "Лична Дигитална Интелигенција за Приватност",
      footerPillars: "ОТКРИЈ • РАЗБЕРИ • ЗАШТИТИ",
    },
    common: {
      languageLabel: "Јазик",
      breachChaseTitle: "Следење на Лажни Награди и Протекување Податоци",
      learningTitle: "Интерактивен Центар за Сајбер Безбедност",
      protectionTitle: "Мојот Центар за Заштита",
      analyze: "Анализирај",
      loading: "Се вчитува...",
      submit: "Испрати",
      cancel: "Откажи",
      save: "Зачувај",
      next: "Следно",
      previous: "Претходно",
      start: "Почни",
      complete: "ЗАВРШЕНО",
      score: "Поени",
      of: "од",
      correct: "Точно!",
      incorrect: "Неточно",
      continue: "Продолжи",
      tryAgain: "Обиди се Повторно",
      seeResults: "Погледни Резултати",
      close: "Затвори",
      open: "Отвори",
      enabled: "Овозможено",
      disabled: "Оневозможено",
      on: "Вкл.",
      off: "Иск.",
      high: "Висок",
      medium: "Среден",
      low: "Низок",
      critical: "Критичен",
      safe: "ПОБЕЗБЕДНИ ИЗБОРИ",
      risk: "Ризик",
      privacy: "Приватност",
      security: "Безбедност",
      data: "Податоци",
      account: "Сметка",
      signOut: "Одјави се",
      guest: "Гостин",
      synced: "Синхронизирано",
      local: "Локално",
    },
    pages: {
      overview: {
        stamp: "РАБОТЕН ПРОСТОР // ПРЕГЛЕД",
        title: "Вашата дигитална приватност, на едно место.",
        subtitle: "Секој показател подолу ги одразува вашите вистински одговори, проверки на сајтови и завршени заштити—никогаш измислени бројки.",
        gettingStarted: "ЗА ПОЧЕТОК",
        welcome: "Започнете со мапирање на вашата дигитална приватност.",
        startDesc: "Започнете со водениот водич на LUMA, направете проверка во живо во Поврзувања на Податоци или најавете се со Firebase.",
        startGuided: "Започни Водена Проценка",
        signInFirebase: "Најави се со Firebase",
        localBanner: "Работите во локален простор на прелистувачот. Најавете се со Google или Е-пошта за синхронизација со Firebase.",
        signInSyncBtn: "Најави се за Синхронизација",
        radarCompletion: "ЗАВРШЕНОСТ НА РАДАРОТ",
        readinessIndicator: "ИНДИКАТОР НА ПОДГОТВЕНОСТ",
        footprintReviewed: "ПРЕГЛЕДАН ТРАГ",
        protectionPlan: "ПЛАН ЗА ЗАШТИТА",
        yourScore: "Вашите Поени за Приватност",
        quickActions: "Брзи Акции",
        startScan: "Почни Скенирање",
        viewFootprint: "Погледни Мојот Траг",
        takeQuiz: "Земи Квиз за Приватност",
        visitLearning: "Посети Центар за Учење →",
      },
      footprint: {
        stamp: "ОТКРИЈ // МОЈОТ ДИГИТАЛЕН ТРАГ",
        title: "Вашиот Дигитален Траг",
        subtitle: "Изберете кој било јазол околу вашиот дигитален идентитет за да одговорите на прашања и да ги означите категориите како прегледани.",
        platformsTitle: "Мои Платформи и Апликации",
        platformsSubtitle: "Додајте платформи кои ги користите за да анализирате какви податоци можат да имаат за вас.",
        addPlatform: "Додај Платформа",
        platformPlaceholder: "Внесете име на платформа (пр. Instagram, TikTok)",
        analyzeBtn: "Анализирај Траг",
        yourPlatforms: "Вашите Платформи",
        noPlatforms: "Сè уште нема додадено платформи. Додајте една за да започнете.",
        dataPoints: "Точки на Податоци",
        riskLevel: "Ниво на Ризик",
        presetTitle: "Брзо Пополнување",
        presetEveryday: "Обичен Корисник",
        presetStrong: "Свесен Корисник",
        markReviewed: "Означи како Прегледано",
      },
      exposure: {
        stamp: "ОТКРИЈ // ИНТЕЛИГЕНЦИЈА НА ИЗЛОЖЕНОСТ",
        title: "LUMA Интелигенција на Изложеност",
        subtitle: "Проценка на изложеност класифицирана со докази која ги комбинира вашите проверки, HTTP инспекции и документирани референци.",
        browserTitle: "Отпечаток на Прелистувачот",
        browserSubtitle: "Сигнали во живо кои вашиот прелистувач ги испраќа до секоја веб-страница.",
        trackersTitle: "Активни Следачи",
        cookiesTitle: "Категории на Колачиња",
        fingerprintTitle: "Сигнали за Отпечаток на Уредот",
      },
      radar: {
        stamp: "ОТКРИЈ // РАДАР ЗА ПРИВАТНОСТ",
        title: "Радар за Приватност",
        subtitle: "Транспарентна самопроценка во 9 категории. Одговорете искрено за да ги видите празнините во вашите дигитални навики.",
        scoreTitle: "Вашите Поени за Приватност",
        categoriesTitle: "Категории на Приватност",
        fillPreset: "Брзо Пополни",
        presetEveryday: "Обичен Корисник",
        presetStrong: "Силна Приватност",
        checkAll: "Означи Сè",
        uncheckAll: "Отштиклирај Сè",
      },
      connections: {
        stamp: "РАЗБЕРИ // ПОВРЗУВАЊА НА ПОДАТОЦИ",
        title: "Вашите Поврзувања на Податоци",
        subtitle: "Проверете HTTP хедери во живо на секоја јавна веб-страница, скрипти од трети страни и линкови до политики за приватност.",
        addApp: "Додај Апликација",
        appPlaceholder: "Внесете име на апликација (пр. Spotify, Uber)",
        analyzeConnections: "Анализирај Поврзувања",
        yourApps: "Вашите Поврзани Апликации",
        noApps: "Сè уште нема додадено апликации.",
        dataShared: "Споделени Податоци",
        revokeAccess: "Одземи Пристап",
      },
      dataTracking: {
        stamp: "РАЗБЕРИ // ПОДАТОЦИ И СЛЕДЕЊЕ",
        title: "Свесност за Податоци и Следење",
        subtitle: "Анализирајте вистински јавни политики за приватност пред да се согласите и разберете како ве следат колачињата и пикселите.",
        policyKicker: "ОБЈАСНУВАЧ НА ПОЛИТИКА ЗА ПРИВАТНОСТ",
        policyTitle: "Разберете Пред да Се Согласите",
        policySubtitle: "Земете кој и да е URL на јавна политика HTTPS или залепете реален текст на политиката.",
        notLegalAdvice: "Не е Правен Совет",
        fetchUrl: "Земи URL на Политика HTTPS во Живо",
        pasteText: "Залепи Реален Текст на Политиката",
        urlPlaceholder: "https://www.mozilla.org/en-US/privacy/websites/",
        textPlaceholder: "Залепете текст од јавна политика за приватност или известување за колачиња овде...",
        realUrlsLabel: "Вистински официјални URL адреси:",
        analyzePolicy: "Објасни Политика",
        analyzing: "Се анализира политика во живо...",
        trackingKicker: "МЕХАНИЗМИ ЗА СЛЕДЕЊЕ",
        trackingTitle: "Колачиња, Пиксели и Идентификатори на Уредот",
        trackingSubtitle: "Разбирање на механизмите за следење кои ги користат веб-страниците.",
        essential: "Суштински Колачиња",
        essentialDesc: "Ги одржуваат најавите, безбедносните токени и кошничките функционални. Безбедни се за чување.",
        analytics: "Аналитички Ознаки",
        analyticsDesc: "Ја мерат брзината на страницата и кликовите. Често се опционални во банерите за согласност.",
        crossSite: "Меѓу-Сајт Пиксели",
        crossSiteDesc: "Мали вградени скрипти кои им овозможуваат на партнерите за реклами да ги препознаат посетите.",
        mobileAds: "Мобилни Рекламни ID-а",
        mobileAdsDesc: "Идентификатори на уредот (IDFA/AAID) кои можете да ги исклучите во поставките на телефонот.",
      },
      profileCheck: {
        stamp: "РАЗБЕРИ // ПРОВЕРКА НА ПРОФИЛ",
        title: "Проверка на Реалноста на Профилот",
        subtitle: "Вежбајте препознавање знаци на лажно претставување, тактики на итност и барања за лични податоци во фиктивни профили.",
        startCheck: "Почни Проверка на Профилот",
        checkingNow: "Се проверува...",
        resultTitle: "Анализа на Вашиот Профил",
      },
      safetyLab: {
        stamp: "ЗАШТИТИ // ЛАБОРАТОРИЈА ЗА БЕЗБЕДНОСТ LUMA",
        title: "Лабораторија за Безбедност LUMA",
        subtitle: "Извршете ја Мисијата 01 во LUMA OS, искусете ја играта со 4 фази, истражете SheSafe случаи и вежбајте 12 сценарија.",
        missionTab: "Мисија 01: LUMA OS",
        breachTab: "Следење во 4 Фази",
        casesTab: "SheSafe Случаи (1–3)",
        scenariosTab: "12 Сценарија и Алатка за Линкови",
        startMission: "Почни Мисија",
        missionComplete: "Мисијата е Завршена!",
        objective: "Цел",
        phase: "Фаза",
        saferChoices: "ПОБЕЗБЕДНИ ИЗБОРИ",
      },
      protection: {
        stamp: "ЗАШТИТИ // ЦЕНТАР ЗА ЗАШТИТА",
        title: "Мојот Центар за Заштита",
        subtitle: "Претворете ги наодите во практични чекори. Означете ги завршените чекори, додајте задачи и подгответе барања за права на податоци.",
        checklistTitle: "Листа за Проверка на Заштитата",
        checklistSubtitle: "Завршете ги овие акции за да се заштитите онлајн.",
        markDone: "Означи како Завршено",
        allDone: "Сè Завршено!",
        progress: "Напредок",
        category: "Категорија",
      },
      learning: {
        stamp: "РАЗБЕРИ // ЦЕНТАР ЗА УЧЕЊЕ",
        title: "Интерактивен Центар за Сајбер Безбедност",
        subtitle: "14 практични визуелни објаснувања директно во LUMA. Истражете анимирани дијаграми, споредете сценарија и тестирајте го знаењето.",
        allModules: "Сите Модули",
        filterBy: "Филтрирај по",
        module: "Модул",
        startLesson: "Почни Лекција",
        quizTitle: "Проверка на Знаењето",
        question: "Прашање",
        checkAnswer: "Провери Одговор",
        correct: "Точно!",
        tryAgain: "Не сосема — обиди се повторно",
        nextModule: "Следен Модул",
        prevModule: "Претходен Модул",
        completed: "ЗАВРШЕНО",
      },
      settings: {
        stamp: "КОНТРОЛА // ПОСТАВКИ И ПОДАТОЦИ",
        title: "Поставки, Согласност и Контрола на Податоци",
        subtitle: "Проверете сè што зачувува LUMA, извезете го работниот простор како JSON, управувајте со Firebase или избришете ја сметката.",
        audienceMode: "Режим на Публика",
        theme: "Тема",
        language: "Јазик",
        notifications: "Известувања",
        privacy: "Приватност",
        account: "Сметка",
        saveChanges: "Зачувај Промени",
        teen: "Тинејџер (13-17)",
        adult: "Млад Возрасен (18-30)",
        expert: "Експерт / Едукатор",
      },
      presentation: {
        stamp: "LUMA 2.0 // ПРЕЗЕНТАЦИЈА",
        title: "LUMA 2.0 — Преглед на Платформата",
        subtitle: "Лична Дигитална Интелигенција за Приватност за Западниот Балкан",
        problemTitle: "Проблемот",
        solutionTitle: "Решението",
        pillarsTitle: "Три Столба",
        demoTitle: "Демо во Живо",
        impactTitle: "Влијание",
      },
      onboarding: {
        stamp: "ДОБРЕДОЈДОВТЕ // ПОЧЕТОК",
        title: "Добредојдовте во LUMA",
        subtitle: "Ајде да го персонализираме вашето искуство со интелигенција за приватност.",
        step: "Чекор",
        next: "Следен Чекор",
        finish: "Почни со Истражување",
        selectAudience: "Кој сте вие?",
        teen: "Тинејџер (13-17)",
        adult: "Млад Возрасен (18-30)",
        expert: "Експерт / Едукатор",
      },
    },
  },

  sr: {
    nav: {
      overview: "Преглед",
      footprint: "Мој Дигитални Траг",
      exposure: "Интелигенција Изложености",
      connections: "Везе Података",
      radar: "Радар Приватности",
      dataTracking: "Подаци и Праћење",
      profileCheck: "Провера Профила",
      safetyLab: "Безбедносна Лабораторија",
      protection: "Центар Заштите",
      learning: "Центар за Учење",
      settings: "Подешавања",
      signIn: "Пријава",
      workspace: "Радни простор",
      dashboard: "Отвори Таблу",
      guide: "LUMA Водич",
      discover: "Откриј",
      inspectSites: "Провери Сајтове",
      learn: "Учи",
      protect: "Заштити",
      platformOverview: "Преглед Платформе",
      localGuest: "ЛОКАЛНИ ГОСТ",
      firebaseSync: "FIREBASE СИНХРОНИЗАЦИЈА",
      signInSync: "Пријава / Синхронизација",
      signOut: "Одјава",
      account: "Налог",
      onboarding: "Почетак",
      audience: "Публика",
      privacyIntelligence: "Интелигенција Приватности",
      footerTagline: "Твој дигитални живот. Твоји подаци. Твоја контрола.",
      footerBadge: "ПРИВАТНОСТ НА ПРВОМ МЕСТУ • НУЛА САЧУВАНИХ ЛОЗИНКИ",
    },
    landing: {
      kicker: "ЛИЧНА ДИГИТАЛНА ИНТЕЛИГЕНЦИЈА ПРИВАТНОСТИ • LUMA 2.0",
      italicTop: "Твој дигитални живот.",
      headline: "Види шта интернет зна.",
      italicBottom: "Твоји подаци. Твоја контрола.",
      subhead:
        "Проверите стварне веб-сајтове, разумите политике приватности, мапирајте свој дигитални траг и изградите практичне навике уз Firebase синхронизацију.",
      inspectPlaceholder: "Проверите било који сајт (нпр. github.com, spotify.com)",
      inspectBtn: "Провери Уживо",
      goToDashboard: "Иди на Моју Таблу",
      signInCta: "Пријава / Направи Налог",
      guidedCta: "Вођена Процена",
      liveEngine: "МОТОР ПРИВАТНОСТИ УЖИВО",
      origin: "ПОРЕКЛО",
      exposureWord: "ИЗЛОЖЕНОСТ",
      destination: "ОДРЕДИШТЕ",
      controlWord: "КОНТРОЛА",
      engineHeadline: "Стварни алати. Проверена заглавља. Изолована Firebase синхронизација.",
      inspectorLabel: "ИНСПЕКТОР",
      inspectorValue: "HTTP Уживо",
      safetyLabLabel: "БЕЗБЕДНОСНИ ЛАБ",
      safetyLabValue: "LUMA OS + Случајеви",
      accountLabel: "НАЛОГ",
      accountValue: "Firebase Auth",
      exploreMapBtn: "Истражи Мапу од 12 Чворова",
      askGuideBtn: "Питај LUMA Водича Било Шта",
      pillarsStamp: "Т Р И   С Т У Б А",
      openModule: "Отвори модул",
      pillar1Tag: "ОТКРИЈ",
      pillar1Title: "Мапирај свој стварни дигитални траг",
      pillar1Copy:
        "Истражи интерактивну мрежу од 12 чворова кроз јавне профиле, корисничка имена и дозволе уређаја—без дељења лозинки.",
      pillar2Tag: "РАЗУМИ",
      pillar2Title: "Провери стварне сајтове и политике",
      pillar2Copy:
        "Скенирај јавни HTTPS сајт за скрипте трећих страна, безбедносна заглавља и колачиће—и разуми правне политике уз тачне цитате.",
      pillar3Tag: "ЗАШТИТИ",
      pillar3Title: "Претвори увид у практичну контролу",
      pillar3Copy:
        "Вежбај мисије у Безбедносној лабораторији, генериши GDPR/CCPA захтеве и прати заштиту корак по корак на свом Firebase налогу.",
      pillar4Tag: "МОТОР ДОКАЗА",
      pillar4Title: "Искрени налази. Нула лажних скенирања.",
      pillar4Copy:
        "Свака тврдња одваја HTTP запажања уживо, твоје одговоре и проверене образовне случајеве од непознатих празнина.",
      intelligenceStamp: "И Н Т Е Л И Г Е Н Ц И Ј А",
      cap1Title: "Инспектор Приватности Сајтова Уживо",
      cap1Desc:
        "Унеси било који URL да провериш стварна HTTP безбедносна заглавља, Set-Cookie ознаке, домене за праћење и политике приватности.",
      cap2Title: "Разуми Пре Него Пристанеш",
      cap2Desc:
        "Преузми HTTPS политику приватности или налепи текст да издвојиш податке који се прикупљају, партнере и контроле корисника.",
      cap3Title: "LUMA OS Мисија и Безбедносна Лабораторија",
      cap3Desc:
        "Вежбај у симулираном оперативном систему против лажних награда и онлајн манипулације, истражи SheSafe случајеве и провери сумњиве линкове.",
      cap4Title: "Центар Заштите и Интерактивно Учење",
      cap4Desc:
        "14 оригиналних интерактивних дијаграма приватности са проверама знања и персонализованим плановима заштите.",
      trust1Title: "Нула Прикупљања Лозинки",
      trust1Desc:
        "LUMA никада не тражи лозинке, MFA кодове за опоравак, приватне поруке или фотографије докумената.",
      trust2Title: "Стварне Провере Уживо",
      trust2Desc:
        "Проверава стварна HTTP безбедносна заглавља, домене скрипти и изложеност прегледача—никада измишљене налазе.",
      trust3Title: "Firebase Облак Синхронизација",
      trust3Desc:
        "Пријави се преко Google-а или Е-поште да приватно синхронизујеш процене приватности у изолованој Firestore бази.",
      footerDesc: "Лична Дигитална Интелигенција Приватности",
      footerPillars: "ОТКРИЈ • РАЗУМИ • ЗАШТИТИ",
    },
    common: {
      languageLabel: "Језик",
      breachChaseTitle: "Праћење Лажних Награда и Цурења Података",
      learningTitle: "Интерактивни Центар за Сајбер Безбедност",
      protectionTitle: "Мој Центар Заштите",
      analyze: "Анализирај",
      loading: "Учитавање...",
      submit: "Пошаљи",
      cancel: "Откажи",
      save: "Сачувај",
      next: "Следеће",
      previous: "Претходно",
      start: "Покрени",
      complete: "ЗАВРШЕНО",
      score: "Бодови",
      of: "од",
      correct: "Тачно!",
      incorrect: "Нетачно",
      continue: "Настави",
      tryAgain: "Покушај Поново",
      seeResults: "Погледај Резултате",
      close: "Затвори",
      open: "Отвори",
      enabled: "Омогућено",
      disabled: "Онемогућено",
      on: "Укљ.",
      off: "Искљ.",
      high: "Висок",
      medium: "Средњи",
      low: "Низак",
      critical: "Критичан",
      safe: "БЕЗБЕДНИЈИ ИЗБОРИ",
      risk: "Ризик",
      privacy: "Приватност",
      security: "Безбедност",
      data: "Подаци",
      account: "Налог",
      signOut: "Одјава",
      guest: "Гост",
      synced: "Синхронизовано",
      local: "Локално",
    },
    pages: {
      overview: {
        stamp: "РАДНИ ПРОСТОР // ПРЕГЛЕД",
        title: "Твоја дигитална приватност, на једном месту.",
        subtitle: "Сваки показатељ испод одражава твоје стварне одговоре, провере сајтова уживо и завршене заштите—никада измишљене бројеве.",
        gettingStarted: "ЗА ПОЧЕТАК",
        welcome: "Почни са мапирањем своје дигиталне приватности.",
        startDesc: "Крени са вођеним уводом у LUMA, покрени проверу сајта уживо у Везама Података или се пријави преко Firebase-а.",
        startGuided: "Покрени Вођену Процену",
        signInFirebase: "Пријава преко Firebase-а",
        localBanner: "Радиш у локалном радном простору прегледача. Пријави се преко Google-а или Е-поште за синхронизацију на Firebase.",
        signInSyncBtn: "Пријави се за Синхронизацију",
        radarCompletion: "ЗАВРШЕНОСТ РАДАРА",
        readinessIndicator: "ПОКАЗАТЕЉ СПРЕМНОСТИ",
        footprintReviewed: "ПРЕГЛЕДАН ТРАГ",
        protectionPlan: "ПЛАН ЗАШТИТЕ",
        yourScore: "Твоји Бодови Приватности",
        quickActions: "Брзе Акције",
        startScan: "Покрени Скенирање",
        viewFootprint: "Погледај Мој Траг",
        takeQuiz: "Уради Квиз Приватности",
        visitLearning: "Посети Центар за Учење →",
      },
      footprint: {
        stamp: "ОТКРИЈ // МОЈ ДИГИТАЛНИ ТРАГ",
        title: "Твој Дигитални Траг",
        subtitle: "Изабери било који чвор око свог дигиталног идентитета да одговориш на питања и означиш категорије као прегледане.",
        platformsTitle: "Моје Платформе и Апликације",
        platformsSubtitle: "Додај платформе које користиш да анализираш које податке могу имати о теби.",
        addPlatform: "Додај Платформу",
        platformPlaceholder: "Унеси име платформе (нпр. Instagram, TikTok)",
        analyzeBtn: "Анализирај Траг",
        yourPlatforms: "Твоје Платформе",
        noPlatforms: "Још нема додатих платформи. Додај једну за почетак.",
        dataPoints: "Тачке Података",
        riskLevel: "Ниво Ризика",
        presetTitle: "Брзо Попуњавање",
        presetEveryday: "Обичан Корисник",
        presetStrong: "Свестан Корисник",
        markReviewed: "Означи као Прегледано",
      },
      exposure: {
        stamp: "ОТКРИЈ // ИНТЕЛИГЕНЦИЈА ИЗЛОЖЕНОСТИ",
        title: "LUMA Интелигенција Изложености",
        subtitle: "Процена изложености класификована доказима која комбинује твоје провере, HTTP инспекције и документоване референце.",
        browserTitle: "Отисак Прегледача",
        browserSubtitle: "Сигнали уживо које твој прегледач шаље сваком веб-сајту.",
        trackersTitle: "Активни Пратиоци",
        cookiesTitle: "Категорије Колачића",
        fingerprintTitle: "Сигнали Отиска Уређаја",
      },
      radar: {
        stamp: "ОТКРИЈ // РАДАР ПРИВАТНОСТИ",
        title: "Радар Приватности",
        subtitle: "Транспарентна самопроцена у 9 категорија. Одговори искрено да видиш празнине у својим дигиталним навикама.",
        scoreTitle: "Твоји Бодови Приватности",
        categoriesTitle: "Категорије Приватности",
        fillPreset: "Брзо Попуни",
        presetEveryday: "Обичан Корисник",
        presetStrong: "Јака Приватност",
        checkAll: "Означи Све",
        uncheckAll: "Одузми Све",
      },
      connections: {
        stamp: "РАЗУМИ // ВЕЗЕ ПОДАТАКА",
        title: "Твоје Везе Података",
        subtitle: "Провери HTTP заглавља уживо било ког јавног сајта, скрипте трећих страна и линкове ка политикама приватности.",
        addApp: "Додај Апликацију",
        appPlaceholder: "Унеси име апликације (нпр. Spotify, Uber)",
        analyzeConnections: "Анализирај Везе",
        yourApps: "Твоје Повезане Апликације",
        noApps: "Још нема додатих апликација.",
        dataShared: "Подељени Подаци",
        revokeAccess: "Опозови Приступ",
      },
      dataTracking: {
        stamp: "РАЗУМИ // ПОДАЦИ И ПРАЋЕЊЕ",
        title: "Свест о Подацима и Праћењу",
        subtitle: "Анализирај стварне јавне политике приватности пре пристанка и разуми како те колачићи и пиксели прате.",
        policyKicker: "ОБЈАШЊЕЊЕ ПОЛИТИКЕ ПРИВАТНОСТИ",
        policyTitle: "Разуми Пре Него Пристанеш",
        policySubtitle: "Преузми било који URL јавне HTTPS политике или налепи стварни текст политике.",
        notLegalAdvice: "Није Правни Савет",
        fetchUrl: "Преузми URL Политике HTTPS Уживо",
        pasteText: "Налепи Стварни Текст Политике",
        urlPlaceholder: "https://www.mozilla.org/en-US/privacy/websites/",
        textPlaceholder: "Налепи текст јавне политике приватности или обавештења о колачићима овде...",
        realUrlsLabel: "Стварни званични URL-ови политика:",
        analyzePolicy: "Објасни Политику",
        analyzing: "Анализирање политике уживо...",
        trackingKicker: "МЕХАНИЗМИ ПРАЋЕЊА",
        trackingTitle: "Колачићи, Пиксели и Идентификатори Уређаја",
        trackingSubtitle: "Разумевање механизама праћења које веб-сајтови користе.",
        essential: "Неопходни Колачићи",
        essentialDesc: "Одржавају пријаве, безбедносне токене и корпе функционалним. Безбедно их је задржати.",
        analytics: "Аналитичке Ознаке",
        analyticsDesc: "Мере брзину странице и кликове. Често су опционе у банерима за сагласност.",
        crossSite: "Међусајтовски Пиксели",
        crossSiteDesc: "Мале уграђене скрипте које омогућавају рекламним партнерима да препознају посете.",
        mobileAds: "Мобилни Огласни ID-ови",
        mobileAdsDesc: "Идентификатори уређаја (IDFA/AAID) које можеш искључити у подешавањима телефона.",
      },
      profileCheck: {
        stamp: "РАЗУМИ // ПРОВЕРА ПРОФИЛА",
        title: "Провера Реалности Профила",
        subtitle: "Вежбај препознавање знакова лажног представљања, тактика хитности и захтева за личним подацима у фиктивним профилима.",
        startCheck: "Покрени Проверу Профила",
        checkingNow: "Провера у току...",
        resultTitle: "Анализа Твог Профила",
      },
      safetyLab: {
        stamp: "ЗАШТИТИ // LUMA БЕЗБЕДНОСНА ЛАБОРАТОРИЈА",
        title: "LUMA Безбедносна Лабораторија",
        subtitle: "Заврши Мисију 01 у LUMA OS-у, испробај игру у 4 фазе, истражи SheSafe случајеве и вежбај 12 сценарија.",
        missionTab: "Мисија 01: LUMA OS",
        breachTab: "Праћење у 4 Фазе",
        casesTab: "SheSafe Случајеви (1–3)",
        scenariosTab: "12 Сценарија и Алат за Линкове",
        startMission: "Покрени Мисију",
        missionComplete: "Мисија Завршена!",
        objective: "Циљ",
        phase: "Фаза",
        saferChoices: "БЕЗБЕДНИЈИ ИЗБОРИ",
      },
      protection: {
        stamp: "ЗАШТИТИ // МОЈ ЦЕНТАР ЗАШТИТЕ",
        title: "Мој Центар Заштите",
        subtitle: "Претвори налазе у практичне кораке. Означи завршене кораке, додај задатке и састави званичне захтеве за податке.",
        checklistTitle: "Листа Заштите",
        checklistSubtitle: "Заврши ове акције да се заштитиш на мрежи.",
        markDone: "Означи као Завршено",
        allDone: "Све Завршено!",
        progress: "Напредак",
        category: "Категорија",
      },
      learning: {
        stamp: "РАЗУМИ // ЦЕНТАР ЗА УЧЕЊЕ",
        title: "Интерактивни Центар за Сајбер Безбедност",
        subtitle: "14 практичних визуелних објашњења унутар LUMA-е. Истражи анимиране дијаграме, упореди сценарије и тестирај знање.",
        allModules: "Сви Модули",
        filterBy: "Филтрирај по",
        module: "Модул",
        startLesson: "Покрени Лекцију",
        quizTitle: "Провера Знања",
        question: "Питање",
        checkAnswer: "Провери Одговор",
        correct: "Тачно!",
        tryAgain: "Није сасвим — покушај поново",
        nextModule: "Следећи Модул",
        prevModule: "Претходни Модул",
        completed: "ЗАВРШЕНО",
      },
      settings: {
        stamp: "КОНТРОЛА // ПОДЕШАВАЊА И ПОДАЦИ",
        title: "Подешавања, Сагласност и Контрола Података",
        subtitle: "Прегледај све што LUMA чува, извези радни простор као JSON, управљај Firebase синхронизацијом или обриши налог.",
        audienceMode: "Режим Публике",
        theme: "Тема",
        language: "Језик",
        notifications: "Обавештења",
        privacy: "Приватност",
        account: "Налог",
        saveChanges: "Сачувај Измене",
        teen: "Тинејџер (13-17)",
        adult: "Млади Одрасли (18-30)",
        expert: "Експерт / Едукатор",
      },
      presentation: {
        stamp: "LUMA 2.0 // ПРЕЗЕНТАЦИЈА",
        title: "LUMA 2.0 — Преглед Платформе",
        subtitle: "Лична Дигитална Интелигенција Приватности за Западни Балкан",
        problemTitle: "Проблем",
        solutionTitle: "Решење",
        pillarsTitle: "Три Стуба",
        demoTitle: "Демо Уживо",
        impactTitle: "Утицај",
      },
      onboarding: {
        stamp: "ДОБРОДОШЛИ // ПОЧЕТАК",
        title: "Добродошли у LUMA",
        subtitle: "Хајде да персонализујемо твоје искуство интелигенције приватности.",
        step: "Корак",
        next: "Следећи Корак",
        finish: "Почни Истраживање",
        selectAudience: "Ко сте ви?",
        teen: "Тинејџер (13-17)",
        adult: "Млади Одрасли (18-30)",
        expert: "Експерт / Едукатор",
      },
    },
  },

  bs: {
    nav: {
      overview: "Pregled",
      footprint: "Moj Digitalni Trag",
      exposure: "Inteligencija Izloženosti",
      connections: "Veze Podataka",
      radar: "Radar Privatnosti",
      dataTracking: "Podaci i Praćenje",
      profileCheck: "Provjera Profila",
      safetyLab: "Sigurnosni Lab",
      protection: "Centar Zaštite",
      learning: "Centar za Učenje",
      settings: "Postavke",
      signIn: "Prijava",
      workspace: "Radni prostor",
      dashboard: "Otvori Kontrolnu Tablu",
      guide: "LUMA Vodič",
      discover: "Otkrij",
      inspectSites: "Provjeri Stranice",
      learn: "Uči",
      protect: "Zaštiti",
      platformOverview: "Pregled Platforme",
      localGuest: "LOKALNI GOST",
      firebaseSync: "FIREBASE SINHRONIZACIJA",
      signInSync: "Prijava / Sinhronizacija",
      signOut: "Odjava",
      account: "Nalog",
      onboarding: "Početak",
      audience: "Publika",
      privacyIntelligence: "Inteligencija Privatnosti",
      footerTagline: "Tvoj digitalni život. Tvoji podaci. Tvoja kontrola.",
      footerBadge: "PRIVATNOST NA PRVOM MJESTU • NULA SAČUVANIH LOZINKI",
    },
    landing: {
      kicker: "LIČNA DIGITALNA INTELIGENCIJA PRIVATNOSTI • LUMA 2.0",
      italicTop: "Tvoj digitalni život.",
      headline: "Vidi šta internet zna.",
      italicBottom: "Tvoji podaci. Tvoja kontrola.",
      subhead:
        "Provjerite stvarne web stranice, razumijte politike privatnosti, mapirajte svoj digitalni trag i izgradite praktične navike zaštite uz Firebase sinhronizaciju.",
      inspectPlaceholder: "Provjerite bilo koju web stranicu (npr. github.com, spotify.com)",
      inspectBtn: "Provjeri Uživo",
      goToDashboard: "Idi na Moju Tablu",
      signInCta: "Prijava / Registracija",
      guidedCta: "Vođena Procjena",
      liveEngine: "MOTOR PRIVATNOSTI UŽIVO",
      origin: "PORIJEKLO",
      exposureWord: "IZLOŽENOST",
      destination: "ODREDIŠTE",
      controlWord: "KONTROLA",
      engineHeadline: "Stvarni alati. Provjerena zaglavlja. Izolovana Firebase sinhronizacija.",
      inspectorLabel: "INSPEKTOR",
      inspectorValue: "HTTP Uživo",
      safetyLabLabel: "SIGURNOSNI LAB",
      safetyLabValue: "LUMA OS + Slučajevi",
      accountLabel: "NALOG",
      accountValue: "Firebase Auth",
      exploreMapBtn: "Istraži Mapu od 12 Čvorova",
      askGuideBtn: "Pitaj LUMA Vodiča Bilo Šta",
      pillarsStamp: "T R I   S T U B A",
      openModule: "Otvori modul",
      pillar1Tag: "OTKRIJ",
      pillar1Title: "Mapiraj svoj stvarni digitalni trag",
      pillar1Copy:
        "Istraži interaktivnu mrežu od 12 čvorova kroz javne profile, korisnička imena i dozvole uređaja—bez dijeljenja lozinki.",
      pillar2Tag: "RAZUMIJ",
      pillar2Title: "Provjeri stvarne stranice i politike",
      pillar2Copy:
        "Skeniraj javnu HTTPS stranicu za skripte trećih strana, sigurnosna zaglavlja i kolačiće—i razumij pravne politike uz tačne citate.",
      pillar3Tag: "ZAŠTITI",
      pillar3Title: "Pretvori uvid u praktičnu kontrolu",
      pillar3Copy:
        "Vježbaj misije u Sigurnosnom labu, generiši GDPR/CCPA zahtjeve i prati zaštitu korak po korak na svom Firebase nalogu.",
      pillar4Tag: "MOTOR DOKAZA",
      pillar4Title: "Iskreni nalazi. Nula lažnih skeniranja.",
      pillar4Copy:
        "Svaka tvrdnja odvaja HTTP zapažanja uživo, tvoje odgovore i provjerene obrazovne slučajeve od nepoznatih praznina.",
      intelligenceStamp: "I N T E L I G E N C I J A",
      cap1Title: "Inspektor Privatnosti Stranica Uživo",
      cap1Desc:
        "Unesi bilo koji URL da provjeriš stvarna HTTP sigurnosna zaglavlja, Set-Cookie oznake, domene za praćenje i politike privatnosti.",
      cap2Title: "Razumij Prije Nego Pristaneš",
      cap2Desc:
        "Preuzmi HTTPS politiku privatnosti ili zalijepi tekst da izdvojiš podatke koji se prikupljaju, partnere i kontrole korisnika.",
      cap3Title: "LUMA OS Misija i Sigurnosni Lab",
      cap3Desc:
        "Vježbaj u simuliranom operativnom sistemu protiv lažnih nagrada i online manipulacije, istraži SheSafe slučajeve i provjeri sumnjive linkove.",
      cap4Title: "Centar Zaštite i Interaktivno Učenje",
      cap4Desc:
        "14 originalnih interaktivnih dijagrama privatnosti sa provjerama znanja i personalizovanim planovima zaštite.",
      trust1Title: "Nula Prikupljanja Lozinki",
      trust1Desc:
        "LUMA nikada ne traži lozinke, MFA kodove za oporavak, privatne poruke ili fotografije dokumenata.",
      trust2Title: "Stvarne Provjere Uživo",
      trust2Desc:
        "Provjerava stvarna HTTP sigurnosna zaglavlja, domene skripti i izloženost preglednika—nikada izmišljene nalaze.",
      trust3Title: "Firebase Oblak Sinhronizacija",
      trust3Desc:
        "Prijavi se putem Google-a ili E-pošte da privatno sinhronizuješ procjene privatnosti u izolovanoj Firestore bazi.",
      footerDesc: "Lična Digitalna Inteligencija Privatnosti",
      footerPillars: "OTKRIJ • RAZUMIJ • ZAŠTITI",
    },
    common: {
      languageLabel: "Jezik",
      breachChaseTitle: "Praćenje Lažnih Nagrada i Curenja Podataka",
      learningTitle: "Interaktivni Centar za Sajber Sigurnost",
      protectionTitle: "Moj Centar Zaštite",
      analyze: "Analiziraj",
      loading: "Učitavanje...",
      submit: "Pošalji",
      cancel: "Otkaži",
      save: "Sačuvaj",
      next: "Sljedeće",
      previous: "Prethodno",
      start: "Pokreni",
      complete: "ZAVRŠENO",
      score: "Bodovi",
      of: "od",
      correct: "Tačno!",
      incorrect: "Netačno",
      continue: "Nastavi",
      tryAgain: "Pokušaj Ponovo",
      seeResults: "Pogledaj Rezultate",
      close: "Zatvori",
      open: "Otvori",
      enabled: "Omogućeno",
      disabled: "Onemogućeno",
      on: "Uklj.",
      off: "Isklj.",
      high: "Visok",
      medium: "Srednji",
      low: "Nizak",
      critical: "Kritičan",
      safe: "SIGURNIJI IZBORI",
      risk: "Rizik",
      privacy: "Privatnost",
      security: "Sigurnost",
      data: "Podaci",
      account: "Nalog",
      signOut: "Odjava",
      guest: "Gost",
      synced: "Sinhronizovano",
      local: "Lokalno",
    },
    pages: {
      overview: {
        stamp: "RADNI PROSTOR // PREGLED",
        title: "Tvoja digitalna privatnost, na jednom mjestu.",
        subtitle: "Svaki pokazatelj ispod odražava tvoje stvarne odgovore, provjere stranica uživo i završene zaštite—nikada izmišljene brojeve.",
        gettingStarted: "ZA POČETAK",
        welcome: "Počni sa mapiranjem svoje digitalne privatnosti.",
        startDesc: "Kreni sa vođenim uvodom u LUMA, pokreni provjeru stranice uživo u Vezama Podataka ili se prijavi putem Firebase-a.",
        startGuided: "Pokreni Vođenu Procjenu",
        signInFirebase: "Prijava putem Firebase-a",
        localBanner: "Radiš u lokalnom radnom prostoru preglednika. Prijavi se putem Google-a ili E-pošte za sinhronizaciju na Firebase.",
        signInSyncBtn: "Prijavi se za Sinhronizaciju",
        radarCompletion: "ZAVRŠENOST RADARA",
        readinessIndicator: "POKAZATELJ SPREMNOSTI",
        footprintReviewed: "PREGLEDAN TRAG",
        protectionPlan: "PLAN ZAŠTITE",
        yourScore: "Vaši Bodovi Privatnosti",
        quickActions: "Brze Akcije",
        startScan: "Pokreni Skeniranje",
        viewFootprint: "Pogledaj Moj Trag",
        takeQuiz: "Uradi Kviz o Privatnosti",
        visitLearning: "Posjeti Centar za Učenje →",
      },
      footprint: {
        stamp: "OTKRIJ // MOJ DIGITALNI TRAG",
        title: "Tvoj Digitalni Trag",
        subtitle: "Izaberi bilo koji čvor oko svog digitalnog identiteta da odgovoriš na pitanja i označiš kategorije kao pregledane.",
        platformsTitle: "Moje Platforme i Aplikacije",
        platformsSubtitle: "Dodajte platforme koje koristite da analizirate koje podatke mogu imati o vama.",
        addPlatform: "Dodaj Platformu",
        platformPlaceholder: "Unesite ime platforme (npr. Instagram, TikTok)",
        analyzeBtn: "Analiziraj Trag",
        yourPlatforms: "Vaše Platforme",
        noPlatforms: "Nema dodanih platformi. Dodajte jednu za početak.",
        dataPoints: "Tačke Podataka",
        riskLevel: "Nivo Rizika",
        presetTitle: "Brzo Popuni",
        presetEveryday: "Običan Korisnik",
        presetStrong: "Svjesni Korisnik",
        markReviewed: "Označi kao Pregledano",
      },
      exposure: {
        stamp: "OTKRIJ // INTELIGENCIJA IZLOŽENOSTI",
        title: "LUMA Inteligencija Izloženosti",
        subtitle: "Procjena izloženosti klasifikovana dokazima koja kombinuje tvoje provjere, HTTP inspekcije i dokumentovane reference.",
        browserTitle: "Otisak Preglednika",
        browserSubtitle: "Signali uživo koje vaš preglednik šalje svakoj web stranici.",
        trackersTitle: "Aktivni Tragači",
        cookiesTitle: "Kategorije Kolačića",
        fingerprintTitle: "Signali Otiska Uređaja",
      },
      radar: {
        stamp: "OTKRIJ // RADAR PRIVATNOSTI",
        title: "Radar Privatnosti",
        subtitle: "Transparentna samoprocjena u 9 kategorija. Odgovori iskreno da vidiš praznine u svojim digitalnim navikama.",
        scoreTitle: "Vaši Bodovi Privatnosti",
        categoriesTitle: "Kategorije Privatnosti",
        fillPreset: "Brzo Popuni",
        presetEveryday: "Običan Korisnik",
        presetStrong: "Jaka Privatnost",
        checkAll: "Označi Sve",
        uncheckAll: "Odznači Sve",
      },
      connections: {
        stamp: "RAZUMIJ // VEZE PODATAKA",
        title: "Tvoje Veze Podataka",
        subtitle: "Provjeri HTTP zaglavlja uživo bilo koje javne stranice, skripte trećih strana i linkove ka politikama privatnosti.",
        addApp: "Dodaj Aplikaciju",
        appPlaceholder: "Unesite ime aplikacije (npr. Spotify, Uber)",
        analyzeConnections: "Analiziraj Veze",
        yourApps: "Vaše Povezane Aplikacije",
        noApps: "Nema dodanih aplikacija.",
        dataShared: "Podijeljeni Podaci",
        revokeAccess: "Opozovi Pristup",
      },
      dataTracking: {
        stamp: "RAZUMIJ // PODACI I PRAĆENJE",
        title: "Svjesnost o Podacima i Praćenju",
        subtitle: "Analiziraj stvarne javne politike privatnosti prije pristanka i razumij kako te kolačići i pikseli prate.",
        policyKicker: "OBJAŠNJENJE POLITIKE PRIVATNOSTI",
        policyTitle: "Razumij Prije Nego Pristaneš",
        policySubtitle: "Dohvatite bilo koji URL javne politike HTTPS ili zalijepite stvarni tekst politike.",
        notLegalAdvice: "Nije Pravni Savjet",
        fetchUrl: "Dohvati URL Politike HTTPS Uživo",
        pasteText: "Zalijepi Stvarni Tekst Politike",
        urlPlaceholder: "https://www.mozilla.org/en-US/privacy/websites/",
        textPlaceholder: "Zalijepite tekst javne politike privatnosti ili obavijesti o kolačićima ovdje...",
        realUrlsLabel: "Stvarni zvanični URL-ovi politika:",
        analyzePolicy: "Objasni Politiku",
        analyzing: "Analiziranje politike uživo...",
        trackingKicker: "MEHANIZMI PRAĆENJA",
        trackingTitle: "Kolačići, Pikseli i Identifikatori Uređaja",
        trackingSubtitle: "Razumijevanje mehanizama praćenja koje web stranice koriste.",
        essential: "Esencijalni Kolačići",
        essentialDesc: "Održavaju prijave, sigurnosne tokene i korpe funkcionalnim. Sigurno ih je zadržati.",
        analytics: "Analitičke Oznake",
        analyticsDesc: "Mjere brzinu stranice i klikove. Često su opcione u banerima za saglasnost.",
        crossSite: "Međustraničarski Pikseli",
        crossSiteDesc: "Male ugrađene skripte koje omogućavaju reklamnim partnerima da prepoznaju posjete.",
        mobileAds: "Mobilni Reklamni ID-ovi",
        mobileAdsDesc: "Identifikatori uređaja (IDFA/AAID) koje možeš isključiti u postavkama telefona.",
      },
      profileCheck: {
        stamp: "RAZUMIJ // PROVJERA PROFILA",
        title: "Provjera Realnosti Profila",
        subtitle: "Vježbaj prepoznavanje znakova lažnog predstavljanja, taktika hitnosti i zahtjeva za ličnim podacima u fiktivnim profilima.",
        startCheck: "Pokreni Provjeru Profila",
        checkingNow: "Provjera u toku...",
        resultTitle: "Analiza Vašeg Profila",
      },
      safetyLab: {
        stamp: "ZAŠTITI // LUMA SIGURNOSNI LAB",
        title: "LUMA Sigurnosni Lab",
        subtitle: "Završi Misiju 01 u LUMA OS-u, isprobaj igru u 4 faze, istraži SheSafe slučajeve i vježbaj 12 scenarija.",
        missionTab: "Misija 01: LUMA OS",
        breachTab: "Praćenje u 4 Faze",
        casesTab: "SheSafe Slučajevi (1–3)",
        scenariosTab: "12 Scenarija i Alat za Linkove",
        startMission: "Pokreni Misiju",
        missionComplete: "Misija Završena!",
        objective: "Cilj",
        phase: "Faza",
        saferChoices: "SIGURNIJI IZBORI",
      },
      protection: {
        stamp: "ZAŠTITI // MOJ CENTAR ZAŠTITE",
        title: "Moj Centar Zaštite",
        subtitle: "Pretvori nalaze u praktične korake. Označi završene korake, dodaj zadatke i sastavi zvanične zahtjeve za podatke.",
        checklistTitle: "Lista Provjere Zaštite",
        checklistSubtitle: "Završite ove akcije da se zaštitite online.",
        markDone: "Označi kao Završeno",
        allDone: "Sve Završeno!",
        progress: "Napredak",
        category: "Kategorija",
      },
      learning: {
        stamp: "RAZUMIJ // CENTAR ZA UČENJE",
        title: "Interaktivni Centar za Sajber Sigurnost",
        subtitle: "14 praktičnih vizualnih objašnjenja unutar LUMA-e. Istraži animirane dijagrame, uporedi scenarije i testiraj znanje.",
        allModules: "Svi Moduli",
        filterBy: "Filtriraj po",
        module: "Modul",
        startLesson: "Pokreni Lekciju",
        quizTitle: "Provjera Znanja",
        question: "Pitanje",
        checkAnswer: "Provjeri Odgovor",
        correct: "Tačno!",
        tryAgain: "Nije sasvim — pokušaj ponovo",
        nextModule: "Sljedeći Modul",
        prevModule: "Prethodni Modul",
        completed: "ZAVRŠENO",
      },
      settings: {
        stamp: "KONTROLA // POSTAVKE I PODACI",
        title: "Postavke, Saglasnost i Kontrola Podataka",
        subtitle: "Pregledaj sve što LUMA čuva, izvezi radni prostor kao JSON, upravljaj Firebase sinhronizacijom ili obriši nalog.",
        audienceMode: "Način Publike",
        theme: "Tema",
        language: "Jezik",
        notifications: "Obavještenja",
        privacy: "Privatnost",
        account: "Nalog",
        saveChanges: "Sačuvaj Izmjene",
        teen: "Tinejdžer (13-17)",
        adult: "Mladi Odrasli (18-30)",
        expert: "Ekspert / Edukator",
      },
      presentation: {
        stamp: "LUMA 2.0 // PREZENTACIJA",
        title: "LUMA 2.0 — Pregled Platforme",
        subtitle: "Lična Digitalna Inteligencija Privatnosti za Zapadni Balkan",
        problemTitle: "Problem",
        solutionTitle: "Rješenje",
        pillarsTitle: "Tri Stuba",
        demoTitle: "Demo Uživo",
        impactTitle: "Utjecaj",
      },
      onboarding: {
        stamp: "DOBRODOŠLI // POČETAK",
        title: "Dobrodošli u LUMA",
        subtitle: "Hajde da personalizujemo vaše iskustvo inteligencije privatnosti.",
        step: "Korak",
        next: "Sljedeći Korak",
        finish: "Počni Istraživanje",
        selectAudience: "Ko ste vi?",
        teen: "Tinejdžer (13-17)",
        adult: "Mladi Odrasli (18-30)",
        expert: "Ekspert / Edukator",
      },
    },
  },
};
