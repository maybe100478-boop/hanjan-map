import { describe, expect, it } from "vitest";
import excluded from "@/data/excluded.json";
import maps from "@/data/maps.json";
import { breweries, breweryPath, getBreweriesByRegion, getBreweryBySlug, getSigungu, products, regions } from "@/lib/data";
import { byDistance, haversineKm } from "@/lib/geo";
import { AXES, canDraw, similarity, styleLabel } from "@/lib/taste";

describe("데이터 (부록 A·B 그대로)", () => {
  it("시·도 17, 충남 시·군 15, 양조장 48. 충남만 열림", () => {
    expect(regions.filter(r => r.level === 1)).toHaveLength(17);
    expect(getSigungu("chungnam")).toHaveLength(15);
    expect(breweries).toHaveLength(48);
    expect(regions.filter(r => r.level === 1 && r.status === "live").map(r => r.slug)).toEqual(["chungnam"]);
  });
  it("시·군별 개수가 부록 A 와 같다 (계룡 0)", () => {
    const want: Record<string, number> = { cheonan: 7, gongju: 3, boryeong: 3, asan: 7, seosan: 2, nonsan: 2, gyeryong: 0, dangjin: 4, geumsan: 1, buyeo: 2, seocheon: 1, cheongyang: 5, hongseong: 7, yesan: 2, taean: 2 };
    for (const r of getSigungu("chungnam")) expect(getBreweriesByRegion(r.id).length).toBe(want[r.slug]);
  });
  it("폐업·제외 업체는 어디에도 없다 (둔포양조장)", () => {
    for (const x of excluded) expect(breweries.some(b => b.id === x.id || b.name === x.name)).toBe(false);
    expect(JSON.stringify(breweries)).not.toContain("둔포");
  });
  it("맛 점수는 지어내지 않는다: 샘플 말고는 전부 null", () => {
    for (const p of products.filter(p => p.tasteStatus !== "sample")) expect(Object.values(p.taste).every(v => v === null)).toBe(true);
    expect(products.some(p => p.tasteStatus === "sample")).toBe(false); // 배포 빌드엔 샘플이 안 보인다
  });
  it("모든 지역이 지도에 있고, 양조장 주소는 되돌려 찾을 수 있다", () => {
    for (const r of regions) expect((r.level === 1 ? maps.korea.paths : maps.chungnam.paths) as Record<string, string>).toHaveProperty(r.mapPathId);
    for (const b of breweries) {
      const [, , sgg, slug] = breweryPath(b).split("/");
      expect(getBreweryBySlug(`chungnam-${sgg}`, slug)?.id).toBe(b.id);
    }
  });
  it("확인된 곳이 먼저, 그다음 오래된 순", () => {
    const list = getBreweriesByRegion("chungnam-cheonan");
    const firstCheck = list.findIndex(b => b.status === "phone_check");
    expect(list.slice(firstCheck).every(b => b.status === "phone_check")).toBe(true);
    expect(list[0].name).toBe("입장주조"); // 1966년
  });
});

describe("거리 (직선)", () => {
  it("아산시청 → 천안시청 약 10km", () => {
    expect(haversineKm({ lat: 36.7898211, lng: 127.0025933 }, { lat: 36.8161431, lng: 127.107841 })).toBeCloseTo(9.8, 0);
  });
  it("좌표 없는 곳은 건너뛰고, 반경 밖은 뺀다", () => {
    const r = byDistance({ lat: 36.79, lng: 127.0 }, breweries, 30);
    expect(r.every(x => x.km <= 30)).toBe(true);
    expect(r.some(x => x.item.name === "예산사과와인")).toBe(false); // 좌표 없음
    expect(r[0].km).toBeLessThanOrEqual(r[r.length - 1].km);
  });
});

describe("맛 오각형 (5가지, 10점)", () => {
  const full = { sweet: 3, carbonation: 8, acidity: 4, body: 3, aroma: 5, finish: null };
  it("다섯 맛 중 하나라도 비면 그리지 않는다 (목넘김은 이제 안 씀)", () => {
    expect(AXES).toHaveLength(5);
    expect(canDraw(full)).toBe(true);
    expect(canDraw({ ...full, aroma: null })).toBe(false);
    expect(similarity(full, { ...full, aroma: null })).toBeNull();
  });
  it("스타일 말과 유사도", () => {
    expect(styleLabel(full)).toBe("청량·드라이");
    expect(styleLabel({ ...full, carbonation: 3 })).toBe("가볍고 깔끔한");
    expect(similarity(full, full)).toBe(1);
    expect(similarity(full, { ...full, sweet: 10 })!).toBeGreaterThan(0);
  });
});
