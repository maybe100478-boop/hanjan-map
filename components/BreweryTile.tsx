// 지역 목록용 작은 칸 (한 줄에 3개): 사진 · 대표 술 이름 · 양조장 · 가격대. 누르면 상세로.
import Link from "next/link";
import { breweryPath, productsOf } from "@/lib/data";
import { withBase } from "@/lib/base";
import type { Brewery } from "@/types";

/** "1,800~3,000원 (750ml)" → "1,800원~" 처럼 짧게 */
export function shortPrice(range?: string | null) {
  if (!range) return null;
  const first = /([\d,]+)\s*(?:~|원)/.exec(range)?.[1];
  return first ? `${first}원~` : range;
}

export function BreweryTile({ b }: { b: Brewery }) {
  const p = productsOf(b).find(x => x.tasteStatus !== "sample");
  const price = shortPrice(p?.priceRange);
  return (
    <Link href={breweryPath(b)} className="flex flex-col overflow-hidden rounded-card border border-line bg-white active:bg-paper">
      <div className="relative flex aspect-[3/4] items-center justify-center bg-[#f3efe8]">
        {p?.photo
          ? <img src={withBase(p.photo)} alt={`${p.name} 병 사진`} className="h-full w-full object-cover" loading="lazy" />
          : <span className="text-3xl opacity-60" aria-hidden>🍶</span>}
        {p?.fresh && <span className="absolute left-1 top-1 rounded-full bg-teal px-1.5 py-0.5 text-[10px] font-bold text-white">생</span>}
        {b.status === "phone_check" && <span className="absolute right-1 top-1 rounded-full bg-white/90 px-1.5 py-0.5 text-[10px] text-soft">확인 중</span>}
      </div>
      <div className="flex flex-1 flex-col p-2">
        <p className="line-clamp-2 text-[13px] font-bold leading-tight">{p?.name ?? b.productSummary}</p>
        <p className="mt-0.5 truncate text-[11px] text-soft">{b.name}</p>
        <p className={`mt-auto pt-1 text-[12px] ${price ? "font-semibold text-brand" : "text-off"}`}>{price ?? "가격 확인 중"}</p>
      </div>
    </Link>
  );
}
