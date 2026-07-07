import Link from "next/link";
import type { Motion } from "@/types";
import { DifficultyBadge } from "./DifficultyBadge";
import { Ruby } from "./Ruby";

export function MotionCard({
  motion,
  mastered = false,
}: {
  motion: Motion;
  mastered?: boolean;
}) {
  const categoryPath: Record<string, string> = {
    "arm-motion": "arm-motions",
    step: "steps",
    jump: "jumps",
    turn: "turns",
    kick: "kicks",
  };
  const href = `/${categoryPath[motion.category]}/${motion.slug}`;

  return (
    <Link
      href={href}
      className="block bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-bold text-lg text-text">
          {mastered && (
            <span className="mr-1" title="マスター済み" aria-label="マスター済み">
              ⭐
            </span>
          )}
          {motion.nameJa}
        </h3>
        <DifficultyBadge difficulty={motion.difficulty} />
      </div>
      <p className="text-sm text-text-muted leading-relaxed">
        <Ruby>{motion.description}</Ruby>
      </p>
      <p className="text-xs text-text-muted mt-2 opacity-60">{motion.nameEn}</p>
    </Link>
  );
}
