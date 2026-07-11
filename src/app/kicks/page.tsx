import type { Metadata } from "next";
import { categoryById } from "@/data/categories";
import { CategoryIndexPage } from "@/components/CategoryIndexPage";

export const metadata: Metadata = {
  title: "キック一覧 | チアドリル",
  description:
    "チアダンスのキックテクニック4種類を学ぼう！フロントキック、ヒッチキックなど、動画付きでわかりやすく解説。",
};

export default function KicksPage() {
  return (
    <CategoryIndexPage
      category={categoryById["kick"]}
      description="足を元気よく上げるキックの技。体の向きやつま先の形を見て、かっこよく決めよう！"
    />
  );
}
