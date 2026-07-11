"use client";

import { clsx } from "clsx";
import type { Difficulty } from "@/types";
import { DIFFICULTY_LABELS } from "@/lib/difficulty";

const options: { value: Difficulty | "all"; label: string }[] = [
  { value: "all", label: "すべて" },
  { value: "easy", label: DIFFICULTY_LABELS.easy },
  { value: "medium", label: DIFFICULTY_LABELS.medium },
  { value: "hard", label: DIFFICULTY_LABELS.hard },
];

export function DifficultyFilter({
  selected,
  onChange,
}: {
  selected: Difficulty | "all";
  onChange: (value: Difficulty | "all") => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="むずかしさで絞り込む">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={clsx(
            "min-h-11 rounded-full px-5 py-2 text-sm font-extrabold transition-colors",
            selected === opt.value
              ? "bg-text text-white shadow-sm"
              : "border border-gray-200 bg-white text-text-muted hover:border-primary hover:text-primary"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
