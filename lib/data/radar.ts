import type { RadarCategory } from "@/types/luma";

export const RADAR_CATEGORIES: RadarCategory[] = [
  {
    id: "public-profile-visibility",
    title: "Public Profile Visibility",
    description: "What anyone can see about you on social networks, gaming profiles, and search engines.",
    questions: [
      {
        id: "rad-vis-1",
        prompt: "Are your personal social media profiles restricted to approved followers or friends?",
        explanation: "Public profiles are easily indexed by search engines and copied by unknown accounts.",
        options: [
          { value: "yes", label: "Yes, personal profiles are private", weight: 1 },
          { value: "partial", label: "Some are private, others are public", weight: 0.6 },
          { value: "no", label: "No, most are public", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
      {
        id: "rad-vis-2",
        prompt: "Have you removed sensitive details (birthdays, school/work schedules, hometown) from public bios?",
        explanation: "Bio details are commonly used for impersonation or guessing security answers.",
        options: [
          { value: "yes", label: "Yes, bios are minimal", weight: 1 },
          { value: "partial", label: "Partially trimmed", weight: 0.55 },
          { value: "no", label: "No, personal details are listed", weight: 0.1 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
    ],
    recommendations: [
      "Search your full name and primary handle in a private browser window.",
      "Turn off 'Allow search engines to link to your profile' where you don't need public discovery.",
    ],
    checklist: [
      "Reviewed main social bio fields",
      "Checked follower/friend list visibility",
      "Enabled tag approval for photos",
    ],
  },
  {
    id: "location-privacy",
    title: "Location Privacy",
    description: "Device GPS permissions, background location, and photo location tags.",
    questions: [
      {
        id: "rad-loc-1",
        prompt: "Have you restricted location access so only essential map or travel apps can use it?",
        explanation: "Social, shopping, and game apps rarely need continuous precise GPS coordinates.",
        options: [
          { value: "yes", label: "Yes, strictly limited", weight: 1 },
          { value: "partial", label: "Most apps are limited, a few still have access", weight: 0.6 },
          { value: "no", label: "No, many apps have location access", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
      {
        id: "rad-loc-2",
        prompt: "Do you avoid posting real-time location check-ins at your home, school, or frequent hangouts?",
        explanation: "Real-time location tags reveal daily routines and physical whereabouts.",
        options: [
          { value: "yes", label: "Yes, I avoid real-time check-ins", weight: 1 },
          { value: "partial", label: "Usually, though sometimes I tag places", weight: 0.55 },
          { value: "no", label: "No, I often share live locations", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
    ],
    recommendations: [
      "Switch app location permissions from 'Always' to 'While Using' or 'Never'.",
      "Disable 'Precise Location' for weather, news, and social apps.",
    ],
    checklist: [
      "Audited OS Location Services",
      "Disabled 'Always' location on non-essential apps",
      "Checked camera geotagging settings",
    ],
  },
  {
    id: "application-permissions",
    title: "Application Permissions",
    description: "Mobile hardware access, browser extensions, and OAuth 'Sign in with...' links.",
    questions: [
      {
        id: "rad-app-1",
        prompt: "Have you revoked contacts, camera, and microphone permissions from apps that don't require them?",
        explanation: "Limiting device permissions follows data minimization on your own hardware.",
        options: [
          { value: "yes", label: "Yes, permissions are minimal", weight: 1 },
          { value: "partial", label: "Reviewed some apps", weight: 0.55 },
          { value: "no", label: "Not yet reviewed", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
      {
        id: "rad-app-2",
        prompt: "Have you reviewed third-party apps connected via Google, Apple, or social OAuth logins?",
        explanation: "Old games or web tools may retain profile read permissions until manually disconnected.",
        options: [
          { value: "yes", label: "Yes, unused connections removed", weight: 1 },
          { value: "partial", label: "Checked one account", weight: 0.55 },
          { value: "no", label: "Never checked connected apps", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
    ],
    recommendations: [
      "Remove unused browser extensions and restrict remaining ones to click-only site access.",
      "Disconnect third-party apps inside your primary Google/Apple/social security dashboard.",
    ],
    checklist: [
      "Reviewed Contacts & Microphone permissions",
      "Cleaned up browser extensions",
      "Revoked old OAuth app connections",
    ],
  },
  {
    id: "tracking-awareness",
    title: "Tracking Awareness",
    description: "Understanding and limiting third-party cookies, pixels, and cross-site tracking.",
    questions: [
      {
        id: "rad-trk-1",
        prompt: "Do you reject non-essential cookies or use browser tracking protection?",
        explanation: "Rejecting marketing cookies prevents many third-party scripts from loading.",
        options: [
          { value: "yes", label: "Yes, I reject optional cookies / block trackers", weight: 1 },
          { value: "partial", label: "Sometimes when banners make it easy", weight: 0.55 },
          { value: "no", label: "Usually click Accept All", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
    ],
    recommendations: [
      "Enable strict tracking protection or block third-party cookies in your browser.",
      "Turn on Global Privacy Control (GPC) if your browser supports it.",
    ],
    checklist: [
      "Checked browser third-party cookie setting",
      "Practiced choosing 'Essential Only' on banners",
    ],
  },
  {
    id: "advertising-preferences",
    title: "Advertising Preferences",
    description: "Device ad identifiers and account-level ad personalization settings.",
    questions: [
      {
        id: "rad-adv-1",
        prompt: "Have you opted out of personalized ads in your phone OS and major platform accounts?",
        explanation: "Limiting ad personalization reduces cross-app interest profiling.",
        options: [
          { value: "yes", label: "Yes, ad personalization is off", weight: 1 },
          { value: "partial", label: "Turned off on phone, not on web accounts", weight: 0.55 },
          { value: "no", label: "Left on default settings", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
    ],
    recommendations: [
      "Delete or reset your mobile Advertising ID.",
      "Visit 'Ad Preferences' inside your search and social accounts.",
    ],
    checklist: [
      "Checked phone Advertising ID setting",
      "Reviewed Ad Personalization on main accounts",
    ],
  },
  {
    id: "account-security",
    title: "Account Security",
    description: "Unique passwords, password managers, MFA, and active session checks.",
    questions: [
      {
        id: "rad-sec-1",
        prompt: "Does every important account (email, banking, social) have a unique password?",
        explanation: "Unique passwords isolate any single site's breach so attackers cannot reuse credentials elsewhere.",
        options: [
          { value: "yes", label: "Yes, I use unique passwords (or a manager)", weight: 1 },
          { value: "partial", label: "Main accounts are unique, older sites reuse some", weight: 0.5 },
          { value: "no", label: "Several accounts share the same password", weight: 0.1 },
          { value: "unsure", label: "Unsure", weight: 0.2 },
        ],
      },
      {
        id: "rad-sec-2",
        prompt: "Is multifactor authentication (MFA) enabled on your primary email and social accounts?",
        explanation: "App-based MFA or passkeys stop most unauthorized sign-in attempts even if a password leaks.",
        options: [
          { value: "yes", label: "Yes, app MFA or passkey enabled", weight: 1 },
          { value: "partial", label: "Enabled via SMS or only on some accounts", weight: 0.6 },
          { value: "no", label: "Not enabled", weight: 0.1 },
          { value: "unsure", label: "Unsure", weight: 0.2 },
        ],
      },
    ],
    recommendations: [
      "Adopt a reputable password manager to generate and store unique passwords.",
      "Upgrade SMS MFA to an authenticator app or passkey where supported.",
    ],
    checklist: [
      "Primary email uses unique password + MFA",
      "Reviewed active logged-in devices",
      "Started replacing reused passwords",
    ],
  },
  {
    id: "information-sharing",
    title: "Information Sharing",
    description: "Understanding third-party sharing disclosures and minimizing unneeded signups.",
    questions: [
      {
        id: "rad-shr-1",
        prompt: "Do you review what a service shares with partners or advertisers before signing up?",
        explanation: "Skimming the sharing section of a privacy notice reveals whether data stays internal or flows to partners.",
        options: [
          { value: "yes", label: "Yes, I check privacy settings and notices", weight: 1 },
          { value: "partial", label: "Occasionally for sensitive apps", weight: 0.6 },
          { value: "no", label: "Rarely check before agreeing", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
    ],
    recommendations: [
      "Use LUMA's 'Understand Before You Agree' explainer on new apps you install.",
      "Choose guest checkout or email aliases when trying unfamiliar websites.",
    ],
    checklist: [
      "Reviewed sharing settings on top 3 apps",
      "Know difference between service providers and ad partners",
    ],
  },
  {
    id: "account-recovery",
    title: "Account Recovery",
    description: "Ensuring you won't get locked out—or hijacked—via outdated recovery contacts.",
    questions: [
      {
        id: "rad-rec-1",
        prompt: "Are your recovery email, phone number, and backup MFA codes up to date and accessible?",
        explanation: "Outdated recovery phone numbers can lock you out or expose password resets to whoever gets that number next.",
        options: [
          { value: "yes", label: "Yes, recovery methods are current and stored safely", weight: 1 },
          { value: "partial", label: "Email is current, backup codes aren't saved", weight: 0.55 },
          { value: "no", label: "Haven't checked in years", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.2 },
        ],
      },
    ],
    recommendations: [
      "Store MFA backup recovery codes offline in a safe place.",
      "Remove old phone numbers or school emails you will lose access to.",
    ],
    checklist: [
      "Verified recovery email address",
      "Saved MFA backup codes safely",
    ],
  },
  {
    id: "data-retention-awareness",
    title: "Data Retention Awareness",
    description: "Deleting unused accounts and managing search/activity retention controls.",
    questions: [
      {
        id: "rad-ret-1",
        prompt: "Have you closed old accounts or enabled auto-delete for search and activity history?",
        explanation: "Unused accounts sit vulnerable to future breaches even after you forget they exist.",
        options: [
          { value: "yes", label: "Yes, I periodically delete old accounts and prune history", weight: 1 },
          { value: "partial", label: "Done for a few accounts", weight: 0.55 },
          { value: "no", label: "No, old accounts stay open indefinitely", weight: 0.15 },
          { value: "unsure", label: "Unsure", weight: 0.25 },
        ],
      },
    ],
    recommendations: [
      "Search your email for 'welcome to' or 'confirm your account' to spot dormant services to delete.",
      "Turn on 3-month or 18-month auto-delete in search and video platforms.",
    ],
    checklist: [
      "Identified 3+ old accounts to close",
      "Checked history auto-delete toggles",
    ],
  },
];
