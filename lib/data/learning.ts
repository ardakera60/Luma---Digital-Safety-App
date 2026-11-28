import type { LearningModule } from "@/types/luma";

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: "what-is-digital-footprint",
    title: "What Is a Digital Footprint?",
    readingTime: "3 min",
    pillar: "DISCOVER",
    summary: "Active traces you post intentionally vs. passive signals generated in the background.",
    explanation: [
      "Your digital footprint is the combined trail of information linked to your online activity. Part of it is active—photos, bios, comments, and forms you submit directly.",
      "Another part is passive—technical logs like IP addresses, device type, session timestamps, and cookies recorded automatically when apps and websites load.",
    ],
    practicalExample:
      "Posting a concert photo is an active footprint; the streaming app logging what song you paused on and what phone model you used is a passive footprint.",
    illustrationType: "footprint",
    keyPoints: [
      "Active footprints come from what you share; passive footprints come from technical logs.",
      "Public search engines only show a fraction of your total footprint.",
      "Reviewing bios, old accounts, and device permissions shrinks unnecessary traces.",
    ],
    quiz: {
      question: "Which is an example of a passive digital footprint?",
      options: [
        "Publishing a public video review",
        "A website logging your browser version and visit timestamp automatically",
        "Typing your bio on a profile page",
      ],
      correctIndex: 1,
      explanation: "Passive signals are generated automatically during normal technical requests without you posting content.",
    },
    recommendedActions: ["act-public-profile-audit", "act-old-accounts"],
  },
  {
    id: "what-are-data-brokers",
    title: "What Are Data Brokers?",
    readingTime: "4 min",
    pillar: "UNDERSTAND",
    summary: "How commercial aggregators combine public records, app data, and commercial lists.",
    explanation: [
      "Data brokers are organizations that collect personal information from multiple sources—such as public property/court records, marketing lists, loyalty programs, and licensed commercial feeds—and combine it into profiles.",
      "Depending on local laws and contracts, these companies may license, enrich, or sell audience segments or identity lookups to marketers, background services, or analytics buyers.",
    ],
    practicalExample:
      "A local club roster + a store warranty card + a public address record can be matched by name and zip code into one commercial marketing record.",
    illustrationType: "brokers",
    keyPoints: [
      "Not every website sells data to brokers—many only share with service providers.",
      "A privacy policy mentioning 'marketing partners' is not proof a specific broker holds your record.",
      "Regional privacy laws (such as GDPR or CCPA/CPRA) often provide opt-out or deletion mechanisms.",
    ],
    quiz: {
      question: "What makes a data broker different from a first-party app you sign up for?",
      options: [
        "Data brokers build and license combined profiles from many external sources without a direct user relationship",
        "Data brokers only store encrypted passwords",
        "Data brokers only operate on Wi-Fi routers",
      ],
      correctIndex: 0,
      explanation: "Data brokers aggregate information across external public and commercial sources rather than serving you directly.",
    },
    recommendedActions: ["act-data-rights", "act-public-profile-audit"],
  },
  {
    id: "how-companies-collect-data",
    title: "How Do Companies Collect Data?",
    readingTime: "3 min",
    pillar: "UNDERSTAND",
    summary: "Direct input, automatic telemetry, device permissions, and third-party integrations.",
    explanation: [
      "Organizations collect information in three primary ways: information you provide (name, email, posts), information collected automatically (IP address, clicks, crash logs), and information from partners (like payment confirmations or OAuth logins).",
      "Responsible services follow data minimization—collecting only what is required for the feature you asked for.",
    ],
    practicalExample:
      "When you order sneakers online, the store collects your shipping address directly, logs your cart session automatically, and receives a payment confirmation token from the payment processor.",
    illustrationType: "collection",
    keyPoints: [
      "Collection does not automatically mean misuse—essential logs keep sites secure.",
      "Look at why data is collected: core delivery vs. optional advertising.",
      "You control device permissions like camera, contacts, and location.",
    ],
    quiz: {
      question: "Which data collection source happens automatically when you load a web page?",
      options: [
        "Uploading a profile avatar",
        "Your browser sending a standard network request with IP address and user-agent headers",
        "Typing a product review",
      ],
      correctIndex: 1,
      explanation: "Web servers need basic network routing metadata to deliver the page back to your browser.",
    },
    recommendedActions: ["act-app-permissions", "act-location-sweep"],
  },
  {
    id: "cross-site-tracking",
    title: "What Is Cross-Site Tracking?",
    readingTime: "3 min",
    pillar: "UNDERSTAND",
    summary: "How embedded scripts and pixels recognize the same browser across unrelated sites.",
    explanation: [
      "If two unrelated websites—say a sports blog and a shoe store—both load the same third-party analytics or ad script, that third party may observe visits across both sites.",
      "Modern browsers increasingly restrict third-party cookies, pushing tracking protections like storage partitioning and Global Privacy Control.",
    ],
    practicalExample:
      "You read a review for wireless earbuds on Site A, and later Site B displays an ad for the same model because both pages loaded the same ad-network pixel.",
    illustrationType: "cross-site",
    keyPoints: [
      "Cross-site tracking relies on shared third-party scripts, pixels, or identifiers.",
      "Blocking third-party cookies and rejecting optional banners reduces cross-site linking.",
    ],
    quiz: {
      question: "What stops most cross-site cookie tracking in your browser?",
      options: [
        "Increasing screen brightness",
        "Blocking third-party cookies and enabling strict tracking protection",
        "Using the same username everywhere",
      ],
      correctIndex: 1,
      explanation: "Blocking third-party cookies isolates storage per website so trackers cannot share IDs across domains.",
    },
    recommendedActions: ["act-ad-tracking"],
  },
  {
    id: "what-are-cookies",
    title: "What Are Cookies?",
    readingTime: "3 min",
    pillar: "UNDERSTAND",
    summary: "Essential session state vs. optional analytics and advertising cookies.",
    explanation: [
      "A cookie is a tiny text key-value file stored by your browser. Essential cookies are genuinely useful: they keep you signed in and remember items in your shopping cart.",
      "Optional cookies—such as marketing or cross-site ad cookies—are used to measure campaigns or personalize ads across pages.",
    ],
    practicalExample:
      "When a cookie banner offers 'Essential Only' vs. 'Accept All', choosing 'Essential Only' keeps login and cart features working while declining optional marketing trackers.",
    illustrationType: "cookies",
    keyPoints: [
      "Not all cookies are trackers—essential cookies make logins and preferences work.",
      "Look for 'Reject Non-Essential' or 'Essential Only' on consent dialogs.",
    ],
    quiz: {
      question: "What happens if you choose 'Essential Only' on an honest cookie banner?",
      options: [
        "The website deletes your account",
        "Core login/security functions keep working while optional ad/analytics cookies stay off",
        "Your Wi-Fi disconnects",
      ],
      correctIndex: 1,
      explanation: "Essential cookies handle security and session state; optional marketing cookies are skipped.",
    },
    recommendedActions: ["act-ad-tracking"],
  },
  {
    id: "advertising-identifiers",
    title: "What Are Advertising Identifiers?",
    readingTime: "3 min",
    pillar: "UNDERSTAND",
    summary: "Resettable device IDs (IDFA / AAID) that connect app usage for ad measurement.",
    explanation: [
      "Mobile phones assign a resettable Advertising ID (IDFA on iOS, Advertising ID on Android) so apps can measure ad installs without reading your hardware serial number.",
      "Unlike hardware IDs, you can turn off tracking requests, reset, or delete your Advertising ID in OS privacy settings.",
    ],
    practicalExample:
      "When an app asks 'Ask App Not to Track', declining stops that app from reading your iOS IDFA to link your activity across other companies' apps.",
    illustrationType: "ad-id",
    keyPoints: [
      "Advertising IDs are resettable or deletable in phone settings.",
      "Turning off personalized ads limits cross-app ad profiling.",
    ],
    quiz: {
      question: "Can you reset or delete a mobile Advertising ID?",
      options: [
        "No, it is permanently burned into the screen",
        "Yes, inside iOS Tracking or Android Ads privacy settings",
        "Only by buying a new SIM card",
      ],
      correctIndex: 1,
      explanation: "Both iOS and Android include built-in user controls to deny or delete advertising identifiers.",
    },
    recommendedActions: ["act-ad-tracking"],
  },
  {
    id: "recommendation-systems",
    title: "How Recommendation Systems Work",
    readingTime: "3 min",
    pillar: "UNDERSTAND",
    summary: "How feeds rank content using watch time, likes, skips, and similar-user patterns.",
    explanation: [
      "Recommendation engines predict what will hold your attention next by looking at explicit signals (likes, follows) and implicit signals (how many seconds you paused on a clip or replayed it).",
      "Understanding these feedback loops helps you curate your feed deliberately and adjust history settings.",
    ],
    practicalExample:
      "Pausing 10 seconds to read arguments in comments tells the ranking model that topic keeps you engaged, even if you never tapped Like.",
    illustrationType: "recommender",
    keyPoints: [
      "Watch duration and pauses weigh heavily in modern feeds.",
      "Pausing watch history or using 'Not Interested' resets narrow loops.",
    ],
    quiz: {
      question: "Which signal do feed algorithms commonly use even if you never click Like?",
      options: [
        "Watch duration and re-watches",
        "Your phone battery color",
        "Your wallpaper image",
      ],
      correctIndex: 0,
      explanation: "Dwell time and watch completion are strong engagement signals in ranking systems.",
    },
    recommendedActions: ["act-old-accounts"],
  },
  {
    id: "how-data-breaches-work",
    title: "How Do Data Breaches Work?",
    readingTime: "4 min",
    pillar: "DISCOVER",
    summary: "What happens during an incident, why password reuse multiplies risk, and calm next steps.",
    explanation: [
      "A data breach occurs when unauthorized parties access or copy stored records from an organization's database—often via stolen staff credentials, misconfigured cloud storage, or software bugs.",
      "Crucially, an incident exposes only the fields that specific company stored. If you used a unique password there, other accounts stay isolated.",
    ],
    practicalExample:
      "If a hobby forum leaks emails and passwords, attackers run automated 'credential stuffing' scripts against email and banking logins—which fails completely when every site has a unique password and MFA.",
    illustrationType: "breach",
    keyPoints: [
      "A breach at Site A does not mean Site B was hacked—unless you reused the password.",
      "Unique passwords + MFA turn most breaches into minor password resets.",
    ],
    quiz: {
      question: "Why is password reuse the biggest risk after a minor website suffers a breach?",
      options: [
        "Attackers test leaked email/password pairs on your main email, social, and bank accounts",
        "Reused passwords slow down Wi-Fi",
        "Browsers delete bookmarks automatically",
      ],
      correctIndex: 0,
      explanation: "Credential stuffing relies on people reusing the exact same email and password across multiple services.",
    },
    recommendedActions: ["act-password-manager", "act-email-mfa"],
  },
  {
    id: "recognize-phishing",
    title: "How to Recognize Phishing",
    readingTime: "3 min",
    pillar: "PROTECT",
    summary: "Spotting urgency traps, lookalike domains, and credential-harvesting links.",
    explanation: [
      "Phishing uses deceptive messages—email, SMS, or DMs—designed to rush you into clicking a lookalike link or sharing a verification code.",
      "Look past the logo: check the actual domain name, unexpected urgency ('act in 30 minutes'), and whether the message pushes you to log in through a link rather than opening the official app.",
    ],
    practicalExample:
      "Instead of tapping 'Confirm your account' inside an unexpected email, open a new tab and type the official service address yourself.",
    illustrationType: "phishing",
    keyPoints: [
      "Artificial urgency is the #1 psychological trigger in phishing.",
      "Always verify the root domain—not just the display name.",
      "Navigate to official apps or bookmarks independently.",
    ],
    quiz: {
      question: "What is the safest way to check an urgent 'Account Suspended' email?",
      options: [
        "Click the button in the email quickly",
        "Open a fresh browser tab or the official app directly to check your account status",
        "Reply with your password so support can verify it",
      ],
      correctIndex: 1,
      explanation: "Going straight to the official app or typed URL bypasses fake login links completely.",
    },
    recommendedActions: ["act-online-safety-habits", "act-email-mfa"],
  },
  {
    id: "how-fake-profiles-operate",
    title: "How Fake Profiles Operate",
    readingTime: "3 min",
    pillar: "PROTECT",
    summary: "Cloned photos, subtle handle tweaks, new account ages, and off-platform escalation.",
    explanation: [
      "Impersonation accounts borrow publicly visible photos and bios from friends, creators, or support teams, changing a single underscore or adding '_backup01'.",
      "They typically establish quick trust or excitement (giveaways, fake emergencies) before asking for codes, money, or personal info.",
    ],
    practicalExample:
      "A 'friend's new account' messaging for a 6-digit SMS code is trying to steal YOUR login code, not recover theirs.",
    illustrationType: "fake-profile",
    keyPoints: [
      "Check account creation age and follower/following balance.",
      "Verify unusual requests from friends through a separate trusted channel.",
    ],
    quiz: {
      question: "Which clue is a strong warning sign of an impersonation account?",
      options: [
        "A 3-day-old account with '_official_help02' asking you to move to another chat app",
        "A verified friend calling you on their normal saved number",
        "A platform's official in-app Help Center",
      ],
      correctIndex: 0,
      explanation: "New accounts with extra suffixes pushing off-platform chats or urgent favors are classic impersonation clues.",
    },
    recommendedActions: ["act-online-safety-habits", "act-public-profile-audit"],
  },
  {
    id: "end-to-end-encryption",
    title: "What End-to-End Encryption Means",
    readingTime: "3 min",
    pillar: "UNDERSTAND",
    summary: "How E2EE protects message content in transit and on servers—and what metadata still exists.",
    explanation: [
      "In standard encryption (HTTPS/TLS), messages are encrypted between your device and the server, meaning the service provider can technically read or scan them on its servers.",
      "With end-to-end encryption (E2EE), only the sender's and recipient's devices hold the keys—the messaging server only routes scrambled data it cannot decrypt.",
    ],
    practicalExample:
      "Even with E2EE, basic routing metadata (who messaged whom and when) or unencrypted cloud backups may still exist depending on the app.",
    illustrationType: "e2ee",
    keyPoints: [
      "E2EE keeps message content unreadable to servers and intermediaries.",
      "Cloud backups or screenshots on a recipient's phone sit outside E2EE.",
    ],
    quiz: {
      question: "What does end-to-end encryption guarantee?",
      options: [
        "Nobody can ever take a screenshot on their phone",
        "Only the communicating devices hold the keys to decrypt message content",
        "Your phone battery lasts twice as long",
      ],
      correctIndex: 1,
      explanation: "E2EE prevents servers and network intermediaries from reading message contents, though device-level screenshots remain possible.",
    },
    recommendedActions: ["act-active-sessions"],
  },
  {
    id: "how-privacy-policies-work",
    title: "How Privacy Policies Work",
    readingTime: "3 min",
    pillar: "UNDERSTAND",
    summary: "Reading the 5 essential questions inside any long legal privacy notice.",
    explanation: [
      "Privacy policies are legal disclosures explaining what data a company collects, why it processes it, who it shares with, how long it retains records, and what rights you have.",
      "You don't need a law degree to read one: jump directly to Collection, Sharing/Partners, Retention, and Your Rights.",
    ],
    practicalExample:
      "Notice the difference between 'service providers who host our servers' (necessary infrastructure) vs. 'advertising partners' (commercial targeting).",
    illustrationType: "policy",
    keyPoints: [
      "Privacy policies describe legal boundaries and practices—not proof of a specific user's exposure.",
      "Always look for concrete opt-out links and deletion instructions.",
    ],
    quiz: {
      question: "Which phrase in a privacy policy usually refers to essential technical infrastructure?",
      options: [
        "Service providers acting on our behalf under confidentiality obligations",
        "Unrestricted third-party data monetization",
        "Public leaderboard publishing",
      ],
      correctIndex: 0,
      explanation: "Service providers/processors handle hosting, payments, or support under contract rather than selling profiles.",
    },
    recommendedActions: ["act-data-rights"],
  },
  {
    id: "social-engineering",
    title: "What Is Social Engineering?",
    readingTime: "3 min",
    pillar: "PROTECT",
    summary: "How attackers manipulate emotion—urgency, authority, fear, or excitement—instead of hacking code.",
    explanation: [
      "Social engineering targets human decision-making rather than technical software vulnerabilities. Attackers pretend to be authority figures, tech support, friends, or prize sponsors.",
      "Slowing down for 30 seconds breaks the spell of artificial urgency.",
    ],
    practicalExample:
      "A fake 'IT Support' message claiming your school account will be deleted in 15 minutes unless you confirm your password uses authority + fear.",
    illustrationType: "social-eng",
    keyPoints: [
      "Urgency, secrecy, and authority pressure are primary red flags.",
      "Real security teams give you official in-app paths rather than demanding passwords or codes.",
    ],
    quiz: {
      question: "Why do social engineers create tight 15-minute deadlines?",
      options: [
        "To prevent you from pausing to verify through an official channel",
        "Because internet routers expire every 15 minutes",
        "To improve encryption strength",
      ],
      correctIndex: 0,
      explanation: "Urgency pushes people to act on impulse before checking whether the request is real.",
    },
    recommendedActions: ["act-online-safety-habits"],
  },
  {
    id: "how-to-protect-personal-info",
    title: "How to Protect Personal Information",
    readingTime: "4 min",
    pillar: "PROTECT",
    summary: "A practical 4-layer privacy strategy: Minimize, Isolate, Lock Down, and Review.",
    explanation: [
      "Effective personal privacy doesn't require disappearing from the internet. It rests on four repeatable habits: minimize what you share publicly, isolate accounts with unique passwords/aliases, lock down email with MFA, and review app permissions periodically.",
    ],
    practicalExample:
      "Spending 15 minutes once a semester removing old OAuth logins, tightening location permissions, and verifying email MFA dramatically shrinks practical risk.",
    illustrationType: "protection",
    keyPoints: [
      "Minimize public bios and location tags.",
      "Isolate accounts with unique passwords.",
      "Protect your primary email with app MFA or passkeys.",
      "Review permissions and delete dormant accounts.",
    ],
    quiz: {
      question: "Which single account deserves app-based MFA and a unique password first?",
      options: [
        "Your primary email account, because it controls password resets for other services",
        "A one-time wallpaper website",
        "A local offline calculator app",
      ],
      correctIndex: 0,
      explanation: "Protecting your primary email blocks attackers from resetting passwords across your other services.",
    },
    recommendedActions: ["act-email-mfa", "act-password-manager", "act-location-sweep"],
  },
];
