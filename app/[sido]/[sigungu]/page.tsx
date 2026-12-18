// S3 시·군 막걸리 목록. 양조장이 없는 곳(계룡)도 빈 화면이 아니라 안내 화면.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreweryTile } from "@/components/BreweryTile";
import { getBreweriesByRegion, getRegion, getSigungu, getSigunguBySlug, isOtherDrink, LAST_VERIFIED, sidos } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() {
  return sidos().filter(r => r.status === "live").flatMap(s => getSigungu(s.id).map(r => ({ sido: s.slug, sigungu: r.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ sido: string; sigungu: string }> }): Promise<Metadata> {
  const { sido, sigungu } = await params;
  const r = getSigunguBySlug(sido, sigungu)!;
  const names = getBreweriesByRegion(r.id).filter(b => b.status === "listed").map(b => b.name).slice(0, 2);
  return {
    title: r.breweryCount ? `${r.shortName} 막걸리 양조장 ${r.breweryCount}곳${names.length ? ` — ${names.join("·")}` : ""}` : `${r.shortName} 막걸리`,
    description: `${r.shortName}에서 빚는 막걸리를 한눈에. 창업연도, 대표 제품, 구매·방문 방법, 최종 확인일 ${LAST_VERIFIED}.`
  };
}

export default async function SigunguPage({ params }: { params: Promise<{ sido: string; sigungu: string }> }) {
  const { sido, sigungu } = await params;
  const parent = getRegion(sido);
  const r = getSigunguBySlug(sido, sigungu);
  if (!parent || !r) notFound();
  const all = getBreweriesByRegion(r.id);
  const makgeolli = all.filter(b => !isOtherDrink(b));
  const others = all.filter(isOtherDrink);
  return (
    <div className="pt-2">
      <Link href={`/${parent.slug}/`} className="text-sm text-soft">← {parent.shortName}</Link>
      <h1 className="mt-1 text-2xl font-bold">{r.name}</h1>
      {makgeolli.length ? (
        <>
          <p className="text-soft">동네 술 {makgeolli.length}곳 · 최종 확인 {LAST_VERIFIED}</p>
          <div className="mt-4 grid grid-cols-3 gap-2">{makgeolli.map(b => <BreweryTile key={b.id} b={b} />)}</div>
          {others.length > 0 && (
            <>
              <h2 className="mt-6 text-sm font-semibold text-soft">이 지역의 다른 술</h2>
              <div className="mt-2 grid grid-cols-3 gap-2">{others.map(b => <BreweryTile key={b.id} b={b} />)}</div>
            </>
          )}
          <p className="mt-4 text-xs text-soft">ⓘ 가격은 쇼핑몰에서 찾은 대략의 값이에요. 파는 곳마다 달라요. 확인이 필요한 정보는 ‘확인 중’으로 표시됩니다.</p>
        </>
      ) : (
        // 계룡시: 「없다」가 아니라 「확인되지 않았다」
        <div className="mt-6 rounded-card border border-dashed border-off bg-white p-6 text-center">
          <p className="text-lg font-semibold">이 지역에서 빚는 막걸리는<br />아직 확인되지 않았어요.</p>
          {r.slug === "gyeryong" && (
            <>
              <p className="mt-3 text-sm text-soft">계룡 생활권의 술은 공주 쪽에서 빚습니다 — 계룡백일주(공주 봉정동), 계룡산 쌀막걸리(공주 반포면).</p>
              <Link href={`/${parent.slug}/gongju/`} className="mt-5 flex min-h-12 items-center justify-center rounded-card bg-brand font-semibold text-white">공주시 막걸리 보기 →</Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
