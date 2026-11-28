"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { InteractiveModuleStage } from "@/components/learning/InteractiveModuleStage";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";
import { useLuma } from "@/hooks/useLuma";
import { LEARNING_MODULES } from "@/lib/data/learning";
import type { LearningModule } from "@/types/luma";

const PILLAR_FILTERS: ("ALL" | LearningModule["pillar"])[] = [
  "ALL",
  "DISCOVER",
  "UNDERSTAND",
  "PROTECT",
];

export default function LearningCenterPage() {
  const { state, updateState, t } = useLuma();
  const [pillarFilter, setPillarFilter] = useState<"ALL" | LearningModule["pillar"]>("ALL");
  const [selectedId, setSelectedId] = useState(LEARNING_MODULES[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const filteredModules = useMemo(
    () =>
      pillarFilter === "ALL"
        ? LEARNING_MODULES
        : LEARNING_MODULES.filter((m) => m.pillar === pillarFilter),
    [pillarFilter]
  );

  const currentIdx = LEARNING_MODULES.findIndex((m) => m.id === selectedId);
  const mod = LEARNING_MODULES[currentIdx] || LEARNING_MODULES[0];
  const selectedQuizIndex = quizAnswers[mod.id];
  const isCompleted = state.completedLearningModules.includes(mod.id);
  const progressPercent = Math.round(
    (state.completedLearningModules.length / LEARNING_MODULES.length) * 100
  );

  function openModule(id: string) {
    setSelectedId(id);
    if (!state.exploredTopics.includes(id)) {
      updateState((prev) => ({
        ...prev,
        exploredTopics: [id, ...prev.exploredTopics].slice(0, 10),
      }));
    }
  }

  function answerQuiz(idx: number) {
    setQuizAnswers((prev) => ({ ...prev, [mod.id]: idx }));
    if (idx === mod.quiz.correctIndex && !isCompleted) {
      updateState(
        (prev) => ({
          ...prev,
          completedLearningModules: [...prev.completedLearningModules, mod.id],
        }),
        { action: "Completed Learning Module", detail: mod.title }
      );
    }
  }

  return (
    <AppShell
      stamp={t.pages.learning.stamp}
      title={t.pages.learning.title}
      subtitle={t.pages.learning.subtitle}
    >
      {/* Top Progress + Pillar Filters */}
      <div className="mb-6 luma-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {PILLAR_FILTERS.map((pf) => (
              <button
                key={pf}
                type="button"
                onClick={() => setPillarFilter(pf)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase transition-colors ${
                  pillarFilter === pf
                    ? "bg-[var(--color-signal-violet)] text-white"
                    : "border border-[var(--color-border-hairline)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
                }`}
              >
                {pf}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="text-[var(--color-luma-cyan)]">
              {state.completedLearningModules.length}/{LEARNING_MODULES.length} {t.pages.learning.completed} (
              {progressPercent}%)
            </span>
            <span className="hidden sm:inline text-[var(--color-steel)]">
              TONE: {state.profile.audienceMode.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-[var(--color-canvas)] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-[var(--color-signal-violet)]"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: LUMA_EASE }}
          />
        </div>
      </div>

      {/* Main Split: Topic List + Interactive Stage */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-1.5 lg:col-span-4 max-h-[760px] overflow-y-auto pr-1">
          {filteredModules.map((m) => {
            const globalIdx = LEARNING_MODULES.findIndex((x) => x.id === m.id);
            const active = m.id === mod.id;
            const done = state.completedLearningModules.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => openModule(m.id)}
                className={`w-full rounded-[12px] border p-3.5 text-left transition-all ${
                  active
                    ? "border-[var(--color-signal-violet)] bg-[var(--color-surface-elevated)]"
                    : "border-[var(--color-border-hairline)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[var(--color-steel)]">
                    {String(globalIdx + 1).padStart(2, "0")} • {m.pillar} • {m.readingTime}
                  </span>
                  {done && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-luma-success)]" />
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-[var(--color-almost-white)]">
                  {m.title}
                </p>
              </button>
            );
          })}
        </div>

        <div className="luma-card p-6 sm:p-8 lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={mod.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: LUMA_EASE }}
              className="space-y-6"
            >
              <div className="border-b border-[var(--color-border-hairline)] pb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-luma-cyan)]">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>
                      {t.pages.learning.module.toUpperCase()} {String(currentIdx + 1).padStart(2, "0")} • {mod.pillar} •{" "}
                      {mod.readingTime}
                    </span>
                  </div>
                  <h2 className="mt-2 text-2xl font-normal tracking-tight">{mod.title}</h2>
                  <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                    {mod.summary}
                  </p>
                </div>

                {isCompleted && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(54,185,130,0.14)] px-3 py-1 font-mono text-[10px] uppercase text-[var(--color-luma-success)]">
                    <CheckCircle2 className="h-3 w-3" />
                    {t.pages.learning.completed}
                  </span>
                )}
              </div>

              {/* Topic-Specific Interactive Animated Visual Stage */}
              <InteractiveModuleStage type={mod.illustrationType} />

              <div className="space-y-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {mod.explanation.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 text-xs">
                <p className="font-mono text-[10px] uppercase text-[var(--color-luma-blue)]">
                  Practical Example
                </p>
                <p className="mt-1.5 text-[var(--color-almost-white)] leading-relaxed">
                  {mod.practicalExample}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-steel)] mb-2">
                  Key Takeaways
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-[var(--color-text-secondary)]">
                  {mod.keyPoints.map((kp) => (
                    <li key={kp}>{kp}</li>
                  ))}
                </ul>
              </div>

              {/* Knowledge Check */}
              <div className="rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] p-5 space-y-3">
                <p className="font-mono text-[10px] uppercase text-[var(--color-lavender-mist)] flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--color-signal-violet)]" />
                  {t.pages.learning.quizTitle}
                </p>
                <p className="text-sm font-medium">{mod.quiz.question}</p>
                <div className="space-y-2">
                  {mod.quiz.options.map((opt, idx) => {
                    const isPicked = selectedQuizIndex === idx;
                    const isRight = idx === mod.quiz.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => answerQuiz(idx)}
                        className={`w-full rounded-[8px] border px-3.5 py-2.5 text-left text-xs transition-colors ${
                          isPicked
                            ? isRight
                              ? "border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.14)]"
                              : "border-[var(--color-luma-warning)] bg-[rgba(230,179,90,0.14)]"
                            : "border-[var(--color-border-hairline)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedQuizIndex !== undefined && (
                  <p className="text-xs text-[var(--color-text-secondary)] pt-1">
                    {selectedQuizIndex === mod.quiz.correctIndex ? `✓ ${t.pages.learning.correct} ` : `${t.pages.learning.tryAgain} — `}
                    {mod.quiz.explanation}
                  </p>
                )}
              </div>

              {/* Footer Prev / Next + Protection Action Link */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-hairline)] pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIdx <= 0}
                    onClick={() => openModule(LEARNING_MODULES[currentIdx - 1].id)}
                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border-hairline)] px-3 py-1.5 text-xs disabled:opacity-35"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {t.common.previous}
                  </button>
                  <button
                    type="button"
                    disabled={currentIdx >= LEARNING_MODULES.length - 1}
                    onClick={() => openModule(LEARNING_MODULES[currentIdx + 1].id)}
                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border-strong)] px-3 py-1.5 text-xs disabled:opacity-35"
                  >
                    {t.pages.learning.nextModule}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <Link
                  href="/protection"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-luma-blue)] hover:underline"
                >
                  {t.nav.protection}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </AppShell>
  );
}
