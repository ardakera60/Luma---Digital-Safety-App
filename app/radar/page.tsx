"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckSquare, Info, Radar as RadarIcon, RotateCcw, Square } from "lucide-react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";
import { useLuma } from "@/hooks/useLuma";
import { RADAR_CATEGORIES } from "@/lib/data/radar";
import { calculateRadarSummary } from "@/lib/engines/exposureEngine";

export default function PrivacyRadarPage() {
  const { state, updateState, t } = useLuma();
  const [activeCategoryId, setActiveCategoryId] = useState(RADAR_CATEGORIES[0].id);
  const [showFormula, setShowFormula] = useState(false);

  const summary = useMemo(() => calculateRadarSummary(state), [state]);
  const activeCategory =
    RADAR_CATEGORIES.find((c) => c.id === activeCategoryId) || RADAR_CATEGORIES[0];

  function setRadarAnswer(
    questionId: string,
    value: "yes" | "partial" | "no" | "unsure"
  ) {
    updateState(
      (prev) => ({
        ...prev,
        radarAnswers: {
          ...prev.radarAnswers,
          [questionId]: value,
        },
      }),
      {
        action: "Updated Privacy Radar",
        detail: `Set response "${value}" for ${questionId}.`,
      }
    );
  }

  function toggleChecklist(item: string) {
    updateState(
      (prev) => {
        const exists = prev.radarChecklistDone.includes(item);
        return {
          ...prev,
          radarChecklistDone: exists
            ? prev.radarChecklistDone.filter((x) => x !== item)
            : [...prev.radarChecklistDone, item],
        };
      },
      {
        action: "Updated Radar checklist",
        detail: item,
      }
    );
  }

  function resetRadar() {
    updateState(
      (prev) => ({
        ...prev,
        radarAnswers: {},
        radarChecklistDone: [],
      }),
      { action: "Reset Privacy Radar", detail: "Cleared radar answers to retake assessment." }
    );
  }

  function quickFillRadar(preset: "genz" | "strong") {
    const filled: Record<string, "yes" | "partial" | "no" | "unsure"> = {};
    RADAR_CATEGORIES.forEach((cat) => {
      cat.questions.forEach((q, idx) => {
        if (preset === "strong") {
          filled[q.id] = "yes";
        } else {
          filled[q.id] = idx % 2 === 0 ? "partial" : "no";
        }
      });
    });
    updateState(
      (prev) => ({
        ...prev,
        radarAnswers: filled,
      }),
      {
        action: "Quick-filled Privacy Radar",
        detail: `Applied "${preset}" 1-click preset across all ${Object.keys(filled).length} questions.`,
      }
    );
  }

  const radarChartData = summary.categoryBreakdown.map((c) => ({
    subject: c.title.split(" ").slice(0, 2).join(" "),
    score: c.scorePercent,
  }));

  return (
    <AppShell
      stamp={t.pages.radar.stamp}
      title={t.pages.radar.title}
      subtitle={t.pages.radar.subtitle}
    >
      {/* Top Progress + Radar Chart */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="luma-card p-6 lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                PRIVACY READINESS INDICATOR
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => quickFillRadar("genz")}
                  className="rounded-full border border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.14)] px-2.5 py-1 text-[10px] font-mono uppercase text-[var(--color-lavender-mist)] hover:bg-[rgba(175,80,255,0.25)]"
                >
                  {t.pages.radar.fillPreset}: {t.pages.radar.presetEveryday}
                </button>
                <button
                  type="button"
                  onClick={() => quickFillRadar("strong")}
                  className="rounded-full border border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.12)] px-2.5 py-1 text-[10px] font-mono uppercase text-[var(--color-luma-success)]"
                >
                  {t.pages.radar.fillPreset}: {t.pages.radar.presetStrong}
                </button>
                {summary.answeredCount > 0 && (
                  <button
                    type="button"
                    onClick={resetRadar}
                    className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--color-border-hairline)] px-2.5 py-1 text-[11px] text-[var(--color-steel)] hover:text-[var(--color-almost-white)]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
                <RadarIcon className="h-4 w-4 text-[var(--color-signal-violet)]" />
              </div>
            </div>

            <div className="mt-4 flex items-baseline gap-4">
              <span className="text-4xl font-light tracking-tight">
                {summary.answeredCount > 0 ? `${summary.readinessIndex}%` : "—"}
              </span>
              <span className="text-xs text-[var(--color-text-secondary)]">
                Completion: {summary.completionPercent}% ({summary.answeredCount}/
                {summary.totalQuestions} questions)
              </span>
            </div>

            <div className="mt-4 h-2 w-full rounded-full bg-[var(--color-canvas-secondary)] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                animate={{ width: `${summary.completionPercent}%` }}
                transition={{ duration: 0.4, ease: LUMA_EASE }}
                style={{ backgroundColor: "var(--color-signal-violet)" }}
              />
            </div>

            <p className="mt-4 text-xs text-[var(--color-text-secondary)] leading-relaxed">
              This indicator reflects your self-reported privacy settings and review habits. It is{" "}
              <strong className="text-[var(--color-almost-white)]">not a safety guarantee</strong>{" "}
              or automated scan.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--color-border-hairline)]">
            <button
              type="button"
              onClick={() => setShowFormula((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--color-luma-blue)] hover:underline"
            >
              <Info className="h-3.5 w-3.5" />
              {showFormula ? "Hide calculation formula" : "How is this indicator calculated?"}
            </button>
            <AnimatePresence>
              {showFormula && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 overflow-hidden rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3 font-mono text-[11px] text-[var(--color-text-secondary)]"
                >
                  {summary.formulaDescription}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="luma-card p-6 lg:col-span-6">
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)] mb-2">
            9-CATEGORY RADAR PROFILE
          </p>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarChartData}>
                <PolarGrid stroke="var(--color-border-hairline)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: "var(--color-steel)", fontSize: 10 }}
                />
                <Radar
                  dataKey="score"
                  stroke="var(--color-luma-cyan)"
                  fill="var(--color-luma-cyan)"
                  fillOpacity={0.22}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Category Selector + Active Assessment Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {RADAR_CATEGORIES.map((cat) => {
            const catStat = summary.categoryBreakdown.find((b) => b.categoryId === cat.id);
            const isSelected = cat.id === activeCategory.id;
            const complete = catStat && catStat.answered === catStat.total;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`w-full rounded-[12px] border p-4 text-left transition-colors ${
                  isSelected
                    ? "border-[var(--color-signal-violet)] bg-[var(--color-surface-elevated)]"
                    : "border-[var(--color-border-hairline)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{cat.title}</span>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                      complete
                        ? "bg-[rgba(54,185,130,0.14)] text-[var(--color-luma-success)]"
                        : "bg-[var(--color-canvas-secondary)] text-[var(--color-steel)]"
                    }`}
                  >
                    {catStat?.answered}/{catStat?.total}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--color-steel)] line-clamp-1">
                  {cat.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="luma-card p-6 sm:p-8 lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: LUMA_EASE }}
              className="space-y-6"
            >
              <div className="border-b border-[var(--color-border-hairline)] pb-4">
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-cyan)]">
                  CATEGORY ASSESSMENT
                </span>
                <h2 className="mt-1 text-2xl font-normal">{activeCategory.title}</h2>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  {activeCategory.description}
                </p>
              </div>

              <div className="space-y-6">
                {activeCategory.questions.map((q, idx) => {
                  const current = state.radarAnswers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-5"
                    >
                      <p className="text-sm font-medium text-[var(--color-almost-white)]">
                        {idx + 1}. {q.prompt}
                      </p>
                      <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
                        {q.explanation}
                      </p>
                      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {q.options.map((opt) => {
                          const active = current === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setRadarAnswer(q.id, opt.value)}
                              className={`rounded-[8px] border px-3.5 py-2.5 text-left text-xs transition-colors ${
                                active
                                  ? "border-[var(--color-luma-blue)] bg-[rgba(75,145,255,0.16)] text-[var(--color-almost-white)] font-medium"
                                  : "border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 pt-2">
                <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-5">
                  <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-blue)]">
                    PRACTICAL RECOMMENDATIONS
                  </p>
                  <ul className="mt-3 list-disc pl-4 space-y-2 text-xs text-[var(--color-text-secondary)]">
                    {activeCategory.recommendations.map((rec) => (
                      <li key={rec}>{rec}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-5">
                  <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-success)]">
                    COMPLETION CHECKLIST
                  </p>
                  <div className="mt-3 space-y-2">
                    {activeCategory.checklist.map((item) => {
                      const checked = state.radarChecklistDone.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleChecklist(item)}
                          className="flex w-full items-center gap-2.5 text-left text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
                        >
                          {checked ? (
                            <CheckSquare className="h-4 w-4 shrink-0 text-[var(--color-luma-success)]" />
                          ) : (
                            <Square className="h-4 w-4 shrink-0 text-[var(--color-steel)]" />
                          )}
                          <span className={checked ? "line-through opacity-75" : ""}>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </AppShell>
  );
}
