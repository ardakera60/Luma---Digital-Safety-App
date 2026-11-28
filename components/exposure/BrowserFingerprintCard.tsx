"use client";

import React, { useEffect, useState } from "react";
import { Globe, Monitor } from "lucide-react";

interface BrowserSignals {
  language: string;
  timezone: string;
  screen: string;
  cookiesEnabled: boolean;
  globalPrivacyControl: string;
  platform: string;
}

export function BrowserFingerprintCard() {
  const [signals, setSignals] = useState<BrowserSignals | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      const nav = window.navigator as Navigator & { globalPrivacyControl?: boolean };
      setSignals({
        language: nav.language || "Unknown",
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown",
        screen: `${window.screen.width} × ${window.screen.height}`,
        cookiesEnabled: nav.cookieEnabled,
        globalPrivacyControl:
          nav.globalPrivacyControl === true
            ? "Enabled (GPC ON)"
            : "Not detected",
        platform: nav.platform || "Browser",
      });
    });
  }, []);

  if (!signals) return null;

  return (
    <div className="mb-6 luma-card p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-3">
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4 text-[var(--color-luma-cyan)]" />
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-cyan)]">
              LIVE CLIENT-SIDE CHECK (READS ONLY YOUR CURRENT BROWSER)
            </p>
            <h2 className="text-base font-medium">
              What Any Website Can See About Your Browser Right Now
            </h2>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[var(--color-steel)]">
          <Globe className="h-3 w-3" />
          Zero data sent to server
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 text-xs">
        {[
          { label: "Timezone", value: signals.timezone },
          { label: "Language", value: signals.language },
          { label: "Screen Size", value: signals.screen },
          { label: "Platform", value: signals.platform },
          { label: "Cookies", value: signals.cookiesEnabled ? "Allowed" : "Blocked" },
          { label: "GPC Signal", value: signals.globalPrivacyControl },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3"
          >
            <p className="font-mono text-[10px] uppercase text-[var(--color-steel)]">
              {item.label}
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--color-almost-white)] truncate">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
