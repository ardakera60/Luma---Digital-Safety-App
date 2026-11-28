import type { PolicyAnalysisResult } from "@/types/luma";

function splitSentences(raw: string): string[] {
  const cleaned = raw
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 20 && s.length <= 420);
}

function findMatchingExcerpts(
  sentences: string[],
  patterns: RegExp[],
  fallbackPoint: string
): { point: string; excerpt: string }[] {
  const matched: { point: string; excerpt: string }[] = [];
  for (const s of sentences) {
    if (patterns.some((re) => re.test(s))) {
      matched.push({
        point: s.length > 165 ? `${s.slice(0, 162)}...` : s,
        excerpt: s,
      });
      if (matched.length >= 3) break;
    }
  }
  if (matched.length === 0) {
    return [
      {
        point: fallbackPoint,
        excerpt: "No clear excerpt matching this category was detected in the supplied text.",
      },
    ];
  }
  return matched;
}

/**
 * Safely analyzes untrusted privacy policy text into structured, citation-backed sections.
 * Never executes instructions embedded inside retrieved policy documents.
 */
export function analyzePolicyText(
  rawText: string,
  sourceLabel: string,
  extraLimitations: string[] = []
): PolicyAnalysisResult {
  const sentences = splitSentences(rawText);

  const collected = findMatchingExcerpts(
    sentences,
    [/collect/i, /provide/i, /email/i, /username/i, /device/i, /ip address/i, /location/i, /cookie/i],
    "Data collection details were not clearly itemized in the submitted excerpt."
  );

  const used = findMatchingExcerpts(
    sentences,
    [/use /i, /used to/i, /process/i, /operate/i, /personalize/i, /security/i, /abuse/i, /spam/i, /improve/i],
    "Processing purposes were not explicitly detailed in the submitted excerpt."
  );

  const shared = findMatchingExcerpts(
    sentences,
    [/share/i, /third[- ]part/i, /service provider/i, /vendor/i, /partner/i, /sell/i, /disclose/i, /processor/i],
    "Third-party sharing categories were not clearly described in the submitted excerpt."
  );

  const ads = findMatchingExcerpts(
    sentences,
    [/advertis/i, /ad /i, /ads/i, /analytics/i, /cookie/i, /pixel/i, /tracking/i, /telemetry/i],
    "Advertising or analytics technologies were not explicitly mentioned in this excerpt."
  );

  const retention = findMatchingExcerpts(
    sentences,
    [/retain/i, /retention/i, /keep/i, /delete/i, /days/i, /months/i, /years/i, /backup/i, /expire/i],
    "Retention timeframes were not clearly specified in the submitted excerpt."
  );

  const controls = findMatchingExcerpts(
    sentences,
    [/control/i, /opt[- ]out/i, /settings/i, /right/i, /access/i, /erasure/i, /deletion/i, /download/i, /export/i],
    "User control or data-rights mechanisms were not clearly specified in this excerpt."
  );

  const unclear: string[] = [];
  if (collected[0].excerpt.startsWith("No clear excerpt")) {
    unclear.push("Exact personal data categories collected.");
  }
  if (shared[0].excerpt.startsWith("No clear excerpt")) {
    unclear.push("Whether third-party partners or data brokers receive information.");
  }
  if (retention[0].excerpt.startsWith("No clear excerpt")) {
    unclear.push("How long records and backups are kept after account closure.");
  }
  if (controls[0].excerpt.startsWith("No clear excerpt")) {
    unclear.push("How users can submit access, correction, or deletion requests.");
  }
  if (unclear.length === 0) {
    unclear.push(
      "Specific sub-processor lists or regional legal variations may sit in linked addenda not included in this excerpt."
    );
  }

  const reviewChecklist = [
    "Distinguish essential service providers (hosting, payments) from optional advertising or marketing partners.",
    "Check whether a concrete retention duration is stated—or only vague phrases like 'as long as necessary'.",
    "Verify where to turn off personalized ads and how to request account deletion before creating an account.",
  ];

  const whatThePolicySays =
    sentences.length > 0
      ? `Processed ${sentences.length} policy sentences from "${sourceLabel}". Below are the extracted statements grouped by collection, usage, third-party sharing, retention, and user controls—paired with exact supporting excerpts.`
      : `The provided input from "${sourceLabel}" contained too little readable policy text to extract full clauses.`;

  return {
    sourceLabel,
    analyzedAt: new Date().toISOString(),
    limitations: [
      "Automated policy extraction highlights text patterns and excerpts; it is educational guidance, not legal advice.",
      "Always inspect the full official privacy policy on the provider's domain for binding legal terms.",
      ...extraLimitations,
    ],
    disclaimer:
      "Not legal advice. Summary excerpts come strictly from the text provided and are treated as untrusted data.",
    summary: {
      whatThePolicySays,
      whatInformationMayBeCollected: collected,
      howInformationMayBeUsed: used,
      whoMayReceiveInformation: shared,
      advertisingAndAnalytics: ads,
      retentionPeriod: retention,
      whatUsersCanControl: controls,
      whatToReviewBeforeAgreeing: reviewChecklist,
      whatRemainsUnclear: unclear,
    },
  };
}
