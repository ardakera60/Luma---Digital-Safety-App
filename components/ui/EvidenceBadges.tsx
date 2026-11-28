import React from "react";
import type {
  ConnectionEvidenceLabel,
  EvidenceOriginLabel,
  ExposureStatus,
} from "@/types/luma";

export function ExposureStatusBadge({ status }: { status: ExposureStatus }) {
  const styles: Record<ExposureStatus, { label: string; color: string; bg: string }> = {
    CONFIRMED: {
      label: "CONFIRMED",
      color: "var(--color-luma-success)",
      bg: "rgba(54, 185, 130, 0.12)",
    },
    POSSIBLE: {
      label: "POSSIBLE",
      color: "var(--color-luma-warning)",
      bg: "rgba(230, 179, 90, 0.12)",
    },
    UNKNOWN: {
      label: "UNKNOWN",
      color: "var(--color-steel)",
      bg: "rgba(130, 131, 132, 0.14)",
    },
    EDUCATIONAL_EXAMPLE: {
      label: "EDUCATIONAL EXAMPLE",
      color: "var(--color-luma-cyan)",
      bg: "rgba(83, 199, 193, 0.12)",
    },
  };

  const s = styles[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase border"
      style={{
        color: s.color,
        backgroundColor: s.bg,
        borderColor: `color-mix(in srgb, ${s.color} 32%, transparent)`,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: s.color }}
      />
      {s.label}
    </span>
  );
}

export function EvidenceOriginBadge({
  label,
}: {
  label: EvidenceOriginLabel | ConnectionEvidenceLabel;
}) {
  const isLive = label === "Observed in live HTTP/HTML";
  const isOfficial =
    label === "Independently verified" ||
    label === "Official policy statement" ||
    label === "Official company documentation" ||
    label === "Regulatory disclosure" ||
    label === "Policy-disclosed";

  return (
    <span
      className="inline-flex items-center rounded-[6px] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase border"
      style={{
        color: isLive
          ? "var(--color-lavender-mist)"
          : isOfficial
            ? "var(--color-luma-blue)"
            : "var(--color-text-secondary)",
        borderColor: isLive
          ? "rgba(175, 80, 255, 0.45)"
          : "var(--color-border-hairline)",
        backgroundColor: isLive
          ? "rgba(175, 80, 255, 0.14)"
          : "var(--color-pill-wash)",
      }}
    >
      {label}
    </span>
  );
}
