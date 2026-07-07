import { describe, it, expect } from "vitest";
import { generateQuestions, QUIZ_COUNT, CHOICES_COUNT } from "./quiz";
import { armMotions } from "@/data/arm-motions";
import { steps } from "@/data/steps";
import { jumps } from "@/data/jumps";
import { turns } from "@/data/turns";
import { kicks } from "@/data/kicks";
import type { Motion } from "@/types";

const allMotions: Motion[] = [
  ...armMotions,
  ...steps,
  ...jumps,
  ...turns,
  ...kicks,
];

describe("generateQuestions", () => {
  it("「すべて」では最大QUIZ_COUNT問を生成する", () => {
    const questions = generateQuestions(allMotions, "all");
    expect(questions).toHaveLength(QUIZ_COUNT);
  });

  it("各問題はCHOICES_COUNT個の重複しない選択肢を持ち、正解を含む", () => {
    const questions = generateQuestions(allMotions, "all");
    for (const q of questions) {
      expect(q.choices).toHaveLength(CHOICES_COUNT);
      const ids = q.choices.map((c) => c.id);
      expect(new Set(ids).size).toBe(CHOICES_COUNT);
      expect(ids).toContain(q.correctMotion.id);
    }
  });

  it("カテゴリ指定時は正解がすべてそのカテゴリから出題される", () => {
    const questions = generateQuestions(allMotions, "jump");
    expect(questions.length).toBeGreaterThan(0);
    for (const q of questions) {
      expect(q.correctMotion.category).toBe("jump");
    }
  });

  it("モーション数がQUIZ_COUNT未満のカテゴリでは全モーションを出題する", () => {
    const questions = generateQuestions(allMotions, "turn");
    expect(questions).toHaveLength(turns.length);
    const correctIds = questions.map((q) => q.correctMotion.id).sort();
    expect(correctIds).toEqual(turns.map((t) => t.id).sort());
  });

  it("同カテゴリに十分なモーションがあれば誤答も同カテゴリから選ばれる", () => {
    const questions = generateQuestions(allMotions, "arm-motion");
    for (const q of questions) {
      for (const choice of q.choices) {
        expect(choice.category).toBe("arm-motion");
      }
    }
  });

  it("同一問題内で同じモーションが正解と誤答に重複しない", () => {
    for (let i = 0; i < 10; i++) {
      const questions = generateQuestions(allMotions, "all");
      for (const q of questions) {
        const distractors = q.choices.filter(
          (c) => c.id !== q.correctMotion.id
        );
        expect(distractors).toHaveLength(CHOICES_COUNT - 1);
      }
    }
  });
});
