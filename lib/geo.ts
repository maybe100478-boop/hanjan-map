// 거리 계산 (직선거리, Haversine). 위치는 브라우저 안에서만 쓰고 어디로도 보내지 않는다.
export type LatLng = { lat: number; lng: number };

export function haversineKm(a: LatLng, b: LatLng) {
  const R = 6371, rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** 좌표가 있는 것만 거리순 (좌표 없는 건 건너뛴다) */
export function byDistance<T extends { lat: number | null; lng: number | null }>(from: LatLng, items: T[], maxKm = Infinity) {
  return items
    .filter((x): x is T & LatLng => x.lat != null && x.lng != null)
    .map(x => ({ item: x, km: haversineKm(from, x) }))
    .filter(x => x.km <= maxKm)
    .sort((a, b) => a.km - b.km);
}

export const kmText = (km: number) => (km < 10 ? `${km.toFixed(1)}km` : `${Math.round(km)}km`);
