// 데이터 조회 (정적 JSON). 폐업(excluded)은 breweries.json 에 없고, 있으면 빌드가 실패한다 (scripts/check-data.mjs).
import regionsJson from "@/data/regions.json";
import breweriesJson from "@/data/breweries.json";
import productsJson from "@/data/products.json";
import refsJson from "@/data/taste-reference.json";
import type { Brewery, Product, Region, TasteReference } from "@/types";

export const regions = regionsJson as Region[];
export const breweries = (breweriesJson as Brewery[]).filter(b => b.status !== "excluded");
/** 샘플 맛 데이터는 NEXT_PUBLIC_SHOW_SAMPLE=true 일 때만 */
const showSample = process.env.NEXT_PUBLIC_SHOW_SAMPLE === "true";
export const products = (productsJson as Product[]).filter(p => p.tasteStatus !== "sample" || showSample);
export const tasteRefs = refsJson as TasteReference[];

export const LAST_VERIFIED = "2026-12-17";

export const sidos = () => regions.filter(r => r.level === 1);
export const getRegion = (slug: string) => regions.find(r => r.slug === slug && r.level === 1) ?? null;
export const getSigungu = (sido: string) => regions.filter(r => r.parentId === sido && r.level === 2);
export const getSigunguBySlug = (sido: string, slug: string) => getSigungu(sido).find(r => r.slug === slug) ?? null;
export const regionById = (id: string) => regions.find(r => r.id === id) ?? null;

/** 막걸리 목록에 넣지 않는 곳 (과실주 전문) */
export const isOtherDrink = (b: Brewery) => b.tags.includes("과실주");

/** 시·군 양조장: 확인된 곳 먼저, 그다음 오래된 순 */
export function getBreweriesByRegion(regionId: string) {
  return breweries
    .filter(b => b.regionId === regionId)
    .sort((a, b) => (a.status === "listed" ? 0 : 1) - (b.status === "listed" ? 0 : 1) || (a.foundedYear ?? 9999) - (b.foundedYear ?? 9999) || a.name.localeCompare(b.name, "ko"));
}
export const getBrewery = (id: string) => breweries.find(b => b.id === id) ?? null;
export const breweryPath = (b: Brewery) => {
  const r = regionById(b.regionId)!;
  return `/${r.parentId}/${r.slug}/${b.id.slice(r.slug.length + 1)}`;
};
export const getBreweryBySlug = (regionId: string, slug: string) => {
  const r = regionById(regionId);
  return r ? breweries.find(b => b.regionId === regionId && b.id === `${r.slug}-${slug}`) ?? null : null;
};
export const productsOf = (b: Brewery) => products.filter(p => p.breweryId === b.id);
export const getProduct = (id: string) => products.find(p => p.id === id) ?? null;

/** 배지 이름 */
export function badgeLabel(tag: string) {
  const m = tag.match(/^TOP10-(\d{4})$/);
  if (m) return `충남술 TOP10 ${m[1]}`;
  const v = tag.match(/^찾아가는양조장-(\d{4})$/);
  if (v) return `찾아가는 양조장 ${v[1]}`;
  if (tag === "대한민국주류대상-2025") return "주류대상 2025";
  return tag;
}
