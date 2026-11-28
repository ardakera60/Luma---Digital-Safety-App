"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Download,
  Eye,
  LogIn,
  LogOut,
  Moon,
  Sun,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useLuma } from "@/hooks/useLuma";
import { FIREBASE_PROJECT_ID } from "@/lib/firebase/client";
import type { AudienceMode } from "@/types/luma";

export default function SettingsPage() {
  const {
    state,
    theme,
    setTheme,
    workspaceMode,
    syncStatus,
    firebaseUser,
    setAudienceMode,
    updateState,
    exportUserDataJson,
    clearAssessmentData,
    signOutAccount,
    deleteAccountAndData,
    t,
  } = useLuma();

  const [authError, setAuthError] = useState<string | null>(null);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [showStoredJson, setShowStoredJson] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function handleDeleteAccount() {
    setAuthError(null);
    try {
      await deleteAccountAndData();
      setConfirmDelete(false);
      setAuthMessage("Account and stored Firestore assessment data deleted.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to delete account.";
      if (msg.includes("requires-recent-login")) {
        setAuthError(
          "For security, Firebase requires a recent sign-in before deleting an account. Sign out and sign back in, then retry."
        );
      } else {
        setAuthError(msg);
      }
    }
  }

  return (
    <AppShell
      stamp={t.pages.settings.stamp}
      title={t.pages.settings.title}
      subtitle={t.pages.settings.subtitle}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Appearance & Audience Mode */}
        <div className="luma-card p-6 lg:col-span-6 space-y-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
              APPEARANCE
            </p>
            <h2 className="mt-1 text-lg font-medium">Theme Preference</h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`flex items-center justify-center gap-2 rounded-[10px] border py-3 text-xs ${
                  theme === "dark"
                    ? "border-[var(--color-signal-violet)] bg-[rgba(175,80,255,0.14)]"
                    : "border-[var(--color-border-hairline)]"
                }`}
              >
                <Moon className="h-4 w-4" />
                Midnight Dark
              </button>
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`flex items-center justify-center gap-2 rounded-[10px] border py-3 text-xs ${
                  theme === "light"
                    ? "border-[var(--color-luma-blue)] bg-[rgba(37,99,235,0.12)]"
                    : "border-[var(--color-border-hairline)]"
                }`}
              >
                <Sun className="h-4 w-4" />
                Editorial Light
              </button>
            </div>
          </div>

          <div className="border-t border-[var(--color-border-hairline)] pt-5">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
              AGE-APPROPRIATE &amp; EXPLANATION MODE
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(["teen", "standard", "educator"] as AudienceMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setAudienceMode(mode)}
                  className={`rounded-[8px] border py-2.5 text-xs capitalize ${
                    state.profile.audienceMode === mode
                      ? "border-[var(--color-luma-cyan)] bg-[rgba(83,199,193,0.12)] font-medium"
                      : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--color-border-hairline)] pt-5 space-y-3">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
              CONSENT PREFERENCES
            </p>
            <label className="flex items-center justify-between rounded-[10px] border border-[var(--color-border-hairline)] px-4 py-3 text-xs cursor-pointer">
              <span>Enable LUMA Guide assistant</span>
              <input
                type="checkbox"
                checked={state.consent.aiAssistantOptIn}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    consent: { ...prev.consent, aiAssistantOptIn: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-[#af50ff]"
              />
            </label>
            <label className="flex items-center justify-between rounded-[10px] border border-[var(--color-border-hairline)] px-4 py-3 text-xs cursor-pointer">
              <span>Breach catalog lookup consent</span>
              <input
                type="checkbox"
                checked={state.consent.breachCheckConsent}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    consent: { ...prev.consent, breachCheckConsent: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-[#af50ff]"
              />
            </label>
          </div>
        </div>

        {/* Firebase Account & Isolation */}
        <div className="luma-card p-6 lg:col-span-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-blue)]">
                FIREBASE AUTHENTICATION &amp; SYNC ({FIREBASE_PROJECT_ID})
              </p>
              <h2 className="mt-1 text-lg font-medium">Account &amp; Row-Isolated Sync</h2>
            </div>
            <span className="font-mono text-[10px] uppercase text-[var(--color-luma-cyan)]">
              {workspaceMode} • {syncStatus}
            </span>
          </div>

          {firebaseUser ? (
            <div className="space-y-4 text-sm">
              <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4">
                <p className="text-xs text-[var(--color-steel)]">Signed in as</p>
                <p className="mt-1 font-medium">
                  {firebaseUser.displayName ? `${firebaseUser.displayName} • ` : ""}
                  {firebaseUser.email}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--color-luma-success)]">
                  Isolated Firestore document: users/{firebaseUser.uid}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signOutAccount()}
                className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--color-border-strong)] px-4 py-2 text-xs hover:bg-[var(--color-surface-elevated)]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                Sign in with Google or Email to sync your Digital Footprint, Privacy Radar, Safety
                Lab progress, and Protection Plan across devices using Firebase.
              </p>
              <Link
                href="/auth"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-signal-violet)] px-5 py-2.5 text-xs font-medium text-white"
              >
                <LogIn className="h-3.5 w-3.5" />
                Open Sign In / Create Account
              </Link>
            </div>
          )}

          {authError && (
            <p className="text-xs text-[var(--color-luma-critical)]">{authError}</p>
          )}
          {authMessage && (
            <p className="text-xs text-[var(--color-luma-success)]">{authMessage}</p>
          )}
        </div>
      </div>

      {/* Data Rights: View, Export, Delete */}
      <section className="mt-6 luma-card p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-cyan)]">
              YOUR DATA IN LUMA
            </p>
            <h2 className="mt-1 text-lg font-medium">
              Inspect, Export, or Delete Stored Assessment Data
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowStoredJson((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border-hairline)] px-3.5 py-2 text-xs hover:border-[var(--color-border-strong)]"
            >
              <Eye className="h-3.5 w-3.5" />
              {showStoredJson ? "Hide Stored Data" : "View Stored Data"}
            </button>

            <button
              type="button"
              onClick={exportUserDataJson}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-almost-white)] bg-[var(--color-almost-white)] px-3.5 py-2 text-xs font-medium text-[var(--color-near-black)]"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>

            <button
              type="button"
              onClick={clearAssessmentData}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[rgba(219,113,128,0.45)] px-3.5 py-2 text-xs text-[var(--color-luma-critical)] hover:bg-[rgba(219,113,128,0.1)]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Reset Assessment Data
            </button>

            {firebaseUser && (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-luma-critical)] bg-[rgba(219,113,128,0.14)] px-3.5 py-2 text-xs text-[var(--color-luma-critical)]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Account
              </button>
            )}
          </div>
        </div>

        {confirmDelete && (
          <div className="rounded-[12px] border border-[var(--color-luma-critical)] bg-[rgba(219,113,128,0.1)] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span>
              Permanently delete your Firebase account and isolated Firestore record? This cannot be
              undone.
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="rounded-[6px] border border-[var(--color-border-hairline)] px-3 py-1.5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleDeleteAccount()}
                className="rounded-[6px] bg-[var(--color-luma-critical)] px-3 py-1.5 font-medium text-white"
              >
                Confirm Permanent Deletion
              </button>
            </div>
          </div>
        )}

        {showStoredJson && (
          <pre className="max-h-80 overflow-auto rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 font-mono text-[11px] text-[var(--color-text-secondary)]">
            {JSON.stringify(state, null, 2)}
          </pre>
        )}

        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-steel)] mb-2">
            RECENT WORKSPACE AUDIT LOG
          </p>
          {state.auditEvents.length > 0 ? (
            <div className="space-y-1.5 text-xs">
              {state.auditEvents.slice(0, 6).map((evt) => (
                <div
                  key={evt.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-3.5 py-2"
                >
                  <span>
                    <strong className="text-[var(--color-almost-white)]">{evt.action}:</strong>{" "}
                    <span className="text-[var(--color-text-secondary)]">{evt.detail}</span>
                  </span>
                  <span className="font-mono text-[10px] text-[var(--color-steel)]">
                    {evt.timestamp.slice(0, 19).replace("T", " ")}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--color-steel)]">No events recorded yet.</p>
          )}
        </div>
      </section>
    </AppShell>
  );
}
