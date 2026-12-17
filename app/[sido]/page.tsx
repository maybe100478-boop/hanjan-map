// S2 충남 시·군 지도 + 같은 내용의 목록 (지도를 못 눌러도 이동할 수 있게)
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChungnamMap } from "@/components/ChungnamMap";
import { getRegion, getSigungu, sidos } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() {
  return sidos().filter(r => r.status === "live").map(r => ({ sido: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ sido: string }> }): Promise<Metadata> {
  const { sido } = await params;
  const r = getRegion(sido);
  return { title: `${r?.shortName} 막걸리 양조장 지도`, description: `${r?.name} 시·군별 막걸리와 양조장 ${r?.breweryCount}곳을 지도에서 찾아보세요.` };
}

export default async function SidoPage({ params }: { params: Promise<{ sido: string }> }) {
  const { sido } = await params;
  const region = getRegion(sido);
  if (!region || region.status !== "live") notFound();
  const list = getSigungu(region.id);
  const withBrew = list.filter(r => r.breweryCount > 0).length;
  return (
    <div className="pt-2">
      <Link href="/" className="text-sm text-soft">← 대한민국 지도</Link>
      <h1 className="mt-1 text-2xl font-bold">{region.name}</h1>
      <p className="text-soft">{list.length}개 시·군 중 {withBrew}곳에 양조장이 있어요</p>
      <div className="mt-3 rounded-card border border-line bg-white p-2"><ChungnamMap sigungu={list} /></div>
      <p className="mt-2 text-xs text-soft">진한 색 = 양조장 있음 · 점선 = 아직 확인되지 않음</p>
      <h2 className="mt-6 text-sm font-semibold text-soft">시·군 목록</h2>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {list.map(r => (
          <li key={r.id}>
            <Link href={`/${region.slug}/${r.slug}/`} className={`flex min-h-12 flex-col items-center justify-center rounded-card border bg-white text-sm font-semibold ${r.breweryCount ? "border-line" : "border-dashed border-off text-soft"}`}>
              {r.name}<span className="text-xs font-normal text-soft">{r.breweryCount ? `${r.breweryCount}곳` : "확인 전"}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
