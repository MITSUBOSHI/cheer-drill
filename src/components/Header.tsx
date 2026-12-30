"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ruby } from "./Ruby";
import { useFurigana } from "@/contexts/FuriganaContext";

const navItems = [
  { href: "/arm-motions", label: "うで", emoji: "🙌" },
  { href: "/steps", label: "ステップ", emoji: "👟" },
  { href: "/jumps", label: "ジャンプ", emoji: "✨" },
  { href: "/turns", label: "ターン", emoji: "🌀" },
  { href: "/kicks", label: "キック", emoji: "⚡" },
  { href: "/quiz", label: "クイズ", emoji: "🎯" },
  { href: "/baystars", label: "BayStars", emoji: "⚾" },
];

export function Header() {
  const { furigana, toggle } = useFurigana();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-white/95 shadow-[0_2px_18px_rgba(80,50,70,0.06)] backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-xl text-white shadow-sm" aria-hidden="true">📣</span>
          <span>
            <span className="block text-lg font-black leading-none tracking-tight text-text">チアドリル</span>
            <span className="mt-1 block text-[9px] font-black tracking-[0.16em] text-primary"><Ruby>わざの図鑑</Ruby></span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="メインメニュー">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-sm font-bold transition-colors ${active ? "bg-primary text-white" : "text-text-muted hover:bg-primary-light/20 hover:text-primary"}`}
              >
                <span className="mr-1" aria-hidden="true">{item.emoji}</span><Ruby>{item.label}</Ruby>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={`ふりがな ${furigana ? "ON" : "OFF"}`}
            aria-pressed={furigana}
            className={`min-h-10 rounded-full px-3 text-xs font-extrabold transition-colors ${furigana ? "bg-accent text-text" : "border border-gray-200 bg-white text-text-muted hover:border-primary"}`}
          >
            ふりがな <span className="ml-0.5"><Ruby>{furigana ? "ON" : "OFF"}</Ruby></span>
          </button>
          <button
            onClick={() => setMenuOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-white lg:hidden"
            aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={menuOpen}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              {menuOpen ? <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="grid grid-cols-2 gap-2 border-t border-primary/10 bg-bg p-4 lg:hidden" aria-label="スマートフォンメニュー">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-extrabold text-text shadow-sm"
            >
              <span aria-hidden="true">{item.emoji}</span><Ruby>{item.label}</Ruby>
            </Link>
          ))}
          <Link href="/diana-kids" onClick={() => setMenuOpen(false)} className="col-span-2 min-h-12 rounded-2xl bg-secondary/10 px-4 py-3 text-center text-sm font-extrabold text-secondary-dark">
            🔐 <Ruby>diana kids 共有ページ</Ruby>
          </Link>
        </nav>
      )}
    </header>
  );
}
