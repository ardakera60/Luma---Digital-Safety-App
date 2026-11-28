export type ThemeMode = "dark" | "light";

export type AudienceMode = "standard" | "teen" | "educator";

export type WorkspaceMode = "guest" | "authenticated";

export type EvidenceOriginLabel =
  | "User-reported"
  | "Publicly visible"
  | "Policy-disclosed"
  | "Observed in live HTTP/HTML"
  | "Independently verified"
  | "Educational reference"
  | "Unknown";

export type ExposureStatus =
  | "CONFIRMED"
  | "POSSIBLE"
  | "UNKNOWN"
  | "EDUCATIONAL_EXAMPLE";

export type ConfidenceLevel = "High" | "Moderate" | "Low" | "Illustrative";

export type SourceHierarchyTier =
  | "Live HTTP/HTML inspection"
  | "Official company documentation"
  | "Official privacy policies"
  | "Authorized breach notification services"
  | "Regulatory publications"
  | "Reputable research organizations"
  | "User-provided information";

export interface EvidenceRecord {
  id: string;
  sourceName: string;
  sourceUrl?: string;
  sourceType: SourceHierarchyTier;
  dateChecked: string;
  findingSupported: string;
  excerpt: string;
  verificationStatus: ExposureStatus;
  confidence: ConfidenceLevel;
  limitations: string;
}

export interface FootprintQuestion {
  id: string;
  prompt: string;
  helperText: string;
  options: {
    value: string;
    label: string;
    exposureSignal: "low" | "moderate" | "elevated" | "unknown";
    recommendationHint: string;
  }[];
}

export interface FootprintCategory {
  id: string;
  title: string;
  shortTitle: string;
  group: "identity" | "activity" | "technical" | "sharing";
  summary: string;
  whatItMeans: string;
  informationInvolved: string[];
  howCollected: string[];
  whoMayAccess: string[];
  whyItMatters: string;
  howToReview: string[];
  reduceExposureSteps: string[];
  defaultEvidenceLabel: EvidenceOriginLabel;
  connectedIds: string[];
  questions: FootprintQuestion[];
}

export type ExposureCategoryKey =
  | "PUBLIC_INFORMATION"
  | "ACCOUNT_AND_SERVICE"
  | "TRACKING_AND_ADVERTISING"
  | "DATA_SHARING"
  | "DATA_BROKERS"
  | "DATA_BREACHES";

export interface ExposureFinding {
  id: string;
  title: string;
  category: ExposureCategoryKey;
  categoryLabel: string;
  description: string;
  evidenceSource: string;
  evidenceType: EvidenceOriginLabel;
  status: ExposureStatus;
  confidence: ConfidenceLevel;
  lastCheckedDate: string;
  limitations: string;
  recommendedAction: string;
  actionHref?: string;
  evidenceRecord: EvidenceRecord;
}

export interface DiscoveredThirdParty {
  host: string;
  category: "Analytics / Telemetry" | "Advertising / Pixel" | "CDN / Infrastructure" | "Fonts / Media" | "External Resource";
  resourceCount: number;
  evidenceSample: string;
}

export interface HttpHeaderAudit {
  name: string;
  present: boolean;
  valuePreview: string;
  privacyMeaning: string;
}

export interface WebsiteInspectionResult {
  requestedUrl: string;
  finalUrl: string;
  hostname: string;
  inspectedAt: string;
  httpStatus: number;
  httpsEnabled: boolean;
  title: string;
  privacyPolicyLinks: { label: string; url: string }[];
  cookieCountSetOnLoad: number;
  cookieNotes: string[];
  securityHeaders: HttpHeaderAudit[];
  thirdPartyConnections: DiscoveredThirdParty[];
  limitations: string[];
}

export interface RealBreachCatalogItem {
  name: string;
  title: string;
  domain: string;
  breachDate: string;
  pwnCount: number;
  description: string;
  dataClasses: string[];
  isVerified: boolean;
  isSensitive: boolean;
}

export type ConnectionEvidenceLabel =
  | "Observed in live HTTP/HTML"
  | "Official policy statement"
  | "Official company documentation"
  | "Regulatory disclosure"
  | "User-provided information"
  | "Educational illustration"
  | "Unverified claim";

export interface DataConnectionNode {
  id: string;
  label: string;
  role: string;
  x: number;
  y: number;
  kind: "user" | "platform" | "processor" | "analytics" | "advertising" | "service";
}

export interface DataConnectionEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  whatOrganizationDoes: string;
  dataCategories: string[];
  processingPurpose: string;
  disclosedInPolicy: "Yes" | "Partially" | "Illustrative Example" | "Observed Live";
  officialDocumentationSource: string;
  officialDocumentationUrl?: string;
  whatRemainsUnknown: string;
  evidenceLabel: ConnectionEvidenceLabel;
}

export interface DataConnectionScenario {
  id: string;
  title: string;
  subtitle: string;
  disclaimer: string;
  nodes: DataConnectionNode[];
  edges: DataConnectionEdge[];
}

export interface PolicyAnalysisResult {
  sourceLabel: string;
  analyzedAt: string;
  limitations: string[];
  disclaimer: string;
  summary: {
    whatThePolicySays: string;
    whatInformationMayBeCollected: { point: string; excerpt: string }[];
    howInformationMayBeUsed: { point: string; excerpt: string }[];
    whoMayReceiveInformation: { point: string; excerpt: string }[];
    advertisingAndAnalytics: { point: string; excerpt: string }[];
    retentionPeriod: { point: string; excerpt: string }[];
    whatUsersCanControl: { point: string; excerpt: string }[];
    whatToReviewBeforeAgreeing: string[];
    whatRemainsUnclear: string[];
  };
}

export interface RadarQuestion {
  id: string;
  prompt: string;
  explanation: string;
  options: {
    value: "yes" | "partial" | "no" | "unsure";
    label: string;
    weight: number;
  }[];
}

export interface RadarCategory {
  id: string;
  title: string;
  description: string;
  questions: RadarQuestion[];
  recommendations: string[];
  checklist: string[];
}

export interface SuspiciousProfileSample {
  id: string;
  handle: string;
  displayName: string;
  platformType: string;
  bio: string;
  accountAgeLabel: string;
  followerRatioLabel: string;
  recentMessages: string[];
  redFlags: {
    id: string;
    category:
      | "Inconsistent information"
      | "Impersonation warning signs"
      | "Unusual requests"
      | "Suspicious links"
      | "Attempts to obtain personal information"
      | "Pressure tactics";
    clue: string;
    explanation: string;
  }[];
  question: string;
  options: {
    id: string;
    label: string;
    isSafe: boolean;
    feedback: string;
    saferAlternative: string;
  }[];
}

export interface SafetyScenario {
  id: string;
  category:
    | "Suspicious messages"
    | "Phishing awareness"
    | "Fake giveaways"
    | "Impersonation"
    | "Oversharing"
    | "Suspicious links"
    | "Account security"
    | "Online harassment"
    | "Privacy settings"
    | "Data-sharing decisions"
    | "Social engineering awareness"
    | "Digital footprint management";
  title: string;
  difficulty: "Foundational" | "Intermediate" | "Applied";
  situation: string;
  uiMockup: {
    channel: string;
    sender: string;
    timestamp: string;
    subject?: string;
    body: string;
    linkPreview?: string;
    badgeNote?: string;
  };
  decisions: {
    id: string;
    label: string;
    outcome: "safe" | "caution" | "risky";
    feedback: string;
    explanation: string;
    saferAlternative: string;
  }[];
  takeaway: string;
}

export interface ProtectionActionItem {
  id: string;
  category:
    | "ACCOUNT_SECURITY"
    | "PRIVACY_SETTINGS"
    | "DIGITAL_FOOTPRINT"
    | "DATA_RIGHTS"
    | "ONLINE_SAFETY";
  categoryLabel: string;
  platform: "All" | "iOS & Android" | "Desktop Browser" | "Social & Email";
  title: string;
  description: string;
  reason: string;
  importance: "Essential" | "Recommended" | "Situational";
  instructions: string[];
  officialGuidanceLabel: string;
  officialGuidanceUrl: string;
  triggerTags: string[];
}

export interface CustomProtectionTask {
  id: string;
  title: string;
  categoryLabel: string;
  done: boolean;
  createdAt: string;
}

export interface LearningModule {
  id: string;
  title: string;
  readingTime: string;
  pillar: "DISCOVER" | "UNDERSTAND" | "PROTECT";
  summary: string;
  explanation: string[];
  practicalExample: string;
  illustrationType:
    | "footprint"
    | "brokers"
    | "collection"
    | "cross-site"
    | "cookies"
    | "ad-id"
    | "recommender"
    | "breach"
    | "phishing"
    | "fake-profile"
    | "e2ee"
    | "policy"
    | "social-eng"
    | "protection";
  keyPoints: string[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  recommendedActions: string[];
}

export interface UserConsentRecord {
  analyticsOptIn: boolean;
  aiAssistantOptIn: boolean;
  breachCheckConsent: boolean;
  ageGroupConfirmed: AudienceMode;
  acceptedAt: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  action: string;
  detail: string;
}

export interface LumaUserState {
  profile: {
    displayName: string;
    audienceMode: AudienceMode;
    goals: string[];
    interests: string[];
    onboardingCompleted: boolean;
    createdAt: string;
    updatedAt: string;
  };
  consent: UserConsentRecord;
  footprintAnswers: Record<string, string>;
  reviewedFootprintCategories: string[];
  radarAnswers: Record<string, "yes" | "partial" | "no" | "unsure">;
  radarChecklistDone: string[];
  completedProtectionActions: string[];
  completedProtectionSubsteps: string[];
  customProtectionTasks: CustomProtectionTask[];
  completedLearningModules: string[];
  completedSafetyScenarios: Record<string, { decisionId: string; outcome: string }>;
  checkedRealityProfiles: Record<string, string>;
  inspectedDomains: string[];
  exploredTopics: string[];
  auditEvents: AuditEvent[];
}
