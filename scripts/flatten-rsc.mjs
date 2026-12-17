// Next 16 정적 내보내기: 미리 받기 파일을 「__next.about/__PAGE__.txt」 처럼 폴더로 쓰지만,
// 브라우저는 「__next.about.__PAGE__.txt」 로 요청한다. GitHub Pages 는 주소를 바꿔 줄 수 없으니 점 이름 사본을 만든다.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = new URL("../out", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
let made = 0;

function filesIn(dir) {
  return readdirSync(dir).flatMap(n => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? filesIn(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const f of filesIn(p)) {
        const dotted = name + "." + relative(p, f).split(sep).join(".");
        copyFileSync(f, join(dir, dotted));
        made++;
      }
    } else walk(p);
  }
}

walk(root);
console.log(`미리 받기 파일 사본 ${made}개`);
