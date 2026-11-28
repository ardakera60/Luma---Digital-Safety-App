"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Cookie,
  FileSearch,
  Globe,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useLuma } from "@/hooks/useLuma";
import { REAL_WEBSITE_SUGGESTIONS } from "@/lib/data/connections";
import type { PolicyAnalysisResult } from "@/types/luma";

function DataTrackingContent() {
  const searchParams = useSearchParams();
  const { state, t } = useLuma();
  void state; // locale-aware strings future use

  const initialPolicyUrl = searchParams.get("policyUrl") || "";
  const [policyMode, setPolicyMode] = useState<"url" | "text">(
    initialPolicyUrl ? "url" : "url"
  );
  const [policyUrl, setPolicyUrl] = useState(initialPolicyUrl);
  const [policyText, setPolicyText] = useState("");
  const [policyLoading, setPolicyLoading] = useState(false);
  const [policyError, setPolicyError] = useState<string | null>(null);
  const [policyResult, setPolicyResult] = useState<PolicyAnalysisResult | null>(null);

  const analyzeUrl = useCallback(async (targetUrl: string) => {
    setPolicyError(null);
    setPolicyLoading(true);
    try {
      const res = await fetch("/api/analyze-policy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "url",
          policyUrl: targetUrl,
        }),
      });
      const data = (await res.json()) as {
        result?: PolicyAnalysisResult;
        error?: string;
      };
      if (!res.ok || !data.result) {
        setPolicyError(data.error || "Could not analyze that policy URL.");
      } else {
        setPolicyResult(data.result);
      }
    } catch {
      setPolicyError("Network error communicating with policy analyzer.");
    } finally {
      setPolicyLoading(false);
    }
  }, []);

  useEffect(() => {
    const paramUrl = searchParams.get("policyUrl");
    if (!paramUrl) return;
    let active = true;
    queueMicrotask(() => {
      if (active) void analyzeUrl(paramUrl);
    });
    return () => {
      active = false;
    };
  }, [analyzeUrl, searchParams]);

  async function handlePolicySubmit(e: React.FormEvent) {
    e.preventDefault();
    if (policyMode === "url") {
      await analyzeUrl(policyUrl);
      return;
    }

    setPolicyError(null);
    setPolicyLoading(true);
    try {
      const res = await fetch("/api/analyze-policy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "text",
          policyText,
        }),
      });
      const data = (await res.json()) as {
        result?: PolicyAnalysisResult;
        error?: string;
      };
      if (!res.ok || !data.result) {
        setPolicyError(data.error || "Could not analyze that policy text.");
      } else {
        setPolicyResult(data.result);
      }
    } catch {
      setPolicyError("Network error communicating with policy analyzer.");
    } finally {
      setPolicyLoading(false);
    }
  }

  return (
    <div className="space-y-10">
      {/* PRIVACY POLICY EXPLAINER ("Understand Before You Agree") */}
      <section className="luma-card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--color-luma-blue)]">
              {t.pages.dataTracking.policyKicker}
            </p>
            <h2 className="mt-1 text-2xl font-normal">{t.pages.dataTracking.policyTitle}</h2>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)] max-w-2xl">
              {t.pages.dataTracking.policySubtitle}
            </p>
          </div>
          <span className="rounded-full border border-[var(--color-border-hairline)] px-3 py-1 font-mono text-[10px] uppercase text-[var(--color-steel)]">
            {t.pages.dataTracking.notLegalAdvice}
          </span>
        </div>

        <form onSubmit={handlePolicySubmit} className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPolicyMode("url")}
              className={`rounded-[8px] border px-4 py-2 text-xs transition-colors ${
                policyMode === "url"
                  ? "border-[var(--color-almost-white)] bg-[var(--color-almost-white)] text-[var(--color-near-black)] font-medium"
                  : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
              }`}
            >
              {t.pages.dataTracking.fetchUrl}
            </button>
            <button
              type="button"
              onClick={() => setPolicyMode("text")}
              className={`rounded-[8px] border px-4 py-2 text-xs transition-colors ${
                policyMode === "text"
                  ? "border-[var(--color-almost-white)] bg-[var(--color-almost-white)] text-[var(--color-near-black)] font-medium"
                  : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
              }`}
            >
              {t.pages.dataTracking.pasteText}
            </button>
          </div>

          {policyMode === "url" ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] px-3.5 py-2.5 focus-within:border-[var(--color-signal-violet)]">
                <Globe className="h-4 w-4 text-[var(--color-luma-cyan)]" />
                <input
                  type="url"
                  required
                  value={policyUrl}
                  onChange={(e) => setPolicyUrl(e.target.value)}
                  placeholder="https://www.mozilla.org/en-US/privacy/websites/"
                  className="flex-1 bg-transparent text-sm text-[var(--color-almost-white)] placeholder:text-[var(--color-steel)] focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono text-[10px] uppercase text-[var(--color-steel)]">
                  {t.pages.dataTracking.realUrlsLabel}
                </span>
                {REAL_WEBSITE_SUGGESTIONS.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setPolicyUrl(s.privacyUrl);
                      void analyzeUrl(s.privacyUrl);
                    }}
                    className="rounded-full border border-[var(--color-border-hairline)] px-3 py-1 text-[11px] text-[var(--color-text-secondary)] hover:border-[var(--color-luma-blue)] hover:text-[var(--color-almost-white)]"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <textarea
              rows={6}
              value={policyText}
              onChange={(e) => setPolicyText(e.target.value)}
              placeholder="Paste public privacy policy or cookie notice text here (at least 40 characters)..."
              className="w-full rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 text-sm text-[var(--color-almost-white)] placeholder:text-[var(--color-steel)] focus:border-[var(--color-luma-blue)] focus:outline-none"
            />
          )}

          {policyError && (
            <div className="flex items-start gap-2 rounded-[10px] border border-[rgba(219,113,128,0.4)] bg-[rgba(219,113,128,0.1)] p-3.5 text-xs text-[var(--color-luma-critical)]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{policyError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={policyLoading}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-signal-violet)] px-6 py-2.5 text-sm font-medium text-white disabled:opacity-50"
          >
            <FileSearch className="h-4 w-4" />
            {policyLoading ? t.pages.dataTracking.analyzing : t.pages.dataTracking.analyzePolicy}
          </button>
        </form>

        {policyResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 space-y-5 border-t border-[var(--color-border-hairline)] pt-6"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-cyan)]">
                LIVE SOURCE: {policyResult.sourceLabel}
              </p>
              <p className="mt-1 text-xs text-[var(--color-steel)]">{policyResult.disclaimer}</p>
            </div>

            <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4">
              <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-steel)]">
                WHAT THE POLICY SAYS
              </p>
              <p className="mt-1.5 text-sm text-[var(--color-almost-white)]">
                {policyResult.summary.whatThePolicySays}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {(
                [
                  {
                    title: "WHAT INFORMATION MAY BE COLLECTED",
                    items: policyResult.summary.whatInformationMayBeCollected,
                  },
                  {
                    title: "HOW INFORMATION MAY BE USED",
                    items: policyResult.summary.howInformationMayBeUsed,
                  },
                  {
                    title: "WHO MAY RECEIVE INFORMATION",
                    items: policyResult.summary.whoMayReceiveInformation,
                  },
                  {
                    title: "ADVERTISING & ANALYTICS",
                    items: policyResult.summary.advertisingAndAnalytics,
                  },
                  {
                    title: "RETENTION DISCLOSURES",
                    items: policyResult.summary.retentionPeriod,
                  },
                  {
                    title: "WHAT USERS CAN CONTROL",
                    items: policyResult.summary.whatUsersCanControl,
                  },
                ] as const
              ).map((sec) => (
                <div
                  key={sec.title}
                  className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 space-y-2.5"
                >
                  <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-blue)]">
                    {sec.title}
                  </p>
                  {sec.items.map((item, i) => (
                    <div key={i} className="text-xs space-y-1">
                      <p className="text-[var(--color-almost-white)]">{item.point}</p>
                      <p className="font-mono text-[11px] text-[var(--color-steel)] border-l-2 border-[var(--color-border-strong)] pl-2.5">
                        Excerpt: &ldquo;{item.excerpt}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4">
                <p className="font-mono text-[10px] uppercase text-[var(--color-luma-success)]">
                  WHAT TO REVIEW BEFORE AGREEING
                </p>
                <ul className="mt-2 list-disc pl-4 space-y-1 text-xs text-[var(--color-text-secondary)]">
                  {policyResult.summary.whatToReviewBeforeAgreeing.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4">
                <p className="font-mono text-[10px] uppercase text-[var(--color-luma-warning)]">
                  WHAT REMAINS UNCLEAR &amp; LIMITATIONS
                </p>
                <ul className="mt-2 list-disc pl-4 space-y-1 text-xs text-[var(--color-text-secondary)]">
                  {policyResult.summary.whatRemainsUnclear.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                  {policyResult.limitations.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </section>

      {/* TRACKING & COOKIES SNAPSHOT */}
      <section className="luma-card p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-5">
          <Cookie className="h-5 w-5 text-[var(--color-luma-cyan)]" />
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
              {t.pages.dataTracking.trackingKicker}
            </p>
            <h2 className="text-xl font-medium">{t.pages.dataTracking.trackingTitle}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 text-xs">
          <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4">
            <p className="font-mono text-[10px] uppercase text-[var(--color-luma-success)]">
              {t.pages.dataTracking.essential}
            </p>
            <p className="mt-2 text-[var(--color-text-secondary)]">
              {t.pages.dataTracking.essentialDesc}
            </p>
          </div>
          <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4">
            <p className="font-mono text-[10px] uppercase text-[var(--color-luma-blue)]">
              {t.pages.dataTracking.analytics}
            </p>
            <p className="mt-2 text-[var(--color-text-secondary)]">
              {t.pages.dataTracking.analyticsDesc}
            </p>
          </div>
          <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4">
            <p className="font-mono text-[10px] uppercase text-[var(--color-luma-warning)]">
              {t.pages.dataTracking.crossSite}
            </p>
            <p className="mt-2 text-[var(--color-text-secondary)]">
              {t.pages.dataTracking.crossSiteDesc}
            </p>
          </div>
          <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4">
            <p className="font-mono text-[10px] uppercase text-[var(--color-signal-violet)]">
              {t.pages.dataTracking.mobileAds}
            </p>
            <p className="mt-2 text-[var(--color-text-secondary)]">
              {t.pages.dataTracking.mobileAdsDesc}
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default function DataTrackingPage() {
  const { t } = useLuma();
  return (
    <AppShell
      stamp={t.pages.dataTracking.stamp}
      title={t.pages.dataTracking.title}
      subtitle={t.pages.dataTracking.subtitle}
    >
      <Suspense fallback={<div className="luma-card p-8 text-sm">Loading tools...</div>}>
        <DataTrackingContent />
      </Suspense>
    </AppShell>
  );
}


