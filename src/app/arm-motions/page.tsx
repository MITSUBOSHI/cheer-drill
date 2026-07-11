import type { Metadata } from "next";
import { categoryById } from "@/data/categories";
import { CategoryIndexPage } from "@/components/CategoryIndexPage";

export const metadata: Metadata = {
  title: "アームモーション一覧 | チアドリル",
  description:
    "チアリーディングの基本アームモーション26種類を学ぼう！ハイブイ、ローブイ、タッチダウンなど、動画付きでわかりやすく解説。",
};

export default function ArmMotionsPage() {
  return (
    <CategoryIndexPage
      category={categoryById["arm-motion"]}
      description="チアの基本になる、うでのポーズ。見たい形をえらんで、手の向きや力の入れ方を見てみよう！"
    />
  );
}
