"use client";

import { useMemo, useState } from "react";
import type { Difficulty, Motion } from "@/types";
import { masteredIds, useChecklistState } from "@/lib/progress";
import { MotionCard } from "./MotionCard";
import { DifficultyFilter } from "./DifficultyFilter";
import { Ruby } from "./Ruby";

export function MotionList({ motions }: { motions: Motion[] }) {
  const [filter, setFilter] = useState<Difficulty | "all">("all");
  const checklistState = useChecklistState();
  const mastered = useMemo(
    () => masteredIds(checklistState, motions),
    [checklistState, motions]
  );

  const filtered =
    filter === "all"
      ? motions
      : motions.filter((m) => m.difficulty === filter);

  return (
    <div>
      <div className="mb-4">
        <DifficultyFilter selected={filter} onChange={setFilter} />
      </div>

      {mastered.size > 0 && (
        <div className="mb-6 flex items-center gap-3 bg-surface rounded-xl border border-primary-light/30 px-4 py-3">
          <span className="text-xl">⭐</span>
          <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-accent h-full rounded-full transition-all duration-300"
              style={{ width: `${(mastered.size / motions.length) * 100}%` }}
            />
          </div>
          <span className="text-sm font-bold text-text whitespace-nowrap">
            <Ruby>{`マスター ${mastered.size}/${motions.length}`}</Ruby>
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((motion) => (
          <MotionCard
            key={motion.id}
            motion={motion}
            mastered={mastered.has(motion.id)}
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-text-muted py-8">
          この難易度のモーションはありません
        </p>
      )}
    </div>
  );
}
