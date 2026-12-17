"use client";
// 첫 방문 1회: 19세 이상인지 묻는다 (이 기기에만 기억)
import { useEffect, useState } from "react";

const KEY = "hj_age_ok";

export function AgeGate() {
  const [state, setState] = useState<"checking" | "ask" | "ok" | "no">("checking");
  useEffect(() => {
    let ok = false;
    try { ok = localStorage.getItem(KEY) === "yes"; } catch { /* 저장소가 막혀도 묻기만 한다 */ }
    setState(ok ? "ok" : "ask");
  }, []);
  if (state === "ok" || state === "checking") return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/70 p-6" role="dialog" aria-modal="true" aria-labelledby="age-q">
      <div className="w-full max-w-sm rounded-card bg-paper p-6 text-center">
        {state === "ask" ? (
          <>
            <p className="text-sm text-soft">한잔의 지도</p>
            <h2 id="age-q" className="mt-2 text-xl font-bold">19세 이상입니까?</h2>
            <p className="mt-2 text-sm text-soft">이 사이트는 술에 관한 정보를 담고 있습니다.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button type="button" className="min-h-12 rounded-card border border-line font-semibold" onClick={() => setState("no")}>아니요</button>
              <button type="button" className="min-h-12 rounded-card bg-brand font-semibold text-white"
                onClick={() => { try { localStorage.setItem(KEY, "yes"); } catch { /* 무시 */ } setState("ok"); }}>네, 19세 이상</button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold">19세 미만은 이용할 수 없습니다.</h2>
            <p className="mt-2 text-sm text-soft">어른이 되면 다시 만나요.</p>
          </>
        )}
      </div>
    </div>
  );
}
