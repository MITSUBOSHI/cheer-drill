import type { Metadata } from "next";
import { categoryById } from "@/data/categories";
import { CategoryIndexPage } from "@/components/CategoryIndexPage";

export const metadata: Metadata = {
  title: "ステップバリエーション一覧 | チアドリル",
  description:
    "チアリーディングの基本ステップ6種類を学ぼう！ステップタッチ、グレープバインなど、リズムに合わせて楽しく練習。",
};

export default function StepsPage() {
  return (
    <CategoryIndexPage
      category={categoryById["step"]}
      description="音楽に合わせて足を動かすステップ。どんな動きか動画で見ながら、足を出す順番をたしかめよう！"
    />
  );
}
