"use client";
// S1 대한민국 지도: 17개 시·도. 열린 곳(충남)만 들어가고, 나머지는 「준비 중」 알림만.
import Link from "next/link";
import maps from "@/data/maps.json";
import type { Region } from "@/types";
import { showToast } from "./Toast";

export function KoreaMap({ sidos }: { sidos: Region[] }) {
  const { viewBox, paths, labels } = maps.korea as { viewBox: string; paths: Record<string, string>; labels: Record<string, number[]> };
  const closed = sidos.filter(r => r.status !== "live");
  const open = sidos.filter(r => r.status === "live");
  // 받침이 있으면 「은」, 없으면 「는」
  const eun = (w: string) => { const c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c >= 0 && c % 28 ? "은" : "는"); };
  const soon = (r: Region) => showToast(`${eun(r.shortName)} 준비 중이에요. 지금은 충남만 볼 수 있어요.`);
  return (
    <svg viewBox={viewBox} role="group" aria-label="대한민국 시·도 지도" className="mx-auto block w-full max-w-[340px]">
      {closed.map(r => (
        <path key={r.id} d={paths[r.mapPathId]} className="map-path off" role="button" tabIndex={0}
          aria-label={`${r.name}, 준비 중`} onClick={() => soon(r)}
          onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); soon(r); } }} />
      ))}
      {open.map(r => (
        <Link key={r.id} href={`/${r.slug}/`} aria-label={`${r.name}, 양조장 ${r.breweryCount}곳 보기`}>
          <path d={paths[r.mapPathId]} className="map-path live" />
          <text x={labels[r.mapPathId][0]} y={labels[r.mapPathId][1]} textAnchor="middle" dominantBaseline="middle" className="map-label">{r.shortName}</text>
        </Link>
      ))}
    </svg>
  );
}
