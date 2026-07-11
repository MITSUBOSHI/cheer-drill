import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FuriganaProvider } from "@/contexts/FuriganaContext";

export const metadata: Metadata = {
  title: "チアドリル - キッズ向けチアの技図鑑",
  description:
    "動画とやさしい解説でチアの技を調べられる、キッズ向けチアリーディング図鑑。アームモーション、ステップ、ジャンプ、ターン、キックを動きから探せます。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="antialiased">
      <body className="min-h-screen flex flex-col">
        <FuriganaProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </FuriganaProvider>
      </body>
    </html>
  );
}
