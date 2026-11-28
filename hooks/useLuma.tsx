"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createUserWithEmailAndPassword,
  deleteUser,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { getFirebaseClient } from "@/lib/firebase/client";
import { createEmptyLumaState } from "@/lib/data/state";
import {
  TRANSLATIONS,
  type LumaDictionary,
  type LumaLocale,
} from "@/lib/i18n/translations";
import {
  clearUserLocalState,
  deleteFirestoreUserState,
  loadFirestoreUserState,
  loadLocalState,
  loadThemePreference,
  saveFirestoreUserState,
  saveLocalState,
  saveThemePreference,
} from "@/services/storage";
import type {
  AudienceMode,
  LumaUserState,
  ThemeMode,
  WorkspaceMode,
} from "@/types/luma";

export type SyncStatus = "local" | "syncing" | "synced" | "offline";

interface LumaContextValue {
  state: LumaUserState;
  theme: ThemeMode;
  locale: LumaLocale;
  t: LumaDictionary;
  setLocale: (locale: LumaLocale) => void;
  workspaceMode: WorkspaceMode;
  syncStatus: SyncStatus;
  firebaseUser: User | null;
  authLoading: boolean;
  guideOpen: boolean;
  setGuideOpen: (open: boolean) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  updateState: (
    updater: (prev: LumaUserState) => LumaUserState,
    auditAction?: { action: string; detail: string }
  ) => void;
  setAudienceMode: (mode: AudienceMode) => void;
  exportUserDataJson: () => void;
  clearAssessmentData: () => void;
  signInEmail: (email: string, password: string) => Promise<void>;
  signUpEmail: (email: string, password: string, displayName?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  signOutAccount: () => Promise<void>;
  deleteAccountAndData: () => Promise<void>;
}

const LumaContext = createContext<LumaContextValue | null>(null);

export function LumaProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [locale, setLocaleState] = useState<LumaLocale>("en");
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>("guest");
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("local");
  const [state, setState] = useState<LumaUserState>(() => createEmptyLumaState());
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const initialTheme = loadThemePreference();
      setThemeState(initialTheme);
      document.documentElement.setAttribute("data-theme", initialTheme);
      const savedLocale = window.localStorage.getItem("luma_lang_v2");
      if (savedLocale === "sq" || savedLocale === "mk" || savedLocale === "sr" || savedLocale === "bs" || savedLocale === "en") {
        setLocaleState(savedLocale);
      }
      setState(loadLocalState());
    });

    const { auth } = getFirebaseClient();
    if (!auth) {
      queueMicrotask(() => {
        if (active) setAuthLoading(false);
      });
      return () => {
        active = false;
      };
    }

    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!active) return;
      setFirebaseUser(user);

      if (user) {
        setWorkspaceMode("authenticated");
        setSyncStatus("syncing");
        const remote = await loadFirestoreUserState(user.uid);
        if (!active) return;

        if (remote) {
          setState(remote);
          saveLocalState(remote);
          setSyncStatus("synced");
        } else {
          const local = loadLocalState();
          const now = new Date().toISOString();
          const merged: LumaUserState = {
            ...local,
            profile: {
              ...local.profile,
              createdAt:
                local.profile.createdAt === "2026-11-27T00:00:00.000Z"
                  ? now
                  : local.profile.createdAt,
              updatedAt: now,
              displayName:
                user.displayName ||
                (local.profile.displayName === "Personal Workspace" && user.email
                  ? user.email.split("@")[0]
                  : local.profile.displayName),
            },
          };
          setState(merged);
          const ok = await saveFirestoreUserState(user.uid, merged);
          setSyncStatus(ok ? "synced" : "offline");
        }
      } else {
        setWorkspaceMode("guest");
        setSyncStatus("local");
      }

      if (active) setAuthLoading(false);
    });

    return () => {
      active = false;
      unsub();
    };
  }, []);

  const setLocale = useCallback((next: LumaLocale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("luma_lang_v2", next);
    }
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    saveThemePreference(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      saveThemePreference(next);
      return next;
    });
  }, []);

  const updateState = useCallback(
    (
      updater: (prev: LumaUserState) => LumaUserState,
      auditAction?: { action: string; detail: string }
    ) => {
      setState((prev) => {
        const now = new Date().toISOString();
        let next = updater(prev);
        next = {
          ...next,
          profile: {
            ...next.profile,
            updatedAt: now,
          },
          auditEvents: auditAction
            ? [
                {
                  id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                  timestamp: now,
                  action: auditAction.action,
                  detail: auditAction.detail,
                },
                ...next.auditEvents,
              ].slice(0, 40)
            : next.auditEvents,
        };

        saveLocalState(next);
        if (firebaseUser) {
          setSyncStatus("syncing");
          void saveFirestoreUserState(firebaseUser.uid, next).then((ok) => {
            setSyncStatus(ok ? "synced" : "offline");
          });
        }
        return next;
      });
    },
    [firebaseUser]
  );

  const setAudienceMode = useCallback(
    (mode: AudienceMode) => {
      updateState(
        (prev) => ({
          ...prev,
          profile: { ...prev.profile, audienceMode: mode },
          consent: { ...prev.consent, ageGroupConfirmed: mode },
        }),
        { action: "Audience mode updated", detail: `Switched explanation tone to ${mode}.` }
      );
    },
    [updateState]
  );

  const exportUserDataJson = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      workspaceMode,
      uid: firebaseUser?.uid || null,
      data: state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "luma-privacy-export.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [firebaseUser?.uid, state, workspaceMode]);

  const clearAssessmentData = useCallback(() => {
    const cleared = clearUserLocalState();
    setState(cleared);
    if (firebaseUser) {
      setSyncStatus("syncing");
      void saveFirestoreUserState(firebaseUser.uid, cleared).then((ok) => {
        setSyncStatus(ok ? "synced" : "offline");
      });
    }
  }, [firebaseUser]);

  const signInEmail = useCallback(async (email: string, password: string) => {
    const { auth } = getFirebaseClient();
    if (!auth) throw new Error("Firebase authentication is not initialized.");
    await signInWithEmailAndPassword(auth, email, password);
  }, []);

  const signUpEmail = useCallback(
    async (email: string, password: string, displayName?: string) => {
      const { auth } = getFirebaseClient();
      if (!auth) throw new Error("Firebase authentication is not initialized.");
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const trimmedName = displayName?.trim();
      if (trimmedName) {
        await updateProfile(cred.user, { displayName: trimmedName });
      }
      const base = loadLocalState();
      const now = new Date().toISOString();
      const initial: LumaUserState = {
        ...base,
        profile: {
          ...base.profile,
          createdAt: now,
          updatedAt: now,
          displayName: trimmedName || email.split("@")[0] || "LUMA Member",
        },
        auditEvents: [
          {
            id: `evt-${Date.now()}`,
            timestamp: now,
            action: "Account created",
            detail: "Signed up with Firebase Auth and initialized isolated Firestore workspace.",
          },
          ...base.auditEvents,
        ],
      };
      await saveFirestoreUserState(cred.user.uid, initial);
      setState(initial);
      saveLocalState(initial);
    },
    []
  );

  const signInWithGoogle = useCallback(async () => {
    const { auth } = getFirebaseClient();
    if (!auth) throw new Error("Firebase authentication is not initialized.");
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    await signInWithPopup(auth, provider);
  }, []);

  const sendPasswordReset = useCallback(async (email: string) => {
    const { auth } = getFirebaseClient();
    if (!auth) throw new Error("Firebase authentication is not initialized.");
    await sendPasswordResetEmail(auth, email);
  }, []);

  const signOutAccount = useCallback(async () => {
    const { auth } = getFirebaseClient();
    if (auth) await signOut(auth);
    const fresh = clearUserLocalState();
    setState(fresh);
    setWorkspaceMode("guest");
    setSyncStatus("local");
  }, []);

  const deleteAccountAndData = useCallback(async () => {
    const { auth } = getFirebaseClient();
    if (!auth?.currentUser) {
      clearAssessmentData();
      return;
    }
    const uid = auth.currentUser.uid;
    await deleteFirestoreUserState(uid);
    await deleteUser(auth.currentUser);
    const fresh = clearUserLocalState();
    setState(fresh);
    setWorkspaceMode("guest");
    setSyncStatus("local");
  }, [clearAssessmentData]);

  const value = useMemo<LumaContextValue>(
    () => ({
      state,
      theme,
      locale,
      t: TRANSLATIONS[locale],
      setLocale,
      workspaceMode,
      syncStatus,
      firebaseUser,
      authLoading,
      guideOpen,
      setGuideOpen,
      toggleTheme,
      setTheme,
      updateState,
      setAudienceMode,
      exportUserDataJson,
      clearAssessmentData,
      signInEmail,
      signUpEmail,
      signInWithGoogle,
      sendPasswordReset,
      signOutAccount,
      deleteAccountAndData,
    }),
    [
      authLoading,
      clearAssessmentData,
      deleteAccountAndData,
      exportUserDataJson,
      firebaseUser,
      guideOpen,
      locale,
      sendPasswordReset,
      setLocale,
      setAudienceMode,
      setTheme,
      signInEmail,
      signInWithGoogle,
      signOutAccount,
      signUpEmail,
      state,
      syncStatus,
      theme,
      toggleTheme,
      updateState,
      workspaceMode,
    ]
  );

  return <LumaContext.Provider value={value}>{children}</LumaContext.Provider>;
}

export function useLuma() {
  const ctx = useContext(LumaContext);
  if (!ctx) {
    throw new Error("useLuma must be used inside <LumaProvider>");
  }
  return ctx;
}
