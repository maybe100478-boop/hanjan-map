import type { Metadata } from "next";
import maps from "@/data/maps.json";
import { LAST_VERIFIED } from "@/lib/data";
import { AXES } from "@/lib/taste";

export const metadata: Metadata = { title: "소개·정책", description: "한잔의 지도 소개, 데이터 기준일과 확인 방법, 출처 등급, 음주 경고, 개인정보, 광고 정책." };

const H = ({ children }: { children: React.ReactNode }) => <h2 className="mt-6 text-lg font-bold">{children}</h2>;

export default function About() {
  return (
    <div className="pt-2 text-[15px]">
      <h1 className="text-2xl font-bold">한잔의 지도</h1>
      <p className="mt-2">한국의 문화를 지역 지도로 풀어내는 웹매거진입니다. 첫 이야기는 술, 그중에서도 동네에서 빚는 막걸리이고, 첫 지역은 충청남도입니다.</p>
      <p className="mt-2">도 → 시·군 두 번만 누르면 그 동네의 양조장과 대표 술이 나옵니다. 문을 닫은 곳은 싣지 않고, 확인이 덜 된 곳은 ‘확인 중’이라고 표시합니다.</p>
      <H>데이터 기준일과 확인 방법</H>
      <p className="mt-1">최종 확인 {LAST_VERIFIED}. 지자체·공공 자료, 언론 보도, 양조장 공식 정보를 모아 확인했습니다. 가격·영업시간은 바뀔 수 있어 찾아가기 전에 전화로 확인하세요.</p>
      <H>출처 등급</H>
      <ul className="mt-1 list-disc pl-5">
        <li>A — 지자체·공공기관·공식 자료</li>
        <li>B — 신뢰할 수 있는 언론</li>
        <li>C — 플랫폼·향토 자료</li>
        <li>D — 개인 후기 (이것만 있으면 ‘확인 중’)</li>
      </ul>
      <H>맛 오각형</H>
      <p className="mt-1">{AXES.map(a => a.label).join("·")} 다섯 가지를 10점 만점으로 적습니다. 종합 평점은 맛 점수의 평균이 아니라 따로 매깁니다. 절대 기준이 아니라 이 사이트의 편집 기준이며, 직접 마셔 본 뒤에만 채웁니다. 아직 마셔 보지 않은 술은 ‘준비 중’으로 둡니다.</p>
      <H>음주 경고</H>
      <p className="mt-1 font-semibold">지나친 음주는 뇌졸중, 기억력 손상이나 치매를 유발합니다. 임신 중 음주는 기형아 출생 위험을 높입니다.</p>
      <p className="mt-1">19세 미만은 이용할 수 없습니다. 이 사이트는 술을 팔지 않으며, 판매를 권하지 않습니다.</p>
      <H>개인정보</H>
      <p className="mt-1">‘내 주변’ 위치는 이 기기 안에서만 계산하고 저장하거나 보내지 않습니다. 19세 확인 여부만 이 기기에 기억합니다.</p>
      <H>광고</H>
      <p className="mt-1">지금은 광고가 없습니다. 나중에 광고를 붙이더라도 주류 판매 광고는 싣지 않습니다.</p>
      <H>지도 출처</H>
      <p className="mt-1">{maps.source}</p>
    </div>
  );
}
