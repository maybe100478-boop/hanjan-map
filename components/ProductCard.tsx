// 술 소개 카드: 사진 + 꼭 필요한 다섯 줄만 (생막걸리인지, 용량, 유통기한, 다른 크기, 가격대).
// 모르는 칸은 지어내지 않고 「확인 중」. 가격은 확인한 곳과 날짜를 작게 붙인다.
import { withBase } from "@/lib/base";
import type { Product } from "@/types";

const KIND: Record<string, string> = { takju: "막걸리", yakju: "약주", distilled: "증류주", fruit: "과실주", other: "기타" };

function freshLabel(p: Product) {
  if (p.kind !== "takju") return KIND[p.kind] ?? "기타";
  if (p.fresh === true) return "🟢 생막걸리 (지역에서 빨리 마시는 술)";
  if (p.fresh === false) return "살균 막걸리 (오래 두고 마셔도 됨)";
  return null;
}

function Row({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-t border-line py-2 first:border-t-0">
      <dt className="shrink-0 text-sm text-soft">{label}</dt>
      <dd className={`text-right ${value ? "font-semibold" : "text-sm text-off"}`}>{value || "확인 중"}</dd>
    </div>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const sizes = p.sizes?.length ? p.sizes : p.volume ? [p.volume] : null;
  return (
    <div className="overflow-hidden rounded-card bg-white shadow-sm">
      <div className="flex gap-3 p-3">
        <div className="flex h-32 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f3efe8]">
          {p.photo
            ? <img src={withBase(p.photo)} alt={`${p.name} 병 사진`} className="h-full w-full object-cover" loading="lazy" />
            : <span className="text-center text-xs text-off">🍶<br />사진<br />준비 중</span>}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-bold leading-snug">{p.name}</p>
          <p className="mt-0.5 text-sm text-soft">{[freshLabel(p), p.abv && `${p.abv}도`].filter(Boolean).join(" · ") || "종류 확인 중"}</p>
        </div>
      </div>
      <dl className="px-3 pb-2">
        <Row label="용량" value={p.volume ?? sizes?.[0] ?? null} />
        <Row label="유통기한" value={p.shelfLife ?? null} />
        <Row label="다른 크기" value={sizes && sizes.length > 1 ? sizes.join(" · ") : sizes ? `${sizes[0]}만 확인됨` : null} />
        <Row label="가격대" value={p.priceRange ?? null} />
      </dl>
      {(p.priceSource || p.photoCredit) && (
        <p className="border-t border-line px-3 py-1.5 text-[11px] text-off">
          {[p.priceSource && `가격: ${p.priceSource.label} (${p.priceSource.checked} 확인, 파는 곳마다 다름)`, p.photoCredit && `사진: ${p.photoCredit}`].filter(Boolean).join(" · ")}
        </p>
      )}
    </div>
  );
}
