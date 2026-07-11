import type { CategoryInfo } from "@/data/categories";
import { MotionList } from "./MotionList";
import { EncyclopediaHeader } from "./EncyclopediaHeader";

export function CategoryIndexPage({
  category,
  description,
}: {
  category: CategoryInfo;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <EncyclopediaHeader
        emoji={category.emoji}
        label={category.label}
        title={category.title}
        count={category.motions.length}
        description={description}
      />
      <MotionList motions={category.motions} />
    </div>
  );
}
