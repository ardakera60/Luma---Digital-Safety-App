"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  CheckSquare,
  KeyRound,
  Lock,
  Search,
  ShieldCheck,
  Square,
  Unlock,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* 8. Data Breaches: Conceptual Exposure & Credential Stuffing Defense        */
/* -------------------------------------------------------------------------- */
export function DataBreachInteractive() {
  const [defenseOn, setDefenseOn] = useState(true);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          CONCEPTUAL BREACH RESPONSE • COMPARE PASSWORD HABITS
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setDefenseOn(false)}
            className={`rounded-full px-3.5 py-1 text-xs font-medium ${
              !defenseOn
                ? "bg-[var(--color-luma-critical)] text-white"
                : "border border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
            }`}
          >
            Reused Passwords
          </button>
          <button
            type="button"
            onClick={() => setDefenseOn(true)}
            className={`rounded-full px-3.5 py-1 text-xs font-medium ${
              defenseOn
                ? "bg-[var(--color-luma-success)] text-[#08080c]"
                : "border border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
            }`}
          >
            Unique Passwords + MFA
          </button>
        </div>
      </div>

      <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4">
        <svg viewBox="0 0 560 170" className="w-full h-auto" role="img" aria-label="Conceptual data breach containment diagram">
          {/* Breached Old Forum */}
          <rect x="16" y="54" width="150" height="62" rx="12" fill="rgba(219,113,128,0.14)" stroke="var(--color-luma-critical)" strokeWidth="1.5" />
          <text x="91" y="80" textAnchor="middle" fill="var(--color-almost-white)" fontSize="11" fontWeight="600">
            Old Hobby Forum
          </text>
          <text x="91" y="97" textAnchor="middle" fill="var(--color-luma-critical)" fontSize="9">
            Database Exposed
          </text>

          {/* Animated Credential Stuffing Pulses */}
          <line x1="166" y1="74" x2="368" y2="38" stroke={defenseOn ? "var(--color-border-strong)" : "var(--color-luma-critical)"} strokeWidth="1.6" strokeDasharray="4 4" />
          <line x1="166" y1="96" x2="368" y2="132" stroke={defenseOn ? "var(--color-border-strong)" : "var(--color-luma-critical)"} strokeWidth="1.6" strokeDasharray="4 4" />

          <motion.circle
            r="4.5"
            fill={defenseOn ? "var(--color-luma-warning)" : "var(--color-luma-critical)"}
            animate={
              defenseOn
                ? { cx: [166, 255, 255], cy: [74, 58, 58], opacity: [1, 1, 0] }
                : { cx: [166, 368], cy: [74, 38], opacity: [1, 1] }
            }
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <motion.circle
            r="4.5"
            fill={defenseOn ? "var(--color-luma-warning)" : "var(--color-luma-critical)"}
            animate={
              defenseOn
                ? { cx: [166, 255, 255], cy: [96, 112, 112], opacity: [1, 1, 0] }
                : { cx: [166, 368], cy: [96, 132], opacity: [1, 1] }
            }
            transition={{ duration: 1.6, repeat: Infinity, delay: 0.4 }}
          />

          {defenseOn && (
            <g>
              <rect x="245" y="42" width="22" height="86" rx="8" fill="var(--color-surface-elevated)" stroke="var(--color-luma-success)" strokeWidth="1.5" />
              <text x="256" y="88" textAnchor="middle" fill="var(--color-luma-success)" fontSize="9" fontFamily="monospace" transform="rotate(-90 256 88)">
                MFA BLOCK
              </text>
            </g>
          )}

          {/* Target Accounts */}
          <rect
            x="368"
            y="14"
            width="174"
            height="50"
            rx="10"
            fill={defenseOn ? "rgba(54,185,130,0.12)" : "rgba(219,113,128,0.12)"}
            stroke={defenseOn ? "var(--color-luma-success)" : "var(--color-luma-critical)"}
            strokeWidth="1.4"
          />
          <text x="455" y="36" textAnchor="middle" fill="var(--color-almost-white)" fontSize="10.5" fontWeight="600">
            Primary Email
          </text>
          <text x="455" y="51" textAnchor="middle" fill={defenseOn ? "var(--color-luma-success)" : "var(--color-luma-critical)"} fontSize="9">
            {defenseOn ? "Contained & Protected" : "At Risk from Reuse"}
          </text>

          <rect
            x="368"
            y="106"
            width="174"
            height="50"
            rx="10"
            fill={defenseOn ? "rgba(54,185,130,0.12)" : "rgba(219,113,128,0.12)"}
            stroke={defenseOn ? "var(--color-luma-success)" : "var(--color-luma-critical)"}
            strokeWidth="1.4"
          />
          <text x="455" y="128" textAnchor="middle" fill="var(--color-almost-white)" fontSize="10.5" fontWeight="600">
            Cloud / Banking
          </text>
          <text x="455" y="143" textAnchor="middle" fill={defenseOn ? "var(--color-luma-success)" : "var(--color-luma-critical)"} fontSize="9">
            {defenseOn ? "Unique Password Isolated" : "Credential Stuffing Target"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Phishing: Interactive Fictional Suspicious-Message X-Ray                */
/* -------------------------------------------------------------------------- */
const PHISHING_CLUES = [
  {
    id: "sender",
    tag: "1. Sender Spoof",
    snippet: "security-alerts@campus-verify.example.invalid",
    explanation:
      "The display name reads 'University IT Support', but the domain is an unfamiliar lookalike rather than the official school domain.",
  },
  {
    id: "urgency",
    tag: "2. Urgency Trap",
    snippet: "suspended in 20 minutes",
    explanation:
      "Artificial countdowns pressure you to click quickly before asking a real teacher, parent, or helpdesk.",
  },
  {
    id: "link",
    tag: "3. Lookalike URL",
    snippet: "https://login.campus.verify-portal.example.invalid",
    explanation:
      "Notice the real owner root domain is verify-portal.example.invalid—not the official campus website.",
  },
];

export function PhishingInteractive() {
  const [selectedClue, setSelectedClue] = useState(PHISHING_CLUES[0].id);
  const active = PHISHING_CLUES.find((c) => c.id === selectedClue) || PHISHING_CLUES[0];

  return (
    <div className="space-y-4">
      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
        INTERACTIVE MESSAGE X-RAY • CLICK HIGHLIGHTED CLUES
      </span>

      <div className="rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-4 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-hairline)] pb-2.5">
          <span>
            From:{" "}
            <button
              type="button"
              onClick={() => setSelectedClue("sender")}
              className={`rounded px-1.5 py-0.5 font-mono transition-colors ${
                selectedClue === "sender"
                  ? "bg-[var(--color-signal-violet)] text-white"
                  : "bg-[rgba(175,80,255,0.16)] text-[var(--color-lavender-mist)]"
              }`}
            >
              {PHISHING_CLUES[0].snippet}
            </button>
          </span>
          <span className="font-mono text-[10px] text-[var(--color-steel)]">Fictional Email</span>
        </div>

        <p className="leading-relaxed text-[var(--color-text-secondary)]">
          Dear Student, your account will be{" "}
          <button
            type="button"
            onClick={() => setSelectedClue("urgency")}
            className={`rounded px-1.5 py-0.5 font-medium transition-colors ${
              selectedClue === "urgency"
                ? "bg-[var(--color-luma-warning)] text-[#08080c]"
                : "bg-[rgba(230,179,90,0.18)] text-[var(--color-luma-warning)]"
            }`}
          >
            {PHISHING_CLUES[1].snippet}
          </button>{" "}
          unless you re-enter your password via{" "}
          <button
            type="button"
            onClick={() => setSelectedClue("link")}
            className={`rounded px-1.5 py-0.5 font-mono transition-colors ${
              selectedClue === "link"
                ? "bg-[var(--color-luma-critical)] text-white"
                : "bg-[rgba(219,113,128,0.18)] text-[var(--color-luma-critical)]"
            }`}
          >
            {PHISHING_CLUES[2].snippet}
          </button>
          .
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4 text-xs"
        >
          <p className="font-mono text-[10px] uppercase text-[var(--color-luma-cyan)] flex items-center gap-1.5">
            <Search className="h-3.5 w-3.5" />
            {active.tag}
          </p>
          <p className="mt-1.5 text-[var(--color-almost-white)]">{active.explanation}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Fake Profiles: Illustrated Verification Exercise                       */
/* -------------------------------------------------------------------------- */
const PROFILE_SIGNALS = [
  { id: "handle", label: "Handle: @creator_prize_help09", note: "Extra numbers + 'help' suffix impersonating a real brand." },
  { id: "age", label: "Account Age: 3 days old", note: "Freshly created account pretending to run an established giveaway." },
  { id: "ratio", label: "Following 3,900 • Followers 41", note: "Mass-following pattern typical of automated DM outreach." },
  { id: "ask", label: "DM: 'Send your 6-digit login code'", note: "Real support and friends NEVER ask for one-time MFA codes." },
];

export function FakeProfileInteractive() {
  const [checked, setChecked] = useState<string[]>(["handle"]);

  function toggleSignal(id: string) {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          PROFILE VERIFICATION DRILL • INSPECT ALL 4 SIGNALS
        </span>
        <span className="font-mono text-[10px] text-[var(--color-luma-cyan)]">
          {checked.length}/4 INSPECTED
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {PROFILE_SIGNALS.map((sig) => {
          const isInspected = checked.includes(sig.id);
          return (
            <button
              key={sig.id}
              type="button"
              onClick={() => toggleSignal(sig.id)}
              className={`rounded-[12px] border p-3.5 text-left text-xs transition-all ${
                isInspected
                  ? "border-[var(--color-luma-warning)] bg-[rgba(230,179,90,0.1)]"
                  : "border-[var(--color-border-hairline)] bg-[var(--color-canvas)] hover:border-[var(--color-border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[var(--color-almost-white)]">{sig.label}</span>
                {isInspected ? (
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[var(--color-luma-warning)]" />
                ) : (
                  <span className="font-mono text-[9px] uppercase text-[var(--color-steel)]">Inspect</span>
                )}
              </div>
              {isInspected && (
                <p className="mt-1.5 text-[11px] text-[var(--color-text-secondary)]">{sig.note}</p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11. End-to-End Encryption: Interactive Cipher & Server Relay Animation     */
/* -------------------------------------------------------------------------- */
function scrambleText(input: string): string {
  const alphabet = "9xF#k2Q!mP7vZ@4L";
  return Array.from(input.slice(0, 14))
    .map((ch, idx) => alphabet[(ch.charCodeAt(0) + idx * 5) % alphabet.length])
    .join("");
}

export function E2EEInteractive() {
  const [message, setMessage] = useState("Meet at library 4pm");
  const [stage, setStage] = useState<"idle" | "transit" | "delivered">("delivered");

  const ciphertext = scrambleText(message || "Hello");

  function replayTransfer() {
    setStage("transit");
    setTimeout(() => setStage("delivered"), 850);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          LIVE E2EE SIMULATOR • TYPE &amp; SEND A TEST MESSAGE
        </span>
        <button
          type="button"
          onClick={replayTransfer}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-signal-violet)] px-3.5 py-1 text-xs font-medium text-white"
        >
          <KeyRound className="h-3 w-3" />
          Animate Encrypted Send
        </button>
      </div>

      <input
        type="text"
        maxLength={32}
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          setStage("delivered");
        }}
        placeholder="Type a test message..."
        className="w-full rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-3.5 py-2 text-xs font-mono focus:border-[var(--color-signal-violet)] focus:outline-none"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
        <div className="rounded-[12px] border border-[var(--color-luma-blue)] bg-[var(--color-canvas)] p-3.5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase text-[var(--color-luma-blue)]">
              Sender Device A
            </span>
            <Lock className="h-3.5 w-3.5 text-[var(--color-luma-blue)]" />
          </div>
          <p className="font-mono text-[11px] text-[var(--color-almost-white)] break-all">
            &ldquo;{message || "..."}&rdquo;
          </p>
          <p className="text-[10px] text-[var(--color-steel)]">Locked with recipient public key</p>
        </div>

        <motion.div
          animate={stage === "transit" ? { scale: [1, 1.04, 1] } : {}}
          className="rounded-[12px] border border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.1)] p-3.5 space-y-1.5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase text-[var(--color-lavender-mist)]">
              Relay Server
            </span>
            <Lock className="h-3.5 w-3.5 text-[var(--color-lavender-mist)]" />
          </div>
          <p className="font-mono text-[11px] text-[var(--color-lavender-mist)] break-all">
            {ciphertext}
          </p>
          <p className="text-[10px] text-[var(--color-steel)]">
            Cannot read content (routing metadata only)
          </p>
        </motion.div>

        <div className="rounded-[12px] border border-[var(--color-luma-success)] bg-[var(--color-canvas)] p-3.5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase text-[var(--color-luma-success)]">
              Recipient Device B
            </span>
            <Unlock className="h-3.5 w-3.5 text-[var(--color-luma-success)]" />
          </div>
          <p className="font-mono text-[11px] text-[var(--color-almost-white)] break-all">
            {stage === "transit" ? "Decrypting..." : `"${message || "..."}"`}
          </p>
          <p className="text-[10px] text-[var(--color-steel)]">Unlocked with private key on device</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. Privacy Policies: Interactive Clause Highlighter                       */
/* -------------------------------------------------------------------------- */
const POLICY_BLOCKS = [
  {
    id: "collect",
    label: "Collection",
    clause: "We collect your email address, chosen handle, and crash diagnostics.",
    meaning: "Look for what is strictly required vs. optional profile fields.",
  },
  {
    id: "processors",
    label: "Service Providers",
    clause: "Cloud infrastructure hosts store encrypted backups under contract.",
    meaning: "Essential processors run the app—they are NOT allowed to sell your data.",
  },
  {
    id: "ads",
    label: "Ad Partners",
    clause: "Interest segments may be shared with advertising partners unless opted out.",
    meaning: "Always check Privacy Settings to disable personalized ad sharing.",
  },
  {
    id: "rights",
    label: "Retention & Rights",
    clause: "Deleted accounts are purged within 30 days; request export or erasure anytime.",
    meaning: "Concrete timelines (e.g., 30 days) are stronger than vague 'as needed' wording.",
  },
];

export function PrivacyPolicyInteractive() {
  const [selectedId, setSelectedId] = useState("processors");
  const current = POLICY_BLOCKS.find((b) => b.id === selectedId) || POLICY_BLOCKS[0];

  return (
    <div className="space-y-4">
      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
        INTERACTIVE POLICY ANATOMY • CLICK ANY SECTION
      </span>

      <div className="flex flex-wrap gap-2">
        {POLICY_BLOCKS.map((blk) => (
          <button
            key={blk.id}
            type="button"
            onClick={() => setSelectedId(blk.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
              selectedId === blk.id
                ? "bg-[var(--color-signal-violet)] text-white font-medium"
                : "border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] text-[var(--color-text-secondary)]"
            }`}
          >
            {blk.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-4 text-xs space-y-2"
        >
          <p className="font-mono text-[11px] text-[var(--color-luma-cyan)] border-l-2 border-[var(--color-signal-violet)] pl-3">
            &ldquo;{current.clause}&rdquo;
          </p>
          <p className="text-[var(--color-text-secondary)] pt-1">{current.meaning}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 13. Social Engineering: Conversation Trigger Detector                      */
/* -------------------------------------------------------------------------- */
const SE_TACTICS = [
  {
    id: "authority",
    label: "Fake Authority",
    quote: "This is IT Security Compliance Desk.",
    counter: "Verify independently through your school or company's official directory.",
  },
  {
    id: "urgency",
    label: "15-Min Deadline",
    quote: "Your account will be locked permanently in 15 minutes.",
    counter: "Real security teams give official portal steps, never panic countdowns.",
  },
  {
    id: "secrecy",
    label: "Code Request",
    quote: "Read me the 6-digit SMS code so I can stop the login.",
    counter: "Never read one-time codes aloud—they unlock YOUR account.",
  },
];

export function SocialEngineeringInteractive() {
  const [activeId, setActiveId] = useState("authority");
  const current = SE_TACTICS.find((t) => t.id === activeId) || SE_TACTICS[0];

  return (
    <div className="space-y-4">
      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
        SPOT THE MANIPULATION TRIGGER
      </span>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {SE_TACTICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveId(t.id)}
            className={`rounded-[10px] border p-3 text-left text-xs transition-all ${
              activeId === t.id
                ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.14)]"
                : "border-[var(--color-border-hairline)] bg-[var(--color-canvas)]"
            }`}
          >
            <p className="font-mono text-[10px] uppercase text-[var(--color-luma-warning)]">
              {t.label}
            </p>
            <p className="mt-1 text-[var(--color-almost-white)]">&ldquo;{t.quote}&rdquo;</p>
          </button>
        ))}
      </div>

      <div className="rounded-[12px] border border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.08)] p-3.5 text-xs flex items-start gap-2">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--color-luma-success)] mt-0.5" />
        <span>
          <strong className="text-[var(--color-almost-white)]">Calm Counter-Move:</strong>{" "}
          <span className="text-[var(--color-text-secondary)]">{current.counter}</span>
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 14. Personal Info Protection: Interactive 4-Layer Defense Stack            */
/* -------------------------------------------------------------------------- */
const DEFENSE_LAYERS = [
  { id: "minimize", label: "Layer 1: Minimize Public Bios & Location Tags", impact: 25 },
  { id: "unique", label: "Layer 2: Unique Passwords via Password Manager", impact: 25 },
  { id: "mfa", label: "Layer 3: App-Based MFA / Passkey on Primary Email", impact: 25 },
  { id: "audit", label: "Layer 4: Quarterly App Permission & Old Account Sweep", impact: 25 },
];

export function ProtectionLayersInteractive() {
  const [activeLayers, setActiveLayers] = useState<string[]>(["minimize", "mfa"]);
  const coverage = activeLayers.length * 25;

  function toggleLayer(id: string) {
    setActiveLayers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
          4-LAYER PROTECTION CHECKLIST • TOGGLE HABITS
        </span>
        <span className="font-mono text-xs text-[var(--color-luma-success)]">
          {coverage}% HABIT COVERAGE
        </span>
      </div>

      <div className="h-2 w-full rounded-full bg-[var(--color-canvas)] overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-[var(--color-luma-success)]"
          animate={{ width: `${coverage}%` }}
          transition={{ duration: 0.35 }}
        />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {DEFENSE_LAYERS.map((layer) => {
          const on = activeLayers.includes(layer.id);
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => toggleLayer(layer.id)}
              className={`flex items-center gap-2.5 rounded-[10px] border p-3 text-left text-xs transition-all ${
                on
                  ? "border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.1)] text-[var(--color-almost-white)]"
                  : "border-[var(--color-border-hairline)] bg-[var(--color-canvas)] text-[var(--color-text-secondary)]"
              }`}
            >
              {on ? (
                <CheckSquare className="h-4 w-4 shrink-0 text-[var(--color-luma-success)]" />
              ) : (
                <Square className="h-4 w-4 shrink-0 text-[var(--color-steel)]" />
              )}
              <span>{layer.label}</span>
            </button>
          );
        })}
      </div>

      {coverage === 100 && (
        <p className="text-xs text-[var(--color-luma-success)] flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4" />
          All four practical privacy layers active—balanced protection without disappearing online.
        </p>
      )}
    </div>
  );
}
