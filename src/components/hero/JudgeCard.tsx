"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { heroSubmission, person } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/useMediaQuery";

type TokenKind = "keyword" | "string" | "type" | "call" | "number" | "punct" | "plain";
type Token = { text: string; kind: TokenKind };

const KEYWORDS = new Set(["#include", "using", "namespace", "int", "return", "false", "true", "auto", "const"]);
const TYPES = new Set(["std", "ios", "cin", "nullptr", "Developer", "Codeforces", "LeetCode"]);
const TOKEN = /("[^"]*")|(<[^>\s]+>)|(#?[A-Za-z_]\w*)|(\d+)|(\s+)|(.)/g;

function tokenize(line: string): Token[] {
  const tokens: Token[] = [];
  for (const match of line.matchAll(TOKEN)) {
    const [, str, include, word, num, space, other] = match;
    if (str || include) tokens.push({ text: str ?? include, kind: "string" });
    else if (word) {
      const next = line[match.index + word.length];
      const kind: TokenKind = KEYWORDS.has(word)
        ? "keyword"
        : TYPES.has(word)
          ? "type"
          : next === "("
            ? "call"
            : "plain";
      tokens.push({ text: word, kind });
    } else if (num) tokens.push({ text: num, kind: "number" });
    else if (space) tokens.push({ text: space, kind: "plain" });
    else tokens.push({ text: other, kind: "punct" });
  }
  return tokens;
}

const tokenClass: Record<TokenKind, string> = {
  keyword: "text-rose",
  string: "text-honey",
  number: "text-honey",
  type: "text-text",
  call: "text-text",
  punct: "text-muted",
  plain: "text-text/80",
};

type Verdict = { label: string; state: "compiling" | "running" | "accepted" };

const SEQUENCE: Array<Verdict & { at: number }> = [
  { label: "Compiling", state: "compiling", at: 0 },
  { label: "Running on test 1", state: "running", at: 900 },
  { label: "Running on test 2", state: "running", at: 1350 },
  { label: "Running on test 3", state: "running", at: 1800 },
  { label: heroSubmission.verdict, state: "accepted", at: 2400 },
];

const FINAL = SEQUENCE[SEQUENCE.length - 1];

type JudgeCardProps = {
  /** Seconds to wait before the judge starts, so the hero text can land first. */
  startDelay?: number;
  className?: string;
};

/**
 * A Codeforces-style submission card: the profile as the contestant, a short
 * C++ program, and a verdict that runs through its tests to "Accepted".
 */
export function JudgeCard({ startDelay = 0.9, className }: JudgeCardProps) {
  const reduce = usePrefersReducedMotion();
  const [progress, setProgress] = useState<Verdict>(SEQUENCE[0]);
  const verdict = reduce ? FINAL : progress;

  useEffect(() => {
    if (reduce) return;
    const timers = SEQUENCE.map((step) =>
      setTimeout(() => setProgress(step), startDelay * 1000 + step.at),
    );
    return () => timers.forEach(clearTimeout);
  }, [reduce, startDelay]);

  const accepted = verdict.state === "accepted";
  const lines = heroSubmission.code.map(tokenize);

  return (
    <GlassCard
      className={cn("rounded-panel p-4 sm:p-5", className)}
      tilt={3}
      as="div"
    >
      <div role="group" aria-label={`Submission by ${person.handle}`}>
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit]"
          style={{ boxShadow: "inset 0 0 0 1px var(--color-ac), 0 0 40px 0 rgb(61 214 140 / 0.35)" }}
          initial={{ opacity: 0 }}
          animate={accepted && !reduce ? { opacity: [0, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />

        <div className="flex items-center gap-4">
          <div className="relative size-14 shrink-0">
            <span
              aria-hidden="true"
              className="bg-accent absolute -inset-1 rounded-full opacity-50 blur-md"
            />
            <span
              aria-hidden="true"
              className="animate-spin-slow absolute -inset-0.5 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, var(--color-honey), var(--color-rose), var(--color-honey))",
              }}
            />
            <Image
              src={person.avatar}
              alt={`Portrait of ${person.name}`}
              width={56}
              height={56}
              sizes="56px"
              priority
              className="relative size-14 rounded-full border-2 border-ink object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-mono text-[0.95rem] font-medium text-text">{person.handle}</p>
            <p className="truncate text-sm text-muted">{person.affiliation}</p>
          </div>
          <span className="shrink-0 rounded-full bg-white/6 px-3 py-1 text-xs font-medium text-muted">
            {heroSubmission.language}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mt-4 overflow-x-auto rounded-code border border-white/6 bg-ink/70 px-3 py-4 font-mono text-[0.75rem] leading-[1.75] sm:px-4 sm:text-[0.85rem]"
        >
          {lines.map((tokens, index) => (
            <div key={index} className="flex whitespace-pre">
              <span className="w-7 shrink-0 select-none text-right text-muted/50 sm:w-8">{index + 1}</span>
              <span className="pl-3">
                {tokens.map((token, tokenIndex) => (
                  <span key={tokenIndex} className={tokenClass[token.kind]}>
                    {token.text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className={cn(
                "size-2.5 rounded-full transition-colors duration-500",
                accepted
                  ? "bg-ac shadow-[0_0_14px_var(--color-ac)]"
                  : "bg-honey shadow-[0_0_10px_var(--color-honey)] motion-safe:animate-pulse",
              )}
            />
            <motion.span
              key={verdict.label}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "text-sm",
                accepted ? "font-semibold text-ac" : "font-medium text-muted",
              )}
            >
              {verdict.label}
              {!accepted && <span className="animate-blink">…</span>}
            </motion.span>
          </div>
          <motion.span
            className="flex items-center gap-3 font-mono text-xs text-muted"
            initial={false}
            animate={{ opacity: accepted ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          >
            <span>{heroSubmission.time}</span>
            <span>{heroSubmission.memory}</span>
          </motion.span>
        </div>
      </div>
    </GlassCard>
  );
}
