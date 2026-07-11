import type { Metadata } from "next";
import { categoryById } from "@/data/categories";
import { CategoryIndexPage } from "@/components/CategoryIndexPage";

export const metadata: Metadata = {
  title: "ターン一覧 | チアドリル",
  description:
    "チアダンスのターンテクニック4種類を学ぼう！シェネ、ピケターン、ピルエットなど、動画付きでわかりやすく解説。",
};

export default function TurnsPage() {
  return (
    <CategoryIndexPage
      category={categoryById["turn"]}
      description="体の軸をまっすぐにして回る技。足の運びや目線のコツを、ひとつずつ見てみよう！"
    />
  );
}
