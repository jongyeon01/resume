import type { Metadata } from "next";
import Link from "next/link";
import QRCode from "qrcode";
import { siteUrl } from "@/lib/site";

// 발표장용 도구 페이지 — 검색에 잡힐 이유가 없다
export const metadata: Metadata = {
  title: "QR | Resume",
  robots: { index: false, follow: false },
};

/**
 * 이력서 URL QR 페이지 — 빌드 시 SVG 문자열로 굳는 Server Component(클라이언트 JS 0).
 * UI는 portfolio `/qr`과 동일 구성(라벨 → 흰 카드 → outline 버튼).
 * 모듈은 흑백 기본값: 다크 배경 위 흰 모듈은 일부 스캐너가 못 읽어
 * 팔레트 토큰 규칙보다 스캔 신뢰성을 우선한다(카드만 흰색 `bg-text`).
 */
export default async function QrPage() {
  // errorCorrectionLevel M(15% 복원) — 인쇄 흠집 대비, 모듈 수는 과하지 않게
  const svg = await QRCode.toString(siteUrl, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
  });

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 text-center">
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-text-muted">
        Scan to open
      </p>
      {/* 흰 카드 — SVG는 부모 폭을 채우고 비율은 자기 viewBox가 잡는다 */}
      <div
        role="img"
        aria-label={`${siteUrl} QR 코드`}
        className="w-[clamp(240px,60vw,420px)] rounded-[5px] bg-text p-4 [&_svg]:block [&_svg]:h-auto [&_svg]:w-full"
        // 자체 생성한 SVG 문자열 — 외부 입력 아님
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {/* portfolio buttonVariants({ variant: "outline" })와 같은 규격 */}
      <Link
        href="/"
        className="rounded-[5px] border border-text/30 px-6 py-3 font-mono text-xs font-medium uppercase tracking-widest text-text transition-colors duration-300 hover:border-accent/50 hover:text-accent active:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        Resume
      </Link>
    </main>
  );
}
