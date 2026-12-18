// 맛 오각형. 하나라도 비면 그리지 않는다 — 빈 축을 0으로 그리면 거짓말이 된다.
// ※ 다섯 가지 맛은 아직 가안. 바꿀 때는 아래 AXES 만 고치면 그래프·문구·비교가 다 따라 바뀐다.
import type { TasteAxis, TasteProfile, TasteReference } from "@/types";

/** 12시부터 시계방향 */
export const AXES: { key: TasteAxis; label: string }[] = [
  { key: "sweet", label: "단맛" },
  { key: "acidity", label: "산미" },
  { key: "carbonation", label: "탄산" },
  { key: "body", label: "바디감" },
  { key: "aroma", label: "향" }
];

/** 점수 범위 (10점 만점, 소수 한 자리) */
export const MAX = 10;
export const MIN = 1;

export const filledCount = (t: TasteProfile) => AXES.filter(a => typeof t[a.key] === "number").length;
export const canDraw = (t: TasteProfile) => filledCount(t) === AXES.length;

/** 점수에서 스타일 말 만들기 (10점 기준: 7 이상 높음, 4 이하 낮음) */
export function styleLabel(t: TasteProfile) {
  const v = (k: TasteAxis) => t[k] ?? 0;
  const out = [
    ...(v("carbonation") >= 7 && v("sweet") <= 4 ? ["청량·드라이"] : []),
    ...(v("sweet") >= 7 && v("body") >= 7 ? ["달콤·묵직"] : []),
    ...(v("acidity") >= 7 ? ["산뜻한"] : []),
    ...(v("body") <= 4 && v("sweet") <= 4 && v("carbonation") < 7 ? ["가볍고 깔끔한"] : []),
    ...(v("aroma") >= 8 ? ["향긋한"] : [])
  ];
  return out.join(" · ") || "무난한";
}

/** 유사도 = 1 − (정규화 유클리드 거리)/(MAX−MIN). 양쪽 다 다섯 맛이 있어야 한다 */
export function similarity(a: TasteProfile, b: TasteProfile): number | null {
  if (!canDraw(a) || !canDraw(b)) return null;
  const d = Math.sqrt(AXES.reduce((s, ax) => s + (a[ax.key]! - b[ax.key]!) ** 2, 0) / AXES.length);
  return 1 - d / (MAX - MIN);
}

/** 비슷한 기준주: 0.65 이상, 최대 2건 */
export function similarRefs(t: TasteProfile, refs: TasteReference[]) {
  return refs
    .map(r => ({ ref: r, score: similarity(t, r.taste) }))
    .filter((x): x is { ref: TasteReference; score: number } => x.score !== null && x.score >= 0.65)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
}
