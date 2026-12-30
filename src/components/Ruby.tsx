"use client";

import { useFurigana } from "@/contexts/FuriganaContext";
import type { ReactNode } from "react";
import { furiganaDict } from "@/data/furigana";

const KANJI_RE = /[\u4e00-\u9fff]+/;

/**
 * マッチした文字列を漢字/非漢字に分割し、漢字部分にのみrubyを付与する。
 * 送りがなは非漢字としてそのまま表示される。
 *
 * 例: matchText="曲がっ", reading="まがっ"
 *   → segments: ["曲"(kanji), "がっ"(other)]
 *   → regex: /^(.+)がっ$/ で reading をマッチ → "曲" に "ま" のruby
 */
function renderMatch(matchText: string, reading: string, keyBase: number): ReactNode[] {
  // 漢字のみの語句と英単語は、まとまりごとにrubyを付ける。
  if (/^[\u4e00-\u9fff]+$/.test(matchText) || !KANJI_RE.test(matchText)) {
    return [
      <ruby key={keyBase}>
        {matchText}
        <rp>(</rp>
        <rt>{reading}</rt>
        <rp>)</rp>
      </ruby>,
    ];
  }

  // 漢字と非漢字の交互セグメントに分割
  const segments: { text: string; isKanji: boolean }[] = [];
  let remaining = matchText;
  while (remaining.length > 0) {
    const kanjiMatch = KANJI_RE.exec(remaining);
    if (!kanjiMatch) {
      segments.push({ text: remaining, isKanji: false });
      break;
    }
    if (kanjiMatch.index > 0) {
      segments.push({ text: remaining.slice(0, kanjiMatch.index), isKanji: false });
    }
    segments.push({ text: kanjiMatch[0], isKanji: true });
    remaining = remaining.slice(kanjiMatch.index + kanjiMatch[0].length);
  }

  // 非漢字セグメントをアンカーにしてreadingを分割するregexを構築
  const regexParts: string[] = [];
  for (const seg of segments) {
    if (seg.isKanji) {
      regexParts.push("(.+?)");
    } else {
      regexParts.push(seg.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    }
  }
  // 最後の漢字キャプチャを貪欲に
  const regexStr = regexParts.join("").replace(/\(\.\+\?\)(?=[^(]*$)/, "(.+)");
  const readingMatch = new RegExp("^" + regexStr + "$").exec(reading);

  if (!readingMatch) {
    // フォールバック: 全体をrubyにする
    return [
      <ruby key={keyBase}>
        {matchText}
        <rp>(</rp>
        <rt>{reading}</rt>
        <rp>)</rp>
      </ruby>,
    ];
  }

  let captureIdx = 1;
  return segments.map((seg, i) => {
    if (seg.isKanji) {
      const r = readingMatch[captureIdx++];
      return (
        <ruby key={`${keyBase}-${i}`}>
          {seg.text}
          <rp>(</rp>
          <rt>{r}</rt>
          <rp>)</rp>
        </ruby>
      );
    }
    return <span key={`${keyBase}-${i}`}>{seg.text}</span>;
  });
}

function applyFurigana(text: string): ReactNode[] {
  type Match = { start: number; end: number; matchText: string; reading: string };
  const matches: Match[] = [];

  const normalized = text.replace(/[Ａ-Ｚａ-ｚ]/g, (letter) =>
    String.fromCharCode(letter.charCodeAt(0) - 0xfee0),
  ).toLowerCase();

  for (const [word, reading] of furiganaDict) {
    let idx = 0;
    while ((idx = normalized.indexOf(word.toLowerCase(), idx)) !== -1) {
      const end = idx + word.length;
      const latin = /\p{Script=Latin}/u;
      if (
        (latin.test(word[0]) && latin.test(normalized[idx - 1] ?? "")) ||
        (latin.test(word.at(-1) ?? "") && latin.test(normalized[end] ?? ""))
      ) {
        idx = end;
        continue;
      }
      matches.push({
        start: idx,
        end: idx + word.length,
        matchText: text.slice(idx, end),
        reading,
      });
      idx += word.length;
    }
  }

  matches.sort((a, b) => a.start - b.start || b.end - a.end);

  const filtered: Match[] = [];
  let lastEnd = 0;
  for (const m of matches) {
    if (m.start >= lastEnd) {
      filtered.push(m);
      lastEnd = m.end;
    }
  }

  const result: ReactNode[] = [];
  let pos = 0;
  let keyIdx = 0;
  for (const m of filtered) {
    if (m.start > pos) {
      result.push(<span key={keyIdx++}>{text.slice(pos, m.start)}</span>);
    }
    result.push(...renderMatch(m.matchText, m.reading, keyIdx));
    keyIdx += 10;
    pos = m.end;
  }
  if (pos < text.length) {
    result.push(<span key={keyIdx}>{text.slice(pos)}</span>);
  }

  return result;
}

export function Ruby({ children }: { children: string }) {
  const { furigana } = useFurigana();

  if (!furigana) {
    return <>{children}</>;
  }

  return <>{applyFurigana(children)}</>;
}
