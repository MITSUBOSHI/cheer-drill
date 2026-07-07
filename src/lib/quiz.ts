import type { Category, Motion, QuizQuestion } from "@/types";

export const QUIZ_COUNT = 5;
export const CHOICES_COUNT = 4;

export function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * 出題対象カテゴリのモーションから最大QUIZ_COUNT問を生成する。
 * 誤答の選択肢は正解と同じカテゴリを優先し、足りない場合のみ他カテゴリから補う。
 */
export function generateQuestions(
  allMotions: Motion[],
  category: Category | "all"
): QuizQuestion[] {
  const pool =
    category === "all"
      ? allMotions
      : allMotions.filter((m) => m.category === category);
  const selected = shuffle(pool).slice(0, Math.min(QUIZ_COUNT, pool.length));

  return selected.map((correct) => {
    const sameCategory = shuffle(
      allMotions.filter(
        (m) => m.id !== correct.id && m.category === correct.category
      )
    );
    const otherCategories = shuffle(
      allMotions.filter(
        (m) => m.id !== correct.id && m.category !== correct.category
      )
    );
    const distractors = [...sameCategory, ...otherCategories].slice(
      0,
      CHOICES_COUNT - 1
    );
    return {
      correctMotion: correct,
      choices: shuffle([correct, ...distractors]),
    };
  });
}
