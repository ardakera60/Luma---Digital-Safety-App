"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Send, Sparkles, X } from "lucide-react";
import { useLuma } from "@/hooks/useLuma";
import type { GuideAnswer } from "@/lib/engines/guideEngine";

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  text: string;
  answer?: GuideAnswer;
}

const SUGGESTED_QUESTIONS = [
  "What do data brokers actually do?",
  "How do cookies and cross-site tracking work?",
  "What does a data breach mean for my accounts?",
  "How do I spot a fake profile or scam DM?",
  "How do I read a privacy policy quickly?",
];

export function LumaGuideDrawer() {
  const { guideOpen, setGuideOpen, state, t } = useLuma();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const msgSeqRef = useRef(0);
  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hello — I am LUMA Guide. Ask me how cookies, data brokers, privacy policies, data breaches, or suspicious profiles work. I distinguish general privacy explanations from verified facts and never request passwords or codes.",
    },
  ]);

  if (!guideOpen) return null;

  async function askQuestion(q: string) {
    const trimmed = q.trim();
    if (!trimmed || loading) return;

    msgSeqRef.current += 1;
    const userTurn: ChatTurn = {
      id: `u-${msgSeqRef.current}`,
      role: "user",
      text: trimmed,
    };
    setTurns((prev) => [...prev, userTurn]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: trimmed,
          audienceMode: state.profile.audienceMode,
          aiConsent: state.consent.aiAssistantOptIn,
        }),
      });
      const data = (await res.json()) as { answer?: GuideAnswer | string; error?: string };
      msgSeqRef.current += 1;
      const replyId = `a-${msgSeqRef.current}`;
      const rawAnswer = data.answer;
      if (!res.ok || !rawAnswer) {
        setTurns((prev) => [
          ...prev,
          {
            id: replyId,
            role: "assistant",
            text: data.error || "Unable to answer right now. Try one of the topics below.",
          },
        ]);
      } else if (typeof rawAnswer === "string") {
        setTurns((prev) => [
          ...prev,
          {
            id: replyId,
            role: "assistant",
            text: rawAnswer,
          },
        ]);
      } else {
        setTurns((prev) => [
          ...prev,
          {
            id: replyId,
            role: "assistant",
            text: rawAnswer.reply,
            answer: rawAnswer,
          },
        ]);
      }
    } catch {
      msgSeqRef.current += 1;
      setTurns((prev) => [
        ...prev,
        {
          id: `a-${msgSeqRef.current}`,
          role: "assistant",
          text: "Network error reaching LUMA Guide. All core LUMA tools remain fully functional offline.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="LUMA Guide Educational Assistant"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[var(--color-border-hairline)] bg-[var(--color-canvas)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-signal-violet)]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-medium text-[var(--color-almost-white)]">
                {t.nav.guide}
              </h2>
              <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--color-steel)]">
                Educational Assistant • {state.profile.audienceMode} mode
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setGuideOpen(false)}
            className="rounded-[6px] border border-[var(--color-border-hairline)] p-1.5 text-[var(--color-steel)] hover:text-[var(--color-almost-white)]"
            aria-label="Close LUMA Guide"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Boundary Notice */}
        <div className="border-b border-[var(--color-border-hairline)] bg-[var(--color-canvas-secondary)] px-5 py-2.5 text-xs text-[var(--color-text-secondary)]">
          LUMA AI Privacy Assistant • Never share passwords, recovery codes, or ID documents.
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {turns.map((turn) => (
            <div
              key={turn.id}
              className={`flex flex-col ${
                turn.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[90%] rounded-[14px] px-4 py-3 text-sm leading-relaxed ${
                  turn.role === "user"
                    ? "border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] text-[var(--color-almost-white)]"
                    : "border border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]"
                }`}
              >
                {turn.answer && (
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--color-luma-cyan)]">
                      {turn.answer.factVsGeneral}
                    </span>
                  </div>
                )}
                <p>{turn.text}</p>
                {turn.answer?.relatedRoute && (
                  <Link
                    href={turn.answer.relatedRoute.href}
                    onClick={() => setGuideOpen(false)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-luma-blue)] hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {turn.answer.relatedRoute.label}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
                {turn.answer?.limitations && (
                  <p className="mt-2 border-t border-[var(--color-border-hairline)] pt-2 text-[11px] text-[var(--color-steel)]">
                    {turn.answer.limitations}
                  </p>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="text-xs font-mono text-[var(--color-steel)]">
              Thinking...
            </div>
          )}
        </div>

        {/* Quick prompts */}
        <div className="border-t border-[var(--color-border-hairline)] px-5 py-3">
          <p className="mb-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--color-steel)]">
            Quick Topics
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void askQuestion(q)}
                className="rounded-full border border-[var(--color-border-hairline)] bg-[var(--color-pill-wash)] px-3 py-1 text-[11px] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-almost-white)]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void askQuestion(input);
          }}
          className="flex items-center gap-2 border-t border-[var(--color-border-hairline)] p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a privacy question..."
            className="flex-1 rounded-[8px] border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-almost-white)] placeholder:text-[var(--color-steel)] focus:border-[var(--color-luma-blue)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--color-border-strong)] bg-[var(--color-almost-white)] text-[var(--color-near-black)] disabled:opacity-40"
            aria-label="Send question"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
