import type { ProtectionActionItem } from "@/types/luma";

export const PROTECTION_ACTIONS: ProtectionActionItem[] = [
  {
    id: "act-email-mfa",
    category: "ACCOUNT_SECURITY",
    categoryLabel: "Account Security",
    platform: "Social & Email",
    title: "Enable Multifactor Authentication (MFA) on your primary email",
    description:
      "Protect the inbox that receives password reset links for all your other accounts.",
    reason:
      "Your email acts as the master key for account recovery. App-based MFA or a passkey blocks sign-ins even if a password is guessed or leaked.",
    importance: "Essential",
    instructions: [
      "Open your primary email provider's official Security settings.",
      "Turn on 2-Step Verification using an authenticator app or passkey (preferable over SMS).",
      "Save the generated backup recovery codes in a safe offline location.",
    ],
    officialGuidanceLabel: "CISA MFA Guidance",
    officialGuidanceUrl: "https://www.cisa.gov/MFA",
    triggerTags: ["account_security", "mfa", "breach_awareness"],
  },
  {
    id: "act-password-manager",
    category: "ACCOUNT_SECURITY",
    categoryLabel: "Account Security",
    platform: "All",
    title: "Replace reused passwords with unique passwords via a password manager",
    description:
      "Stop a breach at one minor website from unlocking your important accounts.",
    reason:
      "Unique passwords ensure that if one service suffers a data breach, attackers cannot test the same password on your email, bank, or social profiles.",
    importance: "Essential",
    instructions: [
      "Choose a reputable password manager (built into OS/browser or a dedicated open-audit manager).",
      "Start with your top 5 accounts: primary email, banking, school/work, main social, and cloud storage.",
      "Generate a unique 14+ character password for each.",
    ],
    officialGuidanceLabel: "EFF Passwords Guide",
    officialGuidanceUrl: "https://ssd.eff.org/module/creating-strong-passwords",
    triggerTags: ["account_security", "passwords", "breach_awareness"],
  },
  {
    id: "act-active-sessions",
    category: "ACCOUNT_SECURITY",
    categoryLabel: "Account Security",
    platform: "Social & Email",
    title: "Review active logged-in devices and recovery contacts",
    description:
      "Sign out unfamiliar browsers, old phones, or shared computers from official settings.",
    reason:
      "Old sessions on borrowed devices or outdated phone numbers can expose password resets until manually updated.",
    importance: "Recommended",
    instructions: [
      "Visit Account Settings -> Security -> Your Devices / Active Sessions on your main accounts.",
      "Sign out any device you no longer recognize or use.",
      "Remove old school emails or expired phone numbers from recovery fields.",
    ],
    officialGuidanceLabel: "Google Security Checkup",
    officialGuidanceUrl: "https://safety.google/security/",
    triggerTags: ["account_security", "recovery"],
  },
  {
    id: "act-location-sweep",
    category: "PRIVACY_SETTINGS",
    categoryLabel: "Privacy Settings",
    platform: "iOS & Android",
    title: "Audit app location permissions and disable 'Always' where unneeded",
    description:
      "Limit precise GPS access only to apps that genuinely need live navigation.",
    reason:
      "Social, retail, and game apps often request precise location even when approximate city-level or no location is needed.",
    importance: "Essential",
    instructions: [
      "Open iOS Settings -> Privacy & Security -> Location Services (or Android Settings -> Location).",
      "Switch social, shopping, and camera apps to 'While Using', 'Approximate', or 'Never'.",
      "Disable camera location metadata if you share raw images publicly.",
    ],
    officialGuidanceLabel: "Apple Location Privacy Docs",
    officialGuidanceUrl: "https://support.apple.com/en-us/102515",
    triggerTags: ["location", "app_permissions"],
  },
  {
    id: "act-app-permissions",
    category: "PRIVACY_SETTINGS",
    categoryLabel: "Privacy Settings",
    platform: "iOS & Android",
    title: "Revoke unnecessary Contacts, Microphone, and OAuth app permissions",
    description:
      "Remove unused browser extensions and third-party apps connected via 'Sign in with...'.",
    reason:
      "Third-party apps and extensions often retain background permissions long after you stop using them.",
    importance: "Recommended",
    instructions: [
      "Open your mobile Permission Manager and review Contacts, Camera, and Microphone access.",
      "Open your browser's Extensions page and remove extensions you haven't used in 30 days.",
      "Disconnect old games or quizzes inside Google/Apple/social 'Connected Apps' menus.",
    ],
    officialGuidanceLabel: "Mozilla Extension Safety",
    officialGuidanceUrl: "https://support.mozilla.org/en-US/kb/tips-assessing-safety-extension",
    triggerTags: ["app_permissions", "data_sharing"],
  },
  {
    id: "act-ad-tracking",
    category: "PRIVACY_SETTINGS",
    categoryLabel: "Privacy Settings",
    platform: "Desktop Browser",
    title: "Restrict personalized ad identifiers and third-party cookies",
    description:
      "Reset or delete your mobile Advertising ID and turn on strict browser tracking protection.",
    reason:
      "Reducing ad identifiers and third-party cookies limits cross-site and cross-app interest profiling.",
    importance: "Recommended",
    instructions: [
      "On iOS: Settings -> Privacy & Security -> Tracking -> turn off 'Allow Apps to Request to Track'.",
      "On Android: Settings -> Privacy -> Ads -> Delete advertising ID.",
      "In your browser: Block third-party cookies or enable Strict Tracking Protection & Global Privacy Control.",
    ],
    officialGuidanceLabel: "EFF Cover Your Tracks",
    officialGuidanceUrl: "https://coveryourtracks.eff.org/",
    triggerTags: ["tracking", "advertising"],
  },
  {
    id: "act-public-profile-audit",
    category: "DIGITAL_FOOTPRINT",
    categoryLabel: "Digital Footprint",
    platform: "Social & Email",
    title: "Audit public social bios, tagged photos, and search visibility",
    description:
      "Inspect your profiles from a logged-out private browser window.",
    reason:
      "Checking what strangers and search engines can see helps you remove unintended personal clues like birthdates or school routines.",
    importance: "Essential",
    instructions: [
      "Open a Private/Incognito browser window and search your primary handle and full name.",
      "Enable tag approval so others cannot attach photos to your profile without review.",
      "Trim sensitive bio details and disable search-engine indexing if not needed.",
    ],
    officialGuidanceLabel: "StaySafeOnline Privacy Tips",
    officialGuidanceUrl: "https://staysafeonline.org/resources/online-privacy/",
    triggerTags: ["public_profile", "footprint"],
  },
  {
    id: "act-old-accounts",
    category: "DIGITAL_FOOTPRINT",
    categoryLabel: "Digital Footprint",
    platform: "All",
    title: "Close dormant accounts and enable activity auto-delete",
    description:
      "Shrink your long-term footprint by deleting accounts you haven't used in over a year.",
    reason:
      "Forgotten accounts still store your email, address, and old profile info—and remain exposed if those old services suffer a breach.",
    importance: "Recommended",
    instructions: [
      "Search your inbox for 'Welcome to' or 'Confirm your email' to uncover old accounts.",
      "Request deletion of accounts you no longer need.",
      "Set search and watch history auto-delete to 3 or 18 months where offered.",
    ],
    officialGuidanceLabel: "FTC Online Privacy Guide",
    officialGuidanceUrl: "https://consumer.ftc.gov/articles/how-protect-your-privacy-online",
    triggerTags: ["retention", "footprint"],
  },
  {
    id: "act-data-rights",
    category: "DATA_RIGHTS",
    categoryLabel: "Data Rights",
    platform: "All",
    title: "Learn how to submit an Access or Erasure (Deletion) request",
    description:
      "Know which data rights apply in your region and how to find official privacy request forms.",
    reason:
      "Laws such as GDPR (EU/UK) and CCPA/CPRA (California) grant rights to access, correct, or delete personal data depending on jurisdiction and legal exceptions.",
    importance: "Situational",
    instructions: [
      "Locate the 'Privacy Rights' or 'Contact Privacy Officer' section at the bottom of a company's privacy policy.",
      "Use LUMA's Data Rights Request Template Builder below to draft your clear request.",
      "Send requests only through the organization's official support or privacy portal.",
    ],
    officialGuidanceLabel: "EDPB GDPR Rights",
    officialGuidanceUrl: "https://www.edpb.europa.eu/",
    triggerTags: ["data_rights", "data_sharing"],
  },
  {
    id: "act-online-safety-habits",
    category: "ONLINE_SAFETY",
    categoryLabel: "Online Safety",
    platform: "Social & Email",
    title: "Practice out-of-band verification and DM boundary controls",
    description:
      "Tighten who can message or tag you and verify urgent requests outside the chat.",
    reason:
      "Account cloning, fake giveaways, and urgent support calls rely on catching you before you double-check through an official channel.",
    importance: "Essential",
    instructions: [
      "Set direct messages on social platforms to 'Followers/Friends Only' where practical.",
      "Never share 6-digit login or MFA codes with anyone—including supposed friends or support agents.",
      "Practice spotting red flags in LUMA's Profile Reality Check and Safety Lab.",
    ],
    officialGuidanceLabel: "NCSC Phishing Guidance",
    officialGuidanceUrl: "https://www.ncsc.gov.uk/collection/phishing-scams",
    triggerTags: ["online_safety", "impersonation", "phishing"],
  },
];

export interface DataRightCard {
  id: string;
  title: string;
  jurisdictionNote: string;
  summary: string;
  whenItApplies: string;
  howToExercise: string;
}

export const PRIVACY_RIGHTS_GUIDE: DataRightCard[] = [
  {
    id: "right-access",
    title: "Right of Access",
    jurisdictionNote: "GDPR Art. 15 • CCPA/CPRA Right to Know",
    summary:
      "Ask an organization whether it processes your personal data, why, who receives it, and request a copy.",
    whenItApplies:
      "Applies broadly under EU/UK GDPR and several US state/national privacy laws, subject to identity verification.",
    howToExercise:
      "Look for 'Download Your Information' in account settings or email the privacy contact listed in the policy.",
  },
  {
    id: "right-rectification",
    title: "Right to Rectification (Correction)",
    jurisdictionNote: "GDPR Art. 16 • Similar regional equivalents",
    summary:
      "Request correction of inaccurate or incomplete personal information held about you.",
    whenItApplies:
      "Applies when factual account, billing, or profile records are incorrect.",
    howToExercise:
      "Update editable fields directly in account settings or submit a correction request via the service's privacy portal.",
  },
  {
    id: "right-erasure",
    title: "Right to Erasure ('Right to be Forgotten')",
    jurisdictionNote: "GDPR Art. 17 • CCPA Right to Delete",
    summary:
      "Request deletion of personal data when it is no longer needed, consent is withdrawn, or processing is unlawful.",
    whenItApplies:
      "Subject to legal exceptions (such as tax, fraud prevention, or legal compliance records).",
    howToExercise:
      "Use the service's official 'Delete Account' workflow or submit a written erasure request.",
  },
  {
    id: "right-restriction",
    title: "Right to Restriction of Processing",
    jurisdictionNote: "GDPR Art. 18",
    summary:
      "Ask an organization to temporarily limit how it uses your data—for instance, while disputing accuracy.",
    whenItApplies:
      "Primarily available under GDPR and aligned data-protection frameworks.",
    howToExercise:
      "Contact the organization's Data Protection Officer (DPO) citing the specific records in question.",
  },
  {
    id: "right-object",
    title: "Right to Object & Opt-Out",
    jurisdictionNote: "GDPR Art. 21 • US Opt-Out of Sale/Sharing",
    summary:
      "Object to direct marketing, profiling, or certain legitimate-interest processing.",
    whenItApplies:
      "Direct marketing objections must generally be honored immediately across major jurisdictions.",
    howToExercise:
      "Use 'Your Privacy Choices / Do Not Sell or Share', unsubscribe links, or ad-preference toggles.",
  },
  {
    id: "right-portability",
    title: "Right to Data Portability",
    jurisdictionNote: "GDPR Art. 20",
    summary:
      "Receive personal data you provided in a structured, machine-readable format (such as JSON or CSV).",
    whenItApplies:
      "Applies when processing is automated and based on consent or contract.",
    howToExercise:
      "Use built-in 'Export My Data' tools (including LUMA's JSON export in Settings).",
  },
  {
    id: "right-withdraw",
    title: "Right to Withdraw Consent",
    jurisdictionNote: "GDPR Art. 7(3) • Global consent principles",
    summary:
      "Whenever processing relies on your consent (like optional cookies or newsletters), you can withdraw it as easily as you gave it.",
    whenItApplies:
      "Does not affect processing already lawfully performed before withdrawal.",
    howToExercise:
      "Reopen cookie settings, disable optional permissions, or revoke consent in Settings.",
  },
];
