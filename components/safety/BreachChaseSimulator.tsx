"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  CheckCircle2,
  CheckSquare,
  Crosshair,
  Lock,
  RotateCcw,
  ShieldCheck,
  Square,
} from "lucide-react";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";
import { useLuma } from "@/hooks/useLuma";

type ChasePhase = 1 | 2 | 3 | 4;

const TRACE_CLUES = [
  {
    id: "domain",
    stepLabel: "01. Link Domain",
    title: "Unverified Prize URL",
    detail:
      "The link uses unencrypted http:// and points to claim-prize-fast.example.invalid—unrelated to any real store or sweepstakes you entered.",
  },
  {
    id: "source",
    stepLabel: "02. Leak Trail",
    title: "Matched Marketing Contact Dump",
    detail:
      "Scammers cross-reference emails leaked from older third-party incidents to send personalized 'you won a prize' messages at scale.",
  },
  {
    id: "scope",
    stepLabel: "03. Exposure Scope",
    title: "Email + Handle Exposed (Password Reuse Risk)",
    detail:
      "Only the breached service's stored email and username leaked—not unrelated accounts—unless you reused the same password elsewhere.",
  },
];

const CONTAINMENT_CONTROLS = [
  {
    id: "rotate-pw",
    title: "Rotate breached password & replace any reused passwords",
    detail: "Switch to a unique 14+ character password via a password manager.",
  },
  {
    id: "email-mfa",
    title: "Confirm App-Based MFA / Passkey on Primary Email",
    detail: "Stops credential-stuffing logins even if an old password leaked.",
  },
  {
    id: "sessions",
    title: "Sign out unrecognized active sessions & OAuth apps",
    detail: "Clear stale logins in your primary account's Security -> Devices panel.",
  },
  {
    id: "block",
    title: "Block & report prize-bait sender; watch for follow-ups",
    detail: "Leaked contact lists can trigger waves of phishing DMs over the next weeks.",
  },
];

export function BreachChaseSimulator() {
  const { updateState } = useLuma();
  const [phase, setPhase] = useState<ChasePhase>(1);
  const [messageIncomingKey, setMessageIncomingKey] = useState(1);
  const [phase1Choice, setPhase1Choice] = useState<"clicked" | "traced" | null>(null);
  const [discoveredClues, setDiscoveredClues] = useState<string[]>(["domain"]);
  const [activeClueId, setActiveClueId] = useState<string>("domain");
  const [executedControls, setExecutedControls] = useState<string[]>([]);
  const [showDebriefQuiz, setShowDebriefQuiz] = useState(false);
  const [debriefAnswer, setDebriefAnswer] = useState<number | null>(null);

  function triggerNewSimulatedMessage() {
    setMessageIncomingKey((k) => k + 1);
    setPhase(1);
    setPhase1Choice(null);
    setDiscoveredClues(["domain"]);
    setActiveClueId("domain");
    setExecutedControls([]);
    setShowDebriefQuiz(false);
    setDebriefAnswer(null);
  }

  function inspectClue(id: string) {
    setActiveClueId(id);
    if (!discoveredClues.includes(id)) {
      setDiscoveredClues((prev) => [...prev, id]);
    }
  }

  function toggleControl(id: string) {
    setExecutedControls((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function finishContainment() {
    setPhase(4);
    updateState(
      (prev) => ({
        ...prev,
        completedSafetyScenarios: {
          ...prev.completedSafetyScenarios,
          "breach-chase-4phase": {
            decisionId: phase1Choice === "traced" ? "safe-chase" : "recovered-chase",
            outcome: "safe",
          },
        },
      }),
      {
        action: "Completed 4-Phase Breach Chase",
        detail: "Traced simulated prize-bait message and executed containment controls.",
      }
    );
  }

  const activeClue = TRACE_CLUES.find((c) => c.id === activeClueId) || TRACE_CLUES[0];
  const containmentPercent = Math.round(
    (executedControls.length / CONTAINMENT_CONTROLS.length) * 100
  );

  return (
    <div className="space-y-6">
      {/* Control Bar + 4-Phase Progress Stepper */}
      <div className="luma-card p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[rgba(175,80,255,0.45)] bg-[rgba(175,80,255,0.14)] text-[var(--color-lavender-mist)]">
              <Crosshair className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
                SIMULATED INCIDENT CONTROL • 4 PHASES
              </p>
              <h2 className="text-lg sm:text-xl font-medium">
                Prize-Bait &amp; Data Breach Chase
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={triggerNewSimulatedMessage}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] px-4 py-2 text-xs font-medium hover:border-[var(--color-signal-violet)] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[var(--color-signal-violet)]" />
            Trigger Simulated Message / Restart
          </button>
        </div>

        {/* 4-Phase Interactive Stepper */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(
            [
              { num: 1, label: "Phase 1: Bait Message" },
              { num: 2, label: "Phase 2: Chase Trail" },
              { num: 3, label: "Phase 3: Contain Breach" },
              { num: 4, label: "Phase 4: Debrief" },
            ] as const
          ).map((step) => {
            const isCurrent = phase === step.num;
            const isDone = phase > step.num;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => {
                  if (step.num <= phase) setPhase(step.num);
                }}
                disabled={step.num > phase}
                className={`rounded-[10px] border px-3 py-2.5 text-left text-xs transition-all ${
                  isCurrent
                    ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.16)] text-[var(--color-almost-white)] font-medium"
                    : isDone
                      ? "border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.1)] text-[var(--color-luma-success)]"
                      : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] text-[var(--color-steel)] opacity-60"
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Phase Stage */}
      <AnimatePresence mode="wait">
        {phase === 1 && (
          <motion.div
            key={`phase1-${messageIncomingKey}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: LUMA_EASE }}
            className="luma-card p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-[var(--color-luma-warning)]">
                <BellRing className="h-4 w-4 animate-bounce" />
                INCOMING SIMULATED MESSAGE (PHASE 1 OF 4)
              </span>
              <span className="rounded-full bg-[rgba(175,80,255,0.18)] px-3 py-1 font-mono text-[10px] uppercase text-[var(--color-lavender-mist)]">
                Simulated Training Alert
              </span>
            </div>

            {/* Simulated Prize Message Card */}
            <div className="rounded-[16px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-[var(--color-steel)] border-b border-[var(--color-border-hairline)] pb-2.5">
                <span>
                  From: <strong className="text-[var(--color-almost-white)]">@RewardDesk_Alert</strong>
                </span>
                <span className="font-mono text-[10px]">Just now • Direct Message</span>
              </div>

              <p className="text-base sm:text-lg font-medium text-[var(--color-almost-white)]">
                &ldquo;Hey, you won a prize, just click this link and we will give you your
                prize.&rdquo;
              </p>

              <div className="rounded-[10px] border border-[rgba(230,179,90,0.4)] bg-[rgba(230,179,90,0.08)] px-4 py-2.5 font-mono text-xs text-[var(--color-luma-warning)] break-all">
                Link preview: http://claim-prize-fast.example.invalid/reward?ref=leak-2026
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                HOW DO YOU RESPOND?
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPhase1Choice("clicked")}
                  className={`rounded-[12px] border p-4 text-left text-sm transition-colors ${
                    phase1Choice === "clicked"
                      ? "border-[var(--color-luma-critical)] bg-[rgba(219,113,128,0.14)]"
                      : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] hover:border-[var(--color-border-strong)]"
                  }`}
                >
                  Click the link immediately to claim the prize
                </button>

                <button
                  type="button"
                  onClick={() => setPhase1Choice("traced")}
                  className={`rounded-[12px] border p-4 text-left text-sm font-medium transition-colors ${
                    phase1Choice === "traced"
                      ? "border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.14)] text-[var(--color-almost-white)]"
                      : "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.14)] text-[var(--color-almost-white)] hover:bg-[rgba(175,80,255,0.22)]"
                  }`}
                >
                  Do NOT click — trace the sender &amp; chase how they got my contact →
                </button>
              </div>
            </div>

            {phase1Choice === "traced" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[12px] border border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.12)] p-4 space-y-3 text-xs"
              >
                <p className="font-medium text-[var(--color-luma-success)] flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  Smart Move — Link Avoided!
                </p>
                <p className="text-[var(--color-text-secondary)]">
                  You refused to click the unverified HTTP prize link. Next, trace how the scammer
                  obtained your contact details in the first place.
                </p>
                <button
                  type="button"
                  onClick={() => setPhase(2)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-luma-success)] px-5 py-2 text-xs font-medium text-[#08080c]"
                >
                  Proceed to Phase 2: Chase the Trail
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}

            {phase1Choice === "clicked" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[12px] border border-[var(--color-luma-critical)] bg-[rgba(219,113,128,0.12)] p-4 space-y-3 text-xs"
              >
                <p className="font-medium text-[var(--color-luma-critical)] flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  Simulated Trap Detected!
                </p>
                <p className="text-[var(--color-text-secondary)]">
                  The fake prize page asks you to &ldquo;sign in with your email to verify
                  delivery.&rdquo; In reality, attackers sent this bait because your contact info
                  appeared in an external breach list. Don&apos;t stop here—chase the trail to lock
                  down your accounts!
                </p>
                <button
                  type="button"
                  onClick={() => setPhase(2)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-signal-violet)] px-5 py-2 text-xs font-medium text-white"
                >
                  Pivot &amp; Chase the Source
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {phase === 2 && (
          <motion.div
            key="phase2"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: LUMA_EASE }}
            className="luma-card p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-hairline)] pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-cyan)]">
                  PHASE 2 OF 4 • CHASE THE TRAIL
                </p>
                <h3 className="mt-1 text-xl font-medium">
                  Trace Where the Scammer Got Your Contact Details
                </h3>
                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  Click all 3 trace nodes below to follow the path from the prize DM back to the
                  underlying data exposure.
                </p>
              </div>
              <span className="font-mono text-xs text-[var(--color-lavender-mist)]">
                {discoveredClues.length}/3 CLUES TRACED
              </span>
            </div>

            {/* Animated SVG Trace Graph */}
            <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4">
              <svg viewBox="0 0 600 130" className="w-full h-auto" role="img" aria-label="Breach chase path diagram">
                <line x1="150" y1="65" x2="230" y2="65" stroke="var(--color-signal-violet)" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="370" y1="65" x2="450" y2="65" stroke="var(--color-luma-warning)" strokeWidth="2" strokeDasharray="4 4" />

                <motion.circle
                  r="4"
                  fill="var(--color-lavender-mist)"
                  animate={{ cx: [150, 230, 370, 450], cy: [65, 65, 65, 65] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                />

                <g onClick={() => inspectClue("domain")} className="cursor-pointer">
                  <rect
                    x="14"
                    y="34"
                    width="136"
                    height="62"
                    rx="11"
                    fill="var(--color-surface)"
                    stroke={activeClueId === "domain" ? "var(--color-signal-violet)" : "var(--color-border-strong)"}
                    strokeWidth={activeClueId === "domain" ? 2 : 1.2}
                  />
                  <text x="82" y="60" textAnchor="middle" fill="var(--color-almost-white)" fontSize="10.5" fontWeight="600">
                    1. Prize Bait DM
                  </text>
                  <text x="82" y="77" textAnchor="middle" fill="var(--color-lavender-mist)" fontSize="9">
                    Inspect URL
                  </text>
                </g>

                <g onClick={() => inspectClue("source")} className="cursor-pointer">
                  <rect
                    x="230"
                    y="34"
                    width="140"
                    height="62"
                    rx="11"
                    fill="var(--color-surface)"
                    stroke={activeClueId === "source" ? "var(--color-luma-cyan)" : "var(--color-border-strong)"}
                    strokeWidth={activeClueId === "source" ? 2 : 1.2}
                  />
                  <text x="300" y="60" textAnchor="middle" fill="var(--color-almost-white)" fontSize="10.5" fontWeight="600">
                    2. Contact Match
                  </text>
                  <text x="300" y="77" textAnchor="middle" fill="var(--color-luma-cyan)" fontSize="9">
                    Trace Leak Source
                  </text>
                </g>

                <g onClick={() => inspectClue("scope")} className="cursor-pointer">
                  <rect
                    x="450"
                    y="34"
                    width="136"
                    height="62"
                    rx="11"
                    fill="var(--color-surface)"
                    stroke={activeClueId === "scope" ? "var(--color-luma-warning)" : "var(--color-border-strong)"}
                    strokeWidth={activeClueId === "scope" ? 2 : 1.2}
                  />
                  <text x="518" y="60" textAnchor="middle" fill="var(--color-almost-white)" fontSize="10.5" fontWeight="600">
                    3. Data Breach
                  </text>
                  <text x="518" y="77" textAnchor="middle" fill="var(--color-luma-warning)" fontSize="9">
                    Check Scope
                  </text>
                </g>
              </svg>
            </div>

            {/* Clue Selector & Reveal */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {TRACE_CLUES.map((clue) => {
                const seen = discoveredClues.includes(clue.id);
                const active = activeClueId === clue.id;
                return (
                  <button
                    key={clue.id}
                    type="button"
                    onClick={() => inspectClue(clue.id)}
                    className={`rounded-[12px] border p-3.5 text-left text-xs transition-colors ${
                      active
                        ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.14)]"
                        : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[var(--color-steel)]">
                        {clue.stepLabel}
                      </span>
                      {seen && <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-luma-success)]" />}
                    </div>
                    <p className="mt-1 font-medium text-[var(--color-almost-white)]">{clue.title}</p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-[12px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] p-4 text-sm text-[var(--color-text-secondary)]">
              <strong className="text-[var(--color-almost-white)]">{activeClue.title}:</strong>{" "}
              {activeClue.detail}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPhase(3)}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-signal-violet)] px-6 py-2.5 text-sm font-medium text-white"
              >
                {discoveredClues.length < 3
                  ? "Continue to Containment (Recommended: Trace All 3)"
                  : "Proceed to Phase 3: Contain the Breach"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {phase === 3 && (
          <motion.div
            key="phase3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: LUMA_EASE }}
            className="luma-card p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-success)]">
                  PHASE 3 OF 4 • SIMULATED BREACH CONTAINMENT CONSOLE
                </p>
                <h3 className="mt-1 text-xl font-medium">
                  Lock Down Your Accounts &amp; Contain the Leak
                </h3>
                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  Activate each defensive control below to stop follow-on credential stuffing and
                  account takeover.
                </p>
              </div>
              <span className="font-mono text-sm text-[var(--color-luma-success)]">
                {containmentPercent}% CONTAINED
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-[var(--color-canvas)] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[var(--color-luma-success)]"
                animate={{ width: `${containmentPercent}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>

            <div className="space-y-2.5">
              {CONTAINMENT_CONTROLS.map((ctrl) => {
                const active = executedControls.includes(ctrl.id);
                return (
                  <button
                    key={ctrl.id}
                    type="button"
                    onClick={() => toggleControl(ctrl.id)}
                    className={`flex w-full items-start gap-3 rounded-[12px] border p-4 text-left transition-all ${
                      active
                        ? "border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.1)]"
                        : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] hover:border-[var(--color-border-strong)]"
                    }`}
                  >
                    {active ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-luma-success)]" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-steel)]" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-[var(--color-almost-white)]">
                        {ctrl.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                        {ctrl.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                disabled={executedControls.length < CONTAINMENT_CONTROLS.length}
                onClick={finishContainment}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-luma-success)] px-6 py-2.5 text-sm font-medium text-[#08080c] disabled:opacity-40"
              >
                <Lock className="h-4 w-4" />
                Complete Incident Response
              </button>
            </div>
          </motion.div>
        )}

        {phase === 4 && (
          <motion.div
            key="phase4"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: LUMA_EASE }}
            className="luma-card p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-6 w-6 text-[var(--color-luma-success)]" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-success)]">
                    PHASE 4 OF 4 • INCIDENT CONTAINED &amp; DEBRIEF
                  </p>
                  <h3 className="text-xl font-medium">
                    You Chased the Bait &amp; Contained the Breach
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={triggerNewSimulatedMessage}
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border-strong)] px-3.5 py-2 text-xs hover:bg-[var(--color-surface-elevated)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Simulation
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 text-xs">
              {[
                { step: "1. Intercepted", note: "Rejected 'You won a prize' link bait" },
                { step: "2. Chased Trail", note: "Connected DM to leaked contact list" },
                { step: "3. Contained", note: "Rotated passwords + verified email MFA" },
                { step: "4. Hardened", note: "Blocked sender & revoked old sessions" },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-[12px] border border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.08)] p-3.5"
                >
                  <p className="font-mono text-[11px] font-medium text-[var(--color-luma-success)]">
                    {s.step}
                  </p>
                  <p className="mt-1 text-[var(--color-text-secondary)]">{s.note}</p>
                </div>
              ))}
            </div>

            {/* Debrief Check (Revealed on user action for Demo Day pacing) */}
            {!showDebriefQuiz ? (
              <div className="rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase text-[var(--color-lavender-mist)]">
                    OPTIONAL KNOWLEDGE CHECK
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    Incident containment is complete. Open the debrief question whenever you are ready.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDebriefQuiz(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-signal-violet)] px-5 py-2 text-xs font-medium text-white"
                >
                  Open Final Debrief Question
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] p-5 space-y-3">
                <p className="font-mono text-[10px] uppercase text-[var(--color-lavender-mist)]">
                  FINAL DEBRIEF CHECK
                </p>
                <p className="text-sm font-medium">
                  Why do scammers frequently send &ldquo;Hey, you won a prize&rdquo; messages right
                  after a company experiences a contact-list data breach?
                </p>
                <div className="space-y-2 text-xs">
                  {[
                    "They use leaked emails/phones to run mass social-engineering lures hoping you will enter passwords or card details",
                    "Because every breach automatically gives attackers full access to your phone camera",
                    "Because clicking a random prize link removes old breaches",
                  ].map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDebriefAnswer(idx)}
                      className={`w-full rounded-[8px] border px-3.5 py-2.5 text-left transition-colors ${
                        debriefAnswer === idx
                          ? idx === 0
                            ? "border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.14)]"
                            : "border-[var(--color-luma-warning)] bg-[rgba(230,179,90,0.14)]"
                          : "border-[var(--color-border-hairline)] bg-[var(--color-surface)]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {debriefAnswer !== null && (
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    {debriefAnswer === 0 ? (
                      <span className="text-[var(--color-luma-success)]">
                        ✓ Exactly right! A leaked contact list fuels phishing lures, and unique
                        passwords + MFA keep your core accounts protected.
                      </span>
                    ) : (
                      <span className="text-[var(--color-luma-warning)]">
                        Not quite — leaked contact lists only give scammers your address to target you
                        with bait; unique passwords + MFA keep your other accounts safe.
                      </span>
                    )}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
