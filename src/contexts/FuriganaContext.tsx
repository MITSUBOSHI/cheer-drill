"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const STORAGE_KEY = "cheer-drill:furigana";

let cache: boolean | null = null;
const listeners = new Set<() => void>();

function readStoredValue(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

function getSnapshot(): boolean {
  if (cache === null) cache = readStoredValue();
  return cache;
}

// サーバーでは常にOFFでレンダリングし、hydration後に保存値を反映する
function getServerSnapshot(): boolean {
  return false;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function toggle(): void {
  cache = !getSnapshot();
  try {
    window.localStorage.setItem(STORAGE_KEY, cache ? "on" : "off");
  } catch {
    // 保存できなくてもトグル自体は機能させる
  }
  listeners.forEach((l) => l());
}

const FuriganaContext = createContext<{
  furigana: boolean;
  toggle: () => void;
}>({
  furigana: false,
  toggle: () => {},
});

export function FuriganaProvider({ children }: { children: ReactNode }) {
  const furigana = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <FuriganaContext.Provider value={{ furigana, toggle }}>
      {children}
    </FuriganaContext.Provider>
  );
}

export function useFurigana() {
  return useContext(FuriganaContext);
}
