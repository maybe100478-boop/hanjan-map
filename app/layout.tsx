import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { AgeGate } from "@/components/AgeGate";
import { FooterWarning } from "@/components/FooterWarning";
import { TabBar } from "@/components/TabBar";
import { ToastHost } from "@/components/Toast";
import { SITE_NAME, SITE_URL } from "@/lib/base";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: { default: `${SITE_NAME} — 지도로 찾는 충남 막걸리`, template: `%s | ${SITE_NAME}` },
  description: "충청남도 15개 시·군에서 빚는 막걸리와 양조장을 지도로 찾아보세요. 창업연도, 대표 제품, 방문 방법, 최종 확인일까지.",
  openGraph: { siteName: SITE_NAME, locale: "ko_KR", type: "website" }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#faf7f2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-dvh">
        <div className="mx-auto min-h-dvh max-w-md">
          <header className="flex items-center justify-between px-4 pb-1 pt-4">
            <Link href="/" className="text-lg font-bold tracking-tight">🍶 {SITE_NAME}</Link>
            <Link href="/about/" className="text-sm text-soft">소개</Link>
          </header>
          <main className="px-4">{children}</main>
          <FooterWarning />
        </div>
        <TabBar />
        <ToastHost />
        <AgeGate />
      </body>
    </html>
  );
}
