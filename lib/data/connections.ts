import type { DataConnectionScenario } from "@/types/luma";

export interface RealWebsiteSuggestion {
  label: string;
  url: string;
  privacyUrl: string;
  category: string;
}

export const REAL_WEBSITE_SUGGESTIONS: RealWebsiteSuggestion[] = [
  {
    label: "mozilla.org",
    url: "https://www.mozilla.org",
    privacyUrl: "https://www.mozilla.org/en-US/privacy/websites/",
    category: "Browser & Privacy Org",
  },
  {
    label: "signal.org",
    url: "https://signal.org",
    privacyUrl: "https://signal.org/legal/",
    category: "Encrypted Messaging",
  },
  {
    label: "proton.me",
    url: "https://proton.me",
    privacyUrl: "https://proton.me/legal/privacy",
    category: "Encrypted Email",
  },
  {
    label: "github.com",
    url: "https://github.com",
    privacyUrl: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
    category: "Developer Platform",
  },
  {
    label: "wikipedia.org",
    url: "https://www.wikipedia.org",
    privacyUrl: "https://foundation.wikimedia.org/wiki/Policy:Privacy_policy",
    category: "Public Encyclopedia",
  },
  {
    label: "eff.org",
    url: "https://www.eff.org",
    privacyUrl: "https://www.eff.org/policy",
    category: "Digital Rights Nonprofit",
  },
];

export const DATA_CONNECTION_SCENARIOS: DataConnectionScenario[] = [
  {
    id: "social-ecosystem",
    title: "Social Platform & Ad-Supported Architecture",
    subtitle: "Educational reference showing how first-party apps connect to infrastructure, analytics, and ad tech.",
    disclaimer:
      "General architectural reference. Enter any real website URL above to inspect its actual live HTTP headers, third-party script hosts, and privacy policy links.",
    nodes: [
      { id: "user", label: "You (Browser / App)", role: "Sends requests & interacts", x: 90, y: 170, kind: "user" },
      { id: "social", label: "First-Party Platform", role: "Service you visit directly", x: 300, y: 170, kind: "platform" },
      { id: "cloud", label: "Cloud & CDN Host", role: "Infrastructure processor", x: 520, y: 70, kind: "processor" },
      { id: "analytics", label: "Analytics Provider", role: "Crash & performance telemetry", x: 520, y: 170, kind: "analytics" },
      { id: "adtech", label: "Ad Tech Partners", role: "Ad measurement & targeting", x: 520, y: 270, kind: "advertising" },
      { id: "advertiser", label: "Brand Advertisers", role: "Aggregated campaign insights", x: 740, y: 270, kind: "service" },
    ],
    edges: [
      {
        id: "user-social",
        from: "user",
        to: "social",
        label: "Profile, posts & HTTP headers",
        whatOrganizationDoes:
          "Operates the service, delivers content, prevents abuse, and enforces your privacy settings.",
        dataCategories: ["Account info", "Posts & clicks", "IP & browser headers"],
        processingPurpose: "Core service delivery and security.",
        disclosedInPolicy: "Yes",
        officialDocumentationSource: "Published platform privacy notice",
        whatRemainsUnknown: "Exact internal log lifetimes vary by provider unless specified.",
        evidenceLabel: "Educational illustration",
      },
      {
        id: "social-cloud",
        from: "social",
        to: "cloud",
        label: "Content delivery & security",
        whatOrganizationDoes:
          "Hosts servers, caches media via CDNs, and blocks DDoS traffic under processor contracts.",
        dataCategories: ["Encrypted payloads", "Network routing IP"],
        processingPurpose: "Uptime, speed, and security.",
        disclosedInPolicy: "Yes",
        officialDocumentationSource: "Service Providers / Subprocessors section",
        whatRemainsUnknown: "Exact data-center region routing unless published.",
        evidenceLabel: "Educational illustration",
      },
      {
        id: "social-analytics",
        from: "social",
        to: "analytics",
        label: "Performance & crash tags",
        whatOrganizationDoes:
          "Measures page latency, errors, and feature usage.",
        dataCategories: ["Pseudonymous session tokens", "Device/OS version"],
        processingPurpose: "Debugging and product reliability.",
        disclosedInPolicy: "Partially",
        officialDocumentationSource: "Cookie & Analytics Disclosure",
        whatRemainsUnknown: "Whether analytics IDs are isolated from advertising segments.",
        evidenceLabel: "Educational illustration",
      },
      {
        id: "social-adtech",
        from: "social",
        to: "adtech",
        label: "Ad attribution & segments",
        whatOrganizationDoes:
          "Matches sponsored placements and measures conversions where allowed by consent settings.",
        dataCategories: ["Interest cohorts", "Ad clicks", "Device ad ID (if permitted)"],
        processingPurpose: "Ad delivery and campaign measurement.",
        disclosedInPolicy: "Yes",
        officialDocumentationSource: "Advertising Preferences & Cookie Notice",
        whatRemainsUnknown: "Which downstream partners participate in real-time auctions.",
        evidenceLabel: "Educational illustration",
      },
      {
        id: "adtech-advertiser",
        from: "adtech",
        to: "advertiser",
        label: "Aggregated campaign reports",
        whatOrganizationDoes:
          "Reports impressions, clicks, and broad audience performance back to advertisers.",
        dataCategories: ["Aggregated counts", "Broad demographic cohorts"],
        processingPurpose: "Ad campaign reporting.",
        disclosedInPolicy: "Yes",
        officialDocumentationSource: "Advertiser Help Documentation",
        whatRemainsUnknown: "Minimum aggregation thresholds differ across ad networks.",
        evidenceLabel: "Educational illustration",
      },
    ],
  },
  {
    id: "commerce-checkout",
    title: "Online Shopping & Checkout Flow",
    subtitle: "Educational reference separating necessary payment/shipping partners from optional marketing.",
    disclaimer:
      "General checkout flow illustration. Use the Live Website Inspector above to examine real domains.",
    nodes: [
      { id: "user", label: "You (Shopper)", role: "Places order & delivery details", x: 90, y: 170, kind: "user" },
      { id: "store", label: "Online Storefront", role: "Merchant website", x: 300, y: 170, kind: "platform" },
      { id: "payment", label: "Payment Processor", role: "Authorizes payment & fraud checks", x: 520, y: 80, kind: "processor" },
      { id: "carrier", label: "Shipping Carrier", role: "Delivers physical package", x: 520, y: 170, kind: "service" },
      { id: "retail-analytics", label: "Email & Marketing", role: "Receipts & optional promos", x: 520, y: 265, kind: "analytics" },
    ],
    edges: [
      {
        id: "user-store",
        from: "user",
        to: "store",
        label: "Cart & order address",
        whatOrganizationDoes: "Processes your order, manages inventory, and handles returns.",
        dataCategories: ["Name & delivery address", "Items ordered", "Receipt email"],
        processingPurpose: "Fulfilling your purchase.",
        disclosedInPolicy: "Yes",
        officialDocumentationSource: "Merchant Privacy Policy",
        whatRemainsUnknown: "Inactive customer retention duration unless stated.",
        evidenceLabel: "Educational illustration",
      },
      {
        id: "store-payment",
        from: "store",
        to: "payment",
        label: "Tokenized card authorization",
        whatOrganizationDoes: "Processes card/wallet payment securely under PCI standards.",
        dataCategories: ["Tokenized payment method", "Billing zip", "Amount"],
        processingPurpose: "Payment execution and fraud screening.",
        disclosedInPolicy: "Yes",
        officialDocumentationSource: "Checkout Payment Terms",
        whatRemainsUnknown: "Whether a reusable payment token is saved if you opt in.",
        evidenceLabel: "Educational illustration",
      },
      {
        id: "store-carrier",
        from: "store",
        to: "carrier",
        label: "Shipping label & tracking",
        whatOrganizationDoes: "Transports parcel to destination.",
        dataCategories: ["Recipient name", "Street address", "Tracking ID"],
        processingPurpose: "Delivery fulfillment.",
        disclosedInPolicy: "Yes",
        officialDocumentationSource: "Fulfillment Policy",
        whatRemainsUnknown: "Local carrier retention rules.",
        evidenceLabel: "Educational illustration",
      },
      {
        id: "store-marketing",
        from: "store",
        to: "retail-analytics",
        label: "Order updates & promos",
        whatOrganizationDoes: "Sends receipts and optional newsletters.",
        dataCategories: ["Email address", "Purchase category"],
        processingPurpose: "Transactional alerts and opt-in marketing.",
        disclosedInPolicy: "Partially",
        officialDocumentationSource: "Marketing Preference Center",
        whatRemainsUnknown: "Whether checkout analytics tags run unless cookies were rejected.",
        evidenceLabel: "Educational illustration",
      },
    ],
  },
];
