"use client";
// 맛 오각형 (라이브러리 없이 SVG). 축 이름 아래 (점수), 꼭짓점을 누르면 말풍선, 아래에 종합 평점.
// 종합 평점은 다섯 맛의 평균이 아니다 (단맛이 높다고 좋은 술이 아니므로) — 따로 매긴 rating 을 받는다.
// 점수가 아직 없으면 같은 오각형 틀에 「준비 중」만 보여 준다 (가짜 점수는 그리지 않는다).
import { useState } from "react";
import { AXES, MAX, canDraw, filledCount } from "@/lib/taste";
import type { TasteProfile } from "@/types";

const SIZE = 320, CX = SIZE / 2, CY = SIZE / 2 + 6, R = 104;
const RINGS = [2, 4, 6, 8, 10];

function point(i: number, r: number) {
  const angle = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
  return [CX + r * Math.cos(angle), CY + r * Math.sin(angle)] as const;
}
const ring = (v: number) => AXES.map((_, i) => point(i, (v / MAX) * R).join(",")).join(" ");

export function TasteRadar({ taste, name, rating = null }: { taste: TasteProfile; name?: string; rating?: number | null }) {
  const [active, setActive] = useState<number | null>(null);
  const ready = canDraw(taste);
  const val = (i: number) => taste[AXES[i].key];
  const pts = ready ? AXES.map((_, i) => point(i, (Math.min(MAX, val(i)!) / MAX) * R)) : [];

  return (
    <figure className="rounded-card bg-white p-3 shadow-sm">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" className="mx-auto block w-full max-w-[340px] select-none"
        aria-label={ready ? `${name ?? "이 술"} 맛: ${AXES.map((a, i) => `${a.label} ${val(i)}점`).join(", ")}${rating != null ? `, 종합 ${rating}점` : ""}` : "맛 점수 준비 중"}
        onMouseLeave={() => setActive(null)}>
        {/* 틀: 다섯 겹 오각형 + 중심선 */}
        {RINGS.map(v => <polygon key={v} points={ring(v)} fill={v === MAX ? "#fbfaf8" : "none"} stroke="#e7e2da" strokeWidth={1} />)}
        {AXES.map((a, i) => { const [x, y] = point(i, R); return <line key={a.key} x1={CX} y1={CY} x2={x} y2={y} stroke="#e7e2da" />; })}
        {/* 눈금 숫자 (12시 방향) */}
        {RINGS.map(v => { const [x, y] = point(0, (v / MAX) * R); return <text key={v} x={x + 4} y={y + 3} fontSize={9} fill="#a8a29e">{v}</text>; })}

        {ready && (
          <>
            <polygon points={pts.map(p => p.join(",")).join(" ")} fill="rgba(56,152,236,.10)" stroke="#3898ec" strokeWidth={2.5} strokeLinejoin="round" />
            {pts.map(([x, y], i) => (
              <g key={i} onMouseEnter={() => setActive(i)} onClick={() => setActive(active === i ? null : i)} style={{ cursor: "pointer" }}>
                <circle cx={x} cy={y} r={14} fill="transparent" />
                <circle cx={x} cy={y} r={active === i ? 6 : 4.5} fill="#3898ec" stroke="#fff" strokeWidth={1.5} />
              </g>
            ))}
          </>
        )}

        {/* 축 이름과 (점수) */}
        {AXES.map((a, i) => {
          const [x, y] = point(i, R + 34);
          return (
            <text key={a.key} x={x} y={y - 7} textAnchor="middle" fontSize={14} fill="#78716c">
              <tspan x={x}>{a.label}</tspan>
              <tspan x={x} dy={18} fontSize={13} fill={ready ? "#57534e" : "#c4bdb3"}>({ready ? val(i)!.toFixed(1) : "–"})</tspan>
            </text>
          );
        })}

        {/* 말풍선 */}
        {ready && active !== null && (() => {
          const [x, y] = pts[active];
          const w = 112, h = 50, bx = Math.min(SIZE - w - 4, Math.max(4, x - w / 2)), by = y > CY ? y - h - 12 : y + 12;
          return (
            <g pointerEvents="none">
              <rect x={bx} y={by} width={w} height={h} rx={8} fill="rgba(28,25,23,.88)" />
              <text x={bx + 12} y={by + 20} fontSize={13} fontWeight={700} fill="#fff">{AXES[active].label} ({val(active)!.toFixed(1)})</text>
              <rect x={bx + 12} y={by + 30} width={10} height={10} fill="#3898ec" stroke="#fff" strokeWidth={1} />
              <text x={bx + 28} y={by + 39} fontSize={12} fill="#fff">맛 점수: {val(active)!.toFixed(1)}</text>
            </g>
          );
        })()}

        {!ready && (
          <text x={CX} y={CY + 44} textAnchor="middle" fontSize={13} fill="#a8a29e">
            {filledCount(taste) ? `${AXES.length}가지 중 ${filledCount(taste)}가지 입력됨` : "🍶 직접 마셔 보고 채우는 중"}
          </text>
        )}
      </svg>

      <figcaption className="mt-1 flex items-center justify-center gap-3 text-[15px]">
        <span className="inline-block h-4 w-10 rounded-sm border-2 border-[#3898ec] bg-[#3898ec]/10" aria-hidden />
        <span className="text-soft">종합 평점 :</span>
        <b className={rating != null ? "text-lg text-[#e8553d]" : "text-off"}>{rating != null ? rating.toFixed(1) : "준비 중"}</b>
      </figcaption>
    </figure>
  );
}
