import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-10 text-center">
      <h1 className="text-xl font-bold">찾는 페이지가 없어요</h1>
      <Link href="/" className="mt-4 inline-block text-brand underline">지도로 돌아가기</Link>
    </div>
  );
}
