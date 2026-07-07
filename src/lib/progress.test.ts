import { describe, it, expect, beforeEach } from "vitest";
import {
  loadChecklistState,
  setChecklist,
  isMastered,
  masteredIds,
  resetChecklistStoreForTests,
} from "./progress";
import type { Motion } from "@/types";

const motion = (id: string, tipsCount: number): Motion => ({
  id,
  slug: id,
  nameJa: id,
  nameEn: id,
  category: "arm-motion",
  difficulty: "easy",
  description: "",
  tips: new Array(tipsCount).fill("tip"),
  commonMistakes: [],
  practiceSteps: [],
});

beforeEach(() => {
  window.localStorage.clear();
  resetChecklistStoreForTests();
});

describe("progress storage", () => {
  it("保存したチェックリストを読み込める", () => {
    setChecklist("high-v", [true, false, true]);
    expect(loadChecklistState()["high-v"]).toEqual([true, false, true]);
  });

  it("複数モーションの状態を保持できる", () => {
    setChecklist("a", [true]);
    setChecklist("b", [false, true]);
    const state = loadChecklistState();
    expect(state["a"]).toEqual([true]);
    expect(state["b"]).toEqual([false, true]);
  });

  it("壊れたJSONが保存されていても空の状態を返す", () => {
    window.localStorage.setItem("cheer-drill:checklist", "{invalid json");
    expect(loadChecklistState()).toEqual({});
  });

  it("boolean[]以外の値は無視する", () => {
    window.localStorage.setItem(
      "cheer-drill:checklist",
      JSON.stringify({ a: [true, false], b: "bad", c: [1, 2] })
    );
    const state = loadChecklistState();
    expect(state["a"]).toEqual([true, false]);
    expect(state["b"]).toBeUndefined();
    expect(state["c"]).toBeUndefined();
  });

  it("setChecklistは既存の別モーションの記録を壊さない", () => {
    window.localStorage.setItem(
      "cheer-drill:checklist",
      JSON.stringify({ existing: [true, true] })
    );
    setChecklist("new-motion", [false, true]);
    const state = loadChecklistState();
    expect(state["existing"]).toEqual([true, true]);
    expect(state["new-motion"]).toEqual([false, true]);
  });
});

describe("isMastered", () => {
  it("全項目チェック済みならマスター", () => {
    const m = motion("m1", 3);
    expect(isMastered({ m1: [true, true, true] }, m)).toBe(true);
  });

  it("未チェック項目があればマスターではない", () => {
    const m = motion("m1", 3);
    expect(isMastered({ m1: [true, false, true] }, m)).toBe(false);
  });

  it("記録がなければマスターではない", () => {
    expect(isMastered({}, motion("m1", 3))).toBe(false);
  });

  it("tips数が変わって長さが合わない記録はマスター扱いしない", () => {
    const m = motion("m1", 4);
    expect(isMastered({ m1: [true, true, true] }, m)).toBe(false);
  });

  it("masteredIdsはマスター済みモーションのidだけを返す", () => {
    const m1 = motion("m1", 2);
    const m2 = motion("m2", 2);
    const state = { m1: [true, true], m2: [true, false] };
    expect(masteredIds(state, [m1, m2])).toEqual(new Set(["m1"]));
  });
});
