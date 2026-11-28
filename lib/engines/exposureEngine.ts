import type {
  ExposureFinding,
  LumaUserState,
  ProtectionActionItem,
} from "@/types/luma";
import { PROTECTION_ACTIONS } from "@/lib/data/protection";
import { RADAR_CATEGORIES } from "@/lib/data/radar";

/**
 * Generates strictly honest, evidence-classified exposure findings from the user's
 * self-reported assessment state + real inspected websites + documented references.
 * Never fabricates real-world breaches, data broker sales, or scraped personal accounts.
 */
export function buildExposureFindings(state: LumaUserState): ExposureFinding[] {
  const today = state.profile.updatedAt.slice(0, 10) || "2026-11-27";
  const findings: ExposureFinding[] = [];

  // A. Public Information
  const socialAns = state.footprintAnswers["fp-social-reviewed"];
  const usernameAns = state.footprintAnswers["fp-username-reuse"];
  if (socialAns === "not_reviewed" || socialAns === "unsure" || !socialAns) {
    findings.push({
      id: "exp-public-profile",
      title: "Unreviewed public social profile visibility",
      category: "PUBLIC_INFORMATION",
      categoryLabel: "Public Information",
      description:
        socialAns
          ? "You indicated you have not reviewed your public profile visibility recently. Public bio fields, follower lists, and indexed pages may be visible to anyone."
          : "You have not yet completed your public social profile visibility check in Digital Footprint.",
      evidenceSource: "User self-assessment in Digital Footprint",
      evidenceType: socialAns ? "User-reported" : "Unknown",
      status: socialAns ? "POSSIBLE" : "UNKNOWN",
      confidence: socialAns ? "Moderate" : "Low",
      lastCheckedDate: today,
      limitations:
        "LUMA never scrapes your private social accounts. This status reflects your self-reported assessment rather than a live crawl.",
      recommendedAction:
        "Open an incognito window, search your handle, and trim sensitive bio fields.",
      actionHref: "/footprint",
      evidenceRecord: {
        id: "ev-public-1",
        sourceName: "LUMA Digital Footprint Assessment",
        sourceType: "User-provided information",
        dateChecked: today,
        findingSupported: "Public visibility review status reported by user.",
        excerpt: socialAns
          ? `User selected: "${socialAns}" for public social profile review.`
          : "No user response recorded yet for public social profile review.",
        verificationStatus: socialAns ? "POSSIBLE" : "UNKNOWN",
        confidence: socialAns ? "Moderate" : "Low",
        limitations: "Self-reported only; LUMA does not access external social accounts.",
      },
    });
  } else {
    findings.push({
      id: "exp-public-profile",
      title: "Public social profile visibility reviewed",
      category: "PUBLIC_INFORMATION",
      categoryLabel: "Public Information",
      description:
        "You reported reviewing your public social profile settings within the last 90 days.",
      evidenceSource: "User self-assessment in Digital Footprint",
      evidenceType: "User-reported",
      status: "CONFIRMED",
      confidence: "Moderate",
      lastCheckedDate: today,
      limitations:
        "Confirmed as self-reported completion; platform defaults can still change after updates.",
      recommendedAction: "Recheck bio and tag-approval settings quarterly.",
      actionHref: "/footprint",
      evidenceRecord: {
        id: "ev-public-1",
        sourceName: "LUMA Digital Footprint Assessment",
        sourceType: "User-provided information",
        dateChecked: today,
        findingSupported: "User confirmed recent public profile visibility check.",
        excerpt: `User selected: "${socialAns}".`,
        verificationStatus: "CONFIRMED",
        confidence: "Moderate",
        limitations: "Self-reported without automated external crawling.",
      },
    });
  }

  if (usernameAns === "widespread_reuse" || usernameAns === "some_reuse") {
    findings.push({
      id: "exp-username-correlation",
      title: "Cross-platform username correlation surface",
      category: "PUBLIC_INFORMATION",
      categoryLabel: "Public Information",
      description:
        "Using the same username across multiple public platforms makes separate accounts easier to connect via ordinary public search.",
      evidenceSource: "User self-assessment (Usernames & Handles)",
      evidenceType: "User-reported",
      status: "POSSIBLE",
      confidence: "Moderate",
      lastCheckedDate: today,
      limitations:
        "Sharing a handle does not prove accounts are linked in search indexes; it increases the likelihood of public correlation.",
      recommendedAction:
        "Use distinct handles between public creative spaces and private/gaming accounts.",
      actionHref: "/footprint",
      evidenceRecord: {
        id: "ev-username-1",
        sourceName: "LUMA Digital Footprint Assessment",
        sourceType: "User-provided information",
        dateChecked: today,
        findingSupported: "User reported reusing handles across platforms.",
        excerpt: `Handle reuse response: "${usernameAns}".`,
        verificationStatus: "POSSIBLE",
        confidence: "Moderate",
        limitations: "Does not inspect external search engines automatically.",
      },
    });
  }

  // B. Account & Service Information
  const mfaAns = state.footprintAnswers["fp-sec-mfa"];
  const permAns = state.footprintAnswers["fp-app-permissions"];
  findings.push({
    id: "exp-account-security",
    title:
      mfaAns === "unique_and_mfa"
        ? "Primary account security posture reported strong"
        : "Account password reuse or MFA status",
    category: "ACCOUNT_AND_SERVICE",
    categoryLabel: "Account & Service Info",
    description:
      mfaAns === "unique_and_mfa"
        ? "You reported using unique passwords and MFA on primary accounts, limiting credential-reuse exposure."
        : mfaAns
          ? "Reused passwords or missing MFA increase the impact if any single service experiences a security incident."
          : "Complete the Account Security self-check in Digital Footprint to evaluate your password and MFA habits.",
    evidenceSource: "User security self-check",
    evidenceType: mfaAns ? "User-reported" : "Unknown",
    status: mfaAns ? (mfaAns === "unique_and_mfa" ? "CONFIRMED" : "POSSIBLE") : "UNKNOWN",
    confidence: mfaAns ? "Moderate" : "Low",
    lastCheckedDate: today,
    limitations: "LUMA never asks for or verifies actual passwords or MFA tokens.",
    recommendedAction:
      mfaAns === "unique_and_mfa"
        ? "Verify offline backup recovery codes remain accessible."
        : "Enable app-based MFA on primary email and adopt unique passwords.",
    actionHref: "/protection",
    evidenceRecord: {
      id: "ev-account-1",
      sourceName: "LUMA Account Security Question",
      sourceType: "User-provided information",
      dateChecked: today,
      findingSupported: "Self-reported password uniqueness and MFA status.",
      excerpt: mfaAns
        ? `User reported security configuration: "${mfaAns}".`
        : "User has not completed the account security self-check yet.",
      verificationStatus: mfaAns
        ? mfaAns === "unique_and_mfa"
          ? "CONFIRMED"
          : "POSSIBLE"
        : "UNKNOWN",
      confidence: mfaAns ? "Moderate" : "Low",
      limitations: "Self-reported only; LUMA stores zero credentials.",
    },
  });

  if (permAns === "never" || permAns === "partial") {
    findings.push({
      id: "exp-app-permissions",
      title: "Unchecked device & connected app permissions",
      category: "ACCOUNT_AND_SERVICE",
      categoryLabel: "Account & Service Info",
      description:
        "Apps and OAuth connections that haven't been audited recently may retain access to location, contacts, or profile scopes.",
      evidenceSource: "User self-assessment (Application Permissions)",
      evidenceType: "User-reported",
      status: "POSSIBLE",
      confidence: "Moderate",
      lastCheckedDate: today,
      limitations:
        "Web apps cannot inspect your mobile OS permission table directly; you must verify inside device settings.",
      recommendedAction:
        "Audit iOS/Android Permission Manager and remove old OAuth connected apps.",
      actionHref: "/protection",
      evidenceRecord: {
        id: "ev-perm-1",
        sourceName: "LUMA Application Permissions Check",
        sourceType: "User-provided information",
        dateChecked: today,
        findingSupported: "User indicated partial or unreviewed app permissions.",
        excerpt: `App permission audit response: "${permAns}".`,
        verificationStatus: "POSSIBLE",
        confidence: "Moderate",
        limitations: "Browser sandboxing prevents LUMA from reading OS app lists.",
      },
    });
  }

  // C. Tracking & Advertising (live website inspections vs educational baseline)
  if (state.inspectedDomains.length > 0) {
    findings.push({
      id: "exp-live-websites",
      title: `Live HTTP/HTML inspection performed on ${state.inspectedDomains.length} website(s)`,
      category: "TRACKING_AND_ADVERTISING",
      categoryLabel: "Tracking & Advertising",
      description: `You ran live server-side HTTP and third-party resource inspections on: ${state.inspectedDomains.join(", ")}. Re-run any site in Data Connections or Data & Tracking to inspect headers and embedded third-party scripts.`,
      evidenceSource: "LUMA Live Website Inspector",
      evidenceType: "Observed in live HTTP/HTML",
      status: "CONFIRMED",
      confidence: "High",
      lastCheckedDate: today,
      limitations:
        "Inspects initial public HTTP headers and server HTML only; scripts loaded dynamically after JavaScript execution require browser inspection.",
      recommendedAction:
        "Compare third-party analytics/ad hosts on sites you visit and enable browser tracking protection.",
      actionHref: "/connections",
      evidenceRecord: {
        id: "ev-live-1",
        sourceName: "Live HTTPS GET Header & HTML Scanner",
        sourceType: "Live HTTP/HTML inspection",
        dateChecked: today,
        findingSupported: "Observed headers, Set-Cookie attributes, and third-party script domains.",
        excerpt: `Domains inspected: ${state.inspectedDomains.join(", ")}`,
        verificationStatus: "CONFIRMED",
        confidence: "High",
        limitations: "Reflects initial unauthenticated HTML response only.",
      },
    });
  } else {
    findings.push({
      id: "exp-tracking-advertising",
      title: "Cross-site tracking & advertising identifier awareness",
      category: "TRACKING_AND_ADVERTISING",
      categoryLabel: "Tracking & Advertising",
      description:
        "Many websites embed third-party analytics or ad scripts and rely on cookies or mobile ad IDs. Inspect any real website URL in Data Connections to observe its actual third-party domains.",
      evidenceSource: "Published browser & OS privacy documentation",
      evidenceType: "Educational reference",
      status: "EDUCATIONAL_EXAMPLE",
      confidence: "Illustrative",
      lastCheckedDate: today,
      limitations:
        "Actual tracking behavior differs by website, installed extensions, browser settings, and regional privacy law.",
      recommendedAction:
        "Inspect a real website URL in Data Connections, block third-party cookies, and reset your Advertising ID.",
      actionHref: "/connections",
      evidenceRecord: {
        id: "ev-track-1",
        sourceName: "Mozilla & EFF Tracking Protection Documentation",
        sourceUrl: "https://coveryourtracks.eff.org/",
        sourceType: "Reputable research organizations",
        dateChecked: today,
        findingSupported: "How third-party cookies, pixels, and device ad IDs operate.",
        excerpt:
          "Third-party trackers rely on shared embedded scripts, cookies, or mobile advertising identifiers unless blocked or opted out.",
        verificationStatus: "EDUCATIONAL_EXAMPLE",
        confidence: "Illustrative",
        limitations: "General web mechanism; inspect any real URL in Data Connections for live observations.",
      },
    });
  }

  // D. Data Sharing
  findings.push({
    id: "exp-data-sharing-distinction",
    title: "Service-provider sharing vs. third-party advertising sharing",
    category: "DATA_SHARING",
    categoryLabel: "Data Sharing",
    description:
      "Privacy policies distinguish sharing data with essential processors (cloud hosts, payment gateways) from sharing behavioral insights with advertising partners.",
    evidenceSource: "Privacy Policy & Regulatory Standards",
    evidenceType: "Policy-disclosed",
    status: "EDUCATIONAL_EXAMPLE",
    confidence: "High",
    lastCheckedDate: today,
    limitations:
      "A privacy policy disclosing partner categories does not prove your specific record was transferred to every partner listed.",
    recommendedAction:
      "Paste any real service's privacy policy or URL in Data & Tracking -> Understand Before You Agree.",
    actionHref: "/data-tracking",
    evidenceRecord: {
      id: "ev-share-1",
      sourceName: "Privacy Notice Structural Standard",
      sourceType: "Official privacy policies",
      dateChecked: today,
      findingSupported:
        "Policies separate essential operational processors from optional advertising or analytics disclosures.",
      excerpt:
        "Published notices separate essential operational processors from optional advertising or analytics disclosures.",
      verificationStatus: "EDUCATIONAL_EXAMPLE",
      confidence: "High",
      limitations: "Policy disclosures describe categories and legal bases, not per-user transfer logs.",
    },
  });

  // E. Data Brokers
  findings.push({
    id: "exp-data-brokers",
    title: "Commercial data broker ecosystem (verification required)",
    category: "DATA_BROKERS",
    categoryLabel: "Data Brokers",
    description:
      "Data brokers combine public records and commercial lists into marketing or lookup profiles. Whether a specific broker holds your details is UNKNOWN without direct verification.",
    evidenceSource: "Regulatory & consumer protection guidance",
    evidenceType: "Unknown",
    status: "UNKNOWN",
    confidence: "Low",
    lastCheckedDate: today,
    limitations:
      "LUMA never claims a specific company has sold your data without direct, reliable evidence.",
    recommendedAction:
      "Minimize public personal details and learn how opt-out/deletion requests work in Protection Center.",
    actionHref: "/protection",
    evidenceRecord: {
      id: "ev-broker-1",
      sourceName: "FTC & EDPB Consumer Privacy Guidance",
      sourceUrl: "https://consumer.ftc.gov/articles/how-protect-your-privacy-online",
      sourceType: "Regulatory publications",
      dateChecked: today,
      findingSupported: "Explains data broker collection mechanisms and evidence boundaries.",
      excerpt:
        "Establishing whether an individual appears in a specific broker database requires direct lookup or formal access request.",
      verificationStatus: "UNKNOWN",
      confidence: "Low",
      limitations: "No automated broker scraping is performed by LUMA.",
    },
  });

  // F. Data Breaches
  findings.push({
    id: "exp-data-breaches",
    title: "Real Breach Catalog & Email Lookup Layer",
    category: "DATA_BREACHES",
    categoryLabel: "Data Breaches",
    description:
      "Search real documented public service breaches via Have I Been Pwned's public breach catalog in Data & Tracking. Checking an individual email address requires explicit consent and an authorized server-side HIBP API key.",
    evidenceSource: "Have I Been Pwned Public Breach Catalog",
    evidenceType: "Independently verified",
    status: "UNKNOWN",
    confidence: "High",
    lastCheckedDate: today,
    limitations:
      "An email or domain appearing in a breach record establishes only what that specific incident reported—never that unrelated accounts were compromised.",
    recommendedAction:
      "Search real services you use in Data & Tracking -> Breach Awareness Center and enable unique passwords + MFA.",
    actionHref: "/data-tracking#breach-center",
    evidenceRecord: {
      id: "ev-breach-1",
      sourceName: "Have I Been Pwned Public Breaches API",
      sourceUrl: "https://haveibeenpwned.com/api/v3/breaches",
      sourceType: "Authorized breach notification services",
      dateChecked: today,
      findingSupported: "Explains consent, real service breach catalog lookup, and API requirements.",
      excerpt: "Public catalog verifies real documented incidents by domain without exposing personal emails.",
      verificationStatus: "UNKNOWN",
      confidence: "High",
      limitations: "Personal email lookup requires HIBP_API_KEY configured server-side.",
    },
  });

  return findings;
}

export interface RadarSummary {
  answeredCount: number;
  totalQuestions: number;
  completionPercent: number;
  readinessIndex: number;
  formulaDescription: string;
  categoryBreakdown: {
    categoryId: string;
    title: string;
    answered: number;
    total: number;
    scorePercent: number;
  }[];
}

export function calculateRadarSummary(state: LumaUserState): RadarSummary {
  let totalQuestions = 0;
  let answeredCount = 0;
  let weightedSum = 0;

  const categoryBreakdown = RADAR_CATEGORIES.map((cat) => {
    let catAnswered = 0;
    let catWeight = 0;
    cat.questions.forEach((q) => {
      totalQuestions += 1;
      const ans = state.radarAnswers[q.id];
      if (ans) {
        answeredCount += 1;
        catAnswered += 1;
        const opt = q.options.find((o) => o.value === ans);
        const w = opt ? opt.weight : 0;
        weightedSum += w;
        catWeight += w;
      }
    });
    const scorePercent =
      catAnswered > 0 ? Math.round((catWeight / catAnswered) * 100) : 0;
    return {
      categoryId: cat.id,
      title: cat.title,
      answered: catAnswered,
      total: cat.questions.length,
      scorePercent,
    };
  });

  const completionPercent =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
  const readinessIndex =
    answeredCount > 0 ? Math.round((weightedSum / answeredCount) * 100) : 0;

  return {
    answeredCount,
    totalQuestions,
    completionPercent,
    readinessIndex,
    formulaDescription:
      "Readiness Index = average weight across your answered questions (Yes = 1.0, Partial = 0.55–0.60, Unsure = 0.20–0.25, No = 0.10–0.15). Completion % = answered questions / total questions. Educational self-reflection indicator only.",
    categoryBreakdown,
  };
}

export interface PersonalizedRecommendation {
  action: ProtectionActionItem;
  whyGenerated: string;
  priorityScore: number;
}

export function generatePersonalizedRecommendations(
  state: LumaUserState
): PersonalizedRecommendation[] {
  const results: PersonalizedRecommendation[] = [];

  for (const action of PROTECTION_ACTIONS) {
    const isCompleted = state.completedProtectionActions.includes(action.id);
    if (isCompleted) continue;

    let priorityScore =
      action.importance === "Essential" ? 30 : action.importance === "Recommended" ? 20 : 10;
    let whyGenerated = `Recommended under ${action.categoryLabel} (${action.importance.toLowerCase()} privacy baseline).`;

    if (
      action.id === "act-location-sweep" &&
      (state.footprintAnswers["fp-location-know"] === "no_idea" ||
        state.footprintAnswers["fp-location-know"] === "some_unknown" ||
        state.radarAnswers["rad-loc-1"] === "no" ||
        state.radarAnswers["rad-loc-1"] === "partial")
    ) {
      priorityScore += 45;
      whyGenerated =
        "You indicated you have not reviewed all applications that can access your location. Start by checking which apps hold precise or background location access.";
    } else if (
      action.id === "act-app-permissions" &&
      (state.footprintAnswers["fp-app-permissions"] === "never" ||
        state.footprintAnswers["fp-app-permissions"] === "partial" ||
        state.radarAnswers["rad-app-2"] === "no")
    ) {
      priorityScore += 42;
      whyGenerated =
        "You indicated you have not recently audited app or OAuth permissions. Removing unused connections reduces background access.";
    } else if (
      (action.id === "act-email-mfa" || action.id === "act-password-manager") &&
      (state.footprintAnswers["fp-sec-mfa"] === "reused_no_mfa" ||
        state.footprintAnswers["fp-sec-mfa"] === "mfa_only" ||
        state.radarAnswers["rad-sec-1"] === "no" ||
        state.radarAnswers["rad-sec-1"] === "partial" ||
        state.radarAnswers["rad-sec-2"] === "no")
    ) {
      priorityScore += 50;
      whyGenerated =
        "Generated from your Account Security answers indicating reused passwords or missing MFA on primary accounts.";
    } else if (
      action.id === "act-public-profile-audit" &&
      (state.footprintAnswers["fp-social-reviewed"] === "not_reviewed" ||
        state.radarAnswers["rad-vis-2"] === "no")
    ) {
      priorityScore += 38;
      whyGenerated =
        "Generated because your public profile visibility or bio details were marked as unreviewed.";
    } else if (
      action.id === "act-ad-tracking" &&
      (state.footprintAnswers["fp-ad-id"] === "default" ||
        state.radarAnswers["rad-adv-1"] === "no" ||
        state.radarAnswers["rad-trk-1"] === "no")
    ) {
      priorityScore += 34;
      whyGenerated =
        "Generated because personalized ad tracking or non-essential cookies are currently left at defaults.";
    } else if (
      action.id === "act-old-accounts" &&
      (state.footprintAnswers["fp-shopping-guest"] === "many_accounts" ||
        state.radarAnswers["rad-ret-1"] === "no")
    ) {
      priorityScore += 32;
      whyGenerated =
        "Generated because you noted dormant shopping or web accounts that remain open.";
    } else if (
      state.profile.goals.some((g) => g.toLowerCase().includes("breach")) &&
      action.triggerTags.includes("breach_awareness")
    ) {
      priorityScore += 22;
      whyGenerated =
        "Prioritized based on your selected onboarding goal: learning how to reduce data-breach impact.";
    }

    results.push({ action, whyGenerated, priorityScore });
  }

  return results.sort((a, b) => b.priorityScore - a.priorityScore);
}
