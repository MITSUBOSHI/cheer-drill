import Link from "next/link";
import type { Category } from "@/types";
import { allMotions, categories } from "@/data/categories";
import { Ruby } from "@/components/Ruby";

const cardExtras: Record<Category, { description: string; color: string }> = {
  "arm-motion": {
    description: "ハイブイやタッチダウンなど、きれいなポーズを見つけよう。",
    color: "coral",
  },
  step: {
    description: "足を動かして、音楽にぴったり合うステップを見つけよう。",
    color: "blue",
  },
  jump: {
    description: "トゥタッチやCジャンプなど、空中で決める技を見つけよう。",
    color: "yellow",
  },
  turn: {
    description: "シェネやピルエットなど、きれいに回る技を見つけよう。",
    color: "purple",
  },
  kick: {
    description: "フロントキックなど、元気よく足を上げる技を見つけよう。",
    color: "mint",
  },
};

const categoryCards = categories.map((category) => ({
  href: `/${category.path}`,
  emoji: category.emoji,
  eyebrow: category.label,
  title: category.title,
  count: category.motions.length,
  ...cardExtras[category.id],
}));

export default function Home() {
  return (
    <div>
      <section className="hero-grid overflow-hidden px-4 pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-bold text-primary shadow-sm">
              <span aria-hidden="true">📖</span>
              <Ruby>{`チアの技が${allMotions.length}種類！`}</Ruby>
            </div>
            <h1 className="text-balance text-4xl font-black leading-[1.15] tracking-tight text-text sm:text-6xl">
              みんなでチアドリル!
            </h1>
            <p className="mt-5 max-w-xl text-lg font-medium leading-8 text-text-muted sm:text-xl">
              <Ruby>見たい技をえらんで、動画やコツを見てみよう。名前がわからなくても、動きから探せるよ！</Ruby>
            </p>
            <a
              href="#categories"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 font-extrabold text-white shadow-[0_6px_0_var(--color-primary-dark)] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
            >
              <Ruby>技をさがす</Ruby>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
            <div className="absolute -left-5 top-10 h-20 w-20 rounded-full bg-accent/50 blur-sm" />
            <div className="absolute -right-6 bottom-8 h-28 w-28 rounded-full bg-secondary/15 blur-sm" />
            <div className="relative rotate-2 rounded-[2.5rem] border-4 border-white bg-white p-5 shadow-[0_20px_60px_rgba(87,57,80,0.16)]">
              <div className="rounded-[1.8rem] bg-gradient-to-br from-primary-light/40 via-bg to-secondary/10 px-6 py-8 text-center">
                <div className="text-8xl drop-shadow-sm">📣</div>
                <p className="mt-4 text-sm font-black tracking-[0.18em] text-primary"><Ruby>CHEER ENCYCLOPEDIA</Ruby></p>
                <div className="mt-5 flex justify-center gap-2">
                  {categories.map((category) => (
                    <span key={category.id} className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-xl shadow-sm">{category.emoji}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:py-16">
        <div className="mb-8 sm:flex sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-black tracking-widest text-primary"><Ruby>どんな動きをする？</Ruby></p>
            <h2 className="text-3xl font-black tracking-tight text-text sm:text-4xl">
              <Ruby>動きから技をさがそう</Ruby>
            </h2>
          </div>
          <p className="mt-3 text-sm font-medium text-text-muted sm:mt-0">
            <Ruby>{`ぜんぶで${allMotions.length}種類の技を収録`}</Ruby>
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {categoryCards.map((category, index) => (
            <Link
              key={category.href}
              href={category.href}
              className={`category-card category-${category.color} group rounded-[1.75rem] border p-5 transition-all hover:-translate-y-1 hover:shadow-lg ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-3xl shadow-sm transition-transform group-hover:rotate-6 group-hover:scale-105" aria-hidden="true">
                  {category.emoji}
                </span>
                <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-extrabold text-text-muted">
                  <Ruby>{`${category.count}種類`}</Ruby>
                </span>
              </div>
              <p className="mt-5 text-xs font-black tracking-wider text-text-muted"><Ruby>{category.eyebrow}</Ruby></p>
              <h2 className="mt-1 text-xl font-black text-text"><Ruby>{category.title}</Ruby></h2>
              <p className="mt-2 text-sm font-medium leading-6 text-text-muted">
                <Ruby>{category.description}</Ruby>
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-extrabold text-primary">
                <Ruby>図鑑を見る</Ruby> <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-[2rem] bg-text px-6 py-7 text-white sm:flex-row sm:px-9">
          <div className="flex items-center gap-4">
            <span className="text-4xl" aria-hidden="true">🎯</span>
            <div>
              <h2 className="text-xl font-black"><Ruby>名前をおぼえたかな？</Ruby></h2>
              <p className="mt-1 text-sm font-medium text-white/70"><Ruby>図鑑を見たあとは、4択クイズにチャレンジ！</Ruby></p>
            </div>
          </div>
          <Link href="/quiz" className="min-h-12 w-full rounded-full bg-accent px-6 py-3 text-center font-extrabold text-text transition-transform hover:scale-105 sm:w-auto">
            <Ruby>クイズをやってみる</Ruby>
          </Link>
        </div>
      </section>
    </div>
  );
}
