import Link from "next/link";
import { Ruby } from "./Ruby";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-primary/10 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:text-left">
        <Link href="/" className="flex items-center gap-2 font-black text-text">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white" aria-hidden="true">📣</span>
          チアドリル <span className="text-xs text-primary"><Ruby>わざの図鑑</Ruby></span>
        </Link>
        <p className="text-xs font-medium text-text-muted">&copy; 2026 <Ruby>CheerDrill</Ruby></p>
      </div>
    </footer>
  );
}
