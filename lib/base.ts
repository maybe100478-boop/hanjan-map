// GitHub Pages 처럼 주소 앞에 /저장소이름 이 붙을 때 (일반 <a>·이미지용. next/link 는 알아서 붙인다)
export const withBase = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
export const SITE_URL = "https://maybe100478-boop.github.io/hanjan-map";
export const SITE_NAME = "한잔의 지도";
