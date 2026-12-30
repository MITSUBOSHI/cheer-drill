import Link from "next/link";
import type { Motion } from "@/types";
import { categoryById } from "@/data/categories";
import { DifficultyBadge } from "./DifficultyBadge";
import { Ruby } from "./Ruby";

export function MotionCard({
  motion,
  mastered = false,
}: {
  motion: Motion;
  mastered?: boolean;
}) {
  const category = categoryById[motion.category];
  const href = `/${category.path}/${motion.slug}`;

  return (
    <Link
      href={href}
      className="group flex min-h-64 flex-col rounded-[1.5rem] border border-primary/10 bg-surface p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-bg text-xl transition-transform group-hover:rotate-6" aria-hidden="true">{category.emoji}</span>
      </div>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-xl font-black text-text">
          {mastered && (
            <span className="mr-1" title="マスター済み" aria-label="マスター済み">
              ⭐
            </span>
          )}
          <Ruby>{motion.nameJa}</Ruby>
        </h3>
        <DifficultyBadge difficulty={motion.difficulty} />
      </div>
      <p className="mt-2 min-h-24 pt-1 text-sm font-medium leading-8 text-text-muted">
        <Ruby>{motion.description}</Ruby>
      </p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <p className="text-xs font-bold text-text-muted opacity-70"><Ruby>{motion.nameEn}</Ruby></p>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 font-black text-primary transition-colors group-hover:bg-primary group-hover:text-white" aria-hidden="true">→</span>
      </div>
    </Link>
  );
}
