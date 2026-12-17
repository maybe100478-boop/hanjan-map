import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import top10 from "@/data/content/chungnam-top10.json";
import { breweryPath, getBrewery } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() { return [{ slug: top10.slug }]; }
export const metadata: Metadata = { title: top10.title, description: "충남술 TOP10 2026·2025 — 탁주부터 증류주까지, 어느 동네 술인지 지도와 함께." };

export default async function Top10({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== top10.slug) notFound();
  return (
    <article className="pt-2">
      <Link href="/stories/" className="text-sm text-soft">← 이야기</Link>
      <h1 className="mt-1 text-2xl font-bold">{top10.title}</h1>
      {top10.years.map(y => (
        <section key={y.year} className="mt-6">
          <h2 className="text-lg font-bold">{y.year}년</h2>
          <p className="text-sm text-soft">{y.note}</p>
          <ul className="mt-2 flex flex-col gap-2">
            {y.items.map(it => {
              const b = it.breweryId ? getBrewery(it.breweryId) : null;
              const body = (<><span className="text-xs font-semibold text-brand">{it.category}</span><b className="block">{it.product}</b><span className="text-sm text-soft">{it.maker} · {it.region}</span></>);
              return <li key={it.product}>{b ? <Link href={breweryPath(b) + "/"} className="block rounded-card border border-line bg-white p-3">{body}<span className="text-sm text-teal"> · 양조장 보기 →</span></Link> : <div className="rounded-card border border-line bg-white p-3">{body}</div>}</li>;
            })}
          </ul>
        </section>
      ))}
      <p className="mt-4 text-xs text-soft">ⓘ {top10.caution}</p>
    </article>
  );
}
