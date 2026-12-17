// 맛 6축 (기획서 §7). 하나라도 비면 그리지 않는다 — 빈 축을 0으로 그리면 거짓말이 된다.
import type { TasteAxis, TasteProfile, TasteReference } from "@/types";

export const AXES: { key: TasteAxis; label: string }[] = [
  { key: "sweet", label: "단맛" },
  { key: "carbonation", label: "탄산감" },
  { key: "acidity", label: "산미" },
  { key: "body", label: "바디감" },
  { key: "aroma", label: "향" },
  { key: "finish", label: "목넘김" }
];

export const filledCount = (t: TasteProfile) => AXES.filter(a => typeof t[a.key] === "number").length;
export const canDraw = (t: TasteProfile) => filledCount(t) === AXES.length;

/** 점수에서 스타일 말 만들기 */
export function styleLabel(t: TasteProfile) {
  const v = (k: TasteAxis) => t[k] ?? 0;
  const out = [
    ...(v("carbonation") >= 4 && v("sweet") <= 2 ? ["청량·드라이"] : []),
    ...(v("sweet") >= 4 && v("body") >= 4 ? ["달콤·묵직"] : []),
    ...(v("acidity") >= 4 ? ["산뜻한"] : []),
    ...(v("body") <= 2 && v("finish") >= 4 ? ["가볍고 깔끔한"] : [])
  ];
  return out.join(" · ") || "무난한";
}

/** 유사도 = 1 − (정규화 유클리드 거리)/4. 양쪽 다 6축이 있어야 한다 */
export function similarity(a: TasteProfile, b: TasteProfile): number | null {
  if (!canDraw(a) || !canDraw(b)) return null;
  const d = Math.sqrt(AXES.reduce((s, ax) => s + (a[ax.key]! - b[ax.key]!) ** 2, 0) / AXES.length);
  return 1 - d / 4;
}

/** 비슷한 기준주: 0.65 이상, 최대 2건 */
export function similarRefs(t: TasteProfile, refs: TasteReference[]) {
  return refs
    .map(r => ({ ref: r, score: similarity(t, r.taste) }))
    .filter((x): x is { ref: TasteReference; score: number } => x.score !== null && x.score >= 0.65)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
}
