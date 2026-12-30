import { renderToStaticMarkup } from "react-dom/server";
import { Ruby } from "@/components/Ruby";
import { allMotions } from "./categories";

vi.mock("@/contexts/FuriganaContext", () => ({
  useFurigana: () => ({ furigana: true }),
}));

describe("furigana coverage", () => {
  it.each(allMotions)("covers every displayed field of $id", (motion) => {
    const texts = [
      motion.nameJa,
      motion.nameEn,
      motion.description,
      ...motion.tips,
      ...motion.commonMistakes,
      ...motion.practiceSteps,
    ];
    const uncovered: string[] = [];
    for (const text of texts) {
      const container = document.createElement("div");
      container.innerHTML = renderToStaticMarkup(<Ruby>{text}</Ruby>);
      container.querySelectorAll("ruby").forEach((ruby) => ruby.remove());
      if (/[\p{Script=Han}\p{Script=Latin}]/u.test(container.textContent ?? "")) {
        uncovered.push(`${text} → ${container.textContent}`);
      }
    }
    expect(uncovered).toEqual([]);
  });
});
