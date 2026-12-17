import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "이야기", description: "충남 술 이야기: 충남술 TOP10과 양조장 이야기." };

export default function Stories() {
  return (
    <div className="pt-2">
      <h1 className="text-2xl font-bold">이야기</h1>
      <ul className="mt-4 flex flex-col gap-3">
        <li><Link href="/top10/chungnam-2026/" className="block rounded-card border border-line bg-white p-4"><b className="text-lg">2026 충남술 TOP10</b><p className="text-sm text-soft">올해 뽑힌 충남의 술, 그리고 2025년 목록까지.</p></Link></li>
      </ul>
      <p className="mt-4 text-sm text-soft">양조장 이야기는 차례로 늘려 갑니다.</p>
    </div>
  );
}
