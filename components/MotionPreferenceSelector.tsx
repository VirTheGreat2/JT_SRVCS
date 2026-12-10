"use client";

import React from "react";
import { Sparkles, Monitor, Eye } from "lucide-react";
import type { MotionPreferenceMode } from "@/lib/motion-preference";
import { useMotionPreference } from "./MotionPreferenceContext";

const OPTIONS: Array<{
  value: MotionPreferenceMode;
  label: string;
  shortLabel: string;
  icon: "system" | "full" | "reduced";
}> = [
  {
    value: "system",
    label: "Follow Device Settings",
    shortLabel: "Follow Device",
    icon: "system",
  },
  {
    value: "full",
    label: "Full Cinematic Motion",
    shortLabel: "Full Cinematic",
    icon: "full",
  },
  {
    value: "reduced",
    label: "Reduced Motion",
    shortLabel: "Reduced",
    icon: "reduced",
  },
];

function ModeIcon({ kind }: { kind: "system" | "full" | "reduced" }) {
  const cls = "w-3 h-3 shrink-0";
  if (kind === "full") return <Sparkles className={cls} aria-hidden="true" />;
  if (kind === "reduced") return <Eye className={cls} aria-hidden="true" />;
  return <Monitor className={cls} aria-hidden="true" />;
}

export default function MotionPreferenceSelector({
  variant = "footer",
}: {
  variant?: "footer" | "drawer";
}) {
  const { mode, setMode, osPrefersReduced, hasMounted, statusSummary } =
    useMotionPreference();

  const feedbackText = !hasMounted
    ? "Following Device Settings"
    : statusSummary;

  return (
    <div
      className={
        variant === "footer"
          ? "flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 border-t border-zinc-800/80 text-xs"
          : "space-y-2 pt-3 border-t border-zinc-800/80 text-xs"
      }
    >
      <div className="space-y-0.5">
        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
          Motion Experience
        </p>
        <p
          aria-live="polite"
          className="text-[11px] text-zinc-300 font-mono-tabular"
        >
          {feedbackText}
        </p>
      </div>

      <div
        role="group"
        aria-label="Animation preference control"
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-md self-start"
      >
        {OPTIONS.map((opt) => {
          const active = mode === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setMode(opt.value)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-8 text-[11px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-white text-zinc-950 font-semibold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/80"
              }`}
            >
              <ModeIcon kind={opt.icon} />
              <span>{opt.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {hasMounted && osPrefersReduced && mode === "system" && variant === "footer" && (
        <button
          type="button"
          onClick={() => setMode("full")}
          className="text-[11px] font-semibold text-white underline underline-offset-4 hover:text-zinc-300 self-start sm:self-center cursor-pointer"
        >
          Preview Full Cinematic Motion
        </button>
      )}
    </div>
  );
}
