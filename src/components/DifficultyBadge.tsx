import { clsx } from "clsx";
import type { Difficulty } from "@/types";
import { DIFFICULTY_LABELS } from "@/lib/difficulty";

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-extrabold",
        difficulty === "easy" && "bg-easy-bg text-green-800",
        difficulty === "medium" && "bg-medium-bg text-yellow-800",
        difficulty === "hard" && "bg-hard-bg text-red-800"
      )}
    >
      {DIFFICULTY_LABELS[difficulty]}
    </span>
  );
}
