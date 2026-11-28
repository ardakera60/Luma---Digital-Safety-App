"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Link2,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";
import { BreachChaseSimulator } from "@/components/safety/BreachChaseSimulator";
import { OsMissionSimulator } from "@/components/safety/OsMissionSimulator";
import { useLuma } from "@/hooks/useLuma";
import { SAFETY_LAB_SCENARIOS } from "@/lib/data/safety";

const KNOWN_SHORTENERS = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "rb.gy"];

function inspectSuspiciousLinkLocally(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  let normalized = trimmed;
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = `https://${normalized}`;
  }
  try {
    const parsed = new URL(normalized);
    const host = parsed.hostname.toLowerCase();
    const parts = host.split(".");
    const rootDomain = parts.length >= 2 ? parts.slice(-2).join(".") : host;
    const subdomain = parts.length > 2 ? parts.slice(0, -2).join(".") : "(none)";

    const warnings: string[] = [];
    if (parsed.protocol === "http:") {
      warnings.push("Uses unencrypted HTTP instead of HTTPS.");
    }
    if (parsed.username || parsed.password || trimmed.includes("@")) {
      warnings.push("Contains '@' before host—a classic trick to disguise the real destination.");
    }
    if (host.includes("xn--")) {
      warnings.push("Contains Punycode ('xn--') which can imitate lookalike Unicode characters.");
    }
    if (KNOWN_SHORTENERS.includes(rootDomain)) {
      warnings.push("Shortened URL hides the final destination until expanded.");
    }
    if (parts.length > 3) {
      warnings.push(
        `Deep subdomain chain ("${subdomain}")—check whether "${rootDomain}" is the true brand.`
      );
    }

    const trackingParams = Array.from(parsed.searchParams.keys()).filter((k) =>
      /^(utm_|fbclid|gclid|mc_|ref|source)/i.test(k)
    );

    return {
      protocol: parsed.protocol.replace(":", "").toUpperCase(),
      hostname: host,
      subdomain,
      rootDomain,
      path: parsed.pathname,
      trackingParams,
      warnings,
    };
  } catch {
    return { error: "Could not parse as a URL. Include a valid domain like example.org/path." };
  }
}

export default function SafetyLabPage() {
  const { state, updateState, t } = useLuma();
  const [labMode, setLabMode] = useState<"mission" | "chase" | "scenarios">("mission");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [selectedId, setSelectedId] = useState(SAFETY_LAB_SCENARIOS[0].id);
  const [linkInput, setLinkInput] = useState("");

  const categories = useMemo(
    () => ["ALL", ...new Set(SAFETY_LAB_SCENARIOS.map((s) => s.category))],
    []
  );

  const visibleScenarios = useMemo(
    () =>
      categoryFilter === "ALL"
        ? SAFETY_LAB_SCENARIOS
        : SAFETY_LAB_SCENARIOS.filter((s) => s.category === categoryFilter),
    [categoryFilter]
  );

  const scenario =
    SAFETY_LAB_SCENARIOS.find((s) => s.id === selectedId) || SAFETY_LAB_SCENARIOS[0];

  const attempt = state.completedSafetyScenarios[scenario.id];
  const chosenDecision = scenario.decisions.find((d) => d.id === attempt?.decisionId);
  const linkAudit = useMemo(() => inspectSuspiciousLinkLocally(linkInput), [linkInput]);

  function chooseDecision(decisionId: string, outcome: "safe" | "caution" | "risky") {
    updateState(
      (prev) => ({
        ...prev,
        completedSafetyScenarios: {
          ...prev.completedSafetyScenarios,
          [scenario.id]: { decisionId, outcome },
        },
      }),
      {
        action: "Completed Safety Lab scenario",
        detail: `${scenario.title} -> outcome: ${outcome}`,
      }
    );
  }

  function retryScenario() {
    updateState(
      (prev) => {
        const next = { ...prev.completedSafetyScenarios };
        delete next[scenario.id];
        return { ...prev, completedSafetyScenarios: next };
      },
      {
        action: "Reset Safety Lab scenario",
        detail: `Retrying ${scenario.title}.`,
      }
    );
  }

  const completedEntries = Object.values(state.completedSafetyScenarios);
  const completedCount = completedEntries.length;
  const safeCount = completedEntries.filter((e) => e.outcome === "safe").length;

  return (
    <AppShell
      stamp={t.pages.safetyLab.stamp}
      title={t.pages.safetyLab.title}
      subtitle={t.pages.safetyLab.subtitle}
    >
      {/* Safety Lab Mode Switcher */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] p-1">
          <button
            type="button"
            onClick={() => setLabMode("mission")}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              labMode === "mission"
                ? "bg-[var(--color-signal-violet)] text-white"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
            }`}
          >
            {t.pages.safetyLab.missionTab}
          </button>
          <button
            type="button"
            onClick={() => setLabMode("chase")}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              labMode === "chase"
                ? "bg-[var(--color-luma-blue)] text-white"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
            }`}
          >
            {t.pages.safetyLab.breachTab}
          </button>
          <button
            type="button"
            onClick={() => setLabMode("scenarios")}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              labMode === "scenarios"
                ? "bg-[var(--color-almost-white)] text-[var(--color-near-black)]"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
            }`}
          >
            {t.pages.safetyLab.scenariosTab}
          </button>
        </div>

        <span className="font-mono text-xs text-[var(--color-luma-cyan)]">
          {completedCount} {t.common.complete.toUpperCase()} • {safeCount} {t.pages.safetyLab.saferChoices}
        </span>
      </div>

      {labMode === "mission" ? (
        <OsMissionSimulator />
      ) : labMode === "chase" ? (
        <BreachChaseSimulator />
      ) : (
        <>
          {/* Top Filter */}
          <div className="mb-6 flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  categoryFilter === cat
                    ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.16)] text-[var(--color-almost-white)]"
                    : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

      {/* Scenarios Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4 max-h-[640px] overflow-y-auto pr-1">
          {visibleScenarios.map((sc) => {
            const active = sc.id === scenario.id;
            const status = state.completedSafetyScenarios[sc.id];
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSelectedId(sc.id)}
                className={`w-full rounded-[12px] border p-4 text-left transition-colors ${
                  active
                    ? "border-[var(--color-luma-blue)] bg-[var(--color-surface-elevated)]"
                    : "border-[var(--color-border-hairline)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase text-[var(--color-steel)]">
                    {sc.category}
                  </span>
                  {status && (
                    <span
                      className="font-mono text-[10px] uppercase"
                      style={{
                        color:
                          status.outcome === "safe"
                            ? "var(--color-luma-success)"
                            : status.outcome === "caution"
                              ? "var(--color-luma-warning)"
                              : "var(--color-luma-critical)",
                      }}
                    >
                      {status.outcome}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium">{sc.title}</p>
              </button>
            );
          })}
        </div>

        <div className="luma-card p-6 sm:p-8 lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: LUMA_EASE }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-4 w-4 text-[var(--color-signal-violet)]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-steel)]">
                      {scenario.category} • {scenario.difficulty}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-xl font-medium">{scenario.title}</h2>
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    {scenario.situation}
                  </p>
                </div>
                {attempt && (
                  <button
                    type="button"
                    onClick={retryScenario}
                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border-hairline)] px-3 py-1.5 text-xs hover:border-[var(--color-border-strong)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Retry
                  </button>
                )}
              </div>

              <div className="rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-hairline)] pb-2.5 text-xs">
                  <span className="font-mono text-[11px] uppercase text-[var(--color-luma-cyan)]">
                    {scenario.uiMockup.channel}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--color-steel)]">
                    {scenario.uiMockup.badgeNote}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[var(--color-steel)]">
                  <span>
                    From:{" "}
                    <strong className="text-[var(--color-almost-white)]">
                      {scenario.uiMockup.sender}
                    </strong>
                  </span>
                  <span>{scenario.uiMockup.timestamp}</span>
                </div>
                <p className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-4 text-sm leading-relaxed text-[var(--color-almost-white)]">
                  {scenario.uiMockup.body}
                </p>
                {scenario.uiMockup.linkPreview && (
                  <p className="font-mono text-[11px] text-[var(--color-luma-warning)]">
                    Link preview destination: {scenario.uiMockup.linkPreview}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                  CHOOSE YOUR RESPONSE
                </p>
                {scenario.decisions.map((dec) => {
                  const selected = attempt?.decisionId === dec.id;
                  return (
                    <button
                      key={dec.id}
                      type="button"
                      onClick={() => chooseDecision(dec.id, dec.outcome)}
                      className={`w-full rounded-[10px] border p-4 text-left text-sm transition-colors ${
                        selected
                          ? "border-[var(--color-almost-white)] bg-[var(--color-surface-elevated)]"
                          : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] hover:border-[var(--color-border-strong)]"
                      }`}
                    >
                      {dec.label}
                    </button>
                  );
                })}
              </div>

              {chosenDecision && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-[14px] border p-5 space-y-3 text-sm"
                  style={{
                    borderColor:
                      chosenDecision.outcome === "safe"
                        ? "var(--color-luma-success)"
                        : chosenDecision.outcome === "caution"
                          ? "var(--color-luma-warning)"
                          : "var(--color-luma-critical)",
                    backgroundColor: "var(--color-canvas-secondary)",
                  }}
                >
                  <div className="flex items-center gap-2 font-medium">
                    {chosenDecision.outcome === "safe" ? (
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-luma-success)]" />
                    ) : (
                      <ShieldAlert className="h-4 w-4 text-[var(--color-luma-warning)]" />
                    )}
                    <span>{chosenDecision.feedback}</span>
                  </div>
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                    {chosenDecision.explanation}
                  </p>
                  <div className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-3.5 text-xs space-y-1">
                    <p>
                      <strong className="text-[var(--color-luma-cyan)]">Safer alternative:</strong>{" "}
                      {chosenDecision.saferAlternative}
                    </p>
                    <p>
                      <strong className="text-[var(--color-almost-white)]">Key takeaway:</strong>{" "}
                      {scenario.takeaway}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* OFFLINE LINK & URL ANATOMY INSPECTOR */}
      <section className="mt-10 luma-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-4">
          <div className="flex items-center gap-2.5">
            <Link2 className="h-5 w-5 text-[var(--color-luma-cyan)]" />
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                SAFE URL ANATOMY TOOL
              </p>
              <h2 className="text-xl font-medium">
                Inspect a Suspicious Link Offline (Never Visits the Link)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              setLinkInput("http://paypal.com.security-check.example.com/verify?utm_source=sms")
            }
            className="rounded-full border border-[var(--color-border-hairline)] px-3 py-1 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
          >
            Load tricky subdomain example
          </button>
        </div>

        <input
          type="text"
          value={linkInput}
          onChange={(e) => setLinkInput(e.target.value)}
          placeholder="Paste any URL to dissect its true root domain, subdomain tricks, HTTP/HTTPS, and tracking parameters..."
          className="w-full rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] px-4 py-3 text-sm font-mono focus:border-[var(--color-signal-violet)] focus:outline-none"
        />

        {linkAudit && "error" in linkAudit && (
          <p className="text-xs text-[var(--color-luma-critical)]">{linkAudit.error}</p>
        )}

        {linkAudit && !("error" in linkAudit) && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 font-mono text-xs">
              <div className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3.5">
                <p className="text-[10px] uppercase text-[var(--color-steel)]">Protocol</p>
                <p className="mt-1 text-[var(--color-almost-white)]">{linkAudit.protocol}</p>
              </div>
              <div className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3.5">
                <p className="text-[10px] uppercase text-[var(--color-steel)]">Subdomain</p>
                <p className="mt-1 text-[var(--color-luma-warning)] break-all">
                  {linkAudit.subdomain}
                </p>
              </div>
              <div className="rounded-[10px] border border-[var(--color-signal-violet)] bg-[var(--color-canvas-secondary)] p-3.5">
                <p className="text-[10px] uppercase text-[var(--color-lavender-mist)]">
                  True Owner Root Domain
                </p>
                <p className="mt-1 font-semibold text-[var(--color-almost-white)] break-all">
                  {linkAudit.rootDomain}
                </p>
              </div>
              <div className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3.5">
                <p className="text-[10px] uppercase text-[var(--color-steel)]">
                  Tracking Params
                </p>
                <p className="mt-1 text-[var(--color-luma-cyan)]">
                  {linkAudit.trackingParams.length > 0
                    ? linkAudit.trackingParams.join(", ")
                    : "None detected"}
                </p>
              </div>
            </div>

            {linkAudit.warnings.length > 0 ? (
              <div className="rounded-[12px] border border-[rgba(230,179,90,0.45)] bg-[rgba(230,179,90,0.1)] p-4 space-y-1.5 text-xs">
                {linkAudit.warnings.map((w) => (
                  <p key={w} className="flex items-center gap-2 text-[var(--color-luma-warning)]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>{w}</span>
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[var(--color-luma-success)] flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                Structurally clean HTTPS URL—still verify the root domain matches the organization
                you expect.
              </p>
            )}
          </motion.div>
        )}
      </section>
        </>
      )}
    </AppShell>
  );
}
