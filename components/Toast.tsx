"use client";
// 짧은 알림 하나. showToast("…") 로 어디서든 띄운다.
import { useEffect, useState } from "react";

export function showToast(text: string) {
  window.dispatchEvent(new CustomEvent("toast", { detail: text }));
}

export function ToastHost() {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const on = (e: Event) => { setText((e as CustomEvent<string>).detail); clearTimeout(timer); timer = setTimeout(() => setText(null), 2400); };
    window.addEventListener("toast", on);
    return () => { window.removeEventListener("toast", on); clearTimeout(timer); };
  }, []);
  if (!text) return null;
  return <div role="status" className="fixed bottom-24 left-1/2 z-50 max-w-[90%] -translate-x-1/2 rounded-xl bg-ink px-4 py-3 text-sm text-white shadow-lg">{text}</div>;
}
