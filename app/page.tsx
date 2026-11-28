"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  Globe,
  Heart,
  LogIn,
  Moon,
  Network,
  ShieldAlert,
  Sparkles,
  Sun,
} from "lucide-react";
import { LumaLogo } from "@/components/brand/LumaLogo";
import { LumaGuideDrawer } from "@/components/guide/LumaGuideDrawer";
import {
  FadeIn,
  HoverLiftCard,
  LUMA_EASE,
  ScrollReveal,
} from "@/components/motion/MotionPrimitives";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLuma } from "@/hooks/useLuma";

export default function LandingPage() {
  const router = useRouter();
  const { theme, t, toggleTheme, setGuideOpen, firebaseUser } = useLuma();
  const [quickUrl, setQuickUrl] = useState("");

  const pillarCards = [
    {
      num: "01",
      tag: t.landing.pillar1Tag,
      title: t.landing.pillar1Title,
      copy: t.landing.pillar1Copy,
      href: "/footprint",
      violet: false,
    },
    {
      num: "02",
      tag: t.landing.pillar2Tag,
      title: t.landing.pillar2Title,
      copy: t.landing.pillar2Copy,
      href: "/connections",
      violet: false,
    },
    {
      num: "03",
      tag: t.landing.pillar3Tag,
      title: t.landing.pillar3Title,
      copy: t.landing.pillar3Copy,
      href: "/protection",
      violet: false,
    },
    {
      num: "04",
      tag: t.landing.pillar4Tag,
      title: t.landing.pillar4Title,
      copy: t.landing.pillar4Copy,
      href: "/exposure",
      violet: true,
    },
  ];

  const capabilityRows = [
    {
      title: t.landing.cap1Title,
      href: "/connections",
      description: t.landing.cap1Desc,
    },
    {
      title: t.landing.cap2Title,
      href: "/data-tracking",
      description: t.landing.cap2Desc,
    },
    {
      title: t.landing.cap3Title,
      href: "/safety-lab",
      description: t.landing.cap3Desc,
    },
    {
      title: t.landing.cap4Title,
      href: "/learning",
      description: t.landing.cap4Desc,
    },
  ];

  function handleQuickInspect(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = quickUrl.trim();
    if (!trimmed) {
      router.push("/connections");
      return;
    }
    router.push(`/connections?url=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-almost-white)] overflow-x-hidden">
      {/* Frosted Sticky Nav */}
      <header
        className="sticky top-0 z-30 border-b border-[var(--color-border-hairline)] px-5 sm:px-8 py-3.5"
        style={{
          backgroundColor: "var(--color-nav-frosted)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
          <Link href="/" aria-label="LUMA Home">
            <LumaLogo size={26} />
          </Link>

          <nav className="hidden md:flex items-center gap-7 font-sans text-[12px] uppercase tracking-[0.07em] text-[var(--color-steel)]">
            <Link href="/footprint" className="hover:text-[var(--color-almost-white)] transition-colors">
              {t.nav.discover}
            </Link>
            <Link href="/connections" className="hover:text-[var(--color-almost-white)] transition-colors">
              {t.nav.inspectSites}
            </Link>
            <Link href="/safety-lab" className="hover:text-[var(--color-almost-white)] transition-colors">
              {t.nav.safetyLab}
            </Link>
            <Link href="/learning" className="hover:text-[var(--color-almost-white)] transition-colors">
              {t.nav.learn}
            </Link>
            <Link href="/protection" className="hover:text-[var(--color-almost-white)] transition-colors">
              {t.nav.protect}
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--color-border-hairline)] text-[var(--color-steel)] hover:text-[var(--color-almost-white)]"
              aria-label="Toggle light or dark theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {firebaseUser ? (
              <Link
                href="/overview"
                className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--color-almost-white)] bg-[var(--color-almost-white)] px-4 py-2 text-sm font-medium text-[var(--color-near-black)] hover:opacity-90"
              >
                <span>{t.nav.dashboard}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  href="/auth"
                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-almost-white)] bg-[var(--color-canvas)] px-4 py-2 text-sm text-[var(--color-almost-white)] hover:bg-[var(--color-surface)] transition-colors"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>{t.nav.signIn}</span>
                </Link>
                <Link
                  href="/overview"
                  className="hidden sm:inline-flex items-center rounded-[8px] border border-[var(--color-almost-white)] bg-[var(--color-almost-white)] px-4 py-2 text-sm font-medium text-[var(--color-near-black)] hover:opacity-90 transition-opacity"
                >
                  {t.nav.workspace}
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Atmospheric Split Hero */}
      <section className="relative overflow-hidden border-b border-[var(--color-border-hairline)] px-5 sm:px-8 pt-14 pb-20 sm:pt-24 sm:pb-28">
        {/* Animated Horizon Signal Glow */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0.55, 0.8, 0.55],
            scale: [1, 1.04, 1],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 52% at 72% 24%, rgba(175, 80, 255, 0.19) 0%, rgba(75, 145, 255, 0.09) 46%, transparent 78%)",
          }}
        />

        <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left 55% Editorial Column */}
          <FadeIn className="lg:col-span-7 space-y-6">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--color-luma-cyan)]">
              {t.landing.kicker}
            </p>

            <div className="space-y-1">
              <p className="luma-editorial-italic text-4xl sm:text-6xl lg:text-[66px] leading-[0.95] text-[var(--color-almost-white)]">
                {t.landing.italicTop}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-normal tracking-[-0.03em] leading-[1.05] text-[var(--color-almost-white)]">
                {t.landing.headline}
              </h1>
              <p className="luma-editorial-italic text-3xl sm:text-5xl lg:text-[54px] leading-[1.02] text-[var(--color-lavender-mist)]">
                {t.landing.italicBottom}
              </p>
            </div>

            <p className="max-w-xl text-base sm:text-lg font-light leading-relaxed text-[var(--color-text-secondary)]">
              {t.landing.subhead}
            </p>

            {/* Interactive Live URL Quick-Check Bar */}
            <form
              onSubmit={handleQuickInspect}
              className="flex flex-col sm:flex-row gap-2.5 max-w-xl pt-1"
            >
              <div className="flex flex-1 items-center gap-2.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3 focus-within:border-[var(--color-signal-violet)]">
                <Globe className="h-4 w-4 text-[var(--color-luma-cyan)] shrink-0" />
                <input
                  type="text"
                  value={quickUrl}
                  onChange={(e) => setQuickUrl(e.target.value)}
                  placeholder={t.landing.inspectPlaceholder}
                  className="w-full bg-transparent text-sm text-[var(--color-almost-white)] placeholder:text-[var(--color-steel)] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-signal-violet)] px-6 py-3 text-sm font-medium text-white hover:opacity-95 transition-opacity shrink-0"
              >
                {t.landing.inspectBtn}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={firebaseUser ? "/overview" : "/auth"}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-pill-wash)] px-6 py-3 text-sm text-[var(--color-almost-white)] hover:border-[var(--color-almost-white)] transition-colors"
              >
                <LogIn className="h-4 w-4 text-[var(--color-luma-blue)]" />
                {firebaseUser ? t.landing.goToDashboard : t.landing.signInCta}
              </Link>
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-hairline)] px-6 py-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)] transition-colors"
              >
                {t.landing.guidedCta}
              </Link>
            </div>
          </FadeIn>

          {/* Right 45% Animated Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: LUMA_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-[19.2px] border border-[var(--color-border-strong)] bg-[var(--color-pill-wash)] p-7 sm:p-9 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-luma-success)] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-luma-success)]" />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--color-soft-white)]">
                    {t.landing.liveEngine}
                  </span>
                </div>
                <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--color-steel)]">
                  LUMA // 2.0
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--color-steel)]">
                    {t.landing.origin}
                  </p>
                  <p className="mt-1 text-lg font-medium tracking-tight">{t.landing.exposureWord}</p>
                </div>
                <div className="flex-1 flex items-center gap-2 px-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-steel)]" />
                  <span className="h-px flex-1 bg-[var(--color-border-strong)]" />
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="font-mono text-[10px] text-[var(--color-luma-cyan)]"
                  >
                    →
                  </motion.span>
                  <span className="h-px flex-1 bg-[var(--color-border-strong)]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-signal-violet)]" />
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--color-steel)]">
                    {t.landing.destination}
                  </p>
                  <p className="mt-1 text-lg font-medium tracking-tight">{t.landing.controlWord}</p>
                </div>
              </div>

              <h2 className="mt-6 text-2xl sm:text-[26px] font-normal leading-tight tracking-[-0.02em]">
                {t.landing.engineHeadline}
              </h2>

              <div className="mt-5 grid grid-cols-3 gap-2 border-y border-[var(--color-border-hairline)] py-4 font-mono text-[11px]">
                <div>
                  <p className="text-[var(--color-steel)]">{t.landing.inspectorLabel}</p>
                  <p className="mt-1 text-[var(--color-almost-white)]">{t.landing.inspectorValue}</p>
                </div>
                <div>
                  <p className="text-[var(--color-steel)]">{t.landing.safetyLabLabel}</p>
                  <p className="mt-1 text-[var(--color-luma-cyan)]">{t.landing.safetyLabValue}</p>
                </div>
                <div>
                  <p className="text-[var(--color-steel)]">{t.landing.accountLabel}</p>
                  <p className="mt-1 text-[var(--color-almost-white)]">{t.landing.accountValue}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  href="/footprint"
                  className="flex w-full items-center justify-between rounded-full bg-[var(--color-pill-wash)] border border-[var(--color-border-hairline)] px-5 py-3 text-sm text-[var(--color-almost-white)] hover:border-[var(--color-border-strong)] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Eye className="h-4 w-4 text-[var(--color-luma-blue)]" />
                    {t.landing.exploreMapBtn}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-steel)]" />
                </Link>
                <button
                  type="button"
                  onClick={() => setGuideOpen(true)}
                  className="flex w-full items-center justify-between rounded-full bg-[var(--color-pill-wash)] border border-[var(--color-border-hairline)] px-5 py-3 text-sm text-[var(--color-almost-white)] hover:border-[var(--color-border-strong)] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4 text-[var(--color-signal-violet)]" />
                    {t.landing.askGuideBtn}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-steel)]" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stamped Section: Three Pillars + Evidence Engine */}
      <section className="px-5 sm:px-8 py-20 sm:py-28 border-b border-[var(--color-border-hairline)]">
        <div className="mx-auto max-w-[1200px]">
          <ScrollReveal>
            <h2 className="luma-stamp text-3xl sm:text-5xl lg:text-[62px] text-[var(--color-soft-white)] mb-14 overflow-hidden">
              {t.landing.pillarsStamp}
            </h2>
          </ScrollReveal>

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {pillarCards.map((card, idx) => (
              <ScrollReveal key={card.num} delay={idx * 0.06}>
                <HoverLiftCard className="h-full">
                  <Link
                    href={card.href}
                    className={`group flex h-full flex-col justify-between p-8 transition-colors ${
                      card.violet
                        ? "luma-violet-bloom"
                        : "rounded-[19.2px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[11px] tracking-[0.16em] uppercase ${
                            card.violet ? "text-white/80" : "text-[var(--color-steel)]"
                          }`}
                        >
                          {card.tag}
                        </span>
                        <span
                          className={`font-mono text-2xl font-light ${
                            card.violet ? "text-white/35" : "text-[var(--color-graphite)]"
                          }`}
                        >
                          {card.num}
                        </span>
                      </div>

                      <h3 className="mt-8 text-xl font-normal leading-snug tracking-[-0.01em]">
                        {card.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          card.violet ? "text-white/85" : "text-[var(--color-text-secondary)]"
                        }`}
                      >
                        {card.copy}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-sm font-medium inline-flex items-center gap-1.5">
                        {t.landing.openModule}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </HoverLiftCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stamped Section: Core Capabilities */}
      <section className="px-5 sm:px-8 py-20 sm:py-28 border-b border-[var(--color-border-hairline)]">
        <div className="mx-auto max-w-[1200px]">
          <ScrollReveal>
            <h2 className="luma-stamp text-3xl sm:text-5xl lg:text-[62px] text-[var(--color-soft-white)] mb-12">
              {t.landing.intelligenceStamp}
            </h2>
          </ScrollReveal>

          <div className="divide-y divide-[var(--color-border-hairline)] border-y border-[var(--color-border-hairline)]">
            {capabilityRows.map((row, i) => (
              <ScrollReveal key={row.title} delay={i * 0.05}>
                <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-4">
                    <Link
                      href={row.href}
                      className="group inline-flex items-center gap-2 text-lg sm:text-xl font-normal text-[var(--color-almost-white)] hover:text-[var(--color-luma-blue)] transition-colors"
                    >
                      {row.title}
                      <ArrowRight className="h-4 w-4 text-[var(--color-steel)] transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-base sm:text-lg font-normal leading-relaxed text-[var(--color-text-secondary)]">
                      {row.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="luma-card-subtle p-6">
              <Network className="h-5 w-5 text-[var(--color-luma-blue)]" />
              <h3 className="mt-4 text-base font-medium">{t.landing.trust1Title}</h3>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                {t.landing.trust1Desc}
              </p>
            </div>
            <div className="luma-card-subtle p-6">
              <ShieldAlert className="h-5 w-5 text-[var(--color-luma-cyan)]" />
              <h3 className="mt-4 text-base font-medium">{t.landing.trust2Title}</h3>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                {t.landing.trust2Desc}
              </p>
            </div>
            <div className="luma-card-subtle p-6">
              <CheckCircle2 className="h-5 w-5 text-[var(--color-luma-success)]" />
              <h3 className="mt-4 text-base font-medium">{t.landing.trust3Title}</h3>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                {t.landing.trust3Desc}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Coordinate Footer */}
      <footer className="px-5 sm:px-8 py-6">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 text-sm text-[var(--color-steel)]">
          <div className="flex flex-wrap items-center gap-5">
            <span className="font-mono text-[var(--color-almost-white)]">+</span>
            <span>LUMA 2.0</span>
            <span>{t.landing.footerDesc}</span>
            <Link href="/auth" className="hover:text-[var(--color-almost-white)]">
              {t.nav.signIn}
            </Link>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs">
            <span>{t.landing.footerPillars}</span>
            <Heart className="h-3.5 w-3.5 text-[var(--color-almost-white)]" />
          </div>
        </div>
      </footer>

      <LumaGuideDrawer />
    </div>
  );
}
