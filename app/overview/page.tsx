"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  FlaskConical,
  Globe,
  LogIn,
  Network,
  Radar,
} from "lucide-react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import {
  HoverLiftCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ExposureStatusBadge } from "@/components/ui/EvidenceBadges";
import { useLuma } from "@/hooks/useLuma";
import { FOOTPRINT_CATEGORIES } from "@/lib/data/footprint";
import { LEARNING_MODULES } from "@/lib/data/learning";
import { PROTECTION_ACTIONS } from "@/lib/data/protection";
import { SAFETY_LAB_SCENARIOS } from "@/lib/data/safety";
import {
  buildExposureFindings,
  calculateRadarSummary,
  generatePersonalizedRecommendations,
} from "@/lib/engines/exposureEngine";

export default function OverviewPage() {
  const { state, firebaseUser, t } = useLuma();

  const findings = useMemo(() => buildExposureFindings(state), [state]);
  const radar = useMemo(() => calculateRadarSummary(state), [state]);
  const recommendations = useMemo(
    () => generatePersonalizedRecommendations(state).slice(0, 3),
    [state]
  );

  const statusCounts = useMemo(() => {
    const counts = { CONFIRMED: 0, POSSIBLE: 0, UNKNOWN: 0, EDUCATIONAL_EXAMPLE: 0 };
    findings.forEach((f) => {
      counts[f.status] += 1;
    });
    return counts;
  }, [findings]);

  const hasAnyAssessment =
    Object.keys(state.footprintAnswers).length > 0 || radar.answeredCount > 0;

  const completedScenarioIds = Object.keys(state.completedSafetyScenarios);
  const completedScenarios = [
    ...(completedScenarioIds.includes("breach-chase-4phase")
      ? [{ id: "breach-chase-4phase", title: "4-Phase Breach Chase" }]
      : []),
    ...SAFETY_LAB_SCENARIOS.filter((s) => completedScenarioIds.includes(s.id)),
  ];
  const exploredModules = LEARNING_MODULES.filter(
    (m) =>
      state.exploredTopics.includes(m.id) ||
      state.completedLearningModules.includes(m.id)
  );

  return (
    <AppShell
      stamp={t.pages.overview.stamp}
      title={t.pages.overview.title}
      subtitle={t.pages.overview.subtitle}
    >
      {/* Getting-started or Cloud Sync Banner */}
      {!hasAnyAssessment ? (
        <div className="mb-8 luma-violet-bloom p-7 sm:p-9">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/80">
                {t.pages.overview.gettingStarted}
              </p>
              <h2 className="text-2xl sm:text-3xl font-normal tracking-tight">
                {t.pages.overview.welcome}
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                {t.pages.overview.startDesc}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 rounded-full bg-[#f7f9fa] px-6 py-3 text-sm font-medium text-[#090909] hover:opacity-90"
              >
                {t.pages.overview.startGuided}
                <ArrowRight className="h-4 w-4" />
              </Link>
              {!firebaseUser && (
                <Link
                  href="/auth"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm text-white hover:bg-white/20"
                >
                  <LogIn className="h-4 w-4" />
                  {t.pages.overview.signInFirebase}
                </Link>
              )}
            </div>
          </div>
        </div>
      ) : (
        !firebaseUser && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-3.5 text-xs">
            <span className="text-[var(--color-text-secondary)]">
              {t.pages.overview.localBanner}
            </span>
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-signal-violet)] px-4 py-1.5 font-medium text-white"
            >
              <LogIn className="h-3.5 w-3.5" />
              {t.pages.overview.signInSyncBtn}
            </Link>
          </div>
        )
      )}

      {/* Key Metrics Row */}
      <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StaggerItem>
          <HoverLiftCard className="luma-card p-6 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                {t.pages.overview.radarCompletion}
              </span>
              <Radar className="h-4 w-4 text-[var(--color-luma-blue)]" />
            </div>
            <p className="mt-4 text-3xl font-light tracking-tight">
              {radar.completionPercent}%
            </p>
            <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
              {radar.answeredCount} {t.common.of} {radar.totalQuestions}
            </p>
          </HoverLiftCard>
        </StaggerItem>

        <StaggerItem>
          <HoverLiftCard className="luma-card p-6 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                {t.pages.overview.readinessIndicator}
              </span>
              <Eye className="h-4 w-4 text-[var(--color-luma-cyan)]" />
            </div>
            <p className="mt-4 text-3xl font-light tracking-tight">
              {radar.answeredCount > 0 ? `${radar.readinessIndex}/100` : "—"}
            </p>
            <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
              {t.pages.overview.yourScore}
            </p>
          </HoverLiftCard>
        </StaggerItem>

        <StaggerItem>
          <HoverLiftCard className="luma-card p-6 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                {t.pages.overview.footprintReviewed}
              </span>
              <Network className="h-4 w-4 text-[var(--color-signal-violet)]" />
            </div>
            <p className="mt-4 text-3xl font-light tracking-tight">
              {state.reviewedFootprintCategories.length}/{FOOTPRINT_CATEGORIES.length}
            </p>
            <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
              {t.pages.overview.viewFootprint}
            </p>
          </HoverLiftCard>
        </StaggerItem>

        <StaggerItem>
          <HoverLiftCard className="luma-card p-6 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                {t.pages.overview.protectionPlan}
              </span>
              <CheckCircle2 className="h-4 w-4 text-[var(--color-luma-success)]" />
            </div>
            <p className="mt-4 text-3xl font-light tracking-tight">
              {state.completedProtectionActions.length}/{PROTECTION_ACTIONS.length}
            </p>
            <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
              Practical protection actions completed.
            </p>
          </HoverLiftCard>
        </StaggerItem>
      </StaggerGrid>

      {/* Evidence Status Summary + Radar Category Chart */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="luma-card p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                EXPOSURE EVIDENCE SUMMARY
              </p>
              <Link
                href="/exposure"
                className="text-xs text-[var(--color-luma-blue)] hover:underline"
              >
                Full Report →
              </Link>
            </div>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Breakdown of your {findings.length} findings by verification certainty.
            </p>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-2.5">
                <ExposureStatusBadge status="CONFIRMED" />
                <span className="font-mono text-sm">{statusCounts.CONFIRMED}</span>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-2.5">
                <ExposureStatusBadge status="POSSIBLE" />
                <span className="font-mono text-sm">{statusCounts.POSSIBLE}</span>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-2.5">
                <ExposureStatusBadge status="UNKNOWN" />
                <span className="font-mono text-sm">{statusCounts.UNKNOWN}</span>
              </div>
              <div className="flex items-center justify-between">
                <ExposureStatusBadge status="EDUCATIONAL_EXAMPLE" />
                <span className="font-mono text-sm">{statusCounts.EDUCATIONAL_EXAMPLE}</span>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[11px] text-[var(--color-steel)]">
            UNKNOWN means LUMA lacks direct external evidence and refuses to fabricate guesses.
          </p>
        </div>

        <div className="luma-card p-6 lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                PRIVACY RADAR BREAKDOWN
              </p>
              <h2 className="mt-1 text-base font-medium">
                Self-reported readiness by category (%)
              </h2>
            </div>
            <Link
              href="/radar"
              className="text-xs text-[var(--color-luma-blue)] hover:underline"
            >
              Update Radar →
            </Link>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={radar.categoryBreakdown.map((c) => ({
                  name: c.title.split(" ").slice(0, 2).join(" "),
                  score: c.scorePercent,
                }))}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <XAxis
                  dataKey="name"
                  tick={{ fill: "var(--color-steel)", fontSize: 10 }}
                  axisLine={{ stroke: "var(--color-border-hairline)" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "var(--color-steel)", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-surface-elevated)",
                    border: "1px solid var(--color-border-strong)",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "var(--color-almost-white)",
                  }}
                />
                <Bar dataKey="score" fill="var(--color-luma-blue)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Personalized Action Recommendations */}
      <div className="mt-6 luma-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
              PERSONALIZED ACTION ENGINE
            </p>
            <h2 className="mt-1 text-lg font-medium">Recommended Next Steps</h2>
          </div>
          <Link
            href="/protection"
            className="rounded-[8px] border border-[var(--color-border-hairline)] px-3.5 py-1.5 text-xs hover:border-[var(--color-border-strong)]"
          >
            Open Protection Center
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {recommendations.map((rec) => (
            <HoverLiftCard
              key={rec.action.id}
              className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-5 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-cyan)]">
                  {rec.action.categoryLabel} • {rec.action.importance}
                </span>
                <h3 className="mt-2 text-sm font-medium text-[var(--color-almost-white)]">
                  {rec.action.title}
                </h3>
                <p className="mt-2 text-xs text-[var(--color-text-secondary)] leading-relaxed">
                  <strong className="text-[var(--color-almost-white)]">Why generated:</strong>{" "}
                  {rec.whyGenerated}
                </p>
              </div>
              <Link
                href="/protection"
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--color-luma-blue)] hover:underline"
              >
                View instructions <ArrowRight className="h-3 w-3" />
              </Link>
            </HoverLiftCard>
          ))}
        </div>
      </div>

      {/* Recent Activity Row */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="luma-card p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-steel)]">
              INSPECTED REAL WEBSITES
            </span>
            <Globe className="h-4 w-4 text-[var(--color-luma-blue)]" />
          </div>
          {state.inspectedDomains.length > 0 ? (
            <ul className="mt-4 space-y-2.5 text-sm">
              {state.inspectedDomains.slice(0, 4).map((domain) => (
                <li
                  key={domain}
                  className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-2 last:border-0"
                >
                  <span className="font-mono text-xs">{domain}</span>
                  <span className="font-mono text-[10px] text-[var(--color-luma-success)]">
                    LIVE CHECKED
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-xs text-[var(--color-text-secondary)]">
              No live websites inspected yet. Enter any real URL in Data Connections.
            </p>
          )}
          <Link
            href="/connections"
            className="mt-4 inline-block text-xs text-[var(--color-luma-blue)] hover:underline"
          >
            Inspect live websites →
          </Link>
        </div>

        <div className="luma-card p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-steel)]">
              SAFETY LAB PROGRESS
            </span>
            <FlaskConical className="h-4 w-4 text-[var(--color-signal-violet)]" />
          </div>
          {completedScenarios.length > 0 ? (
            <ul className="mt-4 space-y-2.5 text-sm">
              {completedScenarios.slice(0, 3).map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-2 last:border-0"
                >
                  <span className="truncate pr-2">{s.title}</span>
                  <span className="font-mono text-[10px] uppercase text-[var(--color-luma-success)]">
                    {state.completedSafetyScenarios[s.id]?.outcome}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-xs text-[var(--color-text-secondary)]">
              Practice spotting phishing, fake giveaways, link traps, and OAuth overreach.
            </p>
          )}
          <Link
            href="/safety-lab"
            className="mt-4 inline-block text-xs text-[var(--color-luma-blue)] hover:underline"
          >
            Open LUMA Safety Lab →
          </Link>
        </div>

        <div className="luma-card p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-steel)]">
              EXPLORED TOPICS
            </span>
            <BookOpen className="h-4 w-4 text-[var(--color-luma-cyan)]" />
          </div>
          {exploredModules.length > 0 ? (
            <ul className="mt-4 space-y-2.5 text-sm">
              {exploredModules.slice(0, 3).map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-2 last:border-0"
                >
                  <span className="truncate pr-2">{m.title}</span>
                  <span className="font-mono text-[10px] text-[var(--color-steel)]">
                    {m.readingTime}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-xs text-[var(--color-text-secondary)]">
              14 interactive, animated cybersecurity lessons with live sandboxes &amp; quizzes.
            </p>
          )}
          <Link
            href="/learning"
            className="mt-4 inline-block text-xs text-[var(--color-luma-blue)] hover:underline"
          >
            Visit Learning Center →
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
