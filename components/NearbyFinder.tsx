"use client";
// S5 내 주변: 위치는 이 기기 안에서만 계산하고 어디로도 보내지 않는다. 거부·실패하면 조용히 직접 고르기로.
import Link from "next/link";
import { useState } from "react";
import { byDistance, kmText, type LatLng } from "@/lib/geo";
import type { Brewery, Region } from "@/types";

type Props = { sigungu: Region[]; breweries: (Brewery & { href: string })[] };
type State = { kind: "idle" } | { kind: "asking" } | { kind: "manual"; reason?: string } | { kind: "done"; at: LatLng; accuracy: number };

export function NearbyFinder({ sigungu, breweries }: Props) {
  const [s, setS] = useState<State>({ kind: "idle" });
  const ask = () => {
    if (!("geolocation" in navigator)) { setS({ kind: "manual", reason: "이 브라우저는 위치를 지원하지 않아요." }); return; }
    setS({ kind: "asking" });
    navigator.geolocation.getCurrentPosition(
      p => setS({ kind: "done", at: { lat: p.coords.latitude, lng: p.coords.longitude }, accuracy: p.coords.accuracy }),
      () => setS({ kind: "manual", reason: "위치를 못 받았어요. 지역을 직접 골라 주세요." }),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };
  const manual = (
    <div className="mt-6">
      <h2 className="text-sm font-semibold text-soft">또는 지역을 직접 고르기</h2>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {sigungu.map(r => (
          <li key={r.id}><Link href={`/chungnam/${r.slug}/`} className="flex min-h-11 items-center justify-center rounded-card border border-line bg-white text-sm font-semibold">{r.shortName}</Link></li>
        ))}
      </ul>
    </div>
  );
  if (s.kind === "done") {
    const near = byDistance(s.at, sigungu).slice(0, 3);
    const inChungnam = near[0] && near[0].km < 30;
    const list = byDistance(s.at, breweries, 30);
    const rough = s.accuracy > 1000; // 위치가 거칠면 시·군 단위로만
    return (
      <div>
        <p className="mt-2 text-lg font-semibold">{inChungnam ? `지금 계신 곳: 충남 ${near[0].item.name} 근처` : "지금 계신 곳에서 가장 가까운 충남 지역이에요"}</p>
        {!inChungnam && <p className="text-sm text-soft">지금은 충남만 데이터가 있어요.</p>}
        <h2 className="mt-4 text-sm font-semibold text-soft">가까운 시·군</h2>
        <ol className="mt-2 flex flex-col gap-2">
          {near.map((n, i) => (
            <li key={n.item.id}><Link href={`/chungnam/${n.item.slug}/`} className="flex min-h-12 items-center justify-between rounded-card border border-line bg-white px-4 font-semibold"><span>{i + 1}. {n.item.name}</span><span className="text-sm text-teal">{kmText(n.km)}</span></Link></li>
          ))}
        </ol>
        {rough ? <p className="mt-4 rounded-card bg-white p-3 text-sm text-soft">위치가 정확하지 않아 시·군 단위로 보여 드릴게요.</p> : (
          <>
            <h2 className="mt-6 text-sm font-semibold text-soft">반경 30km 양조장</h2>
            {list.length ? (
              <ol className="mt-2 flex flex-col gap-2">
                {list.map((x, i) => (
                  <li key={x.item.id}><Link href={x.item.href} className="flex min-h-12 items-center justify-between gap-2 rounded-card border border-line bg-white px-4 py-2">
                    <span className="font-semibold">{i + 1}. {x.item.name}{x.item.status === "phone_check" && <span className="ml-1 text-xs font-normal text-soft">(확인 중)</span>}</span><span className="shrink-0 text-sm text-teal">{kmText(x.km)}</span></Link></li>
                ))}
              </ol>
            ) : <p className="mt-2 text-sm text-soft">30km 안에 등록된 양조장이 없어요.</p>}
          </>
        )}
        <p className="mt-4 text-xs text-soft">ⓘ 거리는 직선거리예요. 실제 이동 거리·시간과 다릅니다.</p>
        {manual}
      </div>
    );
  }
  return (
    <div>
      {s.kind === "manual" && s.reason && <p className="mt-3 rounded-card bg-white p-3 text-sm">{s.reason}</p>}
      {s.kind !== "manual" && (
        <button type="button" onClick={ask} disabled={s.kind === "asking"} className="mt-4 flex min-h-12 w-full items-center justify-center rounded-card bg-teal font-semibold text-white disabled:opacity-60">
          {s.kind === "asking" ? "위치를 확인하고 있어요…" : "📍 위치 사용을 허용해 주세요"}
        </button>
      )}
      {s.kind === "idle" && <p className="mt-2 text-center text-sm text-soft">브라우저에서 허용 창이 뜹니다.</p>}
      <p className="mt-3 text-sm text-soft">위치는 이 기기 안에서만 계산되고 저장·전송되지 않습니다.</p>
      {manual}
    </div>
  );
}
