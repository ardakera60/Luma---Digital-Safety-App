"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Lock } from "lucide-react";
import { LumaLogo } from "@/components/brand/LumaLogo";
import { useLuma } from "@/hooks/useLuma";
import type { AudienceMode } from "@/types/luma";

const GOAL_OPTIONS = [
  "Understand my online footprint",
  "Learn about data collection",
  "Understand data sharing",
  "Improve privacy",
  "Learn about online threats",
  "Understand data breaches",
];

const INTEREST_OPTIONS = [
  "Social media visibility",
  "App permissions & location",
  "Cookies & ad tracking",
  "Data brokers & privacy rights",
  "Spotting fake profiles & scams",
  "Account security & MFA",
];

export default function OnboardingPage() {
  const router = useRouter();
  const { state, updateState } = useLuma();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [goals, setGoals] = useState<string[]>(state.profile.goals);
  const [interests, setInterests] = useState<string[]>(state.profile.interests);
  const [audienceMode, setAudienceMode] = useState<AudienceMode>(
    state.profile.audienceMode
  );
  const [aiConsent, setAiConsent] = useState<boolean>(state.consent.aiAssistantOptIn);
  const [socialAnswer, setSocialAnswer] = useState<string>(
    state.footprintAnswers["fp-social-reviewed"] || ""
  );
  const [locationAnswer, setLocationAnswer] = useState<string>(
    state.footprintAnswers["fp-location-know"] || ""
  );

  function toggleItem(list: string[], item: string, setter: (next: string[]) => void) {
    if (list.includes(item)) {
      setter(list.filter((i) => i !== item));
    } else {
      setter([...list, item]);
    }
  }

  function finishOnboarding(skipAssessment = false) {
    const now = new Date().toISOString();
    updateState(
      (prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          goals,
          interests,
          audienceMode,
          onboardingCompleted: true,
        },
        consent: {
          ...prev.consent,
          aiAssistantOptIn: aiConsent,
          ageGroupConfirmed: audienceMode,
          acceptedAt: now,
        },
        footprintAnswers: skipAssessment
          ? prev.footprintAnswers
          : {
              ...prev.footprintAnswers,
              ...(socialAnswer ? { "fp-social-reviewed": socialAnswer } : {}),
              ...(locationAnswer ? { "fp-location-know": locationAnswer } : {}),
            },
      }),
      {
        action: "Completed onboarding",
        detail: `Goals: ${goals.length}, Audience mode: ${audienceMode}.`,
      }
    );
    router.push("/overview");
  }

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-almost-white)] px-5 sm:px-8 py-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-5">
          <Link href="/">
            <LumaLogo size={26} subtitle="Guided Onboarding" />
          </Link>
          <span className="font-mono text-xs text-[var(--color-steel)]">
            STEP {step} / 4
          </span>
        </div>

        {/* Progress indicator */}
        <div className="mt-6 grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className="h-1 rounded-full transition-colors"
              style={{
                backgroundColor:
                  s <= step ? "var(--color-signal-violet)" : "var(--color-border-hairline)",
              }}
            />
          ))}
        </div>

        <div className="mt-8 luma-card p-7 sm:p-10">
          {step === 1 && (
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--color-luma-cyan)]">
                WELCOME TO LUMA
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-normal tracking-tight">
                Let&apos;s understand your digital footprint.
              </h1>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                Choose the goals that matter most to you right now. You can skip or change these at
                any time.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {GOAL_OPTIONS.map((goal) => {
                  const selected = goals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => toggleItem(goals, goal, setGoals)}
                      className={`flex items-center justify-between rounded-[12px] border px-4 py-3.5 text-left text-sm transition-colors ${
                        selected
                          ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.12)] text-[var(--color-almost-white)]"
                          : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
                      }`}
                    >
                      <span>{goal}</span>
                      {selected && <Check className="h-4 w-4 text-[var(--color-signal-violet)]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--color-luma-blue)]">
                STEP 2 • INTERESTS & EXPERIENCE LEVEL
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-normal tracking-tight">
                Tailor your explanations.
              </h1>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                Select topics you want prioritized, plus an age-appropriate explanation mode.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {INTEREST_OPTIONS.map((item) => {
                  const selected = interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleItem(interests, item, setInterests)}
                      className={`rounded-full border px-4 py-2 text-xs transition-colors ${
                        selected
                          ? "border-[var(--color-luma-blue)] bg-[rgba(75,145,255,0.14)] text-[var(--color-almost-white)]"
                          : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 border-t border-[var(--color-border-hairline)] pt-6">
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                  AUDIENCE & AGE-APPROPRIATE DEFAULTS
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(
                    [
                      {
                        id: "teen",
                        title: "Teen / Student",
                        desc: "Clear, everyday examples with extra safety guardrails.",
                      },
                      {
                        id: "standard",
                        title: "Young Adult / Standard",
                        desc: "Balanced practical privacy and tracking intelligence.",
                      },
                      {
                        id: "educator",
                        title: "Parent / Educator",
                        desc: "Structured framing for teaching and workshops.",
                      },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setAudienceMode(mode.id)}
                      className={`rounded-[12px] border p-4 text-left ${
                        audienceMode === mode.id
                          ? "border-[var(--color-luma-cyan)] bg-[rgba(83,199,193,0.1)]"
                          : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)]"
                      }`}
                    >
                      <p className="text-sm font-medium">{mode.title}</p>
                      <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                        {mode.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--color-luma-success)]">
                STEP 3 • PRIVACY & CONSENT
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-normal tracking-tight">
                How LUMA handles your choices.
              </h1>

              <div className="mt-5 space-y-3 rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-5 text-sm text-[var(--color-text-secondary)]">
                <p className="flex items-start gap-2.5">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-luma-success)]" />
                  <span>
                    <strong className="text-[var(--color-almost-white)]">
                      No private account access:
                    </strong>{" "}
                    LUMA does NOT connect to or scrape your social media, email inbox, contacts, or
                    device permissions automatically.
                  </span>
                </p>
                <p>
                  • We never ask for passwords, recovery codes, or government identification.
                </p>
                <p>
                  • Assessment answers stay in your browser workspace unless you choose to sign in
                  and sync them to your isolated account. You can export or delete everything in
                  Settings at any time.
                </p>
              </div>

              <label className="mt-5 flex items-start gap-3 rounded-[12px] border border-[var(--color-border-hairline)] p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={aiConsent}
                  onChange={(e) => setAiConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#af50ff]"
                />
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Enable optional <strong className="text-[var(--color-almost-white)]">LUMA Guide</strong>{" "}
                  educational assistant (core platform works completely without it).
                </span>
              </label>
            </div>
          )}

          {step === 4 && (
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--color-signal-violet)]">
                STEP 4 • OPTIONAL QUICK STARTER
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-normal tracking-tight">
                Two quick privacy questions (optional).
              </h1>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                Answer now to seed your Overview and Protection Plan, or skip directly to the
                dashboard.
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-sm font-medium">
                    1. Have you reviewed your public social profile visibility in the last 90 days?
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {[
                      { value: "reviewed_restricted", label: "Yes — reviewed and restricted" },
                      { value: "not_reviewed", label: "No — haven't checked recently" },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSocialAnswer(opt.value)}
                        className={`rounded-[10px] border px-4 py-2.5 text-left text-xs ${
                          socialAnswer === opt.value
                            ? "border-[var(--color-luma-blue)] bg-[rgba(75,145,255,0.14)]"
                            : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium">
                    2. Do you know which applications can access your device location?
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {[
                      { value: "restricted", label: "Yes — limited to essential apps" },
                      { value: "no_idea", label: "No — haven't checked location list" },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setLocationAnswer(opt.value)}
                        className={`rounded-[10px] border px-4 py-2.5 text-left text-xs ${
                          locationAnswer === opt.value
                            ? "border-[var(--color-luma-blue)] bg-[rgba(75,145,255,0.14)]"
                            : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-hairline)] pt-6">
            <div>
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border-hairline)] px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              ) : (
                <Link
                  href="/overview"
                  className="text-sm text-[var(--color-steel)] hover:text-[var(--color-almost-white)]"
                >
                  Skip to workspace
                </Link>
              )}
            </div>

            <div className="flex items-center gap-3">
              {step === 4 ? (
                <>
                  <button
                    type="button"
                    onClick={() => finishOnboarding(true)}
                    className="rounded-[8px] border border-[var(--color-border-hairline)] px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
                  >
                    Skip Questions
                  </button>
                  <button
                    type="button"
                    onClick={() => finishOnboarding(false)}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-signal-violet)] px-6 py-2.5 text-sm font-medium text-white"
                  >
                    Enter LUMA Workspace
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-almost-white)] px-6 py-2.5 text-sm font-medium text-[var(--color-near-black)]"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
