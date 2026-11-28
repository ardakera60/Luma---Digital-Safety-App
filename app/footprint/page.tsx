"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, ChevronRight, CircleDot, Info, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";
import { EvidenceOriginBadge } from "@/components/ui/EvidenceBadges";
import { useLuma } from "@/hooks/useLuma";
import { FOOTPRINT_CATEGORIES } from "@/lib/data/footprint";
import type { EvidenceOriginLabel, FootprintCategory } from "@/types/luma";

const GROUP_LABELS: Record<FootprintCategory["group"], { label: string; color: string }> = {
  identity: { label: "Identity & Public Presence", color: "var(--color-luma-blue)" },
  activity: { label: "Activity & Commerce", color: "var(--color-luma-cyan)" },
  technical: { label: "Device & Web Tracking", color: "var(--color-signal-violet)" },
  sharing: { label: "Security & Sharing", color: "var(--color-luma-success)" },
};

export default function FootprintPage() {
  const { state, updateState, t } = useLuma();
  const [selectedId, setSelectedId] = useState<string>(FOOTPRINT_CATEGORIES[0].id);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<"learn" | "assess">("assess");

  const visibleCategories = useMemo(
    () => FOOTPRINT_CATEGORIES.filter((c) => !collapsedGroups[c.group]),
    [collapsedGroups]
  );

  const selected =
    FOOTPRINT_CATEGORIES.find((c) => c.id === selectedId) || FOOTPRINT_CATEGORIES[0];

  const isReviewed = state.reviewedFootprintCategories.includes(selected.id);

  function getNodeEvidenceLabel(cat: FootprintCategory): EvidenceOriginLabel {
    const hasAnswered = cat.questions.some((q) => Boolean(state.footprintAnswers[q.id]));
    if (hasAnswered) return "User-reported";
    return cat.defaultEvidenceLabel;
  }

  function toggleGroup(group: FootprintCategory["group"]) {
    setCollapsedGroups((prev) => ({ ...prev, [group]: !prev[group] }));
  }

  function toggleReviewed(catId: string) {
    updateState(
      (prev) => {
        const exists = prev.reviewedFootprintCategories.includes(catId);
        return {
          ...prev,
          reviewedFootprintCategories: exists
            ? prev.reviewedFootprintCategories.filter((id) => id !== catId)
            : [...prev.reviewedFootprintCategories, catId],
        };
      },
      {
        action: "Updated footprint review",
        detail: `Toggled reviewed status for ${catId}.`,
      }
    );
  }

  function setAnswer(questionId: string, value: string) {
    updateState(
      (prev) => ({
        ...prev,
        footprintAnswers: {
          ...prev.footprintAnswers,
          [questionId]: value,
        },
      }),
      {
        action: "Answered footprint check",
        detail: `Recorded self-assessment response for ${questionId}.`,
      }
    );
  }

  function quickFillFootprint(preset: "genz" | "strong") {
    const filled: Record<string, string> = {};
    FOOTPRINT_CATEGORIES.forEach((cat) => {
      cat.questions.forEach((q) => {
        const idx = preset === "strong" ? 0 : Math.min(1, q.options.length - 1);
        filled[q.id] = q.options[idx].value;
      });
    });
    updateState(
      (prev) => ({
        ...prev,
        footprintAnswers: filled,
        reviewedFootprintCategories: FOOTPRINT_CATEGORIES.map((c) => c.id),
      }),
      {
        action: "Quick-filled Digital Footprint",
        detail: `Applied "${preset}" 1-click preset across all 12 categories.`,
      }
    );
  }

  const nodePositions = useMemo(() => {
    const cx = 320;
    const cy = 260;
    const rx = 220;
    const ry = 185;
    return visibleCategories.map((cat, index) => {
      const angle = (index / Math.max(visibleCategories.length, 1)) * Math.PI * 2 - Math.PI / 2;
      return {
        cat,
        x: Math.round(cx + Math.cos(angle) * rx),
        y: Math.round(cy + Math.sin(angle) * ry),
      };
    });
  }, [visibleCategories]);

  const answeredCount = FOOTPRINT_CATEGORIES.reduce(
    (sum, cat) => sum + cat.questions.filter((q) => Boolean(state.footprintAnswers[q.id])).length,
    0
  );

  return (
    <AppShell
      stamp={t.pages.footprint.stamp}
      title={t.pages.footprint.title}
      subtitle={t.pages.footprint.subtitle}
    >
      {/* Group Expand / Collapse Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(GROUP_LABELS) as FootprintCategory["group"][]).map((group) => {
            const collapsed = Boolean(collapsedGroups[group]);
            const meta = GROUP_LABELS[group];
            return (
              <button
                key={group}
                type="button"
                onClick={() => toggleGroup(group)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                  collapsed
                    ? "border-[var(--color-border-hairline)] text-[var(--color-steel)] opacity-60"
                    : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-almost-white)]"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: meta.color }}
                />
                <span>{meta.label}</span>
                {collapsed ? (
                  <ChevronRight className="h-3 w-3" />
                ) : (
                  <ChevronDown className="h-3 w-3" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => quickFillFootprint("genz")}
            className="rounded-full border border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.14)] px-3 py-1 font-mono text-[10px] uppercase text-[var(--color-lavender-mist)] hover:bg-[rgba(175,80,255,0.25)]"
          >
            {t.pages.footprint.presetTitle}: {t.pages.footprint.presetEveryday}
          </button>
          <button
            type="button"
            onClick={() => quickFillFootprint("strong")}
            className="rounded-full border border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.12)] px-3 py-1 font-mono text-[10px] uppercase text-[var(--color-luma-success)]"
          >
            {t.pages.footprint.presetTitle}: {t.pages.footprint.presetStrong}
          </button>
          <span className="font-mono text-xs text-[var(--color-steel)]">
            {answeredCount}/{FOOTPRINT_CATEGORIES.length} ANSWERED •{" "}
            {state.reviewedFootprintCategories.length}/{FOOTPRINT_CATEGORIES.length} REVIEWED
          </span>
        </div>
      </div>

      {/* Main Split: Animated Network Graph + Inspector Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="luma-card p-5 lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
              INTERACTIVE IDENTITY GRAPH • CLICK ANY NODE
            </span>
            <span className="font-mono text-[10px] text-[var(--color-luma-cyan)]">
              {visibleCategories.length} ACTIVE NODES
            </span>
          </div>

          <div className="relative flex-1 min-h-[430px] flex items-center justify-center rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] overflow-hidden">
            <svg
              viewBox="0 0 640 520"
              className="w-full h-full max-h-[500px]"
              role="img"
              aria-label="Interactive Digital Footprint Network Graph"
            >
              <motion.circle
                cx="320"
                cy="260"
                r="115"
                fill="none"
                stroke="var(--color-border-hairline)"
                strokeDasharray="3 5"
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                style={{ originX: "320px", originY: "260px" }}
              />
              <circle
                cx="320"
                cy="260"
                r="200"
                fill="none"
                stroke="var(--color-border-hairline)"
              />

              {/* Cross-node connections */}
              {nodePositions.map((np) => {
                const isConnected = selected.connectedIds.includes(np.cat.id);
                const selectedPos = nodePositions.find((p) => p.cat.id === selected.id);
                if (!isConnected || !selectedPos) return null;
                return (
                  <motion.line
                    key={`cross-${np.cat.id}`}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.5 }}
                    transition={{ duration: 0.4 }}
                    x1={selectedPos.x}
                    y1={selectedPos.y}
                    x2={np.x}
                    y2={np.y}
                    stroke="var(--color-signal-violet)"
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                  />
                );
              })}

              {/* Spokes */}
              {nodePositions.map(({ cat, x, y }) => {
                const isSelected = cat.id === selected.id;
                const isConnected = selected.connectedIds.includes(cat.id);
                return (
                  <line
                    key={`spoke-${cat.id}`}
                    x1={320}
                    y1={260}
                    x2={x}
                    y2={y}
                    stroke={
                      isSelected
                        ? "var(--color-luma-blue)"
                        : isConnected
                          ? "var(--color-luma-cyan)"
                          : "var(--color-border-strong)"
                    }
                    strokeOpacity={isSelected ? 0.95 : isConnected ? 0.72 : 0.32}
                    strokeWidth={isSelected ? 2.2 : 1}
                  />
                );
              })}

              {/* Center Personal Identity Node */}
              <g transform="translate(320, 260)">
                <motion.circle
                  r="52"
                  fill="none"
                  stroke="var(--color-signal-violet)"
                  strokeOpacity="0.35"
                  animate={{ r: [48, 57, 48], strokeOpacity: [0.4, 0.12, 0.4] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <circle
                  r="48"
                  fill="var(--color-surface-elevated)"
                  stroke="var(--color-signal-violet)"
                  strokeWidth="1.75"
                />
                <text
                  textAnchor="middle"
                  dy="-4"
                  fill="var(--color-almost-white)"
                  fontSize="11"
                  fontWeight="600"
                >
                  Digital
                </text>
                <text
                  textAnchor="middle"
                  dy="12"
                  fill="var(--color-lavender-mist)"
                  fontSize="11"
                >
                  Identity
                </text>
              </g>

              {/* Surrounding Category Nodes */}
              {nodePositions.map(({ cat, x, y }) => {
                const isSelected = cat.id === selected.id;
                const reviewed = state.reviewedFootprintCategories.includes(cat.id);
                const answered = cat.questions.some((q) => Boolean(state.footprintAnswers[q.id]));
                const groupColor = GROUP_LABELS[cat.group].color;
                return (
                  <g
                    key={cat.id}
                    transform={`translate(${x}, ${y})`}
                    onClick={() => setSelectedId(cat.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${cat.title}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelectedId(cat.id);
                    }}
                  >
                    <rect
                      x="-64"
                      y="-22"
                      width="128"
                      height="44"
                      rx="11"
                      fill={isSelected ? "var(--color-surface-elevated)" : "var(--color-surface)"}
                      stroke={isSelected ? groupColor : "var(--color-border-strong)"}
                      strokeWidth={isSelected ? 2 : 1}
                    />
                    <circle cx="-48" cy="0" r="4.5" fill={groupColor} />
                    <text
                      x="-38"
                      y="-2"
                      fill="var(--color-almost-white)"
                      fontSize="10.5"
                      fontWeight={isSelected ? "600" : "500"}
                    >
                      {cat.shortTitle}
                    </text>
                    <text
                      x="-38"
                      y="12"
                      fill={
                        reviewed
                          ? "var(--color-luma-success)"
                          : answered
                            ? "var(--color-luma-cyan)"
                            : "var(--color-steel)"
                      }
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      {reviewed
                        ? "REVIEWED ✓"
                        : answered
                          ? "ANSWERED"
                          : getNodeEvidenceLabel(cat).toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="mt-3 text-xs text-[var(--color-steel)] flex items-center gap-1.5">
            <Info className="h-3.5 w-3.5 shrink-0" />
            Dashed violet lines show how the selected category connects to related areas.
          </p>
        </div>

        {/* Animated Inspector Panel */}
        <div className="luma-card p-6 lg:col-span-5 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.22, ease: LUMA_EASE }}
              className="flex flex-col flex-1"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <EvidenceOriginBadge label={getNodeEvidenceLabel(selected)} />
                    <span className="font-mono text-[10px] uppercase text-[var(--color-steel)]">
                      {GROUP_LABELS[selected.group].label}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-medium text-[var(--color-almost-white)]">
                    {selected.title}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    {selected.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleReviewed(selected.id)}
                  className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-xs transition-colors ${
                    isReviewed
                      ? "border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.14)] text-[var(--color-luma-success)]"
                      : "border-[var(--color-border-strong)] text-[var(--color-almost-white)] hover:bg-[var(--color-surface-elevated)]"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  {isReviewed ? "Reviewed" : "Mark Reviewed"}
                </button>
              </div>

              {/* Sub-tabs */}
              <div className="mt-4 flex gap-2 border-b border-[var(--color-border-hairline)] pb-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("assess")}
                  className={`rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === "assess"
                      ? "bg-[var(--color-signal-violet)] text-white"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
                  }`}
                >
                  Self-Check Question
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("learn")}
                  className={`rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === "learn"
                      ? "bg-[var(--color-almost-white)] text-[var(--color-near-black)]"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
                  }`}
                >
                  7-Point Breakdown
                </button>
              </div>

              {activeTab === "assess" ? (
                <div className="mt-4 space-y-5">
                  {selected.questions.map((q) => {
                    const current = state.footprintAnswers[q.id];
                    const chosenOption = q.options.find((o) => o.value === current);
                    return (
                      <div key={q.id} className="space-y-3">
                        <p className="text-sm font-medium text-[var(--color-almost-white)]">
                          {q.prompt}
                        </p>
                        <p className="text-xs text-[var(--color-steel)]">{q.helperText}</p>
                        <div className="space-y-2">
                          {q.options.map((opt) => {
                            const active = current === opt.value;
                            return (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() => setAnswer(q.id, opt.value)}
                                className={`flex w-full items-start gap-2.5 rounded-[10px] border px-3.5 py-2.5 text-left text-xs transition-colors ${
                                  active
                                    ? "border-[var(--color-luma-blue)] bg-[rgba(75,145,255,0.14)] text-[var(--color-almost-white)]"
                                    : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
                                }`}
                              >
                                <CircleDot
                                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                    active
                                      ? "text-[var(--color-luma-blue)]"
                                      : "text-[var(--color-steel)]"
                                  }`}
                                />
                                <span>{opt.label}</span>
                              </button>
                            );
                          })}
                        </div>

                        {chosenOption && (
                          <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3.5 text-xs">
                            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-luma-cyan)] flex items-center gap-1.5">
                              <Sparkles className="h-3 w-3" />
                              Recommendation
                            </p>
                            <p className="mt-1.5 text-[var(--color-text-secondary)]">
                              {chosenOption.recommendationHint}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <p className="text-[11px] text-[var(--color-steel)] border-t border-[var(--color-border-hairline)] pt-3">
                    Privacy guarantee: LUMA never asks for passwords, recovery codes, or ID photos.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-4 overflow-y-auto max-h-[440px] pr-1 text-xs leading-relaxed">
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-cyan)]">
                      1. What it means
                    </h3>
                    <p className="mt-1 text-[var(--color-text-secondary)]">
                      {selected.whatItMeans}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-cyan)]">
                      2. Information involved
                    </h3>
                    <ul className="mt-1 list-disc pl-4 space-y-1 text-[var(--color-text-secondary)]">
                      {selected.informationInvolved.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-cyan)]">
                      3. How collected
                    </h3>
                    <ul className="mt-1 list-disc pl-4 space-y-1 text-[var(--color-text-secondary)]">
                      {selected.howCollected.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-cyan)]">
                      4. Who may access
                    </h3>
                    <ul className="mt-1 list-disc pl-4 space-y-1 text-[var(--color-text-secondary)]">
                      {selected.whoMayAccess.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-cyan)]">
                      5. Why it matters
                    </h3>
                    <p className="mt-1 text-[var(--color-text-secondary)]">
                      {selected.whyItMatters}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-cyan)]">
                      6. How to review it
                    </h3>
                    <ul className="mt-1 list-disc pl-4 space-y-1 text-[var(--color-text-secondary)]">
                      {selected.howToReview.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-success)]">
                      7. Reduce exposure
                    </h3>
                    <ul className="mt-1 list-disc pl-4 space-y-1 text-[var(--color-text-secondary)]">
                      {selected.reduceExposureSteps.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </AppShell>
  );
}
