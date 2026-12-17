import type { Metadata } from "next";
import { NearbyFinder } from "@/components/NearbyFinder";
import { breweries, breweryPath, getSigungu, isOtherDrink } from "@/lib/data";

export const metadata: Metadata = { title: "내 주변 막걸리", description: "지금 있는 곳에서 가까운 충남 시·군과 양조장을 거리순으로. 위치는 기기 안에서만 계산합니다." };

export default function NearbyPage() {
  const list = breweries.filter(b => !isOtherDrink(b)).map(b => ({ ...b, href: breweryPath(b) + "/" }));
  return (
    <div className="pt-2">
      <h1 className="text-2xl font-bold">내 주변 막걸리</h1>
      <NearbyFinder sigungu={getSigungu("chungnam")} breweries={list} />
    </div>
  );
}
