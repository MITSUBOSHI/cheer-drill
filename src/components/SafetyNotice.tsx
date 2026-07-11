import type { Category } from "@/types";
import { Ruby } from "./Ruby";

export function SafetyNotice({ category }: { category: Category }) {
  if (category === "arm-motion") {
    return (
      <aside className="mb-6 rounded-2xl border border-secondary/20 bg-secondary/8 p-4" aria-label="モーションの見方">
        <p className="font-black text-text">👊 <Ruby>チームの形を大切にしよう</Ruby></p>
        <p className="mt-1 text-sm font-medium leading-6 text-text-muted">
          <Ruby>拳の向きや手の高さは、チームや振付によって違うことがあります。この図鑑を基本の目安にして、先生から教わった形を優先してください。</Ruby>
        </p>
      </aside>
    );
  }

  if (category === "step") return null;

  return (
    <aside className="mb-6 rounded-2xl border border-accent-dark/25 bg-accent/15 p-4" aria-label="安全に練習するための注意">
      <p className="font-black text-text">🛟 <Ruby>安全に練習するために</Ruby></p>
      <p className="mt-1 text-sm font-medium leading-6 text-text-muted">
        <Ruby>先生や大人が見ている、広くて滑らない場所で練習しましょう。先に十分なウォームアップをして、疲れや痛み、違和感があるときはすぐに中止してください。高さや回転数を無理に増やさず、着地まで安定してから次へ進みましょう。</Ruby>
      </p>
    </aside>
  );
}
