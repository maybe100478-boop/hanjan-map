// S4 양조장·제품 상세. 맛 데이터가 없는 이 모습이 1차의 기본값이다 (「비었다」가 아니라 「아직 안 채웠다」).
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/BreweryCard";
import { ProductCard } from "@/components/ProductCard";
import { TasteRadar } from "@/components/TasteRadar";
import { badgeLabel, breweries, getBreweryBySlug, getSigunguBySlug, productsOf, regionById, tasteRefs } from "@/lib/data";
import { canDraw, similarRefs, styleLabel } from "@/lib/taste";

export const dynamicParams = false;
export function generateStaticParams() {
  return breweries.map(b => {
    const r = regionById(b.regionId)!;
    return { sido: r.parentId!, sigungu: r.slug, brewery: b.id.slice(r.slug.length + 1) };
  });
}

async function load(params: Promise<{ sido: string; sigungu: string; brewery: string }>) {
  const { sido, sigungu, brewery } = await params;
  const region = getSigunguBySlug(sido, sigungu);
  const b = region ? getBreweryBySlug(region.id, brewery) : null;
  return { region, b };
}

export async function generateMetadata({ params }: { params: Promise<{ sido: string; sigungu: string; brewery: string }> }): Promise<Metadata> {
  const { region, b } = await load(params);
  if (!b || !region) return {};
  return { title: `${b.name}${b.foundedYear ? ` — ${b.foundedYear}년부터` : ""} (${region.shortName})`, description: `${region.name} ${b.name}: ${b.productSummary}. 방문·구매 방법과 최종 확인일.` };
}


export default async function BreweryPage({ params }: { params: Promise<{ sido: string; sigungu: string; brewery: string }> }) {
  const { region, b } = await load(params);
  if (!b || !region) notFound();
  const items = productsOf(b);
  const naver = `https://map.naver.com/p/search/${encodeURIComponent(b.address)}`;
  return (
    <article className="pt-2">
      <Link href={`/${region.parentId}/${region.slug}/`} className="text-sm text-soft">← {region.name}</Link>
      <h1 className="mt-1 text-2xl font-bold">{b.name}</h1>
      {(b.foundedYear || b.note) && <p className="text-soft">{[b.foundedYear && `${b.foundedYear}년 창업`, b.note].filter(Boolean).join(" · ")}</p>}
      <p className="mt-1 text-sm">{b.address}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {b.status === "phone_check" && <Badge tone="check">확인 중</Badge>}
        {b.tags.filter(t => t !== "과실주").map(t => <Badge key={t}>{badgeLabel(t)}</Badge>)}
      </div>

      {b.caveats.length > 0 && (
        <ul className="mt-4 rounded-card bg-amber-50 p-3 text-sm text-ink">{b.caveats.map(c => <li key={c}>ⓘ {c}</li>)}</ul>
      )}
      {b.status === "phone_check" && <p className="mt-3 text-sm text-soft">아직 확인 중인 곳입니다. 찾아가기 전에 전화로 확인하세요.</p>}

      <section className="mt-5">
        <h2 className="text-sm font-semibold text-soft">이 집 술</h2>
        <div className="mt-2 flex flex-col gap-3">
          {items.length ? items.map(p => <ProductCard key={p.id} p={p} />) : <p className="text-lg font-semibold">{b.productSummary}</p>}
        </div>
      </section>

      {b.status === "listed" && (
        <section className="mt-6">
          <h2 className="text-sm font-semibold text-soft">맛 오각형</h2>
          <div className="mt-2 flex flex-col gap-4">
            {(items.length ? items : [null]).map((p, i) => p ? (
              <div key={p.id}>
                {items.length > 1 && <p className="mb-1 flex items-center gap-2 font-semibold">{p.name}{p.tasteStatus === "sample" && <Badge tone="sample">샘플</Badge>}</p>}
                <TasteRadar taste={p.taste} name={p.name} rating={p.rating ?? null} />
                {canDraw(p.taste) && <p className="mt-1 text-center text-sm text-soft">{styleLabel(p.taste)} 스타일</p>}
              </div>
            ) : <TasteRadar key={i} taste={{ sweet: null, carbonation: null, acidity: null, body: null, aroma: null, finish: null }} />)}
          </div>
        </section>
      )}

      {b.status === "listed" && items.some(p => canDraw(p.taste)) && (
        <section className="mt-6">
          <h2 className="text-sm font-semibold text-soft">비슷한 맛의 대중 막걸리</h2>
          {(() => {
            const measured = items.find(p => canDraw(p.taste));
            const sims = measured ? similarRefs(measured.taste, tasteRefs) : [];
            if (!measured || !sims.length) return <p className="mt-1 text-sm text-soft">아직 비교할 수 없어요. 맛 점수가 입력되면 ‘서울장수막걸리와 비슷한 청량·드라이’처럼 표시됩니다.</p>;
            return <ul className="mt-1">{sims.map(s => <li key={s.ref.id}>{s.ref.name}과 비슷한 {styleLabel(measured.taste)} 스타일</li>)}</ul>;
          })()}
        </section>
      )}

      <section className="mt-6">
        <h2 className="text-sm font-semibold text-soft">방문·구매</h2>
        {b.channels.length > 0 && <p className="mt-1">{b.channels.join(" · ")}</p>}
        <div className="mt-3 grid grid-cols-2 gap-2">
          {b.phone ? <a href={`tel:${b.phone}`} className="flex min-h-12 items-center justify-center rounded-card border border-line bg-white font-semibold">📞 {b.phone}</a> : <span className="flex min-h-12 items-center justify-center rounded-card border border-dashed border-off text-sm text-soft">전화번호 확인 중</span>}
          <a href={naver} target="_blank" rel="noopener" className="flex min-h-12 items-center justify-center rounded-card bg-teal font-semibold text-white">네이버 지도</a>
        </div>
      </section>

      {b.story && (
        <section className="mt-6">
          <h2 className="text-sm font-semibold text-soft">연혁·이야기</h2>
          <p className="mt-1 text-sm text-soft">{b.story}</p>
        </section>
      )}

      <details className="mt-6 text-sm text-soft">
        <summary className="cursor-pointer font-semibold">출처 보기</summary>
        <ul className="mt-2">{b.sources.map(s => <li key={s.label}>{s.label}{s.date && ` (${s.date})`}</li>)}</ul>
        <p className="mt-1">출처 등급 {b.sourceGrades.join("·")} · 최종 확인 {b.lastVerified}</p>
      </details>
    </article>
  );
}
