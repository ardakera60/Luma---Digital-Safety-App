import type { FootprintCategory } from "@/types/luma";

export const FOOTPRINT_CATEGORIES: FootprintCategory[] = [
  {
    id: "public-social-profiles",
    title: "Public Social Profiles",
    shortTitle: "Social Profiles",
    group: "identity",
    summary: "Bios, profile photos, follower lists, and account metadata visible without signing in.",
    whatItMeans:
      "Public social profiles are the storefront of your online identity. Anyone—and any automated search crawler—can view fields set to public visibility.",
    informationInvolved: [
      "Display name, handle, and bio text",
      "Profile photo and banner image",
      "Follower and following counts or public lists",
      "Linked websites, school, city, or age indicators",
    ],
    howCollected: [
      "Indexed by search engines when public indexing is allowed",
      "Viewed directly by visitors or scraped from public web pages",
      "Collected by the platform when you fill out optional profile fields",
    ],
    whoMayAccess: [
      "General public and search engines (when set to Public)",
      "Platform operators under their published terms and privacy policies",
      "Connected third-party apps if you authorize profile sign-in",
    ],
    whyItMatters:
      "Small details in a public bio—like a graduation year, hometown, or workplace—can make impersonation or targeted phishing much easier.",
    howToReview: [
      "Open an incognito/private browser window and search your handle",
      "Inspect your profile privacy settings on each platform you actively use",
      "Check whether search-engine indexing is enabled in account settings",
    ],
    reduceExposureSteps: [
      "Switch personal accounts to private or followers-only where appropriate",
      "Remove birthdates, exact schools, and daily routine locations from bios",
      "Disable search engine indexing of your profile if you do not need public discovery",
    ],
    defaultEvidenceLabel: "User-reported",
    connectedIds: ["usernames", "public-posts", "public-personal-info", "data-sharing"],
    questions: [
      {
        id: "fp-social-reviewed",
        prompt: "Have you reviewed your public social profile visibility in the last 90 days?",
        helperText: "Checks whether you know what strangers can see without logging in.",
        options: [
          {
            value: "reviewed_restricted",
            label: "Yes — my personal profiles are reviewed and restricted",
            exposureSignal: "low",
            recommendationHint: "Keep a quarterly reminder when platforms update defaults.",
          },
          {
            value: "reviewed_public",
            label: "Yes — they are intentionally public, and I trimmed sensitive details",
            exposureSignal: "moderate",
            recommendationHint: "Verify bio links and tagged photos periodically.",
          },
          {
            value: "not_reviewed",
            label: "No — I have not checked my public profile settings recently",
            exposureSignal: "elevated",
            recommendationHint: "Audit your main social profiles from a logged-out browser.",
          },
          {
            value: "unsure",
            label: "I am not sure which profiles are public",
            exposureSignal: "unknown",
            recommendationHint: "List your active social accounts and inspect each visibility toggle.",
          },
        ],
      },
    ],
  },
  {
    id: "usernames",
    title: "Usernames & Handles",
    shortTitle: "Usernames",
    group: "identity",
    summary: "Reusable handles that can link separate accounts across social, gaming, and forum sites.",
    whatItMeans:
      "Even when you leave your real name off an account, using the exact same username across platforms lets observers correlate separate spaces.",
    informationInvolved: [
      "Primary handles and gaming tags",
      "Legacy forum or community nicknames",
      "Display names derived from email prefixes",
    ],
    howCollected: [
      "Visible on public profile URLs and post attributions",
      "Indexed in public search results",
    ],
    whoMayAccess: [
      "Anyone viewing public pages where the handle appears",
      "Search engines and public archives",
    ],
    whyItMatters:
      "Handle reuse connects hobbies, comments, and old accounts into a single searchable timeline without needing any private data.",
    howToReview: [
      "Search your primary username in quotation marks on a search engine",
      "Note which old accounts still appear publicly",
    ],
    reduceExposureSteps: [
      "Separate handles used for public creative work from private or gaming spaces",
      "Avoid putting birth years or full names inside handles",
      "Close or rename inactive legacy accounts you no longer use",
    ],
    defaultEvidenceLabel: "User-reported",
    connectedIds: ["public-social-profiles", "public-posts", "account-security"],
    questions: [
      {
        id: "fp-username-reuse",
        prompt: "Do you use the same username across several public platforms?",
        helperText: "Never enter your actual passwords or private handles—just reflect on your pattern.",
        options: [
          {
            value: "unique_handles",
            label: "No — I separate usernames across different contexts",
            exposureSignal: "low",
            recommendationHint: "Great habit for limiting cross-platform correlation.",
          },
          {
            value: "some_reuse",
            label: "Sometimes — two or three platforms share the same handle",
            exposureSignal: "moderate",
            recommendationHint: "Keep sensitive communities on distinct handles.",
          },
          {
            value: "widespread_reuse",
            label: "Yes — I use the same handle almost everywhere",
            exposureSignal: "elevated",
            recommendationHint: "Consider using distinct handles for public forums vs. personal accounts.",
          },
          {
            value: "unsure",
            label: "Not sure",
            exposureSignal: "unknown",
            recommendationHint: "Check your 3 most-used apps to see how easily they link together.",
          },
        ],
      },
    ],
  },
  {
    id: "public-posts",
    title: "Public Posts & Media",
    shortTitle: "Public Posts",
    group: "identity",
    summary: "Comments, photos, videos, replies, and tagged content published openly.",
    whatItMeans:
      "Public posts can reveal habits, routines, opinions, and background clues (like street signs or school uniforms in photos).",
    informationInvolved: [
      "Text posts, comments, and public replies",
      "Photos, short videos, and audio clips",
      "Visible timestamps and location tags",
    ],
    howCollected: [
      "Submitted directly by users and stored by the hosting platform",
      "Often copied or cached by search engines or third-party archives",
    ],
    whoMayAccess: [
      "Anyone on the internet for public posts",
      "Platform safety, moderation, and analytics systems",
    ],
    whyItMatters:
      "Even after deleting a post later, screenshots or third-party caches may preserve public information.",
    howToReview: [
      "Review your past public posts and tagged media tools inside platform activity logs",
      "Check whether photo uploads strip or keep location tags",
    ],
    reduceExposureSteps: [
      "Pause before posting real-time location check-ins",
      "Turn on tag approval before tagged photos appear on your profile",
      "Archive or delete outdated public posts you no longer stand behind",
    ],
    defaultEvidenceLabel: "Publicly visible",
    connectedIds: ["public-social-profiles", "public-personal-info", "location-permissions"],
    questions: [
      {
        id: "fp-posts-tagging",
        prompt: "Do you review tagged photos or public replies before they appear on your profile?",
        helperText: "Tag approval stops others from publishing photos to your profile automatically.",
        options: [
          {
            value: "approval_on",
            label: "Yes — tag review is enabled or I rarely post publicly",
            exposureSignal: "low",
            recommendationHint: "Continue checking comment visibility on public communities.",
          },
          {
            value: "occasional",
            label: "Sometimes — I check manually now and then",
            exposureSignal: "moderate",
            recommendationHint: "Enable automatic tag review in platform privacy settings.",
          },
          {
            value: "no_review",
            label: "No — tags and public posts appear automatically",
            exposureSignal: "elevated",
            recommendationHint: "Turn on tag approval and review old public albums.",
          },
        ],
      },
    ],
  },
  {
    id: "online-activity",
    title: "Online Activity Signals",
    shortTitle: "Online Activity",
    group: "activity",
    summary: "Searches, watch history, likes, and session interactions logged inside services.",
    whatItMeans:
      "Platforms observe what you click, pause on, search, and watch to run recommendations, fraud checks, and sometimes ad personalization.",
    informationInvolved: [
      "Search queries and browsing history inside apps",
      "Watch duration, likes, saves, and shares",
      "Login timestamps and device/browser headers",
    ],
    howCollected: [
      "First-party event logging inside websites and mobile apps",
      "Server access logs and session analytics",
    ],
    whoMayAccess: [
      "The service provider and its authorized infrastructure/analytics processors",
      "Advertising partners if disclosed in your settings and the policy",
    ],
    whyItMatters:
      "Even if your profile is private, behavioral signals inside a platform shape what content, ads, and inferences are generated about your interests.",
    howToReview: [
      "Visit your account's Activity & History dashboard",
      "Check auto-delete retention controls (e.g., 3-month vs indefinite history)",
    ],
    reduceExposureSteps: [
      "Enable auto-delete for search and watch history where offered",
      "Opt out of personalized recommendations or ad profiling where possible",
    ],
    defaultEvidenceLabel: "Policy-disclosed",
    connectedIds: ["website-tracking", "advertising-ids", "shopping-activity"],
    questions: [
      {
        id: "fp-activity-history",
        prompt: "Have you checked auto-delete or history controls in your main accounts?",
        helperText: "Many platforms keep search and watch history indefinitely by default.",
        options: [
          {
            value: "autodelete_on",
            label: "Yes — history is paused or set to auto-delete",
            exposureSignal: "low",
            recommendationHint: "Check new services when you sign up.",
          },
          {
            value: "default_on",
            label: "No — it probably keeps everything by default",
            exposureSignal: "elevated",
            recommendationHint: "Review history retention settings in your primary accounts.",
          },
          {
            value: "unsure",
            label: "I am not sure where those controls live",
            exposureSignal: "unknown",
            recommendationHint: "Use LUMA's Protection Center for step-by-step instructions.",
          },
        ],
      },
    ],
  },
  {
    id: "app-permissions",
    title: "Application Permissions",
    shortTitle: "App Permissions",
    group: "technical",
    summary: "Device and OAuth permissions granted to mobile apps, browser extensions, and third-party logins.",
    whatItMeans:
      "Apps often ask for access to your camera, microphone, contacts, photos, or connected account logins—sometimes beyond what their core feature needs.",
    informationInvolved: [
      "Device hardware permissions (camera, mic, contacts, local network)",
      "Browser extension site-access scopes",
      "OAuth 'Sign in with...' third-party app connections",
    ],
    howCollected: [
      "Requested through OS permission dialogs or OAuth consent screens",
    ],
    whoMayAccess: [
      "App developers and SDKs bundled inside those applications",
    ],
    whyItMatters:
      "Unused apps or broad browser extensions can keep background permissions long after you stop using them.",
    howToReview: [
      "Open iOS/Android Privacy & Security -> Permission Manager",
      "Review browser extensions and limit them to 'On click' instead of 'All sites'",
      "Inspect 'Connected Apps' inside Google, Apple, or social accounts",
    ],
    reduceExposureSteps: [
      "Revoke contacts and microphone permissions from apps that do not need them",
      "Remove OAuth access for old games, quizzes, or unused services",
      "Uninstall unused browser extensions",
    ],
    defaultEvidenceLabel: "User-reported",
    connectedIds: ["location-permissions", "data-sharing", "account-security"],
    questions: [
      {
        id: "fp-app-permissions",
        prompt: "Have you checked the permissions of applications installed on your devices?",
        helperText: "Includes mobile app permissions, OAuth connected apps, and browser extensions.",
        options: [
          {
            value: "audited_recently",
            label: "Yes — I audit permissions and remove unused apps regularly",
            exposureSignal: "low",
            recommendationHint: "Keep 'While Using' instead of 'Always' for sensitive permissions.",
          },
          {
            value: "partial",
            label: "Only when installing a new app, rarely afterwards",
            exposureSignal: "moderate",
            recommendationHint: "Schedule a 5-minute quarterly permission sweep.",
          },
          {
            value: "never",
            label: "No — I usually tap Allow and forget about them",
            exposureSignal: "elevated",
            recommendationHint: "Start by checking which apps can access your location and contacts.",
          },
        ],
      },
    ],
  },
  {
    id: "location-permissions",
    title: "Location-Related Permissions",
    shortTitle: "Location Access",
    group: "technical",
    summary: "Precise GPS, approximate city/IP location, and photo location metadata.",
    whatItMeans:
      "Location signals can come from device GPS permissions, Wi-Fi/Bluetooth scanning, IP address estimates, or photo metadata.",
    informationInvolved: [
      "Precise GPS coordinates vs. approximate city/region",
      "Background location history",
      "IP-derived network region",
    ],
    howCollected: [
      "Mobile OS location services when granted 'Always' or 'While Using'",
      "Standard IP address routing on websites",
    ],
    whoMayAccess: [
      "Navigation, weather, or social apps you authorized",
      "Integrated mapping or ad SDKs if permitted",
    ],
    whyItMatters:
      "Continuous precise location reveals home, school, workplace, and daily movement patterns.",
    howToReview: [
      "Check which apps have 'Always' vs 'While Using' vs 'Approximate' location",
      "Disable location tagging in your phone's camera if you share raw images",
    ],
    reduceExposureSteps: [
      "Switch non-navigation apps to 'Approximate Location' or 'Never'",
      "Disable 'Always' background location unless strictly needed",
    ],
    defaultEvidenceLabel: "User-reported",
    connectedIds: ["app-permissions", "public-posts", "advertising-ids"],
    questions: [
      {
        id: "fp-location-know",
        prompt: "Do you know which applications can access your precise location?",
        helperText: "Many social or shopping apps request precise location when approximate is enough.",
        options: [
          {
            value: "restricted",
            label: "Yes — only essential map/travel apps have location access",
            exposureSignal: "low",
            recommendationHint: "Verify 'Precise Location' toggles after major OS updates.",
          },
          {
            value: "some_unknown",
            label: "I know some of them, but probably not all",
            exposureSignal: "moderate",
            recommendationHint: "Open OS Location Services and switch social/retail apps to Never or Approximate.",
          },
          {
            value: "no_idea",
            label: "No — I have not checked my location permission list",
            exposureSignal: "elevated",
            recommendationHint: "Check your device's Location settings today.",
          },
        ],
      },
    ],
  },
  {
    id: "advertising-ids",
    title: "Advertising Identifiers",
    shortTitle: "Ad Identifiers",
    group: "technical",
    summary: "Resettable device ad IDs and interest segments used to personalize ads.",
    whatItMeans:
      "Mobile operating systems and ad networks use identifiers and browser signals to group interests and measure ad campaigns.",
    informationInvolved: [
      "Mobile Advertising ID (IDFA / AAID)",
      "Interest-based ad topic segments",
      "Ad interaction and conversion measurements",
    ],
    howCollected: [
      "Accessed by advertising SDKs when tracking is permitted",
      "Inferred from websites or apps participating in ad networks",
    ],
    whoMayAccess: [
      "First-party platform ad systems",
      "Third-party ad tech intermediaries where allowed by user settings and law",
    ],
    whyItMatters:
      "Even without your name, persistent advertising identifiers can link app usage into commercial interest profiles.",
    howToReview: [
      "Check Apple App Tracking Transparency or Android Ads privacy settings",
      "Review Ad Personalization settings inside major accounts",
    ],
    reduceExposureSteps: [
      "Reset or delete your device Advertising ID",
      "Disable personalized ads in OS and major platform privacy dashboards",
    ],
    defaultEvidenceLabel: "Policy-disclosed",
    connectedIds: ["website-tracking", "online-activity", "data-sharing"],
    questions: [
      {
        id: "fp-ad-id",
        prompt: "Have you turned off personalized ad tracking or reset your device advertising ID?",
        helperText: "Both iOS and Android offer built-in controls to limit ad tracking.",
        options: [
          {
            value: "limited",
            label: "Yes — ad personalization/tracking is restricted",
            exposureSignal: "low",
            recommendationHint: "Also check per-account ad preferences on web platforms.",
          },
          {
            value: "default",
            label: "No — I use the default settings",
            exposureSignal: "elevated",
            recommendationHint: "Disable 'Allow Apps to Request to Track' or delete your Android Advertising ID.",
          },
          {
            value: "unsure",
            label: "I didn't know devices had an advertising ID",
            exposureSignal: "unknown",
            recommendationHint: "Explore the Data & Tracking module to see how ad IDs work.",
          },
        ],
      },
    ],
  },
  {
    id: "shopping-activity",
    title: "Shopping & Commerce Activity",
    shortTitle: "Shopping Activity",
    group: "activity",
    summary: "Order histories, wishlists, shipping details, and loyalty accounts.",
    whatItMeans:
      "Retailers and marketplaces retain order histories, delivery addresses, payment tokens (via payment processors), and browsing wishlists.",
    informationInvolved: [
      "Purchase records and product categories",
      "Delivery addresses and contact phone/email",
      "Loyalty program identifiers",
    ],
    howCollected: [
      "Provided at checkout or saved in customer accounts",
      "Collected via merchant analytics and payment processors",
    ],
    whoMayAccess: [
      "The merchant, shipping carriers, and payment processors",
      "Marketing partners if opted in or disclosed",
    ],
    whyItMatters:
      "Retail accounts often sit forgotten for years while still holding your home address and email.",
    howToReview: [
      "Search your email inbox for old order confirmations to list forgotten stores",
      "Check whether wishlists are set to public by default",
    ],
    reduceExposureSteps: [
      "Use guest checkout when you only buy from a store once",
      "Make wishlists and gift registries private",
      "Request deletion of old retail accounts you never revisit",
    ],
    defaultEvidenceLabel: "Policy-disclosed",
    connectedIds: ["online-activity", "data-sharing", "account-security"],
    questions: [
      {
        id: "fp-shopping-guest",
        prompt: "Do you regularly review saved addresses and old accounts on shopping websites?",
        helperText: "Old retail accounts keep delivery details even if you stop shopping there.",
        options: [
          {
            value: "minimal",
            label: "Yes — I use guest checkout or clean up unused accounts",
            exposureSignal: "low",
            recommendationHint: "Keep using unique email aliases where practical.",
          },
          {
            value: "many_accounts",
            label: "I have many old shopping accounts I haven't checked",
            exposureSignal: "moderate",
            recommendationHint: "Delete dormant accounts and avoid storing cards unnecessarily.",
          },
        ],
      },
    ],
  },
  {
    id: "website-tracking",
    title: "Website Tracking & Cookies",
    shortTitle: "Web Tracking",
    group: "technical",
    summary: "Cookies, local storage, tracking pixels, and cross-site measurement scripts.",
    whatItMeans:
      "Websites use small data files (cookies) and embedded scripts/pixels to remember logins, measure visits, and—when permitted—follow activity across sites.",
    informationInvolved: [
      "Essential session cookies (keep you logged in)",
      "Analytics and performance measurement tags",
      "Third-party advertising cookies or pixels",
    ],
    howCollected: [
      "Loaded automatically by scripts embedded in web pages",
      "Governed by cookie consent banners depending on your region",
    ],
    whoMayAccess: [
      "The website owner (first-party)",
      "Embedded analytics or ad tech vendors (third-party)",
    ],
    whyItMatters:
      "Clicking 'Accept All' on cookie banners often enables optional marketing and cross-site profiling vendors.",
    howToReview: [
      "Inspect your browser's Privacy & Security -> Third-party cookies setting",
      "Use 'Reject Non-Essential' on consent banners",
    ],
    reduceExposureSteps: [
      "Block third-party cookies in browser settings",
      "Enable Global Privacy Control (GPC) or strict tracking protection",
      "Choose 'Essential Only' on cookie prompts",
    ],
    defaultEvidenceLabel: "Policy-disclosed",
    connectedIds: ["online-activity", "advertising-ids", "data-sharing"],
    questions: [
      {
        id: "fp-web-tracking",
        prompt: "Do you understand how websites use cookies and tracking technologies?",
        helperText: "Essential cookies run the site; advertising cookies often track across websites.",
        options: [
          {
            value: "clear_and_blocked",
            label: "Yes — and I reject optional cookies or block third-party trackers",
            exposureSignal: "low",
            recommendationHint: "Consider enabling Global Privacy Control in your browser.",
          },
          {
            value: "understand_accept",
            label: "Somewhat — though I usually click Accept All to dismiss banners",
            exposureSignal: "moderate",
            recommendationHint: "Try using 'Reject All' or browser-level tracker blocking.",
          },
          {
            value: "unclear",
            label: "Not really — cookie notices are confusing",
            exposureSignal: "unknown",
            recommendationHint: "Try LUMA's Privacy Policy Explainer on a cookie notice.",
          },
        ],
      },
    ],
  },
  {
    id: "public-personal-info",
    title: "Publicly Shared Personal Details",
    shortTitle: "Public Details",
    group: "identity",
    summary: "Contact details, schools, birthdays, or personal milestones shared openly.",
    whatItMeans:
      "Personal details published openly—such as a public resume, school sports roster, or birthday shoutout—can persist in public archives.",
    informationInvolved: [
      "Full name combined with city or school",
      "Public email or phone number on portfolios/clubs",
      "Birthdate or family member names",
    ],
    howCollected: [
      "Posted directly by you, schools, clubs, or event pages",
    ],
    whoMayAccess: [
      "Anyone browsing the public web",
      "Search engines and public directories",
    ],
    whyItMatters:
      "Combining public facts (like birthday + hometown + mother's name) weakens security questions and fuels impersonation.",
    howToReview: [
      "Search your full name + city in a search engine to see what is openly listed",
    ],
    reduceExposureSteps: [
      "Use a separate public contact email for portfolios or clubs instead of a personal one",
      "Ask event or club organizers to remove unnecessary phone numbers from public pages",
    ],
    defaultEvidenceLabel: "Publicly visible",
    connectedIds: ["public-social-profiles", "public-posts"],
    questions: [
      {
        id: "fp-public-pii",
        prompt: "Have you searched your own name recently to see what personal details appear publicly?",
        helperText: "Self-searching helps you spot old directory or club listings.",
        options: [
          {
            value: "checked_clean",
            label: "Yes — nothing sensitive appears publicly",
            exposureSignal: "low",
            recommendationHint: "Recheck once or twice a year.",
          },
          {
            value: "not_checked",
            label: "No — I haven't checked what search engines show about me",
            exposureSignal: "moderate",
            recommendationHint: "Run a quick search in a private window to see your public surface.",
          },
        ],
      },
    ],
  },
  {
    id: "account-security",
    title: "Account Security & Recovery",
    shortTitle: "Account Security",
    group: "sharing",
    summary: "Password uniqueness, multifactor authentication, and recovery channels.",
    whatItMeans:
      "Account security controls determine whether an exposed email or leaked password from one service can unlock your other accounts.",
    informationInvolved: [
      "Password uniqueness habits (never stored by LUMA)",
      "MFA method (authenticator app, security key, or SMS)",
      "Recovery email / backup phone status",
    ],
    howCollected: [
      "Self-assessed by you inside LUMA—LUMA never asks for passwords or codes",
    ],
    whoMayAccess: [
      "Only you (stored in your private assessment state)",
    ],
    whyItMatters:
      "Password reuse is the #1 way a breach at one minor website turns into a takeover of your main email or social account.",
    howToReview: [
      "Check security settings on your primary email first (it controls password resets)",
      "Review active logged-in devices/sessions in official platform settings",
    ],
    reduceExposureSteps: [
      "Use a password manager so every site gets a unique password",
      "Enable app-based MFA or passkeys on email, banking, and social accounts",
    ],
    defaultEvidenceLabel: "User-reported",
    connectedIds: ["usernames", "app-permissions", "shopping-activity"],
    questions: [
      {
        id: "fp-sec-mfa",
        prompt: "Do your primary email and main social accounts use unique passwords and MFA?",
        helperText: "Never share your actual password—only indicate your security setup.",
        options: [
          {
            value: "unique_and_mfa",
            label: "Yes — unique passwords and MFA are active",
            exposureSignal: "low",
            recommendationHint: "Also verify your backup recovery codes are stored safely offline.",
          },
          {
            value: "mfa_only",
            label: "MFA is on, though some accounts share passwords",
            exposureSignal: "moderate",
            recommendationHint: "Replace reused passwords starting with financial and email accounts.",
          },
          {
            value: "reused_no_mfa",
            label: "Some accounts reuse passwords or lack MFA",
            exposureSignal: "elevated",
            recommendationHint: "Enable MFA on your primary email immediately and adopt a password manager.",
          },
        ],
      },
    ],
  },
  {
    id: "data-sharing",
    title: "Data-Sharing Relationships",
    shortTitle: "Data Sharing",
    group: "sharing",
    summary: "How platforms disclose sharing data with processors, analytics, and partners.",
    whatItMeans:
      "Services rarely operate alone; they rely on cloud hosts, payment processors, analytics providers, and—on ad-funded platforms—advertising partners.",
    informationInvolved: [
      "Categories disclosed in each service's privacy policy",
      "Third-party integrations you explicitly connect",
    ],
    howCollected: [
      "Documented in published privacy notices and regulatory disclosures",
    ],
    whoMayAccess: [
      "Service providers acting on the platform's behalf (processors)",
      "External partners where disclosed and permitted",
    ],
    whyItMatters:
      "Sharing with a cloud host to run the app is very different from sharing behavioral profiles with ad partners—LUMA helps you tell the difference.",
    howToReview: [
      "Read the 'How We Share Information' section using LUMA's Policy Explainer",
      "Check your rights to opt out of sharing or targeted advertising",
    ],
    reduceExposureSteps: [
      "Review 'Data & Privacy' opt-out links inside major services",
      "Know how to submit an access or deletion request under applicable privacy laws",
    ],
    defaultEvidenceLabel: "Policy-disclosed",
    connectedIds: ["public-social-profiles", "app-permissions", "advertising-ids", "website-tracking"],
    questions: [
      {
        id: "fp-data-rights",
        prompt: "Do you know how to request access to or deletion of personal data from a service?",
        helperText: "Depending on your region, laws like GDPR or CCPA/CPRA provide structured data rights.",
        options: [
          {
            value: "know_how",
            label: "Yes — I know how to find privacy portals or submit requests",
            exposureSignal: "low",
            recommendationHint: "Use LUMA's Data Rights checklist when closing old accounts.",
          },
          {
            value: "learning",
            label: "Not yet — I want to learn how data rights work",
            exposureSignal: "unknown",
            recommendationHint: "Open Protection Center -> Data Rights for clear guidance.",
          },
        ],
      },
    ],
  },
];
