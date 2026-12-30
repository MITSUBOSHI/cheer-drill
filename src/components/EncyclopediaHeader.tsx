import Link from "next/link";
import { Ruby } from "./Ruby";

export function EncyclopediaHeader({
  emoji,
  label,
  title,
  description,
  count,
}: {
  emoji: string;
  label: string;
  title: string;
  description: string;
  count: number;
}) {
  return (
    <div className="mb-7">
      <Link href="/" className="mb-5 inline-flex min-h-10 items-center gap-1 text-sm font-extrabold text-primary hover:underline">
        <span aria-hidden="true">←</span> <Ruby>図鑑のトップへ</Ruby>
      </Link>
      <div className="flex items-start gap-4 sm:items-center">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[1.4rem] bg-white text-4xl shadow-sm ring-1 ring-primary/10" aria-hidden="true">{emoji}</span>
        <div>
          <p className="text-xs font-black tracking-widest text-primary"><Ruby>{`${label}・${count}種類`}</Ruby></p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-text sm:text-4xl"><Ruby>{title}</Ruby></h1>
        </div>
      </div>
      <p className="mt-4 max-w-2xl font-medium leading-7 text-text-muted"><Ruby>{description}</Ruby></p>
    </div>
  );
}
