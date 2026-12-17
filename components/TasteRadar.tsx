// 맛 6축 레이더 (라이브러리 없이 SVG). 12시 = 단맛, 시계방향. 좋고 나쁨이 없는 축이라 한 가지 색으로만.
import { AXES, canDraw, filledCount } from "@/lib/taste";
import type { TasteProfile } from "@/types";

function point(i: number, r: number, cx: number, cy: number) {
  const angle = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as const;
}

export function TastePending({ filled = 0 }: { filled?: number }) {
  return (
    <div className="rounded-card border border-dashed border-off bg-white/60 p-5 text-center">
      <p className="font-semibold text-soft">🍶 맛 프로필 준비 중</p>
      <p className="mt-1 text-sm text-soft">{filled ? `6축 중 ${filled}축 입력됨 · 나머지 입력 중` : "직접 마셔 보고 6축 점수를 채웁니다."}</p>
    </div>
  );
}

export function TasteRadar({ taste, size = 260 }: { taste: TasteProfile; size?: number }) {
  if (!canDraw(taste)) return <TastePending filled={filledCount(taste)} />;
  const cx = size / 2, cy = size / 2, R = size * 0.34;
  const poly = AXES.map((a, i) => point(i, (Math.max(1, Math.min(5, taste[a.key]!)) / 5) * R, cx, cy).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" className="mx-auto block w-full max-w-[280px]"
      aria-label={AXES.map(a => `${a.label} ${taste[a.key]}점`).join(", ")}>
      {[1, 2, 3, 4, 5].map(k => (
        <polygon key={k} fill="none" stroke="#e5e0d8" strokeWidth={1} points={AXES.map((_, i) => point(i, (k / 5) * R, cx, cy).join(",")).join(" ")} />
      ))}
      {AXES.map((a, i) => { const [x, y] = point(i, R, cx, cy); return <line key={a.key} x1={cx} y1={cy} x2={x} y2={y} stroke="#e5e0d8" />; })}
      <polygon points={poly} fill="rgba(87,83,78,.18)" stroke="#57534e" strokeWidth={2} />
      {AXES.map((a, i) => { const [x, y] = point(i, R + 22, cx, cy); return <text key={a.key} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize={12} fill="#1c1917">{a.label}</text>; })}
    </svg>
  );
}
