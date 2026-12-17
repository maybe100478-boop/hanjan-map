"use client";
// 아래 탭 3개 고정: 지도 / 내 주변 / 이야기 (어디서든 「지도」 한 번이면 홈)
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "지도", icon: "🗺️", match: (p: string) => p === "/" || p.startsWith("/chungnam") },
  { href: "/nearby/", label: "내 주변", icon: "📍", match: (p: string) => p.startsWith("/nearby") },
  { href: "/stories/", label: "이야기", icon: "📖", match: (p: string) => p.startsWith("/stories") || p.startsWith("/top10") }
];

export function TabBar() {
  const path = usePathname() ?? "/";
  return (
    <nav aria-label="주 메뉴" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur">
      <ul className="mx-auto grid max-w-md grid-cols-3">
        {TABS.map(t => {
          const on = t.match(path);
          return (
            <li key={t.href}>
              <Link href={t.href} aria-current={on ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center text-xs font-semibold ${on ? "text-brand" : "text-soft"}`}>
                <span aria-hidden="true" className="text-lg leading-none">{t.icon}</span>{t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
