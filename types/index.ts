// 데이터 모양 (기획서 §8-2). 값이 없으면 null — 지어내서 채우지 않는다.
export type RegionStatus = "live" | "coming_soon";

export interface Region {
  id: string;
  level: 1 | 2 | 3;
  parentId: string | null;
  name: string;
  shortName: string;
  slug: string;
  /** SVG path 의 id 와 1:1 */
  mapPathId: string;
  /** 시청·군청 좌표 (거리 기준점). 준비 중 지역은 null */
  lat: number | null;
  lng: number | null;
  status: RegionStatus;
  breweryCount: number;
  note?: string | null;
}

export type PublishState = "listed" | "phone_check" | "excluded";
export type SourceGrade = "A" | "B" | "C" | "D";
export interface SourceRef { label: string; date?: string; url?: string }

export interface Brewery {
  id: string;
  name: string;
  regionId: string;
  /** 읍·면 (2차 3단 지도 대비, 1차 화면에는 안 씀) */
  eupmyeon?: string | null;
  address: string;
  addressNote?: string | null;
  lat: number | null;
  lng: number | null;
  geoPrecision?: "building" | "road" | "approx" | null;
  foundedYear?: number | null;
  productSummary: string;
  products: string[];
  phone?: string | null;
  channels: string[];
  tags: string[];
  status: PublishState;
  needsCall: boolean;
  caveats: string[];
  /** 짧은 특징 한 줄 (원본 표 비고) */
  note?: string | null;
  sourceGrades: SourceGrade[];
  sources: SourceRef[];
  lastVerified: string;
  story?: string | null;
}

export type TasteAxis = "sweet" | "carbonation" | "acidity" | "body" | "aroma" | "finish";
export type TasteProfile = Record<TasteAxis, number | null>;
export type ProductKind = "takju" | "yakju" | "distilled" | "fruit" | "other";
export interface Price { amount: number; unit: string; where: string; asOf: string }

export interface Product {
  id: string;
  breweryId: string;
  name: string;
  kind: ProductKind;
  abv?: number | null;
  volume?: string | null;
  price?: Price | null;
  taste: TasteProfile;
  tasteStatus: "not_measured" | "measured" | "sample";
  /** 종합 평점 (10점 만점). 맛 점수의 평균이 아니라 따로 매긴다. 없으면 「준비 중」 */
  rating?: number | null;
  /** 생막걸리(살균 안 함, 유통기한 짧음)면 true, 살균이면 false, 모르면 null */
  fresh?: boolean | null;
  /** 예: "냉장 10일" */
  shelfLife?: string | null;
  /** 나오는 크기들. 예: ["750ml", "1.7L"] */
  sizes?: string[] | null;
  /** 예: "1,800~3,000원 (750ml)" */
  priceRange?: string | null;
  priceSource?: { label: string; url?: string; checked: string } | null;
  /** public/ 아래 경로. 예: "/products/gongju-sagok.jpg" — 직접 찍었거나 허락받은 사진만 */
  photo?: string | null;
  photoCredit?: string | null;
  aromaNote?: string | null;
  similar: { refId: string; styleNote: string; score: number | null }[];
  awards?: string[];
}

export interface TasteReference { id: string; name: string; styleNote: string; taste: TasteProfile; tasteStatus: "not_measured" | "measured" }

export interface Excluded { id: string; name: string; regionId: string; product: string | null; reason: string; sourceGrades: SourceGrade[]; action: string }
