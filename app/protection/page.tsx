"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  CheckSquare,
  Circle,
  Copy,
  ExternalLink,
  Plus,
  Scale,
  Sparkles,
  Square,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";
import { useLuma } from "@/hooks/useLuma";
import {
  PRIVACY_RIGHTS_GUIDE,
  PROTECTION_ACTIONS,
} from "@/lib/data/protection";
import { generatePersonalizedRecommendations } from "@/lib/engines/exposureEngine";
import type { ProtectionActionItem } from "@/types/luma";

const CATEGORY_TABS: { key: "ALL" | ProtectionActionItem["category"]; label: string }[] = [
  { key: "ALL", label: "All Categories" },
  { key: "ACCOUNT_SECURITY", label: "Account Security" },
  { key: "PRIVACY_SETTINGS", label: "Privacy Settings" },
  { key: "DIGITAL_FOOTPRINT", label: "Digital Footprint" },
  { key: "DATA_RIGHTS", label: "Data Rights" },
  { key: "ONLINE_SAFETY", label: "Online Safety" },
];

const PLATFORM_TABS: ProtectionActionItem["platform"][] = [
  "All",
  "iOS & Android",
  "Desktop Browser",
  "Social & Email",
];

export default function ProtectionCenterPage() {
  const { state, updateState, t } = useLuma();
  const [catFilter, setCatFilter] = useState<"ALL" | ProtectionActionItem["category"]>("ALL");
  const [platformFilter, setPlatformFilter] = useState<ProtectionActionItem["platform"]>("All");

  // Custom task state
  const [customTitle, setCustomTitle] = useState("");
  const [customCat, setCustomCat] = useState("Account Security");

  // GDPR / Data Rights Template Generator state
  const [companyTarget, setCompanyTarget] = useState("");
  const [requestType, setRequestType] = useState<"access" | "erasure" | "optout">("erasure");
  const [copiedLetter, setCopiedLetter] = useState(false);

  const recommendations = useMemo(
    () => generatePersonalizedRecommendations(state),
    [state]
  );

  const filteredActions = useMemo(
    () =>
      PROTECTION_ACTIONS.filter((a) => {
        if (catFilter !== "ALL" && a.category !== catFilter) return false;
        if (platformFilter !== "All" && a.platform !== platformFilter && a.platform !== "All") {
          return false;
        }
        return true;
      }),
    [catFilter, platformFilter]
  );

  function toggleAction(actionId: string, title: string) {
    updateState(
      (prev) => {
        const done = prev.completedProtectionActions.includes(actionId);
        return {
          ...prev,
          completedProtectionActions: done
            ? prev.completedProtectionActions.filter((id) => id !== actionId)
            : [...prev.completedProtectionActions, actionId],
        };
      },
      { action: "Updated Protection Plan", detail: `Toggled "${title}".` }
    );
  }

  function toggleSubstep(subKey: string) {
    updateState((prev) => {
      const exists = prev.completedProtectionSubsteps.includes(subKey);
      return {
        ...prev,
        completedProtectionSubsteps: exists
          ? prev.completedProtectionSubsteps.filter((s) => s !== subKey)
          : [...prev.completedProtectionSubsteps, subKey],
      };
    });
  }

  function addCustomTask(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = customTitle.trim();
    if (!trimmed) return;
    updateState(
      (prev) => ({
        ...prev,
        customProtectionTasks: [
          {
            id: `custom-${Date.now()}`,
            title: trimmed,
            categoryLabel: customCat,
            done: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.customProtectionTasks,
        ],
      }),
      { action: "Added custom protection task", detail: trimmed }
    );
    setCustomTitle("");
  }

  function toggleCustomTask(id: string) {
    updateState((prev) => ({
      ...prev,
      customProtectionTasks: prev.customProtectionTasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    }));
  }

  function removeCustomTask(id: string) {
    updateState((prev) => ({
      ...prev,
      customProtectionTasks: prev.customProtectionTasks.filter((t) => t.id !== id),
    }));
  }

  const targetName = companyTarget.trim() || "[Company / Service Name]";
  const generatedLetter =
    requestType === "erasure"
      ? `Subject: Request for Personal Data Erasure / Account Deletion\n\nHello ${targetName} Privacy Team,\n\nI am writing to request the permanent deletion of my account and erasure of personal information associated with my account, pursuant to applicable data protection rights (such as GDPR Article 17 or equivalent regional privacy law).\n\nPlease confirm once deletion is complete or specify any narrow legal retention requirements.\n\nThank you.`
      : requestType === "access"
        ? `Subject: Personal Data Access Request\n\nHello ${targetName} Privacy Team,\n\nPursuant to applicable privacy rights (such as GDPR Article 15 or equivalent regional law), I would like to request access to a copy of the personal data you hold about my account, along with the categories of recipients and retention periods.\n\nThank you.`
        : `Subject: Opt-Out of Personal Data Sharing / Targeted Advertising\n\nHello ${targetName} Privacy Team,\n\nPlease opt my account out of third-party advertising sharing, profiling, and non-essential data transfers pursuant to applicable privacy laws.\n\nThank you.`;

  function copyTemplate() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(generatedLetter);
      setCopiedLetter(true);
      setTimeout(() => setCopiedLetter(false), 2000);
    }
  }

  const completedCount = state.completedProtectionActions.length;
  const percent = Math.round((completedCount / PROTECTION_ACTIONS.length) * 100);

  return (
    <AppShell
      stamp={t.pages.protection.stamp}
      title={t.pages.protection.title}
      subtitle={t.pages.protection.subtitle}
    >
      {/* Progress Overview */}
      <div className="mb-8 luma-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-success)]">
              PERSONAL PROTECTION PROGRESS
            </p>
            <h2 className="mt-1 text-2xl font-light">
              {completedCount} of {PROTECTION_ACTIONS.length} core actions completed ({percent}%)
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--color-steel)]">
            {recommendations.length} PENDING • {state.customProtectionTasks.length} CUSTOM TASKS
          </span>
        </div>
        <div className="mt-4 h-2 w-full rounded-full bg-[var(--color-canvas-secondary)] overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.4, ease: LUMA_EASE }}
            style={{ backgroundColor: "var(--color-luma-success)" }}
          />
        </div>
      </div>

      {/* Top Personalized Action Engine */}
      {recommendations.length > 0 && (
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-4 w-4 text-[var(--color-signal-violet)]" />
            <h2 className="font-mono text-xs tracking-[0.16em] uppercase text-[var(--color-almost-white)]">
              TOP PERSONALIZED RECOMMENDATIONS
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {recommendations.slice(0, 3).map(({ action, whyGenerated }) => (
              <div
                key={action.id}
                className="luma-card-subtle p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase text-[var(--color-luma-cyan)]">
                    {action.categoryLabel} • {action.importance}
                  </span>
                  <h3 className="mt-2 text-sm font-medium">{action.title}</h3>
                  <p className="mt-2 text-xs text-[var(--color-text-secondary)] leading-relaxed">
                    <strong className="text-[var(--color-almost-white)]">Why generated:</strong>{" "}
                    {whyGenerated}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleAction(action.id, action.title)}
                  className="mt-4 rounded-[8px] border border-[var(--color-border-strong)] px-3 py-1.5 text-xs hover:bg-[var(--color-surface)]"
                >
                  Mark Completed
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Custom Protection Task Builder */}
      <section className="mb-8 luma-card p-6 space-y-4">
        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-blue)]">
          CUSTOM PRIVACY GOALS &amp; TASKS
        </p>
        <form onSubmit={addCustomTask} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="Add your own action (e.g. Delete old gaming account, turn on Signal PIN)..."
            className="flex-1 rounded-[8px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-3.5 py-2 text-sm focus:border-[var(--color-signal-violet)] focus:outline-none"
          />
          <select
            value={customCat}
            onChange={(e) => setCustomCat(e.target.value)}
            className="rounded-[8px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-3 py-2 text-xs"
          >
            <option>Account Security</option>
            <option>Privacy Settings</option>
            <option>Digital Footprint</option>
            <option>Data Rights</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[var(--color-almost-white)] px-4 py-2 text-xs font-medium text-[var(--color-near-black)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Task
          </button>
        </form>

        {state.customProtectionTasks.length > 0 && (
          <div className="space-y-2 pt-2">
            {state.customProtectionTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-4 py-2.5 text-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleCustomTask(task.id)}
                  className="flex items-center gap-2.5 text-left"
                >
                  {task.done ? (
                    <CheckSquare className="h-4 w-4 text-[var(--color-luma-success)]" />
                  ) : (
                    <Square className="h-4 w-4 text-[var(--color-steel)]" />
                  )}
                  <span className={task.done ? "line-through opacity-70" : ""}>{task.title}</span>
                  <span className="font-mono text-[10px] text-[var(--color-steel)]">
                    ({task.categoryLabel})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => removeCustomTask(task.id)}
                  className="text-[var(--color-steel)] hover:text-[var(--color-luma-critical)]"
                  aria-label="Delete custom task"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Filters */}
      <div className="mb-5 space-y-2.5">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setCatFilter(tab.key)}
              className={`rounded-[8px] border px-3.5 py-1.5 text-xs transition-colors ${
                catFilter === tab.key
                  ? "border-[var(--color-almost-white)] bg-[var(--color-almost-white)] text-[var(--color-near-black)] font-medium"
                  : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase text-[var(--color-steel)]">
            Platform:
          </span>
          {PLATFORM_TABS.map((plat) => (
            <button
              key={plat}
              type="button"
              onClick={() => setPlatformFilter(plat)}
              className={`rounded-full border px-3 py-1 text-[11px] ${
                platformFilter === plat
                  ? "border-[var(--color-luma-cyan)] bg-[rgba(83,199,193,0.14)] text-[var(--color-almost-white)]"
                  : "border-[var(--color-border-hairline)] text-[var(--color-steel)]"
              }`}
            >
              {plat}
            </button>
          ))}
        </div>
      </div>

      {/* Core Action Checklist Cards with interactive substeps */}
      <div className="space-y-4">
        {filteredActions.map((action) => {
          const done = state.completedProtectionActions.includes(action.id);
          return (
            <div key={action.id} className="luma-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => toggleAction(action.id, action.title)}
                    className="mt-0.5 text-[var(--color-almost-white)]"
                    aria-label={
                      done ? `Mark ${action.title} incomplete` : `Mark ${action.title} complete`
                    }
                  >
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 text-[var(--color-luma-success)]" />
                    ) : (
                      <Circle className="h-5 w-5 text-[var(--color-steel)]" />
                    )}
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase text-[var(--color-luma-blue)]">
                        {action.categoryLabel}
                      </span>
                      <span className="rounded-full border border-[var(--color-border-hairline)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-steel)]">
                        {action.importance} • {action.platform}
                      </span>
                    </div>
                    <h3 className={`mt-1 text-base font-medium ${done ? "line-through opacity-70" : ""}`}>
                      {action.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                      {action.description}
                    </p>
                  </div>
                </div>

                <a
                  href={action.officialGuidanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[var(--color-luma-blue)] hover:underline shrink-0"
                >
                  {action.officialGuidanceLabel}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 text-xs">
                <div>
                  <p className="font-mono text-[10px] uppercase text-[var(--color-steel)]">
                    Why It Matters
                  </p>
                  <p className="mt-1 text-[var(--color-text-secondary)] leading-relaxed">
                    {action.reason}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-[var(--color-luma-cyan)] mb-2">
                    Interactive Step Checklist
                  </p>
                  <div className="space-y-1.5">
                    {action.instructions.map((step, i) => {
                      const subKey = `${action.id}:${i}`;
                      const checked = state.completedProtectionSubsteps.includes(subKey);
                      return (
                        <button
                          key={subKey}
                          type="button"
                          onClick={() => toggleSubstep(subKey)}
                          className="flex w-full items-start gap-2 text-left text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
                        >
                          {checked ? (
                            <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-luma-success)]" />
                          ) : (
                            <Square className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-steel)]" />
                          )}
                          <span className={checked ? "line-through opacity-70" : ""}>{step}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Data Rights & Request Letter Builder */}
      <section className="mt-12 luma-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-5">
          <div className="flex items-start gap-3">
            <Scale className="h-5 w-5 text-[var(--color-luma-cyan)] mt-1" />
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                PRIVACY RIGHTS &amp; TEMPLATE BUILDER
              </p>
              <h2 className="mt-1 text-xl font-medium">
                Personal Data Rights (GDPR &amp; Regional Laws)
              </h2>
              <p className="mt-1 text-xs text-[var(--color-text-secondary)] max-w-2xl">
                LUMA never sends legal requests automatically. Draft a clean template here and send
                it yourself through an organization&apos;s official privacy portal.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Request Letter Generator */}
        <div className="rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] p-5 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={companyTarget}
              onChange={(e) => setCompanyTarget(e.target.value)}
              placeholder="Service / company name (e.g. ExampleShop)"
              className="rounded-[8px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-3.5 py-2 text-xs"
            />
            <div className="flex gap-2">
              {(
                [
                  { id: "erasure", label: "Deletion (Art. 17)" },
                  { id: "access", label: "Access Copy (Art. 15)" },
                  { id: "optout", label: "Ad Opt-Out" },
                ] as const
              ).map((rt) => (
                <button
                  key={rt.id}
                  type="button"
                  onClick={() => setRequestType(rt.id)}
                  className={`flex-1 rounded-[8px] border px-2.5 py-2 text-[11px] ${
                    requestType === rt.id
                      ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.16)] font-medium"
                      : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
                  }`}
                >
                  {rt.label}
                </button>
              ))}
            </div>
          </div>

          <pre className="whitespace-pre-wrap rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-4 font-mono text-[11px] text-[var(--color-text-secondary)]">
            {generatedLetter}
          </pre>

          <button
            type="button"
            onClick={copyTemplate}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-almost-white)] bg-[var(--color-almost-white)] px-4 py-2 text-xs font-medium text-[var(--color-near-black)]"
          >
            <Copy className="h-3.5 w-3.5" />
            {copiedLetter ? "Copied Template!" : "Copy Request Template"}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PRIVACY_RIGHTS_GUIDE.map((right) => (
            <div
              key={right.id}
              className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 space-y-2 text-xs"
            >
              <p className="font-mono text-[10px] text-[var(--color-luma-blue)]">
                {right.jurisdictionNote}
              </p>
              <h3 className="text-sm font-medium text-[var(--color-almost-white)]">
                {right.title}
              </h3>
              <p className="text-[var(--color-text-secondary)]">{right.summary}</p>
              <p className="text-[11px] text-[var(--color-steel)]">
                <strong>Scope:</strong> {right.whenItApplies}
              </p>
              <p className="text-[11px] text-[var(--color-luma-cyan)]">
                <strong>How to exercise:</strong> {right.howToExercise}
              </p>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
