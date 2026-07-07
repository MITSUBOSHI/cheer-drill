"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { Motion } from "@/types";
import { setChecklist, useChecklistState } from "@/lib/progress";
import { DifficultyBadge } from "./DifficultyBadge";
import { Ruby } from "./Ruby";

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
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1 text-primary font-medium text-sm mb-6 hover:underline"
      >
        ← <Ruby>{backLabel}</Ruby>
      </Link>

      <div className="bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-6">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h1 className="text-2xl font-extrabold text-text">
              {motion.nameJa}
            </h1>
            <p className="text-sm text-text-muted">{motion.nameEn}</p>
          </div>
          <DifficultyBadge difficulty={motion.difficulty} />
        </div>

        <p className="text-text leading-relaxed mb-6">
          <Ruby>{motion.description}</Ruby>
        </p>

        {/* お手本動画 */}
        {motion.youtubeVideoId && (
          <div className="mb-6">
            <h2 className="font-bold text-lg text-text mb-3">
              <Ruby>お手本動画</Ruby>
            </h2>
            <div className="relative w-full pt-[56.25%] rounded-xl overflow-hidden bg-gray-100">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${motion.youtubeVideoId}`}
                title={`${motion.nameJa}の参考動画`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* 練習のステップ */}
        <div className="border-t border-gray-100 pt-4 mb-6">
          <h2 className="font-bold text-lg text-text mb-3">
            <Ruby>練習のステップ</Ruby>
          </h2>
          <ol className="space-y-2">
            {motion.practiceSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm text-text leading-relaxed">
                  <Ruby>{step}</Ruby>
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* よくある間違い */}
        <div className="border-t border-gray-100 pt-4 mb-6">
          <h2 className="font-bold text-lg text-text mb-3">
            <Ruby>よくある間違い</Ruby>
          </h2>
          <ul className="space-y-2">
            {motion.commonMistakes.map((mistake, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="flex-shrink-0 text-hard mt-0.5">✕</span>
                <span className="text-sm text-text leading-relaxed">
                  <Ruby>{mistake}</Ruby>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <h2 className="font-bold text-lg text-text mb-3">
            <Ruby>ポイントチェックリスト</Ruby>
          </h2>
          <div className="flex items-center gap-2 mb-4">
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
                  className="flex items-start gap-3 w-full text-left p-2 rounded-lg hover:bg-bg transition-colors"
                >
                  <span
                    className={`flex-shrink-0 w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center transition-colors ${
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
                    className={`text-sm leading-relaxed ${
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
            <div className="mt-4 p-3 bg-easy-bg rounded-xl text-center">
              <p className="text-green-800 font-bold">
                すべてクリア！すごい！
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
