"use client";

import { useState } from "react";
import { Ruby } from "@/components/Ruby";

const PROMISES = [
  { letter: "デ", text: "出会いにありがとう" },
  { letter: "イ", text: "いつも元気いっぱい" },
  { letter: "ア", text: "明るく笑顔で" },
  { letter: "ナ", text: "仲間を思いやる" },
];

const WING_VIDEOS = [
  { label: "ファースト振り", src: "wing-first.mp4", isFirstClass: true },
  { label: "セカンド振り", src: "wing-second.mp4", isFirstClass: false },
  { label: "ショート振り", src: "wing-short.mp4", isFirstClass: false },
  {
    label: "サード・ユース・スター振り",
    src: "wing-third-youth-star.mp4",
    isFirstClass: false,
  },
];

const ATSUKI_HOSHI_VIDEOS = [
  {
    label: "ファースト・セカンド振り",
    src: "atsuki-hoshi-first-second.mp4",
    isFirstClass: true,
  },
  {
    label: "ショート・サード・ユース・スター振り",
    src: "atsuki-hoshi-short-third-youth-star.mp4",
    isFirstClass: false,
  },
];

const LYRICS = `走り出せ　心のままに
迷いを越えて　光を探せ
昨日の涙は　未来の地図になる
限界を決めるのは　誰でもなく自分さ
不安を抱きしめて　また一歩踏み出そう
仲間がいるから　恐れずに進める

胸の奥で　燃える想い
声を合わせ　響かせよう

Wing！！今広げて
昨日の自分を飛び越えていこう
信じた夢が　空に描かれる
仲間と共に　羽ばたく未来へ
更新していく　最高の自分を`;

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

const PASSWORD_HASH =
  "adfefe958574ae9a0be51524c0b2c275b76d034b31b01ef4febbea32d6a095c9";

export default function DianaKidsPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [showAllClasses, setShowAllClasses] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const hashed = await hashPassword(input);
    if (hashed === PASSWORD_HASH) {
      setAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  const assetPrefix =
    process.env.NODE_ENV === "production" ? "/cheer-drill" : "";

  if (!authenticated) {
    return (
      <div className="max-w-sm mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-text mb-6">
          <Ruby>diana kids</Ruby>
        </h1>
        <p className="text-text-muted mb-6 text-sm">
          <Ruby>このページは共有パスコードで表示を制限しています。パスコードを入力してください。</Ruby>
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            name="passcode"
            autoComplete="current-password"
            aria-label="パスコード"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="パスワード"
            className="w-full px-4 py-2.5 rounded-xl border border-primary-light/30 text-center text-text focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {error && (
            <p className="text-red-500 text-sm"><Ruby>パスワードが違います</Ruby></p>
          )}
          <button
            type="submit"
            className="w-full bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-dark transition-colors"
          >
            <Ruby>入る</Ruby>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold text-text mb-8">
        <Ruby>diana kids</Ruby>
      </h1>

      {/* 4つのお約束 */}
      <section className="bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-6 mb-8">
        <h2 className="font-bold text-lg text-text mb-4">
          <Ruby>diana kids 4つのお約束</Ruby>
        </h2>
        <ul className="space-y-3">
          {PROMISES.map((p) => (
            <li key={p.letter} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 bg-primary text-white font-extrabold rounded-full flex items-center justify-center text-sm">
                {p.letter}
              </span>
              <span className="text-text pt-1">
                <Ruby>{p.text}</Ruby>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* テーマソング */}
      <section className="bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-6">
        <h2 className="font-bold text-lg text-text mb-1">
          <Ruby>2026年チアスクールテーマソング</Ruby>
        </h2>
        <h3 className="font-bold text-text mb-4">
          <Ruby>【Wing　歌詞】</Ruby>
        </h3>
        <audio
          controls
          className="w-full mb-4"
          src={`${assetPrefix}/2026-wing.mp3`}
        >
          <Ruby>お使いのブラウザは音声再生に対応していません。</Ruby>
        </audio>
        <div className="text-text leading-loose whitespace-pre-line">
          <Ruby>{LYRICS}</Ruby>
        </div>
      </section>

      {/* ポンダンス */}
      <section className="bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-6 mt-8">
        <h2 className="font-bold text-lg text-text mb-4">
          ポンダンス
        </h2>
        <audio
          controls
          className="w-full"
          src={`${assetPrefix}/pom-dance.mp3`}
        >
          <Ruby>お使いのブラウザは音声再生に対応していません。</Ruby>
        </audio>
      </section>

      {/* クラス表示切替 */}
      <div className="mt-8 flex justify-end">
        <label className="flex items-center gap-2 cursor-pointer text-sm text-text-muted select-none">
          <input
            type="checkbox"
            checked={showAllClasses}
            onChange={(e) => setShowAllClasses(e.target.checked)}
            className="w-4 h-4 accent-primary"
          />
          <Ruby>他のクラスの動画も表示する</Ruby>
        </label>
      </div>

      {/* テーマソング「Wing」振付けお手本動画 */}
      <section className="bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-6 mt-3">
        <h2 className="font-bold text-lg text-text mb-1">
          <Ruby>テーマソング「Wing」振付けお手本動画</Ruby>
        </h2>
        <p className="text-text-muted text-sm mb-4">
          <Ruby>クラスごとの振付けを確認できます</Ruby>
        </p>
        <div className="space-y-5">
          {WING_VIDEOS.filter((v) => showAllClasses || v.isFirstClass).map((v) => (
            <div key={v.src}>
              <h3 className="font-bold text-text mb-2 text-sm">
                <Ruby>{v.label}</Ruby>
              </h3>
              <video
                controls
                preload="none"
                playsInline
                className="w-full rounded-lg bg-black"
                src={`${assetPrefix}/videos/${v.src}`}
              >
                <Ruby>お使いのブラウザは動画再生に対応していません。</Ruby>
              </video>
            </div>
          ))}
        </div>
      </section>

      {/* 球団歌「熱き星たちよ」振付けお手本動画 */}
      <section className="bg-surface rounded-2xl shadow-sm border border-primary-light/30 p-6 mt-8">
        <h2 className="font-bold text-lg text-text mb-1">
          <Ruby>球団歌「熱き星たちよ」振付けお手本動画</Ruby>
        </h2>
        <p className="text-text-muted text-sm mb-4">
          <Ruby>クラスごとの振付けを確認できます</Ruby>
        </p>
        <div className="space-y-5">
          {ATSUKI_HOSHI_VIDEOS.filter(
            (v) => showAllClasses || v.isFirstClass,
          ).map((v) => (
            <div key={v.src}>
              <h3 className="font-bold text-text mb-2 text-sm">
                <Ruby>{v.label}</Ruby>
              </h3>
              <video
                controls
                preload="none"
                playsInline
                className="w-full rounded-lg bg-black"
                src={`${assetPrefix}/videos/${v.src}`}
              >
                <Ruby>お使いのブラウザは動画再生に対応していません。</Ruby>
              </video>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
