"use client";

import { useState, useCallback } from "react";
import { clsx } from "clsx";
import type { Category, Motion, QuizQuestion } from "@/types";
import { armMotions } from "@/data/arm-motions";
import { steps } from "@/data/steps";
import { jumps } from "@/data/jumps";
import { turns } from "@/data/turns";
import { kicks } from "@/data/kicks";
import { generateQuestions, QUIZ_COUNT } from "@/lib/quiz";
import { Ruby } from "./Ruby";

const allMotions: Motion[] = [
  ...armMotions,
  ...steps,
  ...jumps,
  ...turns,
  ...kicks,
];

type QuizCategory = Category | "all";

const CATEGORY_OPTIONS: {
  key: QuizCategory;
  label: string;
  emoji: string;
}[] = [
  { key: "all", label: "すべて", emoji: "🌈" },
  { key: "arm-motion", label: "アームモーション", emoji: "💪" },
  { key: "step", label: "ステップ", emoji: "👟" },
  { key: "jump", label: "ジャンプ", emoji: "🦘" },
  { key: "turn", label: "ターン", emoji: "🌀" },
  { key: "kick", label: "キック", emoji: "🦵" },
];

function countFor(key: QuizCategory): number {
  const pool =
    key === "all" ? allMotions : allMotions.filter((m) => m.category === key);
  return Math.min(QUIZ_COUNT, pool.length);
}

export function QuizClient() {
  const [category, setCategory] = useState<QuizCategory | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const start = useCallback((key: QuizCategory) => {
    setCategory(key);
    setQuestions(generateQuestions(allMotions, key));
    setCurrentIndex(0);
    setScore(0);
    setSelected(null);
    setIsFinished(false);
  }, []);

  const backToSelect = () => setCategory(null);

  const total = questions.length;
  const current = questions[currentIndex];

  const handleSelect = useCallback(
    (motionId: string) => {
      if (selected || !current) return;
      setSelected(motionId);

      const isCorrect = motionId === current.correctMotion.id;
      if (isCorrect) setScore((s) => s + 1);

      setTimeout(() => {
        if (currentIndex + 1 >= total) {
          setIsFinished(true);
        } else {
          setCurrentIndex((i) => i + 1);
          setSelected(null);
        }
      }, 1000);
    },
    [selected, current, currentIndex, total]
  );

  // カテゴリ選択画面
  if (category === null) {
    return (
      <div className="bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-6">
        <h2 className="text-lg font-bold text-text mb-1 text-center">
          <Ruby>どのクイズに挑戦する？</Ruby>
        </h2>
        <p className="text-sm text-text-muted mb-5 text-center">
          <Ruby>カテゴリをえらんでスタート！</Ruby>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CATEGORY_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              onClick={() => start(opt.key)}
              className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 text-left font-medium hover:border-primary hover:bg-primary-light/10 transition-all"
            >
              <span className="text-2xl">{opt.emoji}</span>
              <span>
                <span className="block text-sm font-bold text-text">
                  {opt.label}
                </span>
                <span className="block text-xs text-text-muted mt-0.5">
                  <Ruby>{`全${countFor(opt.key)}問`}</Ruby>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const categoryLabel =
    CATEGORY_OPTIONS.find((o) => o.key === category)?.label ?? "";

  if (isFinished) {
    const percentage = Math.round((score / total) * 100);
    return (
      <div className="bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-8 text-center">
        <div className="text-5xl mb-4">
          {percentage >= 80 ? "🎉" : percentage >= 60 ? "👏" : "💪"}
        </div>
        <h2 className="text-2xl font-extrabold text-text mb-2">
          <Ruby>結果発表!</Ruby>
        </h2>
        <p className="text-sm text-text-muted mb-1">{categoryLabel}クイズ</p>
        <p className="text-4xl font-extrabold text-primary mb-2">
          {score} / {total}
        </p>
        <p className="text-text-muted mb-6">
          {percentage >= 80 ? (
            <Ruby>すごい！よく覚えてるね！</Ruby>
          ) : percentage >= 60 ? (
            <Ruby>がんばったね！もう少し練習しよう！</Ruby>
          ) : (
            <Ruby>もっと練習してまたチャレンジしよう！</Ruby>
          )}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => start(category)}
            className="bg-primary text-white font-bold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
          >
            もう一回チャレンジ！
          </button>
          <button
            onClick={backToSelect}
            className="bg-white text-primary font-bold px-6 py-3 rounded-full border-2 border-primary hover:bg-primary-light/10 transition-colors"
          >
            カテゴリをえらびなおす
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-text-muted">
          <Ruby>{`${categoryLabel}: 第 ${currentIndex + 1} 問 / ${total}`}</Ruby>
        </span>
        <span className="text-sm font-bold text-primary">スコア: {score}</span>
      </div>

      <div className="mb-2 bg-gray-100 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-primary h-full rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
        />
      </div>

      <div className="py-6 text-center">
        <p className="text-text-muted text-sm mb-2">
          <Ruby>この説明のモーションは？</Ruby>
        </p>
        <p className="text-lg font-bold text-text leading-relaxed">
          「<Ruby>{current.correctMotion.description}</Ruby>」
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {current.choices.map((choice) => {
          const isCorrectChoice = choice.id === current.correctMotion.id;
          const isSelected = selected === choice.id;

          return (
            <button
              key={choice.id}
              data-testid="quiz-choice"
              onClick={() => handleSelect(choice.id)}
              disabled={!!selected}
              className={clsx(
                "p-4 rounded-xl border-2 text-left transition-all font-medium",
                !selected &&
                  "border-gray-200 hover:border-primary hover:bg-primary-light/10",
                selected && isCorrectChoice && "border-easy bg-easy-bg",
                selected &&
                  isSelected &&
                  !isCorrectChoice &&
                  "border-hard bg-hard-bg",
                selected &&
                  !isSelected &&
                  !isCorrectChoice &&
                  "border-gray-100 opacity-50"
              )}
            >
              <span className="block text-sm">{choice.nameJa}</span>
              <span className="block text-xs text-text-muted mt-0.5">
                {choice.nameEn}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 text-center">
        <button
          onClick={backToSelect}
          className="text-xs text-text-muted hover:text-primary hover:underline transition-colors"
        >
          ← カテゴリをえらびなおす
        </button>
      </div>
    </div>
  );
}
