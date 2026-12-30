# チアドリル (CheerDrill)

キッズ向けチアリーディング練習アプリ。アームモーション・ステップ・ジャンプ・ターン・キックの基本テクニックを、お手本動画とチェックリストで楽しく学べます。

## 主な機能

- **モーション図鑑** — 26種のアームモーション、6種のステップ、5種のジャンプ、4種のターン、4種のキックを難易度別に掲載。各モーションにコツ・よくある間違い・練習ステップ・YouTubeお手本動画つき
- **ポイントチェックリスト** — 各モーションの練習ポイントをチェックして進捗を記録（localStorageに保存）。全部チェックすると一覧に⭐マスターバッジが表示される
- **クイズ** — カテゴリを選んで説明文からモーション名を当てる4択クイズ
- **ふりがなトグル** — 漢字・英語の技名・アルファベットにふりがなを表示する切り替え（設定は保存される）
- **BayStars / diana kids ページ** — 応援ダンス動画と共有パスコード付きコンテンツ（クライアント側の簡易表示制限・noindex。機密情報の保護用途ではありません）

## 開発

```bash
npm install
npm run dev        # 開発サーバー (http://localhost:3000)
```

### テスト・検証

```bash
npm test           # ユニットテスト (Vitest + Testing Library)
npm run test:e2e   # E2Eテスト (Playwright)
npm run lint       # ESLint
npm run build      # 本番ビルド
```

## 技術スタック

- [Next.js](https://nextjs.org) (App Router, 静的生成) + React + TypeScript
- Tailwind CSS v4
- Vitest / Playwright

## ディレクトリ構成

```
src/
  app/          # ページ (App Router)
  components/   # UIコンポーネント (Ruby=ふりがな, MotionDetail, QuizClient など)
  contexts/     # FuriganaContext (ふりがな表示設定)
  data/         # モーションデータ (arm-motions, steps, jumps, turns, kicks)
  lib/          # ロジック (quiz=クイズ生成, progress=進捗保存)
  types/        # 型定義
e2e/            # Playwright E2Eテスト
```

## メモ

- 漢字や英単語を追加したら `src/data/furigana.ts` の `furiganaDict` に読みを登録し、表示を `<Ruby>` で囲む。単独のアルファベットは大小文字・全角にも対応する。
- `furigana-coverage.test.tsx` は全技の表示用データ、`e2e/furigana.spec.ts` は全ページ・クイズ・共有ページの表示を検査する。辞書に一部の文字があるだけでは合格せず、実際にふりがなが付いていることを確認する。
