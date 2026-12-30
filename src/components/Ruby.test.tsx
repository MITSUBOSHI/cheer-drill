import { render } from "@testing-library/react";
import { Ruby } from "./Ruby";

const state = vi.hoisted(() => ({ furigana: true }));
vi.mock("@/contexts/FuriganaContext", () => ({
  useFurigana: () => state,
}));

beforeEach(() => { state.furigana = true; });

function readings(text: string) {
  const { container } = render(<Ruby>{text}</Ruby>);
  return [...container.querySelectorAll("ruby")].map((ruby) => {
    const reading = ruby.querySelector("rt")!.textContent;
    const base = ruby.cloneNode(true) as HTMLElement;
    base.querySelectorAll("rt, rp").forEach((node) => node.remove());
    return [base.textContent, reading];
  });
}

it("uses word readings and keeps okurigana outside ruby", () => {
  expect(readings("右方向に上げる。不安定なつま先立ち" )).toEqual([
    ["右方向", "みぎほうこう"], ["上", "あ"],
    ["不安定", "ふあんてい"], ["先立", "さきだ"],
  ]);
});

it("reads English words, abbreviations and accented technique names", () => {
  expect(readings("BayStars DeNA diana kids Chaîné Piqué Passé L-Motion (Right Up)" )).toEqual([
    ["BayStars", "べいすたーず"], ["DeNA", "でぃーえぬえー"],
    ["diana", "でぃあーな"], ["kids", "きっず"], ["Chaîné", "しぇね"],
    ["Piqué", "ぴけ"], ["Passé", "ぱっせ"], ["L", "える"],
    ["Motion", "もーしょん"], ["Right", "らいと"], ["Up", "あっぷ"],
  ]);
});

it("handles lowercase and full-width letters without changing the original text", () => {
  expect(readings("Cジャンプ Ｖの字 ｂａｙｓｔａｒｓ on" )).toEqual([
    ["C", "しー"], ["Ｖ", "ぶい"], ["字", "じ"],
    ["ｂａｙｓｔａｒｓ", "べいすたーず"], ["on", "おん"],
  ]);
});

it("does not apply partial word or letter readings inside unknown words", () => {
  expect(readings("Unknown Action Highlighter" )).toEqual([]);
});

it("leaves kana, numbers and punctuation unchanged", () => {
  const { container } = render(<Ruby>ひらがな カタカナ 123！</Ruby>);
  expect(container.textContent).toBe("ひらがな カタカナ 123！");
  expect(container.querySelector("ruby")).toBeNull();
});

it("removes all readings when turned off", () => {
  const text = "右手をVの字に上げる High V";
  const { container, rerender } = render(<Ruby>{text}</Ruby>);
  expect(container.querySelector("rt")).not.toBeNull();
  state.furigana = false;
  rerender(<Ruby>{text}</Ruby>);
  expect(container.textContent).toBe(text);
  expect(container.querySelector("ruby")).toBeNull();
});
