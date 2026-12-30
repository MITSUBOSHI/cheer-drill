"use client";

import { useMemo, useState } from "react";
import type { Difficulty, Motion } from "@/types";
import { masteredIds, useChecklistState } from "@/lib/progress";
import { MotionCard } from "./MotionCard";
import { DifficultyFilter } from "./DifficultyFilter";
import { Ruby } from "./Ruby";
import { SafetyNotice } from "./SafetyNotice";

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
      {motions[0] && <SafetyNotice category={motions[0].category} />}
      <div className="mb-5 rounded-2xl border border-primary/10 bg-white p-3 sm:flex sm:items-center sm:justify-between">
        <p className="mb-2 px-2 text-xs font-black text-text-muted sm:mb-0"><Ruby>むずかしさで えらぶ</Ruby></p>
        <DifficultyFilter selected={filter} onChange={setFilter} />
      </div>

      {mastered.size > 0 && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-accent-dark/20 bg-accent/15 px-4 py-3">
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

      <p className="mb-3 text-sm font-bold text-text-muted"><Ruby>{`${filtered.length}種類の技`}</Ruby></p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
          <Ruby>この難易度のモーションはありません</Ruby>
        </p>
      )}
    </div>
  );
}
