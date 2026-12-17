// 모든 페이지 아래: 과음 경고문구(보건복지부 고시 문안 그대로) · 19세 미만 · 최종 확인일
import Link from "next/link";
import { LAST_VERIFIED } from "@/lib/data";

export function FooterWarning() {
  return (
    <footer className="mt-10 border-t border-line px-4 pb-24 pt-5 text-xs leading-relaxed text-soft">
      <p className="font-semibold text-ink">지나친 음주는 뇌졸중, 기억력 손상이나 치매를 유발합니다. 임신 중 음주는 기형아 출생 위험을 높입니다.</p>
      <p className="mt-1">19세 미만은 이용할 수 없습니다. · 최종 확인 {LAST_VERIFIED}</p>
      <p className="mt-1">이 사이트는 지역 술 문화를 소개하는 정보 사이트이며, 술을 팔지 않습니다. · <Link href="/about/" className="underline">소개·정책</Link></p>
    </footer>
  );
}
