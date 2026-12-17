// S3 카드: 이름·배지 / 창업·대표 제품 / 맛 / 채널·전화. 없는 값은 줄째로 빠진다.
import Link from "next/link";
import { badgeLabel, breweryPath, productsOf } from "@/lib/data";
import { canDraw } from "@/lib/taste";
import type { Brewery } from "@/types";

export function Badge({ children, tone = "brand" }: { children: React.ReactNode; tone?: "brand" | "check" | "sample" }) {
  const cls = tone === "check" ? "border-soft text-soft" : tone === "sample" ? "border-teal text-teal" : "border-brand text-brand";
  return <span className={`inline-block rounded-full border px-2 py-0.5 text-xs font-semibold ${cls}`}>{children}</span>;
}

export function BreweryCard({ b, distance }: { b: Brewery; distance?: string }) {
  const main = productsOf(b).find(p => p.tasteStatus !== "sample");
  const hasTaste = productsOf(b).some(p => canDraw(p.taste));
  const badges = b.tags.filter(t => t !== "과실주");
  return (
    <Link href={breweryPath(b)} className="block rounded-card border border-line bg-white p-4 active:bg-paper">
      <div className="flex flex-wrap items-center gap-1.5">
        <h3 className="mr-1 text-lg font-bold">{b.name}</h3>
        {b.status === "phone_check" && <Badge tone="check">확인 중</Badge>}
        {badges.map(t => <Badge key={t}>{badgeLabel(t)}</Badge>)}
      </div>
      {(b.foundedYear || b.note) && <p className="mt-1 text-sm text-soft">{[b.foundedYear && `${b.foundedYear}년`, b.note].filter(Boolean).join(" · ")}</p>}
      <p className="mt-1 text-[15px]">{main ? main.name : b.productSummary}</p>
      {b.status === "listed" && <p className="mt-1 text-sm text-soft">🍶 {hasTaste ? "맛 프로필 있음" : "6축 맛 프로필 준비 중"}</p>}
      {(b.channels.length > 0 || b.phone || distance) && (
        <p className="mt-1 text-sm text-soft">{[distance && `📍 ${distance}`, ...b.channels.slice(0, 2), b.phone].filter(Boolean).join(" · ")}</p>
      )}
    </Link>
  );
}
