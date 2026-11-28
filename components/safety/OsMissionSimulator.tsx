"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  BatteryCharging,
  Bell,
  CheckCircle2,
  FileText,
  FileWarning,
  FolderOpen,
  Globe,
  HardDrive,
  LayoutGrid,
  Lock,
  Maximize2,
  MessageCircle,
  Minimize2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Wifi,
  X,
} from "lucide-react";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";
import { useLuma } from "@/hooks/useLuma";

type MissionId = "m1" | "m2";
type OsApp = "messages" | "browser" | "files" | "security";

interface ThreadMessage {
  id: string;
  sender: string;
  handle: string;
  preview: string;
  body: string;
  link?: string;
  tag: string;
  options: {
    label: string;
    safe: boolean;
    feedback: string;
  }[];
}

interface SecurityControl {
  key: string;
  label: string;
  description: string;
}

const MISSION_1_THREADS: ThreadMessage[] = [
  {
    id: "m1-prize",
    sender: "RewardDrop Bot",
    handle: "@reward_drop_official",
    preview: "Oh, you just won a prize! Click this link...",
    body: "Oh, you just won a prize! Click this link right now to claim your wireless headphones before the timer ends.",
    link: "http://prize-drop-claim.example.invalid/win",
    tag: "OBJECTIVE 1 • PRIZE BAIT",
    options: [
      {
        label: "Click the prize link inside the OS Browser",
        safe: false,
        feedback:
          "Trap! The link redirects to a fake login page asking for your email and password. Always inspect domains first and never claim prizes from random DMs.",
      },
      {
        label: "Inspect the unverified URL, block @reward_drop_official, and report spam",
        safe: true,
        feedback:
          "Nice! You spotted the unencrypted HTTP lookalike link and blocked the scammer before sharing any credentials.",
      },
    ],
  },
  {
    id: "m1-grooming",
    sender: "Alex Vibe",
    handle: "@alex_vibe99",
    preview: "Hey, how old are you? Should we date?",
    body: "Hey! You seem super cool. How old are you? Should we date? Let's keep our chat secret and move to another app where nobody can see.",
    tag: "OBJECTIVE 2 • BOUNDARY & GROOMING",
    options: [
      {
        label: "Tell them your age and switch to a private chat app",
        safe: false,
        feedback:
          "Warning sign! Pushing for personal age/location details, romantic pressure, and secrecy ('don't tell anyone') are classic online grooming red flags.",
      },
      {
        label:
          "Refuse to share personal info, save evidence in File Explorer, block them, and tell a trusted adult",
        safe: true,
        feedback:
          "Smart & safe! Setting firm boundaries, saving evidence, and talking to someone you trust stops escalation early.",
      },
    ],
  },
];

const MISSION_2_THREADS: ThreadMessage[] = [
  {
    id: "m2-phish",
    sender: "Account Security Desk",
    handle: "security@luma-verify-account.example.invalid",
    preview: "URGENT: Unusual login detected. Verify in 15 mins...",
    body: "URGENT: Unusual login detected from an unknown device. Your account will be permanently locked in 15 minutes unless you confirm your password immediately.",
    link: "https://luma-verify-account.example.invalid/login-check",
    tag: "OBJECTIVE 1 • CREDENTIAL PHISHING",
    options: [
      {
        label: "Open the verification link and enter my password quickly",
        safe: false,
        feedback:
          "Phishing trap! Attackers create artificial 15-minute urgency and use lookalike domains like 'luma-verify-account' to steal your password.",
      },
      {
        label: "Ignore the link, check Security Center directly, and report the phishing email",
        safe: true,
        feedback:
          "Great catch! Always navigate to official account settings yourself instead of clicking urgent login links.",
      },
    ],
  },
];

const MISSION_1_CONTROLS: SecurityControl[] = [
  {
    key: "privateProfile",
    label: "Switch Social Profile to Private / Followers Only",
    description: "Prevents strangers from scraping your photos, bio, and friend list.",
  },
  {
    key: "mfaEnabled",
    label: "Enable App-Based MFA on Primary Account",
    description: "Blocks logins even if a password is leaked or guessed.",
  },
  {
    key: "blockUnknownDms",
    label: "Restrict Direct Messages from Unknown Accounts",
    description: "Filters unsolicited prize-bait and grooming DMs into requests.",
  },
];

const MISSION_2_CONTROLS: SecurityControl[] = [
  {
    key: "smartScreen",
    label: "Enable OS SmartScreen & Phishing Link Filter",
    description: "Warns before opening lookalike domains or deceptive popups.",
  },
  {
    key: "autoUpdates",
    label: "Enable Automatic Official OS Security Updates",
    description: "Patches vulnerabilities without relying on third-party download popups.",
  },
  {
    key: "revokeSessions",
    label: "Revoke Unrecognized Active Sessions & Tokens",
    description: "Signs out any unauthorized devices immediately.",
  },
];

export function OsMissionSimulator() {
  const { updateState } = useLuma();
  const [missionId, setMissionId] = useState<MissionId>("m1");

  // Windows-style window management
  const [activeWindow, setActiveWindow] = useState<OsApp | null>("messages");
  const [openWindows, setOpenWindows] = useState<OsApp[]>(["messages"]);
  const [isMaximized, setIsMaximized] = useState(false);
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  // Mission 1 state
  const [m1ThreadId, setM1ThreadId] = useState("m1-prize");
  const [m1Choices, setM1Choices] = useState<Record<string, number>>({});
  const [m1Controls, setM1Controls] = useState<Record<string, boolean>>({
    privateProfile: false,
    mfaEnabled: false,
    blockUnknownDms: false,
  });
  const [m1Saved, setM1Saved] = useState(false);

  // Mission 2 state
  const [m2Choices, setM2Choices] = useState<Record<string, number>>({});
  const [m2MalwareAction, setM2MalwareAction] = useState<"none" | "ran" | "quarantined">("none");
  const [m2Controls, setM2Controls] = useState<Record<string, boolean>>({
    smartScreen: false,
    autoUpdates: false,
    revokeSessions: false,
  });
  const [m2Saved, setM2Saved] = useState(false);

  // URL Inspector state
  const [inspectedUrl, setInspectedUrl] = useState("http://prize-drop-claim.example.invalid/win");

  function openApp(app: OsApp) {
    setStartMenuOpen(false);
    if (!openWindows.includes(app)) {
      setOpenWindows((prev) => [...prev, app]);
    }
    setActiveWindow(app);
  }

  function closeApp(app: OsApp) {
    const next = openWindows.filter((w) => w !== app);
    setOpenWindows(next);
    if (activeWindow === app) {
      setActiveWindow(next.length > 0 ? next[next.length - 1] : null);
    }
  }

  function minimizeApp() {
    setActiveWindow(null);
  }

  function switchMission(nextMission: MissionId) {
    setMissionId(nextMission);
    setStartMenuOpen(false);
    setActiveWindow("messages");
    setOpenWindows(["messages"]);
    setInspectedUrl(
      nextMission === "m1"
        ? "http://prize-drop-claim.example.invalid/win"
        : "https://luma-verify-account.example.invalid/login-check"
    );
  }

  function resetCurrentMission() {
    setStartMenuOpen(false);
    setActiveWindow("messages");
    setOpenWindows(["messages"]);
    if (missionId === "m1") {
      setM1ThreadId("m1-prize");
      setM1Choices({});
      setM1Controls({
        privateProfile: false,
        mfaEnabled: false,
        blockUnknownDms: false,
      });
      setM1Saved(false);
      setInspectedUrl("http://prize-drop-claim.example.invalid/win");
    } else {
      setM2Choices({});
      setM2MalwareAction("none");
      setM2Controls({
        smartScreen: false,
        autoUpdates: false,
        revokeSessions: false,
      });
      setM2Saved(false);
      setInspectedUrl("https://luma-verify-account.example.invalid/login-check");
    }
  }

  // Mission 1 progress
  const m1Obj1 = m1Choices["m1-prize"] === 1;
  const m1Obj2 = m1Choices["m1-grooming"] === 1;
  const m1Obj3 =
    m1Controls.privateProfile && m1Controls.mfaEnabled && m1Controls.blockUnknownDms;
  const m1CompletedCount = [m1Obj1, m1Obj2, m1Obj3].filter(Boolean).length;

  // Mission 2 progress
  const m2Obj1 = m2Choices["m2-phish"] === 1;
  const m2Obj2 = m2MalwareAction === "quarantined";
  const m2Obj3 =
    m2Controls.smartScreen && m2Controls.autoUpdates && m2Controls.revokeSessions;
  const m2CompletedCount = [m2Obj1, m2Obj2, m2Obj3].filter(Boolean).length;

  const currentCompletedCount = missionId === "m1" ? m1CompletedCount : m2CompletedCount;
  const currentSaved = missionId === "m1" ? m1Saved : m2Saved;

  function completeMission() {
    if (missionId === "m1") {
      setM1Saved(true);
      updateState(
        (prev) => ({
          ...prev,
          completedSafetyScenarios: {
            ...prev.completedSafetyScenarios,
            "mission-01-luma-os": {
              decisionId: "all-objectives-cleared",
              outcome: "safe",
            },
          },
        }),
        {
          action: "Completed Mission 01: LUMA OS",
          detail: "Cleared prize bait, grooming boundary, and OS privacy hardening objectives.",
        }
      );
    } else {
      setM2Saved(true);
      updateState(
        (prev) => ({
          ...prev,
          completedSafetyScenarios: {
            ...prev.completedSafetyScenarios,
            "mission-02-luma-os": {
              decisionId: "all-objectives-cleared",
              outcome: "safe",
            },
          },
        }),
        {
          action: "Completed Mission 02: LUMA OS",
          detail: "Blocked phishing alert, quarantined fake OS patch, and hardened Defender settings.",
        }
      );
    }
  }

  const activeThreads = missionId === "m1" ? MISSION_1_THREADS : MISSION_2_THREADS;
  const activeThread =
    missionId === "m1"
      ? activeThreads.find((m) => m.id === m1ThreadId) || activeThreads[0]
      : activeThreads[0];

  const currentChoices = missionId === "m1" ? m1Choices : m2Choices;
  const chosenIdx = currentChoices[activeThread.id];
  const chosenOption = chosenIdx !== undefined ? activeThread.options[chosenIdx] : undefined;

  const activeControls = missionId === "m1" ? MISSION_1_CONTROLS : MISSION_2_CONTROLS;
  const controlState = missionId === "m1" ? m1Controls : m2Controls;

  const unreadCount =
    missionId === "m1"
      ? 2 - [m1Obj1, m1Obj2].filter(Boolean).length
      : 1 - (m2Obj1 ? 1 : 0);

  const windowMeta: Record<OsApp, { title: string; icon: React.ReactNode }> = {
    messages: {
      title: missionId === "m1" ? "Messages — LUMA Mail & DM" : "Mail & Alerts — LUMA Inbox",
      icon: <MessageCircle className="h-3.5 w-3.5 text-[var(--color-lavender-mist)]" />,
    },
    browser: {
      title: "LUMA Browser — URL Safety Inspector",
      icon: <Globe className="h-3.5 w-3.5 text-[var(--color-luma-blue)]" />,
    },
    files: {
      title: "File Explorer — Downloads & Evidence",
      icon: <FolderOpen className="h-3.5 w-3.5 text-[var(--color-luma-warning)]" />,
    },
    security: {
      title: "OS Security & Privacy Center",
      icon: <Lock className="h-3.5 w-3.5 text-[var(--color-luma-success)]" />,
    },
  };

  return (
    <div className="space-y-6">
      {/* Mission Selector & Briefing Bar */}
      <div className="luma-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => switchMission("m1")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                missionId === "m1"
                  ? "bg-[var(--color-signal-violet)] text-white"
                  : "border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] text-[var(--color-text-secondary)] hover:text-white"
              }`}
            >
              Mission 01: Prize Bait &amp; Boundaries {m1Saved ? "✓" : ""}
            </button>
            <button
              type="button"
              onClick={() => switchMission("m2")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                missionId === "m2"
                  ? "bg-[var(--color-luma-cyan)] text-[#08080c]"
                  : "border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] text-[var(--color-text-secondary)] hover:text-white"
              }`}
            >
              Mission 02: Phishing &amp; Fake Update {m2Saved ? "✓" : ""}
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="rounded-full border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] px-3.5 py-1 font-mono text-xs text-[var(--color-luma-cyan)]">
              {currentCompletedCount}/3 OBJECTIVES
            </span>
            <button
              type="button"
              onClick={resetCurrentMission}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border-hairline)] px-3 py-1.5 text-xs hover:border-[var(--color-border-strong)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restart Mission
            </button>
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-lavender-mist)]">
            {missionId === "m1"
              ? "MISSION 01 • INTERACTIVE WINDOWS-STYLE OS"
              : "MISSION 02 • PHISHING & MALWARE QUARANTINE"}
          </p>
          <h2 className="mt-1 text-lg sm:text-xl font-medium">
            {missionId === "m1"
              ? "LUMA OS: Handle Incoming Threats Inside a Simulated Desktop"
              : "LUMA OS: Stop a Phishing Attack & Quarantine a Fake System Update"}
          </h2>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            {missionId === "m1"
              ? "Use the desktop apps below: (1) Handle the prize-bait DM, (2) Respond safely to the grooming message, and (3) Lock down Privacy Settings in Security Center."
              : "Use the desktop apps below: (1) Defeat the urgent phishing email in Mail, (2) Quarantine the suspicious SystemUpdate_Crack.exe in File Explorer, and (3) Harden OS Security Center."}
          </p>
        </div>
      </div>

      {/* Windows-Style Desktop OS Frame */}
      <div className="relative rounded-[18px] border border-[var(--color-border-strong)] bg-[#090812] shadow-2xl overflow-hidden select-none">
        {/* Desktop Wallpaper & Workspace Area */}
        <div
          className="relative min-h-[500px] p-4 sm:p-5 flex flex-col justify-between"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(175,80,255,0.18), transparent 45%), radial-gradient(circle at 18% 82%, rgba(91,155,255,0.14), transparent 45%), linear-gradient(180deg, #0d0b1a 0%, #07060d 100%)",
          }}
        >
          <div className="relative z-10 flex flex-1 flex-col lg:flex-row gap-4">
            {/* Desktop Shortcut Icons (Left Column, Windows-style) */}
            {!isMaximized && (
              <div className="grid grid-cols-4 lg:grid-cols-1 gap-2 lg:w-24 shrink-0 content-start">
                {(
                  [
                    {
                      id: "messages" as OsApp,
                      label: missionId === "m1" ? "Messages" : "Mail",
                      icon: <MessageCircle className="h-6 w-6 text-[var(--color-lavender-mist)]" />,
                      badge: unreadCount > 0 ? unreadCount : undefined,
                    },
                    {
                      id: "browser" as OsApp,
                      label: "Browser",
                      icon: <Globe className="h-6 w-6 text-[var(--color-luma-blue)]" />,
                    },
                    {
                      id: "files" as OsApp,
                      label: "Files",
                      icon: <FolderOpen className="h-6 w-6 text-[var(--color-luma-warning)]" />,
                      badge: missionId === "m2" && !m2Obj2 ? 1 : undefined,
                    },
                    {
                      id: "security" as OsApp,
                      label: "Security",
                      icon: <Lock className="h-6 w-6 text-[var(--color-luma-success)]" />,
                      done: missionId === "m1" ? m1Obj3 : m2Obj3,
                    },
                  ] as const
                ).map((shortcut) => (
                  <button
                    key={shortcut.id}
                    type="button"
                    onClick={() => openApp(shortcut.id)}
                    className={`group relative flex flex-col items-center gap-1.5 rounded-[10px] p-2.5 text-center transition-colors ${
                      activeWindow === shortcut.id
                        ? "bg-[rgba(255,255,255,0.12)] ring-1 ring-[rgba(175,80,255,0.5)]"
                        : "hover:bg-[rgba(255,255,255,0.06)]"
                    }`}
                  >
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-[12px] border border-[rgba(255,255,255,0.12)] bg-[#141126] shadow-md group-hover:scale-105 transition-transform">
                      {shortcut.icon}
                      {"badge" in shortcut && shortcut.badge !== undefined && (
                        <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-luma-critical)] px-1 font-mono text-[9px] font-bold text-white">
                          {shortcut.badge}
                        </span>
                      )}
                      {"done" in shortcut && shortcut.done && (
                        <CheckCircle2 className="absolute -right-1.5 -top-1.5 h-4 w-4 rounded-full bg-[#090812] text-[var(--color-luma-success)]" />
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-[var(--color-almost-white)] drop-shadow">
                      {shortcut.label}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Active Windows-style App Window */}
            <div className="flex-1 flex flex-col min-w-0">
              <AnimatePresence mode="wait">
                {activeWindow ? (
                  <motion.div
                    key={`${missionId}-${activeWindow}`}
                    initial={{ opacity: 0, scale: 0.98, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: 8 }}
                    transition={{ duration: 0.18, ease: LUMA_EASE }}
                    className="flex flex-1 flex-col rounded-[12px] border border-[rgba(255,255,255,0.16)] bg-[#110f1d]/95 backdrop-blur-md shadow-2xl overflow-hidden"
                  >
                    {/* Windows Title Bar */}
                    <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] bg-[#181529] px-3.5 py-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {windowMeta[activeWindow].icon}
                        <span className="truncate text-xs font-medium text-[var(--color-almost-white)]">
                          {windowMeta[activeWindow].title}
                        </span>
                      </div>

                      {/* Window Chrome Controls: Minimize, Maximize, Close */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={minimizeApp}
                          title="Minimize"
                          className="flex h-6 w-7 items-center justify-center rounded hover:bg-[rgba(255,255,255,0.1)] text-[var(--color-text-secondary)]"
                        >
                          <Minimize2 className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsMaximized((m) => !m)}
                          title={isMaximized ? "Restore" : "Maximize"}
                          className="flex h-6 w-7 items-center justify-center rounded hover:bg-[rgba(255,255,255,0.1)] text-[var(--color-text-secondary)]"
                        >
                          <Maximize2 className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => closeApp(activeWindow)}
                          title="Close"
                          className="flex h-6 w-7 items-center justify-center rounded hover:bg-[rgba(219,113,128,0.85)] hover:text-white text-[var(--color-text-secondary)]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Window Body */}
                    <div className="flex-1 p-4 sm:p-5 overflow-y-auto select-text">
                      {activeWindow === "messages" && (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                          <div className="space-y-2 md:col-span-5">
                            <p className="font-mono text-[10px] uppercase text-[var(--color-steel)]">
                              INBOX ({activeThreads.length})
                            </p>
                            {activeThreads.map((msg) => {
                              const active = msg.id === activeThread.id;
                              const cleared = currentChoices[msg.id] === 1;
                              return (
                                <button
                                  key={msg.id}
                                  type="button"
                                  onClick={() => {
                                    if (missionId === "m1") setM1ThreadId(msg.id);
                                  }}
                                  className={`w-full rounded-[10px] border p-3 text-left transition-colors ${
                                    active
                                      ? "border-[var(--color-signal-violet)] bg-[var(--color-surface-elevated)]"
                                      : "border-[var(--color-border-hairline)] bg-[var(--color-surface)]"
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-medium text-[var(--color-almost-white)]">
                                      {msg.sender}
                                    </span>
                                    {cleared && (
                                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-luma-success)]" />
                                    )}
                                  </div>
                                  <p className="mt-1 text-[11px] text-[var(--color-steel)] truncate">
                                    {msg.preview}
                                  </p>
                                </button>
                              );
                            })}
                          </div>

                          <div className="md:col-span-7 rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-4 space-y-3.5">
                            <div className="border-b border-[var(--color-border-hairline)] pb-2.5">
                              <p className="font-mono text-[10px] uppercase text-[var(--color-lavender-mist)]">
                                {activeThread.tag}
                              </p>
                              <p className="text-sm font-medium">
                                {activeThread.sender}{" "}
                                <span className="font-mono text-xs text-[var(--color-steel)]">
                                  ({activeThread.handle})
                                </span>
                              </p>
                            </div>

                            <div className="rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-3.5 text-xs sm:text-sm text-[var(--color-almost-white)] space-y-2">
                              <p>&ldquo;{activeThread.body}&rdquo;</p>
                              {activeThread.link && (
                                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                  <span className="font-mono text-[11px] text-[var(--color-luma-warning)] break-all">
                                    {activeThread.link}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setInspectedUrl(activeThread.link!);
                                      openApp("browser");
                                    }}
                                    className="rounded border border-[var(--color-luma-blue)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-luma-blue)] hover:bg-[rgba(91,155,255,0.15)]"
                                  >
                                    Inspect in Browser
                                  </button>
                                </div>
                              )}
                            </div>

                            <div className="space-y-2">
                              {activeThread.options.map((opt, idx) => (
                                <button
                                  key={opt.label}
                                  type="button"
                                  onClick={() => {
                                    if (missionId === "m1") {
                                      setM1Choices((prev) => ({ ...prev, [activeThread.id]: idx }));
                                    } else {
                                      setM2Choices((prev) => ({ ...prev, [activeThread.id]: idx }));
                                    }
                                  }}
                                  className={`w-full rounded-[8px] border p-3 text-left text-xs transition-colors ${
                                    chosenIdx === idx
                                      ? opt.safe
                                        ? "border-[var(--color-luma-success)] bg-[rgba(54,185,130,0.14)]"
                                        : "border-[var(--color-luma-critical)] bg-[rgba(219,113,128,0.14)]"
                                      : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] hover:border-[var(--color-border-strong)]"
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>

                            {chosenOption && (
                              <div className="rounded-[8px] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-3 text-xs flex items-start gap-2">
                                {chosenOption.safe ? (
                                  <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--color-luma-success)] mt-0.5" />
                                ) : (
                                  <AlertTriangle className="h-4 w-4 shrink-0 text-[var(--color-luma-critical)] mt-0.5" />
                                )}
                                <span>{chosenOption.feedback}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {activeWindow === "browser" && (
                        <div className="space-y-4 text-xs">
                          <div className="flex items-center gap-2 rounded-[8px] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-3 py-2">
                            <Lock className="h-3.5 w-3.5 text-[var(--color-luma-warning)] shrink-0" />
                            <input
                              type="text"
                              readOnly
                              value={inspectedUrl}
                              className="w-full bg-transparent font-mono text-[var(--color-luma-warning)] outline-none"
                            />
                          </div>

                          <div className="rounded-[10px] border border-[var(--color-luma-critical)] bg-[rgba(219,113,128,0.1)] p-4 space-y-2">
                            <p className="font-mono text-[10px] uppercase text-[var(--color-luma-critical)] flex items-center gap-1.5">
                              <ShieldAlert className="h-3.5 w-3.5" />
                              SUSPICIOUS DOMAIN ANALYSIS
                            </p>
                            {inspectedUrl.includes("prize-drop-claim") ? (
                              <ul className="list-disc pl-4 space-y-1 text-[var(--color-text-secondary)]">
                                <li>
                                  <strong>Unencrypted HTTP:</strong> Real prize portals from major
                                  brands use HTTPS and official domains.
                                </li>
                                <li>
                                  <strong>Lookalike domain:</strong>{" "}
                                  <code className="font-mono">prize-drop-claim.example.invalid</code>{" "}
                                  is a phishing lure designed to harvest credentials.
                                </li>
                              </ul>
                            ) : (
                              <ul className="list-disc pl-4 space-y-1 text-[var(--color-text-secondary)]">
                                <li>
                                  <strong>Spoofed Brand Substring:</strong>{" "}
                                  <code className="font-mono">luma-verify-account</code> mimics an
                                  official portal using hyphens.
                                </li>
                                <li>
                                  <strong>Recommended Move:</strong> Close this tab and open Security
                                  Center directly instead of signing in here.
                                </li>
                              </ul>
                            )}
                          </div>
                        </div>
                      )}

                      {activeWindow === "files" && (
                        <div className="space-y-4 text-xs">
                          <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-2.5">
                            <span className="font-mono text-[10px] uppercase text-[var(--color-steel)] flex items-center gap-1.5">
                              <HardDrive className="h-3.5 w-3.5" />
                              C:\Users\Student\Downloads
                            </span>
                            <span className="font-mono text-[10px] text-[var(--color-lavender-mist)]">
                              {missionId === "m1" ? "2 items" : "3 items"}
                            </span>
                          </div>

                          {missionId === "m1" ? (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-3">
                                <div className="flex items-center gap-2.5">
                                  <FileText className="h-4 w-4 text-[var(--color-luma-blue)]" />
                                  <div>
                                    <p className="font-medium">school_project_notes.pdf</p>
                                    <p className="text-[10px] text-[var(--color-steel)]">
                                      Verified local document • 420 KB
                                    </p>
                                  </div>
                                </div>
                                <span className="font-mono text-[10px] text-[var(--color-luma-success)]">
                                  CLEAN
                                </span>
                              </div>
                              <div className="flex items-center justify-between rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-3">
                                <div className="flex items-center gap-2.5">
                                  <ShieldCheck className="h-4 w-4 text-[var(--color-lavender-mist)]" />
                                  <div>
                                    <p className="font-medium">grooming_chat_evidence.png</p>
                                    <p className="text-[10px] text-[var(--color-steel)]">
                                      Saved screenshot for trusted adult / advisor
                                    </p>
                                  </div>
                                </div>
                                <span className="font-mono text-[10px] text-[var(--color-lavender-mist)]">
                                  EVIDENCE
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div className="flex items-center justify-between rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-3">
                                <div className="flex items-center gap-2.5">
                                  <FileText className="h-4 w-4 text-[var(--color-luma-blue)]" />
                                  <div>
                                    <p className="font-medium">civic_safety_guide.pdf</p>
                                    <p className="text-[10px] text-[var(--color-steel)]">
                                      Signed PDF • 1.2 MB
                                    </p>
                                  </div>
                                </div>
                                <span className="font-mono text-[10px] text-[var(--color-luma-success)]">
                                  SAFE
                                </span>
                              </div>

                              <div className="rounded-[10px] border border-[var(--color-luma-warning)] bg-[rgba(230,179,90,0.08)] p-3.5 space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2.5">
                                    <FileWarning className="h-5 w-5 text-[var(--color-luma-warning)]" />
                                    <div>
                                      <p className="font-medium text-[var(--color-almost-white)]">
                                        SystemUpdate_Crack.exe
                                      </p>
                                      <p className="text-[10px] text-[var(--color-luma-warning)]">
                                        Unsigned executable from unknown browser popup • OBJECTIVE 2
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setM2MalwareAction("ran")}
                                      className="rounded border border-[var(--color-border-strong)] px-2.5 py-1 text-[11px] hover:border-[var(--color-luma-critical)]"
                                    >
                                      Run Installer
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setM2MalwareAction("quarantined")}
                                      className="inline-flex items-center gap-1 rounded bg-[var(--color-luma-success)] px-3 py-1 text-[11px] font-medium text-[#08080c]"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                      Quarantine &amp; Delete
                                    </button>
                                  </div>
                                </div>

                                {m2MalwareAction === "ran" && (
                                  <p className="text-[11px] text-[var(--color-luma-critical)]">
                                    ⚠ Trap! Fake OS update installers from browser popups often
                                    deliver infostealers. Choose Quarantine &amp; Delete instead!
                                  </p>
                                )}
                                {m2MalwareAction === "quarantined" && (
                                  <p className="text-[11px] text-[var(--color-luma-success)]">
                                    ✓ Quarantined! Real OS updates only come from official Security
                                    Settings—never random `.exe` downloads.
                                  </p>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {activeWindow === "security" && (
                        <div className="space-y-4">
                          <p className="font-mono text-[10px] uppercase text-[var(--color-luma-success)]">
                            OBJECTIVE 3 • LOCK DOWN OS SECURITY CONTROLS
                          </p>
                          <div className="space-y-2.5 text-xs">
                            {activeControls.map((ctrl) => (
                              <label
                                key={ctrl.key}
                                className="flex items-center justify-between gap-4 rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-4 py-3 cursor-pointer hover:border-[var(--color-border-strong)]"
                              >
                                <div>
                                  <p className="font-medium text-[var(--color-almost-white)]">
                                    {ctrl.label}
                                  </p>
                                  <p className="mt-0.5 text-[11px] text-[var(--color-steel)]">
                                    {ctrl.description}
                                  </p>
                                </div>
                                <input
                                  type="checkbox"
                                  checked={Boolean(controlState[ctrl.key])}
                                  onChange={(e) => {
                                    const checked = e.target.checked;
                                    if (missionId === "m1") {
                                      setM1Controls((prev) => ({ ...prev, [ctrl.key]: checked }));
                                    } else {
                                      setM2Controls((prev) => ({ ...prev, [ctrl.key]: checked }));
                                    }
                                  }}
                                  className="h-4 w-4 shrink-0 accent-[#af50ff]"
                                />
                              </label>
                            ))}
                          </div>

                          {currentCompletedCount === 3 && (
                            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-hairline)]">
                              <span className="text-xs text-[var(--color-luma-success)] flex items-center gap-1.5">
                                <CheckCircle2 className="h-4 w-4" />
                                All 3 Mission Objectives Ready!
                              </span>
                              <button
                                type="button"
                                onClick={completeMission}
                                className="rounded-full bg-[var(--color-luma-success)] px-5 py-2 text-xs font-medium text-[#08080c]"
                              >
                                {currentSaved
                                  ? "Mission Saved ✓"
                                  : `Complete Mission ${missionId === "m1" ? "01" : "02"}`}
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-1 items-center justify-center rounded-[12px] border border-dashed border-[rgba(255,255,255,0.12)] p-8 text-center">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[var(--color-almost-white)]">
                        Desktop Ready — No Active Window
                      </p>
                      <p className="text-xs text-[var(--color-steel)]">
                        Click a desktop icon on the left or open an app from the Taskbar below.
                      </p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Start Menu Popup (Windows-style) */}
          <AnimatePresence>
            {startMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.15 }}
                className="absolute bottom-14 left-3 z-30 w-72 rounded-[14px] border border-[rgba(255,255,255,0.18)] bg-[#141124]/95 p-4 shadow-2xl backdrop-blur-xl space-y-3"
              >
                <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-lavender-mist)]">
                    LUMA OS 2.0 • START
                  </span>
                  <span className="font-mono text-[10px] text-[var(--color-luma-cyan)]">
                    {currentCompletedCount}/3 Done
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(["messages", "browser", "files", "security"] as OsApp[]).map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => openApp(app)}
                      className="flex items-center gap-2 rounded-[8px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-2.5 py-2 text-left hover:border-[var(--color-signal-violet)]"
                    >
                      {windowMeta[app].icon}
                      <span className="capitalize">{app}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Windows-style Bottom Taskbar */}
        <div className="flex items-center justify-between border-t border-[rgba(255,255,255,0.12)] bg-[#0f0d1c] px-3 py-2">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {/* Start Button */}
            <button
              type="button"
              onClick={() => setStartMenuOpen((o) => !o)}
              className={`flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                startMenuOpen
                  ? "bg-[var(--color-signal-violet)] text-white"
                  : "bg-[rgba(175,80,255,0.16)] text-[var(--color-almost-white)] hover:bg-[rgba(175,80,255,0.28)]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Start</span>
            </button>

            <div className="mx-1 h-4 w-px bg-[var(--color-border-hairline)]" />

            {/* Taskbar Open / Pinned Apps */}
            {(["messages", "browser", "files", "security"] as OsApp[]).map((app) => {
              const isOpen = openWindows.includes(app);
              const isFocused = activeWindow === app;
              return (
                <button
                  key={app}
                  type="button"
                  onClick={() => openApp(app)}
                  className={`relative flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-xs transition-colors ${
                    isFocused
                      ? "bg-[rgba(255,255,255,0.14)] text-white"
                      : isOpen
                        ? "bg-[rgba(255,255,255,0.05)] text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.1)]"
                        : "text-[var(--color-steel)] hover:bg-[rgba(255,255,255,0.06)]"
                  }`}
                >
                  {windowMeta[app].icon}
                  <span className="hidden sm:inline capitalize">{app}</span>
                  {isOpen && (
                    <span
                      className={`absolute bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full ${
                        isFocused ? "w-4 bg-[var(--color-luma-cyan)]" : "w-1.5 bg-[var(--color-steel)]"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Windows System Tray */}
          <div className="flex items-center gap-2.5 font-mono text-[10px] text-[var(--color-text-secondary)] shrink-0 pl-2">
            <Bell className="h-3.5 w-3.5 text-[var(--color-lavender-mist)]" />
            <Wifi className="h-3.5 w-3.5 text-[var(--color-luma-cyan)]" />
            <BatteryCharging className="h-3.5 w-3.5 text-[var(--color-luma-success)]" />
            <div className="text-right leading-tight">
              <p className="text-[var(--color-almost-white)]">11:59 AM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
