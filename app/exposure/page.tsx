"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronUp, ExternalLink, FileCheck2, ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { BrowserFingerprintCard } from "@/components/exposure/BrowserFingerprintCard";
import { LUMA_EASE, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";
import {
  EvidenceOriginBadge,
  ExposureStatusBadge,
} from "@/components/ui/EvidenceBadges";
import { useLuma } from "@/hooks/useLuma";
import { buildExposureFindings } from "@/lib/engines/exposureEngine";
import type { ExposureCategoryKey, ExposureStatus } from "@/types/luma";

const CATEGORY_TABS: { key: "ALL" | ExposureCategoryKey; label: string }[] = [
  { key: "ALL", label: "All Categories" },
  { key: "PUBLIC_INFORMATION", label: "A. Public Info" },
  { key: "ACCOUNT_AND_SERVICE", label: "B. Account & Service" },
  { key: "TRACKING_AND_ADVERTISING", label: "C. Tracking & Ads" },
  { key: "DATA_SHARING", label: "D. Data Sharing" },
  { key: "DATA_BROKERS", label: "E. Data Brokers" },
  { key: "DATA_BREACHES", label: "F. Data Breaches" },
];

const STATUS_FILTERS: ("ALL" | ExposureStatus)[] = [
  "ALL",
  "CONFIRMED",
  "POSSIBLE",
  "UNKNOWN",
  "EDUCATIONAL_EXAMPLE",
];

export default function ExposureIntelligencePage() {
  const { state, t } = useLuma();
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | ExposureCategoryKey>("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | ExposureStatus>("ALL");
  const [expandedEvidence, setExpandedEvidence] = useState<Record<string, boolean>>({});

  const allFindings = useMemo(() => buildExposureFindings(state), [state]);

  const filtered = useMemo(
    () =>
      allFindings.filter((f) => {
        if (categoryFilter !== "ALL" && f.category !== categoryFilter) return false;
        if (statusFilter !== "ALL" && f.status !== statusFilter) return false;
        return true;
      }),
    [allFindings, categoryFilter, statusFilter]
  );

  return (
    <AppShell
      stamp={t.pages.exposure.stamp}
      title={t.pages.exposure.title}
      subtitle={t.pages.exposure.subtitle}
    >
      {/* Live Client-Side Browser Check */}
      <BrowserFingerprintCard />

      {/* Methodological Distinctions */}
      <StaggerGrid className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <StaggerItem>
          <div className="luma-card-subtle p-5 h-full">
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-blue)]">
              SHARING VS. SELLING
            </p>
            <p className="mt-2 text-xs text-[var(--color-text-secondary)] leading-relaxed">
              A privacy policy disclosing service providers (cloud hosting, payment processors) does
              not mean personal data is being sold to data brokers.
            </p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="luma-card-subtle p-5 h-full">
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-cyan)]">
              BREACH SCOPE PRECISION
            </p>
            <p className="mt-2 text-xs text-[var(--color-text-secondary)] leading-relaxed">
              An incident notice establishes only what that specific service exposed—never that
              every unrelated account or private message was leaked.
            </p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="luma-card-subtle p-5 h-full">
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-signal-violet)]">
              SOURCE HIERARCHY
            </p>
            <p className="mt-2 text-xs text-[var(--color-text-secondary)] leading-relaxed">
              Live HTTP/HTML inspection → Official policies → Authorized breach catalogs → Regulatory
              publications → User-reported answers.
            </p>
          </div>
        </StaggerItem>
      </StaggerGrid>

      {/* Filters */}
      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setCategoryFilter(tab.key)}
              className={`rounded-[8px] border px-3 py-1.5 text-xs transition-colors ${
                categoryFilter === tab.key
                  ? "border-[var(--color-almost-white)] bg-[var(--color-almost-white)] text-[var(--color-near-black)] font-medium"
                  : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-steel)]">
            Filter by Status:
          </span>
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                statusFilter === st
                  ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.14)] text-[var(--color-almost-white)]"
                  : "border-[var(--color-border-hairline)] text-[var(--color-steel)]"
              }`}
            >
              {st.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Findings List */}
      <div className="space-y-4">
        {filtered.map((finding) => {
          const isExpanded = Boolean(expandedEvidence[finding.id]);
          return (
            <motion.article
              key={finding.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: LUMA_EASE }}
              className="luma-card p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <ExposureStatusBadge status={finding.status} />
                    <EvidenceOriginBadge label={finding.evidenceType} />
                    <span className="font-mono text-[10px] uppercase text-[var(--color-steel)]">
                      {finding.categoryLabel}
                    </span>
                  </div>
                  <h2 className="text-lg font-medium text-[var(--color-almost-white)]">
                    {finding.title}
                  </h2>
                </div>

                <div className="text-right font-mono text-[11px] text-[var(--color-steel)]">
                  <p>Confidence: {finding.confidence}</p>
                  <p className="mt-0.5">Checked: {finding.lastCheckedDate}</p>
                </div>
              </div>

              <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {finding.description}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 text-xs">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-steel)]">
                    Known Limitations
                  </p>
                  <p className="mt-1 text-[var(--color-text-secondary)]">{finding.limitations}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-luma-success)]">
                    Recommended Action
                  </p>
                  <p className="mt-1 text-[var(--color-text-secondary)]">
                    {finding.recommendedAction}
                  </p>
                  {finding.actionHref && (
                    <Link
                      href={finding.actionHref}
                      className="mt-2 inline-flex items-center gap-1 text-[var(--color-luma-blue)] hover:underline"
                    >
                      Take action <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--color-border-hairline)] flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[var(--color-steel)]">
                  Source: {finding.evidenceSource}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedEvidence((prev) => ({
                      ...prev,
                      [finding.id]: !prev[finding.id],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-almost-white)] hover:text-[var(--color-luma-blue)]"
                >
                  <FileCheck2 className="h-3.5 w-3.5" />
                  {isExpanded ? "Hide Evidence Record" : "Inspect Evidence Record"}
                  {isExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 rounded-[12px] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-4 font-mono text-xs space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[var(--color-luma-cyan)]">
                          SOURCE TIER: {finding.evidenceRecord.sourceType}
                        </span>
                        <span className="text-[var(--color-steel)]">
                          RECORD ID: {finding.evidenceRecord.id}
                        </span>
                      </div>
                      <p className="text-[var(--color-almost-white)]">
                        Finding supported: {finding.evidenceRecord.findingSupported}
                      </p>
                      <p className="text-[var(--color-text-secondary)]">
                        Excerpt: &ldquo;{finding.evidenceRecord.excerpt}&rdquo;
                      </p>
                      <p className="text-[var(--color-steel)]">
                        Limitations: {finding.evidenceRecord.limitations}
                      </p>
                      {finding.evidenceRecord.sourceUrl && (
                        <a
                          href={finding.evidenceRecord.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--color-luma-blue)] hover:underline"
                        >
                          Reference URL <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}

        {filtered.length === 0 && (
          <div className="luma-card p-8 text-center">
            <ShieldAlert className="mx-auto h-6 w-6 text-[var(--color-steel)]" />
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              No findings match this combination of category and verification status.
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
