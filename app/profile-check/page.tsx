"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Eye, ShieldCheck, UserCheck } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";
import { useLuma } from "@/hooks/useLuma";
import { SUSPICIOUS_PROFILE_SAMPLES } from "@/lib/data/safety";

export default function ProfileRealityCheckPage() {
  const { state, updateState, t } = useLuma();
  const [selectedId, setSelectedId] = useState(SUSPICIOUS_PROFILE_SAMPLES[0].id);
  const [revealedFlags, setRevealedFlags] = useState<Record<string, boolean>>({});

  const profile =
    SUSPICIOUS_PROFILE_SAMPLES.find((p) => p.id === selectedId) ||
    SUSPICIOUS_PROFILE_SAMPLES[0];

  const chosenOptionId = state.checkedRealityProfiles[profile.id];
  const chosenOption = profile.options.find((o) => o.id === chosenOptionId);

  function selectAnswer(optionId: string) {
    updateState(
      (prev) => ({
        ...prev,
        checkedRealityProfiles: {
          ...prev.checkedRealityProfiles,
          [profile.id]: optionId,
        },
      }),
      {
        action: "Completed Profile Reality Check",
        detail: `Evaluated training profile ${profile.handle}.`,
      }
    );
    setRevealedFlags((prev) => ({ ...prev, [profile.id]: true }));
  }

  return (
    <AppShell
      stamp={t.pages.profileCheck.stamp}
      title={t.pages.profileCheck.title}
      subtitle={t.pages.profileCheck.subtitle}
    >
      <div className="mb-6 flex flex-wrap gap-2">
        {SUSPICIOUS_PROFILE_SAMPLES.map((sample) => {
          const active = sample.id === profile.id;
          const answered = Boolean(state.checkedRealityProfiles[sample.id]);
          return (
            <button
              key={sample.id}
              type="button"
              onClick={() => setSelectedId(sample.id)}
              className={`inline-flex items-center gap-2 rounded-[8px] border px-4 py-2 text-xs transition-colors ${
                active
                  ? "border-[var(--color-almost-white)] bg-[var(--color-almost-white)] text-[var(--color-near-black)] font-medium"
                  : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>{sample.handle}</span>
              {answered && (
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-luma-success)]" />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={profile.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: LUMA_EASE }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left: Training Profile */}
          <div className="luma-card p-6 lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-4">
              <span className="rounded-full bg-[rgba(175,80,255,0.16)] px-3 py-1 font-mono text-[10px] uppercase text-[var(--color-lavender-mist)]">
                TRAINING CASE
              </span>
              <span className="font-mono text-[11px] text-[var(--color-steel)]">
                {profile.platformType}
              </span>
            </div>

            <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-5 space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] font-mono text-sm">
                  {profile.displayName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-base font-medium text-[var(--color-almost-white)]">
                    {profile.displayName}
                  </h2>
                  <p className="font-mono text-xs text-[var(--color-luma-cyan)]">
                    {profile.handle}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[var(--color-text-secondary)]">{profile.bio}</p>

              <div className="flex flex-wrap gap-4 border-t border-[var(--color-border-hairline)] pt-3 font-mono text-[11px] text-[var(--color-steel)]">
                <span>{profile.accountAgeLabel}</span>
                <span>{profile.followerRatioLabel}</span>
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)] mb-2">
                MESSAGES SENT TO TARGET
              </p>
              <div className="space-y-2.5">
                {profile.recentMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-4 py-3 text-sm text-[var(--color-almost-white)]"
                  >
                    &ldquo;{msg}&rdquo;
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setRevealedFlags((prev) => ({
                  ...prev,
                  [profile.id]: !prev[profile.id],
                }))
              }
              className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--color-border-strong)] px-4 py-2 text-xs hover:bg-[var(--color-surface-elevated)]"
            >
              <Eye className="h-3.5 w-3.5" />
              {revealedFlags[profile.id] ? "Hide Pattern Clues" : "Inspect Pattern Clues"}
            </button>
          </div>

          {/* Right: Decision & Red Flags */}
          <div className="luma-card p-6 lg:col-span-6 space-y-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-blue)]">
                SAFER DECISION CHECK
              </p>
              <h3 className="mt-1.5 text-lg font-medium">{profile.question}</h3>

              <div className="mt-4 space-y-2.5">
                {profile.options.map((opt) => {
                  const selected = chosenOptionId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectAnswer(opt.id)}
                      className={`w-full rounded-[10px] border p-4 text-left text-xs transition-colors ${
                        selected
                          ? opt.isSafe
                            ? "border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.12)]"
                            : "border-[var(--color-luma-warning)] bg-[rgba(230,179,90,0.12)]"
                          : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] hover:border-[var(--color-border-strong)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {chosenOption && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[12px] border p-4 text-xs space-y-2"
                style={{
                  borderColor: chosenOption.isSafe
                    ? "var(--color-luma-success)"
                    : "var(--color-luma-warning)",
                  backgroundColor: chosenOption.isSafe
                    ? "rgba(54, 185, 130, 0.1)"
                    : "rgba(230, 179, 90, 0.1)",
                }}
              >
                <p className="font-medium flex items-center gap-1.5 text-[var(--color-almost-white)]">
                  {chosenOption.isSafe ? (
                    <ShieldCheck className="h-4 w-4 text-[var(--color-luma-success)]" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-[var(--color-luma-warning)]" />
                  )}
                  {chosenOption.feedback}
                </p>
                <p className="text-[var(--color-text-secondary)]">
                  <strong>Safer approach:</strong> {chosenOption.saferAlternative}
                </p>
              </motion.div>
            )}

            {revealedFlags[profile.id] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border-t border-[var(--color-border-hairline)] pt-5 space-y-3"
              >
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-warning)]">
                  PATTERN SIGNALS IDENTIFIED
                </p>
                {profile.redFlags.map((flag) => (
                  <div
                    key={flag.id}
                    className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3.5 text-xs"
                  >
                    <span className="font-mono text-[10px] uppercase text-[var(--color-luma-warning)]">
                      {flag.category}
                    </span>
                    <p className="mt-1 font-medium text-[var(--color-almost-white)]">
                      {flag.clue}
                    </p>
                    <p className="mt-1 text-[var(--color-text-secondary)]">{flag.explanation}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </AppShell>
  );
}
