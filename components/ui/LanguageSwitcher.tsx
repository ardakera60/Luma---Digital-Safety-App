"use client";

import React from "react";
import { useLuma } from "@/hooks/useLuma";
import { LOCALE_LABELS, type LumaLocale } from "@/lib/i18n/translations";

const LOCALES: LumaLocale[] = ["en", "sq", "mk", "sr", "bs"];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLuma();

  return (
    <div
      className="inline-flex items-center rounded-full border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-0.5"
      role="group"
      aria-label="Language selector"
    >
      {LOCALES.map((loc) => {
        const active = locale === loc;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => setLocale(loc)}
            title={LOCALE_LABELS[loc].native}
            className={`rounded-full px-2 py-1 font-mono text-[10px] uppercase transition-colors ${
              active
                ? "bg-[var(--color-signal-violet)] text-white font-medium"
                : "text-[var(--color-steel)] hover:text-[var(--color-almost-white)]"
            }`}
          >
            {LOCALE_LABELS[loc].short}
          </button>
        );
      })}
    </div>
  );
}
