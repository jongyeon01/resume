import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

/**
 * 404 — 없는 경로. 루트 layout 안에서 렌더돼 폰트·토큰이 그대로 산다.
 * 구성은 portfolio `not-found.tsx`와 동일(라벨 → 제목 → 설명 → accent 버튼).
 */
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 text-center">
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-text-muted">
        404
      </p>
      <h1 className="font-[family-name:var(--font-syne)] text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="text-base text-text-muted sm:text-lg">
        주소가 바뀌었거나 삭제된 페이지입니다.
      </p>
      <Link href="/" className={buttonVariants()}>
        HOME
      </Link>
    </main>
  );
}
