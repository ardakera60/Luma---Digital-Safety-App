import type { AudienceMode } from "@/types/luma";

export interface GuideAnswer {
  reply: string;
  factVsGeneral: "Verified platform behavior" | "General educational explanation" | "Safety guardrail";
  relatedRoute?: { label: string; href: string };
  limitations: string;
  usedOfflineFallback: boolean;
}

const SENSITIVE_REQUEST_PATTERNS = [
  /password/i,
  /recovery code/i,
  /2fa code/i,
  /otp/i,
  /scrape .*profile/i,
  /hack /i,
  /dox/i,
  /bypass/i,
];

interface TopicEntry {
  keywords: RegExp[];
  standard: string;
  teen: string;
  route: { label: string; href: string };
}

const EDUCATIONAL_KB: TopicEntry[] = [
  {
    keywords: [/data broker/i, /broker/i, /sell.*data/i],
    standard:
      "Data brokers are organizations that aggregate information from public records, commercial lists, and licensed feeds into consumer or marketing profiles. Important distinction: a privacy policy mentioning 'analytics or marketing partners' does not prove a specific broker holds or sold your personal record. To verify, look for formal access/deletion portals or regional opt-out registries.",
    teen:
      "Data brokers are companies that gather public details and store/app lists from different places to build marketing profiles. Just because an app has a privacy policy doesn't automatically prove a specific broker bought your data—real evidence requires checking official disclosures or submitting a data request.",
    route: { label: "Explore Exposure Intelligence", href: "/exposure" },
  },
  {
    keywords: [/footprint/i, /public profile/i, /username/i],
    standard:
      "Your digital footprint includes active traces you share deliberately (bios, photos, public comments) and passive logs generated automatically (IP routing, device headers, session events). Auditing your profiles in a logged-out browser and separating usernames across contexts shrinks unwanted linking.",
    teen:
      "Your digital footprint is everything you post (like bios, photos, and usernames) plus behind-the-scenes logs apps record when you visit. Searching your own handle in a private browser tab is an easy way to see what strangers can find.",
    route: { label: "Open Your Digital Footprint", href: "/footprint" },
  },
  {
    keywords: [/cookie/i, /pixel/i, /tracking/i, /cross-site/i],
    standard:
      "Cookies are small files stored by websites. Essential cookies keep logins and carts working; optional third-party cookies and pixels allow ad or analytics vendors to recognize visits across multiple websites. Choosing 'Essential Only' and blocking third-party cookies limits cross-site tracking.",
    teen:
      "Cookies aren't all bad—essential cookies keep you logged in. It's the optional 'marketing' cookies and tiny tracking pixels that follow your browser across different sites. Clicking 'Essential Only' or blocking third-party cookies cuts that down.",
    route: { label: "Open Data & Tracking", href: "/data-tracking" },
  },
  {
    keywords: [/ad/i, /advertis/i, /idfa/i, /aaid/i, /profile/i],
    standard:
      "Advertising profiles group interests based on searches, app usage, and resettable device Advertising IDs (IDFA on iOS, AAID on Android). You can limit this by turning off personalized ads in OS settings and deleting or resetting your device ad ID.",
    teen:
      "Apps and ad networks use interest categories and a resettable Advertising ID on your phone to guess which ads you'll tap. You can turn off tracking requests on iOS or delete your Advertising ID on Android in privacy settings.",
    route: { label: "Open Protection Center", href: "/protection" },
  },
  {
    keywords: [/breach/i, /leak/i, /hacked/i, /pwned/i],
    standard:
      "A data breach occurs when unauthorized parties copy records from a company database. Crucially, a breach report showing an email appeared in an incident proves only what that company exposed—not that unrelated accounts or private messages were leaked. Unique passwords per site and app-based MFA contain the damage.",
    teen:
      "If a website has a data breach, only the info that site stored is affected—unless you reused the same password elsewhere! That's why unique passwords + MFA on your main email matter most.",
    route: { label: "Breach Awareness Center", href: "/data-tracking#breach-center" },
  },
  {
    keywords: [/policy/i, /terms/i, /agree/i, /sharing/i, /gdpr/i, /rights/i],
    standard:
      "Privacy policies explain what data is collected, why, who receives it (distinguishing essential cloud/payment processors from ad partners), retention periods, and user rights like GDPR access or deletion. Note that AI or automated summaries are educational aids, never legal advice.",
    teen:
      "When reading a privacy policy, jump straight to four things: what they collect, who they share it with (essential hosting vs. advertisers), how long they keep it, and how to delete your account.",
    route: { label: "Try Understand Before You Agree", href: "/data-tracking" },
  },
  {
    keywords: [/fake/i, /phishing/i, /scam/i, /impersonat/i, /dm/i, /link/i],
    standard:
      "Suspicious profiles and phishing messages commonly rely on urgency ('act in 20 minutes'), subtle handle misspellings, requests for 6-digit login codes, or off-platform links. Always verify through an independent official app or known friend contact.",
    teen:
      "Fake accounts and scams try to rush you with countdowns, fake giveaways, or 'friend backup' accounts asking for a 6-digit text code. Never share login codes—always double-check directly with the real person or official page.",
    route: { label: "Try Profile Reality Check", href: "/profile-check" },
  },
];

export function answerGuideQuestion(
  question: string,
  audienceMode: AudienceMode
): GuideAnswer {
  const q = question.trim();

  if (
    SENSITIVE_REQUEST_PATTERNS.some((re) => re.test(q)) &&
    (/my password/i.test(q) ||
      /enter .*password/i.test(q) ||
      /give .*code/i.test(q) ||
      /scrape/i.test(q) ||
      /bypass/i.test(q) ||
      /hack/i.test(q))
  ) {
    return {
      reply:
        "LUMA Guide cannot collect passwords, recovery codes, or scrape private profiles, and cannot bypass security controls. If you want to protect an account, use your official provider's Security settings to rotate passwords and enable app-based MFA.",
      factVsGeneral: "Safety guardrail",
      relatedRoute: { label: "Go to Protection Center", href: "/protection" },
      limitations: "Security and privacy guardrails prevent handling credentials or private account access.",
      usedOfflineFallback: true,
    };
  }

  for (const entry of EDUCATIONAL_KB) {
    if (entry.keywords.some((re) => re.test(q))) {
      return {
        reply: audienceMode === "teen" ? entry.teen : entry.standard,
        factVsGeneral: "General educational explanation",
        relatedRoute: entry.route,
        limitations:
          "General educational guidance only; not legal advice and not a live scan of external accounts.",
        usedOfflineFallback: true,
      };
    }
  }

  return {
    reply:
      audienceMode === "teen"
        ? "Great question! LUMA helps you answer three big things: what info might be public, how apps and trackers connect data, and practical steps to stay safe. Try asking about cookies, data brokers, privacy policies, fake profiles, or data breaches—or explore the modules on the left."
        : "LUMA Guide provides plain-language explanations about digital footprints, cookies, advertising identifiers, data brokers, privacy policies, data breaches, and online safety. I distinguish verified policy disclosures from general educational explanations and never scan private accounts. Ask about any of those topics or jump into a module below.",
    factVsGeneral: "General educational explanation",
    relatedRoute: { label: "Open Learning Center", href: "/learning" },
    limitations:
      "Offline educational knowledge base active. For legal determinations or account disputes, consult official platform documentation or a qualified advisor.",
    usedOfflineFallback: true,
  };
}
