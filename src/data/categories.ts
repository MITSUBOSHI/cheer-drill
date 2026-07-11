import type { Category, Motion } from "@/types";
import { armMotions } from "./arm-motions";
import { steps } from "./steps";
import { jumps } from "./jumps";
import { turns } from "./turns";
import { kicks } from "./kicks";

export interface CategoryInfo {
  id: Category;
  path: string;
  emoji: string;
  label: string;
  title: string;
  motions: Motion[];
}

export const categories: CategoryInfo[] = [
  {
    id: "arm-motion",
    path: "arm-motions",
    emoji: "🙌",
    label: "うでの かたち",
    title: "アームモーション",
    motions: armMotions,
  },
  {
    id: "step",
    path: "steps",
    emoji: "👟",
    label: "リズムに のる",
    title: "ステップバリエーション",
    motions: steps,
  },
  {
    id: "jump",
    path: "jumps",
    emoji: "✨",
    label: "たかく とぶ",
    title: "ジャンプ",
    motions: jumps,
  },
  {
    id: "turn",
    path: "turns",
    emoji: "🌀",
    label: "くるっと まわる",
    title: "ターン",
    motions: turns,
  },
  {
    id: "kick",
    path: "kicks",
    emoji: "⚡",
    label: "あしを あげる",
    title: "キック",
    motions: kicks,
  },
];

export const categoryById = Object.fromEntries(
  categories.map((c) => [c.id, c])
) as Record<Category, CategoryInfo>;

export const allMotions: Motion[] = categories.flatMap((c) => c.motions);
