"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  Lock,
  Search,
  ShieldAlert,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { EvidenceOriginBadge } from "@/components/ui/EvidenceBadges";
import { useLuma } from "@/hooks/useLuma";
import {
  DATA_CONNECTION_SCENARIOS,
  REAL_WEBSITE_SUGGESTIONS,
} from "@/lib/data/connections";
import type { WebsiteInspectionResult } from "@/types/luma";

const KIND_COLOR: Record<string, string> = {
  user: "var(--color-signal-violet)",
  platform: "var(--color-luma-blue)",
  processor: "var(--color-luma-success)",
  analytics: "var(--color-luma-cyan)",
  advertising: "var(--color-luma-warning)",
  service: "var(--color-almost-white)",
};

function ConnectionsContent() {
  const searchParams = useSearchParams();
  const { updateState } = useLuma();

  const [urlInput, setUrlInput] = useState(searchParams.get("url") || "");
  const [inspectLoading, setInspectLoading] = useState(false);
  const [inspectError, setInspectError] = useState<string | null>(null);
  const [inspection, setInspection] = useState<WebsiteInspectionResult | null>(null);

  const [scenarioId, setScenarioId] = useState(DATA_CONNECTION_SCENARIOS[0].id);
  const scenario =
    DATA_CONNECTION_SCENARIOS.find((s) => s.id === scenarioId) ||
    DATA_CONNECTION_SCENARIOS[0];
  const [selectedEdgeId, setSelectedEdgeId] = useState(scenario.edges[0].id);
  const selectedEdge =
    scenario.edges.find((e) => e.id === selectedEdgeId) || scenario.edges[0];

  const runLiveInspection = useCallback(
    async (targetUrl: string) => {
      const cleaned = targetUrl.trim();
      if (!cleaned) return;
      setInspectLoading(true);
      setInspectError(null);
      try {
        const res = await fetch("/api/inspect-website", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: cleaned }),
        });
        const data = (await res.json()) as {
          result?: WebsiteInspectionResult;
          error?: string;
        };
        if (!res.ok || !data.result) {
          setInspectError(data.error || "Unable to inspect that website.");
        } else {
          setInspection(data.result);
          const host = data.result.hostname;
          updateState(
            (prev) => ({
              ...prev,
              inspectedDomains: [
                host,
                ...prev.inspectedDomains.filter((d) => d !== host),
              ].slice(0, 10),
            }),
            {
              action: "Inspected real website",
              detail: `Checked live HTTP headers & third-party hosts on ${host}.`,
            }
          );
        }
      } catch {
        setInspectError("Network error communicating with Live Website Inspector.");
      } finally {
        setInspectLoading(false);
      }
    },
    [updateState]
  );

  useEffect(() => {
    const initial = searchParams.get("url");
    if (!initial) return;
    let active = true;
    queueMicrotask(() => {
      if (active) void runLiveInspection(initial);
    });
    return () => {
      active = false;
    };
  }, [runLiveInspection, searchParams]);

  function handleSelectScenario(nextId: string) {
    setScenarioId(nextId);
    const nextScenario = DATA_CONNECTION_SCENARIOS.find((s) => s.id === nextId);
    if (nextScenario && nextScenario.edges[0]) {
      setSelectedEdgeId(nextScenario.edges[0].id);
    }
  }

  return (
    <div className="space-y-10">
      {/* LIVE REAL WEBSITE PRIVACY INSPECTOR */}
      <section className="luma-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--color-luma-cyan)]">
              LIVE REAL WEBSITE INSPECTOR
            </p>
            <h2 className="mt-1 text-2xl font-normal">
              Inspect Any Actual Website&apos;s Connections &amp; Headers
            </h2>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)] max-w-2xl">
              Enter any real public website URL. LUMA fetches the live site server-side to show
              actual HTTP security headers, cookies set on load, third-party script hosts found in
              its HTML, and real links to its privacy policy.
            </p>
          </div>
          <EvidenceOriginBadge label="Observed in live HTTP/HTML" />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runLiveInspection(urlInput);
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="flex flex-1 items-center gap-2.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] px-4 py-3 focus-within:border-[var(--color-signal-violet)]">
            <Globe className="h-4 w-4 text-[var(--color-luma-blue)] shrink-0" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://github.com or any real website URL"
              className="w-full bg-transparent text-sm text-[var(--color-almost-white)] placeholder:text-[var(--color-steel)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={inspectLoading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-signal-violet)] px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
          >
            <Search className="h-4 w-4" />
            {inspectLoading ? "Inspecting..." : "Inspect Live Site"}
          </button>
        </form>

        {/* Real Public Website Chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-steel)]">
            Try real websites:
          </span>
          {REAL_WEBSITE_SUGGESTIONS.map((site) => (
            <button
              key={site.label}
              type="button"
              onClick={() => {
                setUrlInput(site.url);
                void runLiveInspection(site.url);
              }}
              className="rounded-full border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-3 py-1 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-luma-blue)] hover:text-[var(--color-almost-white)] transition-colors"
            >
              {site.label}
            </button>
          ))}
        </div>

        {inspectError && (
          <div className="flex items-start gap-2 rounded-[10px] border border-[rgba(219,113,128,0.4)] bg-[rgba(219,113,128,0.1)] p-3.5 text-xs text-[var(--color-luma-critical)]">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{inspectError}</span>
          </div>
        )}

        {/* Live Inspection Results */}
        {inspection && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 border-t border-[var(--color-border-hairline)] pt-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Lock
                    className={`h-4 w-4 ${
                      inspection.httpsEnabled
                        ? "text-[var(--color-luma-success)]"
                        : "text-[var(--color-luma-critical)]"
                    }`}
                  />
                  <h3 className="text-lg font-medium">{inspection.hostname}</h3>
                  <span className="font-mono text-[11px] rounded-[6px] border border-[var(--color-border-hairline)] px-2 py-0.5 text-[var(--color-steel)]">
                    HTTP {inspection.httpStatus}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  Title: {inspection.title} â€¢ Final URL: {inspection.finalUrl}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[var(--color-steel)]">
                Inspected: {inspection.inspectedAt.slice(0, 19).replace("T", " ")} UTC
              </span>
            </div>

            {/* Live Graph of Observed Third-Party Connections */}
            <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-cyan)]">
                  OBSERVED LIVE CONNECTIONS IN HTML ({inspection.thirdPartyConnections.length} EXTERNAL HOSTS)
                </p>
                <span className="text-[11px] text-[var(--color-steel)]">
                  Cookies set on initial GET: {inspection.cookieCountSetOnLoad}
                </span>
              </div>

              {inspection.thirdPartyConnections.length > 0 ? (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {inspection.thirdPartyConnections.map((tp) => (
                    <div
                      key={tp.host}
                      className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-3.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-medium text-[var(--color-almost-white)] truncate">
                          {tp.host}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--color-steel)] shrink-0">
                          {tp.resourceCount}x
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--color-luma-blue)]">{tp.category}</p>
                      <p className="font-mono text-[10px] text-[var(--color-steel)] truncate">
                        {tp.evidenceSample}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[var(--color-luma-success)]">
                  No external third-party hosts were detected in the initial HTML tags of{" "}
                  {inspection.hostname}.
                </p>
              )}
            </div>

            {/* Security Headers + Discovered Privacy Policy Links */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-2.5">
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                  LIVE HTTP PRIVACY &amp; SECURITY HEADERS
                </p>
                {inspection.securityHeaders.map((hdr) => (
                  <div
                    key={hdr.name}
                    className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-medium">{hdr.name}</span>
                      {hdr.present ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--color-luma-success)]">
                          <CheckCircle2 className="h-3 w-3" /> PRESENT
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--color-luma-warning)]">
                          <ShieldAlert className="h-3 w-3" /> NOT SET
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] text-[var(--color-text-secondary)]">
                      {hdr.privacyMeaning}
                    </p>
                    {hdr.present && (
                      <p className="mt-1 font-mono text-[10px] text-[var(--color-steel)] break-all">
                        {hdr.valuePreview}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 space-y-3 text-xs">
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-luma-blue)]">
                    DISCOVERED PRIVACY POLICY LINKS
                  </p>
                  {inspection.privacyPolicyLinks.length > 0 ? (
                    <div className="space-y-2.5">
                      {inspection.privacyPolicyLinks.map((lnk) => (
                        <div
                          key={lnk.url}
                          className="rounded-[8px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-3 space-y-2"
                        >
                          <a
                            href={lnk.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[var(--color-almost-white)] hover:text-[var(--color-luma-blue)]"
                          >
                            {lnk.label}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <p className="font-mono text-[10px] text-[var(--color-steel)] break-all">
                            {lnk.url}
                          </p>
                          <Link
                            href={`/data-tracking?policyUrl=${encodeURIComponent(lnk.url)}`}
                            className="inline-flex items-center gap-1 text-[11px] text-[var(--color-signal-violet)] hover:underline"
                          >
                            Analyze in Understand Before You Agree
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[var(--color-text-secondary)]">
                      No direct privacy link anchor found in initial HTML (some SPAs render footer
                      links via JavaScript).
                    </p>
                  )}
                </div>

                {inspection.cookieNotes.length > 0 && (
                  <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 space-y-2 text-xs">
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                      SET-COOKIE FLAGS ON INITIAL LOAD
                    </p>
                    <ul className="space-y-1 font-mono text-[11px] text-[var(--color-text-secondary)]">
                      {inspection.cookieNotes.map((cn) => (
                        <li key={cn}>{cn}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-[12px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-4 text-[11px] text-[var(--color-steel)] space-y-1">
                  {inspection.limitations.map((lim) => (
                    <p key={lim}>â€¢ {lim}</p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </section>

      {/* EDUCATIONAL DATA FLOW REFERENCE DIAGRAM */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
              ARCHITECTURAL REFERENCE MODELS
            </p>
            <h2 className="mt-1 text-xl font-normal">How Typical Ecosystems Route Information</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {DATA_CONNECTION_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`rounded-[8px] border px-3.5 py-1.5 text-xs transition-colors ${
                  scenario.id === sc.id
                    ? "border-[var(--color-almost-white)] bg-[var(--color-almost-white)] text-[var(--color-near-black)] font-medium"
                    : "border-[var(--color-border-hairline)] text-[var(--color-text-secondary)]"
                }`}
              >
                {sc.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="luma-card p-6 lg:col-span-7 flex flex-col">
            <p className="text-xs text-[var(--color-text-secondary)] mb-4">
              {scenario.disclaimer}
            </p>

            <div className="rounded-[14px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3 overflow-x-auto">
              <svg
                viewBox="0 0 840 340"
                className="w-full min-w-[600px] h-auto"
                role="img"
                aria-label="Data Connections Reference Graph"
              >
                {scenario.edges.map((edge) => {
                  const fromNode = scenario.nodes.find((n) => n.id === edge.from);
                  const toNode = scenario.nodes.find((n) => n.id === edge.to);
                  if (!fromNode || !toNode) return null;
                  const isSelected = edge.id === selectedEdge.id;
                  const midX = (fromNode.x + toNode.x) / 2;
                  const midY = (fromNode.y + toNode.y) / 2;

                  return (
                    <g
                      key={edge.id}
                      onClick={() => setSelectedEdgeId(edge.id)}
                      className="cursor-pointer"
                    >
                      <line
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke={
                          isSelected
                            ? "var(--color-signal-violet)"
                            : "var(--color-border-strong)"
                        }
                        strokeWidth={isSelected ? 3 : 1.5}
                        strokeDasharray="5 4"
                      />
                      <rect
                        x={midX - 58}
                        y={midY - 11}
                        width="116"
                        height="22"
                        rx="6"
                        fill={isSelected ? "var(--color-signal-violet)" : "var(--color-surface)"}
                        stroke="var(--color-border-hairline)"
                      />
                      <text
                        x={midX}
                        y={midY + 3.5}
                        textAnchor="middle"
                        fill={isSelected ? "#ffffff" : "var(--color-text-secondary)"}
                        fontSize="9"
                      >
                        {edge.label.slice(0, 20)}
                      </text>
                    </g>
                  );
                })}

                {scenario.nodes.map((node) => {
                  const accent = KIND_COLOR[node.kind] || "var(--color-luma-blue)";
                  return (
                    <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                      <rect
                        x="-74"
                        y="-28"
                        width="148"
                        height="56"
                        rx="12"
                        fill="var(--color-surface)"
                        stroke={accent}
                        strokeWidth="1.5"
                      />
                      <text
                        textAnchor="middle"
                        dy="-3"
                        fill="var(--color-almost-white)"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        {node.label}
                      </text>
                      <text
                        textAnchor="middle"
                        dy="13"
                        fill="var(--color-steel)"
                        fontSize="9"
                      >
                        {node.role.slice(0, 24)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="luma-card p-6 lg:col-span-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-hairline)] pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-steel)]">
                  CONNECTION DETAILS
                </p>
                <h3 className="mt-1 text-lg font-medium">{selectedEdge.label}</h3>
              </div>
              <EvidenceOriginBadge label={selectedEdge.evidenceLabel} />
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div>
                <p className="font-mono text-[10px] uppercase text-[var(--color-luma-cyan)]">
                  What the receiving organization does
                </p>
                <p className="mt-1 text-[var(--color-text-secondary)]">
                  {selectedEdge.whatOrganizationDoes}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-[var(--color-luma-cyan)]">
                  Data categories involved
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedEdge.dataCategories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-2.5 py-0.5 text-[11px]"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-[10px] border border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] p-3.5 space-y-1.5">
                <p>
                  <strong>Purpose:</strong> {selectedEdge.processingPurpose}
                </p>
                <p>
                  <strong>Documentation basis:</strong> {selectedEdge.officialDocumentationSource}
                </p>
                <p className="text-[var(--color-luma-warning)]">
                  <strong>What remains unknown:</strong> {selectedEdge.whatRemainsUnknown}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ConnectionsPage() {
  const { t } = useLuma();
  return (
    <AppShell
      stamp={t.pages.connections.stamp}
      title={t.pages.connections.title}
      subtitle={t.pages.connections.subtitle}
    >
      <Suspense fallback={<div className="luma-card p-8 text-sm">Loading inspector...</div>}>
        <ConnectionsContent />
      </Suspense>
    </AppShell>
  );
}


