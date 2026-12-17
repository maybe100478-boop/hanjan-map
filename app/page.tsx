// S1 홈 = 대한민국 지도. 지금은 충남만 열려 있다.
import Link from "next/link";
import { KoreaMap } from "@/components/KoreaMap";
import { sidos } from "@/lib/data";

export default function Home() {
  return (
    <div className="pt-2">
      <p className="text-soft">지도에서 지역을 골라 보세요</p>
      <div className="mt-3"><KoreaMap sidos={sidos()} /></div>
      <p className="mt-2 text-center text-xs text-soft">색이 있는 지역만 열려 있어요.</p>
      <Link href="/nearby/" className="mt-5 flex min-h-12 items-center justify-center rounded-card bg-teal font-semibold text-white">📍 내 주변 막걸리 찾기</Link>
      <p className="mt-2 text-center text-sm text-soft">지금은 충남만 열려 있어요 · 다른 지역 준비 중</p>
    </div>
  );
}
