// 빌드 전 검사: 폐업 업체가 목록에 섞이거나, 지도와 데이터가 어긋나면 빌드를 멈춘다.
import { readFileSync } from "node:fs";
const read = f => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"));
const breweries = read("breweries.json"), excluded = read("excluded.json"), regions = read("regions.json"), maps = read("maps.json");
const fail = [];
for (const b of breweries) if (b.status === "excluded") fail.push(`excluded 인데 목록에 있음: ${b.name}`);
for (const x of excluded) if (breweries.some(b => b.id === x.id || b.name === x.name)) fail.push(`제외 목록 업체가 목록에 있음: ${x.name}`);
for (const r of regions) {
  const paths = r.level === 1 ? maps.korea.paths : maps.chungnam.paths;
  if (!paths[r.mapPathId]) fail.push(`지도에 없는 지역: ${r.name} (${r.mapPathId})`);
}
for (const b of breweries) if (!regions.some(r => r.id === b.regionId)) fail.push(`지역이 없는 양조장: ${b.name}`);
if (fail.length) { console.error("데이터 검사 실패:\n- " + fail.join("\n- ")); process.exit(1); }
console.log(`데이터 검사 통과: 양조장 ${breweries.length}곳, 제외 ${excluded.length}곳, 지역 ${regions.length}곳`);
