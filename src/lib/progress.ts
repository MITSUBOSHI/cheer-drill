"use client";

import { useSyncExternalStore } from "react";
import type { ChecklistState, Motion } from "@/types";

const STORAGE_KEY = "cheer-drill:checklist";
const SERVER_SNAPSHOT: ChecklistState = {};

let cache: ChecklistState | null = null;
const listeners = new Set<() => void>();

/**
 * localStorageから全モーションのチェックリスト状態を読み込む。
 * SSR中や壊れたデータの場合は空の状態を返す。
 */
export function loadChecklistState(): ChecklistState {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    const state: ChecklistState = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (Array.isArray(value) && value.every((v) => typeof v === "boolean")) {
        state[id] = value;
      }
    }
    return state;
  } catch {
    return {};
  }
}

function getSnapshot(): ChecklistState {
  if (cache === null) cache = loadChecklistState();
  return cache;
}

function getServerSnapshot(): ChecklistState {
  return SERVER_SNAPSHOT;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** チェックリストを更新して保存し、購読中のコンポーネントに通知する */
export function setChecklist(motionId: string, checked: boolean[]): void {
  cache = { ...getSnapshot(), [motionId]: checked };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // ストレージが使えない環境ではメモリ上の状態のみ更新する
  }
  listeners.forEach((l) => l());
}

/** テスト専用: モジュール内キャッシュを破棄する */
export function resetChecklistStoreForTests(): void {
  cache = null;
}

/** チェックリスト状態を購読するhook（hydration安全） */
export function useChecklistState(): ChecklistState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** チェックリストが全項目チェック済みならマスター扱い */
export function isMastered(state: ChecklistState, motion: Motion): boolean {
  const checked = state[motion.id];
  return (
    Array.isArray(checked) &&
    checked.length === motion.tips.length &&
    checked.length > 0 &&
    checked.every(Boolean)
  );
}

export function masteredIds(state: ChecklistState, motions: Motion[]): Set<string> {
  return new Set(motions.filter((m) => isMastered(state, m)).map((m) => m.id));
}
