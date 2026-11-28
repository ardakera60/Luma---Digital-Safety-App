"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, EyeOff, RefreshCw, ShieldCheck, Sliders, Sparkles } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* 1. Digital Footprint: Active vs. Passive Trace Animator                    */
/* -------------------------------------------------------------------------- */
const FOOTPRINT_ACTIONS = [
  {
    id: "photo",
    label: "Post a Concert Photo",
    kind: "active" as const,
    trace: "Public image + caption + visible background tags",
    detail: "Active trace: you deliberately published this content for others or followers to see.",
  },
  {
    id: "stream",
    label: "Pause & Replay a Song",
    kind: "passive" as const,
    trace: "Watch/listen duration + device OS + timestamp",
    detail: "Passive trace: recorded automatically by the app's telemetry without you posting anything.",
  },
  {
    id: "bio",
    label: "Update Profile Bio",
    kind: "active" as const,
    trace: "Handle, school/city mention, bio link",
    detail: "Active trace: public bio fields can be indexed by search engines unless restricted.",
  },
  {
    id: "browse",
    label: "Open a Web Article",
    kind: "passive" as const,
    trace: "IP network region + browser user-agent header",
    detail: "Passive trace: browsers automatically send network routing metadata on every page load.",
  },
];

export function FootprintInteractive() {
  const [selectedId, setSelectedId] = useState(FOOTPRINT_ACTIONS[0].id);
  const current = FOOTPRINT_ACTIONS.find((a) => a.id === selectedId) || FOOTPRINT_ACTIONS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          INTERACTIVE DIAGRAM • SELECT AN ONLINE ACTION
        </span>
        <span className="font-mono text-[10px] text-[var(--color-steel)]">
          ACTIVE VS. PASSIVE TRACES
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {FOOTPRINT_ACTIONS.map((act) => {
          const active = act.id === current.id;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => setSelectedId(act.id)}
              className={`rounded-[10px] border px-3 py-2.5 text-left text-xs transition-all ${
                active
                  ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.16)] text-[var(--color-almost-white)]"
                  : "border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
              }`}
            >
              {act.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4">
        <svg viewBox="0 0 560 155" className="w-full h-auto" role="img" aria-label="Digital footprint trace animation">
          {/* Source User Node */}
          <rect
            x="14"
            y="47"
            width="132"
            height="60"
            rx="12"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-signal-violet)"
            strokeWidth="1.5"
          />
          <text x="80" y="73" textAnchor="middle" fill="var(--color-almost-white)" fontSize="11" fontWeight="600">
            Your Action
          </text>
          <text x="80" y="90" textAnchor="middle" fill="var(--color-lavender-mist)" fontSize="9.5">
            {current.label.slice(0, 18)}
          </text>

          {/* Top Track: Active */}
          <path
            d="M146 68 C 230 68, 250 38, 345 38"
            fill="none"
            stroke={current.kind === "active" ? "var(--color-luma-blue)" : "var(--color-border-hairline)"}
            strokeWidth={current.kind === "active" ? 2.4 : 1.2}
          />
          {current.kind === "active" && (
            <motion.circle
              r="5"
              fill="var(--color-luma-blue)"
              initial={{ offsetDistance: "0%" }}
              animate={{ cx: [146, 245, 345], cy: [68, 52, 38] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          {/* Bottom Track: Passive */}
          <path
            d="M146 86 C 230 86, 250 116, 345 116"
            fill="none"
            stroke={current.kind === "passive" ? "var(--color-luma-cyan)" : "var(--color-border-hairline)"}
            strokeWidth={current.kind === "passive" ? 2.4 : 1.2}
            strokeDasharray="4 4"
          />
          {current.kind === "passive" && (
            <motion.circle
              r="5"
              fill="var(--color-luma-cyan)"
              animate={{ cx: [146, 245, 345], cy: [86, 102, 116] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          {/* Active Output Box */}
          <rect
            x="345"
            y="14"
            width="200"
            height="48"
            rx="10"
            fill={current.kind === "active" ? "rgba(91,155,255,0.16)" : "var(--color-surface)"}
            stroke={current.kind === "active" ? "var(--color-luma-blue)" : "var(--color-border-hairline)"}
            strokeWidth="1.4"
          />
          <text x="445" y="34" textAnchor="middle" fill="var(--color-almost-white)" fontSize="10.5" fontWeight="600">
            Active Footprint
          </text>
          <text x="445" y="50" textAnchor="middle" fill="var(--color-steel)" fontSize="9">
            Visible posts, bios &amp; uploads
          </text>

          {/* Passive Output Box */}
          <rect
            x="345"
            y="92"
            width="200"
            height="48"
            rx="10"
            fill={current.kind === "passive" ? "rgba(83,199,193,0.16)" : "var(--color-surface)"}
            stroke={current.kind === "passive" ? "var(--color-luma-cyan)" : "var(--color-border-hairline)"}
            strokeWidth="1.4"
          />
          <text x="445" y="112" textAnchor="middle" fill="var(--color-almost-white)" fontSize="10.5" fontWeight="600">
            Passive Footprint
          </text>
          <text x="445" y="128" textAnchor="middle" fill="var(--color-steel)" fontSize="9">
            IP logs, device headers &amp; dwell time
          </text>
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-hairline)] pt-3 text-xs">
          <span className="font-mono text-[11px] text-[var(--color-luma-cyan)]">
            Generated trace: {current.trace}
          </span>
          <span className="text-[var(--color-text-secondary)]">{current.detail}</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Data Brokers: Multi-Source Aggregation & Matching Pipeline              */
/* -------------------------------------------------------------------------- */
const BROKER_SOURCES = [
  { id: "public", label: "Public Records", example: "City / property / event directory" },
  { id: "loyalty", label: "Store Loyalty Card", example: "Purchase category + zip code" },
  { id: "warranty", label: "Product Registration", example: "Name + email + appliance model" },
  { id: "adfeed", label: "Licensed App Feed", example: "Broad interest segment + Ad ID" },
];

export function DataBrokersInteractive() {
  const [enabled, setEnabled] = useState<string[]>(["public", "loyalty", "adfeed"]);
  const [viewMode, setViewMode] = useState<"broker" | "distinction">("broker");

  function toggleSource(id: string) {
    setEnabled((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          INTERACTIVE AGGREGATION LAB • TOGGLE DATA SOURCES
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode("broker")}
            className={`rounded-full px-3 py-1 text-[10px] font-mono uppercase ${
              viewMode === "broker"
                ? "bg-[var(--color-signal-violet)] text-white"
                : "border border-[var(--color-border-hairline)] text-[var(--color-steel)]"
            }`}
          >
            Aggregation View
          </button>
          <button
            type="button"
            onClick={() => setViewMode("distinction")}
            className={`rounded-full px-3 py-1 text-[10px] font-mono uppercase ${
              viewMode === "distinction"
                ? "bg-[var(--color-luma-blue)] text-white"
                : "border border-[var(--color-border-hairline)] text-[var(--color-steel)]"
            }`}
          >
            Evidence Boundary
          </button>
        </div>
      </div>

      {viewMode === "broker" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4">
          <div className="space-y-2 md:col-span-5">
            {BROKER_SOURCES.map((src) => {
              const on = enabled.includes(src.id);
              return (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => toggleSource(src.id)}
                  className={`w-full rounded-[10px] border px-3 py-2 text-left text-xs transition-all ${
                    on
                      ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.14)]"
                      : "border-[var(--color-border-hairline)] bg-[var(--color-surface)] opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[var(--color-almost-white)]">{src.label}</span>
                    <span className="font-mono text-[10px] text-[var(--color-lavender-mist)]">
                      {on ? "ACTIVE" : "OFF"}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--color-steel)]">{src.example}</p>
                </button>
              );
            })}
          </div>

          <div className="md:col-span-7 flex flex-col justify-center rounded-[12px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase text-[var(--color-luma-cyan)]">
                BROKER MATCHING ENGINE
              </span>
              <span className="font-mono text-[10px] text-[var(--color-steel)]">
                {enabled.length}/4 FEEDS COMBINED
              </span>
            </div>

            <div className="my-3 h-2 w-full rounded-full bg-[var(--color-canvas)] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[var(--color-signal-violet)]"
                animate={{ width: `${(enabled.length / 4) * 100}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>

            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
              {enabled.length === 0
                ? "Toggle any external source on the left to see how separate partial records get linked by name, email hash, or zip code."
                : `By matching common keys across ${enabled.length} independent source(s), a broker organizes fragmented fields into one commercial audience segment—even without a direct account with you.`}
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-5 text-xs space-y-2.5">
          <p className="font-mono text-[10px] uppercase text-[var(--color-luma-warning)]">
            CRITICAL DISTINCTION: POLICY DISCLOSURE ≠ PROVEN SALE
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Seeing &ldquo;service providers or marketing partners&rdquo; inside a privacy notice does
            not prove a specific data broker bought your personal record. Verifying whether an actual
            broker holds a record requires checking official opt-out portals or submitting a formal
            access request where regional privacy laws apply.
          </p>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. How Companies Collect Data: 3 Collection Channels                       */
/* -------------------------------------------------------------------------- */
const COLLECTION_CHANNELS = [
  {
    id: "direct",
    title: "1. Direct Input",
    color: "var(--color-luma-blue)",
    examples: ["Sign-up email & username", "Shipping address at checkout", "Bio & photos"],
    control: "You choose what optional fields to fill in or leave blank.",
  },
  {
    id: "auto",
    title: "2. Automatic Telemetry",
    color: "var(--color-signal-violet)",
    examples: ["IP routing & timestamps", "Browser/OS version", "App crash diagnostics"],
    control: "Managed via browser tracking protection & telemetry opt-out toggles.",
  },
  {
    id: "partner",
    title: "3. Partner Signals",
    color: "var(--color-luma-cyan)",
    examples: ["Payment processor approval token", "OAuth sign-in confirmation", "Shipping updates"],
    control: "Managed by avoiding unneeded OAuth logins & checking connected apps.",
  },
];

export function DataCollectionInteractive() {
  const [activeId, setActiveId] = useState("direct");
  const current = COLLECTION_CHANNELS.find((c) => c.id === activeId) || COLLECTION_CHANNELS[0];

  return (
    <div className="space-y-4">
      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
        CLICK EACH CHANNEL TO INSPECT HOW DATA ENTERS A SERVICE
      </span>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {COLLECTION_CHANNELS.map((ch) => {
          const active = ch.id === current.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setActiveId(ch.id)}
              className={`rounded-[12px] border p-4 text-left transition-all ${
                active
                  ? "bg-[var(--color-surface-elevated)]"
                  : "bg-[var(--color-canvas)] opacity-75 hover:opacity-100"
              }`}
              style={{ borderColor: active ? ch.color : "var(--color-border-hairline)" }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--color-almost-white)]">
                  {ch.title}
                </span>
                <motion.span
                  animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                  transition={{ duration: 1.5, repeat: active ? Infinity : 0 }}
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: ch.color }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-[var(--color-steel)]">{ch.examples[0]}</p>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4 text-xs space-y-2"
        >
          <div className="flex flex-wrap gap-2">
            {current.examples.map((ex) => (
              <span
                key={ex}
                className="rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1 text-[11px]"
              >
                {ex}
              </span>
            ))}
          </div>
          <p className="text-[var(--color-text-secondary)] pt-1">
            <strong style={{ color: current.color }}>Your control:</strong> {current.control}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Cross-Site Tracking: Shared Pixel vs. Partitioned Protection            */
/* -------------------------------------------------------------------------- */
export function CrossSiteTrackingInteractive() {
  const [protectedMode, setProtectedMode] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          LIVE ANIMATION • TOGGLE TRACKING PROTECTION
        </span>
        <button
          type="button"
          onClick={() => setProtectedMode((p) => !p)}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
            protectedMode
              ? "bg-[var(--color-luma-success)] text-[#08080c]"
              : "bg-[var(--color-signal-violet)] text-white"
          }`}
        >
          {protectedMode ? <ShieldCheck className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {protectedMode ? "Strict Tracking Protection: ON" : "Enable Tracking Protection"}
        </button>
      </div>

      <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4">
        <svg viewBox="0 0 560 175" className="w-full h-auto" role="img" aria-label="Cross-site tracking animation">
          {/* Site A */}
          <rect x="20" y="20" width="165" height="58" rx="10" fill="var(--color-surface)" stroke="var(--color-luma-blue)" strokeWidth="1.5" />
          <text x="102" y="45" textAnchor="middle" fill="var(--color-almost-white)" fontSize="11" fontWeight="600">
            Site A: Tech Reviews
          </text>
          <text x="102" y="63" textAnchor="middle" fill="var(--color-steel)" fontSize="9">
            Embeds tracker script
          </text>

          {/* Site B */}
          <rect x="375" y="20" width="165" height="58" rx="10" fill="var(--color-surface)" stroke="var(--color-luma-blue)" strokeWidth="1.5" />
          <text x="457" y="45" textAnchor="middle" fill="var(--color-almost-white)" fontSize="11" fontWeight="600">
            Site B: Sneaker Store
          </text>
          <text x="457" y="63" textAnchor="middle" fill="var(--color-steel)" fontSize="9">
            Embeds same script
          </text>

          {/* Central Shared Ad Tracker */}
          <rect
            x="195"
            y="108"
            width="170"
            height="52"
            rx="12"
            fill={protectedMode ? "var(--color-surface)" : "rgba(175,80,255,0.16)"}
            stroke={protectedMode ? "var(--color-steel)" : "var(--color-signal-violet)"}
            strokeWidth="1.6"
          />
          <text x="280" y="131" textAnchor="middle" fill="var(--color-almost-white)" fontSize="10.5" fontWeight="600">
            3rd-Party Ad Tracker
          </text>
          <text x="280" y="147" textAnchor="middle" fill={protectedMode ? "var(--color-luma-success)" : "var(--color-lavender-mist)"} fontSize="9">
            {protectedMode ? "Partitioned / Blocked" : "Links Site A + Site B"}
          </text>

          {/* Paths */}
          <line
            x1="102"
            y1="78"
            x2="235"
            y2="108"
            stroke={protectedMode ? "var(--color-luma-critical)" : "var(--color-signal-violet)"}
            strokeWidth="1.8"
            strokeDasharray={protectedMode ? "4 4" : undefined}
            strokeOpacity={protectedMode ? 0.45 : 0.9}
          />
          <line
            x1="457"
            y1="78"
            x2="325"
            y2="108"
            stroke={protectedMode ? "var(--color-luma-critical)" : "var(--color-signal-violet)"}
            strokeWidth="1.8"
            strokeDasharray={protectedMode ? "4 4" : undefined}
            strokeOpacity={protectedMode ? 0.45 : 0.9}
          />

          {!protectedMode && (
            <>
              <motion.circle
                r="4.5"
                fill="var(--color-lavender-mist)"
                animate={{ cx: [102, 235], cy: [78, 108] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <motion.circle
                r="4.5"
                fill="var(--color-lavender-mist)"
                animate={{ cx: [457, 325], cy: [78, 108] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.7 }}
              />
            </>
          )}

          {protectedMode && (
            <g>
              <circle cx="170" cy="93" r="10" fill="var(--color-canvas)" stroke="var(--color-luma-success)" strokeWidth="1.5" />
              <text x="170" y="96.5" textAnchor="middle" fill="var(--color-luma-success)" fontSize="10" fontWeight="700">✕</text>
              <circle cx="390" cy="93" r="10" fill="var(--color-canvas)" stroke="var(--color-luma-success)" strokeWidth="1.5" />
              <text x="390" y="96.5" textAnchor="middle" fill="var(--color-luma-success)" fontSize="10" fontWeight="700">✕</text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Cookies: Interactive Consent Choice Sandbox                             */
/* -------------------------------------------------------------------------- */
export function CookiesInteractive() {
  const [choice, setChoice] = useState<"all" | "essential">("essential");

  const cookies = [
    { name: "session_auth", role: "Essential • Keeps you logged in", allowed: true },
    { name: "cart_items", role: "Essential • Remembers your cart", allowed: true },
    { name: "analytics_id", role: "Optional • Measures page clicks", allowed: choice === "all" },
    { name: "ad_retarget", role: "Optional • Cross-site ad profile", allowed: choice === "all" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          COOKIE BANNER SIMULATOR • COMPARE CHOICES
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setChoice("essential")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
              choice === "essential"
                ? "bg-[var(--color-luma-success)] text-[#08080c]"
                : "border border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
            }`}
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => setChoice("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
              choice === "all"
                ? "bg-[var(--color-signal-violet)] text-white"
                : "border border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
            }`}
          >
            Accept All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {cookies.map((ck) => (
          <motion.div
            key={ck.name}
            layout
            className={`rounded-[12px] border p-3.5 flex items-center justify-between gap-2 text-xs ${
              ck.allowed
                ? "border-[var(--color-border-strong)] bg-[var(--color-canvas)]"
                : "border-[var(--color-border-hairline)] bg-[var(--color-canvas)] opacity-50"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Cookie
                className={`h-4 w-4 shrink-0 ${
                  ck.allowed ? "text-[var(--color-luma-cyan)]" : "text-[var(--color-steel)]"
                }`}
              />
              <div>
                <p className="font-mono font-medium text-[var(--color-almost-white)]">{ck.name}</p>
                <p className="text-[11px] text-[var(--color-steel)]">{ck.role}</p>
              </div>
            </div>
            <span
              className={`font-mono text-[10px] uppercase ${
                ck.allowed ? "text-[var(--color-luma-success)]" : "text-[var(--color-steel)]"
              }`}
            >
              {ck.allowed ? "Stored" : "Blocked"}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Advertising Identifiers: Resettable Device ID Visualizer                */
/* -------------------------------------------------------------------------- */
const SAMPLE_AD_IDS = [
  "AAID-8F2C-94D1-77A0",
  "AAID-3B19-E502-41C8",
  "AAID-DELETED (Opted Out)",
];

export function AdvertisingIdInteractive() {
  const [idIndex, setIdIndex] = useState(0);
  const currentId = SAMPLE_AD_IDS[idIndex];
  const optedOut = idIndex === 2;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          DEVICE AD IDENTIFIER SANDBOX
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIdIndex((prev) => (prev === 0 ? 1 : 0))}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] px-3 py-1 text-xs hover:bg-[var(--color-surface-elevated)]"
          >
            <RefreshCw className="h-3 w-3" />
            Reset Ad ID
          </button>
          <button
            type="button"
            onClick={() => setIdIndex(optedOut ? 0 : 2)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              optedOut
                ? "bg-[var(--color-luma-success)] text-[#08080c]"
                : "bg-[var(--color-signal-violet)] text-white"
            }`}
          >
            {optedOut ? "Restore Sample ID" : "Delete Ad ID"}
          </button>
        </div>
      </div>

      <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3">
          <span className="text-xs text-[var(--color-steel)]">Phone Advertising ID:</span>
          <motion.span
            key={currentId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className={`font-mono text-xs font-medium ${
              optedOut ? "text-[var(--color-luma-success)]" : "text-[var(--color-lavender-mist)]"
            }`}
          >
            {currentId}
          </motion.span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs">
          {["Puzzle Game SDK", "Weather App Ads", "Video Storefront"].map((app) => (
            <div
              key={app}
              className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-3"
            >
              <p className="font-medium text-[var(--color-almost-white)]">{app}</p>
              <p className="mt-1 font-mono text-[10px] text-[var(--color-steel)]">
                {optedOut ? "Cross-app link severed ✓" : `Sees ${currentId.slice(0, 11)}…`}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Recommendation Systems: Real-Time Signal Weight Simulator               */
/* -------------------------------------------------------------------------- */
export function RecommenderInteractive() {
  const [weights, setWeights] = useState({ music: 45, coding: 35, drama: 20 });

  function boost(topic: keyof typeof weights, delta: number) {
    setWeights((prev) => {
      const next = { ...prev, [topic]: Math.max(5, Math.min(95, prev[topic] + delta)) };
      return next;
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          FEED SIGNAL SIMULATOR • INTERACT TO SHAPE NEXT FEED
        </span>
        <button
          type="button"
          onClick={() => setWeights({ music: 33, coding: 33, drama: 33 })}
          className="inline-flex items-center gap-1 text-[11px] text-[var(--color-luma-cyan)] hover:underline"
        >
          <Sliders className="h-3 w-3" />
          Reset Feed History
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => boost("music", 20)}
          className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-3 text-left text-xs hover:border-[var(--color-luma-blue)]"
        >
          <span className="font-medium">Rewatch Music Clip (+20)</span>
          <p className="mt-1 text-[11px] text-[var(--color-steel)]">Implicit dwell-time signal</p>
        </button>
        <button
          type="button"
          onClick={() => boost("coding", 20)}
          className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-3 text-left text-xs hover:border-[var(--color-luma-cyan)]"
        >
          <span className="font-medium">Save Coding Tutorial (+20)</span>
          <p className="mt-1 text-[11px] text-[var(--color-steel)]">Explicit save signal</p>
        </button>
        <button
          type="button"
          onClick={() => boost("drama", -18)}
          className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-3 text-left text-xs hover:border-[var(--color-luma-success)]"
        >
          <span className="font-medium">Tap &ldquo;Not Interested&rdquo; (-18)</span>
          <p className="mt-1 text-[11px] text-[var(--color-steel)]">Negative feedback on Drama</p>
        </button>
      </div>

      <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4 space-y-3 text-xs">
        {(
          [
            { key: "music", label: "Music & Concerts", color: "var(--color-luma-blue)" },
            { key: "coding", label: "Tech & Design", color: "var(--color-luma-cyan)" },
            { key: "drama", label: "Outrage / Clickbait", color: "var(--color-signal-violet)" },
          ] as const
        ).map((item) => (
          <div key={item.key} className="space-y-1">
            <div className="flex justify-between font-mono text-[11px]">
              <span>{item.label}</span>
              <span>{weights[item.key]}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[var(--color-surface)] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                animate={{ width: `${weights[item.key]}%` }}
                transition={{ duration: 0.35 }}
                style={{ backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
        <p className="pt-1 text-[11px] text-[var(--color-steel)] flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-[var(--color-signal-violet)]" />
          Notice how silent pauses and replays shift rankings just as strongly as likes.
        </p>
      </div>
    </div>
  );
}
