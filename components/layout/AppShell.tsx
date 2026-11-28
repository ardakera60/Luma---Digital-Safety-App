"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Cloud,
  Eye,
  FileSearch,
  FlaskConical,
  Heart,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  Radar,
  Settings,
  Share2,
  Sparkles,
  Sun,
  UserCheck,
  X,
} from "lucide-react";
import { LumaLogo } from "@/components/brand/LumaLogo";
import { LumaGuideDrawer } from "@/components/guide/LumaGuideDrawer";
import { LUMA_EASE } from "@/components/motion/MotionPrimitives";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLuma } from "@/hooks/useLuma";

export const PRIMARY_NAV_ITEMS = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/footprint", label: "My Digital Footprint", icon: Network },
  { href: "/exposure", label: "Exposure Intelligence", icon: Eye },
  { href: "/connections", label: "Data Connections", icon: Share2 },
  { href: "/radar", label: "Privacy Radar", icon: Radar },
  { href: "/data-tracking", label: "Data & Tracking", icon: FileSearch },
  { href: "/profile-check", label: "Profile Reality Check", icon: UserCheck },
  { href: "/safety-lab", label: "Safety Lab", icon: FlaskConical },
  { href: "/protection", label: "Protection Center", icon: CheckCircle2 },
  { href: "/learning", label: "Learning Center", icon: BookOpen },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({
  children,
  title,
  stamp,
  subtitle,
}: {
  children: React.ReactNode;
  title?: string;
  stamp?: string;
  subtitle?: string;
}) {
  const pathname = usePathname();
  const {
    theme,
    t,
    toggleTheme,
    syncStatus,
    firebaseUser,
    authLoading,
    state,
    setGuideOpen,
    signOutAccount,
  } = useLuma();

  const localizedNavItems = [
    { href: "/overview", label: t.nav.overview, icon: LayoutDashboard },
    { href: "/footprint", label: t.nav.footprint, icon: Network },
    { href: "/exposure", label: t.nav.exposure, icon: Eye },
    { href: "/connections", label: t.nav.connections, icon: Share2 },
    { href: "/radar", label: t.nav.radar, icon: Radar },
    { href: "/data-tracking", label: t.nav.dataTracking, icon: FileSearch },
    { href: "/profile-check", label: t.nav.profileCheck, icon: UserCheck },
    { href: "/safety-lab", label: t.nav.safetyLab, icon: FlaskConical },
    { href: "/protection", label: t.nav.protection, icon: CheckCircle2 },
    { href: "/learning", label: t.nav.learning, icon: BookOpen },
    { href: "/settings", label: t.nav.settings, icon: Settings },
  ];

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[var(--color-canvas)] text-[var(--color-almost-white)]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 border-r border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] transition-all duration-200 ${
          collapsed ? "w-[74px]" : "w-[268px]"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-[var(--color-border-hairline)]">
          <Link href="/" className="overflow-hidden">
            <LumaLogo
              size={26}
              showWordmark={!collapsed}
              subtitle={collapsed ? undefined : t.nav.privacyIntelligence}
            />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-[6px] border border-[var(--color-border-hairline)] p-1.5 text-[var(--color-steel)] hover:text-[var(--color-almost-white)]"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
          aria-label="Primary Workspace Navigation"
        >
          {localizedNavItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={`relative flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[13px] transition-colors ${
                  active
                    ? "text-[var(--color-almost-white)] font-medium"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-almost-white)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sidebarActivePill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)]"
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 shrink-0 ${
                    active ? "text-[var(--color-signal-violet)]" : "text-[var(--color-steel)]"
                  }`}
                />
                {!collapsed && <span className="relative z-10 truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Auth & Sync Card */}
        <div className="border-t border-[var(--color-border-hairline)] p-3 space-y-2">
          {!collapsed && (
            <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-steel)]">
                  {firebaseUser ? t.nav.firebaseSync : t.nav.localGuest}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--color-luma-cyan)]">
                  <Cloud className="h-3 w-3" />
                  {syncStatus}
                </span>
              </div>
              {firebaseUser ? (
                <div className="mt-2 space-y-2">
                  <p className="text-xs font-medium truncate">
                    {firebaseUser.displayName || firebaseUser.email}
                  </p>
                  <button
                    type="button"
                    onClick={() => void signOutAccount()}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-[8px] border border-[var(--color-border-hairline)] py-1.5 text-[11px] text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
                  >
                    <LogOut className="h-3 w-3" />
                    {t.nav.signOut}
                  </button>
                </div>
              ) : (
                <div className="mt-2 space-y-2">
                  <p className="text-[11px] text-[var(--color-text-secondary)]">
                    {t.nav.audience}: {state.profile.audienceMode}
                  </p>
                  <Link
                    href="/auth"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--color-signal-violet)] py-1.5 text-xs font-medium text-white hover:opacity-95"
                  >
                    <LogIn className="h-3 w-3" />
                    {t.nav.signInSync}
                  </Link>
                </div>
              )}
            </div>
          )}

          {!collapsed && (
            <Link
              href="/presentation"
              className="flex items-center justify-center gap-2 rounded-[8px] border border-[var(--color-border-hairline)] px-3 py-2 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-almost-white)]"
            >
              <Activity className="h-3.5 w-3.5 text-[var(--color-luma-blue)]" />
              <span>{t.nav.platformOverview}</span>
            </Link>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Frosted Sticky Header */}
        <header
          className="sticky top-0 z-30 border-b border-[var(--color-border-hairline)] px-4 sm:px-6 lg:px-8 py-3"
          style={{
            backgroundColor: "var(--color-nav-frosted)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden rounded-[8px] border border-[var(--color-border-hairline)] p-2 text-[var(--color-almost-white)]"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" />
              </button>
              <Link href="/" className="lg:hidden">
                <LumaLogo size={24} />
              </Link>
              {stamp && (
                <span className="hidden sm:inline-block font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--color-steel)]">
                  {stamp}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <LanguageSwitcher />
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-pill-wash)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-almost-white)] hover:border-[var(--color-signal-violet)] transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-signal-violet)]" />
                <span>{t.nav.guide}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--color-border-hairline)] text-[var(--color-text-secondary)] hover:text-[var(--color-almost-white)]"
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              {!authLoading &&
                (firebaseUser ? (
                  <Link
                    href="/settings"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5 text-xs"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--color-luma-success)]" />
                    <span className="hidden sm:inline max-w-[140px] truncate">
                      {firebaseUser.displayName || firebaseUser.email}
                    </span>
                    <span className="sm:hidden">{t.nav.account}</span>
                  </Link>
                ) : (
                  <Link
                    href="/auth"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-signal-violet)] px-3.5 py-1.5 text-xs font-medium text-white hover:opacity-95"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>{t.nav.signIn}</span>
                  </Link>
                ))}
            </div>
          </div>
        </header>

        {/* Page Content with smooth transition */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: LUMA_EASE }}
            className="mx-auto max-w-[1200px]"
          >
            {(title || subtitle) && (
              <div className="mb-8 border-b border-[var(--color-border-hairline)] pb-6">
                {stamp && (
                  <p className="mb-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--color-steel)]">
                    {stamp}
                  </p>
                )}
                {title && (
                  <h1 className="text-2xl sm:text-4xl font-normal tracking-[-0.02em] text-[var(--color-almost-white)]">
                    {title}
                  </h1>
                )}
                {subtitle && (
                  <p className="mt-2 max-w-3xl text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {subtitle}
                  </p>
                )}
              </div>
            )}
            {children}
          </motion.div>
        </main>

        {/* Minimal Coordinate Footer */}
        <footer className="border-t border-[var(--color-border-hairline)] px-4 sm:px-6 lg:px-8 py-5">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 text-xs text-[var(--color-steel)]">
            <div className="flex items-center gap-4">
              <span className="font-mono text-[var(--color-almost-white)]">+</span>
              <span>LUMA 2.0</span>
              <span>{t.nav.footerTagline}</span>
            </div>
            <div className="flex items-center gap-4 font-mono text-[11px]">
              <span>{t.nav.footerBadge}</span>
              <Heart className="h-3.5 w-3.5 text-[var(--color-almost-white)]" />
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex lg:hidden bg-black/70 backdrop-blur-xs"
          >
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="flex w-72 flex-col border-r border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border-hairline)]">
                <LumaLogo size={24} subtitle={t.nav.privacyIntelligence} />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-[6px] border border-[var(--color-border-hairline)] p-1.5"
                  aria-label="Close navigation menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="mt-4 flex-1 space-y-1 overflow-y-auto">
                {localizedNavItems.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm ${
                        active
                          ? "bg-[var(--color-surface-elevated)] text-[var(--color-almost-white)] border border-[var(--color-border-strong)]"
                          : "text-[var(--color-text-secondary)]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-4 pt-3 border-t border-[var(--color-border-hairline)] flex gap-2">
                <Link
                  href="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-[8px] bg-[var(--color-signal-violet)] py-2 text-center text-xs font-medium text-white"
                >
                  {firebaseUser ? t.nav.account : t.nav.signIn}
                </Link>
                <Link
                  href="/onboarding"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-[8px] border border-[var(--color-border-hairline)] py-2 text-center text-xs"
                >
                  {t.nav.onboarding}
                </Link>
              </div>
            </motion.div>
            <div className="flex-1" onClick={() => setMobileOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <LumaGuideDrawer />
    </div>
  );
}
