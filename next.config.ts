import type { NextConfig } from "next";

// 서버 없이 정적 파일로 내보낸다 (out/). GitHub Pages 에서는 주소 뒤에 /저장소이름 이 붙으므로 BASE_PATH 로 받는다.
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath }
};

export default config;
