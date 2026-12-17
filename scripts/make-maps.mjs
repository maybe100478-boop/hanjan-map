// 지도 만들기: 통계청(KOSTAT) 2013 경계 GeoJSON (southkorea/southkorea-maps) → data/maps.json (SVG path)
// 사용: node scripts/make-maps.mjs <provinces.json> <municipalities.json>
import { readFileSync, writeFileSync } from "node:fs";

const [provFile, muniFile] = process.argv.slice(2);
if (!provFile || !muniFile) { console.error("파일 두 개가 필요합니다"); process.exit(1); }
const prov = JSON.parse(readFileSync(provFile, "utf8"));
const muni = JSON.parse(readFileSync(muniFile, "utf8"));

const SIDO = { 11: "seoul", 21: "busan", 22: "daegu", 23: "incheon", 24: "gwangju", 25: "daejeon", 26: "ulsan", 29: "sejong", 31: "gyeonggi", 32: "gangwon", 33: "chungbuk", 34: "chungnam", 35: "jeonbuk", 36: "jeonnam", 37: "gyeongbuk", 38: "gyeongnam", 39: "jeju" };
const SIGUNGU = { 34011: "cheonan", 34012: "cheonan", 34020: "gongju", 34030: "boryeong", 34040: "asan", 34050: "seosan", 34060: "nonsan", 34070: "gyeryong", 34080: "dangjin", 34310: "geumsan", 34330: "buyeo", 34340: "seocheon", 34350: "cheongyang", 34360: "hongseong", 34370: "yesan", 34380: "taean" };

const rings = f => (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).flatMap(p => p);

/** 위경도 → 평면 (가운데 위도에서 경도를 줄인다), 폭 width 에 맞춤 */
function makeMap(features, keyOf, width, tol, minArea) {
  const all = features.flatMap(rings).flat();
  const lat0 = (Math.min(...all.map(p => p[1])) + Math.max(...all.map(p => p[1]))) / 2;
  const kx = Math.cos((lat0 * Math.PI) / 180);
  const minX = Math.min(...all.map(p => p[0] * kx)), maxX = Math.max(...all.map(p => p[0] * kx));
  const minY = Math.min(...all.map(p => -p[1])), maxY = Math.max(...all.map(p => -p[1]));
  const s = width / (maxX - minX);
  const pad = 4;
  const proj = ([lng, lat]) => [(lng * kx - minX) * s + pad, (-lat - minY) * s + pad];
  const paths = {};
  const labels = {}; // 가장 큰 조각의 가운데 (이름 표시용)
  const best = {};
  for (const f of features) {
    const key = keyOf(f);
    if (!key) continue;
    for (const ring of rings(f)) {
      const pts = [];
      for (const p of ring.map(proj)) {
        const last = pts[pts.length - 1];
        if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) >= tol) pts.push(p);
      }
      if (pts.length < 4) continue;
      let area = 0;
      for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; area += x1 * y2 - x2 * y1; }
      if (Math.abs(area / 2) < minArea) continue; // 아주 작은 섬은 뺀다
      if (Math.abs(area) > (best[key] ?? 0)) {
        best[key] = Math.abs(area);
        let cx = 0, cy = 0, a6 = 0;
        for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; const c = x1 * y2 - x2 * y1; cx += (x1 + x2) * c; cy += (y1 + y2) * c; a6 += c; }
        labels[key] = [Math.round((cx / (3 * a6)) * 10) / 10, Math.round((cy / (3 * a6)) * 10) / 10];
      }
      const d = "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z";
      paths[key] = (paths[key] ?? "") + d;
    }
  }
  const height = Math.ceil((maxY - minY) * s + pad * 2);
  return { viewBox: `0 0 ${width + pad * 2} ${height}`, paths, labels };
}

const korea = makeMap(prov.features, f => SIDO[f.properties.code], 360, 1.2, 6);
const chungnam = makeMap(muni.features.filter(f => String(f.properties.code).startsWith("34")), f => SIGUNGU[f.properties.code], 380, 0.9, 3);
const out = {
  source: "통계청(KOSTAT) 2013 센서스용 행정구역경계 · southkorea/southkorea-maps 가공",
  korea, chungnam
};
writeFileSync("data/maps.json", JSON.stringify(out));
console.log("korea", Object.keys(korea.paths).length, korea.viewBox, "chungnam", Object.keys(chungnam.paths).length, chungnam.viewBox, "bytes", JSON.stringify(out).length);
