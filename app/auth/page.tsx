"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { LumaLogo } from "@/components/brand/LumaLogo";
import { useLuma } from "@/hooks/useLuma";
import { FIREBASE_PROJECT_ID } from "@/lib/firebase/client";

function formatFirebaseError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes("auth/invalid-credential") || raw.includes("auth/wrong-password")) {
    return "Incorrect email or password. Please try again or reset your password.";
  }
  if (raw.includes("auth/user-not-found")) {
    return "No account found with this email address. Switch to Create Account to sign up.";
  }
  if (raw.includes("auth/email-already-in-use")) {
    return "An account with this email already exists. Try signing in instead.";
  }
  if (raw.includes("auth/weak-password")) {
    return "Password must be at least 6 characters long.";
  }
  if (raw.includes("auth/popup-closed-by-user")) {
    return "Google sign-in popup was closed before completing authentication.";
  }
  if (raw.includes("auth/unauthorized-domain")) {
    return "This domain is not yet authorized in your Firebase Console -> Authentication -> Settings -> Authorized domains.";
  }
  if (raw.includes("auth/operation-not-allowed")) {
    return "Enable this sign-in provider in Firebase Console -> Authentication -> Sign-in method.";
  }
  return raw;
}

export default function AuthPage() {
  const router = useRouter();
  const {
    firebaseUser,
    authLoading,
    signInEmail,
    signUpEmail,
    signInWithGoogle,
    sendPasswordReset,
  } = useLuma();

  const [mode, setMode] = useState<"signin" | "signup" | "reset">("signin");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && firebaseUser) {
      router.replace("/overview");
    }
  }, [authLoading, firebaseUser, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      if (mode === "signin") {
        await signInEmail(email, password);
        router.push("/overview");
      } else if (mode === "signup") {
        await signUpEmail(email, password, displayName);
        router.push("/onboarding");
      } else {
        await sendPasswordReset(email);
        setNotice("Password reset email sent! Check your inbox.");
      }
    } catch (err) {
      setError(formatFirebaseError(err));
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      await signInWithGoogle();
      router.push("/overview");
    } catch (err) {
      setError(formatFirebaseError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-almost-white)] overflow-hidden">
      {/* Atmospheric animated gradient flare */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 75% 15%, rgba(175, 80, 255, 0.16) 0%, rgba(75, 145, 255, 0.08) 45%, transparent 78%)",
        }}
      />

      <header className="relative z-10 border-b border-[var(--color-border-hairline)] px-5 sm:px-8 py-4">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between">
          <Link href="/">
            <LumaLogo size={26} subtitle="Account & Sync" />
          </Link>
          <Link
            href="/overview"
            className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
          >
            Continue without account →
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-5 py-12">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--color-luma-cyan)]">
              FIREBASE AUTHENTICATION • {FIREBASE_PROJECT_ID}
            </p>
            <h1 className="text-3xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.08]">
              Save your privacy map across devices.
            </h1>
            <p className="luma-editorial-italic text-2xl sm:text-3xl text-[var(--color-lavender-mist)]">
              Your workspace, strictly isolated.
            </p>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed max-w-md">
              Sign in with Email or Google to sync your Digital Footprint answers, Privacy Radar
              progress, Safety Lab scores, and Protection Plan to Cloud Firestore under your
              personal UID.
            </p>

            <div className="space-y-3 pt-2 text-xs text-[var(--color-text-secondary)]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[var(--color-luma-success)] shrink-0" />
                <span>Row-isolated Firestore rules (`users/&#123;uid&#125;`)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 text-[var(--color-luma-blue)] shrink-0" />
                <span>One-click JSON export and permanent account deletion in Settings</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-signal-violet)] shrink-0" />
                <span>Any progress made before signing in automatically merges on first sign-in</span>
              </div>
            </div>
          </motion.div>

          {/* Right Auth Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="luma-card p-7 sm:p-9 shadow-none">
              {/* Mode Switcher */}
              <div className="grid grid-cols-3 gap-1.5 rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-1">
                {(
                  [
                    { id: "signin", label: "Sign In" },
                    { id: "signup", label: "Create Account" },
                    { id: "reset", label: "Reset" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setMode(tab.id);
                      setError(null);
                      setNotice(null);
                    }}
                    className={`rounded-[8px] py-2 text-xs font-medium transition-colors ${
                      mode === tab.id
                        ? "bg-[var(--color-almost-white)] text-[var(--color-near-black)]"
                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Google Sign-In Button */}
              {mode !== "reset" && (
                <div className="mt-6">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleGoogle()}
                    className="flex w-full items-center justify-center gap-3 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] py-3 text-sm font-medium text-[var(--color-almost-white)] hover:border-[var(--color-signal-violet)] transition-colors disabled:opacity-50"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    Continue with Google
                  </button>

                  <div className="my-5 flex items-center gap-3 text-[11px] font-mono uppercase text-[var(--color-steel)]">
                    <span className="h-px flex-1 bg-[var(--color-border-hairline)]" />
                    <span>or with email</span>
                    <span className="h-px flex-1 bg-[var(--color-border-hairline)]" />
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-steel)] mb-1.5">
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Your name or nickname"
                      className="w-full rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-3.5 py-2.5 text-sm focus:border-[var(--color-signal-violet)] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-steel)] mb-1.5">
                    Email Address
                  </label>
                  <div className="flex items-center gap-2 rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-3.5 py-2.5 focus-within:border-[var(--color-signal-violet)]">
                    <Mail className="h-4 w-4 text-[var(--color-steel)]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="flex-1 bg-transparent text-sm focus:outline-none"
                    />
                  </div>
                </div>

                {mode !== "reset" && (
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-steel)] mb-1.5">
                      Password
                    </label>
                    <div className="flex items-center gap-2 rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-3.5 py-2.5 focus-within:border-[var(--color-signal-violet)]">
                      <KeyRound className="h-4 w-4 text-[var(--color-steel)]" />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="flex-1 bg-transparent text-sm focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {error && (
                  <div className="rounded-[10px] border border-[rgba(219,113,128,0.45)] bg-[rgba(219,113,128,0.1)] p-3 text-xs text-[var(--color-luma-critical)]">
                    {error}
                  </div>
                )}

                {notice && (
                  <div className="rounded-[10px] border border-[rgba(54,185,130,0.45)] bg-[rgba(54,185,130,0.1)] p-3 text-xs text-[var(--color-luma-success)]">
                    {notice}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-signal-violet)] py-3 text-sm font-medium text-white hover:opacity-95 transition-opacity disabled:opacity-50"
                >
                  {mode === "signin" ? (
                    <LogIn className="h-4 w-4" />
                  ) : mode === "signup" ? (
                    <UserPlus className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                  {busy
                    ? "Authenticating..."
                    : mode === "signin"
                      ? "Sign In to LUMA"
                      : mode === "signup"
                        ? "Create LUMA Account"
                        : "Send Password Reset Email"}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
