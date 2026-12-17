// S2 충남 15개 시·군 지도. 지도 칸은 링크라서 자바스크립트 없이도 눌린다.
import Link from "next/link";
import maps from "@/data/maps.json";
import type { Region } from "@/types";

export function ChungnamMap({ sigungu }: { sigungu: Region[] }) {
  const { viewBox, paths, labels } = maps.chungnam as { viewBox: string; paths: Record<string, string>; labels: Record<string, number[]> };
  return (
    <svg viewBox={viewBox} role="group" aria-label="충청남도 시·군 지도" className="block w-full">
      {sigungu.map(r => (
        <Link key={r.id} href={`/chungnam/${r.slug}/`} aria-label={`${r.name}, 양조장 ${r.breweryCount}곳`}>
          <path d={paths[r.mapPathId]} className={`map-path ${r.breweryCount ? "has" : "none"}`} />
          <text x={labels[r.mapPathId][0]} y={labels[r.mapPathId][1]} textAnchor="middle" dominantBaseline="middle" className="map-label">{r.shortName}</text>
        </Link>
      ))}
    </svg>
  );
}
