import type { Metadata } from "next";
import { categoryById } from "@/data/categories";
import { CategoryIndexPage } from "@/components/CategoryIndexPage";

export const metadata: Metadata = {
  title: "ジャンプ一覧 | チアドリル",
  description:
    "チアダンスのジャンプテクニック5種類を学ぼう！トゥタッチ、Cジャンプなど、動画付きでわかりやすく解説。",
};

export default function JumpsPage() {
  return (
    <CategoryIndexPage
      category={categoryById["jump"]}
      description="空中でポーズを決めるジャンプの技。形やコツを見て、安全な場所で少しずつやってみよう！"
    />
  );
}
