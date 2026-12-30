"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { Motion } from "@/types";
import { setChecklist, useChecklistState } from "@/lib/progress";
import { DifficultyBadge } from "./DifficultyBadge";
import { Ruby } from "./Ruby";
import { SafetyNotice } from "./SafetyNotice";
import { YouTubeEmbed } from "./YouTubeEmbed";

export function MotionDetail({
  motion,
  backHref,
  backLabel,
}: {
  motion: Motion;
  backHref: string;
  backLabel: string;
}) {
  const checklistState = useChecklistState();
  const stored = checklistState[motion.id];
  const checked = useMemo(
    () =>
      stored && stored.length === motion.tips.length
        ? stored
        : new Array<boolean>(motion.tips.length).fill(false),
    [stored, motion.tips.length]
  );

  const toggle = (index: number) => {
    const next = [...checked];
    next[index] = !next[index];
    setChecklist(motion.id, next);
  };

  const completedCount = checked.filter(Boolean).length;
  const allDone = completedCount === motion.tips.length;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <Link
        href={backHref}
        className="mb-6 inline-flex min-h-10 items-center gap-1 text-sm font-extrabold text-primary hover:underline"
      >
        ← <Ruby>{backLabel}</Ruby>
      </Link>

      <SafetyNotice category={motion.category} />

      <article className="overflow-hidden rounded-[2rem] border border-primary/10 bg-surface shadow-[0_12px_40px_rgba(80,50,70,0.08)]">
        <div className="bg-gradient-to-br from-primary-light/35 via-white to-secondary/10 p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-2 text-xs font-black tracking-widest text-primary">
            <span aria-hidden="true">📖</span> <Ruby>CHEER TECHNIQUE</Ruby>
          </div>
          <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-text sm:text-4xl">
              <Ruby>{motion.nameJa}</Ruby>
            </h1>
            <p className="mt-1 text-sm font-bold text-text-muted"><Ruby>{motion.nameEn}</Ruby></p>
          </div>
          <DifficultyBadge difficulty={motion.difficulty} />
          </div>
          <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-text sm:text-lg">
            <Ruby>{motion.description}</Ruby>
          </p>
        </div>

        <div className="p-5 sm:p-8">

        {/* お手本動画 */}
        {motion.youtubeVideoId && (
          <div className="mb-8">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-black text-text">
              <span aria-hidden="true">🎬</span> <Ruby>動きを動画で見よう</Ruby>
            </h2>
            <p className="mb-3 text-sm font-medium leading-6 text-text-muted">
              <Ruby>外部の参考動画です。手足の向きや呼び方が違う場合は、先生やチームの形を優先してください。</Ruby>
            </p>
            <YouTubeEmbed
              videoId={motion.youtubeVideoId}
              title={`$<Ruby>{motion.nameJa}</Ruby>の参考動画`}
              className="rounded-2xl ring-1 ring-black/5"
            />
          </div>
        )}

        {/* 練習のステップ */}
        <div className="mb-6 rounded-2xl bg-secondary/8 p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-text">
            <span aria-hidden="true">👣</span> <Ruby>やってみよう</Ruby>
          </h2>
          <ol className="space-y-2">
            {motion.practiceSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl bg-white p-3">
                <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-black text-white">
                  {i + 1}
                </span>
                <span className="text-sm font-medium leading-6 text-text">
                  <Ruby>{step}</Ruby>
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* よくある間違い */}
        <div className="mb-6 rounded-2xl bg-hard-bg/60 p-5">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-black text-text">
            <span aria-hidden="true">💡</span> <Ruby>ここに気をつけよう</Ruby>
          </h2>
          <ul className="space-y-2">
            {motion.commonMistakes.map((mistake, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-0.5 flex-shrink-0 text-hard">●</span>
                <span className="text-sm font-medium leading-6 text-text">
                  <Ruby>{mistake}</Ruby>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-primary/15 p-5">
          <h2 className="mb-1 flex items-center gap-2 text-xl font-black text-text">
            <span aria-hidden="true">⭐</span> <Ruby>できたかチェック</Ruby>
          </h2>
          <p className="mb-4 text-sm font-medium text-text-muted"><Ruby>できていたら、ポイントをタップしてね。</Ruby></p>
          <div className="mb-4 flex items-center gap-2">
            <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-300"
                style={{
                  width: `${(completedCount / motion.tips.length) * 100}%`,
                }}
              />
            </div>
            <span className="text-sm text-text-muted font-medium">
              {completedCount}/{motion.tips.length}
            </span>
          </div>
          <ul className="space-y-2">
            {motion.tips.map((tip, i) => (
              <li key={i}>
                <button
                  data-testid="tip-check"
                  onClick={() => toggle(i)}
                  className="flex min-h-12 w-full items-start gap-3 rounded-xl p-3 text-left transition-colors hover:bg-bg"
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                      checked[i]
                        ? "bg-primary border-primary text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {checked[i] && (
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </span>
                  <span
                    className={`text-sm font-medium leading-6 ${
                      checked[i] ? "line-through text-text-muted" : "text-text"
                    }`}
                  >
                    <Ruby>{tip}</Ruby>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {allDone && (
            <div className="mt-4 rounded-xl bg-easy-bg p-4 text-center">
              <p className="text-lg font-black text-green-800">
                すべてクリア！すごい！
              </p>
            </div>
          )}
        </div>
        </div>
      </article>
    </div>
  );
}
