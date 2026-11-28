"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe,
  Heart,
  LogIn,
  ShieldCheck,
} from "lucide-react";
import { LumaLogo } from "@/components/brand/LumaLogo";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";

interface Slide {
  id: string;
  stamp: string;
  kicker: string;
  headline: string;
  italicEcho: string;
  body: string;
  highlights: { title: string; detail: string }[];
  violetAccent?: boolean;
}

const SLIDES: Slide[] = [
  {
    id: "problem",
    stamp: "01 // THE PROBLEM",
    kicker: "WHY DIGITAL PRIVACY FEELS OPAQUE",
    headline: "People share data every day without seeing the map.",
    italicEcho: "Opaque policies. Hidden connections. Fear-based tools.",
    body: "Students, teens, and everyday users interact with dozens of platforms—yet most cannot tell what information is public, how real websites connect to third-party trackers, or whether a privacy notice describes essential hosting or ad-partner sharing.",
    highlights: [
      {
        title: "Fragmented Understanding",
        detail: "People confuse sharing with selling, or overlook reused usernames and old OAuth permissions.",
      },
      {
        title: "Scareware & Guesswork",
        detail: "Many consumer tools fabricate vague 'risk scores' or claim scans they cannot legally perform.",
      },
      {
        title: "Unactionable Advice",
        detail: "Long legal policies and generic checklists rarely translate into clear next steps.",
      },
    ],
  },
  {
    id: "solution",
    stamp: "02 // THE SOLUTION",
    kicker: "INTRODUCING LUMA 2.0",
    headline: "Personal Digital Privacy Intelligence.",
    italicEcho: "See what the internet knows. Decide what happens next.",
    body: "LUMA replaces fear-based dashboards with real live website inspection, policy analysis, and privacy-first personal intelligence synced securely per user on Firebase.",
    highlights: [
      {
        title: "Live Website HTTP Inspection",
        detail: "Inspects real HTTP security headers, cookies set on load, external third-party hosts, and linked policies.",
      },
      {
        title: "LUMA OS & SheSafe Cases",
        detail: "Interactive OS mission against prize scams & grooming, plus SheSafe case-study training.",
      },
      {
        title: "Zero Credential Collection",
        detail: "LUMA never asks for third-party passwords, recovery codes, ID documents, or private account scraping.",
      },
    ],
  },
  {
    id: "difference",
    stamp: "03 // THE DIFFERENCE",
    kicker: "THREE CONNECTED EXPERIENCES",
    headline: "Discover. Understand. Protect.",
    italicEcho: "One coherent product—not static educational articles.",
    body: "Each pillar flows directly into the next: live site inspections and self-assessments populate Exposure Intelligence, drive Protection Center actions, and link directly to Safety Lab.",
    violetAccent: true,
    highlights: [
      {
        title: "01. DISCOVER",
        detail: "12-node Digital Footprint graph, Evidence-classified Exposure report, and 9-category Privacy Radar.",
      },
      {
        title: "02. UNDERSTAND",
        detail: "Live Website Connections Inspector, Policy Explainer, Browser Exposure Card, and 14 Learning Modules.",
      },
      {
        title: "03. PROTECT",
        detail: "Mission 01 LUMA OS, 4-Phase Breach Chase, SheSafe Cases, 12 Scenarios, and Protection Center.",
      },
    ],
  },
  {
    id: "demo",
    stamp: "04 // LIVE DEMO (3-MIN PITCH)",
    kicker: "SHOWING THE PRODUCT IN ACTION",
    headline: "Built for fast, memorable live demonstration.",
    italicEcho: "One complete flow—from discovery to real safety instinct.",
    body: "During our 3-minute pitch, we demo three real moments: instant 1-click Radar presets, live website HTTP inspection, and Mission 01 inside LUMA OS.",
    highlights: [
      {
        title: "1-Click Quick-Fill",
        detail: "Gen Z & Millennial users can populate Footprint & Radar in one click instead of tedious forms.",
      },
      {
        title: "Mission 01: LUMA OS",
        detail: "Experience a prize-bait DM and age/dating grooming boundary in a simulated operating system.",
      },
      {
        title: "LUMA Guide AI",
        detail: "Scoped OpenRouter assistant that answers privacy questions in 5 languages and refuses off-topic prompts.",
      },
    ],
  },
  {
    id: "impact",
    stamp: "05 // THE IMPACT",
    kicker: "WESTERN BALKANS • 5 LANGUAGES • SHESAFE",
    headline: "Empowering informed choices for everyone.",
    italicEcho: "Your digital life. Your data. Your control.",
    body: "Full support for English, Shqip, Македонски, Српски, and BCMS—designed for teens, young adults, and women without requiring cybersecurity expertise.",
    highlights: [
      {
        title: "5 Regional Languages",
        detail: "Instant switching across EN, SQ, MK, SR, and BCMS with zero forgotten screens.",
      },
      {
        title: "Real Account Sync",
        detail: "Sign in with Google or Email to sync your personal assessments privately under Firebase Auth.",
      },
      {
        title: "Interactive Visual Learning",
        detail: "14 original animated SVG diagrams, live sandboxes, and interactive knowledge checks built directly into LUMA.",
      },
    ],
  },
];

export default function PresentationPage() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") {
        setIndex((i) => Math.min(SLIDES.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        setIndex((i) => Math.max(0, i - 1));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-almost-white)]">
      <header className="border-b border-[var(--color-border-hairline)] px-5 sm:px-8 py-4">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
          <Link href="/">
            <LumaLogo size={26} subtitle="Platform Presentation" />
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-signal-violet)] px-5 py-2 text-xs font-medium text-white"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In
            </Link>
            <Link
              href="/connections"
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border-hairline)] px-4 py-2 text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
            >
              <Globe className="h-3.5 w-3.5" />
              Inspect Websites
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center px-5 sm:px-8 py-12">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="luma-stamp text-2xl sm:text-4xl text-[var(--color-soft-white)]">
              {slide.stamp}
            </h2>
            <span className="font-mono text-xs text-[var(--color-steel)]">
              SLIDE {index + 1} / {SLIDES.length} (USE ← / → KEYS)
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: LUMA_EASE }}
              className={`p-8 sm:p-12 ${
                slide.violetAccent ? "luma-violet-bloom" : "luma-card"
              }`}
            >
              <p
                className={`font-mono text-[11px] tracking-[0.18em] uppercase ${
                  slide.violetAccent ? "text-white/80" : "text-[var(--color-luma-cyan)]"
                }`}
              >
                {slide.kicker}
              </p>
              <h1 className="mt-3 text-3xl sm:text-5xl font-normal tracking-[-0.02em] leading-tight">
                {slide.headline}
              </h1>
              <p
                className={`mt-3 luma-editorial-italic text-2xl sm:text-3xl ${
                  slide.violetAccent ? "text-white/90" : "text-[var(--color-lavender-mist)]"
                }`}
              >
                {slide.italicEcho}
              </p>
              <p
                className={`mt-5 max-w-3xl text-base leading-relaxed ${
                  slide.violetAccent ? "text-white/85" : "text-[var(--color-text-secondary)]"
                }`}
              >
                {slide.body}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
                {slide.highlights.map((h) => (
                  <div
                    key={h.title}
                    className={`rounded-[14px] border p-5 ${
                      slide.violetAccent
                        ? "border-white/25 bg-black/20"
                        : "border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)]"
                    }`}
                  >
                    <p className="text-sm font-medium">{h.title}</p>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        slide.violetAccent ? "text-white/85" : "text-[var(--color-text-secondary)]"
                      }`}
                    >
                      {h.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-2">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase transition-colors ${
                    i === index
                      ? "bg-[var(--color-almost-white)] text-[var(--color-near-black)] font-medium"
                      : "border border-[var(--color-border-hairline)] text-[var(--color-steel)] hover:text-[var(--color-almost-white)]"
                  }`}
                >
                  0{i + 1}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border-strong)] px-4 py-2 text-xs disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous
              </button>
              {index < SLIDES.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setIndex((i) => Math.min(SLIDES.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--color-almost-white)] px-4 py-2 text-xs font-medium text-[var(--color-near-black)]"
                >
                  Next Slide
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <Link
                  href="/overview"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-signal-violet)] px-5 py-2 text-xs font-medium text-white"
                >
                  Enter Workspace
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--color-border-hairline)] px-5 sm:px-8 py-5">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 text-xs text-[var(--color-steel)]">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[var(--color-almost-white)]">+</span>
            <span>LUMA 2.0</span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-luma-success)]" />
              Real inspections • Zero fake data
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-luma-cyan)]" />
            <span>FIREBASE CONNECTED</span>
            <Heart className="h-3.5 w-3.5 text-[var(--color-almost-white)]" />
          </div>
        </div>
      </footer>
    </div>
  );
}
