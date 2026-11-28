import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { getFirebaseClient } from "@/lib/firebase/client";
import { createEmptyLumaState } from "@/lib/data/state";
import type { LumaUserState, ThemeMode } from "@/types/luma";

const WORKSPACE_STORAGE_KEY = "luma_workspace_v2";
const THEME_STORAGE_KEY = "luma_theme_v2";

export function loadThemePreference(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  return saved === "light" ? "light" : "dark";
}

export function saveThemePreference(theme: ThemeMode): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  document.documentElement.setAttribute("data-theme", theme);
}

export function loadLocalState(): LumaUserState {
  if (typeof window === "undefined") {
    return createEmptyLumaState();
  }
  try {
    const raw = window.localStorage.getItem(WORKSPACE_STORAGE_KEY);
    if (!raw) return createEmptyLumaState();
    const parsed = JSON.parse(raw) as Partial<LumaUserState>;
    const base = createEmptyLumaState();
    return {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      consent: { ...base.consent, ...(parsed.consent || {}) },
    };
  } catch {
    return createEmptyLumaState();
  }
}

export function saveLocalState(state: LumaUserState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues
  }
}

export function clearUserLocalState(): LumaUserState {
  const fresh = createEmptyLumaState();
  saveLocalState(fresh);
  return fresh;
}

export async function loadFirestoreUserState(
  uid: string
): Promise<LumaUserState | null> {
  const { db } = getFirebaseClient();
  if (!db) return null;
  try {
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data() as LumaUserState;
    const base = createEmptyLumaState();
    return {
      ...base,
      ...data,
      profile: { ...base.profile, ...(data.profile || {}) },
      consent: { ...base.consent, ...(data.consent || {}) },
    };
  } catch {
    return null;
  }
}

export async function saveFirestoreUserState(
  uid: string,
  state: LumaUserState
): Promise<boolean> {
  const { db } = getFirebaseClient();
  if (!db) return false;
  try {
    const ref = doc(db, "users", uid);
    await setDoc(ref, state, { merge: true });
    return true;
  } catch {
    return false;
  }
}

export async function deleteFirestoreUserState(uid: string): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) return;
  const ref = doc(db, "users", uid);
  await deleteDoc(ref);
}
