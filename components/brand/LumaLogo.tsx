import React from "react";

interface LumaLogoProps {
  size?: number;
  showWordmark?: boolean;
  subtitle?: string;
}

/**
 * Original geometric LUMA symbol:
 * Concentric aperture lens + interconnected telemetry nodes communicating
 * visibility, interconnected information, and clarity (zero shields).
 */
export function LumaLogo({
  size = 28,
  showWordmark = true,
  subtitle,
}: LumaLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer precision orbit */}
        <circle
          cx="18"
          cy="18"
          r="15.25"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.28"
        />
        {/* Refracted open arc */}
        <path
          d="M18 4.5C25.4558 4.5 31.5 10.5442 31.5 18C31.5 23.162 28.6042 27.648 24.35 29.92"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Inner aperture ring */}
        <circle
          cx="18"
          cy="18"
          r="7.2"
          stroke="var(--color-luma-blue)"
          strokeWidth="1.5"
        />
        {/* Central clarity core */}
        <circle cx="18" cy="18" r="2.6" fill="var(--color-signal-violet)" />
        {/* Interconnected orbit nodes */}
        <circle cx="18" cy="4.5" r="2" fill="var(--color-luma-cyan)" />
        <circle cx="7.4" cy="25.2" r="2" fill="currentColor" />
        <line
          x1="18"
          y1="10.8"
          x2="18"
          y2="6.5"
          stroke="var(--color-luma-cyan)"
          strokeWidth="1.25"
        />
        <line
          x1="12.6"
          y1="22.1"
          x2="9.1"
          y2="24.2"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeWidth="1.25"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-medium tracking-[0.14em] uppercase text-[var(--color-almost-white)]">
            LUMA
          </span>
          {subtitle && (
            <span className="mt-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
